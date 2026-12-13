// attack tests: what a curious student or visitor could try against the API
const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const G='http://localhost:54321',K='sb_publishable_test';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+String(i).slice(0,220):''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
const api=async(path,{m='GET',b,tok,dev}={})=>{const h={apikey:K,'content-type':'application/json'};if(tok)h.authorization='Bearer '+tok;if(dev)h['x-etq-dev']=dev;const r=await fetch(G+path,{method:m,headers:h,body:b===undefined?undefined:JSON.stringify(b)});let d=null;const t=await r.text();try{d=JSON.parse(t)}catch(e){d=t}return {s:r.status,d}};
const rpc=(f,b,o)=>api('/rest/v1/rpc/'+f,{m:'POST',b:b||{},...o});
(async()=>{await db.connect();const b=await chromium.launch();const dialogs=[];
const actx=await b.newContext({viewport:{width:1440,height:950}});await actx.route('https://open.er-api.com/**',r=>r.fulfill({status:500,body:''}));const adm=await actx.newPage();adm.on('dialog',d=>{dialogs.push('A '+d.message());d.dismiss()});
const av=(f,a)=>adm.evaluate(f,a);const asave=async(f,a)=>{await av(f,a);await adm.waitForTimeout(2500)};const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(1500)};
await adm.goto('http://localhost:8124/admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(5000);
// a course with a quiz and videos
const C=await av(()=>{const c=DB.courses.find(c=>c.status==='pub');const ch=c.chapters[0];ch.items[0].vimeo='76979871';ch.items[0].preview=true;ch.items[1].vimeo='123456789/abcdef1234';ch.items[1].preview=false;
 DB.quizzes.push({id:'qx1',cid:c.id,title:['اختبار','Quiz'],pass:70,qs:[{id:'a1',t:['س1','Q1'],o:[['أ','A'],['ب','B'],['ج','C']],a:2},{id:'a2',t:['س2','Q2'],o:[['أ','A'],['ب','B']],a:0}]});
 ch.items.push({id:'qxit',type:'quiz',quiz:'qx1',title:['اختبار الفصل','Chapter quiz'],dur:10,hidden:false});save();return {id:c.id,site:c.site,price:c.price,i0:ch.items[0].id,i1:ch.items[1].id}});
await adm.waitForTimeout(3000);
// ---- visitor ----
const pubc=await api('/rest/v1/content?select=id,data');const ptxt=JSON.stringify(pubc.d);
ok('visitor: no video ids in public data',!ptxt.includes('123456789')&&!ptxt.includes('76979871'),ptxt.match(/.{40}vimeo.{40}/)?.[0]);
ok('visitor: quiz answers not public',!/"a":\s*\d/.test(JSON.stringify((pubc.d.find(r=>r.id==='m:qz')||{}).data||{})));
ok('visitor: private rows hidden (admin, quizzes, media)',!pubc.d.some(r=>/^(m:admin|m:quizzes|cm:)/.test(r.id)));
let r=await rpc('lesson_media',{p_cid:C.id});ok('visitor: only the free preview video',r.s===200&&r.d[C.i0]==='76979871'&&!r.d[C.i1],JSON.stringify(r.d));
for(const t of ['students','orders','enrollments','certs','items','devices','backups','notes','events','admins']){r=await api('/rest/v1/'+t+'?select=*');ok('visitor cannot read '+t,r.s>=400||(Array.isArray(r.d)&&r.d.length===0),r.s+' '+JSON.stringify(r.d).slice(0,80))}
r=await api('/rest/v1/content',{m:'POST',b:[{id:'c:hack',pub:true,data:{}}]});ok('visitor cannot write content',r.s>=400);
r=await rpc('lead_add',{p_name:'<img src=x onerror=alert(1)>',p_phone:'91234567',p_email:'x@y.com',p_cid:C.id,p_note:'<script>alert(2)</script>'});ok('lead with html stored (to test rendering)',r.s===200);
// ---- students ----
const mkStu=async(e,n)=>{const s=await api('/auth/v1/signup',{m:'POST',b:{email:e,password:'pass12345',data:{name:n,phone:'9'+Math.floor(1e6+Math.random()*8e6)}}});const tok=s.d.access_token,dev='dev'+Math.random().toString(36).slice(2)+'xxxxxxxx';await rpc('dev_hello',{p_info:{name:'Test'}},{tok,dev});const me=await rpc('me',{},{tok,dev});return {tok,dev,id:me.d.id}};
const A=await mkStu('att.a@example.com','<img src=x onerror=alert(3)>'+'ع'.repeat(500)),B=await mkStu('att.b@example.com','طالب ب');
const oa={tok:A.tok,dev:A.dev};
ok('signup name with 500+ chars clipped',(await q(`select data->'name'->>0 n from students where id='${A.id}'`))[0].n.length<=80);
r=await api('/rest/v1/students?select=id,email',oa);ok('student sees only own profile',r.d.length===1&&r.d[0].id===A.id);
r=await api('/rest/v1/content?select=id&id=eq.m:admin',oa);ok('student cannot read dashboard data',Array.isArray(r.d)&&!r.d.length);
r=await rpc('lesson_media',{p_cid:C.id},oa);ok('not enrolled: only the preview video',!r.d[C.i1]);
r=await api('/rest/v1/enrollments',{m:'POST',b:[{id:A.id+'|'+C.id,sid:A.id,cid:C.id,data:{}}],...oa});ok('student cannot enroll self for free',r.s>=400,r.s);
r=await api('/rest/v1/orders',{m:'POST',b:[{id:'99999',sid:A.id,data:{st:'paid'}}],...oa});ok('student cannot create a paid order',r.s>=400);
r=await api('/rest/v1/devices',{m:'POST',b:[{id:A.id+'_x',sid:A.id,did:'x',data:{}}],...oa});ok('student cannot add devices directly',r.s>=400);
r=await api('/rest/v1/events',{m:'POST',b:[{sid:A.id,at:Date.now(),data:{t:'cert',sid:A.id}}],...oa});ok('student cannot fake events',r.s>=400);
r=await api('/rest/v1/events',{m:'POST',b:[{sid:B.id,at:Date.now(),data:{t:'lesson',sid:B.id}}],...oa});ok('student cannot write events for another student',r.s>=400);
// profile tampering
r=await api('/rest/v1/students?id=eq.'+A.id,{m:'PATCH',b:{active:true,email:'evil@x.com',data:{name:['علي','Ali'],vip:true,role:'admin',lastLogin:1,giftSeen:['zz'],pic:'javascript:alert(1)',plan:{x:{}}}},...oa});
let row=(await q(`select email,data from students where id='${A.id}'`))[0];ok('profile: only name/phone/plan/photo can change',row.email==='att.a@example.com'&&!row.data.vip&&!row.data.role&&row.data.lastLogin!==1&&!row.data.pic&&row.data.name[0]==='علي',JSON.stringify(row.data).slice(0,160));
r=await api('/rest/v1/students?id=eq.'+B.id,{m:'PATCH',b:{data:{name:['hacked','hacked']}},...oa});ok('cannot edit another student',(await q(`select data->'name'->>0 n from students where id='${B.id}'`))[0].n==='طالب ب');
// buy the course (simulated payment), then try to cheat progress
r=await rpc('buy',{p_cid:C.id},oa);ok('buy works',r.s===200,JSON.stringify(r.d));
r=await rpc('lesson_media',{p_cid:C.id},oa);ok('enrolled: all videos',r.d[C.i1]==='123456789/abcdef1234');
r=await rpc('lesson_media',{p_cid:C.id},{tok:A.tok,dev:'stolen-device-key-123'});ok('videos refused on an unregistered device',!r.d[C.i1]);
const items=(await q(`select it->>'id' id from content c,jsonb_array_elements(c.data->'chapters') ch,jsonb_array_elements(ch->'items') it where c.id='c:${C.id}'`)).map(x=>x.id);
const done=Object.fromEntries(items.map(i=>[i,Date.now()]));
r=await api('/rest/v1/enrollments?id=eq.'+encodeURIComponent(A.id+'|'+C.id),{m:'PATCH',b:{data:{done,quiz:{qxit:{best:100,passed:true}},ext:99,completed:Date.now(),on:true,at:1}},...oa});
row=(await q(`select data from enrollments where id='${A.id}|${C.id}'`))[0].data;ok('progress tamper: quiz score, extension, completion ignored',!row.quiz?.qxit&&!row.ext&&!row.completed&&row.at!==1,JSON.stringify(row).slice(0,200));
r=await rpc('issue_cert',{p_cid:C.id},oa);ok('no certificate without passing the quiz on the server',r.s>=400&&/quiz_not_passed/.test(JSON.stringify(r.d)),JSON.stringify(r.d));
r=await rpc('quiz_submit',{p_cid:C.id,p_qid:'qx1',p_ans:[0,1]},oa);ok('wrong answers: graded 0 by server',r.d.sc===0&&!r.d.passed,JSON.stringify(r.d));
r=await rpc('quiz_submit',{p_cid:C.id,p_qid:'qx1',p_ans:'2,0'},oa);ok('malformed answers do not crash grading',r.s===200&&r.d.sc===0,JSON.stringify(r.d));
r=await rpc('quiz_submit',{p_cid:C.id,p_qid:'qx1',p_ans:[2,0]},oa);ok('right answers pass',r.d.sc===100&&r.d.passed);
r=await rpc('quiz_submit',{p_cid:C.id,p_qid:'qzz',p_ans:[2,0]},oa);ok('quiz from another course refused',r.s>=400);
r=await rpc('issue_cert',{p_cid:C.id},oa);ok('certificate after real pass',r.s===200&&r.d.no,JSON.stringify(r.d));
// admin-only functions
for(const [f,a] of [['backup_now',{}],['backup_list',{}],['backup_take',{p_kind:'x'}],['rep_auto',{p_force:true}],['note_add',{}]]){r=await rpc(f,a,oa);ok('student cannot run '+f,r.s>=400||r.d===null||(Array.isArray(r.d)&&!r.d.length),r.s+' '+JSON.stringify(r.d).slice(0,80))}
r=await rpc('web_link',{p_wid:'nope'},oa);ok('webinar link refused when not registered',r.s>=400);
// spam limits
let n=0;for(let i=0;i<33;i++){r=await rpc('item_add',{p_kind:'ticket',p_cid:'',p_data:{cat:'tech',subj:'spam '+i,text:'x'.repeat(20000)}},oa);if(r.s===200)n++}
ok('question spam stopped at 30 per hour',n<=30,n);ok('long question text clipped',(await q(`select max(length(data->'msgs'->0->'t'->>0)) m from items where sid='${A.id}'`))[0].m<=4000);
// access expiry
await q(`update content set data=jsonb_set(data,'{access}','1') where id='c:${C.id}'`);await q(`update enrollments set data=jsonb_set(data,'{at}',to_jsonb((extract(epoch from now()-interval '40 days')*1000)::bigint)) where id='${A.id}|${C.id}'`);
r=await rpc('lesson_media',{p_cid:C.id},oa);ok('expired access: videos locked',!r.d[C.i1]);r=await rpc('my_access',{},oa);ok('expired access reported to the site',r.d[C.id]===false,JSON.stringify(r.d));
r=await rpc('quiz_submit',{p_cid:C.id,p_qid:'qx1',p_ans:[2,0]},oa);ok('expired access: quiz refused',r.s>=400);
await q(`update content set data=jsonb_set(data,'{access}','12') where id='c:${C.id}'`);
// XSS: dashboard shows the attacker's name, question and lead without running code
await apull();for(const v of ['students','support','leads','home','orders']){await av(v=>location.hash='#/'+v,v);await adm.waitForTimeout(700)}
await av(()=>location.hash='#/student/'+document.querySelector('[data-go^="student/"]')?.dataset.go.split('/')[1]);await adm.waitForTimeout(600);
const inj=await av(()=>document.querySelectorAll('img[src="x"]').length);ok('dashboard escapes attacker html (no alert, no injected tags)',!dialogs.length&&!inj,dialogs.join('|')+' imgs:'+inj);
// site: a review with html
await q(`insert into items(id,kind,sid,cid,data,at) values ('rvx','review','${A.id}','${C.id}','{"st":"ok","stars":5,"text":"<img src=x onerror=alert(9)>","sid":"${A.id}","cid":"${C.id}"}',1)`);await apull();await asave(()=>{save()});
const vp=await (await b.newContext()).newPage();vp.on('dialog',d=>{dialogs.push('V '+d.message());d.dismiss()});await vp.goto('http://localhost:8124/#course/'+C.site);await vp.waitForTimeout(3500);
ok('site escapes review html',!dialogs.length&&!(await vp.evaluate(()=>document.querySelectorAll('img[src="x"]').length)),dialogs.join('|'));
console.log(fails?fails+' FAILED':'ALL PASS');await b.close();await db.end();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
