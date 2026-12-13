// services end-to-end: lesson video from dashboard, preview, quiz graded on server with custom pass mark, certificate gate, access expiry
const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const adm=await (await b.newContext({viewport:{width:1440,height:950}})).newPage();adm.on('pageerror',e=>errs.push('A '+e.message));
const av=(f,a)=>adm.evaluate(f,a);
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(4500);
const cid=await av(()=>DB.courses.find(c=>c.site==='pmp').id);
// add via the real lesson form for one lesson
await av(()=>{location.hash='#/courses'});await adm.waitForTimeout(800);
await av(c=>{const C=DB.courses.find(x=>x.id===c);C.access=12;C.chapters.push({id:'chv',title:['فصل الفيديو','Video chapter'],items:[{id:'lv1',type:'lesson',title:['فيديو واحد','VID ONE'],dur:5,vimeo:'https://vimeo.com/76979871',hidden:false},{id:'lv2',type:'lesson',title:['فيديو معاينة','VID PREV'],dur:5,vimeo:'https://www.youtube.com/watch?v=dQw4w9WgXcQ',preview:true,hidden:false},{id:'lq1',type:'quiz',quiz:'qv1',title:['',''],hidden:false}]});
 DB.quizzes.push({id:'qv1',cid:c,title:['اختبار الخادم','Server quiz'],pass:80,time:10,final:false,attempts:5,qs:[0,1,2,3,4].map(i=>({id:'qv1_'+i,t:['سؤال '+i,'Question '+i],o:[['أ','A'],['ب','B'],['ج','C']],a:i%3}))});save()},cid);
await adm.waitForTimeout(2500);
let r=await q(`select data::text d from content where id='c:${cid}'`);ok('public course row has no video ids',r[0]&&!/76979871|dQw4w9WgXcQ/.test(r[0].d));
r=await q(`select data from content where id='cm:${cid}'`);ok('private media row saved',r[0]&&r[0].data.lv1&&r[0].data.lv2,JSON.stringify(r[0]&&r[0].data).slice(0,120));
r=await q(`select data::text d from content where id='m:qz'`);ok('public quiz row has no answers',r[0]&&r[0].d.includes('Question 0')&&!/"a":/.test(r[0].d));
// admin reload keeps vimeo in the form data
await adm.reload();await adm.waitForTimeout(4500);ok('dashboard still shows the video link after reload',await av(c=>DB.courses.find(x=>x.id===c).chapters.find(h=>h.id==='chv').items[0].vimeo==='https://vimeo.com/76979871',cid));
// visitor
const vc=await b.newContext({viewport:{width:1280,height:900}});const vp=await vc.newPage();vp.on('pageerror',e=>errs.push('V '+e.message));await vp.goto(U);await vp.waitForTimeout(2500);
const vm=await vp.evaluate(async c=>{const r=await fetch(ETQ_SB.url+'/rest/v1/rpc/lesson_media',{method:'POST',headers:{apikey:ETQ_SB.key,'content-type':'application/json'},body:JSON.stringify({p_cid:c})});return await r.json()},cid);
ok('visitor gets only the free preview video',vm&&vm.lv2&&!vm.lv1,JSON.stringify(vm));
// student signs up and buys
const sc=await b.newContext({viewport:{width:1280,height:900}});const sp=await sc.newPage();sp.on('pageerror',e=>errs.push('S '+e.message));sp.on('dialog',d=>d.dismiss());
const sv=(f,a)=>sp.evaluate(f,a);const go=async h=>{await sp.evaluate(h=>location.hash=h,h);await sp.waitForTimeout(900)};
await sp.goto(U+'#signup');await sp.waitForTimeout(2500);await sp.fill('#su-n','ريم خالد');await sp.fill('#su-e','reem@example.com');await sp.fill('#su-ph','97777777');await sp.fill('#su-p','pass12345');await sp.check('#lg-up input[name=t]');await sp.click('#lg-up button[type=submit]');await sp.waitForTimeout(2500);
const sm=await sp.evaluate(async c=>{const r=await fetch(ETQ_SB.url+'/rest/v1/rpc/lesson_media',{method:'POST',headers:{apikey:ETQ_SB.key,authorization:'Bearer '+JSON.parse(localStorage.getItem('etq-sb')).access_token,'content-type':'application/json','x-etq-dev':localStorage.getItem('etq-dev')},body:JSON.stringify({p_cid:c})});return await r.json()},cid);
ok('signed-in student without the course gets only preview',sm&&sm.lv2&&!sm.lv1,JSON.stringify(sm));
await go('#checkout/pmp');await sp.click('#ck-pay');await sp.waitForTimeout(3500);
const sid=(await q(`select id from students where email='reem@example.com'`))[0].id;ok('enrolled after payment',(await q(`select 1 from enrollments where id='${sid}|${cid}'`)).length===1);
await go('#learn/pmp');const href=async txt=>sv(t=>{const a=[...document.querySelectorAll('a[href^="#learn/pmp/"]')].find(x=>x.textContent.includes(t));return a&&a.getAttribute('href')},txt);
const h1=await href('VID ONE'),h2=await href('VID PREV'),h3=await href('Server quiz');ok('new lessons + quiz listed',!!(h1&&h2&&h3),[h1,h2,h3].join(' '));
await go(h1);await sp.waitForTimeout(1500);let src=await sv(()=>document.querySelector('.ln-video iframe')?.src||'');ok('owned lesson plays the Vimeo video',src.includes('player.vimeo.com/video/76979871'),src);
await go(h2);await sp.waitForTimeout(1500);src=await sv(()=>document.querySelector('.ln-video iframe')?.src||'');ok('YouTube link also plays',src.includes('youtube')&&src.includes('dQw4w9WgXcQ'),src);
// quiz: 3/5 = 60% < 80 -> fail
const take=async right=>{await go(h3);await sp.waitForTimeout(600);await sv(()=>document.querySelector('#qz [data-q="go"]')?.click());await sp.waitForTimeout(400);
 for(let i=0;i<5;i++){const pick=i<right?i%3:(i%3+1)%3;await sp.check(`#qz input[name="qz${i}"][value="${pick}"]`,{force:true});await sp.waitForTimeout(80);if(i<4){await sv(()=>document.querySelector('#qz [data-q="next"]').click());await sp.waitForTimeout(150)}}
 await sv(()=>document.querySelector('#qz [data-q="end"]').click());await sp.waitForTimeout(2500);return sv(()=>document.getElementById('qz').innerText)};
