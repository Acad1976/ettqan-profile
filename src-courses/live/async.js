/* ---------- live sync: dashboard <-> Supabase (trial launch) ---------- */
(()=>{const CF=window.ETQ_SB,sb=SBC(CF.url,CF.key,'etq-sba'),g=document.getElementById('adm-gate'),$=id=>document.getElementById(id);
 const RATE=2.6,AL={pmp:'pmp',capm:'capm',p6:'p6',rmp:'rmp',pba:'pba','ai-pm':'ai',jira:'jira'};
 const SYNC=['courses','quizzes','instructors','students','enr','orders','certs','ev','notes'];
 const CLEAN={arr:['enr','orders','certs','comments','reviews','gifts','carts','repLog','sresp','tickets','devLog','renewals','simRes','leads','payouts','ev','notes','trash','audit','students'],obj:['plans','devices','devExtra','qstat','inbox']};
 const tx2=(a,i)=>Array.isArray(a)?(a[i]||a[0]||''):String(a||'');
 const its=pc=>(pc.chapters||[]).filter(ch=>!ch.hidden).flatMap(ch=>(ch.items||[]).filter(i=>!i.hidden));
 const T2=(a,e)=>{try{return T(a,e)}catch(x){return a}};
 const say=(m,k)=>{try{toast(m,k)}catch(e){console.warn(m)}};
 simTick=function(){};try{SIMEV=[]}catch(e){}
 /* ---------- rows <-> platform objects ---------- */
 const evId=e=>e._id||('x'+Math.round(+e.at||0)+'_'+(e.t||'')+'_'+(e.sid||'')+'_'+(e.cid||''));
 const rowsOf=d=>{const R={content:{},students:{},enrollments:{},orders:{},certs:{},events:{},notes:{}};
  (d.courses||[]).forEach(pc=>R.content['c:'+pc.id]={id:'c:'+pc.id,pub:true,data:pc});
  R.content['m:quizzes']={id:'m:quizzes',pub:false,data:d.quizzes||[]};
  R.content['m:qt']={id:'m:qt',pub:true,data:Object.fromEntries((d.quizzes||[]).map(q=>[q.id,tx2(q.title,1)]))};
  R.content['m:instructors']={id:'m:instructors',pub:true,data:d.instructors||[]};
  const rest={};Object.keys(d).forEach(k=>{if(!SYNC.includes(k))rest[k]=d[k]});R.content['m:admin']={id:'m:admin',pub:false,data:rest};
  (d.students||[]).forEach(s=>{const x={...s};delete x.pw;R.students[s.id]={id:s.id,email:String(s.email||'').trim()||(s.id+'@no-email.local'),active:s.active!==false,data:x}});
  (d.enr||[]).forEach(e=>{const id=e.sid+'|'+e.cid;R.enrollments[id]={id,sid:e.sid,cid:e.cid,data:e}});
  (d.orders||[]).forEach(o=>R.orders[String(o.no)]={id:String(o.no),sid:o.sid||null,data:o});
  (d.certs||[]).forEach(c=>R.certs[c.no]={id:c.no,sid:c.sid||null,cid:c.cid||null,data:c});
  (d.ev||[]).forEach(e=>{const id=evId(e),x={...e};delete x._id;delete x.fresh;R.events[id]={id,sid:e.sid||null,at:Math.round(+e.at||Date.now()),data:x}});
  (d.notes||[]).forEach(n=>R.notes[n.id]={id:n.id,at:Math.round(+n.at||Date.now()),data:n});
  return R};
 const cj=v=>v===undefined?'null':v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(x=>x===undefined?'null':cj(x)).join(',')+']':'{'+Object.keys(v).filter(k=>v[k]!==undefined&&typeof v[k]!=='function').sort().map(k=>JSON.stringify(k)+':'+cj(v[k])).join(',')+'}';
 const ser=R=>{const o={};Object.keys(R).forEach(t=>{o[t]={};Object.entries(R[t]).forEach(([id,r])=>o[t][id]=cj(r))});return o};
 const remoteRows=X=>{const R={content:{},students:{},enrollments:{},orders:{},certs:{},events:{},notes:{}};
  X.content.forEach(r=>R.content[r.id]={id:r.id,pub:r.pub,data:r.data});X.students.forEach(r=>R.students[r.id]={id:r.id,email:r.email,active:r.active,data:r.data});
  X.enr.forEach(r=>R.enrollments[r.id]={id:r.id,sid:r.sid,cid:r.cid,data:r.data});X.orders.forEach(r=>R.orders[r.id]={id:r.id,sid:r.sid,data:r.data});
  X.certs.forEach(r=>R.certs[r.id]={id:r.id,sid:r.sid,cid:r.cid,data:r.data});X.ev.forEach(r=>R.events[r.id]={id:r.id,sid:r.sid,at:+r.at,data:r.data});X.notes.forEach(r=>R.notes[r.id]={id:r.id,at:+r.at,data:r.data});return R};
 let SNAP=null;
 /* ---------- read everything ---------- */
 const all=async(t,q)=>{let out=[],from=0;for(;;){const r=await sb.sel(t,q+'&limit=1000&offset='+from);if(!r.ok)throw r;out=out.concat(r.data);if(r.data.length<1000)return out;from+=1000}};
 const fetchAll=async()=>{const [content,students,enr,orders,certs,ev,notes]=await Promise.all([all('content','select=id,pub,data'),all('students','select=id,email,active,data'),all('enrollments','select=id,sid,cid,data'),all('orders','select=id,sid,data'),all('certs','select=id,sid,cid,data'),sb.sel('events','select=id,sid,at,data&order=at.desc&limit=400').then(r=>{if(!r.ok)throw r;return r.data}),sb.sel('notes','select=id,at,data&order=at.desc&limit=60').then(r=>{if(!r.ok)throw r;return r.data})]);
  return {content,students,enr,orders,certs,ev,notes}};
 const merge=(base,X)=>{const d=base,cm=Object.fromEntries(X.content.map(r=>[r.id,r.data]));
  if(cm['m:admin'])Object.assign(d,cm['m:admin']);
  const cs=X.content.filter(r=>r.id.startsWith('c:')).map(r=>r.data);if(cs.length)d.courses=cs.sort((a,b)=>(d.courses.findIndex(c=>c.id===a.id)+1||999)-(d.courses.findIndex(c=>c.id===b.id)+1||999));
  if(cm['m:quizzes'])d.quizzes=cm['m:quizzes'];if(cm['m:instructors'])d.instructors=cm['m:instructors'];
  d.students=X.students.map(r=>({...r.data,id:r.id,email:r.email,active:r.active}));
  d.enr=X.enr.map(r=>({done:{},quiz:{},...r.data,sid:r.sid,cid:r.cid}));
  d.orders=X.orders.map(r=>r.data).sort((a,b)=>(+b.no||0)-(+a.no||0));
  d.certs=X.certs.map(r=>({...r.data,no:r.id}));
  d.ev=X.ev.map(r=>({...r.data,at:+r.data.at||r.at,_id:r.id})).sort((a,b)=>a.at-b.at);
  d.notes=X.notes.map(r=>({...r.data,id:r.id})).sort((a,b)=>b.at-a.at);
  d.courses.forEach(pc=>{const n=d.enr.filter(e=>e.cid===pc.id).length;pc.stats=Object.assign({stu:0,comp:0,rat:0},pc.stats||{},{stu:n,comp:d.enr.filter(e=>e.cid===pc.id&&e.completed).length})});
  return d};
 /* ---------- first run: take the real courses from the site, drop the sample people ---------- */
 const firstRun=d=>{CLEAN.arr.forEach(k=>{if(Array.isArray(d[k]))d[k]=[]});CLEAN.obj.forEach(k=>{if(d[k]&&typeof d[k]==='object')d[k]={}});
  (d.cohorts||[]).forEach(c=>c.sids=[]);(d.coupons||[]).forEach(c=>c.used=0);(d.bundles||[]).forEach(b=>b.sold=0);if(d.ref)['codes','uses','credit','members'].forEach(k=>{const v=d.ref[k];if(Array.isArray(v))d.ref[k]=[];else if(v&&typeof v==='object')d.ref[k]={};else if(typeof v==='number')d.ref[k]=0});
  const SC=(window.ETQ_SITE_C||[]).filter(c=>!c.soon),keep=[];
  SC.forEach(c=>{let pc=d.courses.find(x=>x.site===c.k)||d.courses.find(x=>x.badge===AL[c.k]&&!x.site&&!keep.includes(x));
   if(!pc){pc={id:'c'+c.k.replace(/\W/g,''),badge:AL[c.k],img:null,ins:'i1',photo:'t1',level:['متوسط','Intermediate'],lang:['العربية والإنجليزية','Arabic and English'],cert:true,tpl:'tp1',learn:[]};d.courses.push(pc)}
   keep.push(pc);Object.assign(pc,{site:c.k,code:c.code,title:[c.t[0],c.t[1]],desc:[c.d[0],c.d[1]],price:Math.round(c.price/RATE*1000)/1000,status:'pub',stats:{stu:0,comp:0,rat:0}});
   pc.chapters=c.cur.map(([s,n],si)=>({id:`${pc.id}h${si}`,title:[s,s],items:Array.from({length:n},(_,j)=>{const tt=(c.lt&&c.lt[si]&&c.lt[si][j])||`Lesson ${j+1}`;return {id:`${pc.id}r${si}_${j}`,type:'lesson',title:[tt,tt],dur:Math.max(5,Math.round(c.h*60/c.lec)),preview:si===0&&j===0,hidden:false,vimeo:''}})}))});
  if(keep.length){d.courses=keep;const ids=new Set(keep.map(c=>c.id));d.quizzes=(d.quizzes||[]).filter(q=>ids.has(q.cid));(d.cohorts||[]).forEach(c=>{if(!ids.has(c.cid))c.cid=keep[0].id});(d.bundles||[]).forEach(b=>b.cids=(b.cids||[]).filter(x=>ids.has(x)))}
  d.siteSync=3;d.liveSince=Date.now();return d};
 /* ---------- write changes ---------- */
 let timer=null,flight=null,dirty=false,failN=0;
 const push=async()=>{if(!SNAP)return;const R=rowsOf(DB),S=ser(R),plan=[];
  Object.keys(R).forEach(t=>{const up=[],del=[];Object.entries(S[t]).forEach(([id,j])=>{if(SNAP[t][id]!==j)up.push(R[t][id])});
   if(t!=='events')Object.keys(SNAP[t]).forEach(id=>{if(!(id in S[t]))del.push(id)});if(up.length||del.length)plan.push([t,up,del])});
  if(!plan.length)return;
  const order=['content','students','enrollments','orders','certs','events','notes'];plan.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
  let bad=null;
  for(const [t,up,del] of plan){for(let i=0;i<up.length;i+=200){const r=await sb.ups(t,up.slice(i,i+200));if(!r.ok){bad=r;break}up.slice(i,i+200).forEach(x=>SNAP[t][x.id]=S[t][x.id])}
   if(bad)break;for(let i=0;i<del.length;i+=100){const ids=del.slice(i,i+100);const r=await sb.del(t,'id=in.('+ids.map(x=>'"'+String(x).replace(/"/g,'\\"')+'"').map(sb.enc).join(',')+')');if(!r.ok){bad=r;break}ids.forEach(x=>delete SNAP[t][x])}if(bad)break}
  if(bad){failN++;const m=bad.status===0?T2('ما قدرنا نحفظ على الخادم، تأكد من الإنترنت. بنحاول مرة ثانية.','Could not save to the server. Check your connection. We will retry.'):bad.err==='23505'?T2('ما انحفظ التغيير: البريد الإلكتروني مستخدم لطالب ثاني.','Not saved: the email is already used by another student.'):bad.status===401||bad.status===403||bad.err==='42501'?T2('انتهت جلستك أو ما عندك صلاحية. سجّل دخولك مرة ثانية.','Your session ended or lacks permission. Sign in again.'):T2('ما انحفظ التغيير على الخادم: ','Not saved to the server: ')+(bad.msg||bad.err);
   say(m,'bad');if(bad.err==='23505'||bad.err==='22P02'){await pull(true)}else if(failN<6)setTimeout(queue,4000*failN)}else failN=0};
 const queue=()=>{dirty=true;clearTimeout(timer);timer=setTimeout(run,700)};
 const run=()=>{if(flight)return flight.then(()=>{if(dirty)run()});dirty=false;flight=push().catch(e=>{console.error(e)}).finally(()=>{flight=null;if(dirty)queue()})};
 /* ---------- read changes made on the site ---------- */
 let pulling=false;
 const pull=async(force)=>{if(pulling||flight||dirty||timer&&!force)return;pulling=true;try{
   const X=await fetchAll(),S=ser(remoteRows(X));
   if(!force&&cj(S)===cj(SNAP))return;const d=merge(JSON.parse(JSON.stringify(DB)),X);
   if(flight||dirty)return;
   SNAP=S;try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}syncIn()}catch(e){console.error('pull',e);if(e&&e.status===401){out()}}finally{pulling=false}};
 /* ---------- start ---------- */
 const start=async()=>{$('ag-wt').textContent='جارٍ تحميل البيانات...';
  let X;try{X=await fetchAll()}catch(e){return fail(e.status===0?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.':'صار خطأ في تحميل البيانات: '+(e.msg||e.err||''))}
  const fresh=!X.content.some(r=>r.id==='m:admin');let d=JSON.parse(JSON.stringify(DB));if(fresh)d=firstRun(d);d=merge(d,X);
  if(fresh){d.courses.forEach(pc=>pc.stats={stu:0,comp:0,rat:0})}
  try{d=repair(ext(d))}catch(e){console.error(e)}
  DB=d;try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}
  SNAP=ser(remoteRows(X));
  try{buildHist()}catch(e){}try{render()}catch(e){console.error(e)}
  {const _sv=save;save=function(silent){const r=_sv.apply(this,arguments);try{queue()}catch(e){}return r}}
  if(fresh)await push();else queue();
  g.remove();document.documentElement.style.overflow='';
  setInterval(()=>{if(!document.hidden)pull(false)},20000);addEventListener('focus',()=>pull(false));
  window.ETQ_LIVE={pull:()=>pull(true),push:()=>run(),get snap(){return SNAP},get st(){return {pulling,flight:!!flight,dirty,timer:!!timer}}}};
 const fail=m=>{$('ag-w').hidden=true;$('ag-f').hidden=false;$('ag-er').textContent=m};
 const out=()=>{sb.signOut();try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
 const check=async()=>{const r=await sb.rpc('is_admin');if(!r.ok)return r.status===0?'net':'no';return r.data===true?'ok':'no'};
 addEventListener('click',e=>{const b=e.target.closest('[data-a="signOut"],[data-a="toStudent"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.dataset.a==='signOut')out();else location.href='../'},true);
 try{$('ag-logo').src=LOGO_W}catch(e){$('ag-logo').remove()}
 $('ag-f').addEventListener('submit',async e=>{e.preventDefault();const er=$('ag-er'),b=$('ag-b'),em=$('ag-e').value.trim(),pw=$('ag-p').value;
  if(!em||!pw){er.textContent='أدخل البريد وكلمة المرور.';return}b.disabled=true;b.textContent='لحظة...';er.textContent='';
  const r=await sb.signIn(em,pw);b.disabled=false;b.textContent='دخول';
  if(!r.ok){er.textContent=r.status===0?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت.':r.err==='invalid_credentials'||r.err==='invalid_grant'?'البريد أو كلمة المرور غير صحيحة.':r.err==='over_request_rate_limit'?'محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.':'تعذّر الدخول: '+(r.msg||r.err);$('ag-p').select();return}
  const c=await check();if(c!=='ok'){sb.signOut();er.textContent=c==='net'?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت.':'هذا الحساب ما له صلاحية دخول اللوحة.';return}
  $('ag-f').hidden=true;$('ag-w').hidden=false;start()});
 (async()=>{try{localStorage.removeItem('etq-adm')}catch(e){}
  if(!sb.ses){fail('');$('ag-e').focus();return}
  const c=await check();if(c==='ok')return start();if(c==='no')sb.signOut();fail(c==='net'?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.':'');$('ag-e').focus()})();
})();
