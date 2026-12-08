/* Gopal Traders — API server
   /          client app (also what the Android app opens)
   /admin     owner's admin panel
   /api/...   client API         /api/admin/...  admin API            */
require('./env');
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const { db, init, hash, verify, uid } = require('./db');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));

const SECRET = process.env.SESSION_SECRET || (() => {
  console.warn('SESSION_SECRET is not set: using a random one, so everyone is logged out on restart.');
  return crypto.randomBytes(32).toString('hex');
})();
const DAY = 864e5;
const istDayStart = () => Date.now() - ((Date.now() + 330 * 60e3) % DAY); /* midnight in India */

/* ---------- small helpers ---------- */
const b64 = (s) => Buffer.from(s).toString('base64url');
function sign(payload, days) {
  const body = b64(JSON.stringify({ ...payload, exp: Date.now() + days * DAY }));
  return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
}
function unsign(tok) {
  if (!tok || !tok.includes('.')) return null;
  const [body, sig] = tok.split('.');
  const good = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}
const q = async (sql, args = []) => (await db.execute({ sql, args })).rows;
const one = async (sql, args = []) => (await q(sql, args))[0] || null;
const J = (s, d) => { try { return JSON.parse(s); } catch { return d; } };
const num = (v, d = 0) => (Number.isFinite(+v) ? +v : d);
const clean = (s, max = 300) => String(s ?? '').trim().slice(0, max);
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch((e) => {
  if (e.status) return res.status(e.status).json({ error: e.message });
  console.error(e); res.status(500).json({ error: 'Something went wrong. Please try again.' });
});
const fail = (status, message) => Object.assign(new Error(message), { status });

async function getShop() { const r = await one(`SELECT value FROM settings WHERE key='shop'`); return J(r && r.value, {}); }
async function nextNo(tx, name) { const r = await tx.execute({ sql: `UPDATE counters SET v=v+1 WHERE name=? RETURNING v`, args: [name] }); return Number(r.rows[0].v); }

function orderOut(o) {
  return { id: o.id, clientId: o.client_id, ful: o.ful, items: J(o.items, []), subtotal: o.subtotal, deliveryFee: o.delivery_fee,
    discount: o.discount, status: o.status, address: o.address, note: o.note, reason: o.reason, history: J(o.history, {}),
    billId: o.bill_id, created: o.created, clientName: o.biz || o.cname || undefined, clientPerson: o.cname || undefined, clientPhone: o.cphone || undefined };
}
function billOut(b) {
  return { id: b.id, no: b.no, orderId: b.order_id, clientId: b.client_id, custName: b.cust_name, custPhone: b.cust_phone, items: J(b.items, []),
    subtotal: b.subtotal, discount: b.discount, deliveryFee: b.delivery_fee, total: b.total, pay: b.pay, source: b.source, created: b.created };
}
function clientOut(c) { return { id: c.id, phone: c.phone, name: c.name, biz: c.biz, address: c.address, active: !!c.active, creditLimit: c.credit_limit, created: c.created }; }
function productOut(p) { return { id: p.id, name: p.name, cat: p.cat, price: p.price, mrp: p.mrp, unit: p.unit, stock: p.stock, active: !!p.active, busyCode: p.busy_code }; }
async function balanceOf(clientId) {
  const r = await one(`SELECT (SELECT COALESCE(SUM(total),0) FROM bills WHERE client_id=? AND pay='credit') -
                              (SELECT COALESCE(SUM(amount),0) FROM payments WHERE client_id=?) AS bal`, [clientId, clientId]);
  return Math.round(num(r.bal) * 100) / 100;
}

/* ---------- login throttling (a 4-digit PIN must not be guessable) ---------- */
const tries = new Map();
function throttle(key) {
  const t = tries.get(key) || { n: 0, until: 0 };
  if (t.until > Date.now()) throw fail(429, `Too many wrong tries. Try again in ${Math.ceil((t.until - Date.now()) / 60000)} min.`);
  return {
    bad() { t.n++; if (t.n >= 5) { t.until = Date.now() + 15 * 60e3; t.n = 0; } tries.set(key, t); },
    ok() { tries.delete(key); },
  };
}
setInterval(() => { const n = Date.now(); for (const [k, t] of tries) if (!t.n && t.until < n) tries.delete(k); }, 10 * 60e3).unref();

