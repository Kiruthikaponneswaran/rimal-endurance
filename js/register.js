/* Registration: race choice, coupon, card payment.
   - Demo mode (default): the card form is validated in the browser; nothing is charged, stored or sent.
   - Stripe mode: when the Node server has STRIPE_SECRET_KEY set, the visitor is sent to Stripe's hosted checkout. */
(()=>{
const $=s=>document.querySelector(s),T=s=>window.T(s);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const loc=()=>window.lang==='ar'?'ar-AE-u-nu-latn':'en-GB';
const money=n=>new Intl.NumberFormat(loc(),{style:'currency',currency:RIMAL.currency}).format(n);
const today=()=>new Date().toISOString().slice(0,10);
let pct=0,applied='',stripe=false,busy=false;

const races=()=>items.filter(i=>i.type==='races'&&new Date(i.date)>new Date()).sort((a,b)=>new Date(a.date)-new Date(b.date));
const title=i=>window.lang==='ar'&&i.title_ar||i.title;
const fee=()=>RIMAL.fee,disc=()=>Math.round(fee()*pct)/100,total=()=>Math.max(0,fee()-disc());

function fillRaces(){
  const sel=$('#race'),cur=sel.value||new URLSearchParams(location.search).get('race')||'';
  const l=races();
  sel.innerHTML=l.length?l.map(i=>`<option value="${+i.id}">${E(title(i))} \u2014 ${E(new Intl.DateTimeFormat(loc(),{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}).format(new Date(String(i.date).slice(0,10))))}</option>`).join(''):`<option value="">${E(T('No upcoming races'))}</option>`;
  if([...sel.options].some(o=>o.value===String(cur)))sel.value=cur;
}
function summary(){
  const r=items.find(i=>i.id===+$('#race').value);
  $('#sum').innerHTML=`<dt>${E(T('Race'))}</dt><dd>${E(r?title(r):'\u2014')}</dd><dt>${E(T('Entry fee'))}</dt><dd>${money(fee())}</dd>`
    +(pct?`<dt class="off">${E(T('Coupon'))} ${E(applied)} (\u2212${pct}%)</dt><dd class="off">\u2212${money(disc())}</dd>`:'')
    +`<dt class="total">${E(T('Total'))}</dt><dd class="total">${money(total())}</dd>`;
  $('#pay').textContent=total()>0?T('Pay')+' '+money(total()):T('Complete registration');
}

/* ---- coupon ---- */
async function applyCoupon(){
  const code=$('#code').value.trim().toUpperCase(),st=$('#cstat');
  st.classList.remove('ok');
  if(!code){st.textContent=T('Enter a coupon code.');return}
  let p=0;
  try{
    if(api){const r=await fetch('/api/coupon',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})});if(r.ok)p=(await r.json()).percent||0}
    else{const c=items.find(i=>i.type==='coupons'&&String(i.title).trim().toUpperCase()===code&&String(i.date).slice(0,10)>=today());p=c?Math.min(100,Math.max(0,parseFloat(c.detail)||0)):0}
  }catch{}
  if(!p){pct=0;applied='';st.textContent=T('This coupon is not valid or has expired.')}
  else{pct=p;applied=code;st.classList.add('ok');st.textContent=T('Coupon applied.')+' '+p+'% '+T('off')}
  summary();
}

/* ---- card helpers ---- */
const digits=s=>s.replace(/\D/g,'');
const brand=n=>/^4/.test(n)?'Visa':/^(5[1-5]|2[2-7])/.test(n)?'Mastercard':/^3[47]/.test(n)?'Amex':'';
const luhn=n=>{let s=0,d=false;for(let i=n.length-1;i>=0;i--){let x=+n[i];if(d){x*=2;if(x>9)x-=9}s+=x;d=!d}return n.length>=12&&s%10===0};
function fmtCard(v){
  const n=digits(v),b=brand(n);
  if(b==='Amex'){const m=n.slice(0,15);return[m.slice(0,4),m.slice(4,10),m.slice(10)].filter(Boolean).join(' ')}
  return n.slice(0,19).replace(/(.{4})/g,'$1 ').trim();
}
function msg(id,t){const m=document.querySelector(`[data-for=${id}]`);if(m)m.textContent=t||'';$('#'+id).setAttribute('aria-invalid',!!t)}
function checkCard(){
  let ok=true;
  const n=digits($('#cc').value),b=brand(n);
  if(!luhn(n)||(b==='Amex'?n.length!==15:n.length<13)){msg('cc',T('Enter a valid card number.'));ok=false}else msg('cc');
  if($('#ccn').value.trim().length<3){msg('ccn',T('Enter the name on the card.'));ok=false}else msg('ccn');
  const m=/^(\d{2})\/(\d{2})$/.exec($('#exp').value);let good=false;
  if(m){const mo=+m[1],yr=2000+ +m[2],now=new Date();good=mo>=1&&mo<=12&&(yr>now.getFullYear()||(yr===now.getFullYear()&&mo>=now.getMonth()+1))}
  if(!good){msg('exp',T('Enter a future expiry date as MM/YY.'));ok=false}else msg('exp');
  const need=b==='Amex'?4:3;
  if(!new RegExp('^\\d{'+need+'}$').test($('#cvc').value)){msg('cvc',T(b==='Amex'?'Enter the 4-digit code.':'Enter the 3-digit code.'));ok=false}else msg('cvc');
  return ok;
}

