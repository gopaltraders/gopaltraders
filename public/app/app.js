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
   Gopal Traders — client app (talks to the Node API)
   ===================================================================== */
const TK='gt-token',CK='gt-cart',OK='gt-onboarded';
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
let D=null,ORDERS=null,LEDGER=null,CAT={};
const S={view:'splash',p:{},busy:false,auth:{phone:'',slide:0},ui:{q:'',ful:'pickup',cat:null,note:''}};

/* ---------- API ---------- */
async function api(path,opt={}){
  const h={'content-type':'application/json'},t=store.get(TK);if(t)h.authorization='Bearer '+t;
  let r;
  try{r=await fetch('/api'+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined})}
  catch(e){throw new Error('No internet. Check your connection and try again.')}
  const j=await r.json().catch(()=>({}));
  if(r.status===401&&path!=='/login'){signOut();throw new Error(j.error||'Please log in again.')}
  if(!r.ok)throw new Error(j.error||'Something went wrong.');
  return j;
}
async function loadMe(){D=await api('/me');CAT=Object.fromEntries(D.categories.map(c=>[c.id,c]));if(!S.ui.cat||!CAT[S.ui.cat])S.ui.cat=D.categories[0]&&D.categories[0].id}
async function loadOrders(){ORDERS=await api('/orders')}
async function loadLedger(){LEDGER=await api('/bills');D.balance=LEDGER.balance}
function signOut(){store.del(TK);D=null;ORDERS=null;LEDGER=null;S.auth.slide=0;go('login')}