/* ---------- auth middleware ---------- */
function bearer(req) { const h = req.headers.authorization || ''; return h.startsWith('Bearer ') ? h.slice(7) : null; }
const clientAuth = wrap(async (req, res, next) => {
  const p = unsign(bearer(req));
  if (!p || p.r !== 'c') return res.status(401).json({ error: 'Please log in again.' });
  const c = await one(`SELECT * FROM clients WHERE id=?`, [p.id]);
  if (!c || !c.active || c.pin_v !== p.v) return res.status(401).json({ error: 'Please log in again.' });
  req.client = c; next();
});
const adminAuth = wrap(async (req, res, next) => {
  const p = unsign(bearer(req));
  if (!p || p.r !== 'a') return res.status(401).json({ error: 'Please log in again.' });
  const a = await one(`SELECT * FROM admins WHERE id=?`, [p.id]);
  if (!a || a.pass_v !== p.v) return res.status(401).json({ error: 'Please log in again.' });
  req.admin = a; next();
});

/* =====================================================================
   CLIENT API
   ===================================================================== */
app.get('/api/shop', wrap(async (req, res) => {
  const s = await getShop();
  res.json({ shop: s.shop, area: s.area, phone: s.phone });
}));

app.post('/api/login', wrap(async (req, res) => {
  const phone = clean(req.body.phone).replace(/\D/g, '').slice(-10), pin = clean(req.body.pin);
  if (phone.length !== 10 || !/^\d{4}$/.test(pin)) throw fail(400, 'Enter your 10-digit number and 4-digit PIN.');
  const t = throttle('c:' + phone);
  const c = await one(`SELECT * FROM clients WHERE phone=?`, [phone]);
  if (!c || !verify(pin, c.pin_hash)) { t.bad(); throw fail(401, c ? 'Wrong PIN.' : 'This number is not registered. Please call the shop.'); }
  if (!c.active) throw fail(403, 'This account is paused. Please call the shop.');
  t.ok();
  res.json({ token: sign({ r: 'c', id: c.id, v: c.pin_v }, 180), client: clientOut(c) });
}));

app.get('/api/me', clientAuth, wrap(async (req, res) => {
  const [s, cats, prods, bal] = await Promise.all([
    getShop(),
    q(`SELECT * FROM categories ORDER BY sort`),
    q(`SELECT * FROM products WHERE active=1 ORDER BY sort, name`),
    balanceOf(req.client.id),
  ]);
  res.json({ client: clientOut(req.client), balance: bal, shop: s, categories: cats, products: prods.map(productOut) });
}));

app.put('/api/me/address', clientAuth, wrap(async (req, res) => {
  const address = clean(req.body.address, 400);
  if (!address) throw fail(400, 'Enter your address.');
  await q(`UPDATE clients SET address=? WHERE id=?`, [address, req.client.id]);
  res.json({ ok: true });
}));

app.put('/api/me/pin', clientAuth, wrap(async (req, res) => {
  const { old, pin } = req.body;
  if (!verify(clean(old), req.client.pin_hash)) throw fail(400, 'Your current PIN is wrong.');
  if (!/^\d{4}$/.test(clean(pin))) throw fail(400, 'The new PIN must be 4 digits.');
  const v = req.client.pin_v + 1;
  await q(`UPDATE clients SET pin_hash=?, pin_v=? WHERE id=?`, [hash(pin), v, req.client.id]);
  res.json({ token: sign({ r: 'c', id: req.client.id, v }, 180) });
}));

app.get('/api/orders', clientAuth, wrap(async (req, res) => {
  const rows = await q(`SELECT * FROM orders WHERE client_id=? ORDER BY created DESC LIMIT 100`, [req.client.id]);
  res.json(rows.map(orderOut));
}));