/* ---- receipt ---- */
function receipt(r,note){
  $('#regwrap').hidden=true;
  const d=$('#done');d.hidden=false;
  d.innerHTML=`<h2>${E(T('Registration received'))}</h2><p>${E(note)}</p><dl><dt>${E(T('Reference'))}</dt><dd>${E(r.ref)}</dd>`
   +(r.race?`<dt>${E(T('Race'))}</dt><dd>${E(r.race)}</dd><dt>${E(T('Rider'))}</dt><dd>${E(r.name)}</dd><dt>${E(T('Horse'))}</dt><dd>${E(r.horse)}</dd><dt>${E(T('Amount'))}</dt><dd>${money(r.total)}</dd>`:'')
   +`</dl><div class="actions" style="display:flex;gap:.8rem;flex-wrap:wrap"><button class="btn" type="button" id="print">${E(T('Print receipt'))}</button><a class="btn small" href="races.html">${E(T('Back to races'))}</a></div>`;
  $('#print').onclick=()=>window.print();
  d.scrollIntoView({behavior:'smooth',block:'start'});d.setAttribute('tabindex','-1');d.focus({preventScroll:true});
}

/* ---- submit ---- */
async function submit(e){
  e.preventDefault();if(busy)return;
  const f=e.target,st=$('#rstat');st.classList.remove('ok');
  if(!$('#race').value){st.textContent=T('Choose a race.');return}
  if(!f.checkValidity()){f.reportValidity();st.textContent=T('Complete your rider details.');return}
  const info={raceId:+$('#race').value,name:f.name.value.trim(),horse:f.horse.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),coupon:applied};
  const r=items.find(i=>i.id===info.raceId);
  busy=true;$('#pay').disabled=true;
  try{
    if(stripe){
      st.textContent=T('Connecting to the payment page\u2026');
      const res=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(info)});
      if(!res.ok)throw 0;const j=await res.json();
      if(j.url){location.href=j.url;return}
      receipt({ref:j.ref,race:title(r),name:info.name,horse:info.horse,total:0},T('Your registration is confirmed. No payment was needed.'));return;
    }
    if(total()>0&&!checkCard()){st.textContent=T('Check your card details.');return}
    st.textContent=T('Processing payment\u2026');
    await new Promise(ok=>setTimeout(ok,1100));
    const ref='RE-'+Date.now().toString(36).toUpperCase().slice(-6)+Math.random().toString(36).slice(2,5).toUpperCase();
    const rec={ref,race:title(r),name:info.name,horse:info.horse,email:info.email,total:total(),coupon:applied,last4:total()>0?digits($('#cc').value).slice(-4):'',date:new Date().toISOString()};
    if(api){try{await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...info,ref})})}catch{}}
    else try{const l=JSON.parse(localStorage.getItem('rimal-regs'))||[];l.push(rec);localStorage.setItem('rimal-regs',JSON.stringify(l))}catch{}
    receipt(rec,T('Thank you. This is a demo payment: no money was taken.'));
  }catch{st.textContent=T('Something went wrong. Please try again.')}
  finally{busy=false;$('#pay').disabled=false}
}

async function init(){
  fillRaces();summary();
  try{if(api){const c=await (await fetch('/api/config')).json();stripe=!!c.stripe}}catch{}
  $('#demo').hidden=stripe;$('#stripe').hidden=!stripe;$('#fields').hidden=stripe;
  const q=new URLSearchParams(location.search);
  if(q.get('status')==='success')receipt({ref:q.get('ref')||''},T('Thank you. We have your registration and will email a confirmation once the payment is verified.'));
  if(q.get('status')==='cancelled')$('#rstat').textContent=T('Payment was cancelled. You can try again.');
}

if($('#reg')){
  addEventListener('rendered',function once(){removeEventListener('rendered',once);init()});
  $('#race').onchange=summary;
  $('#apply').onclick=applyCoupon;
  $('#code').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyCoupon()}});
  $('#reg').onsubmit=submit;
  $('#cc').oninput=e=>{e.target.value=fmtCard(e.target.value);$('#brand').textContent=brand(digits(e.target.value));$('#cvc').maxLength=brand(digits(e.target.value))==='Amex'?4:3};
  $('#exp').oninput=e=>{let v=digits(e.target.value).slice(0,4);if(v.length>=3)v=v.slice(0,2)+'/'+v.slice(2);e.target.value=v};
  $('#cvc').oninput=e=>{e.target.value=digits(e.target.value)};
  addEventListener('langchange',()=>{if(typeof items!=='undefined'&&$('#race').options.length){fillRaces();summary()}});
}
})();
