
/* ---------- live sync: dashboard <-> Supabase (trial launch) ---------- */
(()=>{const CF=window.ETQ_SB,sb=window.ETQ_SBA=SBC(CF.url,CF.key,'etq-sba'),g=document.getElementById('adm-gate'),$=id=>document.getElementById(id);
 const RATE=2.6,AL={pmp:'pmp',capm:'capm',p6:'p6',rmp:'rmp',pba:'pba','ai-pm':'ai',jira:'jira'};
 const SYNC=['courses','quizzes','instructors','students','enr','orders','certs','ev','notes','tickets','reviews','comments','sresp','carts','leads','wregs','inbox','plans','devices','devLog'];
 const IK={tickets:'ticket',reviews:'review',comments:'comment',sresp:'sresp',carts:'cart',leads:'lead',wregs:'wreg',devLog:'devlog'};
 const rid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const CLEAN={arr:['enr','orders','certs','comments','reviews','gifts','carts','repLog','sresp','tickets','devLog','renewals','simRes','leads','payouts','ev','notes','trash','audit','students'],obj:['plans','devices','devExtra','qstat','inbox']};
 const tx2=(a,i)=>Array.isArray(a)?(a[i]||a[0]||''):String(a||'');
 const its=pc=>(pc.chapters||[]).filter(ch=>!ch.hidden).flatMap(ch=>(ch.items||[]).filter(i=>!i.hidden));
 const T2=(a,e)=>{try{return T(a,e)}catch(x){return a}};
 const say=(m,k)=>{try{toast(m,k)}catch(e){console.warn(m)}};
 simTick=function(){};try{SIMEV=[]}catch(e){}
 let SD=[];
 const dk=ms=>{const x=new Date(ms);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
 buildHist=function(){const N=730,days=[],idx={},t0=new Date();t0.setHours(0,0,0,0);
  for(let i=0;i<N;i++){const d=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-(N-1-i)).getTime(),o={d,rev:0,enr:0,stu:0,comp:0,visits:0,views:0,cart:0,checkout:0,paid:0};days.push(o);idx[dk(d)]=o}
  const at=ms=>ms?idx[dk(+ms)]:null;
  (DB.orders||[]).forEach(o=>{if(o.st!=='paid')return;const x=at(o.at);if(x){x.rev+=(+o.amt||0)-(+o.disc||0);x.paid++}});
  (DB.enr||[]).forEach(e=>{const x=at(e.at);if(x)x.enr++});
  (DB.students||[]).forEach(s=>{const x=at(s.joined);if(x)x.stu++});
  const M={visit:'visits',view:'views',cart:'cart',checkout:'checkout'};SD.forEach(r=>{const x=idx[r.day];if(x&&M[r.k])x[M[r.k]]+=+r.n||0});
  const E=(DB.enr||[]).map(e=>[+e.at||0,+e.completed||0]);days.forEach(x=>{const end=x.d+864e5;let a=0,c=0;E.forEach(([s0,f])=>{if(s0<end){a++;if(f&&f<end)c++}});x.comp=a?+(c/a*100).toFixed(1):0});
  days.forEach(x=>x.rev=Math.round(x.rev*1000)/1000);HIST=days;
  try{HM.forEach(r=>r.fill(0));(DB.ev||[]).forEach(e=>{if(!e.at||e.t==='signup')return;const x=new Date(+e.at);HM[x.getDay()][Math.floor(x.getHours()/2)]++})}catch(e){}};
 prevSeries=function(r){const N=HIST.length;if(r!=='m12'){const n=r==='d7'?7:30;return HIST.slice(N-2*n,N-n)}const out=[],end=new Date(HIST[N-1].d);
  for(let m=23;m>=12;m--){const a=new Date(end.getFullYear(),end.getMonth()-m,1).getTime(),b=new Date(end.getFullYear(),end.getMonth()-m+1,1).getTime();out.push(agg(HIST.filter(x=>x.d>=a&&x.d<b),a))}return out};
 window.ETQ_TREND=c=>{const now=new Date(),out=[];for(let m=11;m>=0;m--){const a=new Date(now.getFullYear(),now.getMonth()-m,1).getTime(),b=new Date(now.getFullYear(),now.getMonth()-m+1,1).getTime();out.push((DB.enr||[]).filter(e=>e.cid===c.id&&e.at>=a&&e.at<b).length)}return out};
 let ONLINE=[],ONL=[],PCOLS='id,seen,doing,email,nm:data->name';window.ETQ_LIVENOW=()=>ONLINE.length;window.ETQ_ONLINE=()=>ONL.slice();
 const lnl=()=>{let S=[];try{S=DB.students||[]}catch(e){}if(!ONL.length)return `<p class="lnl-e">${T2('ما فيه أحد فاتح الموقع الحين.','Nobody has the site open right now.')}</p>`;
  return ONL.map(o=>{const st=S.find(x=>x.id===o.id),nm=(st?(Array.isArray(st.name)?st.name[0]:st.name)||st.email:'')||o.nm||o.id;const ago=Math.max(0,Math.round((Date.now()-o.seen)/1000));
   return `<button class="lnl-r" data-go="student/${o.id}"><i class="lnl-d"></i><span class="lnl-t"><b>${esc(nm)}</b><small>${esc(o.doing||T2('فاتح الموقع','On the site'))}</small></span><em>${ago<20?T2('الحين','now'):T2(`قبل ${ago} ث`,`${ago}s ago`)}</em></button>`}).join('')};
 window.ETQ_LNL=lnl;
 const presence=async()=>{if(document.hidden)return;let r=await sb.sel('students','select='+PCOLS+'&seen=gt.'+(Date.now()-75000)+'&order=seen.desc');
  if(!r.ok&&PCOLS!=='id,seen'&&(r.status===400||r.status===404)){PCOLS='id,seen,email,nm:data->name';r=await sb.sel('students','select='+PCOLS+'&seen=gt.'+(Date.now()-75000)+'&order=seen.desc')}if(!r.ok)return;
  ONL=r.data.map(x=>({id:x.id,seen:+x.seen,doing:x.doing||'',nm:(Array.isArray(x.nm)?x.nm[0]:x.nm)||x.email||''}));ONLINE=ONL.map(x=>x.id).sort();
  try{const el=document.getElementById('lnow');if(el)el.textContent=ONLINE.length;const l=document.getElementById('lnl');if(l)l.innerHTML=lnl()}catch(e){}};
 notifyStu=function(sid,text){if(!sid)return;DB.inbox=DB.inbox||{};(DB.inbox[sid]=DB.inbox[sid]||[]).unshift({id:rid('ib'),text,at:Date.now(),read:false})};
 /* ---------- what the public site may read ---------- */
 const pubOf=d=>{const st=d.settings||{},sn=id=>{const s=(d.students||[]).find(x=>x.id===id);return s?tx2(s.name,0).split(/\s+/)[0]:''};
  return {rate:+(st.rates&&st.rates.USD)||RATE,rates:st.rates||{},fxAt:st.fxAt||0,
   pages:(d.pages||[]).filter(p=>!p.sys&&p.visible&&p.slug).map(p=>({slug:p.slug,title:p.title,body:p.body,menu:!!p.menu})),
   bundles:(d.bundles||[]).filter(b=>b.on&&Array.isArray(b.cids)&&b.cids.length>1).map(b=>({id:b.id,title:b.title,cids:b.cids,price:+b.price||0})),
   webinars:(d.webinars||[]).filter(w=>w.on).map(w=>({id:w.id,title:w.title,desc:w.desc,at:+w.at,dur:+w.dur||60,price:+w.price||0,seats:+w.seats||0,taken:(d.wregs||[]).filter(r=>r.wid===w.id).length,mode:w.mode||'online',host:w.host||'',learn:w.learn||'',img:typeof w.img==='string'&&w.img.startsWith('data:')?w.id+':'+w.img.length:''})),
   surveys:(d.surveys||[]).filter(v=>v.on).map(v=>({id:v.id,name:v.name,cids:v.cids,trig:v.trig,qs:v.qs})),
   reviews:(d.reviews||[]).filter(r=>r.st==='ok').map(r=>({cid:r.cid,n:sn(r.sid),stars:+r.stars||5,text:r.text,at:r.at})),
   cert:(()=>{const c=certPub(d),ids=Object.keys(c.tpls);return ids.length?{on:true,v:ids.map(id=>id+':'+c.tpls[id].img.length+':'+cj(c.tpls[id].y)+c.tpls[id].color).join('|')}:{on:false}})()}};
 const certPub=d=>{const used=new Set((d.courses||[]).map(c=>c.tpl)),tpls={};(d.tpls||[]).forEach(t=>{if(used.has(t.id)&&typeof t.img==='string'&&t.img.startsWith('data:'))tpls[t.id]={img:t.img,color:t.color||'#202940',y:t.y||{name:47,course:61,date:76}}});return {tpls}};
 /* ---------- rows <-> platform objects ---------- */
 const evId=e=>e._id||('x'+Math.round(+e.at||0)+'_'+(e.t||'')+'_'+(e.sid||'')+'_'+(e.cid||''));
 const rowsOf=d=>{const R={content:{},students:{},enrollments:{},orders:{},certs:{},events:{},notes:{},items:{},devices:{}};
  Object.entries(d.devices||{}).forEach(([sid,l])=>(Array.isArray(l)?l:[]).forEach(dv=>{if(!dv||!dv.did)return;const id=sid+'_'+dv.did;R.devices[id]={id,sid,did:dv.did,data:{name:dv.name||'',os:dv.os||'',br:dv.br||'',type:dv.type||'desktop',city:dv.city||''},first:Math.round(+dv.at||Date.now()),last:Math.round(+dv.last||Date.now())}}));
  (d.courses||[]).forEach(pc=>{const med={};const pub={...pc,chapters:(pc.chapters||[]).map(ch=>({...ch,items:(ch.items||[]).map(it=>{const v=String(it.vimeo||'').trim();if(v)med[it.id]=v;const x={...it};delete x.vimeo;return x})}))};
   R.content['c:'+pc.id]={id:'c:'+pc.id,pub:true,data:pub};R.content['cm:'+pc.id]={id:'cm:'+pc.id,pub:false,data:med}});
  R.content['m:quizzes']={id:'m:quizzes',pub:false,data:d.quizzes||[]};
  R.content['m:qt']={id:'m:qt',pub:true,data:Object.fromEntries((d.quizzes||[]).map(q=>[q.id,tx2(q.title,1)]))};
  R.content['m:qz']={id:'m:qz',pub:true,data:Object.fromEntries((d.quizzes||[]).map(q=>[q.id,{title:q.title,pass:q.pass,qs:(q.qs||[]).map(x=>({t:x.t,o:x.o}))}]))};
  R.content['m:instructors']={id:'m:instructors',pub:true,data:d.instructors||[]};
  const rest={};Object.keys(d).forEach(k=>{if(!SYNC.includes(k))rest[k]=d[k]});R.content['m:admin']={id:'m:admin',pub:false,data:rest};
  const PL={};Object.values(d.plans||{}).forEach(p=>{const pc=(d.courses||[]).find(c=>c.id===p.cid);if(!pc||!p.sid)return;(PL[p.sid]=PL[p.sid]||{})[pc.site||('p'+pc.id)]={start:p.start,exam:p.exam,days:[...(p.days||[])].sort(),mins:+p.mins||60}});
  Object.entries(IK).forEach(([k,kind])=>(d[k]||[]).forEach(x=>{if(!x||typeof x!=='object')return;if(!x.id)x.id=rid(kind.slice(0,2));R.items[x.id]={id:x.id,kind,sid:x.sid||null,cid:x.cid||null,at:Math.round(+x.at||Date.now()),data:x}}));
  Object.entries(d.inbox||{}).forEach(([sid,l])=>(l||[]).forEach(m=>{if(!m.id)m.id=rid('ib');R.items[m.id]={id:m.id,kind:'inbox',sid,cid:null,at:Math.round(+m.at||Date.now()),data:{...m,sid}}}));
  R.content['m:pub']={id:'m:pub',pub:true,data:pubOf(d)};
  R.content['m:cert']={id:'m:cert',pub:true,data:certPub(d)};
  R.content['m:wimg']={id:'m:wimg',pub:true,data:Object.fromEntries((d.webinars||[]).filter(w=>w.on&&typeof w.img==='string'&&w.img.startsWith('data:')).map(w=>[w.id,w.img]))};
  (d.students||[]).forEach(s=>{const x={...s};delete x.pw;delete x._seen;if(d.plans)x.plan=PL[s.id]||{};R.students[s.id]={id:s.id,email:String(s.email||'').trim()||(s.id+'@no-email.local'),active:s.active!==false,data:x}});
  (d.enr||[]).forEach(e=>{const id=e.sid+'|'+e.cid;R.enrollments[id]={id,sid:e.sid,cid:e.cid,data:e}});
  (d.orders||[]).forEach(o=>R.orders[String(o.no)]={id:String(o.no),sid:o.sid||null,data:o});
  (d.certs||[]).forEach(c=>R.certs[c.no]={id:c.no,sid:c.sid||null,cid:c.cid||null,data:c});
  (d.ev||[]).forEach(e=>{const id=evId(e),x={...e};delete x._id;delete x.fresh;R.events[id]={id,sid:e.sid||null,at:Math.round(+e.at||Date.now()),data:x}});
  (d.notes||[]).forEach(n=>R.notes[n.id]={id:n.id,at:Math.round(+n.at||Date.now()),data:n});
  return R};
 const cj=v=>v===undefined?'null':v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(x=>x===undefined?'null':cj(x)).join(',')+']':'{'+Object.keys(v).filter(k=>v[k]!==undefined&&typeof v[k]!=='function').sort().map(k=>JSON.stringify(k)+':'+cj(v[k])).join(',')+'}';
 const ser=R=>{const o={};Object.keys(R).forEach(t=>{o[t]={};Object.entries(R[t]).forEach(([id,r])=>o[t][id]=cj(r))});return o};
 const remoteRows=X=>{const R={content:{},students:{},enrollments:{},orders:{},certs:{},events:{},notes:{},items:{},devices:{}};(X.devices||[]).forEach(r=>R.devices[r.id]={id:r.id,sid:r.sid,did:r.did,data:r.data,first:+r.first,last:+r.last});(X.items||[]).forEach(r=>R.items[r.id]={id:r.id,kind:r.kind,sid:r.sid,cid:r.cid,at:+r.at,data:r.data});
  X.content.forEach(r=>R.content[r.id]={id:r.id,pub:r.pub,data:r.data});X.students.forEach(r=>R.students[r.id]={id:r.id,email:r.email,active:r.active,data:r.data});
  X.enr.forEach(r=>R.enrollments[r.id]={id:r.id,sid:r.sid,cid:r.cid,data:r.data});X.orders.forEach(r=>R.orders[r.id]={id:r.id,sid:r.sid,data:r.data});
  X.certs.forEach(r=>R.certs[r.id]={id:r.id,sid:r.sid,cid:r.cid,data:r.data});X.ev.forEach(r=>R.events[r.id]={id:r.id,sid:r.sid,at:+r.at,data:r.data});X.notes.forEach(r=>R.notes[r.id]={id:r.id,at:+r.at,data:r.data});return R};
 let SNAP=null;
 /* ---------- read everything ---------- */
 const all=async(t,q)=>{let out=[],from=0;for(;;){const r=await sb.sel(t,q+'&limit=1000&offset='+from);if(!r.ok)throw r;out=out.concat(r.data);if(r.data.length<1000)return out;from+=1000}};
 const fetchAll=async()=>{const [content,students,enr,orders,certs,items,ev,notes,sd,devices]=await Promise.all([all('content','select=id,pub,data'),all('students','select=id,email,active,data'),all('enrollments','select=id,sid,cid,data'),all('orders','select=id,sid,data'),all('certs','select=id,sid,cid,data'),all('items','select=id,kind,sid,cid,at,data').then(x=>{window.ETQ_NOITEMS=false;return x},r=>{if(r&&(r.status===404||r.status===400)){window.ETQ_NOITEMS=true;return []}throw r}),sb.sel('events','select=id,sid,at,data&order=at.desc&limit=400').then(r=>{if(!r.ok)throw r;return r.data}),sb.sel('notes','select=id,at,data&order=at.desc&limit=60').then(r=>{if(!r.ok)throw r;return r.data}),sb.sel('stats_daily','select=day,k,n&order=day.desc&limit=3000').then(r=>r.ok?r.data:[]),all('devices','select=id,sid,did,data,first,last').then(x=>{window.ETQ_NODEV=false;return x},r=>{if(r&&(r.status===404||r.status===400)){window.ETQ_NODEV=true;return []}throw r})]);
  return {content,students,enr,orders,certs,items,ev,notes,sd,devices}};
 const merge=(base,X)=>{const d=base,cm=Object.fromEntries(X.content.map(r=>[r.id,r.data]));
  if(cm['m:admin'])Object.assign(d,cm['m:admin']);
  const cs=X.content.filter(r=>r.id.startsWith('c:')).map(r=>{const m=cm['cm:'+r.data.id];if(!m||typeof m!=='object')return r.data;return {...r.data,chapters:(r.data.chapters||[]).map(ch=>({...ch,items:(ch.items||[]).map(it=>m[it.id]?{...it,vimeo:m[it.id]}:it)}))}});if(cs.length)d.courses=cs.sort((a,b)=>(d.courses.findIndex(c=>c.id===a.id)+1||999)-(d.courses.findIndex(c=>c.id===b.id)+1||999));
  if(cm['m:quizzes'])d.quizzes=cm['m:quizzes'];if(cm['m:instructors'])d.instructors=cm['m:instructors'];
  d.students=X.students.map(r=>({...r.data,id:r.id,email:r.email,active:r.active}));
  d.enr=X.enr.map(r=>({done:{},quiz:{},...r.data,sid:r.sid,cid:r.cid}));
  d.orders=X.orders.map(r=>r.data).sort((a,b)=>(+b.no||0)-(+a.no||0));
  d.certs=X.certs.map(r=>({...r.data,no:r.id}));
  d.ev=X.ev.map(r=>({...r.data,at:+r.data.at||r.at,_id:r.id})).sort((a,b)=>a.at-b.at);
  d.notes=X.notes.map(r=>({...r.data,id:r.id})).sort((a,b)=>b.at-a.at);
  {const by={};(X.items||[]).forEach(r=>(by[r.kind]=by[r.kind]||[]).push({...r.data,id:r.id}));Object.entries(IK).forEach(([k,kind])=>d[k]=(by[kind]||[]).sort((a,b)=>(+b.at||0)-(+a.at||0)));(d.tickets||[]).forEach(t=>{if(!TKP[t.pri])t.pri='mid';if(t.cat==='cert')t.cat='pdu';if(!TKC[t.cat])t.cat='other';if(!TKS[t.st])t.st='open';if(!Array.isArray(t.msgs)||!t.msgs.length)t.msgs=[{by:'s',t:['',''],at:+t.at||Date.now()}];if(!t.upd)t.upd=+t.at||Date.now();if(t.subj==null)t.subj=['',''];});
   d.devices={};(X.devices||[]).forEach(r=>{const x=r.data||{};(d.devices[r.sid]=d.devices[r.sid]||[]).push({id:r.did,did:r.did,name:x.name||'',os:x.os||'',br:x.br||'',type:x.type||'desktop',city:x.city||'',at:+r.first,last:+r.last})});Object.values(d.devices).forEach(l=>l.sort((a,b)=>b.last-a.last));
   d.inbox={};(by.inbox||[]).sort((a,b)=>b.at-a.at).forEach(m=>{const sid=m.sid;const x={...m};delete x.sid;(d.inbox[sid]=d.inbox[sid]||[]).push(x)})}
  d.plans={};d.students.forEach(s=>{const P=s.plan&&typeof s.plan==='object'?s.plan:{};Object.entries(P).forEach(([k,p])=>{const pc=d.courses.find(c=>(c.site||('p'+c.id))===k);if(!pc||!p||!p.exam||!Array.isArray(p.days))return;
   const days=p.days.map(Number).filter(x=>x>=0&&x<7),mins=+p.mins||60;let items=[];try{items=genPlan(d,s.id,pc.id,fromIso(p.start||isoD(Date.now())),fromIso(p.exam),days,mins,false).items}catch(e){}
   d.plans[s.id+'|'+pc.id]={sid:s.id,cid:pc.id,start:p.start||isoD(Date.now()),exam:p.exam,days,mins,items,at:+p.at||Date.now(),bot:false,site:true}})});
  (d.gifts||[]).forEach(g=>{if(g.st!=='sent')return;const e=d.enr.find(e=>e.gift===g.id&&e.cid===g.cid);if(e){g.st='red';g.redSid=e.sid;g.redAt=e.at}});
  {const SC=x=>String(x??'').replace(/[<>"'`&\\]/g,'').trim().slice(0,32);(d.courses||[]).forEach(c=>c.code=SC(c.code));(d.coupons||[]).forEach(c=>c.code=SC(c.code));(d.gifts||[]).forEach(g=>g.code=SC(g.code))}
  (d.coupons||[]).forEach(cp=>{cp.used=d.orders.filter(o=>o.st==='paid'&&String(o.coupon||'').toUpperCase()===String(cp.code).toUpperCase()).length});
  d.courses.forEach(pc=>{const n=d.enr.filter(e=>e.cid===pc.id).length;pc.stats=Object.assign({stu:0,comp:0,rat:0},pc.stats||{},{stu:n,comp:d.enr.filter(e=>e.cid===pc.id&&e.completed).length})});
  return d};
 /* ---------- first run: take the real courses from the site, drop the sample people ---------- */
 const firstRun=d=>{CLEAN.arr.forEach(k=>{if(Array.isArray(d[k]))d[k]=[]});CLEAN.obj.forEach(k=>{if(d[k]&&typeof d[k]==='object')d[k]={}});
  (d.cohorts||[]).forEach(c=>c.sids=[]);(d.coupons||[]).forEach(c=>c.used=0);(d.bundles||[]).forEach(b=>b.sold=0);if(d.ref)['codes','uses','credit','members'].forEach(k=>{const v=d.ref[k];if(Array.isArray(v))d.ref[k]=[];else if(v&&typeof v==='object')d.ref[k]={};else if(typeof v==='number')d.ref[k]=0});
  const SC=(window.ETQ_SITE_C||[]).filter(c=>!c.soon),keep=[];
  SC.forEach(c=>{let pc=d.courses.find(x=>x.site===c.k)||d.courses.find(x=>x.badge===AL[c.k]&&!x.site&&!keep.includes(x));
   if(!pc){pc={id:'c'+c.k.replace(/\W/g,''),badge:AL[c.k],img:null,ins:'i1',photo:'t1',level:['متوسط','Intermediate'],lang:['العربية والإنجليزية','Arabic and English'],cert:true,tpl:'tp1',learn:[]};d.courses.push(pc)}
   keep.push(pc);Object.assign(pc,{ins:c.ins||'i1',site:c.k,code:c.code,title:[c.t[0],c.t[1]],desc:[c.d[0],c.d[1]],learn:(c.l||[]).map(x=>[x[0],x[1]]),price:Math.round(c.price/RATE*1000)/1000,status:'pub',stats:{stu:0,comp:0,rat:0}});
   pc.chapters=c.cur.map(([s,n],si)=>({id:`${pc.id}h${si}`,title:[s,s],items:Array.from({length:n},(_,j)=>{const tt=(c.lt&&c.lt[si]&&c.lt[si][j])||`Lesson ${j+1}`;return {id:`${pc.id}r${si}_${j}`,type:'lesson',title:[tt,tt],dur:Math.max(5,Math.round(c.h*60/c.lec)),preview:si===0&&j===0,hidden:false,vimeo:''}})}))});
  if(keep.length){d.courses=keep;const ids=new Set(keep.map(c=>c.id));d.quizzes=(d.quizzes||[]).filter(q=>ids.has(q.cid));(d.cohorts||[]).forEach(c=>{if(!ids.has(c.cid))c.cid=keep[0].id});(d.bundles||[]).forEach(b=>b.cids=(b.cids||[]).filter(x=>ids.has(x)))}
  d.siteSync=3;d.liveSince=Date.now();return d};
 /* remove every sample record that came with the demo dashboard (keeps anything you added) */
 const clean2=d=>{let S;try{S=seed()}catch(e){return d}const key=x=>x&&(x.id||x.code||x.no);
  ['coupons','cohorts','gifts','carts','bundles','camps','leads','tickets','sresp','simRes','repLog','changes','renewals','payouts','trash','asess','alog','audit','devLog','comments','reviews'].forEach(k=>{
   if(!Array.isArray(d[k])||!Array.isArray(S[k]))return;const ids=new Set(S[k].map(key));d[k]=d[k].filter(x=>!ids.has(key(x)))});
  if(Array.isArray(d.admins)){const me=d.admins.find(a=>a.me)||d.admins[0];d.admins=d.admins.filter(a=>a===me||!(S.admins||[]).some(x=>x.id===a.id));if(me&&sb.email)me.email=sb.email}
  const SC=window.ETQ_SITE_C||[],sj=x=>JSON.stringify(x);
  (d.courses||[]).forEach(pc=>{const c=SC.find(x=>x.k===pc.site);if(!c)return;
   if(pc.ins!==(c.ins||'i1')&&(S.instructors||[]).some(x=>x.id===pc.ins))pc.ins=c.ins||'i1';
   if(!pc.learn||!pc.learn.length||(S.courses||[]).some(x=>sj(x.learn)===sj(pc.learn)))pc.learn=(c.l||[]).map(x=>[x[0],x[1]]);
   if((S.courses||[]).some(x=>sj(x.lang)===sj(pc.lang)))pc.lang=['العربية والإنجليزية','Arabic and English']});
  if(Array.isArray(d.instructors)){const used=new Set((d.courses||[]).map(c=>c.ins));d.instructors=d.instructors.filter(i=>used.has(i.id)||!(S.instructors||[]).some(x=>x.id===i.id))}
  if(d.mail&&Array.isArray(d.mail.log))d.mail.log=[];if(d.bot&&Array.isArray(d.bot.logs))d.bot.logs=[];if(d.fun)Object.keys(d.fun).forEach(k=>d.fun[k]=0);
  (d.sims||[]).forEach(x=>{if(x.stats)x.stats={}});d.qstat={};d.liveClean=2;return d};
 geoCounts=function(){const base={},city={},CM={'مسقط':'muscat','صحار':'sohar','صلالة':'salalah','نزوى':'nizwa'};(DB.students||[]).forEach(s=>{const c=s.country||'OM';base[c]=(base[c]||0)+1;const ct=CM[s.city]||s.city;if(ct)city[ct]=(city[ct]||0)+1});if(!Object.keys(base).length)base.OM=0;return {base,city}};
 /* ---------- gifts: always free, given by Ettqan staff ---------- */
 ACT.gfAdd=()=>modal(T("إهداء جديد","New gift"),[{k:"cid",l:T("الدورة","Course"),t:"select",o:crsOpts().filter(([id])=>cc(id).status==="pub")},[{k:"tna",l:T("اسم المُهدى إليه","Recipient's name")},{k:"tem",l:T("بريده","Their email"),t:"email",dir:"ltr"}],{k:"msg",l:T("رسالة الإهداء (اختياري)","Gift message (optional)"),t:"textarea",rows:3,req:false},{k:"send",l:T("تاريخ الإهداء","Gift date"),t:"date",v:isoD(Date.now())}],T("إنشاء الإهداء","Create gift"),v=>{
  const em=String(v.tem||'').trim(),nm=String(v.tna||'').trim(),c=course(v.cid);
  if(!nm){toast(T("اكتب اسم المُهدى إليه","Enter the recipient's name"),"bad");return false}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast(T("البريد الإلكتروني غير صحيح","The email address is not valid"),"bad");return false}
  const st=DB.students.find(s=>String(s.email).toLowerCase()===em.toLowerCase());
  if(st&&DB.enr.some(e=>e.sid===st.id&&e.cid===v.cid)){toast(T("هذا الشخص مشترك في الدورة من قبل","This person is already enrolled in the course"),"bad");return false}
  if((DB.gifts||[]).some(g=>g.cid===v.cid&&String(g.to.email).toLowerCase()===em.toLowerCase()&&(g.st==="sent"||g.st==="red")&&gSt(g)!=="exp")){toast(T("فيه إهداء لنفس الدورة ونفس البريد من قبل","There is already a gift of this course to this email"),"bad");return false}
  const g={id:uid("g"),code:gCode(),cid:v.cid,from:"",to:{name:[nm,nm],email:em},msg:[v.msg||"",v.msg||""],at:Date.now(),send:v.send||isoD(Date.now()),st:"sent",amt:0,orderNo:null};
  DB.gifts=DB.gifts||[];DB.gifts.unshift(g);save();
  toast(gSt(g)==="sched"?T(`أُنشئ الإهداء، ويظهر لـ ${nm} من ${dfmt(fromIso(g.send))}`,`Gift created. ${nm} gets it from ${dfmt(fromIso(g.send))}`):T(`أُنشئ الإهداء. تنفتح الدورة لـ ${nm} أول ما يدخل بإيميله`,`Gift created. The course opens for ${nm} when they sign in with this email`));render()},{intro:T("الإهداء مجاني من إتقان. أول ما يسجّل الشخص أو يدخل الموقع بنفس البريد، تنفتح له الدورة وتطلع له بطاقة فيها رسالتك.","Gifts are free from Ettqan. When the person signs up or signs in with this email, the course opens and they see a card with your message.")});
 {const _c=ACT.gfCancel;ACT.gfCancel=id=>{const g=gift(id);if(g&&g.amt)return _c(id);
  confirmM(T("إلغاء الإهداء","Cancel gift"),g.st==="red"?T("الدورة مفتوحة له من قبل وتبقى مفتوحة. الإلغاء بس يشيل الإهداء من القائمة النشطة.","The course is already open for them and stays open. Cancelling only marks the gift as cancelled."):T(`ما راح تنفتح الدورة لـ ${tx(g.to.name)} لو دخل بإيميله.`,`The course will not open for ${tx(g.to.name)} when they sign in.`),T("إلغاء الإهداء","Cancel gift"),()=>{g.st="cancel";save();toast(T("أُلغي الإهداء","Gift cancelled"));render()})}}
 /* ---------- write changes ---------- */
 let timer=null,flight=null,dirty=false,failN=0;
 const push=async()=>{if(!SNAP)return;const R=rowsOf(DB),S=ser(R),plan=[];
  Object.keys(R).forEach(t=>{const up=[],del=[];Object.entries(S[t]).forEach(([id,j])=>{if(SNAP[t][id]!==j)up.push(R[t][id])});
   if(t!=='events')Object.keys(SNAP[t]).forEach(id=>{if(!(id in S[t]))del.push(id)});if(up.length||del.length)plan.push([t,up,del])});
  if(!plan.length)return;
  const order=['content','students','enrollments','orders','certs','events','notes'];plan.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
  let bad=null;
  for(const [t,up,del] of plan){if((t==='items'&&window.ETQ_NOITEMS)||(t==='devices'&&window.ETQ_NODEV)){up.forEach(x=>SNAP[t][x.id]=S[t][x.id]);continue}for(let i=0;i<up.length;i+=200){const r=await sb.ups(t,up.slice(i,i+200));if(!r.ok){bad=r;break}up.slice(i,i+200).forEach(x=>SNAP[t][x.id]=S[t][x.id])}
   if(bad)break;for(let i=0;i<del.length;i+=100){const ids=del.slice(i,i+100);const r=await sb.del(t,'id=in.('+ids.map(x=>'"'+String(x).replace(/"/g,'\\"')+'"').map(sb.enc).join(',')+')');if(!r.ok){bad=r;break}ids.forEach(x=>delete SNAP[t][x])}if(bad)break}
  if(bad){failN++;const m=bad.status===0?T2('ما قدرنا نحفظ على الخادم، تأكد من الإنترنت. بنحاول مرة ثانية.','Could not save to the server. Check your connection. We will retry.'):bad.err==='23505'?T2('ما انحفظ التغيير: البريد الإلكتروني مستخدم لطالب ثاني.','Not saved: the email is already used by another student.'):bad.status===401||bad.status===403||bad.err==='42501'?T2('انتهت جلستك أو ما عندك صلاحية. سجّل دخولك مرة ثانية.','Your session ended or lacks permission. Sign in again.'):T2('ما انحفظ التغيير على الخادم: ','Not saved to the server: ')+(bad.msg||bad.err);
   say(m,'bad');if(bad.err==='23505'||bad.err==='22P02'){await pull(true)}else if(failN<6)setTimeout(queue,4000*failN)}else failN=0};
 const queue=()=>{dirty=true;clearTimeout(timer);timer=setTimeout(run,700)};
 const run=()=>{timer=null;if(flight)return flight.then(()=>{if(dirty)run()});dirty=false;flight=push().catch(e=>{console.error(e)}).finally(()=>{flight=null;if(dirty)queue()})};
 /* ---------- read changes made on the site ---------- */
 let pulling=false;
 let LSIG='',LFULL=0;
 const pull=async(force)=>{if(pulling||flight||dirty||timer&&!force)return;pulling=true;try{
   /* skip the full download when nothing changed (checked with one small call); still refresh visit counters, and do a full pull every 5 minutes */
   let sig='';if(!force){const g=await sb.rpc('admin_sig',{});if(g.ok&&typeof g.data==='string')sig=g.data;
    if(sig&&sig===LSIG&&Date.now()-LFULL<300000){const r=await sb.sel('stats_daily','select=day,k,n&order=day.desc&limit=3000');if(r.ok&&cj(r.data)!==cj(SD)){SD=r.data;try{buildHist();syncRender()}catch(e){}}return}}
   const X=await fetchAll();if(sig){LSIG=sig;LFULL=Date.now()}else if(force){LSIG='';}const S=ser(remoteRows(X)),sdc=cj(X.sd)!==cj(SD);SD=X.sd;
   if(!force&&cj(S)===cj(SNAP)){if(sdc){try{buildHist();syncRender()}catch(e){}}return}const d=merge(JSON.parse(JSON.stringify(DB)),X);
   if(flight||dirty)return;
   SNAP=S;try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}syncIn()}catch(e){console.error('pull',e);if(e&&e.status===401){out()}}finally{pulling=false}};
 /* ---------- start ---------- */
 const start=async()=>{try{sessionStorage.removeItem('etq-adm-rl')}catch(e){}$('ag-wt').textContent='جارٍ تحميل البيانات...';
  let X;try{X=await fetchAll();SD=X.sd}catch(e){return fail(e.status===0?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.':'صار خطأ في تحميل البيانات: '+(e.msg||e.err||''))}
  const fresh=!X.content.some(r=>r.id==='m:admin');let d=JSON.parse(JSON.stringify(DB));if(fresh)d=firstRun(d);d=merge(d,X);if(d.liveClean!==2)clean2(d);
  if(fresh){d.courses.forEach(pc=>pc.stats={stu:0,comp:0,rat:0})}
  try{d=repair(ext(d))}catch(e){console.error(e)}
  DB=d;try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}
  SNAP=ser(remoteRows(X));
  try{buildHist()}catch(e){}try{render()}catch(e){console.error(e)}
  {const _sv=save;save=function(silent){const r=_sv.apply(this,arguments);try{queue()}catch(e){}return r}}
  if(fresh)await push();else queue();
  g.remove();document.documentElement.style.overflow='';
  setInterval(()=>{if(!document.hidden)pull(false)},15000);presence();setInterval(presence,10000);addEventListener('focus',()=>pull(false));
  window.ETQ_LIVE={pull:()=>pull(true),push:()=>run(),get snap(){return SNAP},get st(){return {pulling,flight:!!flight,dirty,timer:!!timer}}}};
 /* cached data from an earlier admin session is wiped once, with one reload; the flag stops a reload loop because the board writes fresh sample data on every boot */
 const purge=()=>{let had=false,done=false;try{done=sessionStorage.getItem('etq-adm-rl')==='1';had=!!localStorage.getItem(KEY);localStorage.removeItem(KEY)}catch(e){}if(had&&!done){try{sessionStorage.setItem('etq-adm-rl','1')}catch(e){}location.reload();return true}return false};
 const go=()=>start().catch(e=>{console.error(e);if($('ag-w'))fail('صار خطأ أثناء فتح اللوحة. أعد تحميل الصفحة، ولو تكرر أرسل لنا صورة الشاشة.')});
 const fail=m=>{$('ag-w').hidden=true;$('ag-f').hidden=false;$('ag-er').textContent=m};
 const out=()=>{sb.signOut();try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
 /* only accounts listed as admins get to the code step; every admin must pass it */
 const pre=async()=>{const r=await sb.rpc('admin_status');if(!r.ok)return r.status===0?'net':r.status===401?'out':'ok';return r.data&&r.data.member?'ok':'no'};
 const MFAERR='تعذّر تشغيل التحقق الثنائي. أعد تحميل الصفحة، ولو تكرر تواصل مع الدعم الفني.';
 const mfa=async()=>{const p=await pre();if(p!=='ok')return p;return window.ETQ_MFA?window.ETQ_MFA.gate():'err'};
 const check=async()=>{const r=await sb.rpc('is_admin');if(!r.ok)return r.status===0?'net':'no';return r.data===true?'ok':'no'};
 addEventListener('click',e=>{const b=e.target.closest('[data-a="signOut"],[data-a="toStudent"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.dataset.a==='signOut')out();else location.href='../'},true);
 try{$('ag-logo').src=LOGO_W}catch(e){$('ag-logo').remove()}
 $('ag-f').addEventListener('submit',async e=>{e.preventDefault();const er=$('ag-er'),b=$('ag-b'),em=$('ag-e').value.trim(),pw=$('ag-p').value;
  if(!em||!pw){er.textContent='أدخل البريد وكلمة المرور.';return}b.disabled=true;b.textContent='لحظة...';er.textContent='';
  const r=await sb.signIn(em,pw);b.disabled=false;b.textContent='دخول';
  if(!r.ok){er.textContent=r.status===0?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت.':r.err==='invalid_credentials'||r.err==='invalid_grant'?'البريد أو كلمة المرور غير صحيحة.':r.err==='over_request_rate_limit'?'محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.':'تعذّر الدخول: '+(r.msg||r.err);$('ag-p').select();return}
  const m=await mfa();if(m==='out'){sb.signOut();$('ag-p').value='';return}if(m==='net'){er.textContent='ما قدرنا نتصل بالخادم. تأكد من الإنترنت.';return}if(m==='no'){sb.signOut();er.textContent='هذا الحساب ما له صلاحية دخول اللوحة.';return}if(m==='err'){sb.signOut();er.textContent=MFAERR;return}
  const c=await check();if(c!=='ok'){sb.signOut();er.textContent=c==='net'?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت.':'هذا الحساب ما له صلاحية دخول اللوحة.';return}
  $('ag-f').hidden=true;$('ag-w').hidden=false;go()});
 (async()=>{try{localStorage.removeItem('etq-adm')}catch(e){}
  if(!sb.ses){if(purge())return;fail('');$('ag-e').focus();return}
  const m=await mfa();if(m==='out'||m==='no'){sb.signOut();if(purge())return;fail('');$('ag-e').focus();return}if(m==='net'){fail('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.');return}if(m==='err'){sb.signOut();if(purge())return;fail(MFAERR);return}
  const c=await check();if(c==='ok')return go();if(c==='no'){sb.signOut();if(purge())return;}fail(c==='net'?'ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.':'');$('ag-e').focus()})();
})();