app.post('/api/orders', clientAuth, wrap(async (req, res) => {
  const s = await getShop();
  if (!s.open) throw fail(400, `${s.shop} is not taking orders right now.`);
  const ful = req.body.ful === 'delivery' && s.delivery ? 'delivery' : 'pickup';
  const want = (Array.isArray(req.body.items) ? req.body.items : []).map((i) => ({ pid: String(i.pid), qty: Math.floor(num(i.qty)) })).filter((i) => i.qty > 0);
  if (!want.length) throw fail(400, 'Your order is empty.');
  if (want.length > 200) throw fail(400, 'Too many products in one order.');
  const address = ful === 'delivery' ? clean(req.body.address || req.client.address, 400) : '';
  if (ful === 'delivery' && !address) throw fail(400, 'Add your address for delivery.');

  const tx = await db.transaction('write');
  try {
    const items = [];
    for (const w of want) {
      const p = (await tx.execute({ sql: `SELECT * FROM products WHERE id=? AND active=1`, args: [w.pid] })).rows[0];
      if (!p) throw fail(400, 'A product in your order is no longer available.');
      const r = await tx.execute({ sql: `UPDATE products SET stock=stock-? WHERE id=? AND stock>=?`, args: [w.qty, p.id, w.qty] });
      if (!r.rowsAffected) throw fail(409, `${p.name} has only ${p.stock} left.`);
      items.push({ pid: p.id, name: p.name, unit: p.unit, price: p.price, qty: w.qty });
    }
    const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
    if (s.minOrder && subtotal < s.minOrder) throw fail(400, `Minimum order is ₹${s.minOrder}.`);
    const fee = ful === 'delivery' && s.deliveryFee && (!s.freeAbove || subtotal < s.freeAbove) ? s.deliveryFee : 0;
    const id = 'OD' + (await nextNo(tx, 'order')), now = Date.now();
    await tx.execute({ sql: `INSERT INTO orders(id,client_id,ful,items,subtotal,delivery_fee,discount,status,address,note,history,created) VALUES(?,?,?,?,?,?,0,'placed',?,?,?,?)`,
      args: [id, req.client.id, ful, JSON.stringify(items), subtotal, fee, address, clean(req.body.note, 500), JSON.stringify({ placed: now }), now] });
    await tx.commit();
    res.json(orderOut(await one(`SELECT * FROM orders WHERE id=?`, [id])));
  } catch (e) { await tx.rollback().catch(() => {}); throw e; } finally { tx.close(); }
}));

app.post('/api/orders/:id/cancel', clientAuth, wrap(async (req, res) => {
  const o = await one(`SELECT * FROM orders WHERE id=? AND client_id=?`, [req.params.id, req.client.id]);
  if (!o) throw fail(404, 'Order not found.');
  if (o.status !== 'placed') throw fail(409, 'The shop already accepted this order. Please call them.');
  await closeOrder(o, 'cancelled');
  res.json({ ok: true });
}));

app.get('/api/bills', clientAuth, wrap(async (req, res) => {
  const [bills, pays, bal] = await Promise.all([
    q(`SELECT * FROM bills WHERE client_id=? ORDER BY created DESC LIMIT 200`, [req.client.id]),
    q(`SELECT * FROM payments WHERE client_id=? ORDER BY created DESC LIMIT 200`, [req.client.id]),
    balanceOf(req.client.id),
  ]);
  res.json({ bills: bills.map(billOut), payments: pays, balance: bal });
}));

/* restock and close an order (cancel or reject) */
async function closeOrder(o, status, reason) {
  const h = J(o.history, {}); h[status] = Date.now();
  const st = J(o.items, []).map((i) => ({ sql: `UPDATE products SET stock=stock+? WHERE id=?`, args: [i.qty, i.pid] }));
  st.push({ sql: `UPDATE orders SET status=?, reason=?, history=? WHERE id=? AND status IN ('placed','accepted','ready')`, args: [status, reason || null, JSON.stringify(h), o.id] });
  await db.batch(st, 'write');
}