let t=await take(3);ok('60% shows below pass mark (pass mark 80)',/ما وصلت|Below/.test(t)&&t.includes('60%'),t.slice(0,80));
r=await q(`select data->'quiz'->'lq1' z from enrollments where id='${sid}|${cid}'`);ok('server stored the failed attempt',r[0].z&&r[0].z.passed===false&&r[0].z.tries===1,JSON.stringify(r[0].z));
ok('review shows the right answers from the server',await sv(()=>document.querySelectorAll('#qz .qz-rev label.r').length===5));
// a quiz item whose quiz has no questions: shows a note, never sample questions, and does not block the certificate
await av(c=>{const C=DB.courses.find(x=>x.id===c);DB.quizzes.push({id:'qnone',cid:c,title:['اختبار فاضي','Empty quiz'],pass:70,time:10,final:false,attempts:3,qs:[]});C.chapters.find(h=>h.id==='chv').items.push({id:'lq2',type:'quiz',quiz:'qnone',title:['اختبار فاضي','Empty quiz'],hidden:false});save()},cid);await adm.waitForTimeout(2500);
await sv(()=>ETQ_REFRESH());await sp.waitForTimeout(2500);await go('#learn/pmp');const h4=await href('Empty quiz');await go(h4);await sp.waitForTimeout(800);
const et=await sv(()=>document.getElementById('qz')?.innerText||'');ok('quiz without questions shows a being-prepared note',/قيد الإعداد|being prepared/.test(et)&&!(await sv(()=>!!document.querySelector('#qz [data-q="go"]'))),et.slice(0,80));
// certificate blocked until quiz passed
await q(`update enrollments e set data=jsonb_set(e.data,'{done}',(select coalesce(jsonb_object_agg(it->>'id',1),'{}') from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:'||e.cid)) where id='${sid}|${cid}'`);
const ic=async()=>sv(async c=>{const r=await fetch(ETQ_SB.url+'/rest/v1/rpc/issue_cert',{method:'POST',headers:{apikey:ETQ_SB.key,authorization:'Bearer '+JSON.parse(localStorage.getItem('etq-sb')).access_token,'content-type':'application/json','x-etq-dev':localStorage.getItem('etq-dev')},body:JSON.stringify({p_cid:c})});return r.status+' '+(await r.text()).slice(0,120)},cid);
let ir=await ic();ok('certificate refused while quiz not passed',/quiz_not_passed/.test(ir),ir);
t=await take(4);ok('80% passes',/نجحت|You passed/.test(t)&&t.includes('80%')&&/4 (من|of) 5/.test(t)&&!t.includes('undefined'),t.slice(0,80));
r=await q(`select data->'quiz'->'lq1' z from enrollments where id='${sid}|${cid}'`);ok('server stored the pass',r[0].z&&r[0].z.passed===true&&r[0].z.best===80,JSON.stringify(r[0].z));
ir=await ic();ok('certificate issued after passing',/^200/.test(ir),ir);
// faking quiz in enrollment is refused
const fk=await sv(async c=>{const id=JSON.parse(localStorage.getItem('etq-sb'));const r=await fetch(ETQ_SB.url+'/rest/v1/enrollments?cid=eq.'+c,{method:'PATCH',headers:{apikey:ETQ_SB.key,authorization:'Bearer '+id.access_token,'content-type':'application/json','x-etq-dev':localStorage.getItem('etq-dev')},body:JSON.stringify({data:{quiz:{lq1:{passed:true,best:100}},done:{}}})});return r.status},cid);
r=await q(`select data->'quiz'->'lq1'->>'best' b from enrollments where id='${sid}|${cid}'`);ok('student cannot overwrite quiz results',r[0].b==='80',fk+' best='+r[0].b);
// access expiry
await q(`update enrollments set data=data||jsonb_build_object('at',(extract(epoch from now()-interval '13 months')*1000)::bigint) where id='${sid}|${cid}'`);
await sp.reload();await sp.waitForTimeout(3500);await go(h1);await sp.waitForTimeout(1500);t=await sv(()=>document.getElementById('learn-page')?.innerText||document.body.innerText);
ok('expired access shows renewal page, no video',/انتهت|ended|expired/i.test(t)&&!(await sv(()=>!!document.querySelector('.ln-video iframe'))),t.slice(0,100));
const em=await sp.evaluate(async c=>{const r=await fetch(ETQ_SB.url+'/rest/v1/rpc/lesson_media',{method:'POST',headers:{apikey:ETQ_SB.key,authorization:'Bearer '+JSON.parse(localStorage.getItem('etq-sb')).access_token,'content-type':'application/json','x-etq-dev':localStorage.getItem('etq-dev')},body:JSON.stringify({p_cid:c})});return await r.json()},cid);
ok('expired student gets only preview from server',em&&!em.lv1,JSON.stringify(em));
// admin extends access -> works again
await q(`update enrollments set data=data||'{"ext":3}' where id='${sid}|${cid}'`);await sp.reload();await sp.waitForTimeout(3500);await go(h1);await sp.waitForTimeout(1500);
ok('after extension the video plays again',(await sv(()=>document.querySelector('.ln-video iframe')?.src||'')).includes('76979871'));
// missing start date never locks out
await q(`update enrollments set data=data-'at'-'ext' where id='${sid}|${cid}'`);r=await q(`select acc_ok('${sid}','${cid}') a`);ok('enrollment without start date keeps access',r[0].a===true);
await q(`update enrollments set data=data||'{"at":"2025-01-01"}' where id='${sid}|${cid}'`);r=await q(`select acc_ok('${sid}','${cid}') a`);ok('odd start date does not crash',r[0].a===true);
// offline: quiz + checkout must show a clear message, never hang or crash
await sc.setOffline(true);let tq=await take(4);const qw=await sv(()=>document.querySelector('#qz .qz-warn')?.textContent||'');ok('offline quiz shows a retry message',/الإنترنت|connection/.test(qw),qw);
await go('#checkout/capm');await sp.click('#ck-pay').catch(()=>{});await sp.waitForTimeout(3000);const ck=await sv(()=>{const g=document.querySelector('#checkout-page')||document.querySelector('.gpage.on');return [...g.querySelectorAll('[role=alert],[role=status],.err,.ck-err,.msg,.x-toast,.toast')].map(x=>x.textContent).join(' | ')+' || '+document.querySelector('#ck-pay')?.textContent});ok('offline payment does not create an order',(await q(`select count(*) c from orders where data->>'sid'='${sid}'`))[0].c==='1');
ok('offline payment shows a message',/الإنترنت|connection|تعذّر|تعذر|حاول/.test(ck.split('||')[0]),ck.slice(0,200));
await sc.setOffline(false);
console.log('ERRORS',errs);console.log('FAILS',fails);await b.close();await db.end()})();
