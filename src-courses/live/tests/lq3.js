const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const adm=await (await b.newContext({viewport:{width:1440,height:950}})).newPage();adm.on('pageerror',e=>errs.push('A '+e.message));
const av=f=>adm.evaluate(f);const asave=async f=>{await av(f);await adm.waitForTimeout(1800)};const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(700)};
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(4000);
// migration of old sample data
await asave(()=>{const S=seed();DB.coupons.push(S.coupons[0]);DB.cohorts.push(S.cohorts[0]);delete DB.liveClean;const c=DB.courses.find(c=>c.site==='p6');c.ins='i2';if(!DB.instructors.find(i=>i.id==='i2'))DB.instructors.push(S.instructors[1]);save()});
await adm.reload();await adm.waitForTimeout(4500);
ok('old sample coupon/cohort removed on next login',await av(()=>!DB.coupons.some(c=>c.code==='DEC25')&&!DB.cohorts.length&&DB.liveClean===2));
ok('sample instructor removed, P6 back to real instructor',await av(()=>DB.courses.find(c=>c.site==='p6').ins==='i1'&&!DB.instructors.some(i=>i.id==='i2')));
ok('only the signed-in admin kept',await av(()=>DB.admins.length===1&&DB.admins[0].email==='boss@ettqan.test'));
// site visitor
const sc=await b.newContext({viewport:{width:1280,height:900}});const site=await sc.newPage();site.on('pageerror',e=>errs.push('S '+e.message));
const sv=f=>site.evaluate(f);const go=h=>sv(`location.hash='${h}'`).then(()=>site.waitForTimeout(600));const sref=async()=>{await sv(()=>ETQ_REFRESH());await site.waitForTimeout(800)};
await site.goto(U);await site.waitForTimeout(2500);
// course edits
await asave(()=>{const c=DB.courses.find(c=>c.site==='pmp');c.desc=['وصف جديد من اللوحة للاختبار.','New description from the dashboard.'];c.learn=[['نقطة تعلم جديدة','New learning point']];
 c.chapters.push({id:'chx',title:['فصل جديد','New chapter X'],items:[{id:'lx1',type:'lesson',title:['درس س','Lesson X one'],dur:10,hidden:false},{id:'lx2',type:'lesson',title:['درس مخفي','Hidden lesson X'],dur:10,hidden:true}]});
 c.chapters[0].items[0].title=['عنوان معدل','Renamed first lesson'];
 const ins=DB.instructors.find(i=>i.id==='i1');ins.bio=['نبذة جديدة للمدرب','New instructor bio'];
 c.img='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="red"/></svg>');
 DB.quizzes.push({id:'qx1',cid:c.id,title:['اختبار اللوحة','Dashboard quiz one'],pass:70,time:10,final:false,attempts:3,qs:[{id:'qx1_0',t:['سؤال أول؟','First question from dashboard?'],o:[['أ','Option A'],['ب','Option B']],a:1},{id:'qx1_1',t:['سؤال ثاني؟','Second question from dashboard?'],o:[['أ','Yes'],['ب','No'],['ج','Maybe']],a:0}]});
 c.chapters.find(h=>h.id==='chx').items.push({id:'qi1',type:'quiz',quiz:'qx1',title:['',''],hidden:false});save()});