/* =====================================================================
   ADMIN API
   ===================================================================== */
const A = express.Router();

A.post('/login', wrap(async (req, res) => {
  const user = clean(req.body.username).toLowerCase(), pass = String(req.body.password || '');
  const t = throttle('a:' + user);
  const a = await one(`SELECT * FROM admins WHERE lower(username)=?`, [user]);
  if (!a || !verify(pass, a.pass_hash)) { t.bad(); throw fail(401, 'Wrong username or password.'); }
  t.ok();
  res.json({ token: sign({ r: 'a', id: a.id, v: a.pass_v }, 30), admin: { username: a.username, name: a.name } });
}));

A.use(adminAuth);

A.get('/summary', wrap(async (req, res) => {
  const start = istDayStart();
  const [today, counts, credit, low, newOrders, shop] = await Promise.all([
    q(`SELECT pay, COUNT(*) n, COALESCE(SUM(total),0) t FROM bills WHERE created>=? GROUP BY pay`, [start]),
    q(`SELECT status, COUNT(*) n FROM orders WHERE status IN ('placed','accepted','ready') GROUP BY status`),
    one(`SELECT (SELECT COALESCE(SUM(total),0) FROM bills WHERE pay='credit') - (SELECT COALESCE(SUM(amount),0) FROM payments) AS t`),
    q(`SELECT id,name,unit,stock FROM products WHERE active=1 AND stock<=5 ORDER BY stock LIMIT 20`),
    q(`SELECT o.*, c.name cname, c.biz, c.phone cphone FROM orders o LEFT JOIN clients c ON c.id=o.client_id WHERE o.status='placed' ORDER BY o.created DESC LIMIT 5`),
    getShop(),
  ]);
  res.json({ today, counts, credit: num(credit.t), low, newOrders: newOrders.map(orderOut), open: !!shop.open, shopName: shop.shop });
}));

/* orders */
A.get('/orders', wrap(async (req, res) => {
  const tab = req.query.tab || 'new';
  const where = { new: `o.status='placed'`, active: `o.status IN ('accepted','ready')`, done: `o.status IN ('completed','rejected','cancelled')` }[tab] || '1=1';
  const rows = await q(`SELECT o.*, c.name cname, c.biz, c.phone cphone FROM orders o LEFT JOIN clients c ON c.id=o.client_id WHERE ${where} ORDER BY o.created DESC LIMIT 200`);
  const counts = await q(`SELECT CASE WHEN status='placed' THEN 'new' WHEN status IN ('accepted','ready') THEN 'active' ELSE 'done' END k, COUNT(*) n FROM orders GROUP BY k`);
  res.json({ orders: rows.map(orderOut), counts: Object.fromEntries(counts.map((c) => [c.k, c.n])) });
}));

