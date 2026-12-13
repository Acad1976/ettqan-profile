const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
const PNG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/58BAwAI/AL+hc2rNAAAAABJRU5ErkJggg==';
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const actx=await b.newContext({viewport:{width:1440,height:950}});
await actx.route('https://open.er-api.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({result:'success',time_last_update_unix:Math.floor(Date.now()/1000),rates:{OMR:1,USD:2.6008,SAR:9.7531,AED:9.5512,KWD:0.7981,QAR:9.4669,BHD:0.9779,EGP:127.3}})}));
const adm=await actx.newPage();adm.on('pageerror',e=>errs.push('A '+e.message));
const av=(f,a)=>adm.evaluate(f,a);const asave=async(f,a)=>{await adm.evaluate(f,a);await adm.waitForTimeout(2000)};const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(1200)};
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(5000);
const C=await av(()=>DB.courses.filter(c=>c.status==='pub').map(c=>({id:c.id,site:c.site,price:c.price})));const [cA,cB,cC]=C;
// admin setup: webinar soon, webinar live now, bundle, page, half survey, certificate template
await asave(({cA,cB,cC,PNG})=>{const now=Date.now();
 DB.webinars=[{id:'wb1',title:['ندوة إدارة المخاطر','Risk webinar'],desc:['ندوة عن المخاطر','About risk'],at:now+3*864e5,dur:60,price:5,seats:2,link:'https://zoom.us/j/111',on:true},
  {id:'wb2',title:['ندوة مباشرة الآن','Live now webinar'],desc:['',''],at:now-5*6e4,dur:60,price:0,seats:0,link:'https://zoom.us/j/222',on:true},
  {id:'wb3',title:['ندوة مخفية','Hidden'],desc:['',''],at:now+864e5,dur:60,price:0,seats:0,link:'',on:false}];
 DB.bundles=[{id:'bd9',title:['باقة الاختبار','Test bundle'],cids:[cA.id,cB.id],price:+(cA.price+cB.price-20).toFixed(3),on:true,sold:0,at:now}];
 DB.pages.push({id:'pgx',slug:'about-trial',title:['صفحة تجريبية','Trial page'],body:['السطر الأول\n\nفقرة ثانية','First'],visible:true,menu:true,updated:now,sys:false});
 DB.surveys.forEach(s=>s.on=false);DB.surveys.push({id:'svh',name:['استبيان المنتصف','Midway'],cids:'all',trig:'half',on:true,qs:[{id:'q1',k:'nps',t:['توصي بالدورة؟','Recommend?']},{id:'q2',k:'rate',t:['المحتوى','Content']},{id:'q3',k:'text',t:['ملاحظات','Notes']}],at:now});
 DB.tpls.push({id:'tpx',sys:false,name:['قالبنا','Ours'],color:'#123456',y:{name:45,course:60,date:75},img:PNG});DB.courses.forEach(c=>c.tpl='tpx');save()},{cA,cB,cC,PNG});
const pub=(await q("select data from content where id='m:pub'"))[0].data;
ok('public row: 2 visible webinars, link not public',pub.webinars.length===2&&!JSON.stringify(pub).includes('zoom.us'),JSON.stringify(pub.webinars.map(w=>w.id)));
ok('public row: bundle, page, survey, cert on',pub.bundles.length===1&&pub.pages.some(p=>p.slug==='about-trial')&&pub.surveys.length===1&&pub.cert.on);
ok('fx rate auto-updated',Math.abs(pub.rate-2.6008)<1e-6,String(pub.rate));
// visitor
const vctx=await b.newContext({viewport:{width:1280,height:900}});const vp=await vctx.newPage();vp.on('pageerror',e=>errs.push('V '+e.message));
await vp.goto(U);await vp.waitForTimeout(3000);
const main=await vp.evaluate(()=>document.getElementById('crs-x').innerText);ok('main page shows bundle and webinars',main.includes('باقة الاختبار')&&main.includes('ندوة إدارة المخاطر')&&!main.includes('ندوة مخفية'),main.replace(/\n/g,' / ').slice(0,200));
ok('menu has a fixed webinars link',await vp.evaluate(()=>!!document.querySelector('#mainnav a[href="#webinars"]')&&!document.querySelector('.x-more')));
await vp.evaluate(()=>location.hash='#page/about-trial');await vp.waitForTimeout(800);ok('custom page opens',(await vp.evaluate(()=>document.getElementById('x-page').innerText)).includes('فقرة ثانية'));
// lead on a soon course
const soon=await vp.evaluate(()=>{const a=document.querySelector('#crs-soon a');return a?a.getAttribute('href'):''});
if(soon){await vp.evaluate(h=>location.hash=h,soon);await vp.waitForTimeout(900);await vp.fill('#ld-n','مهتم تجريبي');await vp.fill('#ld-p','95556666');await vp.fill('#ld-e','lead@example.com');await vp.click('#x-lead button[type=submit]');await vp.waitForTimeout(1500);
 ok('lead form thanks visitor',(await vp.evaluate(()=>document.getElementById('course-page').innerText)).includes('تم تسجيل اهتمامك'));
 ok('lead saved',(await q("select 1 from items where kind='lead' and data->>'email'='lead@example.com'")).length===1)}else ok('soon course exists for lead test',false);
