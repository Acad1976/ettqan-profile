const {chromium}=require('playwright');const fs=require('fs');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async(s)=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const mk=async()=>{const c=await b.newContext();const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));return p};
const A=await mk(),B=await mk();
const signup=async(p,n,e,ph)=>{await p.goto(U+'#signup');await p.waitForTimeout(1500);await p.fill('#su-n',n);await p.fill('#su-e',e);await p.fill('#su-ph',ph);await p.fill('#su-p','pass12345');await p.check('#lg-up input[name=t]');await p.click('#lg-up button[type=submit]');await p.waitForTimeout(1800);return p.evaluate(()=>location.hash)};
ok('A signs up',await signup(A,'أحمد علي','ahmed@example.com','91111111')==='#account');ok('B signs up',await signup(B,'بدر سالم','badr@example.com','92222222')==='#account');
// both buy at the same moment
await Promise.all([A,B].map(p=>p.evaluate(()=>location.hash='#checkout/jira')));await A.waitForTimeout(800);
await Promise.all([A.click('#ck-pay'),B.click('#ck-pay')]);await A.waitForTimeout(2500);
const nos=await Promise.all([A,B].map(p=>p.evaluate(()=>(document.querySelector('.ck-ok p')||{textContent:''}).textContent.match(/ETQ-\d+/)?.[0])));
ok('simultaneous purchases get different invoice numbers',nos[0]&&nos[1]&&nos[0]!==nos[1],nos.join(','));
// double click pay protection
await A.evaluate(()=>location.hash='#checkout/p6');await A.waitForTimeout(800);await A.evaluate(()=>{const b=document.getElementById('ck-pay');b.click();b.click();b.click()});await A.waitForTimeout(2500);
let r=await q("select count(*) c from orders where sid=(select id from students where email='ahmed@example.com')");ok('triple click on pay makes one order',+r[0].c===2,r[0].c);
// token refresh: wait past expiry, then act
await A.waitForTimeout(6000);await A.evaluate(()=>location.hash='#learn/jira/0');await A.waitForTimeout(800);await A.click('#ln-done');await A.waitForTimeout(2000);
r=await q("select data->'done' d from enrollments where id like (select id from students where email='ahmed@example.com')||'|cjira'");
const st=await (await fetch('http://localhost:54321/mock/stats')).json();
ok('expired token is refreshed and save still works',r[0]&&Object.keys(r[0].d).length===1&&st.refresh>0,JSON.stringify(st));
ok('still signed in after refresh',await A.evaluate(()=>!!localStorage.getItem('etq-sb')));
// network down
fs.writeFileSync('/tmp/mock/DOWN','1');
await B.evaluate(()=>location.hash='#checkout/pmp');await B.waitForTimeout(800);await B.click('#ck-pay');await B.waitForTimeout(3000);
console.log("DBG",await B.evaluate(()=>location.hash+" | "+document.body.innerText.slice(0,300).replace(/\n/g," ")));ok("payment with no connection shows clear error',(await B.evaluate(()=>(document.querySelector('.ck-perr')||{}).textContent||'')).includes('الاتصال')||(await B.evaluate(()=>(document.querySelector('.ck-perr')||{}).textContent||'')).includes('نتصل'),await B.evaluate(()=>(document.querySelector('.ck-perr')||{}).textContent));
ok('pay button usable again after error',await B.evaluate(()=>!document.getElementById('ck-pay').disabled));
await B.evaluate(()=>location.hash='#learn/jira/0');await B.waitForTimeout(800);await B.click('#ln-done');await B.waitForTimeout(1500);
ok('offline lesson progress kept on screen',await B.evaluate(()=>JSON.parse(localStorage.getItem('ettqan-student')).own.jira.done.length===1));
const C2=await mk();await C2.goto(U+'#login');await C2.waitForTimeout(1500);await C2.fill('#li-e','badr@example.com');await C2.fill('#li-p','pass12345');await C2.click('#lg-in button[type=submit]');await C2.waitForTimeout(3000);
ok('login with no connection shows clear error',(await C2.evaluate(()=>(document.querySelector('#lg-in .fld.bad .err')||{}).textContent||'')).includes('نتصل'));
ok('site still browsable offline',await C2.evaluate(()=>document.querySelectorAll('#crs-grid .crs-card').length===7));
fs.unlinkSync('/tmp/mock/DOWN');
await B.evaluate(()=>window.ETQ_REFRESH());await B.waitForTimeout(2500);
r=await q("select data->'done' d from enrollments where id like (select id from students where email='badr@example.com')||'|cjira'");
ok('offline progress synced after connection returns',r[0]&&Object.keys(r[0].d).length===1,JSON.stringify(r[0]));
await B.click('#ln-done').catch(()=>{});
// stale session: refresh token rejected (server restarted)
console.log('ERRORS',errs);console.log('FAILS',fails);await b.close();await db.end()})();