A.post('/orders/:id/:action', wrap(async (req, res) => {
  const o = await one(`SELECT * FROM orders WHERE id=?`, [req.params.id]);
  if (!o) throw fail(404, 'Order not found.');
  const act = req.params.action, h = J(o.history, {}), now = Date.now();
  const need = { accept: ['placed'], reject: ['placed', 'accepted'], ready: ['accepted'], complete: ['ready', 'accepted'] }[act];
  if (!need) throw fail(404, 'Unknown action.');
  if (!need.includes(o.status)) throw fail(409, 'This order was already updated. Refresh to see the latest.');
  if (act === 'reject') { await closeOrder(o, 'rejected', clean(req.body.reason, 200) || 'Please call the shop.'); return res.json({ ok: true }); }
  if (act === 'accept' || act === 'ready') {
    const s = act === 'accept' ? 'accepted' : 'ready'; h[s] = now;
    await q(`UPDATE orders SET status=?, history=? WHERE id=?`, [s, JSON.stringify(h), o.id]);
    return res.json({ ok: true });
  }
  /* complete: make the bill. Quantities may be edited before billing. */
  const pay = ['cash', 'upi', 'credit'].includes(req.body.pay) ? req.body.pay : 'cash';
  let items = J(o.items, []);
  const restock = [];
  if (Array.isArray(req.body.items)) {
    const newQty = Object.fromEntries(req.body.items.map((i) => [i.pid, Math.max(0, Math.floor(num(i.qty)))]));
    items = items.map((i) => {
      const nq = i.pid in newQty ? Math.min(i.qty, newQty[i.pid]) : i.qty;
      if (nq < i.qty) restock.push({ sql: `UPDATE products SET stock=stock+? WHERE id=?`, args: [i.qty - nq, i.pid] });
      return { ...i, qty: nq };
    }).filter((i) => i.qty > 0);
    if (!items.length) throw fail(400, 'The bill has no items. Reject the order instead.');
  }
  const c = await one(`SELECT * FROM clients WHERE id=?`, [o.client_id]);
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const discount = Math.max(0, num(req.body.discount, o.discount));
  const total = Math.max(0, subtotal - discount + o.delivery_fee);
  const tx = await db.transaction('write');
  try {
    const no = await nextNo(tx, 'bill'), id = uid('B'); h.completed = now;
    await tx.execute({ sql: `INSERT INTO bills(id,no,order_id,client_id,cust_name,cust_phone,items,subtotal,discount,delivery_fee,total,pay,source,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,'online',?)`,
      args: [id, no, o.id, o.client_id, c ? c.biz || c.name : 'Client', c ? c.phone : '', JSON.stringify(items), subtotal, discount, o.delivery_fee, total, pay, now] });
    const r = await tx.execute({ sql: `UPDATE orders SET status='completed', items=?, subtotal=?, discount=?, history=?, bill_id=? WHERE id=? AND status IN ('ready','accepted')`,
      args: [JSON.stringify(items), subtotal, discount, JSON.stringify(h), id, o.id] });
    if (!r.rowsAffected) throw fail(409, 'This order was already billed.');
    for (const s of restock) await tx.execute(s);
    await tx.commit();
    res.json(billOut(await one(`SELECT * FROM bills WHERE id=?`, [id])));
  } catch (e) { await tx.rollback().catch(() => {}); throw e; } finally { tx.close(); }
}));

/* bills */
A.get('/bills', wrap(async (req, res) => {
  const f = req.query.f || 'all', w = [], args = [];
  if (f === 'credit') w.push(`pay='credit'`);
  if (f === 'counter') w.push(`source='counter'`);
  if (f === 'online') w.push(`source='online'`);
  if (f === 'today') { w.push(`created>=?`); args.push(istDayStart()); }
  if (req.query.client) { w.push(`client_id=?`); args.push(req.query.client); }
  const rows = await q(`SELECT * FROM bills ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY created DESC LIMIT 300`, args);
  res.json(rows.map(billOut));
}));
A.get('/bills/:id', wrap(async (req, res) => {
  const b = await one(`SELECT * FROM bills WHERE id=?`, [req.params.id]);
  if (!b) throw fail(404, 'Bill not found.'); res.json(billOut(b));
}));
A.post('/bills', wrap(async (req, res) => {
  const want = (Array.isArray(req.body.items) ? req.body.items : []).map((i) => ({ pid: String(i.pid), qty: Math.floor(num(i.qty)), price: i.price })).filter((i) => i.qty > 0);
  if (!want.length) throw fail(400, 'Add at least one item.');
  const pay = ['cash', 'upi', 'credit'].includes(req.body.pay) ? req.body.pay : 'cash';
  const c = req.body.clientId ? await one(`SELECT * FROM clients WHERE id=?`, [req.body.clientId]) : null;
  if (pay === 'credit' && !c) throw fail(400, 'Pick a client for a credit bill.');
  const tx = await db.transaction('write');
  try {
    const items = [];
    for (const w of want) {
      const p = (await tx.execute({ sql: `SELECT * FROM products WHERE id=?`, args: [w.pid] })).rows[0];
      if (!p) throw fail(400, 'A product was deleted. Refresh and try again.');
      const r = await tx.execute({ sql: `UPDATE products SET stock=stock-? WHERE id=? AND stock>=?`, args: [w.qty, p.id, w.qty] });
      if (!r.rowsAffected && !req.body.allowNegative) throw fail(409, `${p.name} has only ${p.stock} in stock.`);
      if (!r.rowsAffected) await tx.execute({ sql: `UPDATE products SET stock=stock-? WHERE id=?`, args: [w.qty, p.id] });
      const price = w.price != null && num(w.price, -1) >= 0 ? num(w.price) : p.price;
      items.push({ pid: p.id, name: p.name, unit: p.unit, price, qty: w.qty });
    }
    const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0), discount = Math.max(0, num(req.body.discount));
    const no = await nextNo(tx, 'bill'), id = uid('B'), now = Date.now();
    await tx.execute({ sql: `INSERT INTO bills(id,no,order_id,client_id,cust_name,cust_phone,items,subtotal,discount,delivery_fee,total,pay,source,created) VALUES(?,?,NULL,?,?,?,?,?,?,0,?,?,'counter',?)`,
      args: [id, no, c ? c.id : null, c ? c.biz || c.name : clean(req.body.custName, 80) || 'Walk-in customer', c ? c.phone : clean(req.body.custPhone, 15), JSON.stringify(items), subtotal, discount, Math.max(0, subtotal - discount), pay, now] });
    await tx.commit();
    res.json(billOut(await one(`SELECT * FROM bills WHERE id=?`, [id])));
  } catch (e) { await tx.rollback().catch(() => {}); throw e; } finally { tx.close(); }
}));