// student signup
const sctx=await b.newContext({viewport:{width:1280,height:900}});await sctx.route('https://zoom.us/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<h1>zoom</h1>'}));const sp=await sctx.newPage();sp.on('pageerror',e=>errs.push('S '+e.message));
const sv=(f,a)=>sp.evaluate(f,a);const go=async h=>{await sv(h=>location.hash=h,h);await sp.waitForTimeout(900)};
await sp.goto(U+'#signup');await sp.waitForTimeout(2000);await sp.fill('#su-n','سالم الحارثي');await sp.fill('#su-e','salim@example.com');await sp.fill('#su-ph','91234567');await sp.fill('#su-p','pass12345');await sp.check('#lg-up input[name=t]');await sp.click('#lg-up button[type=submit]');await sp.waitForTimeout(3000);
const sid=(await q("select id from students where email='salim@example.com'"))[0].id;
// presence
await sp.waitForTimeout(500);await av(async()=>{});await adm.waitForTimeout(11000);ok('dashboard counts 1 student online',await av(()=>ETQ_LIVENOW()===1),String(await av(()=>ETQ_LIVENOW())));
// cart: open checkout and leave
await go('#checkout/'+cC.site);await sp.waitForTimeout(800);ok('abandoned checkout recorded',(await q(`select data->>'st' st from items where kind='cart' and sid='${sid}'`)).some(r=>r.st==='open'));
// buy bundle
await go('#bundle/bd9');await sp.click('[data-bbuy]');await sp.waitForTimeout(3000);
ok('bundle bought: 2 enrollments + 1 order',(await q(`select count(*) n from enrollments where sid='${sid}'`))[0].n==2&&(await q(`select count(*) n from orders where sid='${sid}'`))[0].n==1);
ok('bundle page now says owned',(await sv(()=>document.getElementById('x-page').innerText)).includes('مشترك في كل دورات'));
// buy course C -> cart recovered
await go('#checkout/'+cC.site);await sp.click('#ck-pay');await sp.waitForTimeout(3000);ok('buying closes the abandoned cart',(await q(`select data->>'st' st from items where kind='cart' and sid='${sid}'`))[0].st==='rec');
// webinar register (paid) and join rules
await go('#webinar/wb1');await sp.click('[data-wbuy]');await sp.waitForTimeout(3000);ok('webinar registration + paid order',(await q(`select 1 from items where kind='wreg' and sid='${sid}'`)).length===1&&(await q(`select 1 from orders where sid='${sid}' and data->>'web'='wb1'`)).length===1);
const tooEarly=await sv(async()=>{const r=await fetch(ETQ_SB.url+'/rest/v1/rpc/web_link',{method:'POST',headers:{apikey:ETQ_SB.key,authorization:'Bearer '+JSON.parse(localStorage.getItem('etq-sb')).access_token,'content-type':'application/json','x-etq-dev':localStorage.getItem('etq-dev')},body:JSON.stringify({p_wid:'wb1'})});return (await r.json()).message});
ok('join link blocked before time',tooEarly==='too_early',tooEarly);
await go('#webinar/wb2');await sp.click('[data-wbuy]');await sp.waitForTimeout(2500);const [pop]=await Promise.all([sctx.waitForEvent('page',{timeout:5000}).catch(()=>null),sp.click('[data-wjoin]')]);
ok('live webinar join opens the link',pop&&pop.url().includes('zoom.us/j/222'),pop?pop.url():'no popup');if(pop)await pop.close();
// notifications: report
await asave(sid=>{repSendTo(sid);save()},sid);await go('#account/inbox');await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2000);await go('#account/home');await go('#account/inbox');
ok('report reaches student notifications',(await sv(()=>document.getElementById('account-page').innerText)).includes('تقريرك'));
await sp.waitForTimeout(800);ok('notifications marked read',(await q(`select count(*) n from items where kind='inbox' and sid='${sid}' and coalesce((data->>'read')::boolean,false)=false`))[0].n==0);
// support ticket both ways
await go('#account/help');await sp.fill('#tk-s','ما يشتغل الفيديو');await sp.fill('#tk-m','الفيديو ما يفتح عندي في الدرس الثاني');await sp.click('#x-tk button[type=submit]');await sp.waitForTimeout(1800);
await apull();const tk=await av(()=>DB.tickets[0]);ok('ticket reaches dashboard',tk&&tk.sid&&tk.subj[0].includes('الفيديو'),JSON.stringify(tk).slice(0,120));
await av(()=>location.hash='#/support');await adm.waitForTimeout(900);
ok('support page opens with student questions',await av(()=>{const v=document.getElementById('view').innerText;return !/تعذّر عرض/.test(v)&&v.includes('ما يشتغل الفيديو')}));
for(const tb of ['support:pend','support:closed','support:all','support:open']){const okv=await av(tb=>{const b=document.querySelector(`[data-tab="${tb}"]`);if(b)b.click();return true},tb);await adm.waitForTimeout(300);if(await av(()=>/تعذّر عرض/.test(document.getElementById('view').innerText)))ok('support tab '+tb,false)}
await av(id=>document.querySelector(`[data-a="tkOpen:${id}"]`).click(),tk.id);await adm.waitForTimeout(500);
await adm.fill('#tkF textarea[name=r]','جرّب متصفح ثاني');await adm.click('#tkF button.btn');await adm.waitForTimeout(2500);
ok('dashboard reply saved to server',JSON.stringify((await q(`select data from items where id='${tk.id}'`))[0].data.msgs).includes('جرّب متصفح ثاني'));
// bell notification opens the support page
await av(()=>document.querySelector('[data-a="bell"]').click());await adm.waitForTimeout(400);const nb=await av(()=>[...document.querySelectorAll('#nd [data-a^="noteGo"]')].find(x=>/سؤال جديد/.test(x.innerText))?.dataset.a);
if(nb){await av(a=>document.querySelector(`#nd [data-a="${a}"]`).click(),nb);await adm.waitForTimeout(800);ok('bell notification opens support page',await av(()=>!/تعذّر عرض/.test(document.getElementById('view').innerText)&&/support/.test(location.hash)),await av(()=>location.hash))}else ok('question notification in bell',false);
await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2500);await go('#account/help');const ht=await sv(()=>document.getElementById('account-page').innerText);ok('student sees the reply',ht.includes('جرّب متصفح ثاني')||(await sv(()=>{document.querySelector('.x-tkh')?.click();return new Promise(r=>setTimeout(()=>r(document.getElementById('account-page').innerText),400))})).includes('جرّب متصفح ثاني'));
// lesson question
await go('#learn/'+cA.site+'/0');await sp.fill('#lq-m','وش الفرق بين الخطر والمشكلة؟');await sp.click('#x-lqf button[type=submit]');await sp.waitForTimeout(1500);
await apull();const cm=await av(()=>DB.comments[0]);ok('lesson question reaches dashboard',cm&&cm.st==='pend'&&cm.item);
await asave(id=>{const c=DB.comments.find(x=>x.id===id);c.reply=['الخطر محتمل والمشكلة واقعة','A risk may happen; an issue has happened'];c.st='ok';notifyStu(c.sid,['ردّت إتقان على تعليقك','Ettqan replied to your comment']);save()},cm.id);
await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2500);await go('#learn/'+cA.site+'/1');await go('#learn/'+cA.site+'/0');ok('student sees the lesson answer',(await sv(()=>document.getElementById('learn-page').innerText)).includes('الخطر محتمل'));
// survey at half way
const its=(await q(`select data from content where id='c:${cA.id}'`))[0].data.chapters.filter(h=>!h.hidden).flatMap(h=>h.items.filter(i=>!i.hidden));const half=Math.ceil(its.length/2);
await q(`update enrollments set data=jsonb_set(data,'{done}','${JSON.stringify(Object.fromEntries(its.slice(0,half).map(i=>[i.id,Date.now()])))}'::jsonb) where id='${sid}|${cA.id}'`);
await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2500);await go('#account/home');await go('#learn/'+cA.site+'/'+half);await sp.waitForTimeout(1500);
ok('mid-course survey appears',await sv(()=>!!document.getElementById('x-sv')));
if(await sv(()=>!!document.getElementById('x-sv'))){await sp.click('#x-sv .x-nps label:nth-child(10)');await sp.click('#x-sv label[for="q2_5"]');await sp.fill('#x-sv textarea','ممتاز');await sp.click('#x-sv button[type=submit]');await sp.waitForTimeout(1500);
 ok('survey answer saved',(await q(`select data->'a' a from items where kind='sresp' and sid='${sid}'`)).length===1);await sp.click('#x-sv [data-sv="x"]')}
