/* ---------- icons (line, 24px grid) ---------- */
const IC={
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  bag:'<path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.3 2.2 4 5"/>',
  inbox:'<path d="M3 13l3-8h12l3 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
  receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  box:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
  chart:'<path d="M5 20V11M11 20V5M17 20v-6"/><path d="M3 20h18"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  cart:'<path d="M3 4h2l2.4 11h11.2L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="18" cy="19.5" r="1.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  more:'<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  chev:'<path d="M9 5l7 7-7 7"/>', back:'<path d="M15 5l-7 7 7 7"/>', down:'<path d="M5 9l7 7 7-7"/>',
  store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11v9h14v-9"/><path d="M10 20v-5h4v5"/>',
  truck:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5v.01"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  book:'<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16a4 4 0 0 1 4-4h10"/>',
  alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  note:'<path d="M5 3h14v18H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  percent:'<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  send:'<path d="M21 3 3 10l7 3 3 7z"/><path d="M10 13l4-4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
  file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  /* categories */
  fruits:'<path d="M12 7c-2-1.5-6-1-7 3s1 9 4 10c1 .4 2 .3 3-.2 1 .5 2 .6 3 .2 3-1 5-6 4-10s-5-4.5-7-3z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  vegetables:'<path d="M14.5 9.5 6 18a2 2 0 0 1-2.8-2.8l8.5-8.5a2.8 2.8 0 0 1 2.8 2.8z"/><path d="M15 9l4-4M16 5.5c1-1.5 2.5-2 4-1.5M18.5 8c1.5-1 2-2.5 1.5-4"/><path d="M8 13l1.5 1.5M10.5 10.5 12 12"/>',
  dairy:'<path d="M9 3h6M9.5 3v3L7 9.5V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9.5L14.5 6V3"/><path d="M7 13h10"/>',
  bakery:'<path d="M5 11a4 4 0 0 1 3-7h8a4 4 0 0 1 3 7v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M10 9l-1 3M14 9l-1 3"/>',
  eggs:'<path d="M12 3c-3.5 0-6 5-6 9a6 6 0 0 0 12 0c0-4-2.5-9-6-9z"/>',
  staples:'<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5zM12 13c-2.5-.5-4-2.5-4-4.5 2.5.5 4 2.5 4 4.5zM12 13c2.5-.5 4-2.5 4-4.5-2.5.5-4 2.5-4 4.5zM12 18c-2.5-.5-4-2.5-4-4.5 2.5.5 4 2.5 4 4.5zM12 18c2.5-.5 4-2.5 4-4.5-2.5.5-4 2.5-4 4.5z"/>',
  masala:'<path d="M17 7c-1 6-6 12-13 13 3-2 6-6 7-12 1-2 4-3 6-1z"/><path d="M17 7c0-2 1-3 3-4"/>',
  oil:'<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z"/><path d="M8 12h8"/>',
  snacks:'<path d="M6 3h12l-1 3 1 3-1 3 1 3-1 3 1 3H6l1-3-1-3 1-3-1-3 1-3z"/><path d="M10 10h4"/>',
  biscuits:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="11" r="1"/><circle cx="10" cy="15" r="1"/>',
  sweets:'<circle cx="12" cy="12" r="4"/><path d="M8.5 10 4 7v10l4.5-3M15.5 10 20 7v10l-4.5-3"/>',
  drinks:'<path d="M6 8h12l-1.5 13h-9z"/><path d="M12 8l2-6h3"/><path d="M6.5 12h11"/>',
  tea:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3c-.5 1 .5 2 0 3M12 3c-.5 1 .5 2 0 3"/>',
  instant:'<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M7 12V4M10 12V3"/>',
  frozen:'<path d="M12 2v20M4 7l16 10M4 17 20 7"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  breakfast:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M15 11l4-7"/><circle cx="9" cy="8" r="1"/><circle cx="12" cy="7" r="1"/>',
  dryfruits:'<path d="M12 3c4 3 6 7 4 12s-6 6-8 4-1-8 4-16z"/><path d="M11 9c0 3-1 6-2 8"/>',
  personal:'<path d="M9 9h6v12H9z"/><path d="M11 9V6h2v3M13 6h3"/><path d="M9 13h6"/>',
  cleaning:'<path d="M8 10h6v11H8z"/><path d="M9 10V6h4l3 2-1 2"/><path d="M18 5h1M18 8h2M17 2l1 1"/>',
  baby:'<path d="M9 9h6v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/><path d="M10 9l.5-3h3L14 9M11 6c0-2 2-2 2 0"/><path d="M9 13h3M9 16h3"/>',
  pet:'<circle cx="12" cy="16" r="4"/><circle cx="6" cy="10" r="2"/><circle cx="18" cy="10" r="2"/><circle cx="9.5" cy="5.5" r="2"/><circle cx="14.5" cy="5.5" r="2"/>',
  household:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1v2h5v-2c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  pooja:'<path d="M3 14h18c-1 4-5 6-9 6s-8-2-9-6z"/><path d="M12 4c2 2 2 4 0 6-2-2-2-4 0-6z"/>',
  stationery:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
};
function icon(n,s=22,w=1.9){return `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||IC.image}</svg>`}
const TINT={p:['#F2E8FB','#7B3FC4'],y:['#FFF1D4','#C08410'],g:['#E6F2DF','#4E9A50'],o:['#FCE9DB','#D06A36'],b:['#E2F0F5','#3F88A8'],r:['#FBE6EB','#C9476B']};
const CAT_TINT={fruits:'r',vegetables:'g',dairy:'b',bakery:'y',eggs:'o',staples:'y',masala:'r',oil:'y',snacks:'o',biscuits:'y',sweets:'p',drinks:'b',tea:'o',instant:'r',frozen:'b',breakfast:'y',dryfruits:'o',personal:'p',cleaning:'b',baby:'r',pet:'y',household:'p',pooja:'o',stationery:'g'};
const LOGO=`<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#6C2BD9"/><path d="M12 14h16v18l-2.67-1.5-2.67 1.5-2.67-1.5-2.66 1.5-2.67-1.5-2.66 1.5z" fill="#FFF6E5"/><path d="M15.5 24.5l3 3 6-6" stroke="#22C55E" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 8h6v7a3 3 0 0 1-6 0z" fill="#FFF6E5"/><path d="M14 8h6v7a3 3 0 0 1-6 0z" fill="#FFC83D"/><path d="M20 8h6v7a3 3 0 0 1-6 0z" fill="#FFF6E5"/><path d="M26 8h6v7a3 3 0 0 1-6 0z" fill="#FFC83D"/></svg>`;

/* =====================================================================
   Gopal Traders — admin panel
   ===================================================================== */
const TK='gt-admin';
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const S={view:store.get(TK)?'dash':'login',p:{},tab:{orders:'new',bills:'all'},q:{},busy:false,nb:null,newCount:0};
const C={};
const STATUS={placed:['New','c-blue'],accepted:['Preparing','c-purple'],ready:['Ready','c-yellow'],completed:['Completed','c-green'],rejected:['Rejected','c-red'],cancelled:['Cancelled','c-grey']};
const PAY={cash:'Cash',upi:'UPI',credit:'Credit',bank:'Bank',cheque:'Cheque'};
const PAY_ICON={cash:'cash',upi:'qr',credit:'book',bank:'wallet',cheque:'file'};
const FUL={pickup:{short:'Pickup',icon:'store',ready:'Ready for pickup',done:'Collected'},delivery:{short:'Delivery',icon:'truck',ready:'Out for delivery',done:'Delivered'}};
const BN_COLORS=['purple','saffron','green','blue','red'];

