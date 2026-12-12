 /* ---------- demo bridge: site <-> admin dashboard (same browser storage) ---------- */
 {const PK='etq-platform-v6',RATE=2.6,AL={pmp:'pmp',capm:'capm',p6:'p6',rmp:'rmp',pba:'pba','ai-pm':'ai',jira:'jira'};
  const BASE=JSON.parse(JSON.stringify(C.filter(c=>!c.soon)));let bc=null;try{bc=new BroadcastChannel(PK)}catch(e){}
  const rd=()=>{try{const d=JSON.parse(localStorage.getItem(PK));return d&&d.v===6&&Array.isArray(d.courses)?d:null}catch(e){return null}};
  const wr=d=>{try{localStorage.setItem(PK,JSON.stringify(d));bc&&bc.postMessage('sync')}catch(e){}};
  const tx2=(a,i)=>Array.isArray(a)?(a[i]||a[0]||''):String(a||'');
  const its=pc=>(pc.chapters||[]).filter(ch=>!ch.hidden).flatMap(ch=>(ch.items||[]).filter(i=>!i.hidden));
  const itT=(d,it)=>{if(it.type==='quiz'){const q=(d.quizzes||[]).find(q=>q.id===it.quiz);return tx2(q&&q.title,1)||'Quiz'}return tx2(it.title,1)};
  const keyOf=pc=>pc.site||('p'+pc.id),pcOf=(d,k)=>d.courses.find(pc=>keyOf(pc)===k);
  const uidS=()=>'w'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36);
  const dig=p=>String(p||'').replace(/\D/g,'').slice(-8);
  const ev=(d,o)=>{d.ev=d.ev||[];d.ev.push({at:Date.now(),amt:0,...o});if(d.ev.length>150)d.ev=d.ev.slice(-150)};
  const note=(d,t,text,go)=>{d.notes=d.notes||[];d.notes.unshift({id:uidS(),t,text,at:Date.now(),go,read:false});d.notes=d.notes.slice(0,30)};
  /* 1. one-time alignment: the dashboard takes the real courses and curriculum from the site */
  const align=d=>{if(d.siteSync===3)return false;
   BASE.forEach(c=>{let pc=d.courses.find(x=>x.site===c.k)||d.courses.find(x=>x.badge===AL[c.k]&&!x.site);
    if(!pc){pc={id:'c'+c.k.replace(/\W/g,''),badge:AL[c.k],img:null,ins:'i1',stats:{stu:0,comp:0,rat:0},photo:'t1',level:['متوسط','Intermediate'],lang:['العربية والإنجليزية','Arabic and English'],cert:true,tpl:'tp1',learn:[]};d.courses.push(pc)}
    const old=its(pc).map(i=>i.id);
    Object.assign(pc,{site:c.k,code:c.code,title:[c.t[0],c.t[1]],desc:[c.d[0],c.d[1]],price:Math.round(c.price/RATE*1000)/1000,status:'pub'});
    pc.chapters=c.cur.map(([s,n],si)=>({id:`${pc.id}h${si}`,title:[s,s],items:Array.from({length:n},(_,j)=>{const tt=(c.lt&&c.lt[si]&&c.lt[si][j])||`Lesson ${j+1}`;return {id:`${pc.id}r${si}_${j}`,type:'lesson',title:[tt,tt],dur:Math.max(5,Math.round(c.h*60/c.lec)),preview:si===0&&j===0,hidden:false,vimeo:''}})}));
    const nw=its(pc).map(i=>i.id);
    (d.enr||[]).filter(e=>e.cid===pc.id).forEach(e=>{const v=Object.values(e.done||{});e.done={};nw.slice(0,v.length).forEach((id,i)=>e.done[id]=v[i])});
    if(old.length&&d.plans)Object.keys(d.plans).forEach(x=>{if(d.plans[x].cid===pc.id)delete d.plans[x]})});
   d.siteSync=3;return true};
  /* 2. dashboard -> site: courses */
  const cut=s=>{s=String(s||'');return s.length>150?s.slice(0,147).replace(/\s+\S*$/,'')+'...':s};
  const apply=d=>{const seen=new Set();
   d.courses.forEach(pc=>{const k=keyOf(pc);seen.add(k);let c=BY[k];const b=BASE.find(x=>x.k===k);
    const list=its(pc),cur=[],lt=[];(pc.chapters||[]).filter(ch=>!ch.hidden).forEach(ch=>{const v=(ch.items||[]).filter(i=>!i.hidden);if(!v.length)return;cur.push([tx2(ch.title,1),v.length]);lt.push(v.map(i=>itT(d,i)))});
    if(!c){if(b)return;c={k,cat:'other',sub:[tx2(pc.title,0),tx2(pc.title,1)],ins:pc.ins||'i1',stu:0,s:['',''],d:['',''],l:null,f:null,old:0,soon:false,cimg:pc.img||null};C.push(c)}
    c.code=pc.code||c.code;c.t=[tx2(pc.title,0),tx2(pc.title,1)];if(!b)c.sub=c.t;
    const dd=[tx2(pc.desc,0),tx2(pc.desc,1)];c.d=dd[0]||dd[1]?dd:(b?b.d:['','']);c.s=b&&b.d[0]===c.d[0]&&b.d[1]===c.d[1]?b.s:[cut(c.d[0]),cut(c.d[1])];
    c.price=Math.round((+pc.price||0)*RATE*100)/100;c.old=b?b.old:0;if(c.old<=c.price)c.old=0;
    c.hid=pc.status!=='pub';if(!b){const lr=(pc.learn||[]).map(x=>Array.isArray(x)?x:[x,x]).filter(x=>x[0]||x[1]);c.l=lr.length?lr:null}c.cur=cur.length?cur:[[t('المحتوى','Content'),0]];c.lt=lt;c.lec=list.length;
    c.h=b?b.h:Math.max(1,Math.round(list.reduce((a,i)=>a+(+i.dur||0),0)/60));if(!b){c.stu=(d.enr||[]).filter(e=>e.cid===pc.id).length;c.cimg=pc.img||null;c.ins=pc.ins||'i1'}
    const ins=(d.instructors||[]).find(i=>i.id===c.ins);if(ins&&!INS[c.ins])INS[c.ins]={n:ins.name,t:ins.title||['',''],b:ins.bio||['','']}});
   C.forEach(c=>{if(!c.soon&&!seen.has(c.k))c.hid=true});
   BY=Object.fromEntries(C.map(c=>[c.k,c]));LIVE=C.filter(c=>!c.soon&&!c.hid)};
  /* 3. dashboard -> site: this student's account, courses, progress, certificates, invoices */
  let MSG='';
  const pull=d=>{if(!ST.u)return;let s=ST.u.sid&&(d.students||[]).find(x=>x.id===ST.u.sid);
   if(!s&&ST.u.e)s=(d.students||[]).find(x=>String(x.email).toLowerCase()===String(ST.u.e).toLowerCase());
   if(!s){if(ST.u.sid){MSG=t('حسابك حُذف من المنصة.','Your account was removed.');ST.u=null;return}return}
   if(s.active===false){MSG=t('حسابك موقوف حالياً. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.');ST.u=null;return}
   ST.u.sid=s.id;ST.u.n=tx2(s.name,0)||ST.u.n;ST.u.e=s.email||ST.u.e;ST.u.ph=dig(s.phone)||ST.u.ph;if(s.pic)ST.u.pic=s.pic;else delete ST.u.pic;
   const own={};(d.enr||[]).filter(e=>e.sid===s.id).forEach(e=>{const pc=d.courses.find(c=>c.id===e.cid);if(!pc)return;const k=keyOf(pc),ids=its(pc).map(i=>i.id),o=ST.own[k]||{};
    const ce=(d.certs||[]).find(x=>x.sid===s.id&&x.cid===pc.id);
    own[k]={...o,at:e.at,done:ids.map((id,i)=>e.done&&e.done[id]?i:-1).filter(i=>i>=0),cert:ce?{no:ce.no,at:ce.at,rev:ce.st==='revoked'}:null}});
   ST.own=own;
   ST.inv=(d.orders||[]).filter(o=>o.sid===s.id&&(o.st==='paid'||o.st==='refund')).sort((a,b)=>b.at-a.at).map(o=>{const pc=d.courses.find(c=>c.id===o.cid);return {no:'ETQ-'+o.no,k:pc?keyOf(pc):'',amt:Math.round((o.amt-(o.disc||0))*RATE*100)/100,at:o.at,st:o.st}});
   if(ST.prev&&ST.prev.e===ST.u.e)ST.prev=ST.u};
  /* 4. site -> dashboard: everything the student does */
  let busy=false;
  const push=()=>{if(busy||!ST.u)return;const d=rd();if(!d)return;busy=true;try{
   let s=ST.u.sid&&d.students.find(x=>x.id===ST.u.sid);
   if(!s){s=d.students.find(x=>String(x.email).toLowerCase()===String(ST.u.e).toLowerCase());if(!s){s={id:uidS(),name:[ST.u.n,ST.u.n],email:ST.u.e,phone:ST.u.ph?'+968 '+ST.u.ph:'',country:'OM',city:'مسقط',joined:Date.now(),active:true,pw:ST.u.pw||null,site:true};d.students.push(s);ev(d,{t:'signup',sid:s.id,cid:''})}ST.u.sid=s.id}
   if(tx2(s.name,0)!==ST.u.n)s.name=[ST.u.n,ST.u.n];s.email=ST.u.e;s.phone=ST.u.ph?'+968 '+ST.u.ph:s.phone;if(ST.u.pic)s.pic=ST.u.pic;else delete s.pic;
   Object.entries(ST.own).forEach(([k,o])=>{const pc=pcOf(d,k);if(!pc)return;const ids=its(pc);let e=d.enr.find(e=>e.sid===s.id&&e.cid===pc.id);
    if(!e){if(o.gone)return;e={sid:s.id,cid:pc.id,at:o.at||Date.now(),done:{},quiz:{},last:Date.now(),live:true,by:'buy'};d.enr.push(e);
     const no=Math.max(10000,...d.orders.map(x=>+x.no||0))+1;d.orders.unshift({no,sid:s.id,cid:pc.id,amt:+pc.price||0,disc:0,coupon:'',cur:'OMR',paidCur:'USD',st:'paid',at:Date.now(),ref:'AMW'+Math.floor(1e8+Math.random()*9e8),method:'amwal',live:true});
     ev(d,{t:'buy',sid:s.id,cid:pc.id,amt:+pc.price||0});note(d,'order',[`طلب مدفوع جديد #${no} من ${ST.u.n}`,`New paid order #${no} from ${ST.u.n}`],'orders')}
    (o.done||[]).forEach(i=>{const it=ids[i];if(it&&!e.done[it.id]){e.done[it.id]=Date.now();e.last=Date.now();ev(d,{t:'lesson',sid:s.id,cid:pc.id})}});
    Object.entries(o.qz||{}).forEach(([i,sc])=>{const it=ids[+i];if(!it)return;const q=e.quiz[it.id];if(!q||q.best!==sc){e.quiz[it.id]={best:sc,tries:(q?q.tries:0)+1,passed:sc>=70};ev(d,{t:sc>=70?'quiz':'quizf',sid:s.id,cid:pc.id})}});
    if(o.cert&&!d.certs.find(x=>x.no===o.cert.no)&&!d.certs.find(x=>x.sid===s.id&&x.cid===pc.id)){d.certs.push({no:o.cert.no,sid:s.id,cid:pc.id,at:o.cert.at,score:100,st:'issued',auto:true});e.completed=o.cert.at;ev(d,{t:'cert',sid:s.id,cid:pc.id})}});
   wr(d);pull(d);try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(x){}}finally{busy=false}};
  const rerender=()=>{try{renderSec();hdr();if(typeof open!=='undefined'&&open&&open!=='login'){const r=parse(location.hash),res=r&&R[r[0]](r[1],r[2]);if(r&&res!==true){history.replaceState(null,'',ST.u?'#account':'#top');route()}}}catch(e){}};
  const sync=(first)=>{const d=rd();if(!d){BR=null;return}BR=API;if(align(d))wr(d);apply(d);const had=!!ST.u;pull(d);try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(x){}if(had&&!ST.u&&!first){rerender();history.replaceState(null,'','#login');route();lmsg()}else if(!first)rerender()};
  const lmsg=()=>{if(!MSG)return;const m=$i('lg-in')&&$i('lg-in').querySelector('.lg-msg');if(m){m.hidden=false;m.classList.add('bad');m.textContent=MSG}MSG=''};
  const API={on:true,push,
   signup:(n,e,ph,pw)=>{const d=rd();if(!d)return {};const el=e.toLowerCase();if(d.students.some(s=>String(s.email).toLowerCase()===el))return {err:t('هذا البريد مسجّل من قبل. سجّل دخولك بدلاً من ذلك.','This email is already registered. Sign in instead.'),f:'e'};
    if(ph&&d.students.some(s=>dig(s.phone)===ph))return {err:t('رقم الهاتف مسجّل من قبل.','This phone number is already registered.'),f:'ph'};
    const s={id:uidS(),name:[n,n],email:e,phone:'+968 '+ph,country:'OM',city:'مسقط',joined:Date.now(),active:true,pw,site:true};d.students.push(s);ev(d,{t:'signup',sid:s.id,cid:''});if(!d.settings||!d.settings.notif||d.settings.notif.signup!==false)note(d,'signup',[`طالب جديد سجّل: ${n}`,`New student signed up: ${n}`],'students');wr(d);return {sid:s.id}},
   login:(em,dg,pw)=>{const d=rd();if(!d)return {};const el=em.toLowerCase(),s=d.students.find(s=>String(s.email).toLowerCase()===el)||(dg.length===8&&!/@/.test(em)?d.students.find(s=>dig(s.phone)===dg):null);
    if(!s)return {err:t('ما لقينا حساباً بهذا البريد أو الرقم. أنشئ حساباً جديداً.','No account with this email or phone. Create a new account.'),f:'e'};
    if(s.active===false)return {err:t('هذا الحساب موقوف. تواصل مع إتقان.','This account is suspended. Contact Ettqan.'),f:'e'};
    if(s.pw&&String(s.pw).startsWith('sha:'))return {err:t('كلمة المرور غير صحيحة.','Wrong password.'),f:'p'};
    if(s.pw&&s.pw!==pw)return {err:t('كلمة المرور غير صحيحة.','Wrong password.'),f:'p'};
    s.lastLogin=Date.now();ev(d,{t:'login',sid:s.id,cid:''});wr(d);return {u:{n:tx2(s.name,0),e:s.email,ph:dig(s.phone),sid:s.id,...(s.pic?{pic:s.pic}:{})}}},
   ensure:(u,pw)=>{const d=rd();if(!d)return;let s=d.students.find(s=>String(s.email).toLowerCase()===u.e.toLowerCase());if(!s){s={id:uidS(),name:[u.n,u.n],email:u.e,phone:'+968 '+u.ph,country:'OM',city:'مسقط',joined:Date.now()-60*864e5,active:true,pw,site:true};d.students.push(s)}
    if(s.active===false)return t('هذا الحساب موقوف. تواصل مع إتقان.','This account is suspended. Contact Ettqan.');s.lastLogin=Date.now();ev(d,{t:'login',sid:s.id,cid:''});u.sid=s.id;
    if(!d.enr.some(e=>e.sid===s.id))u.fresh=true;wr(d);return ''},
   cert:no=>{const d=rd();if(!d)return null;const x=(d.certs||[]).find(c=>String(c.no).toUpperCase()===no);if(!x)return null;const pc=d.courses.find(c=>c.id===x.cid),s=d.students.find(s=>s.id===x.sid);return {k:pc?keyOf(pc):'',no:x.no,at:x.at,n:s?tx2(s.name,0):'',rev:x.st==='revoked',code:pc?pc.code:''}},
   msg:()=>lmsg()};
  addEventListener('storage',e=>{if(e.key===PK)sync(false)});if(bc)bc.onmessage=()=>sync(false);
  sync(true)}