// review
await go('#course/'+cA.site);await sv(()=>document.getElementById('cs-rv')?.scrollIntoView());await sp.fill('#rv-t','دورة ممتازة ومرتبة');await sp.click('#x-rv button[type=submit]');await sp.waitForTimeout(1500);
await apull();ok('review pending in dashboard',await av(()=>DB.reviews.some(r=>r.st==='pend')));await asave(()=>{DB.reviews.forEach(r=>r.st='ok');save()});
const v2=await b.newPage();await v2.goto(U+'#course/'+cA.site);await v2.waitForTimeout(2500);ok('approved review visible to visitors',(await v2.evaluate(()=>document.getElementById('course-page').innerText)).includes('دورة ممتازة ومرتبة'));await v2.close();
// study plan -> dashboard and back
await go('#account/plan');await sp.click('#pl-form button[type=submit]');await sp.waitForTimeout(2500);await apull();
ok('study plan visible in dashboard',await av(()=>Object.values(DB.plans).some(p=>p.site&&p.items.length>0)),String(await av(()=>Object.keys(DB.plans).length)));
await asave(()=>{const p=Object.values(DB.plans)[0];p.mins=90;save()});await adm.waitForTimeout(2500);ok('dashboard plan edit reaches student',(await q(`select data->'plan' p from students where email='salim@example.com'`))[0].p&&JSON.stringify((await q(`select data->'plan' p from students where email='salim@example.com'`))[0].p).includes('"mins":90'));
// certificate with our template
await q(`update enrollments e set data=jsonb_set(e.data,'{done}',(select coalesce(jsonb_object_agg(it->>'id',1),'{}') from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:'||e.cid))||jsonb_build_object('quiz',(select coalesce(jsonb_object_agg(it->>'id',jsonb_build_object('passed',true,'best',100)),'{}') from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:'||e.cid and it->>'type'='quiz')) where cid='${cC.id}'`);await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2500);await go('#cert/'+cC.site);await sp.waitForTimeout(2500);
const ct=await sv(()=>{const c=document.querySelector('#cert-page .ctt');return c?c.innerText:''});ok('certificate uses uploaded template with name',ct.includes('سالم الحارثي'),ct.slice(0,100));
// backups
await av(()=>location.hash='#/backups');await adm.waitForTimeout(1500);await av(()=>ACT.bk2Now());await adm.waitForTimeout(2500);ok('manual backup stored',(await q('select count(*) n from backups'))[0].n>=1);
ok('backups listed in dashboard',(await av(()=>document.querySelector('main').innerText)).includes('يدوية'));
const ra=(await q('select public.rep_auto(true) n'))[0].n;ok('automatic report job runs',ra>=1,String(ra));
// dashboard numbers
await apull();ok('dashboard: webinar regs, leads, carts, bundle order',await av(()=>DB.wregs.length===2&&DB.leads.length===1&&DB.carts.length===1&&DB.orders.some(o=>o.bundle)),await av(()=>JSON.stringify([DB.wregs.length,DB.leads.length,DB.carts.length])));
await sp.screenshot({path:'/tmp/s6-cert.png'});
ok('no page errors',!errs.length,errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();await db.end();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
