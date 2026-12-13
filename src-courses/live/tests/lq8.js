// device limit + who's online
const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const actx=await b.newContext({viewport:{width:1440,height:950}});await actx.route('https://open.er-api.com/**',r=>r.fulfill({status:500,body:''}));
const adm=await actx.newPage();adm.on('pageerror',e=>errs.push('A '+e.message));adm.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push('AC '+m.text().slice(0,200))});
const av=(f,a)=>adm.evaluate(f,a);const asave=async(f,a)=>{await av(f,a);await adm.waitForTimeout(2200)};const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(1200)};
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(5000);
await asave(()=>{DB.settings.dev={on:true,max:2,policy:'oldest'};save()});
const dev=async(name,ua)=>{const c=await b.newContext({viewport:{width:1280,height:900},userAgent:ua});const p=await c.newPage();p.on('pageerror',e=>errs.push(name+' '+e.message));return p};
const UA={win:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',iph:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',mac:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',and:'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'};
const login=async p=>{await p.goto(U+'#login');await p.waitForTimeout(2000);await p.fill('#li-e','dev@example.com');await p.fill('#li-p','pass12345');await p.click('#lg-in button[type=submit]');await p.waitForTimeout(3500)};
const signedIn=p=>p.evaluate(()=>/^#(account|learn|course)/.test(location.hash)&&!!document.querySelector('.ac-nav,#account'));
// device 1: sign up on Windows
const p1=await dev('D1',UA.win);await p1.goto(U+'#signup');await p1.waitForTimeout(2000);await p1.fill('#su-n','ريم البلوشي');await p1.fill('#su-e','dev@example.com');await p1.fill('#su-ph','93334444');await p1.fill('#su-p','pass12345');await p1.check('#lg-up input[name=t]');await p1.click('#lg-up button[type=submit]');await p1.waitForTimeout(4000);
const sid=(await q("select id from students where email='dev@example.com'"))[0].id;
let d=await q(`select data from devices where sid='${sid}'`);ok('signup registers device 1',d.length===1&&d[0].data.name==='Windows · Chrome'&&d[0].data.type==='desktop',JSON.stringify(d.map(x=>x.data)));
// device 2 iPhone
const p2=await dev('D2',UA.iph);await login(p2);d=await q(`select data from devices where sid='${sid}'`);ok('device 2 signs in (limit 2)',d.length===2&&d.some(x=>x.data.name==='iPhone · Safari'&&x.data.type==='phone'));
// device 3 Mac -> oldest (Windows) signed out
const p3=await dev('D3',UA.mac);await login(p3);d=await q(`select data from devices where sid='${sid}'`);
ok('device 3 signs in, still 2 devices',d.length===2&&!d.some(x=>x.data.name==='Windows · Chrome'),JSON.stringify(d.map(x=>x.data.name)));
ok('student told which device was signed out',(await p3.evaluate(()=>{const t=document.getElementById('x-toast');return t?t.textContent:''})).includes('Windows'));
ok('kick logged',(await q(`select 1 from items where kind='devlog' and sid='${sid}' and data->>'kind'='kick'`)).length===1);
// device 1 is now locked out
await p1.evaluate(()=>ETQ_REFRESH());await p1.waitForTimeout(3000);
ok('old device signed out with message',await p1.evaluate(()=>location.hash==='#login'&&/سجّلنا خروجك من هذا الجهاز/.test(document.getElementById('lg-in').innerText)),await p1.evaluate(()=>location.hash));
// raw request without device key gets nothing
const tok=await p3.evaluate(()=>JSON.parse(localStorage.getItem('etq-sb')).access_token);
const raw=await p3.evaluate(async t=>{const h={apikey:ETQ_SB.key,authorization:'Bearer '+t,'content-type':'application/json'};const a=await (await fetch(ETQ_SB.url+'/rest/v1/rpc/me',{method:'POST',headers:h,body:'{}'})).json();const b=await (await fetch(ETQ_SB.url+'/rest/v1/orders?select=id',{headers:h})).json();const c=await (await fetch(ETQ_SB.url+'/rest/v1/orders?select=id',{headers:{...h,'x-etq-dev':'fake-device-key-123456'}})).json();return {me:a,n:b.length,fake:c.length}},tok);
ok('server refuses data without a registered device',raw.me&&raw.me.dev==='out'&&!raw.me.data&&raw.n===0&&raw.fake===0,JSON.stringify(raw).slice(0,200));
// dashboard sees devices + log
await apull();await av(()=>location.hash='#/devices');await adm.waitForTimeout(800);await av(()=>document.querySelector('[data-tab="devices:all"]').click());await adm.waitForTimeout(500);
const dv=await av(()=>document.getElementById('view').innerText);ok('dashboard lists real devices',dv.includes('iPhone · Safari')&&dv.includes('Mac · Safari')&&!dv.includes('Windows · Chrome'));
await av(()=>document.querySelector('[data-tab="devices:log"]').click());await adm.waitForTimeout(400);ok('dashboard log shows the sign-out',(await av(()=>document.getElementById('view').innerText)).includes('ريم'));
// dashboard signs out iPhone
await asave(sid=>{const l=DB.devices[sid];DB.devices[sid]=l.filter(x=>x.name!=='iPhone · Safari');DB.devLog.unshift({id:'dlx1',sid,at:Date.now(),kind:'kick',dev:'iPhone · Safari'});save()},sid);
d=await q(`select data from devices where sid='${sid}'`);ok('dashboard sign-out removes device on server',d.length===1&&d[0].data.name==='Mac · Safari');
await p2.evaluate(()=>ETQ_REFRESH());await p2.waitForTimeout(3000);ok('iPhone signed out after dashboard action',await p2.evaluate(()=>location.hash==='#login'));
// block policy
await asave(()=>{DB.settings.dev.policy='block';DB.settings.dev.max=1;save()});
const p4=await dev('D4',UA.and);await login(p4);
ok('block policy: new device refused with message',await p4.evaluate(()=>location.hash.startsWith('#login')&&/وصلت للحد المسموح من الأجهزة/.test(document.getElementById('lg-in').innerText)));
d=await q(`select data from devices where sid='${sid}'`);ok('block policy keeps existing device',d.length===1&&d[0].data.name==='Mac · Safari');
ok('block logged',(await q(`select 1 from items where kind='devlog' and sid='${sid}' and data->>'kind'='block'`)).length===1);
// extra device for this student (dashboard) lets Android in
await asave(sid=>{DB.devExtra=DB.devExtra||{};DB.devExtra[sid]=1;save()},sid);await login(p4);ok('extra device allowance works',(await q(`select 1 from devices where sid='${sid}' and data->>'name'='Android · Chrome'`)).length===1);
// protection off: any device works
await asave(()=>{DB.settings.dev.on=false;save()});const p5=await dev('D5',UA.win);await login(p5);ok('protection off: sign in without limit',await p5.evaluate(()=>location.hash.startsWith('#account')));
await asave(()=>{DB.settings.dev={on:true,max:2,policy:'oldest'};DB.devExtra={};save()});
// who is online
await p3.evaluate(()=>ETQ_REFRESH());await p3.waitForTimeout(1500);await p3.evaluate(()=>location.hash='#course/capm');await p3.waitForTimeout(2500);
await av(()=>location.hash='#/home');await adm.waitForTimeout(12000);
const on=await av(()=>{const l=document.getElementById('lnl');return {n:document.getElementById('lnow').textContent,t:l?l.innerText:''}});
ok('home shows names of who is online and what they do',on.t.includes('ريم')&&/يتصفح دورة|يذاكر|في/.test(on.t),JSON.stringify(on));
await adm.screenshot({path:'/tmp/s8-online.png'});
ok('no page errors',!errs.length,errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();await db.end();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
