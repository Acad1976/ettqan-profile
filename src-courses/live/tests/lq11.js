// worst-case inputs on the site: forms, double clicks, offline
const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+String(i).slice(0,200):''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('dialog '+d.message());d.dismiss()});
const go=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(900)};const txt=s=>p.evaluate(s=>document.querySelector(s)?.innerText||'',s);
await p.goto(U+'#signup');await p.waitForTimeout(2500);
// empty signup
await p.click('#lg-up button[type=submit]');await p.waitForTimeout(500);ok('empty signup shows field errors',(await p.$$eval('#lg-up .err',l=>l.filter(x=>x.textContent.trim()).length))>=3);
await p.fill('#su-n','علي');await p.fill('#su-e','bad@');await p.fill('#su-ph','12ab');await p.fill('#su-p','123');await p.click('#lg-up button[type=submit]');await p.waitForTimeout(500);
ok('bad email/phone/password rejected before sending',(await q("select count(*) n from students where email like 'bad@%'"))[0].n==0&&(await p.$$eval('#lg-up .err',l=>l.filter(x=>x.textContent.trim()).length))>=2);
// double click signup
await p.fill('#su-n','سعيد العامري');await p.fill('#su-e','Double.Click@Example.com');await p.fill('#su-ph','95551234');await p.fill('#su-p','pass12345');await p.check('#lg-up input[name=t]');
await Promise.all([p.click('#lg-up button[type=submit]'),p.click('#lg-up button[type=submit]').catch(()=>{}),p.click('#lg-up button[type=submit]').catch(()=>{})]);await p.waitForTimeout(4000);
ok('triple-click signup makes one account',(await q("select count(*) n from students where lower(email)='double.click@example.com'"))[0].n==1);
ok('signed in after signup',await p.evaluate(()=>location.hash.startsWith('#account')),await p.evaluate(()=>location.hash));
const sid=(await q("select id from students where lower(email)='double.click@example.com'"))[0].id;
// profile: empty name, long name, bad phone
await go('#account/profile');await p.fill('#ap-n','');await p.click('#ac-prof button[type=submit]');await p.waitForTimeout(500);ok('empty name refused',(await txt('#ac-prof')).length>0&&(await p.$$eval('#ac-prof .err',l=>l.some(x=>x.textContent.trim()))));
await p.fill('#ap-n','ا'.repeat(300));await p.click('#ac-prof button[type=submit]');await p.waitForTimeout(2500);ok('very long name kept short',(await q(`select length(data->'name'->>0) n from students where id='${sid}'`))[0].n<=80);
await p.fill('#ap-n','سعيد العامري');await p.click('#ac-prof button[type=submit]');await p.waitForTimeout(1500);
// coupon nasties
const course=(await q("select data->>'site' s, data->>'id' id from content where id like 'c:%' and data->>'status'='pub' order by id limit 1"))[0];
await go('#checkout/'+course.s);for(const c of ["' or 1=1 --",'x'.repeat(500),'<script>alert(1)</script>','   ']){await p.fill('#ck-cpn',c);await p.click('#ck-apply');await p.waitForTimeout(900)}
ok('weird coupons rejected without breaking checkout',!errs.length&&(await txt('#checkout-page')).length>50,errs.join('|'));
// offline payment
await ctx.setOffline(true);await p.click('#ck-pay');await p.waitForTimeout(2500);ok('offline payment shows a connection message',/الإنترنت|connection/.test(await txt('#checkout-page')),(await txt('#checkout-page')).slice(0,200));
ok('no order created while offline',(await q(`select count(*) n from orders where sid='${sid}'`))[0].n==0);
await ctx.setOffline(false);await p.waitForTimeout(500);
// double click pay
await go('#checkout/'+course.s);await Promise.all([p.click('#ck-pay'),p.click('#ck-pay').catch(()=>{}),p.click('#ck-pay').catch(()=>{})]);await p.waitForTimeout(4000);
ok('triple-click pay charges once',(await q(`select count(*) n from orders where sid='${sid}'`))[0].n==1);
// question form edge cases
await go('#account/help');await p.click('#x-tk button[type=submit]');await p.waitForTimeout(500);ok('empty question refused',(await q(`select count(*) n from items where sid='${sid}' and kind='ticket'`))[0].n==0);
await p.fill('#tk-s','🙂 سؤال مع رموز <b>bold</b>');await p.fill('#tk-m','ن'.repeat(6000));await Promise.all([p.click('#x-tk button[type=submit]'),p.click('#x-tk button[type=submit]').catch(()=>{})]);await p.waitForTimeout(2500);
ok('double-click question creates one',(await q(`select count(*) n from items where sid='${sid}' and kind='ticket'`))[0].n==1);
ok('question with emoji and html shown as text',(await txt('#account-page')).includes('<b>bold</b>'));
// review: no stars / double
await go('#course/'+course.s);const hasRv=await p.$('#x-rv');if(hasRv){await p.click('#x-rv button[type=submit]');await p.waitForTimeout(500);ok('review without stars refused',(await q(`select count(*) n from items where sid='${sid}' and kind='review'`))[0].n==0);
 await p.click('#x-rv label:nth-of-type(4)').catch(()=>{});await p.evaluate(()=>{const r=document.querySelector('#x-rv input[type=radio][value="4"]');if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}});await p.fill('#rv-t','ممتازة');
 await Promise.all([p.click('#x-rv button[type=submit]'),p.click('#x-rv button[type=submit]').catch(()=>{})]);await p.waitForTimeout(2500);ok('double-click review creates one',(await q(`select count(*) n from items where sid='${sid}' and kind='review'`))[0].n==1)}else ok('review form shown to enrolled student',false);
// back/forward
await go('#courses');await go('#course/'+course.s);await p.goBack();await p.waitForTimeout(800);await p.goForward();await p.waitForTimeout(800);ok('back/forward keeps the right page',await p.evaluate(()=>location.hash.startsWith('#course/')&&document.querySelector('.gpage.on')?.id==='course-page'));
// unknown routes
for(const h of ['#course/nope','#learn/nope/9','#webinar/nope','#bundle/nope','#page/nope','#cert/nope','#account/nope','#checkout/nope','#learn/'+course.s+'/9999','#learn/'+course.s+'/-5']){await go(h);const r=await p.evaluate(()=>({h:location.hash,o:document.querySelector('.gpage.on')?.id||'home'}));if(r.o==='x-page'&&/Loading|جارٍ التحميل/.test(await txt('#x-page')))ok('unknown '+h+' stuck loading',false)}
ok('unknown links handled without errors',!errs.length,errs.join('|'));
// logout in one tab, other tab
console.log('tabs start',await p.evaluate(()=>location.hash+' | '+(document.querySelector('.gpage.on')||{}).id+' | '+(document.querySelector('.gpage.on')||document.body).innerText.slice(0,200)));const p2=await ctx.newPage();await p2.goto(U+'#account');await p2.waitForTimeout(2500);await go('#account/profile');console.log('acct',await p.evaluate(()=>location.hash+' | '+(document.querySelector('.gpage.on')||{}).id+' '+!!document.getElementById('ac-out')));await p.evaluate(()=>document.getElementById('ac-out').click());await p.waitForTimeout(1500);await p2.evaluate(()=>ETQ_REFRESH());await p2.waitForTimeout(2500);
ok('signing out in one tab signs out the other',await p2.evaluate(()=>!/#account/.test(location.hash)||!document.querySelector('.ac-nav')));
ok('no page errors',!errs.length,errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();await db.end();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
