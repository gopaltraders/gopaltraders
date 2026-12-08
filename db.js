/* Database: Turso (libSQL). Locally it falls back to a SQLite file. */
const { createClient } = require('@libsql/client');
const crypto = require('crypto');

const db = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:local.db',
  authToken: process.env.TURSO_AUTH_TOKEN || undefined,
});

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, v INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS categories (id TEXT PRIMARY KEY, name TEXT NOT NULL, img TEXT, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS products (
     id TEXT PRIMARY KEY, name TEXT NOT NULL, cat TEXT NOT NULL, price REAL NOT NULL, mrp REAL,
     unit TEXT NOT NULL DEFAULT '', stock INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
     sort INTEGER DEFAULT 0, busy_code TEXT, updated INTEGER)`,
  `CREATE TABLE IF NOT EXISTS clients (
     id TEXT PRIMARY KEY, phone TEXT NOT NULL UNIQUE, name TEXT NOT NULL, biz TEXT, address TEXT,
     pin_hash TEXT NOT NULL, pin_v INTEGER NOT NULL DEFAULT 1, active INTEGER NOT NULL DEFAULT 1,
     credit_limit REAL DEFAULT 0, busy_ledger TEXT, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS orders (
     id TEXT PRIMARY KEY, client_id TEXT NOT NULL, ful TEXT NOT NULL, items TEXT NOT NULL,
     subtotal REAL NOT NULL, delivery_fee REAL NOT NULL DEFAULT 0, discount REAL NOT NULL DEFAULT 0,
     status TEXT NOT NULL, address TEXT, note TEXT, reason TEXT, history TEXT NOT NULL DEFAULT '{}',
     bill_id TEXT, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS orders_client ON orders(client_id, created)`,
  `CREATE INDEX IF NOT EXISTS orders_status ON orders(status)`,
  `CREATE TABLE IF NOT EXISTS bills (
     id TEXT PRIMARY KEY, no INTEGER NOT NULL, order_id TEXT, client_id TEXT, cust_name TEXT, cust_phone TEXT,
     items TEXT NOT NULL, subtotal REAL NOT NULL, discount REAL NOT NULL DEFAULT 0, delivery_fee REAL NOT NULL DEFAULT 0,
     total REAL NOT NULL, pay TEXT NOT NULL, source TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS bills_client ON bills(client_id, created)`,
  `CREATE TABLE IF NOT EXISTS payments (
     id TEXT PRIMARY KEY, client_id TEXT NOT NULL, amount REAL NOT NULL, mode TEXT NOT NULL, note TEXT, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS payments_client ON payments(client_id, created)`,
  `CREATE TABLE IF NOT EXISTS admins (
     id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, name TEXT, pass_hash TEXT NOT NULL, pass_v INTEGER NOT NULL DEFAULT 1)`,
];

/* ---------- hashing (scrypt, no extra packages) ---------- */
function hash(secret) {
  const salt = crypto.randomBytes(16).toString('hex');
  const h = crypto.scryptSync(String(secret), salt, 32).toString('hex');
  return salt + ':' + h;
}
function verify(secret, stored) {
  if (!stored) return false;
  const [salt, h] = stored.split(':');
  const x = crypto.scryptSync(String(secret), salt, 32);
  const y = Buffer.from(h, 'hex');
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
const uid = (p) => p + crypto.randomBytes(5).toString('hex');

/* ---------- starting data ---------- */
const CATS = [
  ['staples', 'Atta, Rice & Dal', 'cat-staples.webp'], ['oil', 'Oil & Ghee', 'cat-oil-ghee.webp'], ['masala', 'Masala & Spices', 'cat-masala.webp'],
  ['dryfruits', 'Dry Fruits', 'cat-dryfruits.webp'], ['fruits', 'Fruits', 'cat-fruits.webp'], ['dairy', 'Dairy', 'cat-dairy.webp'],
  ['bakery', 'Bakery & Rusk', 'cat-bakery.webp'], ['breakfast', 'Breakfast & Cereals', 'cat-breakfast.webp'],
];
/* name, category, rate per pack, pack. No onion, garlic, eggs, meat, tea, coffee, chocolate or cola. */
const CATALOG = [
  ['Chakki Atta', 'staples', 1380, '50 kg bag'], ['Chakki Atta', 'staples', 295, '10 kg bag'], ['Basmati Rice (Premium)', 'staples', 2650, '25 kg bag'], ['Sona Masoori Rice', 'staples', 1450, '25 kg bag'],
  ['Toor Dal', 'staples', 4350, '30 kg bag'], ['Moong Dal', 'staples', 3420, '30 kg bag'], ['Chana Dal', 'staples', 2580, '30 kg bag'], ['Sugar', 'staples', 2050, '50 kg bag'], ['Besan', 'staples', 840, '10 kg bag'], ['Sooji (Rava)', 'staples', 420, '10 kg bag'],
  ['Mustard Oil', 'oil', 2150, '15 L tin'], ['Refined Sunflower Oil', 'oil', 1990, '15 L tin'], ['Desi Ghee', 'oil', 8200, '15 kg tin'], ['Groundnut Oil', 'oil', 2480, '15 L tin'],
  ['Turmeric Powder', 'masala', 410, '2 kg pack'], ['Red Chilli Powder', 'masala', 520, '2 kg pack'], ['Coriander Powder', 'masala', 360, '2 kg pack'], ['Jeera (Cumin)', 'masala', 580, '1 kg pack'], ['Hing (Asafoetida)', 'masala', 640, 'Box of 20 × 50 g'], ['Kesar (Saffron)', 'masala', 980, 'Box of 10 × 1 g'],
  ['Almonds', 'dryfruits', 3450, '5 kg box'], ['Cashews (W320)', 'dryfruits', 4100, '5 kg box'], ['Raisins', 'dryfruits', 1350, '5 kg box'], ['Makhana (Plain)', 'dryfruits', 2900, '2 kg pack'],
  ['Banana (Robusta)', 'fruits', 540, 'Crate of 12 dozen'], ['Shimla Apple', 'fruits', 1450, '10 kg box'], ['Kesar Mango', 'fruits', 650, '5 kg box'], ['Pomegranate', 'fruits', 780, '5 kg box'],
  ['Toned Milk', 'dairy', 672, 'Crate of 24 × 500 ml'], ['Fresh Paneer', 'dairy', 1850, 'Box of 5 × 1 kg'], ['Dahi', 'dairy', 456, 'Crate of 12 × 400 g'], ['White Butter', 'dairy', 2600, '5 kg pack'], ['Khoya', 'dairy', 1900, '5 kg pack'],
  ['Eggless Bread', 'bakery', 760, 'Tray of 20 loaves'], ['Pav (Eggless)', 'bakery', 360, 'Tray of 12 packs'], ['Milk Rusk (Eggless)', 'bakery', 920, 'Carton of 24'], ['Glucose Biscuits (Eggless)', 'bakery', 780, 'Carton of 96'], ['Atta Biscuits (Eggless)', 'bakery', 1150, 'Carton of 48'],
  ['Poha', 'breakfast', 560, '10 kg bag'], ['Corn Flakes', 'breakfast', 1820, 'Carton of 12 × 475 g'], ['Oats', 'breakfast', 1560, 'Carton of 12 × 1 kg'],
];
const DEFAULT_SHOP = {
  shop: 'Gopal Traders', owner: 'Gopal Agarwal', area: 'Naya Bazar, Delhi', address: 'Shop 14, Naya Bazar, Old Delhi 110006',
  phone: '9000000002', gstin: '', open: true, delivery: true, deliveryFee: 0, freeAbove: 0, minOrder: 0,
  banners: [
    { img: 'cat-staples.webp', icon: 'clock', kicker: 'Daily dispatch', title: 'Order by 11 am, get it today', text: 'Same-day tempo delivery', button: 'Order now', color: 'purple', cat: '' },
    { img: 'cat-dryfruits.webp', icon: 'sparkle', kicker: 'Festive stock', title: 'Dry fruits & ghee in bulk', text: 'Almonds, cashews, makhana and desi ghee tins', button: 'Shop dry fruits', color: 'saffron', cat: 'dryfruits' },
    { img: 'cat-dairy.webp', icon: 'sun', kicker: 'Fresh every morning', title: 'Dairy crates by 7 am', text: 'Milk, paneer, dahi and khoya, packed fresh', button: 'See dairy', color: 'green', cat: 'dairy' },
  ],
};

async function init() {
  for (const s of SCHEMA) await db.execute(s);
  const seeded = await db.execute(`SELECT value FROM settings WHERE key='seeded'`);
  if (!seeded.rows.length) {
    const now = Date.now();
    const st = [
      { sql: `INSERT INTO settings(key,value) VALUES('shop',?)`, args: [JSON.stringify(DEFAULT_SHOP)] },
      { sql: `INSERT INTO settings(key,value) VALUES('seeded','1')`, args: [] },
      { sql: `INSERT OR IGNORE INTO counters(name,v) VALUES('order',1000),('bill',0)`, args: [] },
      ...CATS.map((c, i) => ({ sql: `INSERT INTO categories(id,name,img,sort) VALUES(?,?,?,?)`, args: [c[0], c[1], c[2], i] })),
      ...CATALOG.map((c, i) => ({ sql: `INSERT INTO products(id,name,cat,price,mrp,unit,stock,active,sort,updated) VALUES(?,?,?,?,?,?,?,1,?,?)`, args: [uid('p'), c[0], c[1], c[2], c[2], c[3], 25, i, now] })),
    ];
    if (process.env.SEED_DEMO_CLIENT !== '0') {
      st.push({ sql: `INSERT INTO clients(id,phone,name,biz,address,pin_hash,created) VALUES(?,?,?,?,?,?,?)`,
        args: [uid('c'), '9000000001', 'Mohan Lal', 'Mohan General Store', 'B-42, Pusa Road, Karol Bagh, New Delhi', hash('1234'), now] });
    }
    await db.batch(st, 'write');
    console.log('Database seeded with catalogue' + (process.env.SEED_DEMO_CLIENT !== '0' ? ' and demo client 9000000001 / PIN 1234' : ''));
  }
  /* first admin comes from env, so no password is ever in the code */
  const a = await db.execute(`SELECT COUNT(*) n FROM admins`);
  if (!Number(a.rows[0].n)) {
    const user = process.env.ADMIN_USER || 'admin';
    const pass = process.env.ADMIN_PASSWORD || 'change-me-now';
    await db.execute({ sql: `INSERT INTO admins(id,username,name,pass_hash) VALUES(?,?,?,?)`, args: [uid('a'), user, 'Owner', hash(pass)] });
    console.log(`Admin created: ${user}` + (process.env.ADMIN_PASSWORD ? '' : ' / change-me-now (set ADMIN_PASSWORD!)'));
  }
}

module.exports = { db, init, hash, verify, uid };