await site.reload();await site.waitForTimeout(2500);await go('#course/pmp');
const cp=await sv(()=>document.getElementById('course-page').textContent);
ok('new description on site',cp.includes('New description')||cp.includes('وصف جديد'));ok('new learning point on site',cp.includes('نقطة تعلم جديدة')||cp.includes('New learning point'));
ok('new chapter + lesson on site',cp.includes('New chapter X')&&cp.includes('Lesson X one'));ok('hidden lesson not on site',!cp.includes('Hidden lesson X'));
ok('renamed lesson on site',cp.includes('Renamed first lesson'));ok('instructor bio on site',cp.includes('نبذة جديدة للمدرب')||cp.includes('New instructor bio'));
ok('uploaded course image on site',await sv(()=>document.querySelector('#course-page .cp-cover').src.startsWith('data:image/svg')));
ok('quiz item shows as quiz',cp.includes('Dashboard quiz one'));
// student buys with coupon
await go('#signup');await site.fill('#su-n','نورة سالم');await site.fill('#su-e','noura@example.com');await site.fill('#su-ph','95555555');await site.fill('#su-p','pass12345');await site.check('#lg-up input[name=t]');await site.click('#lg-up button[type=submit]');await site.waitForTimeout(1800);
const pmpId=await av(()=>DB.courses.find(c=>c.site==='pmp').id),capmId=await av(()=>DB.courses.find(c=>c.site==='capm').id);
await asave(()=>{const id=DB.courses.find(c=>c.site==='pmp').id;DB.coupons.push({code:'TRY20',type:'pct',val:20,scope:'course',cid:id,sid:'',limit:1,used:0,start:'2026-12-01',end:'2027-12-31',on:true},{code:'OLD10',type:'pct',val:10,scope:'all',cid:'',sid:'',limit:0,used:0,start:'2025-01-01',end:'2025-02-01',on:true},{code:'FIX5',type:'amt',val:5,scope:'all',cid:'',sid:'',limit:0,used:0,start:'',end:'',on:true});save()});
const apply=async(code)=>{await site.fill('#ck-cpn',code);await site.click('#ck-apply');await site.waitForTimeout(1200);return sv(()=>document.querySelector('.ck-cpm').textContent)};
await go('#checkout/capm');ok('course-only coupon rejected on other course',(await apply('TRY20')).includes('دورة ثانية'));
ok('expired coupon rejected',(await apply('OLD10')).includes('منتهي'));ok('unknown coupon rejected',(await apply('NOPE')).includes('غير صالح'));
await go('#checkout/pmp');const m=await apply('try20');ok('valid coupon applied (case-insensitive)',m.includes('TRY20'),m);
const tot=await sv(()=>[document.querySelector('.ck-sum .tot dd').textContent,document.getElementById('ck-pay').textContent]);ok('total and pay button show discounted price ($160)',tot[0].includes('160')&&tot[1].includes('160'),tot.join(' / '));
await site.click('#ck-pay');await site.waitForTimeout(2500);
let r=await q("select data from orders");ok('order saved with discount and coupon',r[0]&&r[0].data.coupon==='TRY20'&&Math.abs(r[0].data.disc-15.385)<.01,JSON.stringify(r[0]&&[r[0].data.amt,r[0].data.disc,r[0].data.coupon]));
await go('#account/invoices');ok('invoice shows paid amount ($160)',(await sv(()=>document.getElementById('account-page').innerText)).includes('160'));
// coupon used up
const site2=await (await b.newContext()).newPage();await site2.goto(U+'#signup');await site2.waitForTimeout(2000);await site2.fill('#su-n','خالد ناصر');await site2.fill('#su-e','khalid@example.com');await site2.fill('#su-ph','96666666');await site2.fill('#su-p','pass12345');await site2.check('#lg-up input[name=t]');await site2.click('#lg-up button[type=submit]');await site2.waitForTimeout(1800);
await site2.evaluate(()=>location.hash='#checkout/pmp');await site2.waitForTimeout(800);await site2.fill('#ck-cpn','TRY20');await site2.click('#ck-apply');await site2.waitForTimeout(1200);
ok('coupon limit enforced',(await site2.evaluate(()=>document.querySelector('.ck-cpm').textContent)).includes('بالكامل'));
await site2.fill('#ck-cpn','FIX5');await site2.click('#ck-apply');await site2.waitForTimeout(1200);await site2.click('#ck-pay');await site2.waitForTimeout(2500);
r=await q("select data->>'disc' d from orders where data->>'coupon'='FIX5'");ok('fixed-amount coupon works',r[0]&&+r[0].d===5,JSON.stringify(r));
// quiz with dashboard questions
await go('#learn/pmp');const qi=await sv(()=>{const c=document.querySelectorAll('.ln-list a');const a=[...c].find(x=>x.textContent.includes('Dashboard quiz one'));return a&&a.getAttribute('href')});
await go(qi);await site.waitForTimeout(500);const qtxt=await sv(()=>{const b=document.querySelector('#qz button.btn.g, #qz .qz-in button');b&&b.click();return 1});await site.waitForTimeout(500);
ok('quiz uses dashboard questions',(await sv(()=>document.getElementById('qz').innerText)).includes('First question from dashboard'),(await sv(()=>document.getElementById('qz').innerText)).slice(0,150));
ok('quiz has right number of questions',(await sv(()=>document.querySelectorAll('#qz .qz-map li').length))===2);
// admin numbers
await apull();await av(()=>document.querySelector('[data-go="home"]').click());await adm.waitForTimeout(1200);
const rev=await av(()=>{const S=series('d30');return Math.round(S.reduce((a,x)=>a+x.rev,0)*1000)/1000});ok('dashboard revenue = real paid (76.923-15.385+76.923-5)',Math.abs(rev-(76.923-15.385+76.923-5))<.01,rev);
ok('coupon used count updated',await av(()=>DB.coupons.find(c=>c.code==='TRY20').used===1));
const fun=await av(()=>{const S=series('d30');return ['visits','views','cart','checkout','paid'].map(k=>S.reduce((a,x)=>a+x[k],0))});ok('funnel uses real counters',fun[0]>=2&&fun[1]>=1&&fun[2]>=2&&fun[3]>=2&&fun[4]===2,JSON.stringify(fun));
ok('activity heatmap from real events',await av(()=>HM.flat().reduce((a,b)=>a+b,0))>0);
ok('course trend from real enrollments',await av(()=>ETQ_TREND(DB.courses.find(c=>c.site==='pmp'))[11])===2);
ok('no NaN on home',!(await av(()=>document.body.innerText)).includes('NaN'));
await av(()=>document.querySelector('[data-go="analytics"]').click());await adm.waitForTimeout(1200);const at=await av(()=>document.body.innerText);
ok('no NaN on analytics',!at.includes('NaN'));ok('map shows real student count',at.includes('2 طالب')||at.includes('2 students'),at.match(/\d+ طالب من \d+/)?.[0]);
// delete course
await asave(()=>{DB.courses=DB.courses.filter(c=>c.site!=='rmp');save()});await sref();await go('#top');
ok('deleted course gone from site',await sv(()=>!document.querySelector('#crs-grid a[href="#course/rmp"]')));
r=await q("select count(*) c from content where id like 'c:%'");ok('course row deleted in DB',+r[0].c===6);
console.log('ERRORS',errs);console.log('FAILS',fails);await b.close();await db.end()})();