/* ---------- helpers ---------- */
async function api(path,opt={}){
  const h={'content-type':'application/json'},t=store.get(TK);if(t)h.authorization='Bearer '+t;
  let r;try{r=await fetch('/api/admin'+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined})}catch(e){throw new Error('No internet connection.')}
  const j=await r.json().catch(()=>({}));
  if(r.status===401&&path!=='/login'){store.del(TK);S.view='login';render();throw new Error(j.error||'Please log in again.')}
  if(!r.ok)throw new Error(j.error||'Something went wrong.');return j;
}
function need(key,path){if(!(key in C)){C[key]=null;api(path).then(d=>{C[key]=d;render()}).catch(e=>{delete C[key];toast(e.message,true)})}return C[key]}
function drop(...keys){Object.keys(C).forEach(k=>{if(keys.some(x=>k===x||k.startsWith(x+':')))delete C[k]})}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function rs(n){return '₹'+Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2})}
function ago(t){const m=Math.round((Date.now()-t)/60e3);if(m<1)return'just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+' hr ago';return Math.round(h/24)+' d ago'}
function dt(t){return new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function dshort(t){return new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
function initials(n){return (n||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}
const AV=['#7B3FC4','#D06A36','#0B8A55','#C9476B','#1D6FA8','#B07A10'];
function avatar(n,s=40){return `<div class="avatar" style="width:${s}px;height:${s}px;background:${AV[(n||'').length%AV.length]};font-size:${Math.round(s*.38)}px">${initials(n)}</div>`}
function tint(t,ic,s=20){const [bg,fg]=TINT[t]||TINT.p;return `<span class="li-ic" style="background:${bg};color:${fg}">${icon(ic,s)}</span>`}
function toast(msg,bad){document.querySelectorAll('.toast').forEach(t=>t.remove());const d=document.createElement('div');d.className='toast'+(bad?' bad':'');d.innerHTML=icon(bad?'alert':'check',18,2.4)+'<span>'+esc(msg)+'</span>';document.body.appendChild(d);setTimeout(()=>d.remove(),2800)}
function modal(html,title,wide){document.getElementById('layer').innerHTML=`<div class="sheet-bg" data-a="closeBg"><div class="sheet ${wide?'wide':''}">${title?`<div class="sheet-h"><h2>${title}</h2><button class="ibtn sm" data-a="close">${icon('x',16)}</button></div>`:''}${html}</div></div>`}
function closeModal(){document.getElementById('layer').innerHTML=''}
function modalOpen(){return !!document.querySelector('#layer .sheet-bg')}
function confirmBox(title,msg,ok,action,id='',danger){modal(`<p class="muted" style="margin-bottom:18px">${esc(msg)}</p><div class="row"><button class="btn light grow" data-a="close">Not now</button><button class="btn grow ${danger?'danger-solid':''}" data-a="${action}" data-id="${esc(id)}">${esc(ok)}</button></div>`,esc(title))}
function empty(ic,t,title,text,btn=''){return `<div class="empty">${tint(t,ic,26)}<h3>${title}</h3><p>${text}</p>${btn?`<div style="margin-top:14px">${btn}</div>`:''}</div>`}
const spin=()=>'<div class="spin"></div>';
async function busy(el,fn){if(S.busy)return;S.busy=true;el&&el.classList.add('wait');try{await fn()}catch(e){toast(e.message,true)}finally{S.busy=false;el&&el.isConnected&&el.classList.remove('wait')}}
function statusLabel(o){if(o.status==='ready')return FUL[o.ful].ready;if(o.status==='completed')return FUL[o.ful].done;return STATUS[o.status][0]}
function chip(o){return `<span class="chip ${STATUS[o.status][1]}">${statusLabel(o)}</span>`}
const itemCount=items=>items.reduce((a,i)=>a+i.qty,0);
const orderTotal=o=>o.subtotal+o.deliveryFee-o.discount;
function catName(id){const c=(C.prods&&C.prods.categories||[]).find(c=>c.id===id);return c?c.name:id}
function catImg(id){const c=(C.prods&&C.prods.categories||[]).find(c=>c.id===id);return c&&c.img?'/img/'+c.img:''}
function thumb(cat){const s=catImg(cat);return s?`<img class="thumb" src="${s}" alt="">`:`<span class="thumb"></span>`}

/* ---------- bills ---------- */
let SHOP=null;
async function shopInfo(){if(!SHOP)SHOP=(await api('/settings')).shop;return SHOP}
function billNo(b){const p=((SHOP&&SHOP.shop)||'BILL').split(/\s+/).map(w=>w[0]).join('').toUpperCase().slice(0,4);return p+'/'+String(b.no).padStart(4,'0')}
function billHTML(b){const s=SHOP||{};
  return `<div class="paper"><div class="paper-h"><span class="mark">${LOGO}</span><div><b>${esc(s.shop)}</b><div class="tiny muted">${esc(s.address)}</div><div class="tiny muted">Ph +91 ${esc(s.phone)}${s.gstin?' · GSTIN '+esc(s.gstin):''}</div></div></div>
  <div class="paper-meta"><div><span>Bill no.</span><b>${billNo(b)}</b></div><div><span>Date</span><b>${dt(b.created)}</b></div><div><span>Customer</span><b>${esc(b.custName)}</b>${b.custPhone?`<div class="tiny muted">+91 ${esc(b.custPhone)}</div>`:''}</div><div><span>Type</span><b>${b.orderId?'App order #'+esc(b.orderId):'Counter sale'}</b></div></div>
  <table class="btbl"><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${b.items.map(i=>`<tr><td>${esc(i.name)}<div class="tiny muted">${esc(i.unit)}</div></td><td>${i.qty}</td><td>${rs(i.price)}</td><td>${rs(i.price*i.qty)}</td></tr>`).join('')}</tbody></table>
  <div class="sum"><div><span>Subtotal · ${itemCount(b.items)} items</span><span>${rs(b.subtotal)}</span></div>${b.discount?`<div class="good"><span>Discount</span><span>−${rs(b.discount)}</span></div>`:''}${b.deliveryFee?`<div><span>Delivery</span><span>${rs(b.deliveryFee)}</span></div>`:''}<div class="tot"><span>Total</span><span>${rs(b.total)}</span></div><div><span>Paid by</span><b>${PAY[b.pay]}</b></div></div>
  <p class="tiny muted center" style="margin-top:12px">Thank you for your business</p></div>`}
function billText(b){const s=SHOP||{};return [s.shop,s.address,'Bill no: '+billNo(b)+'  |  '+dt(b.created),'Customer: '+b.custName,'----------------------------',...b.items.map(i=>`${i.name} (${i.unit}) x${i.qty} = ${rs(i.price*i.qty)}`),'----------------------------','Subtotal: '+rs(b.subtotal),...(b.discount?['Discount: -'+rs(b.discount)]:[]),...(b.deliveryFee?['Delivery: '+rs(b.deliveryFee)]:[]),'TOTAL: '+rs(b.total),'Paid by: '+PAY[b.pay]].join('\n')}
const BILLS={};
async function showBill(idOrBill){
  await shopInfo();const b=typeof idOrBill==='object'?idOrBill:(BILLS[idOrBill]||await api('/bills/'+idOrBill));BILLS[b.id]=b;
  const wa='https://wa.me/'+(b.custPhone?'91'+b.custPhone:'')+'?text='+encodeURIComponent(billText(b));
  modal(`${billHTML(b)}<div class="row wrap" style="margin-top:14px"><button class="btn light grow" data-a="copyBill" data-id="${b.id}">${icon('copy',17)}Copy</button><a class="btn ghost grow" href="${wa}" target="_blank" rel="noopener">${icon('send',17)}WhatsApp</a><button class="btn grow" data-a="print">${icon('file',17)}Print</button></div>
    ${b.clientId?`<p class="tiny muted center" style="margin-top:10px">This bill also shows in the client's app.</p>`:''}`,'Bill '+billNo(b));
}

/* =====================================================================
   LAYOUT
   ===================================================================== */
const NAV=[['dash','home','Dashboard'],['orders','inbox','Orders'],['newbill','plus','New bill'],['bills','receipt','Bills'],['clients','users','Clients'],['products','box','Products'],['settings','settings','Settings']];
const MNAV=[['dash','home','Home'],['orders','inbox','Orders'],['newbill','plus','New bill'],['clients','users','Clients'],['more','more','More']];
function shell(title,content,actions=''){
  const act=S.view==='client'?'clients':S.view;
  return `<div class="shell"><aside class="side"><div class="brand"><span class="mark">${LOGO}</span><div><b>${esc(SHOP?SHOP.shop:'Gopal Traders')}</b><span>Admin</span></div></div>
    ${NAV.map(n=>`<button class="${act===n[0]?'on':''}" data-a="nav" data-v="${n[0]}">${icon(n[1],20)}${n[2]}${n[0]==='orders'&&S.newCount?`<span class="cnt">${S.newCount}</span>`:''}</button>`).join('')}
    <button data-a="askLogout" style="margin-top:8px">${icon('logout',20)}Log out</button>
    <div class="foot">Client app: <a href="/" target="_blank" style="color:#fff">${esc(location.host)}</a></div></aside>
  <main class="main"><div class="top"><h1>${title}</h1>${actions}</div>${content}</main>
  <nav class="bnav">${MNAV.map(n=>`<button class="${(n[0]==='more'?['bills','products','settings'].includes(act):act===n[0])?'on':''}" data-a="${n[0]==='more'?'more':'nav'}" data-v="${n[0]}">${icon(n[1],22)}<span>${n[2]}</span>${n[0]==='orders'&&S.newCount?`<i class="cnt">${S.newCount}</i>`:''}</button>`).join('')}</nav></div>`;
}

/* =====================================================================
   LOGIN
   ===================================================================== */
function vLogin(){return `<div class="login"><div class="card"><div class="brand"><span class="mark">${LOGO}</span><h2>Gopal Traders</h2><span class="muted small">Admin login</span></div>
  <form data-form="login"><label class="field"><span>Username</span><input class="inp" name="username" autocomplete="username" required autofocus></label>
  <label class="field"><span>Password</span><input class="inp" name="password" type="password" autocomplete="current-password" required></label>
  <button class="btn block lg">Log in</button></form></div></div>`}

/* =====================================================================
   DASHBOARD
   ===================================================================== */
function vDash(){
  const s=need('sum','/summary');if(!s)return shell('Dashboard',spin());
  const by=k=>(s.today.find(x=>x.pay===k)||{t:0}).t,tot=s.today.reduce((a,x)=>a+x.t,0),n=s.today.reduce((a,x)=>a+x.n,0);
  const cnt=k=>(s.counts.find(x=>x.status===k)||{n:0}).n;
  const open=`<button class="openbtn ${s.open?'on':''}" data-a="toggleOpen"><span class="dot"></span>${s.open?'Taking orders':'Closed for orders'}<span class="switch ${s.open?'on':''}"></span></button>`;
  return shell('Dashboard',`
    <div class="grid g2">
      <div class="card hero"><div class="kpi"><span>Today's sales</span><b style="font-size:30px">${rs(tot)}</b><span>${n} bill${n===1?'':'s'}</span></div>
        <div class="split">${['cash','upi','credit'].map(k=>`<div><span>${PAY[k]}</span><b>${rs(by(k))}</b></div>`).join('')}</div></div>
      <div class="grid g2 keep">
        <button class="card kpi" data-a="nav" data-v="orders"><span class="ki" style="background:var(--b-l);color:var(--b)">${icon('inbox',20)}</span><span>New orders</span><b>${cnt('placed')}</b></button>
        <button class="card kpi" data-a="goOrders" data-id="active"><span class="ki" style="background:var(--p-l);color:var(--p)">${icon('clock',20)}</span><span>In progress</span><b>${cnt('accepted')+cnt('ready')}</b></button>
        <button class="card kpi" data-a="nav" data-v="clients"><span class="ki" style="background:var(--r-l);color:var(--r)">${icon('book',20)}</span><span>Credit to collect</span><b>${rs(s.credit)}</b></button>
        <button class="card kpi" data-a="nav" data-v="products"><span class="ki" style="background:var(--o-l);color:var(--o)">${icon('alert',20)}</span><span>Running low</span><b>${s.low.length}</b></button>
      </div></div>
    <div class="sec"><h2>New orders</h2><button class="btn sm ghost" data-a="nav" data-v="orders">All orders</button></div>
    ${s.newOrders.length?`<div class="ocards">${s.newOrders.map(orderCard).join('')}</div>`:`<div class="card">${empty('inbox','p','No new orders','New orders from clients show up here. This page checks every 15 seconds.')}</div>`}
    ${s.low.length?`<div class="sec"><h2>Running low</h2><button class="btn sm ghost" data-a="nav" data-v="products">Update stock</button></div><div class="card list">${s.low.map(p=>`<div class="li"><div class="li-b"><b>${esc(p.name)}</b><span>${esc(p.unit)}</span></div><span class="chip ${p.stock<=0?'c-red':'c-orange'}">${p.stock<=0?'Out of stock':p.stock+' left'}</span></div>`).join('')}</div>`:''}`,open);
}

/* =====================================================================
   ORDERS
   ===================================================================== */
function orderCard(o){
  const act={placed:`<button class="btn light" data-a="reject" data-id="${o.id}">Reject</button><button class="btn green" data-a="accept" data-id="${o.id}">${icon('check',17,2.4)}Accept</button>`,
    accepted:`<button class="btn light" data-a="reject" data-id="${o.id}">Reject</button><button class="btn" data-a="ready" data-id="${o.id}">${o.ful==='pickup'?'Ready for pickup':'Send out'}</button>`,
    ready:`<button class="btn green" data-a="complete" data-id="${o.id}">${icon('receipt',17)}${FUL[o.ful].done} · make bill</button>`,
    completed:o.billId?`<button class="btn light" data-a="showBill" data-id="${o.billId}">${icon('receipt',17)}View bill</button>`:''}[o.status]||'';
  ORD[o.id]=o;
  return `<div class="ocard"><div class="oc-h">${avatar(o.clientName,40)}<div class="grow"><b>${esc(o.clientName||'Client')}</b><span>${esc(o.clientPerson||'')} · #${o.id} · ${ago(o.created)}</span></div>${chip(o)}</div>
    <div class="oc-tags"><span>${icon(FUL[o.ful].icon,15)}${FUL[o.ful].short}</span><span>${icon('bag',15)}${itemCount(o.items)} packs</span>${o.clientPhone?`<a href="tel:+91${esc(o.clientPhone)}" style="display:flex;gap:4px;align-items:center">${icon('phone',14)}Call</a>`:''}<b>${rs(orderTotal(o))}</b></div>
    ${o.ful==='delivery'&&o.address?`<div class="small muted row">${icon('pin',15)}${esc(o.address)}</div>`:''}
    <div class="oc-items">${o.items.map(i=>`<div><span>${esc(i.name)}<em>${esc(i.unit)}</em></span><b>× ${i.qty}</b></div>`).join('')}</div>
    ${o.note?`<div class="note">${icon('note',15)}${esc(o.note)}</div>`:''}
    ${o.reason&&['rejected','cancelled'].includes(o.status)?`<div class="small muted">${o.status==='cancelled'?'Cancelled by client':'Reason: '+esc(o.reason)}</div>`:''}
    ${act?`<div class="oc-a">${act}</div>`:''}</div>`;
}
const ORD={};
function vOrders(){
  const tab=S.tab.orders,d=need('orders:'+tab,'/orders?tab='+tab);
  const seg=`<div class="seg">${[['new','New'],['active','In progress'],['done','Done']].map(t=>`<button class="${tab===t[0]?'on':''}" data-a="ordTab" data-id="${t[0]}">${t[1]}${d&&d.counts[t[0]]?`<i>${d.counts[t[0]]}</i>`:''}</button>`).join('')}</div>`;
  return shell('Orders',`${seg}<div style="height:14px"></div>${!d?spin():d.orders.length?`<div class="ocards">${d.orders.map(orderCard).join('')}</div>`:`<div class="card">${empty('inbox','p','Nothing here',tab==='new'?'New orders from clients show up here.':'No orders in this list yet.')}</div>`}`,
    `<button class="ibtn" data-a="reload" aria-label="Refresh">${icon('refresh',18)}</button>`);
}
function completeSheet(o){
  S.cmp={id:o.id,pay:'cash',qty:Object.fromEntries(o.items.map(i=>[i.pid,i.qty])),discount:o.discount||0};
  modal(`<p class="muted small" style="margin-bottom:10px">Change a quantity if you packed less than ordered. Unbilled packs go back into stock.</p>
    <div class="card" style="box-shadow:none;border:1.5px solid var(--line);padding:6px 12px">${o.items.map(i=>`<div class="ln"><div class="li-b"><b>${esc(i.name)}</b><span>${esc(i.unit)} · ${rs(i.price)} · ordered ${i.qty}</span></div><input class="qty" type="number" min="0" max="${i.qty}" value="${i.qty}" data-in="cmpQty" data-id="${i.pid}"></div>`).join('')}</div>
    <label class="field" style="margin-top:12px"><span>Discount (₹)</span><input class="inp" type="number" min="0" value="${o.discount||''}" placeholder="0" data-in="cmpDisc"></label>
    <span class="field" style="margin-bottom:6px"><span>Payment</span></span><div class="paygrid" id="cmpPay">${payBtns('cash','cmpPay')}</div>
    <div class="sumbox"><div class="tot"><span>Bill total</span><span id="cmpTot">${rs(cmpTotal(o))}</span></div></div>
    <button class="btn green block lg" style="margin-top:12px" data-a="doComplete">${icon('check',18,2.4)}Make bill</button>`,`#${o.id} · ${esc(o.clientName)}`);
}
function cmpTotal(o){const c=S.cmp;return Math.max(0,o.items.reduce((a,i)=>a+i.price*Math.min(i.qty,Math.max(0,+c.qty[i.pid]||0)),0)-(+c.discount||0)+o.deliveryFee)}
function payBtns(sel,action,keys=['cash','upi','credit']){return keys.map(k=>`<button class="${sel===k?'on':''}" data-a="${action}" data-id="${k}">${icon(PAY_ICON[k],20)}<span>${PAY[k]}</span></button>`).join('')}

/* =====================================================================
   NEW BILL (counter)
   ===================================================================== */
function vNewBill(){
  const P=need('prods','/products'),CL=need('clients','/clients');
  if(!P||!CL)return shell('New bill',spin());
  const nb=S.nb=S.nb||{items:{},rates:{},client:'',name:'',phone:'',discount:0,pay:'cash'};
  const q=(S.q.nb||'').toLowerCase(),cat=S.q.nbCat||'';
  const list=P.products.filter(p=>p.active&&(!cat||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q)));
  const lines=Object.entries(nb.items).map(([id,qt])=>({p:P.products.find(x=>x.id===id),q:qt})).filter(l=>l.p);
  const rate=l=>nb.rates[l.p.id]!=null?nb.rates[l.p.id]:l.p.price;
  const sub=lines.reduce((a,l)=>a+rate(l)*l.q,0),total=Math.max(0,sub-(+nb.discount||0));
  const left=`<div class="row wrap" style="margin-bottom:12px"><label class="search grow">${icon('search',18)}<input placeholder="Search products" value="${esc(S.q.nb||'')}" data-in="nbq"></label>
      <select class="inp" style="width:auto" data-in="nbCat"><option value="">All categories</option>${P.categories.map(c=>`<option value="${c.id}" ${cat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
    <div class="card list">${list.map(p=>{const qt=nb.items[p.id]||0;return `<div class="li">${thumb(p.cat)}<div class="li-b"><b>${esc(p.name)}</b><span>${esc(p.unit)} · ${rs(p.price)} · <span class="${p.stock<=5?'warn':''}">${p.stock} in stock</span></span></div>
      ${qt?`<div class="stepper"><button data-a="nbDec" data-id="${p.id}">${icon('minus',15,2.4)}</button><input type="number" min="0" value="${qt}" data-in="nbQty" data-id="${p.id}"><button data-a="nbInc" data-id="${p.id}">${icon('plus',15,2.4)}</button></div>`:`<button class="addbtn" data-a="nbInc" data-id="${p.id}">${icon('plus',15,2.6)}Add</button>`}</div>`}).join('')||empty('search','b','No products','Try another word.')}</div>`;
  const right=`<div class="card nb-side" id="nbSide"><h3 style="margin-bottom:10px">Bill</h3>
    <label class="field"><span>Client</span><select class="inp" data-in="nbClient"><option value="">Walk-in customer</option>${CL.filter(c=>c.active).map(c=>`<option value="${c.id}" ${nb.client===c.id?'selected':''}>${esc(c.biz||c.name)}${c.biz?' ('+esc(c.name)+')':''}</option>`).join('')}</select></label>
    ${nb.client?'':`<div class="row"><label class="field grow"><span>Name <em>optional</em></span><input class="inp" data-in="nbName" value="${esc(nb.name)}"></label><label class="field grow"><span>Phone <em>optional</em></span><input class="inp" inputmode="numeric" maxlength="10" data-in="nbPhone" value="${esc(nb.phone)}"></label></div>`}
    ${lines.length?`<div style="margin-bottom:12px">${lines.map(l=>`<div class="ln"><div class="li-b"><b>${esc(l.p.name)}</b><span>${esc(l.p.unit)} · ${l.q} ×</span></div><input class="rate" type="number" min="0" step="0.01" value="${rate(l)}" data-in="nbRate" data-id="${l.p.id}" title="Rate"><b style="min-width:76px;text-align:right">${rs(rate(l)*l.q)}</b><button class="ibtn sm" data-a="nbDel" data-id="${l.p.id}" aria-label="Remove">${icon('x',14)}</button></div>`).join('')}</div>`:`<p class="muted small" style="padding:10px 0 16px">Add products from the list.</p>`}
    <label class="field"><span>Discount (₹)</span><input class="inp" type="number" min="0" value="${nb.discount||''}" placeholder="0" data-in="nbDisc"></label>
    <span class="field" style="margin-bottom:6px"><span>Payment</span></span><div class="paygrid">${payBtns(nb.pay,'nbPay')}</div>
    <div class="sumbox"><div><span>${lines.length} products · ${lines.reduce((a,l)=>a+l.q,0)} packs</span><span>${rs(sub)}</span></div>${nb.discount?`<div class="good"><span>Discount</span><span>−${rs(nb.discount)}</span></div>`:''}<div class="tot"><span>Total</span><span id="nbTot">${rs(total)}</span></div></div>
    <button class="btn green block lg" style="margin-top:12px" data-a="nbSave" ${lines.length?'':'disabled'}>${icon('check',18,2.4)}Generate bill</button>
    ${lines.length?`<button class="btn light block" style="margin-top:8px" data-a="nbClear">Clear</button>`:''}</div>`;
  const bar=lines.length?`<button class="nbbar" data-a="nbJump"><span>${lines.length} products · <b>${rs(total)}</b></span><em>Review bill${icon('chev',16,2.4)}</em></button>`:'';
  return shell('New bill',`<div class="nb"><div>${left}</div>${right}</div>${bar}`);
}

/* =====================================================================
   BILLS
   ===================================================================== */
function vBills(){
  const f=S.tab.bills,d=need('bills:'+f,'/bills?f='+f);
  if(SHOP===null)shopInfo().then(render);
  const seg=`<div class="seg">${[['all','All'],['today','Today'],['counter','Counter'],['online','App'],['credit','Credit']].map(t=>`<button class="${f===t[0]?'on':''}" data-a="billTab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  if(d)d.forEach(b=>BILLS[b.id]=b);
  return shell('Bills',`${seg}<div style="height:14px"></div>${!d?spin():d.length?`<p class="label">${d.length} bills · ${rs(d.reduce((a,b)=>a+b.total,0))}</p><div class="card"><table class="tbl cards"><thead><tr><th>Bill</th><th>Customer</th><th>Date</th><th>Paid by</th><th class="num">Total</th></tr></thead><tbody>
    ${d.map(b=>`<tr class="click" data-a="showBill" data-id="${b.id}"><td><b>${billNo(b)}</b></td><td class="main-c">${esc(b.custName)}<div class="tiny muted">${b.orderId?'App order':'Counter'}</div></td><td class="muted small">${dt(b.created)}</td><td><span class="chip ${b.pay==='credit'?'c-red':'c-green'}">${PAY[b.pay]}</span></td><td class="num"><b>${rs(b.total)}</b></td></tr>`).join('')}</tbody></table></div>`
    :`<div class="card">${empty('receipt','g','No bills here','Counter bills and app-order bills show up here.')}</div>`}`,
    `<button class="btn" data-a="nav" data-v="newbill">${icon('plus',17,2.4)}New bill</button>`);
}

/* =====================================================================
   CLIENTS
   ===================================================================== */
function vClients(){
  const d=need('clients','/clients'),q=(S.q.cl||'').toLowerCase();
  const list=d?d.filter(c=>!q||(c.name+' '+(c.biz||'')+' '+c.phone).toLowerCase().includes(q)):[];
  const due=d?d.reduce((a,c)=>a+Math.max(0,c.balance),0):0;
  return shell('Clients',`<div class="row wrap" style="margin-bottom:14px"><label class="search grow">${icon('search',18)}<input placeholder="Search by name, shop or number" value="${esc(S.q.cl||'')}" data-in="clq"></label>${d?`<span class="chip c-red">Credit to collect: ${rs(due)}</span>`:''}</div>
    ${!d?spin():!d.length?`<div class="card">${empty('users','p','No clients yet','Add your clients here. Each one logs in to the app with their number and a 4-digit PIN.','<button class="btn" data-a="addClient">Add client</button>')}</div>`:
    `<div class="card"><table class="tbl cards dim"><thead><tr><th>Client</th><th>Phone</th><th>Last order</th><th class="num">Credit due</th><th></th></tr></thead><tbody>
      ${list.map(c=>`<tr class="click ${c.active?'':'off'}" data-a="openClient" data-id="${c.id}"><td class="main-c"><div class="row">${avatar(c.biz||c.name,36)}<div class="li-b"><b>${esc(c.biz||c.name)}</b><span>${esc(c.biz?c.name:'')}${c.active?'':' · Paused'}</span></div></div></td><td class="small">+91 ${esc(c.phone)}</td><td class="small muted hide-m">${c.lastOrder?ago(c.lastOrder):'No orders'}</td><td class="num"><b class="${c.balance>0?'bad':''}">${rs(c.balance)}</b></td><td class="hide-m">${icon('chev',16)}</td></tr>`).join('')}</tbody></table></div>`}`,
    `<button class="btn" data-a="addClient">${icon('plus',17,2.4)}Add client</button>`);
}
function clientForm(c){
  const pin=String(Math.floor(1000+Math.random()*9000));
  modal(`<form data-form="client" data-id="${c?c.id:''}">
    <label class="field"><span>Shop / business name</span><input class="inp" name="biz" value="${esc(c?c.biz:'')}" placeholder="e.g. Mohan General Store"></label>
    <label class="field"><span>Contact person</span><input class="inp" name="name" required value="${esc(c?c.name:'')}"></label>
    <div class="row"><label class="field grow"><span>Mobile number</span><input class="inp" name="phone" inputmode="numeric" maxlength="10" required value="${esc(c?c.phone:'')}"></label>
      <label class="field" style="width:130px"><span>${c?'New PIN <em>optional</em>':'Login PIN'}</span><input class="inp" name="pin" inputmode="numeric" maxlength="4" ${c?'placeholder="Keep"':`value="${pin}" required`}></label></div>
    <label class="field"><span>Address <em>for delivery</em></span><textarea class="inp" name="address" rows="2">${esc(c?c.address:'')}</textarea></label>
    <label class="field"><span>Credit limit (₹) <em>0 = no limit set</em></span><input class="inp" name="creditLimit" type="number" min="0" value="${c?c.creditLimit||0:0}"></label>
    ${c?`<label class="sw"><input type="checkbox" name="active" ${c.active?'checked':''}><span class="switch"></span><div><b>Can log in and order</b><small>Turn off to pause this client</small></div></label>`:''}
    <button class="btn block lg" style="margin-top:8px">${c?'Save changes':'Add client'}</button></form>`,c?'Edit client':'Add client');
}
function shareLogin(c,pin){
  const msg=`Namaste ${c.name.split(' ')[0]} ji,\nYou can now order from ${SHOP?SHOP.shop:'Gopal Traders'} on our app.\n\nOpen: ${location.origin}\nMobile: ${c.phone}\nPIN: ${pin}\n\nYou can change your PIN in the app.`;
  modal(`<p class="muted" style="margin-bottom:12px">Send the login details to ${esc(c.biz||c.name)}. The PIN is shown only now.</p>
    <div class="paper" style="white-space:pre-wrap">${esc(msg)}</div>
    <div class="row" style="margin-top:14px"><button class="btn light grow" data-a="copyText" data-id="${esc(msg)}">${icon('copy',17)}Copy</button><a class="btn grow" href="https://wa.me/91${esc(c.phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${icon('send',17)}Send on WhatsApp</a></div>`,'Login details');
}
function vClient(){
  const id=S.p.id,d=need('ledger:'+id,'/clients/'+id+'/ledger');
  if(SHOP===null)shopInfo().then(render);
  if(!d)return shell('Client',spin());
  const c=d.client;d.bills.forEach(b=>BILLS[b.id]=b);
  /* credit ledger: credit bills raise the balance, payments lower it */
  const ent=[...d.bills.filter(b=>b.pay==='credit').map(b=>({t:b.created,label:'Bill '+billNo(b),dr:b.total,id:b.id})),...d.payments.map(p=>({t:p.created,label:'Payment · '+(PAY[p.mode]||p.mode)+(p.note?' · '+p.note:''),cr:p.amount,pid:p.id}))].sort((a,b)=>a.t-b.t);
  let run=0;ent.forEach(e=>{run+=(e.dr||0)-(e.cr||0);e.bal=run});ent.reverse();
  const tab=S.tab.client||'ledger';
  return shell(esc(c.biz||c.name),`
    <div class="grid g3">
      <div class="card"><div class="row">${avatar(c.biz||c.name,48)}<div class="li-b"><b>${esc(c.name)}</b><span>+91 ${esc(c.phone)}</span><span>${esc(c.address||'No address')}</span></div></div>
        <div class="row" style="margin-top:12px"><a class="btn light sm grow" href="tel:+91${esc(c.phone)}">${icon('phone',15)}Call</a><button class="btn light sm grow" data-a="editClient" data-id="${c.id}">${icon('edit',15)}Edit</button><button class="btn light sm grow" data-a="resetPin" data-id="${c.id}">${icon('lock',15)}New PIN</button></div></div>
      <div class="card kpi"><span class="ki" style="background:var(--r-l);color:var(--r)">${icon('book',20)}</span><span>Credit due</span><b class="${d.balance>0?'bad':''}">${rs(d.balance)}</b>${c.creditLimit?`<span class="tiny">Limit ${rs(c.creditLimit)}</span>`:''}</div>
      <div class="card kpi"><span class="ki" style="background:var(--g-l);color:var(--g)">${icon('receipt',20)}</span><span>Total billed</span><b>${rs(d.bills.reduce((a,b)=>a+b.total,0))}</b><span class="tiny">${d.bills.length} bills · ${d.orderCount} app orders</span></div>
    </div>
    ${c.active?'':`<div class="note" style="margin-top:14px">${icon('alert',15)}This client is paused and can't log in.</div>`}
    <div class="row wrap" style="margin:20px 0 12px"><div class="seg">${[['ledger','Credit ledger'],['bills','All bills']].map(t=>`<button class="${tab===t[0]?'on':''}" data-a="clTab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div><span class="grow"></span><button class="btn green" data-a="addPayment" data-id="${c.id}">${icon('wallet',17)}Record payment</button></div>
    <div class="card">${tab==='ledger'?(ent.length?`<table class="tbl ledger"><thead><tr><th>Date</th><th>Entry</th><th class="num">Bill (Dr)</th><th class="num">Paid (Cr)</th><th class="num">Balance</th></tr></thead><tbody>
      ${ent.map(e=>`<tr ${e.id?`class="click" data-a="showBill" data-id="${e.id}"`:''}><td class="small muted">${dshort(e.t)}</td><td>${esc(e.label)}${e.pid?` <button class="ibtn sm" style="vertical-align:middle;margin-left:4px" data-a="askDelPay" data-id="${e.pid}" aria-label="Delete payment">${icon('trash',13)}</button>`:''}</td><td class="num dr">${e.dr?rs(e.dr):''}</td><td class="num cr">${e.cr?rs(e.cr):''}</td><td class="num"><b>${rs(e.bal)}</b></td></tr>`).join('')}</tbody></table>`:empty('book','r','No credit yet','Credit bills and payments for this client show up here.'))
    :(d.bills.length?`<table class="tbl cards"><tbody>${d.bills.map(b=>`<tr class="click" data-a="showBill" data-id="${b.id}"><td><b>${billNo(b)}</b></td><td class="main-c small muted">${dt(b.created)} · ${b.orderId?'App order':'Counter'}</td><td><span class="chip ${b.pay==='credit'?'c-red':'c-green'}">${PAY[b.pay]}</span></td><td class="num"><b>${rs(b.total)}</b></td></tr>`).join('')}</tbody></table>`:empty('receipt','g','No bills yet','Bills for this client show up here.'))}</div>`,
    `<button class="btn light" data-a="nav" data-v="clients">${icon('back',17)}All clients</button>`);
}

/* =====================================================================
   PRODUCTS
   ===================================================================== */
function vProducts(){
  const d=need('prods','/products');if(!d)return shell('Products',spin());
  const q=(S.q.pq||'').toLowerCase(),cat=S.q.pCat||'',lowOnly=S.q.low;
  const list=d.products.filter(p=>(!cat||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q))&&(!lowOnly||p.stock<=5));
  const low=d.products.filter(p=>p.stock<=5&&p.active).length;
  return shell('Products',`<div class="row wrap" style="margin-bottom:14px"><label class="search grow">${icon('search',18)}<input placeholder="Search products" value="${esc(S.q.pq||'')}" data-in="pq"></label>
      <select class="inp" style="width:auto" data-in="pCat"><option value="">All categories</option>${d.categories.map(c=>`<option value="${c.id}" ${cat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
      <button class="btn ${lowOnly?'':'light'}" data-a="lowOnly">${icon('alert',16)}Low stock${low?` (${low})`:''}</button></div>
    <p class="label">${list.length} products · type a stock number and press Enter to save</p>
    <div class="card"><table class="tbl cards dim"><thead><tr><th>Product</th><th class="hide-m">Category</th><th class="num">Rate</th><th>Stock</th><th>Shown</th><th></th></tr></thead><tbody>
    ${list.map(p=>`<tr class="${p.active?'':'off'}"><td class="main-c"><div class="row">${thumb(p.cat)}<div class="li-b"><b>${esc(p.name)}</b><span>${esc(p.unit)}${p.busyCode?' · Busy '+esc(p.busyCode):''}</span></div></div></td><td class="small muted hide-m">${esc(catName(p.cat))}</td>
      <td class="num"><button class="btn light sm" data-a="editPrice" data-id="${p.id}">${rs(p.price)}</button></td>
      <td><input class="stockin ${p.stock<=5?'low':''}" type="number" value="${p.stock}" data-in="stock" data-id="${p.id}" aria-label="Stock"></td>
      <td><button class="switch ${p.active?'on':''}" data-a="toggleActive" data-id="${p.id}" aria-label="Show to clients"></button></td>
      <td><button class="ibtn sm" data-a="editProduct" data-id="${p.id}" aria-label="Edit">${icon('edit',15)}</button></td></tr>`).join('')}</tbody></table>
      ${list.length?'':empty('box','p','No products','Nothing matches this search.')}</div>`,
    `<button class="btn" data-a="addProduct">${icon('plus',17,2.4)}Add product</button>`);
}
function productForm(p){
  const d=C.prods;
  modal(`<form data-form="product" data-id="${p?p.id:''}">
    <label class="field"><span>Product name</span><input class="inp" name="name" required value="${esc(p?p.name:'')}"></label>
    <div class="row"><label class="field grow"><span>Category</span><select class="inp" name="cat">${d.categories.map(c=>`<option value="${c.id}" ${p&&p.cat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label><label class="field grow"><span>Pack size</span><input class="inp" name="unit" required value="${esc(p?p.unit:'')}" placeholder="e.g. 25 kg bag"></label></div>
    <div class="row"><label class="field grow"><span>Rate (₹)</span><input class="inp" name="price" type="number" step="0.01" min="0" required value="${p?p.price:''}"></label><label class="field grow"><span>MRP (₹) <em>optional</em></span><input class="inp" name="mrp" type="number" step="0.01" min="0" value="${p?p.mrp:''}"></label><label class="field grow"><span>Stock</span><input class="inp" name="stock" type="number" required value="${p?p.stock:0}"></label></div>
    <label class="field"><span>Busy item code <em>for stock sync later</em></span><input class="inp" name="busyCode" value="${esc(p&&p.busyCode||'')}"></label>
    <label class="sw"><input type="checkbox" name="active" ${!p||p.active?'checked':''}><span class="switch"></span><div><b>Show to clients</b><small>Turn off to hide it from the app</small></div></label>
    <div class="row" style="margin-top:10px">${p?`<button type="button" class="btn danger" data-a="askDelProduct" data-id="${p.id}">${icon('trash',17)}</button>`:''}<button class="btn grow lg">${p?'Save':'Add product'}</button></div></form>`,p?'Edit product':'Add product');
}

/* =====================================================================
   SETTINGS
   ===================================================================== */
function vSettings(){
  const d=need('settings','/settings');if(!d)return shell('Settings',spin());
  const s=d.shop,cats=C.prods?C.prods.categories:null;if(!cats)need('prods','/products');
  const imgs=(cats||[]).map(c=>c.img).filter(Boolean);
  const bn=(s.banners||[]).concat([{},{},{}]).slice(0,Math.max(3,(s.banners||[]).length));
  return shell('Settings',`<div class="grid g2" style="align-items:start">
    <form class="card" data-form="settings"><h3 style="margin-bottom:14px">Shop</h3>
      <label class="field"><span>Shop name</span><input class="inp" name="shop" required value="${esc(s.shop)}"></label>
      <div class="row"><label class="field grow"><span>Owner</span><input class="inp" name="owner" value="${esc(s.owner)}"></label><label class="field grow"><span>Phone</span><input class="inp" name="phone" inputmode="numeric" maxlength="10" value="${esc(s.phone)}"></label></div>
      <label class="field"><span>Area <em>shown under the name</em></span><input class="inp" name="area" value="${esc(s.area)}"></label>
      <label class="field"><span>Address <em>printed on bills</em></span><textarea class="inp" name="address" rows="2">${esc(s.address)}</textarea></label>
      <label class="field"><span>GSTIN <em>optional</em></span><input class="inp" name="gstin" value="${esc(s.gstin)}"></label>
      <label class="sw"><input type="checkbox" name="open" ${s.open?'checked':''}><span class="switch"></span><div><b>Taking orders</b><small>Turn off to stop new orders from the app</small></div></label>
      <label class="sw"><input type="checkbox" name="delivery" ${s.delivery?'checked':''}><span class="switch"></span><div><b>Delivery</b><small>Clients can ask for delivery by your tempo</small></div></label>
      <div class="row"><label class="field grow"><span>Delivery charge (₹)</span><input class="inp" type="number" min="0" name="deliveryFee" value="${s.deliveryFee||0}"></label><label class="field grow"><span>Free above (₹)</span><input class="inp" type="number" min="0" name="freeAbove" value="${s.freeAbove||0}"></label><label class="field grow"><span>Minimum order (₹)</span><input class="inp" type="number" min="0" name="minOrder" value="${s.minOrder||0}"></label></div>
      <button class="btn block lg">Save shop details</button></form>
    <div>
      <form class="card" data-form="banners"><h3>Home banners</h3><p class="muted small" style="margin:4px 0 14px">Big cards at the top of the client app. Leave the title empty to hide one.</p>
        ${bn.map((b,i)=>`<div style="border:1.5px solid var(--line);border-radius:14px;padding:12px;margin-bottom:10px">
          <div class="row"><label class="field grow"><span>Title</span><input class="inp" name="title${i}" value="${esc(b.title||'')}" maxlength="60"></label><label class="field" style="width:120px"><span>Colour</span><select class="inp" name="color${i}">${BN_COLORS.map(c=>`<option ${b.color===c?'selected':''}>${c}</option>`).join('')}</select></label></div>
          <div class="row"><label class="field grow"><span>Small line on top</span><input class="inp" name="kicker${i}" value="${esc(b.kicker||'')}" maxlength="40"></label><label class="field grow"><span>Button</span><input class="inp" name="button${i}" value="${esc(b.button||'')}" maxlength="30"></label></div>
          <label class="field"><span>Text</span><input class="inp" name="text${i}" value="${esc(b.text||'')}" maxlength="90"></label>
          <div class="row"><label class="field grow"><span>Picture</span><select class="inp" name="img${i}">${imgs.map(m=>`<option ${b.img===m?'selected':''}>${m}</option>`).join('')}</select></label><label class="field grow"><span>Opens</span><select class="inp" name="cat${i}"><option value="">All products</option>${(cats||[]).map(c=>`<option value="${c.id}" ${b.cat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label></div>
          <input type="hidden" name="icon${i}" value="${esc(b.icon||'sparkle')}"></div>`).join('')}
        <button class="btn block">Save banners</button></form>
      <form class="card" data-form="password"><h3 style="margin-bottom:14px">Admin password</h3><p class="muted small" style="margin-bottom:12px">Logged in as <b>${esc(d.admin.username)}</b></p>
        <label class="field"><span>Current password</span><input class="inp" type="password" name="old" required autocomplete="current-password"></label>
        <label class="field"><span>New password <em>at least 8 characters</em></span><input class="inp" type="password" name="password" required minlength="8" autocomplete="new-password"></label>
        <button class="btn block light">Change password</button></form>
    </div></div>`);
}

/* =====================================================================
   ROUTER
   ===================================================================== */
const VIEWS={login:vLogin,dash:vDash,orders:vOrders,newbill:vNewBill,bills:vBills,clients:vClients,client:vClient,products:vProducts,settings:vSettings};
function render(){
  if(S.view!=='login'&&!store.get(TK))S.view='login';
  const fi=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.in:null,fid=fi?document.activeElement.dataset.id:null,caret=fi&&document.activeElement.selectionStart!=null?document.activeElement.selectionStart:null;
  document.getElementById('root').innerHTML=(VIEWS[S.view]||vDash)();
  if(fi){const el=document.querySelector(`#root [data-in="${fi}"]${fid?`[data-id="${fid}"]`:''}`);if(el){el.focus();try{caret!=null&&el.setSelectionRange(caret,caret)}catch(e){}}}
  document.title=(S.newCount?`(${S.newCount}) `:'')+'Admin · '+(SHOP?SHOP.shop:'Gopal Traders');
}
function go(v,p={}){S.view=v;S.p=p;closeModal();render();window.scrollTo(0,0)}

/* =====================================================================
   ACTIONS
   ===================================================================== */
function prodById(id){return C.prods&&C.prods.products.find(p=>p.id===id)}
const A={
  close:closeModal,closeBg:(d,e)=>{if(e.target.classList.contains('sheet-bg'))closeModal()},
  nav:d=>{drop(...({dash:['sum'],orders:['orders'],bills:['bills'],clients:['clients'],products:['prods'],settings:['settings'],newbill:['clients','prods']}[d.v]||[]));go(d.v)},
  more:()=>modal(`<div class="list">${[['bills','receipt','g','Bills'],['products','box','o','Products & stock'],['settings','settings','p','Settings']].map(n=>`<button class="li" data-a="nav" data-v="${n[0]}">${tint(n[2],n[1])}<div class="li-b"><b>${n[3]}</b></div>${icon('chev',16)}</button>`).join('')}<button class="li" data-a="askLogout">${tint('r','logout')}<div class="li-b"><b>Log out</b></div></button></div>`,'More'),
  goOrders:d=>{S.tab.orders=d.id;A.nav({v:'orders'})},
  ordTab:d=>{S.tab.orders=d.id;drop('orders');render()},
  billTab:d=>{S.tab.bills=d.id;drop('bills');render()},
  clTab:d=>{S.tab.client=d.id;render()},
  reload:(d,e,el)=>{drop('orders','sum');render()},
  askLogout:()=>confirmBox('Log out?','You will need the username and password to log in again.','Log out','logout','',true),
  logout:()=>{store.del(TK);Object.keys(C).forEach(k=>delete C[k]);go('login')},
  toggleOpen:(d,e,el)=>busy(el,async()=>{const s=await api('/settings',{method:'PUT',body:{open:!C.sum.open}});SHOP=s;C.sum.open=s.open;drop('settings');render();toast(s.open?'Taking orders again':'The app is closed for new orders')}),
  /* orders */
  accept:(d,e,el)=>busy(el,async()=>{await api('/orders/'+d.id+'/accept',{method:'POST'});drop('orders','sum');await poll(true);render();toast('Order accepted')}),
  ready:(d,e,el)=>busy(el,async()=>{await api('/orders/'+d.id+'/ready',{method:'POST'});drop('orders','sum');render();toast('Client can see it is ready')}),
  reject:d=>modal(`<form data-form="reject" data-id="${d.id}"><p class="muted small" style="margin-bottom:10px">The client sees this reason. Stock goes back.</p>${['Some items are out of stock','Shop is closed today','Can\'t deliver to this address','Please call the shop'].map((r,i)=>`<label class="sw" style="padding:6px 0"><input type="radio" name="reason" value="${esc(r)}" ${i?'':'checked'} style="display:inline;width:18px;height:18px;accent-color:var(--p)"><div>${esc(r)}</div></label>`).join('')}<button class="btn danger-solid block lg" style="margin-top:12px">Reject order</button></form>`,'Reject order #'+d.id),
  complete:d=>completeSheet(ORD[d.id]),
  cmpPay:d=>{S.cmp.pay=d.id;document.getElementById('cmpPay').innerHTML=payBtns(d.id,'cmpPay')},
  doComplete:(d,e,el)=>busy(el,async()=>{const o=ORD[S.cmp.id],c=S.cmp;const b=await api('/orders/'+o.id+'/complete',{method:'POST',body:{pay:c.pay,discount:+c.discount||0,items:o.items.map(i=>({pid:i.pid,qty:Math.min(i.qty,Math.max(0,+c.qty[i.pid]||0))}))}});drop('orders','sum','bills','clients','ledger','prods');render();await showBill(b);toast('Bill made. The client can see it in the app.')}),
  showBill:(d)=>showBill(d.id).catch(e=>toast(e.message,true)),
  copyBill:d=>A.copyText({id:billText(BILLS[d.id])}),
  copyText:d=>{try{navigator.clipboard.writeText(d.id).then(()=>toast('Copied'),()=>toast('Copy is blocked here',true))}catch(e){toast('Copy is blocked here',true)}},
  print:()=>window.print(),
  /* new bill */
  nbInc:d=>{const p=prodById(d.id),nb=S.nb;nb.items[p.id]=(nb.items[p.id]||0)+1;if(nb.items[p.id]>p.stock)toast(`${p.name}: only ${p.stock} in stock`,true);render()},
  nbDec:d=>{const nb=S.nb,q=(nb.items[d.id]||0)-1;if(q<=0)delete nb.items[d.id];else nb.items[d.id]=q;render()},
  nbDel:d=>{delete S.nb.items[d.id];delete S.nb.rates[d.id];render()},
  nbPay:d=>{S.nb.pay=d.id;render()},
  nbClear:()=>{S.nb=null;render()},
  nbJump:()=>document.getElementById('nbSide').scrollIntoView({behavior:'smooth',block:'start'}),
  nbSave:(d,e,el)=>busy(el,async()=>{const nb=S.nb;if(nb.pay==='credit'&&!nb.client){toast('Pick a client for a credit bill',true);return}
    const over=Object.entries(nb.items).map(([id,q])=>({p:prodById(id),q})).filter(l=>l.q>l.p.stock);
    const body={clientId:nb.client||null,custName:nb.name,custPhone:nb.phone,pay:nb.pay,discount:+nb.discount||0,items:Object.entries(nb.items).map(([id,q])=>({pid:id,qty:q,price:nb.rates[id]!=null?nb.rates[id]:undefined})),allowNegative:over.length>0};
    if(over.length&&!confirm(over.map(l=>l.p.name+': billing '+l.q+', stock shows '+l.p.stock).join('\n')+'\n\nMake the bill anyway?'))return;
    const b=await api('/bills',{method:'POST',body});S.nb=null;drop('prods','bills','sum','clients','ledger');render();await showBill(b);toast('Bill saved')}),
  /* clients */
  addClient:()=>clientForm(null),
  openClient:d=>{drop('ledger');S.tab.client='ledger';go('client',{id:d.id})},
  editClient:d=>clientForm(C['ledger:'+d.id].client),
  resetPin:d=>{const pin=String(Math.floor(1000+Math.random()*9000)),c=C['ledger:'+d.id].client;confirmBox('Set a new PIN?',`${c.biz||c.name} will be logged out and can log in again with the new PIN ${pin}.`,'Set PIN '+pin,'doResetPin',d.id+':'+pin)},
  doResetPin:(d,e,el)=>busy(el,async()=>{const [id,pin]=d.id.split(':');const c=await api('/clients/'+id,{method:'PUT',body:{pin}});await shopInfo();shareLogin(c,pin)}),
  addPayment:d=>modal(`<form data-form="payment" data-id="${d.id}"><label class="field"><span>Amount received (₹)</span><input class="inp" name="amount" type="number" min="1" step="0.01" required autofocus></label>
    <span class="field" style="margin-bottom:6px"><span>Mode</span></span><div class="paygrid four" id="payMode">${payBtns('cash','payMode',['cash','upi','bank','cheque'])}</div><input type="hidden" name="mode" value="cash">
    <label class="field"><span>Note <em>optional</em></span><input class="inp" name="note" placeholder="e.g. cheque no. or UPI ref"></label><button class="btn green block lg">Save payment</button></form>`,'Record payment'),
  payMode:d=>{document.getElementById('payMode').innerHTML=payBtns(d.id,'payMode',['cash','upi','bank','cheque']);document.querySelector('[data-form=payment] [name=mode]').value=d.id},
  askDelPay:(d,e)=>{e.stopPropagation();confirmBox('Delete this payment?','The client\'s credit due goes back up by this amount.','Delete','doDelPay',d.id,true)},
  doDelPay:(d,e,el)=>busy(el,async()=>{await api('/payments/'+d.id,{method:'DELETE'});drop('ledger','clients','sum');closeModal();render();toast('Payment deleted')}),
  /* products */
  lowOnly:()=>{S.q.low=!S.q.low;render()},
  addProduct:()=>productForm(null),editProduct:d=>productForm(prodById(d.id)),
  editPrice:d=>{const p=prodById(d.id);modal(`<form data-form="price" data-id="${p.id}"><p class="muted small" style="margin-bottom:10px">${esc(p.name)} · ${esc(p.unit)}</p><label class="field"><span>New rate (₹)</span><input class="inp" name="price" type="number" min="0" step="0.01" value="${p.price}" required autofocus></label><button class="btn block lg">Save rate</button></form>`,'Change rate')},
  toggleActive:(d,e,el)=>busy(el,async()=>{const p=prodById(d.id),np=await api('/products/'+p.id,{method:'PATCH',body:{active:!p.active}});Object.assign(p,np);render();toast(np.active?'Shown to clients':'Hidden from clients')}),
  askDelProduct:d=>confirmBox('Delete this product?','Old bills keep their lines. You can also just hide it instead.','Delete','doDelProduct',d.id,true),
  doDelProduct:(d,e,el)=>busy(el,async()=>{await api('/products/'+d.id,{method:'DELETE'});C.prods.products=C.prods.products.filter(p=>p.id!==d.id);closeModal();render();toast('Product deleted')}),
};
const F={
  login:f=>busy(f.querySelector('button'),async()=>{const r=await api('/login',{method:'POST',body:Object.fromEntries(new FormData(f))});store.set(TK,r.token);await shopInfo().catch(()=>{});go('dash');poll(true)}),
  reject:f=>busy(f.querySelector('button'),async()=>{await api('/orders/'+f.dataset.id+'/reject',{method:'POST',body:{reason:new FormData(f).get('reason')}});drop('orders','sum','prods');closeModal();await poll(true);render();toast('Order rejected')}),
  client:f=>busy(f.querySelector('button[class*=lg]'),async()=>{const fd=Object.fromEntries(new FormData(f)),id=f.dataset.id;
    const body={name:fd.name,biz:fd.biz,phone:fd.phone,address:fd.address,creditLimit:+fd.creditLimit||0};if(fd.pin)body.pin=fd.pin;if(id)body.active=!!fd.active;
    if(fd.pin&&!/^\d{4}$/.test(fd.pin)){toast('PIN must be 4 digits',true);return}
    const c=await api(id?'/clients/'+id:'/clients',{method:id?'PUT':'POST',body});drop('clients','ledger');await shopInfo();render();
    if(fd.pin)shareLogin(c,fd.pin);else{closeModal();toast('Client saved')}}),
  payment:f=>busy(f.querySelector('button.lg'),async()=>{const fd=Object.fromEntries(new FormData(f));const r=await api('/clients/'+f.dataset.id+'/payments',{method:'POST',body:fd});drop('ledger','clients','sum');closeModal();render();toast('Payment saved. Credit due now '+rs(r.balance))}),
  product:f=>busy(f.querySelector('button.lg'),async()=>{const fd=Object.fromEntries(new FormData(f)),id=f.dataset.id;const body={...fd,active:!!fd.active};
    const p=await api(id?'/products/'+id:'/products',{method:id?'PUT':'POST',body});if(id)Object.assign(prodById(id),p);else C.prods.products.unshift(p);closeModal();render();toast(id?'Product saved':'Product added')}),
  price:f=>busy(f.querySelector('button'),async()=>{const p=await api('/products/'+f.dataset.id,{method:'PATCH',body:{price:+new FormData(f).get('price')}});Object.assign(prodById(f.dataset.id),p);closeModal();render();toast('Rate saved')}),
  settings:f=>busy(f.querySelector('button.lg'),async()=>{const fd=Object.fromEntries(new FormData(f));fd.open=!!fd.open;fd.delivery=!!fd.delivery;SHOP=await api('/settings',{method:'PUT',body:fd});C.settings.shop=SHOP;drop('sum');render();toast('Shop details saved')}),
  banners:f=>busy(f.querySelector('button'),async()=>{const fd=Object.fromEntries(new FormData(f)),out=[];for(let i=0;i<6;i++){if(fd['title'+i]===undefined)break;if(fd['title'+i].trim())out.push({title:fd['title'+i],kicker:fd['kicker'+i],text:fd['text'+i],button:fd['button'+i],color:fd['color'+i],img:fd['img'+i],cat:fd['cat'+i],icon:fd['icon'+i]})}
    SHOP=await api('/settings',{method:'PUT',body:{banners:out}});C.settings.shop=SHOP;render();toast('Banners saved')}),
  password:f=>busy(f.querySelector('button'),async()=>{const r=await api('/password',{method:'PUT',body:Object.fromEntries(new FormData(f))});store.set(TK,r.token);f.reset();toast('Password changed')}),
};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const fn=A[el.dataset.a];if(!fn)return;if(el.tagName==='A')e.preventDefault();fn({...el.dataset},e,el)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();F[f.dataset.form](f)});
document.addEventListener('input',e=>{const el=e.target,k=el.dataset.in;if(!k)return;
  if(k==='nbq'){S.q.nb=el.value;render()}
  if(k==='nbCat'){S.q.nbCat=el.value;render()}
  if(k==='pq'){S.q.pq=el.value;render()}
  if(k==='pCat'){S.q.pCat=el.value;render()}
  if(k==='clq'){S.q.cl=el.value;render()}
  if(k==='nbClient'){S.nb.client=el.value;render()}
  if(k==='nbName')S.nb.name=el.value;
  if(k==='nbPhone')S.nb.phone=el.value.replace(/\D/g,'');
  if(k==='cmpQty'){S.cmp.qty[el.dataset.id]=+el.value;document.getElementById('cmpTot').textContent=rs(cmpTotal(ORD[S.cmp.id]))}
  if(k==='cmpDisc'){S.cmp.discount=+el.value||0;document.getElementById('cmpTot').textContent=rs(cmpTotal(ORD[S.cmp.id]))}
});
document.addEventListener('change',e=>{const el=e.target,k=el.dataset.in;if(!k)return;
  if(k==='nbQty'){const q=Math.max(0,Math.floor(+el.value||0));if(q)S.nb.items[el.dataset.id]=q;else delete S.nb.items[el.dataset.id];render()}
  if(k==='nbRate'){S.nb.rates[el.dataset.id]=Math.max(0,+el.value||0);render()}
  if(k==='nbDisc'){S.nb.discount=Math.max(0,+el.value||0);render()}
  if(k==='stock'){const p=prodById(el.dataset.id),v=Math.floor(+el.value);if(!Number.isFinite(v)||v===p.stock)return;api('/products/'+p.id,{method:'PATCH',body:{stock:v}}).then(np=>{Object.assign(p,np);drop('sum');toast(`${p.name}: stock ${v}`);if(document.activeElement!==el)render()}).catch(er=>toast(er.message,true))}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&['stock','nbQty','nbRate','nbDisc'].includes(e.target.dataset.in)){e.preventDefault();e.target.blur()}if(e.key==='Escape'&&modalOpen())closeModal()});

/* ---------- new-order alerts ---------- */
let audio;function beep(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();[0,.18].forEach(t=>{const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=880;o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(.18,audio.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+t+.16);o.start(audio.currentTime+t);o.stop(audio.currentTime+t+.17)})}catch(e){}}
async function poll(quiet){
  if(!store.get(TK)||S.view==='login')return;
  try{const s=await api('/summary');const n=(s.counts.find(x=>x.status==='placed')||{n:0}).n;
    if(!quiet&&n>S.newCount){beep();toast(n-S.newCount===1?'New order received':`${n-S.newCount} new orders`);drop('orders')}
    const changed=n!==S.newCount;S.newCount=n;
    if(S.view==='dash'){C.sum=s;if(!modalOpen()&&!document.activeElement.dataset.in)render()}
    else if(changed&&!modalOpen()&&!document.activeElement.dataset.in)render();
  }catch(e){}
}
setInterval(()=>poll(false),15000);

if(store.get(TK)){shopInfo().then(render).catch(()=>{});poll(true)}
render();
