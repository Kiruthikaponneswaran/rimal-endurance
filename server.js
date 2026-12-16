// Optional MySQL mode: npm install, import database.sql, then npm start
const express=require('express'),mysql=require('mysql2/promise'),path=require('path');
const {DB_PASSWORD='',ADMIN_KEY}=process.env;
const db=mysql.createPool({host:'localhost',user:'root',password:DB_PASSWORD,database:'rimal',dateStrings:true});
const app=express();app.use(express.json());
const admin=(q,r,next)=>ADMIN_KEY&&q.get('x-admin-key')===ADMIN_KEY?next():r.sendStatus(401);
const run=fn=>(q,r)=>fn(q,r).catch(e=>{console.error(e);r.sendStatus(500)});
app.get('/api/items',run(async(q,r)=>r.json((await db.query('SELECT * FROM items ORDER BY id DESC'))[0])));
app.post('/api/items',admin,run(async(q,r)=>{const{type,title,date,detail,image,title_ar,detail_ar}=q.body;await db.execute('INSERT INTO items(type,title,date,detail,image,title_ar,detail_ar) VALUES(?,?,?,?,?,?,?)',[type,title,date,detail,image||'',title_ar||'',detail_ar||'']);r.sendStatus(201)}));
app.delete('/api/items/:id',admin,run(async(q,r)=>{await db.execute('DELETE FROM items WHERE id=?',[q.params.id]);r.sendStatus(204)}));
for(const d of['css','js','assets'])app.use('/'+d,express.static(path.join(__dirname,d)));
app.get(['/','/:page.html'],(q,r)=>r.sendFile(path.join(__dirname,path.basename(q.params.page||'index')+'.html'),e=>e&&r.sendStatus(404)));
app.listen(3000,()=>console.log('http://localhost:3000'));
