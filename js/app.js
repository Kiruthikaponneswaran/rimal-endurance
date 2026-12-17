const $=s=>document.querySelector(s);
const seed=[
{id:1,title_ar:"الكثبان الذهبية 120 كم",detail_ar:"أربع جولات مع بوابات بيطرية.",type:'races',title:'Golden Dunes 120 km',date:'2027-01-16',detail:'Four loops with veterinary gates.',image:'assets/images/race1.jpg'},
{id:2,title_ar:"سباق ضوء القمر 80 كم",detail_ar:"انطلاقة مسائية فوق رمال صلبة.",type:'races',title:'Moonlight 80 km',date:'2027-02-06',detail:'An evening start over firm sand.',image:'assets/images/race2.jpg'},
{id:3,title_ar:"الإعلان عن جدول الموسم",detail_ar:"قصة تجريبية: سباقات جديدة لموسم الشتاء.",type:'news',title:'Season calendar announced',date:'2026-12-01',detail:'Sample story: new rides for the winter season.',image:'assets/images/news1.jpg'},
{id:4,title_ar:"الفارس التجريبي الأول",detail_ar:"ملف تعريفي لفارس قدرة.",type:'riders',title:'Sample Rider One',date:'2026-12-01',detail:'Endurance rider profile.',image:'assets/images/rider1.jpg'},
{id:5,title_ar:"الفارس التجريبي الثاني",detail_ar:"ملف تعريفي لفارس قدرة.",type:'riders',title:'Sample Rider Two',date:'2026-12-01',detail:'Endurance rider profile.',image:'assets/images/rider2.jpg'},
{id:6,type:'offers',title:'Early-bird registration: 20% off Golden Dunes 120 km',title_ar:'تسجيل مبكر: خصم 20% على سباق الكثبان الذهبية 120 كم',date:'2027-01-10',detail:'Use code DESERT20',detail_ar:'استخدم الرمز DESERT20',image:''},
{id:7,type:'offers',title:'Team and family entries: 10% off every ride',title_ar:'اشتراكات الفرق والعائلات: خصم 10% على كل سباق',date:'2027-06-30',detail:'Use code RIMAL10',detail_ar:'استخدم الرمز RIMAL10',image:''},
{id:8,type:'offers',title:'Free horse-welfare briefing for every registered rider',title_ar:'جلسة مجانية عن رعاية الخيل لكل فارس مسجّل',date:'2027-03-31',detail:'',detail_ar:'',image:''},
{id:9,type:'coupons',title:'DESERT20',date:'2027-01-10',detail:'20',image:''},
{id:10,type:'coupons',title:'RIMAL10',date:'2027-06-30',detail:'10',image:''},
{id:11,type:'articles',title:'How a veterinary gate works',title_ar:'كيف تعمل البوابة البيطرية',date:'2026-12-05',image:'assets/images/gallery3.jpg',detail:'At the end of every loop, each horse comes to a veterinary gate before it may continue.\n\nThe vet team checks the horse\u2019s heart rate, hydration, gait and general condition. The horse has a limited time to settle to an acceptable heart rate, and any sign of lameness or distress ends its ride.\n\nOnly horses that pass are given their compulsory rest and sent on to the next loop. A rider wins only if the horse also passes the final inspection, which is why welfare, not speed alone, decides the result.',detail_ar:'في نهاية كل جولة يمرّ كل فرس ببوابة بيطرية قبل أن يُسمح له بالمتابعة.\n\nيفحص الفريق البيطري نبض الفرس ودرجة ترطيبه ومشيته وحالته العامة. وتُنهي أي علامة عرج أو إجهاد مشاركة الفرس.\n\nوالخيول التي تجتاز الفحص فقط تحصل على فترة الراحة الإلزامية وتنتقل إلى الجولة التالية.'},
{id:12,type:'articles',title:'Preparing for a 120 km ride',title_ar:'الاستعداد لسباق 120 كم',date:'2026-11-20',image:'assets/images/race1.jpg',detail:'A long ride is won months before the start. Most riders build distance gradually, adding conditioning on varied ground and giving the horse planned rest weeks.\n\nOn the day, pacing matters more than early speed. Riders plan each loop, carry water and sponges for the horse, and keep a crew ready at the vet gate.\n\nThis is a sample article. Replace it with your own from the admin panel.',detail_ar:'يُحسم السباق الطويل قبل موعد الانطلاق بأشهر. يزيد معظم الفرسان المسافة تدريجيًا ويمنحون الفرس أسابيع راحة مخططة.\n\nوفي يوم السباق يهمّ ضبط الوتيرة أكثر من السرعة المبكرة.\n\nهذا مقال تجريبي. استبدله بمقالك من لوحة الإدارة.'},
{id:13,type:'articles',title:'Riding the desert in winter: what to pack',title_ar:'ركوب الخيل في صحراء الشتاء: ماذا تحمل',date:'2026-11-02',image:'assets/images/gallery2.jpg',detail:'Winter days in the UAE are mild, but desert nights can turn cold quickly. Pack layers for the rider and spare blankets for the horse.\n\nSun protection still matters at midday. Bring sunscreen, a brimmed helmet cover and plenty of drinking water for the crew.\n\nThis is a sample article. Replace it with your own from the admin panel.',detail_ar:'أيام الشتاء في الإمارات معتدلة لكن ليالي الصحراء قد تبرد سريعًا. أحضر طبقات ملابس للفارس وأغطية إضافية للفرس.\n\nهذا مقال تجريبي. استبدله بمقالك من لوحة الإدارة.'}];
let api=false,items=seed;
const t=s=>window.T(s),ti=i=>window.lang==='ar'&&i.title_ar||i.title,di=i=>window.lang==='ar'&&i.detail_ar||i.detail;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fmt=(d,o)=>new Intl.DateTimeFormat(window.lang==='ar'?'ar-AE-u-nu-latn':'en-GB',{timeZone:'UTC',...o}).format(new Date(d));
const days=i=>Math.ceil((new Date(i.date)-new Date())/864e5);
const save=()=>{try{localStorage.setItem('rimal',JSON.stringify(items))}catch{alert(window.T('Browser storage is full. Delete some items or use the database mode.'))}};
async function load(){
  try{const r=await fetch('/api/items');if(!r.ok)throw 0;items=await r.json();api=true}
  catch{try{items=JSON.parse(localStorage.getItem('rimal'))||seed}catch{}}
  if(!api){let v=null;try{v=localStorage.getItem('rimal-seed2')}catch{}
    if(!v){const have=new Set(items.map(i=>i.id));seed.filter(x=>x.id>5&&!have.has(x.id)).forEach(x=>items.push(x));try{localStorage.setItem('rimal-seed2','1');save()}catch{}}}
  items=items.map(i=>api?i:{...(seed.find(s=>s.id===i.id&&s.title===i.title)||{}),...i});
  render();
}
const blank='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function media(i){
  if(!i.image)return'';
  return /\.mp4$/i.test(i.image)?`<video class="pic" controls preload="metadata" src="${esc(i.image)}"></video>`
    :`<img class="pic" tabindex="0" src="${esc(i.image)}" alt="${esc(ti(i))}" onerror="this.onerror=null;this.src='${blank}'">`;
}
function view(i){
  const d=String(i.date).slice(0,10);
  if(i.type==='races'){const n=days(i);return`<article class="race item" data-status="${n>0?'upcoming':'completed'}"><time datetime="${esc(d)}"><b>${fmt(d,{day:'numeric'})}</b><span>${fmt(d,{month:'short',year:'numeric'})}</span></time><div><h3>${esc(ti(i))}</h3><p>${esc(di(i))}</p></div><div class="meta"><span class="tag">${n>0?window.dayText(n):t('Completed')}</span>${n>0?`<a class="btn small" href="register.html?race=${+i.id}">${t('Register')}</a><button class="btn small" data-ics="${+i.id}">${t('Add to calendar')}</button>`:''}</div></article>`}
  if(i.type==='articles'){const ex=String(di(i)).split(/\n+/)[0];return`<article class="card art item" data-art="${+i.id}" tabindex="0" role="button">${media(i).replace(' tabindex="0"','')}<div class="body"><small>${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</small><h3>${esc(ti(i))}</h3><p>${esc(ex.length>150?ex.slice(0,147)+'\u2026':ex)}</p><span class="read">${t('Read article')}</span></div></article>`}
  return`<article class="card item ${esc(i.type)}">${media(i)}<div class="body">${i.type==='riders'?'':`<small>${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</small>`}<h3>${esc(ti(i))}</h3><p>${esc(di(i))}</p></div></article>`;
}
function render(){
  document.querySelectorAll('[data-list]').forEach(el=>{
    const list=items.filter(i=>i.type===el.dataset.list).slice(0,el.dataset.limit);
    el.innerHTML=list.map(view).join('')||'<p>'+t('No entries have been published yet.')+'</p>';
  });
  const next=items.filter(i=>i.type==='races'&&new Date(i.date)>new Date()).sort((a,b)=>new Date(a.date)-new Date(b.date))[0];
  if($('#next'))$('#next').innerHTML=next?`<small>${t('Next start')}</small><h2>${esc(ti(next))}</h2><p>${fmt(next.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p><div class="days">${days(next)} <span>${window.dayLbl(days(next))}</span></div>`:`<small>${t('Next start')}</small><h2>${t('New dates coming soon')}</h2>`;
  if($('#rows'))$('#rows').innerHTML=items.map(i=>`<div class="row"><span>${esc(i.type)}: ${esc(i.title)}</span><button class="btn small" data-del="${+i.id}">${t('Delete')}</button></div>`).join('');
  dispatchEvent(new Event('rendered'));
}
const menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
function zoom(t){if(t.matches('.gallery img.pic')&&$('#box')&&!t.src.startsWith('data:')){$('#box img').src=t.src;$('#box img').alt=t.alt;$('#box').showModal()}}
document.addEventListener('click',e=>{
  zoom(e.target);
  if(e.target.dataset.ics)ics(+e.target.dataset.ics);
  if(e.target.dataset.del&&confirm(t('Delete this item?')))change('DELETE',{id:+e.target.dataset.del});
});
document.addEventListener('keydown',e=>e.key==='Enter'&&zoom(e.target));
let key='';
async function change(method,item){
  if(api){
    const r=await fetch('/api/items'+(method==='DELETE'?'/'+item.id:''),{method,headers:{'Content-Type':'application/json','x-admin-key':key},body:method==='POST'?JSON.stringify(item):undefined});
    if(!r.ok)return alert(t('Could not save. Check the admin key and database.'));
    return load();
  }
  items=method==='POST'?[item,...items]:items.filter(i=>i.id!==item.id);save();render();
}
if($('#login'))$('#login').onsubmit=e=>{
  e.preventDefault();key=e.target[0].value;
  if(!api&&key!=='admin123')return e.target.querySelector('p').textContent=t('Incorrect password. Try again.');
  e.target.hidden=true;$('#panel').hidden=false;dispatchEvent(new Event('adminin'));
};
if($('#add'))$('#add').onsubmit=async e=>{
  e.preventDefault();const f=e.target;
  await change('POST',{id:Date.now(),...Object.fromEntries(new FormData(f))});
  f.reset();f.querySelector('p').textContent=t('Published');
};
if($('#contact'))$('#contact').onsubmit=e=>{
  e.preventDefault();const f=e.target,ok=f.checkValidity();
  f.querySelector('p').textContent=t(ok?'Thank you. This demo checks your message but does not send it.':'Enter your name, a valid email and a message of at least 10 characters.');
  if(ok)f.reset();
};
// add to calendar: downloads a standards-based .ics file
function ics(id){
  const i=items.find(x=>x.id===id);if(!i)return;
  const d=String(i.date).slice(0,10),s=d.replace(/-/g,''),e=new Date(d+'T00:00:00Z');e.setUTCDate(e.getUTCDate()+1);
  const t=x=>String(x??'').replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
  const f=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rimal Endurance//EN','BEGIN:VEVENT','UID:'+i.id+'@rimal-endurance','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;VALUE=DATE:'+s,'DTEND;VALUE=DATE:'+e.toISOString().slice(0,10).replace(/-/g,''),'SUMMARY:'+t(i.title),'DESCRIPTION:'+t(i.detail),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob([f],{type:'text/calendar'})),download:'rimal-'+s+'.ics'});
  a.click();URL.revokeObjectURL(a.href);
}
// search and status filter on full lists
document.querySelectorAll('[data-list]').forEach(list=>{
  if(list.dataset.limit!=='99')return;
  const box=Object.assign(document.createElement('input'),{type:'search',className:'search',placeholder:'Search '+list.dataset.list});
  box.setAttribute('aria-label',box.placeholder);
  let st='all';
  const apply=()=>list.querySelectorAll('.item').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(box.value.toLowerCase())||(st!=='all'&&c.dataset.status!==st));
  box.oninput=apply;
  const tools=document.createElement('div');tools.className='tools';tools.append(box);
  if(list.dataset.list==='races'){
    const chips=document.createElement('div');chips.className='chips';chips.setAttribute('role','group');chips.setAttribute('aria-label','Filter races');
    [['all','All'],['upcoming','Upcoming'],['completed','Completed']].forEach(([v,l])=>{
      const b=Object.assign(document.createElement('button'),{type:'button',textContent:l});b.setAttribute('aria-pressed',v==='all');
      b.onclick=()=>{st=v;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));apply()};chips.append(b);
    });
    tools.append(chips);
  }
  list.before(tools);
});
// theme: follows the system setting until the visitor chooses
const root=document.documentElement,tb=$('#theme');
const paint=()=>{const d=root.dataset.theme==='dark';tb.setAttribute('aria-pressed',d);tb.setAttribute('aria-label',t(d?'Switch to light theme':'Switch to dark theme'))};
paint();addEventListener('langchange',paint);
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch{}paint()};
// hero background video: plays when assets/videos/hero.mp4 exists, otherwise the animated contour lines show
const hv=$('.hero-video');
if(hv){hv.muted=true;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)hv.remove();
  else{hv.onerror=()=>hv.remove();
    hv.oncanplay=()=>{$('.hero').classList.add('has-video');if($('.vtoggle'))return;
      const b=Object.assign(document.createElement('button'),{className:'vtoggle',type:'button'});
      const ui=()=>{b.textContent=hv.paused?'\u25B6':'\u275A\u275A';b.setAttribute('aria-label',t(hv.paused?'Play background video':'Pause background video'))};
      b.onclick=()=>hv.paused?hv.play():hv.pause();hv.onplay=hv.onpause=ui;addEventListener('langchange',ui);ui();$('.hero').append(b)};
  }}
load();
