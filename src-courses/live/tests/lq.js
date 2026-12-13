const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(name,cond,info='')=>{console.log((cond?'PASS ':'FAIL ')+name+(info?' | '+info:''));if(!cond)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});
const q=async(s,a)=>(await db.query(s,a)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900}});const errs=[];
const site=await ctx.newPage();site.on('pageerror',e=>errs.push('S '+e.message));site.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
site.on('console',m=>{if(m.type()==='error')errs.push('SC '+m.text())});
const sv=f=>site.evaluate(f);const go=h=>sv(`location.hash='${h}'`).then(()=>site.waitForTimeout(500));
const sref=async()=>{await sv(()=>window.ETQ_REFRESH());await site.waitForTimeout(700)};
await site.goto(U);await site.waitForTimeout(2000);
ok('site works before dashboard has run (static courses)',await sv(()=>document.querySelectorAll('#crs-grid .crs-card').length)===7);
// admin
const adm=await ctx.newPage();adm.on('pageerror',e=>errs.push('A '+e.message));adm.on('dialog',d=>{errs.push('ADIALOG '+d.message());d.dismiss()});adm.on('console',m=>{if(m.type()==='error')errs.push('AC '+m.text())});
const av=f=>adm.evaluate(f);const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(600)};
const asave=async f=>{await av(f);await adm.waitForTimeout(1600)};
await adm.goto(U+'admin/');await adm.waitForTimeout(1500);ok('admin shows sign-in',await av(()=>!document.getElementById('ag-f').hidden));
await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','wrong-pass');await adm.click('#ag-b');await adm.waitForTimeout(800);
ok('admin wrong password rejected',(await av(()=>document.getElementById('ag-er').textContent)).includes('غير صحيحة'));
await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(3500);
ok('admin signs in and loads',await av(()=>!document.getElementById('adm-gate')));
let rows=await q("select id from content order by id");ok('first run pushed courses + settings',rows.length===22,rows.map(r=>r.id).join(','));
ok('sample students removed in dashboard',await av(()=>DB.students.length)===0);
ok('dashboard home renders with empty data',await av(()=>document.body.innerText.length>200));
const pmp=(await q("select data from content where data->>'site'='pmp'"))[0];ok('PMP in DB with 58 lessons, 76.923 OMR',pmp&&pmp.data.chapters.flatMap(h=>h.items).length===58&&Math.abs(pmp.data.price-76.923)<.001);
// site picks it up
await sref();ok('site still shows 7 courses from server',await sv(()=>document.querySelectorAll('#crs-grid .crs-card').length)===7);
// signup
await go('#signup');await site.fill('#su-n','سارة محمد البلوشية');await site.fill('#su-e','Sara.Test@example.com');await site.fill('#su-ph','92345678');await site.fill('#su-p','pass12345');await site.check('#lg-up input[name=t]');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(1500);
ok('signup works and opens account',await sv(()=>location.hash==='#account'),await sv(()=>location.hash+' '+(document.querySelector('#lg-up .fld.bad .err')||{}).textContent));
rows=await q("select id,email,data from students");ok('student row created in DB',rows.length===1&&rows[0].data.phone==='+968 92345678',JSON.stringify(rows[0]&&rows[0].data));
await apull();ok('dashboard sees new student',await av(()=>DB.students.some(s=>s.email.toLowerCase()==='sara.test@example.com')));
ok('dashboard got signup notification',await av(()=>DB.notes.some(n=>n.t==='signup')));
// buy
await go('#checkout/pmp');await site.click('#ck-pay');await site.waitForTimeout(2200);
const okNo=await sv(()=>(document.querySelector('.ck-ok p')||{textContent:''}).textContent.match(/ETQ-\d+/)?.[0]);
ok('purchase shows server invoice number',okNo==='ETQ-10001',okNo);
rows=await q("select data from orders");ok('order in DB with server price',rows.length===1&&Math.abs(rows[0].data.amt-76.923)<.001);
await apull();ok('dashboard sees order and enrollment',await av(()=>DB.orders.some(o=>o.no===10001)&&DB.enr.length===1));
await go('#account/invoices');ok('invoice listed on site',await sv(()=>document.getElementById('account-page').textContent.includes('ETQ-10001')));
// learn
await go('#learn/pmp/0');await site.click('#ln-done');await site.waitForTimeout(400);await site.click('#ln-done');await site.waitForTimeout(1500);
rows=await q("select data from enrollments");ok('lesson progress saved in DB',rows[0]&&Object.keys(rows[0].data.done).length===2,JSON.stringify(rows[0]&&rows[0].data.done));
await apull();ok('dashboard sees progress',await av(()=>Object.keys(DB.enr[0].done).length===2));
ok('lesson events reached dashboard',await av(()=>DB.ev.filter(e=>e.t==='lesson').length===2));
// reload keeps progress
await site.reload();await site.waitForTimeout(2000);await go('#account/courses');ok('progress survives reload',await sv(()=>JSON.parse(localStorage.getItem('ettqan-student')).own.pmp.done.length===2));
// cert
await q("update enrollments e set data=jsonb_set(e.data,'{done}',(select coalesce(jsonb_object_agg(it->>'id',1),'{}') from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:'||e.cid))||jsonb_build_object('quiz',(select coalesce(jsonb_object_agg(it->>'id',jsonb_build_object('passed',true,'best',100)),'{}') from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:'||e.cid and it->>'type'='quiz')) where cid=(select data->>'id' from content where id like 'c:%' and data->>'site'='pmp')");await sv(()=>ETQ_REFRESH());await site.waitForTimeout(2500);await go('#cert/pmp');await site.waitForTimeout(3000);
rows=await q("select id from certs");ok('certificate issued by server',rows.length===1&&rows[0].id==='ETQ-26-0401',JSON.stringify(rows));
ok('certificate page shows server number',await sv(()=>document.getElementById('cert-page').textContent.includes('ETQ-26-0401')));
// verify from another browser (anon)
const ctx2=await b.newContext();const v=await ctx2.newPage();v.on('pageerror',e=>errs.push('V '+e.message));await v.goto(U+'#verify/ETQ-26-0401');await v.waitForTimeout(2500);
ok('verify works for anyone',await v.evaluate(()=>document.querySelector('.vf-res.ok')&&document.querySelector('.vf-res').innerText.includes('سارة')),await v.evaluate(()=>(document.querySelector('.vf-res')||{}).innerText));
await v.goto(U+'#verify/ETQ-26-9999');await v.waitForTimeout(1500);ok('unknown number rejected',await v.evaluate(()=>!!document.querySelector('.vf-res.no')));
// admin edits
await asave(()=>{const c=DB.courses.find(c=>c.site==='pmp');c.price=50;c.title[0]='إدارة المشاريع الاحترافية - محدّثة';const k=DB.courses.find(c=>c.site==='capm');k.status='draft';save()});
rows=await q("select data->>'price' p from content where data->>'site'='pmp'");ok('admin price saved to DB',rows[0].p==='50');
await v.goto(U);await v.waitForTimeout(2500);
const card=await v.evaluate(()=>{const a=document.querySelector('#crs-grid a[href="#course/pmp"]').closest('li');return [a.querySelector('.crs-pr b').textContent,a.querySelector('h3').textContent,!!document.querySelector('#crs-grid a[href="#course/capm"]')]});
ok('visitor sees new price ($130)',card[0].trim()==='130 $',card[0]);ok('visitor sees new title',card[1].includes('محدّثة'));ok('draft course hidden',card[2]===false);
await asave(()=>{const c=DB.courses.find(c=>c.site==='pmp');c.chapters[1].items.push({id:'newl1',type:'lesson',title:['درس جديد','New lesson from admin'],dur:20,hidden:false});save()});
await sref();await go('#course/pmp');ok('new lesson reaches site',await sv(()=>document.getElementById('course-page').textContent.includes('New lesson from admin')));
await asave(()=>{DB.courses.push({id:'cnew',badge:'',img:null,code:'TEST-101',title:['دورة تجريبية من اللوحة','Dashboard test course'],price:20,ins:'i1',status:'pub',stats:{stu:0,comp:0,rat:0},photo:'t1',level:['مبتدئ','Beginner'],lang:['العربية','Arabic'],cert:true,tpl:'tp1',desc:['وصف','Desc'],learn:[],chapters:[{id:'chn',title:['الفصل الأول','Chapter 1'],items:[{id:'it1',type:'lesson',title:['الدرس الأول','First lesson'],dur:30,hidden:false},{id:'it2',type:'lesson',title:['الدرس الثاني','Second lesson'],dur:45,hidden:false}]}]});save()});
await sref();await go('#top');ok('new dashboard course on site',await sv(()=>!!document.querySelector('#crs-grid a[href="#course/pcnew"]')));
await go('#checkout/pcnew');await site.click('#ck-pay');await site.waitForTimeout(2200);await go('#learn/pcnew');await site.click('#ln-done');await site.waitForTimeout(500);await site.click('#ln-done');await site.waitForTimeout(2500);
rows=await q("select id from certs where cid='cnew'");ok('finishing new course issues certificate',rows.length===1,JSON.stringify(rows));
// revoke
await apull();const cno=rows[0]&&rows[0].id;await asave(()=>{DB.certs.find(c=>c.cid==='cnew').st='revoked';save()});
await v.goto(U+'#verify/'+cno);await v.waitForTimeout(2000);ok('revoked certificate shows revoked',await v.evaluate(()=>!!document.querySelector('.vf-res.no')&&document.querySelector('.vf-res').innerText.includes('أُلغيت')));
// refund
await asave(()=>{const s=DB.students[0];const o=DB.orders.find(o=>o.sid===s.id&&o.cid===DB.courses.find(c=>c.site==='pmp').id);o.st='refund';DB.enr=DB.enr.filter(e=>!(e.sid===o.sid&&e.cid===o.cid));save()});
rows=await q("select id from enrollments");ok('refund deletes enrollment in DB',rows.length===1,JSON.stringify(rows));
await sref();await go('#account/courses');ok('refund removes course from student',await sv(()=>!JSON.parse(localStorage.getItem('ettqan-student')).own.pmp));
await go('#account/invoices');ok('refunded invoice marked',await sv(()=>!!document.querySelector('.ac-inv .rf')));
// profile
await go('#account/profile');ok('email is read-only',await sv(()=>document.getElementById('ap-e').readOnly));
await site.fill('#ap-n','سارة البلوشية الجديدة');await site.click('#ac-prof button[type=submit]');await site.waitForTimeout(1500);
rows=await q("select data->'name'->>0 n from students");ok('name change saved to DB',rows[0].n==='سارة البلوشية الجديدة',rows[0].n);
await site.setInputFiles('#ap-pic','/tmp/face.jpg');await site.waitForTimeout(1500);rows=await q("select length(data->>'pic') l from students");ok('photo saved to DB',rows[0].l>1000);
// plan
await go('#account/plan');const hasPlanForm=await sv(()=>!!document.getElementById('pl-form'));if(hasPlanForm){await sv(()=>{const f=document.getElementById('pl-form');const d=new Date(Date.now()+40*864e5);f.exam.value=d.toISOString().slice(0,10);if(!f.start.value)f.start.value=new Date().toISOString().slice(0,10);f.querySelectorAll('input[name=d]').forEach((x,i)=>x.checked=i<3);f.mins.value=60});await site.click('#pl-form button[type=submit]');await site.waitForTimeout(1500)}
rows=await q("select data->'plan' p from students");ok('study plan saved to DB',hasPlanForm?rows[0].p&&Object.keys(rows[0].p).length>0:true,hasPlanForm+' db='+JSON.stringify(rows[0].p).slice(0,80)+' local='+await sv(()=>JSON.stringify(JSON.parse(localStorage.getItem('ettqan-student')).plan))+' err='+await sv(()=>[...document.querySelectorAll('#pl-form .err')].map(x=>x.textContent).join('|')));
// admin edits student name
await apull();await asave(()=>{DB.students[0].name=['سارة (معدل من اللوحة)','Sara edited'];save()});await sref();
ok('admin edit of name reaches site',await sv(()=>JSON.parse(localStorage.getItem('ettqan-student')).u.n.includes('معدل')));
// logout + phone login
await go('#account/profile');await site.click('#ac-out');await site.waitForTimeout(800);ok('logout clears session',await sv(()=>!localStorage.getItem('etq-sb')));
await go('#login');await site.fill('#li-e','92345678');await site.fill('#li-p','pass12345');await site.click('#lg-in button[type=submit]');await site.waitForTimeout(2000);
ok('login with phone number works',await sv(()=>location.hash==='#account'&&!!JSON.parse(localStorage.getItem('ettqan-student')).own.pcnew),await sv(()=>location.hash));
rows=await q("select count(*) c from events where data->>'t'='login'");ok('login event logged',+rows[0].c>=1);
// wrong pw, unknown phone, admin on site
await go('#account/profile');await site.click('#ac-out');await site.waitForTimeout(500);await go('#login');
const lerr=async(e,p)=>{await site.fill('#li-e',e);await site.fill('#li-p',p);await site.click('#lg-in button[type=submit]');await site.waitForTimeout(1500);return sv(()=>(document.querySelector('#lg-in .fld.bad .err')||{}).textContent||'')};
ok('wrong password rejected',(await lerr('sara.test@example.com','nope1234')).includes('غير صحيحة'));
ok('unknown phone rejected',(await lerr('97777777','nope1234')).includes('ما لقينا'));
ok('admin account blocked on student site',(await lerr('boss@ettqan.test','Admin12345')).includes('لوحة التحكم'));
ok('admin attempt leaves no student session',await sv(()=>!localStorage.getItem('etq-sb')));
// duplicates
await go('#signup');await site.fill('#su-n','اختبار مكرر');await site.fill('#su-e','SARA.TEST@example.com');await site.fill('#su-ph','93456789');await site.fill('#su-p','pass12345');await site.check('#lg-up input[name=t]');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(1200);
ok('duplicate email blocked',(await sv(()=>(document.querySelector('#lg-up .fld.bad .err')||{}).textContent||'')).includes('مسجّل'));
await site.fill('#su-e','new.one@example.com');await site.fill('#su-ph','92345678');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(1200);
ok('duplicate phone blocked',(await sv(()=>(document.querySelector('#lg-up .fld.bad .err')||{}).textContent||'')).includes('الهاتف'));
// xss name
await site.fill('#su-n','<img src=x onerror=alert(1)> هكر');await site.fill('#su-ph','93456789');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(1500);ok('signup with odd name works',await sv(()=>location.hash==='#account'),await sv(()=>location.hash+' '+[...document.querySelectorAll('#lg-up .fld.bad .err')].map(x=>x.textContent).join('|')));
await apull();await av(()=>{location.hash='#/students'});await adm.waitForTimeout(1200);ok('script in name does not run',!errs.some(e=>e.includes('DIALOG')));
// forgot password
await go('#account/profile');await site.click('#ac-out');await site.waitForTimeout(500);await go('#login');await site.click('#lg-forgot');await site.fill('#fp-e','sara.test@example.com');await site.click('#fp1 button[type=submit]');await site.waitForTimeout(1200);
ok('reset email step shown',await sv(()=>document.getElementById('lg-fp').textContent.includes('افتح بريدك')));
const link=(await (await fetch('http://localhost:54321/mock/recovery')).json()).link;ok('reset link points back to site',!!link&&link.startsWith(U),link&&link.slice(0,60));
await site.goto(link);await site.waitForTimeout(2000);ok('reset link opens new password form',await sv(()=>!!document.getElementById('fpn')&&!document.getElementById('lg-fp').hidden));
await site.fill('#fp-p','newpass999');await site.fill('#fp-p2','newpass9');await site.click('#fpn button[type=submit]');await site.waitForTimeout(400);ok('mismatched passwords caught',(await sv(()=>document.querySelector('#fpn .fld.bad .err').textContent)).includes('غير متطابقتين'));
await site.fill('#fp-p2','newpass999');await site.click('#fpn button[type=submit]');await site.waitForTimeout(2000);ok('new password signs in',await sv(()=>location.hash==='#account'),await sv(()=>location.hash));
await go('#account/profile');await site.click('#ac-out');await site.waitForTimeout(500);await go('#login');
ok('old password no longer works',(await lerr('sara.test@example.com','pass12345')).includes('غير صحيحة'));
await site.fill('#li-p','newpass999');await site.click('#lg-in button[type=submit]');await site.waitForTimeout(2000);ok('new password works',await sv(()=>location.hash==='#account'));
// suspend while signed in
await apull();await asave(()=>{DB.students.find(s=>s.email.toLowerCase()==='sara.test@example.com').active=false;save()});
rows=await q("select active from students where lower(email)='sara.test@example.com'");ok('suspend saved',rows[0].active===false);
await sref();await site.waitForTimeout(500);ok('suspended student signed out',await sv(()=>!JSON.parse(localStorage.getItem('ettqan-student')).u&&location.hash.startsWith('#login')),await sv(()=>location.hash));
ok('suspend message shown',await sv(()=>(document.querySelector('#lg-in .lg-msg')||{}).textContent||'').then(x=>x.includes('موقوف')));
ok('suspended cannot sign in',(await lerr('sara.test@example.com','newpass999')).includes('موقوف'));
await asave(()=>{DB.students.find(s=>s.email.toLowerCase()==='sara.test@example.com').active=true;save()});
// admin manual enroll + student added by admin then signs up
await asave(()=>{DB.students.push({id:'s900',name:['طالب من اللوحة','Admin added'],email:'added@example.com',phone:'+968 94444444',country:'OM',city:'مسقط',joined:Date.now(),active:true});save();enrol('s900',DB.courses.find(c=>c.site==='rmp').id,{free:true,by:'admin'})});
await adm.waitForTimeout(1500);rows=await q("select id from enrollments where sid='s900'");ok('admin manual enrol saved',rows.length===1);
await go('#signup');await site.fill('#su-n','طالب من اللوحة');await site.fill('#su-e','added@example.com');await site.fill('#su-ph','94444444');await site.fill('#su-p','pass12345');await site.check('#lg-up input[name=t]');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(2000);
ok('admin-added student can sign up and sees the course',await sv(()=>!!JSON.parse(localStorage.getItem('ettqan-student')).own.rmp),await sv(()=>location.hash+' '+((document.querySelector('#lg-up .fld.bad .err')||{}).textContent||'')));
// admin deletes student
await apull();await asave(()=>{DB.students=DB.students.filter(s=>s.id!=='s900');DB.enr=DB.enr.filter(e=>e.sid!=='s900');save()});
await sref();ok('deleted student is signed out',await sv(()=>!JSON.parse(localStorage.getItem('ettqan-student')).u));
// admin session persists on reload; student cannot open admin
await adm.reload();await adm.waitForTimeout(3000);ok('admin stays signed in after reload',await av(()=>!document.getElementById('adm-gate')&&DB.students.length>=2));
const a2=await (await b.newContext()).newPage();await a2.goto(U+'admin/');await a2.waitForTimeout(1200);await a2.fill('#ag-e','sara.test@example.com');await a2.fill('#ag-p','newpass999');await a2.click('#ag-b');await a2.waitForTimeout(1500);
ok('student cannot open dashboard',(await a2.evaluate(()=>document.getElementById('ag-er').textContent)).includes('صلاحية'));
// second admin device sees same settings
await asave(()=>{DB.coupons.push({code:'LIVE10',type:'pct',val:10,scope:'all',cid:'',sid:'',limit:5,used:0,start:'2026-12-01',end:'2026-12-31',on:true});save()});
await a2.fill('#ag-e','boss@ettqan.test');await a2.fill('#ag-p','Admin12345');await a2.click('#ag-b');await a2.waitForTimeout(3000);
ok('second device gets dashboard settings',await a2.evaluate(()=>DB.coupons.some(c=>c.code==='LIVE10')&&DB.students.length>=2));
// admin sign out clears cached data
await av(()=>document.querySelector('[data-a="signOut"]')&&document.querySelector('[data-a="signOut"]').click());await adm.waitForTimeout(2000);
ok('admin sign out clears cached data',await av(()=>!localStorage.getItem('etq-sba')&&!!document.getElementById('ag-f')));
console.log('ERRORS',errs);console.log('FAILS',fails);await b.close();await db.end()})();