/* products */
A.get('/products', wrap(async (req, res) => {
  const [cats, prods] = await Promise.all([q(`SELECT * FROM categories ORDER BY sort`), q(`SELECT * FROM products ORDER BY sort, name`)]);
  res.json({ categories: cats, products: prods.map(productOut) });
}));
function productIn(b) {
  const d = { name: clean(b.name, 120), cat: clean(b.cat, 40), price: num(b.price, -1), mrp: num(b.mrp, 0), unit: clean(b.unit, 60), stock: Math.floor(num(b.stock)), active: b.active === false ? 0 : 1, busy_code: clean(b.busyCode, 60) || null };
  if (!d.name || !d.cat || d.price < 0) throw fail(400, 'Name, category and price are needed.');
  d.mrp = Math.max(d.mrp, d.price); return d;
}
A.post('/products', wrap(async (req, res) => {
  const d = productIn(req.body), id = uid('p');
  await q(`INSERT INTO products(id,name,cat,price,mrp,unit,stock,active,busy_code,sort,updated) VALUES(?,?,?,?,?,?,?,?,?,-1,?)`, [id, d.name, d.cat, d.price, d.mrp, d.unit, d.stock, d.active, d.busy_code, Date.now()]);
  res.json(productOut(await one(`SELECT * FROM products WHERE id=?`, [id])));
}));
A.put('/products/:id', wrap(async (req, res) => {
  const d = productIn(req.body);
  await q(`UPDATE products SET name=?,cat=?,price=?,mrp=?,unit=?,stock=?,active=?,busy_code=?,updated=? WHERE id=?`, [d.name, d.cat, d.price, d.mrp, d.unit, d.stock, d.active, d.busy_code, Date.now(), req.params.id]);
  res.json(productOut(await one(`SELECT * FROM products WHERE id=?`, [req.params.id])));
}));
A.patch('/products/:id', wrap(async (req, res) => {
  const sets = [], args = [];
  if ('stock' in req.body) { sets.push('stock=?'); args.push(Math.floor(num(req.body.stock))); }
  if ('stockDelta' in req.body) { sets.push('stock=stock+?'); args.push(Math.floor(num(req.body.stockDelta))); }
  if ('price' in req.body) { sets.push('price=?, mrp=MAX(COALESCE(mrp,0),?)'); args.push(num(req.body.price), num(req.body.price)); }
  if ('active' in req.body) { sets.push('active=?'); args.push(req.body.active ? 1 : 0); }
  if (!sets.length) throw fail(400, 'Nothing to change.');
  await q(`UPDATE products SET ${sets.join(',')}, updated=? WHERE id=?`, [...args, Date.now(), req.params.id]);
  res.json(productOut(await one(`SELECT * FROM products WHERE id=?`, [req.params.id])));
}));
A.delete('/products/:id', wrap(async (req, res) => { await q(`DELETE FROM products WHERE id=?`, [req.params.id]); res.json({ ok: true }); }));

