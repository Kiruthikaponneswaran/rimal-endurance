/* Rimal Endurance extras: WhatsApp, offers ticker, weather, newsletter, scroll reveal, gallery, admin upload.
   Edit the settings below. */
window.RIMAL={
  whatsapp:'971553155369',   // international format, digits only (no + or spaces)
  whatsappMsg:'Hello Rimal Endurance, I have a question about ',
  fee:350,                   // registration fee per rider, per race
  currency:'AED'
};
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T=s=>window.T?window.T(s):s;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const today=()=>new Date().toISOString().slice(0,10);
const isApi=()=>typeof api!=='undefined'&&api;
const loc=()=>window.lang==='ar'?'ar-AE-u-nu-latn':'en-GB';

/* ---------- WhatsApp button ---------- */
(()=>{
  const a=document.createElement('a');a.className='wa';a.target='_blank';a.rel='noopener noreferrer';
  a.href='https://wa.me/'+RIMAL.whatsapp+'?text='+encodeURIComponent(RIMAL.whatsappMsg+document.title.split(' | ')[0]);
  a.setAttribute('aria-label','Chat on WhatsApp');
  a.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/><path d="M12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.16 6.44 6.6 2 12.05 2c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.88 9.89Zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41Z"/></svg><span>WhatsApp</span>';
  document.body.append(a);
})();

/* ---------- Newsletter (above the footer on every page) ---------- */
(()=>{
  const f=$('footer');if(!f)return;
  const s=document.createElement('section');s.className='subscribe';s.setAttribute('aria-labelledby','sub-h');
  s.innerHTML='<div class="wrap"><div><h2 id="sub-h">Race news and offers, in your inbox</h2><p>Race dates, discounts and stories from the desert. Unsubscribe at any time.</p></div><form id="subscribe" novalidate><input type="email" name="email" required autocomplete="email" placeholder="Your email address" aria-label="Email address"><button class="btn light">Subscribe</button><p role="status"></p></form></div>';
  f.before(s);
  const subs=()=>{try{return JSON.parse(localStorage.getItem('rimal-subs'))||[]}catch{return[]}};
  $('#subscribe').onsubmit=async e=>{
    e.preventDefault();const form=e.target,em=form.email.value.trim().toLowerCase(),st=form.querySelector('p');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){st.textContent=T('Enter a valid email address.');return}
    try{
      if(isApi()){
        const r=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em})});
        if(!r.ok)throw 0;const j=await r.json().catch(()=>({}));
        st.textContent=T(j.already?'You are already subscribed.':'Thank you for subscribing.');
      }else{
        const l=subs();if(l.some(x=>x.email===em)){st.textContent=T('You are already subscribed.');return}
        l.push({email:em,date:new Date().toISOString()});localStorage.setItem('rimal-subs',JSON.stringify(l));
        st.textContent=T('Thank you for subscribing.');
      }
      form.email.value='';
    }catch{st.textContent=T('Could not subscribe. Try again later.')}
  };
})();