/* ---------- helpers ---------- */
const STATUS={placed:['New','c-blue'],accepted:['Being packed','c-purple'],ready:['Ready','c-yellow'],completed:['Completed','c-green'],rejected:['Not accepted','c-red'],cancelled:['Cancelled','c-grey']};
const PAY={cash:'Cash',upi:'UPI',credit:'Credit (udhaar)',bank:'Bank transfer',cheque:'Cheque'};
const FUL={pickup:{label:'Pick up from shop',short:'Pickup',icon:'store',done:'Collected',ready:'Ready for pickup'},delivery:{label:'Delivery by shop',short:'Delivery',icon:'truck',done:'Delivered',ready:'On the way'}};
const BN_COL={purple:'linear-gradient(135deg,#5B2BC9 0%,#8B5CF6 100%)',saffron:'linear-gradient(135deg,#E8590C 0%,#F59F00 100%)',green:'linear-gradient(135deg,#0B8A55 0%,#2FB574 100%)',blue:'linear-gradient(135deg,#1D5FA8 0%,#3AA0D8 100%)',red:'linear-gradient(135deg,#B4234A 0%,#E2557A 100%)'};
function statusLabel(o){if(o.status==='ready')return FUL[o.ful].ready;if(o.status==='completed')return FUL[o.ful].done;return STATUS[o.status][0]}
function shop(){return D?D.shop:{shop:'Gopal Traders',area:'Naya Bazar, Delhi'}}
function go(view,p={}){S.view=view;S.p=p;closeModal();render();window.scrollTo(0,0)}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function rs(n){return '₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})}
function ago(t){const m=Math.round((Date.now()-t)/60e3);if(m<1)return'just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+' hr ago';return Math.round(h/24)+' d ago'}
function dt(t){return new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function greet(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
function toast(msg,bad){const l=document.getElementById('layer');l.querySelectorAll('.toast').forEach(t=>t.remove());const d=document.createElement('div');d.className='toast'+(bad?' bad':'');d.innerHTML=icon(bad?'alert':'check',18,2.4)+'<span>'+esc(msg)+'</span>';l.appendChild(d);setTimeout(()=>d.remove(),2600)}
function initials(n){return (n||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}
const AV_COL=['#7B3FC4','#D06A36','#4E9A50','#C9476B','#3F88A8','#B07A10'];
function avatar(name,size=44){const c=AV_COL[(name||'').length%AV_COL.length];return `<div class="avatar" style="width:${size}px;height:${size}px;background:${c};font-size:${Math.round(size*.38)}px">${initials(name)}</div>`}
function ill(img,ic,t='p',cls=''){const [bg,fg]=TINT[t]||TINT.p;return `<div class="ill ${cls}" style="background:${bg};color:${fg}"><span class="ph">${icon(ic,24,1.6)}</span>${img?`<img src="/img/${esc(img)}" alt="" onload="this.parentNode.classList.add('loaded')" onerror="this.remove()">`:''}</div>`}
function catIll(c,cls=''){const x=CAT[c];return ill(x&&x.img,IC[c]?c:'box',CAT_TINT[c]||'p',cls)}
function chip(o){return `<span class="chip ${STATUS[o.status][1]}">${statusLabel(o)}</span>`}
function modal(html,title){document.getElementById('layer').innerHTML=`<div class="sheet-bg" data-a="closeModalBg"><div class="sheet"><div class="grab"></div>${title?`<div class="sheet-h"><h3>${title}</h3><button class="ibtn sm" data-a="closeModal">${icon('x',18)}</button></div>`:''}${html}</div></div>`}
function closeModal(){const l=document.getElementById('layer');if(l)l.querySelectorAll('.sheet-bg').forEach(x=>x.remove())}
function modalOpen(){return !!document.querySelector('#layer .sheet-bg')}
function confirmBox(title,msg,okLabel,okAction,okData='',danger=false){modal(`<p class="muted" style="margin-bottom:18px">${esc(msg)}</p><div class="row"><button class="btn light" style="flex:1" data-a="closeModal">Not now</button><button class="btn ${danger?'danger-solid':''}" style="flex:1" data-a="${okAction}" data-id="${esc(okData)}">${esc(okLabel)}</button></div>`,esc(title))}
function orderTotal(o){return o.subtotal+o.deliveryFee-o.discount}
function itemCount(items){return items.reduce((a,i)=>a+i.qty,0)}
function badge(ic,t='p',cls=''){const [bg,fg]=TINT[t]||TINT.p;return `<span class="badge-ic ${cls}" style="background:${bg};color:${fg}">${icon(ic,24,1.9)}</span>`}
function empty(ic,t,title,text,btn=''){return `<div class="empty">${badge(ic,t,'xl')}<h3>${title}</h3><p>${text}</p>${btn}</div>`}
function stepper(q,id){return `<div class="stepper sm"><button data-a="dec" data-id="${id}" aria-label="Less">${icon('minus',16,2.4)}</button><span>${q}</span><button data-a="inc" data-id="${id}" aria-label="More">${icon('plus',16,2.4)}</button></div>`}
function loading(){return `<div class="screen"><div class="loadwrap"><span class="spin"></span></div></div>`}
async function busy(btn,fn){if(S.busy)return;S.busy=true;if(btn){btn.disabled=true;btn.classList.add('wait')}try{await fn()}catch(e){toast(e.message,true)}finally{S.busy=false;if(btn&&btn.isConnected){btn.disabled=false;btn.classList.remove('wait')}}}

/* ---------- cart (kept on the phone) ---------- */
function cart(){try{return JSON.parse(store.get(CK)||'{}')}catch(e){return {}}}
function saveCart(c){store.set(CK,JSON.stringify(c))}
function product(id){return D.products.find(p=>p.id===id)}
function cartLines(){return Object.entries(cart()).map(([pid,q])=>{const p=product(pid);return p?{p,q}:null}).filter(Boolean)}
function cartCount(){return cartLines().reduce((a,l)=>a+l.q,0)}
function cartTotals(){const s=shop(),lines=cartLines(),sub=lines.reduce((a,l)=>a+l.p.price*l.q,0);const fee=S.ui.ful==='delivery'&&sub&&s.deliveryFee&&(!s.freeAbove||sub<s.freeAbove)?s.deliveryFee:0;return {sub,fee,total:sub+fee}}

/* ---------- bills ---------- */
function billNo(b){const p=(shop().shop||'BILL').split(/\s+/).map(w=>w[0]).join('').toUpperCase().slice(0,4);return p+'/'+String(b.no).padStart(4,'0')}
function billHTML(b){
  const s=shop();
  return `<div class="paper"><div class="paper-h"><span class="mark" style="width:34px;height:34px">${LOGO}</span><div><b>${esc(s.shop)}</b><div class="tiny muted">${esc(s.address)}</div><div class="tiny muted">Ph +91 ${esc(s.phone)}${s.gstin?' · GSTIN '+esc(s.gstin):''}</div></div></div>
    <div class="paper-meta"><div><span>Bill no.</span><b>${billNo(b)}</b></div><div><span>Date</span><b>${dt(b.created)}</b></div><div><span>Customer</span><b>${esc(b.custName)}</b></div><div><span>Type</span><b>${b.orderId?'App order':'Counter sale'}</b></div></div>
    <table class="btbl"><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amt</th></tr></thead><tbody>${b.items.map(i=>`<tr><td>${esc(i.name)}<div class="tiny muted">${esc(i.unit)}</div></td><td>${i.qty}</td><td>${rs(i.price)}</td><td>${rs(i.price*i.qty)}</td></tr>`).join('')}</tbody></table>
    <div class="sum"><div><span>Subtotal · ${itemCount(b.items)} items</span><span>${rs(b.subtotal)}</span></div>${b.discount?`<div class="good"><span>Discount</span><span>−${rs(b.discount)}</span></div>`:''}${b.deliveryFee?`<div><span>Delivery charge</span><span>${rs(b.deliveryFee)}</span></div>`:''}
      <div class="tot"><span>Total</span><span>${rs(b.total)}</span></div><div><span>Paid by</span><b>${PAY[b.pay]}</b></div></div>
    <p class="tiny muted" style="text-align:center;margin-top:12px">Thank you for your order</p></div>`;
}
function billText(b){const s=shop();return [s.shop,s.address,'Bill no: '+billNo(b)+'  |  '+dt(b.created),'Customer: '+b.custName,'----------------------------',...b.items.map(i=>`${i.name} (${i.unit}) x${i.qty} = ${rs(i.price*i.qty)}`),'----------------------------','Subtotal: '+rs(b.subtotal),...(b.discount?['Discount: -'+rs(b.discount)]:[]),...(b.deliveryFee?['Delivery: '+rs(b.deliveryFee)]:[]),'TOTAL: '+rs(b.total),'Paid by: '+PAY[b.pay]].join('\n')}
function findBill(id){return LEDGER&&LEDGER.bills.find(b=>b.id===id)}
async function showBill(id){
  if(!findBill(id))await loadLedger();const b=findBill(id);if(!b){toast('Bill not found',true);return}
  modal(`${billHTML(b)}<div class="row" style="margin-top:14px"><button class="btn ghost" style="flex:1" data-a="copyBill" data-id="${b.id}">${icon('copy',18)}Copy</button><a class="btn" style="flex:1" href="https://wa.me/?text=${encodeURIComponent(billText(b))}" target="_blank" rel="noopener">${icon('share',18)}WhatsApp</a></div>`,'Bill');
}

/* =====================================================================
   SCREEN CHROME
   ===================================================================== */
const NAV=[['home','home','Home'],['cats','grid','Products'],['orders','bag','Orders'],['mybills','receipt','Bills'],['account','user','Me']];
const BACK={cats:'home',search:'home',cart:'home',placed:'home',track:'orders',orders:'home',mybills:'home',account:'home'};
function activeNav(){return ({search:'home',cart:'home',placed:'orders',track:'orders'})[S.view]||S.view}
function bnav(){const act=activeNav(),live=(ORDERS||[]).filter(o=>['placed','accepted','ready'].includes(o.status)).length;
  return `<nav class="bnav">${NAV.map(n=>`<button class="${act===n[0]?'on':''}" data-a="go" data-v="${n[0]}"><span class="ni">${icon(n[1],22)}${n[0]==='orders'&&live?`<i class="badge">${live}</i>`:''}</span><span>${n[2]}</span></button>`).join('')}</nav>`}
function page(content,o={}){
  const nav=o.nav!==false;
  const hdr=o.header!==undefined?o.header:`<header class="hdr">${o.back?`<button class="ibtn" data-a="go" data-v="${o.back}" aria-label="Back">${icon('back',20)}</button>`:''}<div class="hdr-t"><h1>${o.title||''}</h1></div><div class="hdr-a">${o.actions||''}</div></header>`;
  return `<div class="screen ${nav?'has-nav':''} ${o.bar?'has-bar':''}">${hdr}<main class="body">${content}</main>${o.bar?`<div class="actbar ${nav?'':'no-nav'}">${o.bar}</div>`:''}${nav?bnav():''}</div>`;
}

/* =====================================================================
   START, ONBOARDING, LOGIN
   ===================================================================== */
const ONB=[
  ['send','Order from Gopal Traders','Send your order straight from your phone, any time of day.'],
  ['refresh','Your usual items, one tap','Repeat a past order in seconds and change only what you need.'],
  ['truck','Pickup or delivery','Collect from the shop or get it sent with our tempo.'],
  ['receipt','Bills and credit in one place','Every bill and your credit balance, always up to date.'],
];
let SHOPNAME={shop:'Gopal Traders',area:'Naya Bazar, Delhi',phone:''};
async function boot(){
  const t0=Date.now();
  api('/shop').then(s=>{SHOPNAME=s}).catch(()=>{});
  let next;
  if(store.get(TK)){try{await loadMe();loadOrders().then(()=>{if(S.view==='home')render()}).catch(()=>{});next='home'}catch(e){next=store.get(TK)?'offline':'login';S.err=e.message}}
  else next=store.get(OK)?'login':'onboard';
  setTimeout(()=>go(next),Math.max(0,900-(Date.now()-t0)));
}
function vSplash(){return `<div class="splash"><div class="splash-c fade-up"><span class="mark" style="width:88px;height:88px">${LOGO}</span><div class="brand">${esc(SHOPNAME.shop)}</div><p>Wholesale · ${esc(SHOPNAME.area)}</p></div></div>`}
function vOffline(){return `<div class="done">${badge('alert','o','hero')}<div class="fade-up"><h2>Can't connect</h2><p>${esc(S.err||'Check your internet and try again.')}</p></div><button class="btn block lg" data-a="retry">${icon('refresh',20)}Try again</button></div>`}
function vOnboard(){
  const i=S.auth.slide,s=ONB[i],last=i===ONB.length-1;
  return `<div class="onb"><button class="skip" data-a="skipOnb">Skip</button><div class="onb-art" key="${i}"><span class="ring r3"></span><span class="ring r2"></span><span class="onb-ic">${icon(s[0],52,1.7)}</span></div>
    <div class="onb-b fade-up" key="${i}"><div class="dots">${ONB.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><h2>${s[1]}</h2><p>${s[2]}</p></div>
    <div class="onb-f"><button class="btn block lg" data-a="nextOnb">${last?'Get started':'Next'}${icon('chev',20,2.2)}</button></div></div>`;
}
function vLogin(){
  return `<div class="auth"><div class="auth-top"><span class="mark" style="width:64px;height:64px">${LOGO}</span><b>${esc(SHOPNAME.shop)}</b><span>Wholesale · ${esc(SHOPNAME.area)}</span></div><div class="auth-card fade-up">
    <h2>Welcome</h2><p class="muted">Log in with your registered mobile number and the 4-digit PIN from ${esc(SHOPNAME.shop)}.</p>
    <form data-form="login" style="margin-top:18px">
      <p class="field-l">Mobile number</p><div class="phone-in"><b>+91</b><input id="ph" inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="98765 43210" value="${esc(S.auth.phone)}" autofocus></div>
      <p class="field-l" style="margin-top:16px">PIN</p><div class="otp pin">${[0,1,2,3].map(i=>`<input type="password" inputmode="numeric" maxlength="1" data-otp="${i}" aria-label="PIN digit ${i+1}">`).join('')}</div>
      <button class="btn block lg" id="loginBtn">Log in</button></form>
    <div class="hint">${icon('lock',16)}<span>New client or forgot your PIN? Call ${esc(SHOPNAME.shop)}${SHOPNAME.phone?` on <a href="tel:+91${esc(SHOPNAME.phone)}">+91 ${esc(SHOPNAME.phone)}</a>`:''} and they will set it up.</span></div>
  </div></div>`;
}

/* =====================================================================
   CLIENT SCREENS
   ===================================================================== */
function myOrders(){return (ORDERS||[]).slice().sort((a,b)=>b.created-a.created)}
function usualItems(){const c={};myOrders().forEach(o=>o.items.forEach(i=>{c[i.pid]=(c[i.pid]||0)+i.qty}));return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([id])=>product(id)).filter(Boolean).slice(0,6)}
function prow(p){
  const q=cart()[p.id]||0;
  const btn=p.stock<=0?`<span class="oos">Out of stock</span>`:(q?stepper(q,p.id):`<button class="addbtn" data-a="inc" data-id="${p.id}">${icon('plus',16,2.6)}Add</button>`);
  return `<div class="prow ${q?'in':''}">${catIll(p.cat,'prow-ill')}<div class="prow-b"><b>${esc(p.name)}</b><span>${esc(p.unit)}</span><em>${rs(p.price)}${p.stock<=5&&p.stock>0?` <i>· ${p.stock} left</i>`:''}</em></div>${btn}</div>`;
}
function plist(list){return `<div class="plist">${list.map(prow).join('')}</div>`}
function cartBar(){const n=cartCount();if(!n)return'';const t=cartTotals(),k=cartLines().length;
  return `<button class="cartbar" data-a="go" data-v="cart"><span class="cb-i">${icon('bag',20)}<i>${n}</i></span><div><b>${rs(t.sub)}</b><span>${k} product${k===1?'':'s'} · ${n} pack${n===1?'':'s'}</span></div><span class="cb-go">Review order${icon('chev',18,2.2)}</span></button>`}
function banners(){
  const list=(shop().banners||[]).filter(b=>b.title);if(!list.length)return'';
  return `<div class="bnrs" id="bnrs">${list.map(n=>`<button class="bnr" style="background:${BN_COL[n.color]||BN_COL.purple}" data-a="${n.cat&&CAT[n.cat]?'openCat':'go'}" ${n.cat&&CAT[n.cat]?`data-id="${esc(n.cat)}"`:'data-v="cats"'}>
    <div class="bnr-t"><span class="bnr-k">${icon(IC[n.icon]?n.icon:'sparkle',14,2.2)}${esc(n.kicker)}</span><b>${esc(n.title)}</b><span class="bnr-s">${esc(n.text)}</span>${n.button?`<em>${esc(n.button)}${icon('chev',14,2.6)}</em>`:''}</div>
    <div class="bnr-img">${ill(n.img,'image','p','bnr-ill')}</div></button>`).join('')}</div>
    ${list.length>1?`<div class="bdots" id="bdots">${list.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}`;
}
document.addEventListener('scroll',e=>{const el=e.target;if(!el||el.id!=='bnrs')return;const i=Math.round(el.scrollLeft/el.clientWidth);document.querySelectorAll('#bdots i').forEach((d,j)=>d.classList.toggle('on',i===j))},true);
let bnrHold=0;document.addEventListener('touchstart',e=>{if(e.target.closest&&e.target.closest('#bnrs'))bnrHold=Date.now()},{passive:true});
setInterval(()=>{const el=document.getElementById('bnrs');if(!el||Date.now()-bnrHold<6000)return;const i=Math.round(el.scrollLeft/el.clientWidth),n=el.children.length;el.scrollTo({left:((i+1)%n)*el.clientWidth,behavior:'smooth'})},4500);

function vHome(){
  const s=shop(),u=D.client;
  const header=`<header class="home-h"><div class="hh-top"><div class="hh-who">${avatar(u.biz||u.name,40)}<div><span class="kicker">${greet()}</span><b>${esc(u.biz||u.name)}</b></div></div><div class="hdr-a"><button class="ibtn" data-a="support" aria-label="Call the shop">${icon('phone',20)}</button></div></div>
    <label class="search">${icon('search',18)}<input placeholder="Search products" value="${esc(S.ui.q)}" data-in="search"></label></header>`;
  const live=myOrders().find(o=>['placed','accepted','ready'].includes(o.status)),last=myOrders()[0],usual=usualItems();
  if(!s.open)return page(`${live?liveCard(live):''}${empty('moon','b',`${esc(s.shop)} is closed`,'We aren\'t taking orders right now. Please check back a little later.',`<button class="btn ghost" data-a="go" data-v="orders">View my orders</button>`)}`,{header});
  return page(`
    ${live?liveCard(live):''}
    ${banners()}
    <div class="qgrid">
      <button data-a="${last?'reorder':'go'}" data-id="${last?last.id:''}" data-v="cats">${badge('refresh','p')}<span>Repeat order</span></button>
      <button data-a="go" data-v="cats">${badge('grid','o')}<span>Products</span></button>
      <button data-a="go" data-v="orders">${badge('bag','b')}<span>Orders</span></button>
      <button data-a="go" data-v="mybills">${badge('receipt','g')}<span>Bills</span></button>
    </div>
    ${D.balance>0?`<button class="creditbar" data-a="go" data-v="mybills">${badge('book','r')}<div><span>Credit due</span><b>${rs(D.balance)}</b></div><em>View bills${icon('chev',16,2.2)}</em></button>`:''}
    ${usual.length?`<div class="sec-h"><h3>Your usual items</h3></div>${plist(usual)}`:''}
    <div class="sec-h"><h3>Browse</h3><button data-a="go" data-v="cats">All products</button></div>
    <div class="clist">${D.categories.map(c=>{const n=D.products.filter(p=>p.cat===c.id).length;return n?`<button data-a="openCat" data-id="${c.id}">${catIll(c.id,'cl-ill')}<span>${esc(c.name)}</span><em>${n}</em></button>`:''}).join('')}</div>
    ${cartBar()}`,{header});
}
function liveCard(o){return `<button class="live" data-a="track" data-id="${o.id}"><span class="live-i">${icon(o.status==='ready'?'check':'clock',20)}</span><div><b>Order #${o.id} · ${statusLabel(o)}</b><span>${itemCount(o.items)} packs · ${rs(orderTotal(o))}</span></div>${icon('chev',18)}</button>`}
function vCats(){
  const cats=D.categories.filter(c=>D.products.some(p=>p.cat===c.id)),cat=cats.some(c=>c.id===S.ui.cat)?S.ui.cat:(cats[0]&&cats[0].id),prods=D.products.filter(p=>p.cat===cat);
  return page(`<div class="chipbar">${cats.map(c=>`<button class="${c.id===cat?'on':''}" data-a="openCat" data-id="${c.id}">${esc(c.name)}</button>`).join('')}</div>
    ${prods.length?plist(prods):empty('box','p','Nothing here yet','No products in this category right now.')}${cartBar()}`,
    {title:'Products',actions:`<button class="ibtn" data-a="focusSearch" aria-label="Search">${icon('search',20)}</button>`});
}
function vSearch(){
  const q=S.ui.q.trim().toLowerCase(),res=D.products.filter(p=>p.name.toLowerCase().includes(q)||(CAT[p.cat]&&CAT[p.cat].name.toLowerCase().includes(q)));
  const header=`<header class="hdr"><button class="ibtn" data-a="clearSearch" aria-label="Back">${icon('back',20)}</button><label class="search grow">${icon('search',18)}<input placeholder="Search products" value="${esc(S.ui.q)}" data-in="search" autofocus></label></header>`;
  return page(`${q?`<p class="label" style="margin-top:6px">${res.length} results</p>`:''}${res.length?plist(res):empty('search','b','No results','Try another word, or ask for it in your order note.')}${cartBar()}`,{header});
}
function vCart(){
  const lines=cartLines(),u=D.client,s=shop();
  if(!lines.length)return page(empty('bag','r','Your order is empty','Add products, or repeat a past order from your orders list.',`<button class="btn" data-a="go" data-v="cats">Browse products</button>`),{title:'Your order',back:'home',nav:false});
  if(!s.delivery)S.ui.ful='pickup';
  const t=cartTotals(),short=s.minOrder&&t.sub<s.minOrder;
  return page(`
    <div class="seg2">${['pickup','delivery'].filter(f=>f==='pickup'||s.delivery).map(f=>`<button class="${S.ui.ful===f?'on':''}" data-a="ful" data-id="${f}">${icon(FUL[f].icon,20)}<div><b>${FUL[f].short}</b><span>${f==='pickup'?'Collect from the shop':'Shop sends it to you'}</span></div></button>`).join('')}</div>
    ${S.ui.ful==='delivery'?`<button class="addr" data-a="editAddress">${icon('pin',20)}<div><b>Deliver to</b><span>${esc(u.address||'Add your address')}</span></div><em>${u.address?'Change':'Add'}</em></button>`:`<div class="addr static">${icon('store',20)}<div><b>Pick up from</b><span>${esc(s.address)}</span></div></div>`}
    <div class="card list">${lines.map(l=>`<div class="li"><div class="li-b"><b>${esc(l.p.name)}</b><span>${esc(l.p.unit)} · ${rs(l.p.price)}</span></div><div class="li-r"><b>${rs(l.p.price*l.q)}</b>${stepper(l.q,l.p.id)}</div></div>`).join('')}
      <button class="li addmore" data-a="go" data-v="cats">${icon('plus',18,2.4)}Add more products</button></div>
    <label class="card notebox">${icon('note',20)}<textarea rows="2" data-in="note" placeholder="Note for the shop, e.g. send with the morning tempo">${esc(S.ui.note)}</textarea></label>
    <div class="card sum"><div><span>${lines.length} products · ${cartCount()} packs</span><span>${rs(t.sub)}</span></div>${t.fee?`<div><span>Delivery</span><span>${rs(t.fee)}</span></div>`:''}
      <div class="tot"><span>Estimated total</span><span>${rs(t.total)}</span></div><p class="tiny muted">Final amount and payment are confirmed on the bill.</p>${short?`<p class="tiny warn">Minimum order is ${rs(s.minOrder)}.</p>`:''}</div>`,
    {title:'Your order',back:'home',nav:false,bar:`<div class="bar-t"><span>Total</span><b>${rs(t.total)}</b></div><button class="btn lg grow" data-a="placeOrder" ${short?'disabled':''}>Place order${icon('send',18)}</button>`});
}
function vPlaced(){
  const o=(ORDERS||[]).find(x=>x.id===S.p.id);if(!o)return vOrders();
  return page(`<div class="done in">${badge('check','g','hero')}<div class="fade-up"><h2>Order placed</h2><p>Order #${o.id} has reached ${esc(shop().shop)}. You'll see an update here when it's accepted.</p></div>
    <div class="col"><button class="btn block lg" data-a="track" data-id="${o.id}">View order</button><button class="btn block light" data-a="go" data-v="home">Back to home</button></div></div>`,{header:'',nav:false});
}
function tsteps(o){return [['placed','Order placed',shop().shop+' has your order'],['accepted','Being packed','Your order is being packed'],['ready',FUL[o.ful].ready,o.ful==='pickup'?'Ready at the counter':'On its way to you'],['completed',FUL[o.ful].done,'Your bill is ready']]}
function vTrack(){
  const o=(ORDERS||[]).find(x=>x.id===S.p.id);if(!o)return vOrders();
  const steps=tsteps(o),idx=Math.max(0,steps.findIndex(s=>s[0]===o.status)),bad=['rejected','cancelled'].includes(o.status),done=o.status==='completed';
  const ic=bad?['alert','r']:done?['check','g']:o.status==='placed'?['send','p']:['bag','y'];
  return page(`
    <div class="status-card">${badge(ic[0],ic[1],'lg')}<div class="status-b"><span class="kicker">${FUL[o.ful].label}</span><h2>${bad?(o.status==='rejected'?'Order not accepted':'Order cancelled'):steps[idx][1]}</h2><p>${bad?esc(o.reason||'Please call the shop.'):steps[idx][2]}</p>
      ${done&&o.billId?`<button class="btn block" data-a="showBill" data-id="${o.billId}">${icon('receipt',18)}View bill</button>`:''}</div></div>
    ${!bad?`<div class="card"><div class="tl">${steps.map((s,i)=>{const st=i<idx||done?'done':i===idx?'cur':'';return `<div class="tl-i ${st}"><span class="tl-d">${st==='done'?icon('check',14,3):''}</span><div><b>${s[1]}</b><span>${o.history[s[0]]?dt(o.history[s[0]]):''}</span></div></div>`}).join('')}</div></div>`:''}
    <div class="card list"><div class="list-h"><b>Products</b><span>${itemCount(o.items)} packs</span></div>${o.items.map(i=>`<div class="li sm"><div class="li-b"><b>${esc(i.name)}</b><span>${esc(i.unit)} × ${i.qty}</span></div><b>${rs(i.price*i.qty)}</b></div>`).join('')}
      ${o.note?`<div class="note">${icon('note',16)}${esc(o.note)}</div>`:''}<div class="li sm tot"><span>${done?'Total':'Estimated total'}</span><b>${rs(orderTotal(o))}</b></div></div>
    <button class="btn block ghost" data-a="reorder" data-id="${o.id}">${icon('refresh',18)}Order these again</button>
    ${o.status==='placed'?`<button class="btn block danger" style="margin-top:10px" data-a="askCancel" data-id="${o.id}">Cancel order</button>`:''}
    <button class="btn block light" style="margin-top:10px" data-a="support">${icon('phone',18)}Call ${esc(shop().shop)}</button>`,
    {title:'Order #'+o.id,back:'orders',nav:false});
}
function orow(o){const t=o.status==='completed'?'g':['rejected','cancelled'].includes(o.status)?'r':'p';return `<div class="orow2"><button class="orow" data-a="track" data-id="${o.id}"><span class="orow-i" style="background:${TINT[t][0]};color:${TINT[t][1]}">${icon(FUL[o.ful].icon,20)}</span><div class="orow-b"><div class="row between"><b>Order #${o.id}</b>${chip(o)}</div><span>${itemCount(o.items)} packs · ${rs(orderTotal(o))} · ${ago(o.created)}</span></div></button>${['completed','cancelled','rejected'].includes(o.status)?`<button class="again" data-a="reorder" data-id="${o.id}">${icon('refresh',15,2.2)}Repeat</button>`:''}</div>`}
function vOrders(){
  if(!ORDERS){loadOrders().then(render).catch(e=>toast(e.message,true));return loading()}
  const list=myOrders(),act=list.filter(o=>['placed','accepted','ready'].includes(o.status)),past=list.filter(o=>!act.includes(o));
  if(!list.length)return page(empty('bag','p','No orders yet','Your orders with '+esc(shop().shop)+' will show up here.',`<button class="btn" data-a="go" data-v="cats">Browse products</button>`),{title:'Orders'});
  return page(`${act.length?`<p class="label">In progress</p><div class="card list">${act.map(orow).join('')}</div>`:''}${past.length?`<p class="label">Past orders</p><div class="card list">${past.map(orow).join('')}</div>`:''}`,{title:'Orders',actions:`<button class="ibtn" data-a="refresh" aria-label="Refresh">${icon('refresh',20)}</button>`});
}
function vMyBills(){
  if(!LEDGER){loadLedger().then(render).catch(e=>toast(e.message,true));return loading()}
  const tab=S.ui.btab||'bills',bills=LEDGER.bills,pays=LEDGER.payments,tot=bills.reduce((s,b)=>s+b.total,0);
  const rows=tab==='bills'?bills.map(b=>`<button class="orow" data-a="showBill" data-id="${b.id}"><span class="orow-i" style="background:${TINT[b.pay==='credit'?'r':'g'][0]};color:${TINT[b.pay==='credit'?'r':'g'][1]}">${icon(b.pay==='credit'?'book':'receipt',20)}</span><div class="orow-b"><div class="row between"><b>${billNo(b)}</b><b>${rs(b.total)}</b></div><span>${dt(b.created)} · ${PAY[b.pay]}</span></div></button>`).join('')
    :pays.map(p=>`<div class="orow"><span class="orow-i" style="background:${TINT.g[0]};color:${TINT.g[1]}">${icon('wallet',20)}</span><div class="orow-b"><div class="row between"><b>Payment received</b><b class="good">${rs(p.amount)}</b></div><span>${dt(p.created)} · ${PAY[p.mode]||p.mode}${p.note?' · '+esc(p.note):''}</span></div></div>`).join('');
  return page(`<div class="kpis two-k"><div class="kpi"><span class="kpi-i" style="background:${TINT.g[0]};color:${TINT.g[1]}">${icon('receipt',20)}</span><span>Total billed</span><b>${rs(tot)}</b></div><div class="kpi"><span class="kpi-i" style="background:${TINT.r[0]};color:${TINT.r[1]}">${icon('book',20)}</span><span>Credit due</span><b>${rs(Math.max(0,LEDGER.balance))}</b></div></div>
    <div class="seg" style="margin-top:14px">${[['bills','Bills',bills.length],['pays','Payments',pays.length]].map(t=>`<button class="${tab===t[0]?'on':''}" data-a="btab" data-id="${t[0]}">${t[1]}<i>${t[2]}</i></button>`).join('')}</div>
    ${rows?`<div class="card list">${rows}</div>`:empty(tab==='bills'?'receipt':'wallet','g',tab==='bills'?'No bills yet':'No payments yet',tab==='bills'?'Every bill from '+esc(shop().shop)+' is saved here.':'Payments you make against credit show up here.')}`,{title:'Bills'});
}
function vAccount(){
  const u=D.client,s=shop();
  const it=(ic,t,label,sub,a)=>`<button class="li" data-a="${a}"><span class="li-ic" style="background:${TINT[t][0]};color:${TINT[t][1]}">${icon(ic,20)}</span><div class="li-b"><b>${label}</b><span>${esc(sub||'')}</span></div>${icon('chev',18)}</button>`;
  return page(`<div class="profile">${avatar(u.biz||u.name,64)}<div><h2>${esc(u.biz||u.name)}</h2><span>${u.biz?esc(u.name)+' · ':''}+91 ${esc(u.phone)}</span></div></div>
    <div class="card list">${it('receipt','g','Bills and payments','Your bills and credit','mybillsGo')}${it('pin','r','Delivery address',u.address||'Not added','editAddress')}${it('lock','p','Change PIN','Your 4-digit login PIN','changePin')}${it('phone','b','Contact '+s.shop,'+91 '+s.phone,'support')}</div>
    <button class="btn block light" style="margin-top:14px;color:var(--red)" data-a="askLogout">${icon('logout',18)}Log out</button>
    <p class="tiny muted center" style="margin-top:18px">${esc(s.shop)} · ${esc(s.area)}</p>`,{title:'Profile'});
}

/* =====================================================================
   ROUTER
   ===================================================================== */
const VIEWS={splash:vSplash,offline:vOffline,onboard:vOnboard,login:vLogin,home:vHome,cats:vCats,search:vSearch,cart:vCart,placed:vPlaced,track:vTrack,orders:vOrders,mybills:vMyBills,account:vAccount};
const OPEN_VIEWS=['splash','offline','onboard','login'];
function render(){
  if(!OPEN_VIEWS.includes(S.view)&&!D)S.view=store.get(TK)?'splash':'login';
  const fi=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.in:null,caret=fi?document.activeElement.selectionStart:null;
  document.getElementById('root').innerHTML=(VIEWS[S.view]||vHome)();
  if(fi){const el=document.querySelector(`#root [data-in="${fi}"]`);if(el){el.focus();try{el.setSelectionRange(caret,caret)}catch(e){}}}
  const af=document.querySelector('#root [autofocus]');if(af&&!fi&&S.view!=='login')af.focus();
}

/* =====================================================================
   ACTIONS
   ===================================================================== */
const A={
  closeModal,closeModalBg:(d,e)=>{if(e.target.classList.contains('sheet-bg'))closeModal()},
  go:d=>go(d.v),mybillsGo:()=>go('mybills'),
  retry:()=>{go('splash');boot()},
  nextOnb:()=>{if(S.auth.slide<ONB.length-1){S.auth.slide++;render()}else{store.set(OK,'1');go('login')}},
  skipOnb:()=>{store.set(OK,'1');go('login')},
  askLogout:()=>confirmBox('Log out?','You can log in again with your number and PIN.','Log out','logout','',true),
  logout:()=>{saveCart({});signOut()},
  openCat:d=>{S.ui.cat=d.id;go('cats')},
  focusSearch:()=>go('search'),clearSearch:()=>{S.ui.q='';go('home')},
  inc:d=>{const p=product(d.id),c=cart(),q=c[p.id]||0;if(q>=p.stock){toast('Only '+p.stock+' in stock',true);return}c[p.id]=q+1;saveCart(c);render()},
  dec:d=>{const c=cart(),q=(c[d.id]||0)-1;if(q<=0)delete c[d.id];else c[d.id]=q;saveCart(c);render()},
  ful:d=>{S.ui.ful=d.id;render()},
  btab:d=>{S.ui.btab=d.id;render()},
  refresh:(d,e,el)=>busy(el,async()=>{await Promise.all([loadOrders(),loadMe()]);render();toast('Up to date')}),
  editAddress:()=>modal(`<form data-form="address"><label class="field"><span>Your address</span><textarea class="inp" name="address" rows="3" required placeholder="Shop no, street, area">${esc(D.client.address||'')}</textarea></label><button class="btn block lg">Save address</button></form>`,'Delivery address'),
  changePin:()=>modal(`<form data-form="pin"><label class="field"><span>Current PIN</span><input class="inp" name="old" type="password" inputmode="numeric" maxlength="4" required></label><label class="field"><span>New PIN</span><input class="inp" name="pin" type="password" inputmode="numeric" maxlength="4" required></label><label class="field"><span>New PIN again</span><input class="inp" name="pin2" type="password" inputmode="numeric" maxlength="4" required></label><button class="btn block lg">Change PIN</button></form>`,'Change PIN'),
  placeOrder:(d,e,el)=>busy(el,async()=>{
    const lines=cartLines();
    if(S.ui.ful==='delivery'&&!D.client.address){A.editAddress();toast('Add your address for delivery',true);return}
    try{const o=await api('/orders',{method:'POST',body:{ful:S.ui.ful,note:S.ui.note.trim(),items:lines.map(l=>({pid:l.p.id,qty:l.q}))}});
      saveCart({});S.ui.note='';ORDERS=[o,...(ORDERS||[])];go('placed',{id:o.id});loadMe().catch(()=>{})}
    catch(err){await loadMe().catch(()=>{});render();throw err}
  }),
  track:d=>go('track',{id:d.id}),
  reorder:d=>{const o=(ORDERS||[]).find(x=>x.id===d.id);if(!o)return;const c=cart();let added=0,skipped=0;
    o.items.forEach(i=>{const p=product(i.pid);if(!p||p.stock<=0){skipped++;return}c[p.id]=Math.min(p.stock,(c[p.id]||0)+i.qty);added++});
    saveCart(c);go('cart');toast(skipped?added+' products added, '+skipped+' unavailable':'Added to your order')},
  askCancel:d=>confirmBox('Cancel this order?','The shop hasn\'t accepted it yet, so you can still cancel.','Cancel order','doCancel',d.id,true),
  doCancel:(d,e,el)=>busy(el,async()=>{closeModal();await api('/orders/'+d.id+'/cancel',{method:'POST'});await Promise.all([loadOrders(),loadMe()]);render();toast('Order cancelled')}),
  support:()=>{const s=shop();modal(`<div class="card list flat"><a class="li" href="tel:+91${esc(s.phone)}"><span class="li-ic" style="background:${TINT.g[0]};color:${TINT.g[1]}">${icon('phone',20)}</span><div class="li-b"><b>Call +91 ${esc(s.phone)}</b><span>${esc(s.owner||'')}${s.owner?', ':''}${esc(s.shop)}</span></div>${icon('chev',18)}</a><a class="li" href="https://wa.me/91${esc(s.phone)}" target="_blank" rel="noopener"><span class="li-ic" style="background:${TINT.b[0]};color:${TINT.b[1]}">${icon('send',20)}</span><div class="li-b"><b>WhatsApp</b><span>Message the shop</span></div>${icon('chev',18)}</a><div class="li"><span class="li-ic" style="background:${TINT.r[0]};color:${TINT.r[1]}">${icon('pin',20)}</span><div class="li-b"><b>Shop address</b><span>${esc(s.address)}</span></div></div></div>`,'Contact the shop')},
  showBill:d=>showBill(d.id).catch(e=>toast(e.message,true)),
  copyBill:d=>{const b=findBill(d.id),t=billText(b);try{navigator.clipboard.writeText(t).then(()=>toast('Bill copied'),()=>toast('Copy isn\'t allowed here',true))}catch(e){toast('Copy isn\'t allowed here',true)}},
};
const F={
  login:f=>busy(f.querySelector('#loginBtn'),async()=>{
    const phone=f.querySelector('#ph').value.replace(/\D/g,''),pin=[...f.querySelectorAll('[data-otp]')].map(i=>i.value).join('');
    S.auth.phone=phone;
    if(phone.length!==10){toast('Enter your 10-digit mobile number',true);return}
    if(pin.length!==4){toast('Enter your 4-digit PIN',true);return}
    try{const r=await api('/login',{method:'POST',body:{phone,pin}});store.set(TK,r.token);store.set(OK,'1')}
    catch(e){f.querySelectorAll('[data-otp]').forEach(i=>i.value='');f.querySelector('[data-otp]').focus();throw e}
    await Promise.all([loadMe(),loadOrders()]);toast('Welcome, '+D.client.name.split(' ')[0]);go('home');
  }),
  address:f=>busy(f.querySelector('button'),async()=>{const a=new FormData(f).get('address').trim();await api('/me/address',{method:'PUT',body:{address:a}});D.client.address=a;closeModal();render();toast('Address saved')}),
  pin:f=>busy(f.querySelector('button'),async()=>{const fd=Object.fromEntries(new FormData(f));if(!/^\d{4}$/.test(fd.pin)){toast('The new PIN must be 4 digits',true);return}if(fd.pin!==fd.pin2){toast('The new PINs don\'t match',true);return}
    const r=await api('/me/pin',{method:'PUT',body:{old:fd.old,pin:fd.pin}});store.set(TK,r.token);closeModal();toast('PIN changed')}),
};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const fn=A[el.dataset.a];if(!fn)return;if(el.tagName==='A')e.preventDefault();fn({...el.dataset},e,el)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();F[f.dataset.form](f)});
document.addEventListener('input',e=>{
  const el=e.target,k=el.dataset.in;
  if(el.id==='ph'){el.value=el.value.replace(/\D/g,'').slice(0,10);if(el.value.length===10){const p=document.querySelector('[data-otp="0"]');if(p)p.focus()}return}
  if(el.dataset.otp!==undefined){el.value=el.value.replace(/\D/g,'');if(el.value&&el.nextElementSibling)el.nextElementSibling.focus();if([...document.querySelectorAll('[data-otp]')].every(i=>i.value))document.querySelector('[data-form=login]').requestSubmit();return}
  if(k==='search'){S.ui.q=el.value;if(S.view!=='search'){S.view='search'}render()}
  if(k==='note')S.ui.note=el.value;
});
document.addEventListener('keydown',e=>{const el=e.target;if(el.dataset&&el.dataset.otp!==undefined&&e.key==='Backspace'&&!el.value&&el.previousElementSibling)el.previousElementSibling.focus()});

/* keep orders fresh while the app is open */
async function poll(){if(!D||document.hidden||S.busy)return;try{const before=JSON.stringify((ORDERS||[]).map(o=>o.id+o.status));await loadOrders();if(JSON.stringify(ORDERS.map(o=>o.id+o.status))!==before&&['home','orders','track'].includes(S.view)&&!modalOpen())render()}catch(e){}}
setInterval(poll,20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&D){poll();loadMe().then(()=>{if(['home','cats'].includes(S.view)&&!modalOpen())render()}).catch(()=>{})}});

/* Android: back button and status bar (only inside the app) */
(function native(){
  const C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
  document.documentElement.classList.add('native');
  const P=C.Plugins||{};
  try{P.StatusBar&&P.StatusBar.setBackgroundColor({color:'#5B2BC9'});P.StatusBar&&P.StatusBar.setStyle({style:'DARK'})}catch(e){}
  try{P.SplashScreen&&P.SplashScreen.hide()}catch(e){}
  if(P.App)P.App.addListener('backButton',()=>{
    if(modalOpen()){closeModal();return}
    if(S.view==='onboard'&&S.auth.slide>0){S.auth.slide--;render();return}
    const b=BACK[S.view];if(b&&D){if(S.view==='search')S.ui.q='';go(b);return}
    P.App.exitApp();
  });
})();

render();boot();
