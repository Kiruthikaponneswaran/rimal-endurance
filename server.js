// Optional MySQL mode: npm install, import database.sql, then npm start
const express=require('express'),mysql=require('mysql2/promise'),path=require('path'),fs=require('fs'),crypto=require('crypto');
const {DB_PASSWORD='',ADMIN_KEY,STRIPE_SECRET_KEY,SITE_URL='http://localhost:3000',FEE_AED='350'}=process.env;
const FEE=Number(FEE_AED)||350;   // keep in sync with RIMAL.fee in js/extras.js
const db=mysql.createPool({host:'localhost',user:'root',password:DB_PASSWORD,database:'rimal',dateStrings:true});
const app=express();app.use(express.json({limit:'8mb'}));
const admin=(q,r,next)=>ADMIN_KEY&&q.get('x-admin-key')===ADMIN_KEY?next():r.sendStatus(401);
const isAdmin=q=>!!ADMIN_KEY&&q.get('x-admin-key')===ADMIN_KEY;
const run=fn=>(q,r)=>fn(q,r).catch(e=>{console.error(e);r.sendStatus(500)});
// coupon codes are only returned to the admin
app.get('/api/items',run(async(q,r)=>r.json((await db.query(isAdmin(q)?'SELECT * FROM items ORDER BY id DESC':"SELECT * FROM items WHERE type<>'coupons' ORDER BY id DESC"))[0])));
app.post('/api/items',admin,run(async(q,r)=>{const{type,title,date,detail,image,title_ar,detail_ar}=q.body;await db.execute('INSERT INTO items(type,title,date,detail,image,title_ar,detail_ar) VALUES(?,?,?,?,?,?,?)',[type,title,date,detail,image||'',title_ar||'',detail_ar||'']);r.sendStatus(201)}));
// ---- photo upload (admin, works from a phone camera or gallery) ----
const UP=path.join(__dirname,'assets','uploads');
app.post('/api/upload',admin,run(async(q,r)=>{
  const m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(q.body.data||''));
  if(!m)return r.status(400).json({error:'Only JPEG, PNG or WebP images are accepted'});
  const buf=Buffer.from(m[2],'base64');
  if(buf.length>6*1024*1024)return r.status(413).json({error:'Image too large'});
  fs.mkdirSync(UP,{recursive:true});
  const name=Date.now()+'-'+crypto.randomBytes(4).toString('hex')+'.'+(m[1]==='jpeg'?'jpg':m[1]);
  fs.writeFileSync(path.join(UP,name),buf);
  r.json({path:'assets/uploads/'+name});
}));

// ---- newsletter ----
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
app.post('/api/subscribe',run(async(q,r)=>{
  const email=String(q.body.email||'').trim().toLowerCase().slice(0,190);
  if(!EMAIL.test(email))return r.sendStatus(400);
  const [x]=await db.execute('INSERT IGNORE INTO subscribers(email) VALUES(?)',[email]);
  r.json({already:x.affectedRows===0});
}));
app.get('/api/subscribers',admin,run(async(q,r)=>r.json((await db.query('SELECT email,created_at FROM subscribers ORDER BY id DESC'))[0])));

// ---- coupons and registration ----
async function percent(code){
  const [rows]=await db.execute("SELECT detail FROM items WHERE type='coupons' AND UPPER(TRIM(title))=? AND date>=CURDATE() LIMIT 1",[String(code||'').trim().toUpperCase()]);
  return rows.length?Math.min(100,Math.max(0,parseFloat(rows[0].detail)||0)):0;
}
app.get('/api/config',(q,r)=>r.json({stripe:!!STRIPE_SECRET_KEY}));
app.post('/api/coupon',run(async(q,r)=>r.json({percent:await percent(q.body.code)})));
async function createEntry(b,status){
  const [race]=await db.execute("SELECT id,title FROM items WHERE id=? AND type='races' AND date>CURDATE()",[+b.raceId]);
  if(!race.length||!b.name||!EMAIL.test(String(b.email||'')))return null;
  const pct=b.coupon?await percent(b.coupon):0,total=Math.max(0,Math.round(FEE*(100-pct))/100);
  const ref='RE-'+crypto.randomBytes(4).toString('hex').toUpperCase();
  await db.execute('INSERT INTO registrations(ref,race_id,name,horse,email,phone,coupon,amount,status) VALUES(?,?,?,?,?,?,?,?,?)',
    [ref,race[0].id,String(b.name).slice(0,120),String(b.horse||'').slice(0,120),String(b.email).slice(0,190),String(b.phone||'').slice(0,40),pct?String(b.coupon).toUpperCase().slice(0,40):'',total,total>0?status:'free']);
  return{ref,total,race:race[0].title};
}
// used when Stripe is not configured (demo payment, nothing is charged)
app.post('/api/register',run(async(q,r)=>{const e=await createEntry(q.body,'demo');e?r.json({ref:e.ref}):r.sendStatus(400)}));
// card payment through Stripe Checkout: card details are entered on Stripe's page, never on this server
app.post('/api/checkout',run(async(q,r)=>{
  const e=await createEntry(q.body,'pending');if(!e)return r.sendStatus(400);
  if(e.total<=0)return r.json({ref:e.ref});
  if(!STRIPE_SECRET_KEY)return r.sendStatus(503);
  const p=new URLSearchParams({mode:'payment',customer_email:q.body.email,client_reference_id:e.ref,
    success_url:SITE_URL+'/register.html?status=success&ref='+e.ref,cancel_url:SITE_URL+'/register.html?status=cancelled',
    'line_items[0][quantity]':'1','line_items[0][price_data][currency]':'aed','line_items[0][price_data][unit_amount]':String(Math.round(e.total*100)),
    'line_items[0][price_data][product_data][name]':'Race entry: '+e.race});
  const s=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:'Bearer '+STRIPE_SECRET_KEY,'Content-Type':'application/x-www-form-urlencoded'},body:p});
  const j=await s.json();if(!s.ok||!j.url){console.error(j);return r.sendStatus(502)}
  r.json({url:j.url,ref:e.ref});
}));
app.delete('/api/items/:id',admin,run(async(q,r)=>{await db.execute('DELETE FROM items WHERE id=?',[q.params.id]);r.sendStatus(204)}));
for(const d of['css','js','assets'])app.use('/'+d,express.static(path.join(__dirname,d)));
app.get(['/','/:page.html'],(q,r)=>r.sendFile(path.join(__dirname,path.basename(q.params.page||'index')+'.html'),e=>e&&r.sendStatus(404)));
app.listen(3000,()=>console.log('http://localhost:3000'));