/* ---------- Offers ticker (home page) ---------- */
function ticker(){
  const box=$('#ticker');if(!box||typeof items==='undefined')return;
  const list=items.filter(i=>i.type==='offers'&&String(i.date).slice(0,10)>=today());
  if(!list.length){box.hidden=true;return}
  const msg=list.map(i=>{const ti=window.lang==='ar'&&i.title_ar||i.title,d=window.lang==='ar'&&i.detail_ar||i.detail;
    return`<span class="msg"><b>${E(T('OFFER'))}</b>${E(ti)}${d?' \u2014 '+E(d):''}</span>`}).join('');
  const chars=list.reduce((n,i)=>n+(i.title||'').length+(i.detail||'').length+14,0);
  box.hidden=false;
  box.innerHTML=`<div class="lane" style="--dur:${Math.max(24,Math.round(chars*.26))}s"><div class="set">${msg}</div><div class="set" aria-hidden="true">${msg}</div></div><button class="tpause" type="button" aria-label="${E(T('Pause offers'))}" aria-pressed="false">\u275A\u275A</button>`;
  const b=box.querySelector('.tpause');
  b.onclick=()=>{const p=box.classList.toggle('paused');b.textContent=p?'\u25B6':'\u275A\u275A';b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',T(p?'Play offers':'Pause offers'))};
}

/* ---------- Weather (Open-Meteo, no key needed) ---------- */
const VEN=[{n:'Al Wathba',la:24.2417,lo:54.6},{n:'Liwa dunes',la:23.1306,lo:53.7719},{n:'Al Qudra',la:24.85,lo:55.356}];
const WC=c=>c===0?'Clear sky':c===1?'Mainly clear':c===2?'Partly cloudy':c===3?'Overcast':(c===45||c===48)?'Fog':(c>=51&&c<=57)?'Drizzle':(c>=61&&c<=67)?'Rain':(c>=71&&c<=77)?'Snow':(c>=80&&c<=82)?'Showers':c>=95?'Thunderstorm':'Cloudy';
let wxi=0;
async function wxData(v){
  const k='rimal-wx-'+v.n;
  try{const c=JSON.parse(sessionStorage.getItem(k));if(c&&Date.now()-c.t<9e5)return c.d}catch{}
  const u=`https://api.open-meteo.com/v1/forecast?latitude=${v.la}&longitude=${v.lo}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4`;
  const r=await fetch(u);if(!r.ok)throw 0;const d=await r.json();
  try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),d}))}catch{}
  return d;
}
async function weather(){
  const box=$('#wx');if(!box)return;
  const v=VEN[wxi];
  const tabs=`<div class="wx-tabs" role="group" aria-label="${E(T('Venue'))}">${VEN.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===wxi}">${E(T(x.n))}</button>`).join('')}</div>`;
  box.innerHTML=tabs+`<p>${E(T('Loading forecast\u2026'))}</p>`;
  try{
    const d=await wxData(v),c=d.current,dl=d.daily,n=x=>Math.round(x);
    const nf=new Intl.NumberFormat(loc());
    const days=dl.time.map((t,i)=>`<div class="wx-day"><b>${E(i===0?T('Today'):new Intl.DateTimeFormat(loc(),{weekday:'short',timeZone:'UTC'}).format(new Date(t)))}</b><span class="c">${E(T(WC(dl.weather_code[i])))}</span><span class="hi">${nf.format(n(dl.temperature_2m_max[i]))}\u00B0</span><span class="lo">${nf.format(n(dl.temperature_2m_min[i]))}\u00B0</span></div>`).join('');
    box.innerHTML=tabs+`<div class="wx wx-fade"><div class="wx-now"><small>${E(T(v.n))}</small><div class="temp">${nf.format(n(c.temperature_2m))}<small>\u00B0C</small></div><div class="cond">${E(T(WC(c.weather_code)))}</div><dl><div><dt>${E(T('Wind'))}</dt><dd>${nf.format(n(c.wind_speed_10m))} km/h</dd></div><div><dt>${E(T('Humidity'))}</dt><dd>${nf.format(n(c.relative_humidity_2m))}%</dd></div></dl></div><div class="wx-days">${days}</div></div><p class="wx-note">${E(T('Forecast data by Open-Meteo. Organisers confirm ride conditions on the day.'))}</p>`;
  }catch{
    box.innerHTML=tabs+`<p class="notice">${E(T('The forecast could not be loaded. Check your connection and try again.'))}</p>`;
  }
  box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{wxi=+b.dataset.v;weather()});
}

/* ---------- Scroll reveal ---------- */
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function reveal(){
  $$('.sec .card,.sec .race,.sec .place,.sec .shot,.steps li,.facts .wrap>div,.wx-day,.tile,.summary,.receipt,.rows>div').forEach(el=>{
    if(el.classList.contains('rv'))return;
    const sib=[...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d',Math.min(sib%6,5)*70+'ms');
    el.classList.add('rv');io?io.observe(el):el.classList.add('in');
  });
}

/* ---------- Article reader ---------- */
(()=>{
  let dlg;
  const open=id=>{
    const i=items.find(x=>x.id===id);if(!i)return;
    if(!dlg){dlg=document.createElement('dialog');dlg.className='reader';document.body.append(dlg);
      dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}
    const ar=window.lang==='ar',ti=ar&&i.title_ar||i.title,body=String(ar&&i.detail_ar||i.detail||'');
    const d=String(i.date).slice(0,10);
    dlg.innerHTML=(i.image&&!/\.mp4$/i.test(i.image)?`<img src="${E(i.image)}" alt="" onerror="this.remove()">`:'')+`<div class="rbody"><small class="meta-line">${E(new Intl.DateTimeFormat(loc(),{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(d)))}</small><h2>${E(ti)}</h2>${body.split(/\n{2,}/).map(p=>`<p>${E(p)}</p>`).join('')}</div><form method="dialog"><button class="btn">${E(T('Close'))}</button></form>`;
    dlg.showModal();
  };
  document.addEventListener('click',e=>{const a=e.target.closest('[data-art]');if(a)open(+a.dataset.art)});
  document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-art]'))open(+e.target.dataset.art)});
  const h=()=>{const m=/^#article-(\d+)$/.exec(location.hash);if(m&&typeof items!=='undefined')open(+m[1])};
  addEventListener('rendered',()=>{if(!window.__artHash){window.__artHash=1;h()}});
})();

/* ---------- Gallery mosaic and lightbox ---------- */
const BASE=[
 ['gallery1.jpg','Dawn start','Desert'],['gallery2.jpg','Over the dunes','Desert'],['gallery3.jpg','Veterinary gate','Races'],['gallery4.jpg','The paddock','Races'],['gallery5.jpg','The finish','Races'],
 ['rider1.jpg','Sample Rider One','Riders'],['rider2.jpg','Sample Rider Two','Riders'],
 ['place1.jpg','Al Wathba','Desert'],['place2.jpg','Liwa dunes','Desert'],['place3.jpg','Al Qudra','Desert'],
 ['race1.jpg','Golden Dunes 120 km','Races'],['race2.jpg','Moonlight 80 km','Races']
];
let gcat='all',lbList=[],lbi=0,lb;
function gallery(){
  const m=$('#mosaic');if(!m)return;
  const seen=new Set(),all=[];
  const add=(src,title,cat)=>{if(!src||/\.mp4$/i.test(src)||seen.has(src))return;seen.add(src);all.push({src,title,cat})};
  BASE.forEach(([f,t,c])=>add('assets/images/'+f,t,c));
  if(typeof items!=='undefined')items.filter(i=>i.type==='riders'||i.type==='media').forEach(i=>add(i.image,(window.lang==='ar'&&i.title_ar)||i.title,i.type==='riders'?'Riders':'Media'));
  m.innerHTML=all.map((g,i)=>`<button type="button" class="tile" data-cat="${E(g.cat)}" data-i="${i}"><img src="${E(g.src)}" alt="${E(T(g.title))}" loading="lazy" onerror="this.closest('.tile').remove()"><span class="cap"><small>${E(T(g.cat))}</small><b>${E(T(g.title))}</b></span></button>`).join('');
  m.__all=all;
  const bar=$('#gfilter');
  if(bar&&!bar.children.length){
    const cats=['all',...new Set(all.map(g=>g.cat))];
    bar.innerHTML=cats.map(c=>`<button type="button" data-c="${E(c)}" aria-pressed="${c===gcat}">${E(T(c==='all'?'All':c))}</button>`).join('');
    bar.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;gcat=b.dataset.c;
      bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()};
  }
  const fl=$('#films');
  if(fl&&typeof items!=='undefined'){
    const v=items.filter(i=>i.type==='media'&&/\.mp4$/i.test(i.image||''));
    fl.closest('section').hidden=!v.length;
    fl.innerHTML=v.map(i=>`<figure class="card"><video class="pic" controls preload="metadata" src="${E(i.image)}"></video><div class="body"><h3>${E((window.lang==='ar'&&i.title_ar)||i.title)}</h3></div></figure>`).join('');
  }
  filter();reveal();
}
function filter(){
  const m=$('#mosaic');if(!m)return;
  m.querySelectorAll('.tile').forEach(t=>{t.classList.toggle('gone',gcat!=='all'&&t.dataset.cat!==gcat)});
}
function lbShow(i,dir){
  lbi=(i+lbList.length)%lbList.length;const g=lbList[lbi],im=lb.querySelector('img');
  im.style.setProperty('--sx',(dir||1)*24+'px');im.classList.add('swap');
  setTimeout(()=>{im.src=g.src;im.alt=T(g.title);lb.querySelector('figcaption').innerHTML=`${E(T(g.title))}<small>${E(T(g.cat))}</small>`;
    lb.querySelector('.count').textContent=(lbi+1)+' / '+lbList.length;im.onload=()=>im.classList.remove('swap');if(im.complete)im.classList.remove('swap')},dir?170:0);
}
function lbOpen(i){
  const vis=[...$('#mosaic').querySelectorAll('.tile:not(.gone)')];
  lbList=vis.map(t=>$('#mosaic').__all[+t.dataset.i]);
  if(!lb){
    lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',T('Photo viewer'));
    lb.innerHTML='<figure><img alt=""><figcaption></figcaption></figure><button class="x" type="button" aria-label="'+T('Close')+'">\u2715</button><button class="pv" type="button" aria-label="'+T('Previous photo')+'">\u2039</button><button class="nx" type="button" aria-label="'+T('Next photo')+'">\u203A</button><span class="count" aria-live="polite"></span>';
    document.body.append(lb);
    lb.onclick=e=>{if(e.target===lb||e.target.classList.contains('x'))lbClose();else if(e.target.classList.contains('pv'))lbShow(lbi-1,-1);else if(e.target.classList.contains('nx'))lbShow(lbi+1,1)};
    let x0=null;lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)lbShow(lbi+(dx<0?1:-1),dx<0?1:-1)});
    document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;
      const rtl=document.documentElement.dir==='rtl';
      if(e.key==='Escape')lbClose();else if(e.key==='ArrowRight')lbShow(lbi+(rtl?-1:1),rtl?-1:1);else if(e.key==='ArrowLeft')lbShow(lbi+(rtl?1:-1),rtl?1:-1)});
  }
  lb.__from=document.activeElement;
  const src=vis[i]&&$('#mosaic').__all[+vis[i].dataset.i];lbi=Math.max(0,lbList.indexOf(src));
  lb.classList.add('on');document.body.style.overflow='hidden';lbShow(lbi,0);lb.querySelector('.x').focus();
}
function lbClose(){lb.classList.remove('on');document.body.style.overflow='';lb.__from&&lb.__from.focus&&lb.__from.focus()}
document.addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t)return;
  const vis=[...$('#mosaic').querySelectorAll('.tile:not(.gone)')];lbOpen(vis.indexOf(t))});

/* ---------- Admin: mobile-friendly image upload + subscribers ---------- */
function resize(file,max=1400,q=.82){
  return new Promise(async(ok,no)=>{
    try{
      let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch{bmp=null}
      if(!bmp){const u=URL.createObjectURL(file);bmp=await new Promise((r,j)=>{const im=new Image();im.onload=()=>r(im);im.onerror=j;im.src=u})}
      const w=bmp.width||bmp.naturalWidth,h=bmp.height||bmp.naturalHeight,s=Math.min(1,max/Math.max(w,h));
      const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
      ok(c.toDataURL('image/jpeg',q));
    }catch(e){no(e)}
  });
}
function admin(){
  const f=$('#add');if(!f)return;
  const hid=f.querySelector('input[name=image]'),prev=$('#prev'),st=$('#upstatus'),path=$('#imgpath');
  const hints={news:'',races:'',riders:'',media:'',articles:'Write the full article in Details. Leave a blank line between paragraphs.',offers:'Title is the moving banner text. Details is optional extra text. Date is the last day the offer shows.',coupons:'Title is the coupon code (for example DESERT20). Details is the percentage off (for example 20). Date is the last valid day.'};
  const sel=f.querySelector('[name=type]'),hint=$('#hint');
  const upd=()=>{hint.textContent=T(hints[sel.value]||'');hint.hidden=!hints[sel.value]};
  sel.onchange=upd;upd();addEventListener('langchange',upd);
  const pick=async file=>{
    if(!file)return;
    if(!/^image\//.test(file.type)){st.textContent=T('Choose an image file.');return}
    st.textContent=T('Processing photo\u2026');
    try{
      const data=await resize(file);
      if(isApi()){
        st.textContent=T('Uploading\u2026');
        const r=await fetch('/api/upload',{method:'POST',headers:{'Content-Type':'application/json','x-admin-key':key},body:JSON.stringify({data})});
        if(!r.ok)throw 0;const j=await r.json();hid.value=j.path;
      }else hid.value=data;
      prev.src=data;prev.classList.add('on');path.value='';
      st.textContent=T(isApi()?'Photo uploaded.':'Photo ready. In offline mode it is stored in this browser only.');
    }catch{st.textContent=T('The photo could not be uploaded. Check the admin key and try again.')}
  };
  $('#btncam').onclick=()=>$('#upcam').click();$('#btngal').onclick=()=>$('#upgal').click();
  $('#upcam').onchange=e=>{pick(e.target.files[0]);e.target.value=''};
  $('#upgal').onchange=e=>{pick(e.target.files[0]);e.target.value=''};
  path.oninput=()=>{hid.value=path.value.trim();prev.classList.remove('on')};
  f.addEventListener('reset',()=>{prev.classList.remove('on');prev.removeAttribute('src');st.textContent='';hid.value=''});
  const subs=async()=>{
    let l=[];
    try{if(isApi()){const r=await fetch('/api/subscribers',{headers:{'x-admin-key':key}});if(r.ok)l=await r.json()}else l=JSON.parse(localStorage.getItem('rimal-subs'))||[]}catch{}
    $('#subs').innerHTML=`<h2>${E(T('Newsletter subscribers'))}</h2><p>${l.length} ${E(T('subscribers'))}</p>`+(l.length?`<ul>${l.slice(0,50).map(x=>`<li>${E(x.email)}</li>`).join('')}</ul><button class="btn small" id="csv" type="button">${E(T('Download CSV'))}</button>`:'');
    const b=$('#csv');if(b)b.onclick=()=>{const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob(['email,date\n'+l.map(x=>`"${String(x.email).replace(/"/g,'""')}",${x.date||x.created_at||''}`).join('\n')],{type:'text/csv'})),download:'rimal-subscribers.csv'});a.click();URL.revokeObjectURL(a.href)};
  };
  addEventListener('adminin',subs);
}

/* ---------- wire up ---------- */
addEventListener('rendered',()=>{ticker();gallery();reveal();if(!window.__wx){window.__wx=1;weather()}});
addEventListener('langchange',()=>{ticker();if($('#wx'))weather();gallery()});
document.addEventListener('DOMContentLoaded',()=>{admin();reveal()});
if(document.readyState!=='loading'){admin();reveal()}
})();