/* clients */
A.get('/clients', wrap(async (req, res) => {
  const rows = await q(`SELECT c.*,
      (SELECT COALESCE(SUM(total),0) FROM bills WHERE client_id=c.id AND pay='credit') - (SELECT COALESCE(SUM(amount),0) FROM payments WHERE client_id=c.id) AS balance,
      (SELECT MAX(created) FROM orders WHERE client_id=c.id) AS last_order
    FROM clients c ORDER BY COALESCE(c.biz,c.name)`);
  res.json(rows.map((c) => ({ ...clientOut(c), balance: num(c.balance), lastOrder: c.last_order })));
}));
function pinOk(pin) { if (!/^\d{4}$/.test(String(pin || ''))) throw fail(400, 'PIN must be 4 digits.'); }
A.post('/clients', wrap(async (req, res) => {
  const phone = clean(req.body.phone).replace(/\D/g, '').slice(-10);
  if (phone.length !== 10) throw fail(400, 'Enter a 10-digit mobile number.');
  if (!clean(req.body.name)) throw fail(400, 'Enter the client\'s name.');
  pinOk(req.body.pin);
  if (await one(`SELECT id FROM clients WHERE phone=?`, [phone])) throw fail(409, 'A client with this number already exists.');
  const id = uid('c');
  await q(`INSERT INTO clients(id,phone,name,biz,address,pin_hash,credit_limit,created) VALUES(?,?,?,?,?,?,?,?)`,
    [id, phone, clean(req.body.name, 80), clean(req.body.biz, 120), clean(req.body.address, 400), hash(req.body.pin), num(req.body.creditLimit), Date.now()]);
  res.json(clientOut(await one(`SELECT * FROM clients WHERE id=?`, [id])));
}));
A.put('/clients/:id', wrap(async (req, res) => {
  const c = await one(`SELECT * FROM clients WHERE id=?`, [req.params.id]);
  if (!c) throw fail(404, 'Client not found.');
  const phone = clean(req.body.phone ?? c.phone).replace(/\D/g, '').slice(-10);
  if (phone.length !== 10) throw fail(400, 'Enter a 10-digit mobile number.');
  if (phone !== c.phone && await one(`SELECT id FROM clients WHERE phone=?`, [phone])) throw fail(409, 'Another client has this number.');
  const active = req.body.active === undefined ? c.active : req.body.active ? 1 : 0;
  let pinSql = '', args = [phone, clean(req.body.name ?? c.name, 80), clean(req.body.biz ?? c.biz, 120), clean(req.body.address ?? c.address, 400), num(req.body.creditLimit, c.credit_limit), active];
  if (req.body.pin) { pinOk(req.body.pin); pinSql = ', pin_hash=?, pin_v=pin_v+1'; args.push(hash(req.body.pin)); }
  else if (!active && c.active) pinSql = ', pin_v=pin_v+1'; /* pausing logs them out */
  await q(`UPDATE clients SET phone=?, name=?, biz=?, address=?, credit_limit=?, active=?${pinSql} WHERE id=?`, [...args, c.id]);
  res.json(clientOut(await one(`SELECT * FROM clients WHERE id=?`, [c.id])));
}));
A.get('/clients/:id/ledger', wrap(async (req, res) => {
  const c = await one(`SELECT * FROM clients WHERE id=?`, [req.params.id]);
  if (!c) throw fail(404, 'Client not found.');
  const [bills, pays, bal, orders] = await Promise.all([
    q(`SELECT * FROM bills WHERE client_id=? ORDER BY created DESC LIMIT 300`, [c.id]),
    q(`SELECT * FROM payments WHERE client_id=? ORDER BY created DESC LIMIT 300`, [c.id]),
    balanceOf(c.id),
    q(`SELECT COUNT(*) n FROM orders WHERE client_id=?`, [c.id]),
  ]);
  res.json({ client: clientOut(c), bills: bills.map(billOut), payments: pays, balance: bal, orderCount: orders[0].n });
}));
A.post('/clients/:id/payments', wrap(async (req, res) => {
  const amount = num(req.body.amount);
  if (amount <= 0) throw fail(400, 'Enter the amount received.');
  const mode = ['cash', 'upi', 'bank', 'cheque'].includes(req.body.mode) ? req.body.mode : 'cash';
  await q(`INSERT INTO payments(id,client_id,amount,mode,note,created) VALUES(?,?,?,?,?,?)`, [uid('R'), req.params.id, amount, mode, clean(req.body.note, 200), Date.now()]);
  res.json({ balance: await balanceOf(req.params.id) });
}));
A.delete('/payments/:id', wrap(async (req, res) => { await q(`DELETE FROM payments WHERE id=?`, [req.params.id]); res.json({ ok: true }); }));

