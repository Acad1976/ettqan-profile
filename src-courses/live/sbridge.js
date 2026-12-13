 /* ---------- live bridge: site <-> Supabase (trial launch) ---------- */
 {const CF=window.ETQ_SB;if(CF&&CF.url&&window.SBC){
  const RATE=2.6,sb=SBC(CF.url,CF.key,'etq-sb'),CK='etq-sbc';
  const BASE=JSON.parse(JSON.stringify(C.filter(c=>!c.soon)));
  const tx2=(a,i)=>Array.isArray(a)?(a[i]||a[0]||''):String(a||'');
  const its=pc=>(pc.chapters||[]).filter(ch=>!ch.hidden).flatMap(ch=>(ch.items||[]).filter(i=>!i.hidden));
  const keyOf=pc=>pc.site||('p'+pc.id);
  const dig=p=>String(p||'').replace(/\D/g,'').slice(-8);
  const cut=s=>{s=String(s||'');return s.length>150?s.slice(0,147).replace(/\s+\S*$/,'')+'...':s};
  let D=null,ME=null,MY={enr:[],orders:[],certs:[]},MSG='',REC=false,ONLINE=true;
  try{D=JSON.parse(localStorage.getItem(CK))}catch(e){}
  const pcOf=k=>D&&D.courses.find(pc=>keyOf(pc)===k);
  const QM='\u2063',itT=it=>{if(it.type!=='quiz')return tx2(it.title,1);const q=D.qz&&D.qz[it.quiz];return String((q&&tx2(q.title,1))||(D.qt&&D.qt[it.quiz])||tx2(it.title,1)||'Quiz')+QM};
  /* dashboard -> site: courses (same rules as the local demo bridge) */
  const apply=()=>{if(!D||!D.courses||!D.courses.length)return;const seen=new Set();
   D.courses.forEach(pc=>{const k=keyOf(pc);seen.add(k);let c=BY[k];const b=BASE.find(x=>x.k===k);
    const list=its(pc),cur=[],lt=[];(pc.chapters||[]).filter(ch=>!ch.hidden).forEach(ch=>{const v=(ch.items||[]).filter(i=>!i.hidden);if(!v.length)return;cur.push([tx2(ch.title,1),v.length]);lt.push(v.map(itT))});
    if(!c){if(b)return;c={k,cat:'other',sub:[tx2(pc.title,0),tx2(pc.title,1)],ins:pc.ins||'i1',stu:0,s:['',''],d:['',''],l:null,f:null,old:0,soon:false,cimg:pc.img||null};C.push(c)}
    c.code=pc.code||c.code;c.t=[tx2(pc.title,0),tx2(pc.title,1)];if(!b)c.sub=c.t;
    const dd=[tx2(pc.desc,0),tx2(pc.desc,1)];c.d=dd[0]||dd[1]?dd:(b?b.d:['','']);c.s=b&&b.d[0]===c.d[0]&&b.d[1]===c.d[1]?b.s:[cut(c.d[0]),cut(c.d[1])];
    c.price=Math.round((+pc.price||0)*(+(D.pub&&D.pub.rate)||RATE)*100)/100;c.old=b?b.old:0;if(c.old<=c.price)c.old=0;
    c.hid=pc.status!=='pub';if(!b){const lr=(pc.learn||[]).map(x=>Array.isArray(x)?x:[x,x]).filter(x=>x[0]||x[1]);c.l=lr.length?lr:null}c.cur=cur.length?cur:[[t('المحتوى','Content'),0]];c.lt=lt;c.lec=list.length;
    c.h=b?b.h:Math.max(1,Math.round(list.reduce((a,i)=>a+(+i.dur||0),0)/60));if(!b){c.stu=0;c.cimg=pc.img||null}else c.cimg2=pc.img||null;c.ins=pc.ins||c.ins||'i1';
    if(b){const lr=(pc.learn||[]).map(x=>Array.isArray(x)?x:[x,x]).filter(x=>x[0]||x[1]);c.l=lr.length?lr:b.l}
    const ins=(D.instructors||[]).find(i=>i.id===c.ins);if(ins)INS[c.ins]={n:ins.name,t:ins.title||['',''],b:ins.bio||['','']}});
   C.forEach(c=>{if(!c.soon&&!seen.has(c.k))c.hid=true});
   BY=Object.fromEntries(C.map(c=>[c.k,c]));LIVE=C.filter(c=>!c.soon&&!c.hid)};
  /* dashboard -> site: this student's account */
  const uOf=m=>{const d=m.data||{},u={n:tx2(d.name,0)||m.email.split('@')[0],e:m.email,ph:dig(d.phone),sid:m.id};if(d.pic)u.pic=d.pic;return u};
  const pull=()=>{if(!ME){if(ST.u){ST.u=null;ST.own={};ST.inv=[]}return}
   ST.u=uOf(ME);ST.prev=ST.u;ST.plan=(ME.data&&ME.data.plan&&typeof ME.data.plan==='object')?JSON.parse(JSON.stringify(ME.data.plan)):{};
   window.ETQ_CTRY=window.ETQ_CTRY||{};const CTRY=window.ETQ_CTRY;const own={};MY.enr.forEach(e=>{const pc=D&&D.courses.find(c=>c.id===e.cid);if(!pc)return;const k=keyOf(pc),ids=its(pc).map(i=>i.id),o=ST.own[k]||{},ed=e.data||{};
    const ce=MY.certs.find(x=>x.cid===pc.id),qz={};Object.entries(ed.quiz||{}).forEach(([id,q])=>{const i=ids.indexOf(id);if(i>=0&&q)qz[i]=q.best});
    own[k]={at:ed.at||Date.now(),done:ids.map((id,i)=>ed.done&&ed.done[id]?i:-1).filter(i=>i>=0),qz,li:o.li,last:Math.max(o.last||0,ed.last||0),
     cert:ce?{no:ce.data.no||ce.id,at:ce.data.at,rev:ce.data.st==='revoked'}:(o.cert&&o.cert.wait?o.cert:null)};
    if(!own[k].cert&&ids.length&&own[k].done.length>=ids.length&&!CTRY[k]){CTRY[k]=1;own[k].cert={no:'…',at:Date.now(),wait:1}}});
   ST.own=own;
   ST.inv=MY.orders.map(o=>o.data).filter(o=>o&&(o.st==='paid'||o.st==='refund')).sort((a,b)=>b.at-a.at).map(o=>{const pc=D&&D.courses.find(c=>c.id===o.cid);return {no:'ETQ-'+o.no,k:pc?keyOf(pc):'',amt:Math.round(((+o.amt||0)-(+o.disc||0))*RATE*100)/100,at:o.at,st:o.st}})};
  const keepST=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
  /* fetch everything this visitor may see */
  const errOf=r=>r.status===0?t('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.','We could not reach the server. Check your connection and try again.'):t('صار خطأ في الخادم. حاول مرة ثانية بعد قليل.','Something went wrong on the server. Try again shortly.');
  const loadContent=async()=>{const r=await sb.sel('content','select=id,data&pub=eq.true&id=not.in.(m:cert,m:wimg)');if(!r.ok||!Array.isArray(r.data))return false;
   const nd={courses:[],qt:{},qz:{},instructors:[],pub:{}};r.data.forEach(x=>{if(x.id.startsWith('c:'))nd.courses.push(x.data);else if(x.id==='m:qt')nd.qt=x.data||{};else if(x.id==='m:instructors')nd.instructors=x.data||[];else if(x.id==='m:qz')nd.qz=x.data||{};else if(x.id==='m:pub')nd.pub=x.data||{}});
   nd.courses.sort((a,b)=>String(a.id).localeCompare(String(b.id)));D=nd;try{localStorage.setItem(CK,JSON.stringify(D))}catch(e){}return true};
  let KICKED='';
  const devInfo=()=>{const u=navigator.userAgent||'',os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS X|Macintosh/.test(u)?'Mac':/Linux/.test(u)?'Linux':t('جهاز','Device');
   const br=/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'';
   const type=/iPad|Tablet/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'tablet':/Mobi|iPhone|Android/.test(u)?'phone':'desktop';
   let city='';try{city=(Intl.DateTimeFormat().resolvedOptions().timeZone||'').split('/').pop().replace(/_/g,' ')}catch(e){}
   return {name:os+(br?' · '+br:''),os,br,type,city}};
  let loadMine=async(login,fresh)=>{if(!sb.ses){ME=null;return 'out'}
   const m=await sb.rpc('me',{p_login:!!login});if(!m.ok){if(m.status===401||m.status===403){sb.signOut();ME=null;return 'out'}return 'net'}
   const x=m.data;if(!x){sb.signOut();ME=null;return 'out'}
   if(x.dev==='out'){
    if(fresh){const h=await sb.rpc('dev_hello',{p_info:devInfo()});
     if(!h.ok){sb.signOut();ME=null;return 'net'}
     if(h.data==='blocked'){sb.signOut();ME=null;MSG=t('وصلت للحد المسموح من الأجهزة لحسابك. ادخل من جهازك المعتاد، أو تواصل مع إتقان لإضافة هذا الجهاز.','You have reached the device limit for your account. Use your usual device, or contact Ettqan to add this one.');return 'blocked'}
     if(String(h.data).startsWith('kicked'))KICKED=String(h.data).slice(7)||t('جهاز قديم','an older device');
     return loadMine(login,false)}
    sb.signOut();ME=null;MSG=t('سجّلنا خروجك من هذا الجهاز، لأن حسابك دخل من جهاز ثاني أو لأن إتقان أخرجته. سجّل دخولك من جديد.','You were signed out on this device because your account signed in on another device, or Ettqan signed it out. Sign in again.');return 'devout'}
   if(!x.id){sb.signOut();ME=null;return x.admin?'admin':'out'}
   if(x.active===false){sb.signOut();ME=null;MSG=t('حسابك موقوف حالياً. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.');return 'suspended'}
   await loadGifts();
   const q='select=*&sid=eq.'+sb.enc(x.id);const [e,o,c]=await Promise.all([sb.sel('enrollments',q),sb.sel('orders',q),sb.sel('certs',q)]);
   if(!e.ok||!o.ok||!c.ok)return 'net';ME=x;MY={enr:e.data,orders:o.data,certs:c.data};return 'ok'};
  /* gifts: the recipient sees a welcome card the first time they sign in with the gift email */
  let GIFTS=[],GOPEN=false;const GSEEN=new Set();
  const loadGifts=async()=>{try{const r=await sb.rpc('gift_inbox',{});if(r.ok&&Array.isArray(r.data))GIFTS=r.data.filter(g=>g&&g.id&&!GSEEN.has(g.id))}catch(e){}};
  const GIC='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="19" width="34" height="23" rx="3"/><rect x="4" y="12" width="40" height="8" rx="2"/><path d="M24 12v30"/><path d="M24 12c-2.5-5-9-8-11.5-4.5S16.5 12 24 12zM24 12c2.5-5 9-8 11.5-4.5S31.5 12 24 12z"/></svg>';
  const giftCard=()=>{if(GOPEN||REC||!ST.u||!ME||!GIFTS.length||$i('gft'))return;
   const g=GIFTS[0],pc=D&&D.courses.find(c=>c.id===g.cid),k=pc?keyOf(pc):'',c=k&&BY[k];if(!c||!ST.own[k]){GIFTS.shift();return giftCard()}
   const i=EN()?1:0,fr=g.from||t('إتقان','Ettqan'),nm=String(g.to||ST.u.n||'').trim(),prev=document.activeElement;GOPEN=true;
   const w=document.createElement('div');w.id='gft';w.className='gft';
   w.innerHTML=`<div class="gft-card" role="dialog" aria-modal="true" aria-labelledby="gft-h" aria-describedby="gft-d">
    <div class="gft-top"><span class="gft-ic">${GIC}</span>${nm?`<p class="gft-hi">${esc(t('أهلاً ','Hi ')+nm)}</p>`:''}<h2 id="gft-h">${g.from?esc(t(fr+' أهداك دورة',fr+' gifted you a course')):esc(t('إتقان أهدتك دورة','Ettqan gifted you a course'))}</h2></div>
    <div class="gft-c"><img src="${esc(cover(c))}" alt="" loading="lazy"><div><b>${esc(c.t[i])}</b>${c.code?`<span>${esc(c.code)}</span>`:''}</div></div>
    ${g.msg?`<blockquote class="gft-msg"><p dir="auto">${esc(g.msg)}</p><cite>${esc(fr)}</cite></blockquote>`:''}
    <p class="gft-note" id="gft-d">${t('الدورة مفتوحة لك الحين في حسابك، وما عليك تدفع شيء.','The course is now open in your account, with nothing to pay.')}</p>
    <div class="gft-act"><a class="btn g" href="#learn/${esc(k)}" data-g="go">${t('ابدأ الدورة','Start the course')}</a><button type="button" class="gft-later" data-g="x">${t('لاحقاً','Later')}</button></div></div>`;
   document.body.appendChild(w);const ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
   const close=()=>{GSEEN.add(g.id);GIFTS=GIFTS.filter(x=>x.id!==g.id);
    if(ME&&ME.data){const sn=Array.isArray(ME.data.giftSeen)?ME.data.giftSeen:[];if(!sn.includes(g.id))ME.data.giftSeen=sn.concat(g.id)}
    sb.rpc('gift_seen',{p_id:g.id});w.remove();removeEventListener('keydown',key,true);document.documentElement.style.overflow=ov;GOPEN=false;
    if(GIFTS.length)setTimeout(giftCard,400);else if(prev&&prev.focus&&document.contains(prev))try{prev.focus()}catch(e){}};
   const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}else if(e.key==='Tab'){const f=[...w.querySelectorAll('a,button')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
   addEventListener('keydown',key,true);
   w.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)close();else if(e.target===w)close()});
   requestAnimationFrame(()=>{w.classList.add('on');const b=w.querySelector('[data-g="go"]');if(b)b.focus()})};
  /* site -> dashboard: profile, plan, progress, quiz results, certificates */
  let GEN=0,chain=Promise.resolve(),tmr=null;
  const flush=()=>chain=chain.then(async()=>{
   if(!ST.u){if(sb.ses){sb.signOut()}ME=null;MY={enr:[],orders:[],certs:[]};return}
   if(!ME||ST.u.sid!==ME.id)return;
   const d0=ME.data||{},want={...d0,name:tx2(d0.name,0)===ST.u.n?d0.name:[ST.u.n,ST.u.n],phone:ST.u.ph?'+968 '+ST.u.ph:'',plan:ST.plan||{}};if(ST.u.pic)want.pic=ST.u.pic;else delete want.pic;
   if(JSON.stringify(want)!==JSON.stringify(d0)){const r=await sb.patch('students','id=eq.'+sb.enc(ME.id),{data:want});if(r.ok)ME.data=JSON.parse(JSON.stringify(want))}
   const evs=[],now=Date.now();
   for(const [k,o] of Object.entries(ST.own)){const pc=pcOf(k);if(!pc)continue;const e=MY.enr.find(x=>x.cid===pc.id);if(!e)continue;const ids=its(pc),ed=e.data||{},nd={...ed,done:{...(ed.done||{})},quiz:{...(ed.quiz||{})}};
    (o.done||[]).forEach(i=>{const it=ids[i];if(it&&!nd.done[it.id]){nd.done[it.id]=now;evs.push({sid:ME.id,data:{t:'lesson',sid:ME.id,cid:pc.id,at:now,amt:0}})}});
    Object.entries(o.qz||{}).forEach(([i,sc])=>{const it=ids[+i];if(!it)return;const q=nd.quiz[it.id];if(!q||q.best!==sc){nd.quiz[it.id]={best:sc,tries:(q?q.tries:0)+1,passed:sc>=70}}});
    if(o.last&&o.last>(ed.last||0)+60e3)nd.last=o.last;
    if(JSON.stringify(nd)!==JSON.stringify(ed)){const r=await sb.patch('enrollments','id=eq.'+sb.enc(e.id),{data:nd});if(r.ok)e.data=nd}}
   if(evs.length)await sb.ins('events',evs);
   for(const [k,o] of Object.entries(ST.own)){if(!o.cert||!o.cert.wait)continue;const pc=pcOf(k);if(!pc)continue;
    const r=await sb.rpc('issue_cert',{p_cid:pc.id});if(r.ok&&r.data){MY.certs=MY.certs.filter(x=>x.cid!==pc.id);MY.certs.push({id:r.data.no,cid:pc.id,data:r.data})}else o.cert=null;
    pull();keepST();redraw(true)}
  }).catch(e=>console.error(e));
  const push=()=>{GEN++;clearTimeout(tmr);tmr=setTimeout(flush,350)};
  /* redraw what is on screen after new data arrives */
  const sig=()=>JSON.stringify([ST.u,ST.own,ST.inv,ST.plan,LIVE.map(c=>[c.k,c.price,c.t,c.lec,c.hid]),(MY.items||[]).map(x=>[x.id,x.data&&(x.data.upd||x.data.st||x.data.read||x.data.reply&&1)]),D&&D.pub]);
  const typing=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('.gpage form')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
  let last='';
  const redraw=force=>{const s=sig();if(!force&&s===last)return;if(!force&&typing())return;last=s;try{renderSec();hdr();
   if(typeof open==='undefined'||!open||open==='login')return;
   if(open==='learn'&&ST.u){const r=parse(location.hash);if(r&&r[0]==='learn'&&ST.own[r[1]]&&document.querySelector('#qz .qz-q,#qz .qz-opt'))return}
   const r=parse(location.hash),res=r&&R[r[0]](r[1],r[2]);if(r&&res!==true){history.replaceState(null,'',ST.u?'#account':'#top');route()}}catch(e){}};
  let busy=false,lastR=0;
  const refresh=async(force)=>{if(busy||REC)return;if(!force&&Date.now()-lastR<4000)return;busy=true;lastR=Date.now();try{
   await flush();const g=GEN,had=!!ST.u;
   const [okc,mine]=await Promise.all([loadContent(),loadMine(false)]);ONLINE=okc;
   if(g!==GEN){busy=false;return refresh(true)}
   if(okc)apply();if(mine!=='net')pull();keepST();if(Object.values(ST.own||{}).some(o=>o&&o.cert&&o.cert.wait))push();
   if(had&&!ST.u){try{renderSec();hdr();history.replaceState(null,'','#login');route();lmsg()}catch(e){}}else redraw();setTimeout(giftCard,250)}
   finally{busy=false}};
  const lmsg=()=>{if(!MSG)return;const m=$i('lg-in')&&$i('lg-in').querySelector('.lg-msg');if(m){m.hidden=false;m.classList.add('bad');m.textContent=MSG}MSG=''};
  /* sign-in, sign-up, purchase */
  const after=async(login)=>{const s=await loadMine(login,true);
   if(s==='blocked'||s==='devout'){const m=MSG;MSG='';return {err:m,f:'p'}}
   if(s==='admin')return {err:t('هذا حساب لوحة التحكم، ادخل من رابط اللوحة الخاص.','This is a dashboard account. Sign in from the dashboard link.'),f:'e'};
   if(s==='suspended'){const m=MSG;MSG='';return {err:m,f:'e'}}
   if(s!=='ok'){sb.signOut();ME=null;return {err:t('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.','We could not reach the server. Check your connection and try again.'),f:'p'}}
   await loadContent();apply();ST={own:{},inv:[]};pull();keepST();last=sig();setTimeout(giftCard,600);return {u:ST.u,st:true}};
  const API={on:true,remote:true,push,
   signup:async(n,e,ph,pw)=>{const c=await sb.rpc('signup_check',{p_email:e,p_phone:ph});if(!c.ok)return {err:errOf(c),f:'e'};
    if(c.data==='email')return {err:t('هذا البريد مسجّل من قبل. سجّل دخولك بدلاً من ذلك.','This email is already registered. Sign in instead.'),f:'e'};
    if(c.data==='phone')return {err:t('رقم الهاتف مسجّل من قبل.','This phone number is already registered.'),f:'ph'};
    const r=await sb.signUp(e,pw,{name:n,phone:ph});
    if(!r.ok){if(r.err==='user_already_exists'||r.err==='email_exists')return {err:t('هذا البريد مسجّل من قبل. سجّل دخولك بدلاً من ذلك.','This email is already registered. Sign in instead.'),f:'e'};
     if(r.err==='weak_password')return {err:t('كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع أرقام.','The password is too weak. Use at least 8 characters with numbers.'),f:'p'};
     if(r.err==='validation_failed'||r.err==='email_address_invalid')return {err:t('البريد الإلكتروني غير مقبول. تأكد منه.','This email address was not accepted. Check it.'),f:'e'};
     if(r.err==='over_email_send_rate_limit'||r.err==='over_request_rate_limit')return {err:t('محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.','Too many attempts. Wait a minute and try again.'),f:'e'};
     return {err:errOf(r),f:'e'}}
    if(!r.data||!r.data.access_token)return {err:t('أرسلنا رابط تأكيد إلى بريدك. افتحه ثم سجّل دخولك.','We sent a confirmation link to your email. Open it, then sign in.'),f:'e'};
    return after(false)},
   login:async(em,dg,pw)=>{let e=em;if(!/@/.test(em)){const r=await sb.rpc('email_for_phone',{p_phone:dg});if(!r.ok)return {err:errOf(r),f:'e'};if(!r.data)return {err:t('ما لقينا حساباً بهذا الرقم. سجّل بالبريد أو أنشئ حساباً جديداً.','No account with this phone. Use your email or create an account.'),f:'e'};e=r.data}
    const r=await sb.signIn(e,pw);
    if(!r.ok){if(r.err==='invalid_credentials'||r.err==='invalid_grant')return {err:t('البريد أو كلمة المرور غير صحيحة.','Wrong email or password.'),f:'p'};
     if(r.err==='email_not_confirmed')return {err:t('أكّد بريدك أولاً من الرابط اللي أرسلناه لك.','Confirm your email first using the link we sent you.'),f:'e'};
     if(r.err==='over_request_rate_limit')return {err:t('محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.','Too many attempts. Wait a minute and try again.'),f:'p'};
     return {err:errOf(r),f:'p'}}
    return after(true)},
   buy:async(k,code)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};trk('checkout',k);await flush();
    let r=await sb.rpc('buy',{p_cid:pc.id,p_coupon:code||''});if(!r.ok&&r.err==='PGRST202'&&!code)r=await sb.rpc('buy',{p_cid:pc.id});
    if(!r.ok){const m=r.msg;if(m==='already_enrolled'){await refresh(true);return {no:(ST.inv.find(v=>v.k===k)||{}).no||''}}
     if(m==='course_unavailable')return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};
     if(m==='suspended')return {err:t('حسابك موقوف. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.')};
     if(CPE[m])return {err:CPE[m]()};
     if(m==='not_signed_in'||r.status===401)return {err:t('انتهت جلستك. سجّل دخولك مرة ثانية.','Your session ended. Sign in again.'),out:true};
     return {err:errOf(r)}}
    MY.orders.push({id:String(r.data.no),data:r.data});MY.enr.push({id:ME.id+'|'+pc.id,cid:pc.id,data:{at:r.data.at,done:{},quiz:{},last:r.data.at}});pull();keepST();last=sig();
    setTimeout(()=>refresh(true),50);return {no:'ETQ-'+r.data.no}},
   coupon:async(k,code)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};const r=await sb.rpc('coupon_check',{p_cid:pc.id,p_code:code});
    if(!r.ok)return {err:errOf(r)};const x=r.data||{};if(x.err)return {err:(CPE[x.err]||CPE.coupon_invalid)()};return {code:x.code,disc:Math.round((+x.disc||0)*RATE*100)/100}},
   quiz:(k,n)=>{const pc=pcOf(k);if(!pc)return null;const it=its(pc)[n];if(!it||it.type!=='quiz')return null;const q=D.qz&&D.qz[it.quiz];if(!q||!Array.isArray(q.qs)||!q.qs.length)return null;
    const srv=!q.qs.some(x=>x&&x.a!=null);const qs=q.qs.map(x=>x&&Array.isArray(x.o)&&x.o.length>1?{q:tx2(x.t,1),qa:tx2(x.t,0),o:x.o.map(o=>tx2(o,1)),oa:x.o.map(o=>tx2(o,0)),a:srv?-1:+x.a||0}:null);
    if(srv){if(qs.some(x=>!x))return null;qs.srv=true;qs.qid=it.quiz;qs.pass=Math.min(100,Math.max(1,+q.pass||70))}return srv?qs:qs.filter(Boolean)},
   qsub:async(k,n,ans)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};const it=its(pc)[n];if(!it||!it.quiz)return {err:errOf({status:500})};
    await flush();const r=await sb.rpc('quiz_submit',{p_cid:pc.id,p_qid:it.quiz,p_ans:ans});
    if(!r.ok){const m=r.msg;return {err:m==='no_access'?t('انتهت مدة وصولك لهذه الدورة.','Your access to this course has ended.'):m==='too_many'?t('محاولات كثيرة خلال ساعة. ارجع بعد شوي.','Too many attempts this hour. Come back a bit later.'):r.status===401?t('انتهت جلستك. سجّل دخولك مرة ثانية.','Your session ended. Sign in again.'):errOf(r)}}
    const x=r.data||{};const e=MY.enr.find(z=>z.cid===pc.id);if(e){const ed=e.data||{};ed.quiz=ed.quiz||{};ed.quiz[it.id]={best:x.best,tries:((ed.quiz[it.id]||{}).tries||0)+1,passed:x.best>=x.pass};if(x.passed){ed.done=ed.done||{};ed.done[it.id]=ed.done[it.id]||Date.now()}e.data=ed}
    return {sc:+x.sc||0,n:+x.n||0,pass:+x.pass||70,a:x.a||[],passed:!!x.passed}},
   cert:no=>{const c=CC[no];if(c!==undefined)return c||null;CC[no]={wait:1};sb.rpc('verify_cert',{p_no:no}).then(r=>{if(!r.ok){delete CC[no];CC[no]={fail:1}}else{const x=r.data;CC[no]=x?{k:(()=>{const pc=D&&D.courses.find(c=>c.id===x.cid);return pc?keyOf(pc):''})(),no:x.no,at:x.at,n:x.n,rev:!!x.rev,code:x.code}:false}
     try{const p=parse(location.hash);if(open==='verify'&&p&&p[0]==='verify'&&String(p[1]||'').toUpperCase()===no)R.verify(p[1])}catch(e){}if(CC[no]&&CC[no].fail)delete CC[no]});return {wait:1}},
   recover:async v=>{let e=v;if(!/@/.test(v)){const r=await sb.rpc('email_for_phone',{p_phone:v.replace(/\D/g,'').slice(-8)});if(!r.ok)return {err:errOf(r)};if(!r.data)return {err:t('ما لقينا حساباً بهذا الرقم. جرّب بريدك الإلكتروني.','No account with this phone. Try your email.')};e=r.data}
    const r=await sb.recover(e,location.origin+location.pathname);if(!r.ok)return {err:r.err==='email_address_invalid'?t('البريد الإلكتروني غير صحيح.','This email address is not valid.'):r.err==='email_address_not_authorized'?t('إرسال رسائل الاسترجاع غير مفعّل في النسخة التجريبية. تواصل معنا على واتساب.','Reset emails are not enabled in this trial. Contact us on WhatsApp.'):r.err==='over_email_send_rate_limit'?t('أرسلنا رسائل كثيرة لهذا البريد. انتظر قليلاً وحاول مرة ثانية.','Too many emails sent. Wait a bit and try again.'):errOf(r)};return {ok:true,e}},
   setPw:async pw=>{const r=await sb.setPw(pw);if(!r.ok)return {err:r.err==='weak_password'?t('كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع أرقام.','The password is too weak. Use at least 8 characters with numbers.'):r.err==='same_password'?t('اختر كلمة مرور مختلفة عن القديمة.','Choose a password different from the old one.'):r.status===401?t('انتهت صلاحية الرابط. اطلب رابطاً جديداً.','The link expired. Request a new one.'):errOf(r)};
    REC=false;API.rec=false;return after(true)},
   get rec(){return REC},set rec(v){REC=v},
   msg:()=>lmsg()};
  const CC={};
  const CPE={coupon_invalid:()=>t('الكوبون غير صالح.','This coupon is not valid.'),coupon_expired:()=>t('الكوبون منتهي.','This coupon has expired.'),coupon_not_started:()=>t('الكوبون ما بدأ للحين.','This coupon has not started yet.'),
   coupon_other_course:()=>t('الكوبون مخصص لدورة ثانية.','This coupon is for another course.'),coupon_not_yours:()=>t('الكوبون مخصص لطالب آخر.','This coupon belongs to another student.'),coupon_used_up:()=>t('الكوبون استُخدم بالكامل.','This coupon has been fully used.'),course_unavailable:()=>t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};
  /* visit counters for the dashboard funnel (one per page and day) */
  const trk=(kind,key)=>{try{const d=new Date().toDateString(),id='etq-t-'+kind+(key||'');if(sessionStorage.getItem(id)===d)return;sessionStorage.setItem(id,d)}catch(e){}sb.rpc('track',{p_k:kind})};
  {const _c=R.course;R.course=(k,...a)=>{const r=_c(k,...a);if(r===true)trk('view',k);return r};const _k=R.checkout;R.checkout=(k,...a)=>{const r=_k(k,...a);if(r===true)trk('cart',k);return r}}
  trk('visit');
  sb.onOut(()=>{ME=null;if(ST.u){ST.u=null;ST.own={};ST.inv=[];keepST();try{renderSec();hdr();if(open&&open!=='login'){history.replaceState(null,'','#login');route()}}catch(e){}}});
  /* links from emails: password reset or sign-up confirmation */
  const fromLink=()=>{const ty=sb.fromHash(location.hash);REC=ty==='recovery';history.replaceState(null,'',REC?'#login':'#account');if(REC){ME=null;ST={own:{},inv:[],prev:ST.prev};keepST()}return ty};
  if(/access_token=/.test(location.hash))fromLink();
  addEventListener('hashchange',()=>{if(/access_token=/.test(location.hash)){fromLink();try{renderSec();hdr()}catch(e){}if(!REC)refresh(true)}});
  if(/error_code=|error=/.test(location.hash)){MSG=t('الرابط غير صالح أو انتهت صلاحيته. اطلب رابطاً جديداً.','This link is invalid or has expired. Request a new one.');history.replaceState(null,'','#login')}
  if(!sb.ses&&ST.u){ST={own:{},inv:[],prev:ST.prev};keepST()}
/*FEAT*/
  apply();BR=API;window.ETQ_REFRESH=()=>refresh(true);
  setTimeout(()=>{refresh(true);if(REC)setTimeout(()=>{try{R.login(null,false)}catch(e){}},0)},0);
  setInterval(()=>{if(!document.hidden)refresh(false)},30000);
  addEventListener('focus',()=>refresh(false));document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh(false)})}}