/* settings */
A.get('/settings', wrap(async (req, res) => res.json({ shop: await getShop(), admin: { username: req.admin.username, name: req.admin.name } })));
A.put('/settings', wrap(async (req, res) => {
  const s = await getShop(), b = req.body;
  const keep = ['shop', 'owner', 'area', 'address', 'phone', 'gstin'];
  keep.forEach((k) => { if (k in b) s[k] = clean(b[k], 300); });
  ['deliveryFee', 'freeAbove', 'minOrder'].forEach((k) => { if (k in b) s[k] = Math.max(0, num(b[k])); });
  ['open', 'delivery'].forEach((k) => { if (k in b) s[k] = !!b[k]; });
  if (Array.isArray(b.banners)) s.banners = b.banners.slice(0, 6).map((x) => ({ img: clean(x.img, 80), icon: clean(x.icon, 20), kicker: clean(x.kicker, 40), title: clean(x.title, 60), text: clean(x.text, 90), button: clean(x.button, 30), color: clean(x.color, 20), cat: clean(x.cat, 40) }));
  await q(`UPDATE settings SET value=? WHERE key='shop'`, [JSON.stringify(s)]);
  res.json(s);
}));
A.put('/password', wrap(async (req, res) => {
  if (!verify(String(req.body.old || ''), req.admin.pass_hash)) throw fail(400, 'Current password is wrong.');
  if (String(req.body.password || '').length < 8) throw fail(400, 'Use at least 8 characters.');
  const v = req.admin.pass_v + 1;
  await q(`UPDATE admins SET pass_hash=?, pass_v=? WHERE id=?`, [hash(req.body.password), v, req.admin.id]);
  res.json({ token: sign({ r: 'a', id: req.admin.id, v }, 30) });
}));

app.use('/api/admin', A);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

/* ---------- static files ---------- */
const pub = path.join(__dirname, 'public');
app.use('/img', express.static(path.join(pub, 'img'), { maxAge: '7d' }));
app.use('/admin', express.static(path.join(pub, 'admin'), { index: 'index.html' }));
app.get('/admin/*', (req, res) => res.sendFile(path.join(pub, 'admin', 'index.html')));
app.use('/', express.static(path.join(pub, 'app'), { index: 'index.html' }));
app.get('/healthz', (req, res) => res.send('ok'));
app.get('*', (req, res) => res.sendFile(path.join(pub, 'app', 'index.html')));

const PORT = process.env.PORT || 3000;
init().then(() => app.listen(PORT, () => console.log(`Gopal Traders running on http://localhost:${PORT}  (admin: /admin)`)))
  .catch((e) => { console.error('Could not start:', e); process.exit(1); });
