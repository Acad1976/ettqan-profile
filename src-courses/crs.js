/* Ettqan courses + student area (prototype: data saved in this browser only; payment simulated) */
(()=>{const H=document.documentElement,$i=id=>document.getElementById(id),EN=()=>H.lang==='en',t=(a,e)=>EN()?e:a,L=()=>EN()?1:0;
 const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={flag:SV('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'),home:SV('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),live:SV('<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4M4.9 4.9a10 10 0 000 14.2M19.1 4.9a10 10 0 010 14.2"/>'),shield:SV('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),x:SV('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),cal:SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:SV('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c1.9.6 3.1 2.6 3.5 5.5"/>'),chk:SV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),award:SV('<circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/>'),book:SV('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>'),lock:SV('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'),cart:SV('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 001.5 1.3h8.8a1.5 1.5 0 001.5-1.2L21 8H6"/>'),wa:SV('<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1120.5 12z"/>'),arr:SV('<path d="M15 6l-6 6 6 6"/>'),bell:SV('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'),lang:SV('<path d="M4 5h8M8 3v2M5.5 5c.8 3.4 3 6 6.5 7.5M10.5 5C9.7 8.6 7.6 11.4 4 13"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),play:SV('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>'),tag:SV('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>'),share:SV('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>'),star:SV('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),vid:SV('<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3z"/>'),quiz:SV('<path d="M9 3h6l1 3H8z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4"/>'),inv:SV('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),user:SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>'),out:SV('<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),grid:SV('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),down:SV('<path d="M6 9l6 6 6-6"/>'),print:SV('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>')};
/*DATA*/
 let BY=Object.fromEntries(C.map(c=>[c.k,c])),LIVE=C.filter(c=>!c.soon),BR=null;
 const badge=k=>BY[k]&&BY[k].cimg!==undefined&&!BY[k].img?(BY[k].cimg||'img/logo-gold.webp'):`img/badges/${k}.webp`,cover=c=>c.img?`img/courses/${c.img}.webp`:(c.cimg||'img/logo-gold.webp'),nm=c=>c.t?c.t[L()]:c.sub[L()];
 const fmt=n=>n.toLocaleString('en-US'),usd=n=>`${fmt(Math.round(n))} $`,OMR=1/2.6,omr=n=>`${fmt(Math.round(n*OMR))} ${t('ر.ع.','OMR')}`,omr3=n=>`${(n*OMR).toFixed(3)} ${t('ر.ع.','OMR')}`,off=c=>Math.round((1-c.price/c.old)*100);
 const bd=s=>esc(s).replace(/([A-Za-z][A-Za-z0-9&;\-]*(?: [A-Za-z0-9&;\-]+)*[®™]?)/g,m=>'<bdi>'+m.replace(/[^\s]*-[^\s]*/g,w=>`<span class="nw">${w}</span>`)+'</bdi>');
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
 const dts=ms=>new Date(ms).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
 const WA='https://wa.me/96872720004?text=';
 const LANG=()=>t('الإنجليزية والعربية','English and Arabic');
 /* ---------- student state (this browser only) ---------- */
 const KEY='ettqan-student';let ST;
 const load=()=>{try{ST=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){ST={}}ST.own=ST.own||{};ST.inv=ST.inv||[];};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}BR&&BR.push();hdr()};load();/*DEMO0*/
 const owns=k=>!!ST.own[k],lessons=c=>{const o=[];c.cur.forEach(([s,n],si)=>{for(let j=0;j<n;j++)o.push({si,s,j,n,tt:(c.lt&&c.lt[si]&&c.lt[si][j])||''})});return o};
 const isQz=(s,tt)=>/exams?$/i.test(String(s).trim())||/^quiz\b|^exam\s*\d|-\s*exam/i.test(tt||'');
 const lTitle=(x)=>x.tt?`<bdi dir="ltr">${esc(x.tt)}</bdi>`:`${t('الدرس','Lesson')} ${x.j+1}`;
 const prog=k=>{const c=BY[k],o=ST.own[k];if(!c||!o)return 0;return Math.round(o.done.length/c.lec*100)};
 const first=n=>String(n||'').trim().split(/\s+/)[0]||'';
 const avi=()=>ST.u&&ST.u.pic?`<img src="${ST.u.pic}" alt="">`:esc(first(ST.u&&ST.u.n)[0]||'');
 /* header account button */
 const acct=document.querySelector('.acct');
 const hdr=()=>{if(!acct)return;if(ST.u){acct.href='#account';acct.classList.add('in');acct.setAttribute('aria-label',t('حسابي','My account'));acct.innerHTML=`<i aria-hidden="true">${avi()}</i><span>${esc(first(ST.u.n))}</span>`}else{acct.href='#login';acct.classList.remove('in');acct.setAttribute('aria-label',t('تسجيل الدخول','Sign in'));acct.innerHTML=SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>')+`<span>${t('دخول','Sign in')}</span>`}};
 /* ---------- programs badges -> course page ---------- */
 document.querySelectorAll('#programs .badges li').forEach(li=>{const m=(li.querySelector('img')?.getAttribute('src')||'').match(/badges\/([\w-]+)\.webp/);if(!m||!BY[m[1]])return;const c=BY[m[1]];
  const a=document.createElement('a');a.className='bd-go';a.href='#course/'+c.k;a.setAttribute('aria-label',c.code);li.appendChild(a);
  if(c.soon){const s=document.createElement('span');s.className='soon';s.textContent='قريباً';li.appendChild(s)}});
 /* ---------- section ---------- */
 let F='all';
 const price=c=>`<span class="crs-pr"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s>`:''}<small class="omr">≈ ${omr(c.price)}</small></span>`;
 const card=c=>`<li class="crs-card"><div class="cc-cov"><img src="${cover(c)}" alt="" loading="lazy" decoding="async">${c.old>c.price?`<span class="cc-off" dir="ltr">-${off(c)}%</span>`:''}${owns(c.k)?`<span class="cc-own">${t('مشترك','Enrolled')}</span>`:''}</div>
  <div class="cc-body"><span class="cc-cat">${bd(c.sub[L()])}</span><h3>${bd(nm(c))}</h3><p>${esc(c.s[L()])}</p>
  <ul class="cc-meta"><li>${IC.book}${c.lec} ${t('درساً','lessons')}</li><li>${IC.clock}${c.h} ${t('ساعة','hours')}</li><li>${IC.users}${fmt(c.stu)} ${t('طالب','students')}</li></ul>
  <div class="cc-foot">${price(c)}<span class="cc-go">${owns(c.k)?t('تابع التعلم','Continue'):t('التفاصيل','Details')}${IC.arr}</span></div></div>
  <a class="cc-link" href="#course/${c.k}" aria-label="${esc(nm(c))}"></a></li>`;
 const renderSec=()=>{const g=$i('crs-grid');if(!g)return;const list=LIVE.filter(c=>F==='all'||c.cat===F);
  g.innerHTML=list.length?list.map(card).join(''):`<li class="crs-empty">${t('لا توجد دورات متاحة في هذا التصنيف حالياً، شاهد القادمة بالأسفل.','No open courses in this category yet. See what is coming below.')}</li>`;
  const s=$i('crs-soon');s.querySelectorAll('a').forEach(a=>a.remove());
  C.filter(c=>c.soon&&(F==='all'||c.cat===F)).forEach(c=>s.insertAdjacentHTML('beforeend',`<a href="#course/${c.k}"><img src="${badge(c.k)}" alt="" width="300" height="300" loading="lazy"><bdi>${esc(c.code)}</bdi></a>`));
  s.hidden=!s.querySelector('a')};
 document.querySelector('.crs-tabs')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;F=b.dataset.f;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderSec()});
 /* ---------- pages ---------- */
 const PG={course:$i('course-page'),checkout:$i('checkout-page'),learn:$i('learn-page'),account:$i('account-page'),cert:$i('cert-page'),login:$i('login-page'),verify:$i('verify-page')};
 const body=p=>PG[p].querySelector('.x-body');
 const setBack=(p,href,label)=>{const a=PG[p].querySelector('.x-back');a.setAttribute('href',href);a.querySelector('span').textContent=label};
 /* course page */
 const R={};
 R.course=k=>{const c=BY[k];if(!c||(c.hid&&!owns(k)))return false;const l=L();setBack('course','#courses',t('العودة إلى الدورات','Back to courses'));
  if(c.soon){body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><span class="k">${t('قريباً','Coming soon')}</span><h2><bdi>${esc(c.code)}</bdi></h2><p class="cp-sub">${esc(c.sub[l])}. ${t('نجهّز الدفعة الأولى من هذه الدورة. سجّل اهتمامك ونبلغك أول ما يفتح التسجيل.','We are preparing the first cohort. Register your interest and we will tell you when enrolment opens.')}</p></div><img class="cp-badge" src="${badge(c.k)}" alt="" width="300" height="300"></div></div>
   <div class="wrap cp-body soon"><aside class="cp-buy"><p class="cp-bt">${t('سجّل اهتمامك','Register your interest')}</p><p class="muted">${t('نرسل لك الموعد والسعر أول ما تفتح الدفعة.','We will send you the date and price as soon as the cohort opens.')}</p><a class="btn g" href="${WA+encodeURIComponent(t('أرغب بالتسجيل في دورة ','I would like to join ')+c.code)}" target="_blank" rel="noopener">${IC.wa}${t('أبلغني عبر واتساب','Notify me on WhatsApp')}</a><a class="btn o" href="#courses">${t('تصفح الدورات المتاحة','Browse open courses')}</a></aside></div>`;return true}
  const I=c.ins&&INS[c.ins],own=owns(c.k);
  const tabs=[['ov',t('نظرة عامة','Overview')],['cu',t('المحتوى','Curriculum')],...(I?[['in',t('المدرب','Instructor')]]:[]),['rv',t('التقييمات','Reviews')]];
  body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw">
   <div><span class="k">${bd(c.sub[l])}</span><h2>${bd(c.t[l])}</h2><p class="cp-sub">${esc(c.s[l])}</p>
    <ul class="cp-chips"><li>${IC.star}${t(`(${(c.rev||[]).length}) تقييم`,`(${(c.rev||[]).length}) reviews`)}</li><li>${IC.users}${fmt(c.stu)} ${t('طالب','students')}</li><li>${IC.book}${c.lec} ${t('درساً','lessons')}</li><li>${IC.clock}${c.h} ${t('ساعة','hours')}</li><li>${IC.lang}${LANG()}</li></ul></div>
   <img class="cp-cover" src="${c.img?`img/courses/${c.wide||c.img}.webp`:cover(c)}" alt="${esc(c.t[l])}" decoding="async"></div></div>
   <div class="wrap cp-body"><div class="cp-main">
    <nav class="cp-tabs" aria-label="${t('أقسام الدورة','Course sections')}">${tabs.map(([id,x],i)=>`<a href="#course/${c.k}" data-sec="cs-${id}"${i?'':' aria-current="true"'}>${x}</a>`).join('')}</nav>
    <section class="cp-sec" id="cs-ov"><h3>${t('عن الدورة','About the course')}</h3><p class="cp-p">${esc(c.d[l])}</p>
     ${c.dom?`<div class="cp-dom">${c.dom.map(d=>`<div><span>${esc(d[l])}</span><b>${d[2]}%</b><u><i style="width:${d[2]}%"></i></u></div>`).join('')}</div>`:''}
     ${c.l&&c.l.length?`<h4>${t('ماذا ستتعلم','What you will learn')}</h4><ul class="cp-learn">${c.l.map(x=>`<li>${IC.chk}<span>${esc(x[l])}</span></li>`).join('')}</ul>`:''}
     ${c.sch?`<h4>${t('جدول الدورة','Course schedule')}</h4><dl class="cp-sch"><div><dt>${IC.cal}${t('موعد البدء','Start date')}</dt><dd>${t('يُعلن موعد الدفعة القادمة قريباً','Next cohort date coming soon')}</dd></div><div><dt>${IC.cal}${t('أيام الجلسات','Session days')}</dt><dd>${esc(c.sch.days[l])}</dd></div><div><dt>${IC.clock}${t('الوقت','Time')}</dt><dd>${esc(c.sch.time[l])}</dd></div><div><dt>${IC.book}${t('الجلسات','Sessions')}</dt><dd>${esc(c.sch.ses[l])}</dd></div><div><dt>${IC.play}${t('طريقة التقديم','Delivery')}</dt><dd>${esc(c.sch.via[l])}</dd></div></dl>`:''}
     ${c.f?`<h4>${t('مميزات الدورة','Course features')}</h4><ul class="cp-inc">${c.f.map(x=>`<li>${IC.award}<span>${esc(x[l])}</span></li>`).join('')}</ul>`:''}</section>
    <section class="cp-sec" id="cs-cu"><h3>${t('محتوى الدورة','Curriculum')}</h3><p class="muted">${c.cur.length} ${t('أقسام','sections')} · ${c.lec} ${t('درساً','lessons')} · ${c.h} ${t('ساعة','hours')}</p>
     <div class="cp-acc">${c.cur.map(([s,n],i)=>`<details${i?'':' open'}><summary dir="auto"><span class="n">${String(i+1).padStart(2,'0')}</span><b dir="ltr">${esc(s)}</b><span class="c">${n} ${n>2&&n<11?t('دروس','lessons'):t('درس','lessons')}</span>${IC.down}</summary><ol>${Array.from({length:n},(_,j)=>{const tt=(c.lt&&c.lt[i]&&c.lt[i][j])||'';return `<li dir="auto">${isQz(s,tt)?IC.quiz:IC.vid}<span>${lTitle({tt,j})}</span>${own?'':IC.lock}</li>`}).join('')}</ol></details>`).join('')}</div></section>
    ${I?`<section class="cp-sec" id="cs-in"><h3>${t('المدرب','Instructor')}</h3><div class="cp-ins"><i aria-hidden="true">ع</i><div><b>${esc(I.n[l])}</b><span>${esc(I.t[l])}</span><p>${esc(I.b[l])}</p></div></div></section>`:''}
    <section class="cp-sec" id="cs-rv"><h3>${t('التقييمات','Reviews')}</h3>${(c.rev||[]).length?`<ul class="cp-rev">${c.rev.map(r=>`<li><i aria-hidden="true">${esc(r[0][0])}</i><div><b>${esc(r[0])}</b><p>${esc(r[1])}</p></div></li>`).join('')}</ul>`:`<p class="muted">${t('لا توجد تقييمات بعد. كن أول من يقيّم الدورة بعد إتمامها.','No reviews yet. Be the first to review it after you finish.')}</p>`}</section>
   </div>
   <aside class="cp-buy">${own?`<div class="cp-owned">${IC.chk}<span>${t('أنت مشترك في هذه الدورة','You are enrolled in this course')}</span></div><div class="cp-pbar"><span>${t('تقدّمك','Your progress')}</span><b>${prog(c.k)}%</b><u><i style="width:${prog(c.k)}%"></i></u></div><a class="btn g" href="#learn/${c.k}">${IC.play}${prog(c.k)?t('تابع التعلم','Continue learning'):t('ابدأ التعلم','Start learning')}</a>`
    :`<div class="cp-price"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s><span class="cp-off">${t('خصم','Save')} ${off(c)}%</span>`:''}</div><p class="cp-omr">${t('يعادل','About')} ${omr(c.price)} ${t('تقريباً، ويُحصّل بالريال العماني.','charged in Omani rials.')}</p>
    <a class="btn g" href="${ST.u?'#checkout/':'#login/'}${c.k}">${IC.cart}${t('اشترِ الدورة','Buy course')}</a>`}
    <dl class="cp-facts"><div><dt>${IC.book}${t('الدروس','Lectures')}</dt><dd>${c.lec}</dd></div><div><dt>${IC.clock}${t('المدة','Duration')}</dt><dd>${c.h} ${t('ساعة','hours')}</dd></div><div><dt>${IC.tag}${t('الموضوع','Subject')}</dt><dd><bdi>${esc(c.code.replace(/[®™]/g,''))}</bdi></dd></div><div><dt>${IC.lang}${t('اللغة','Language')}</dt><dd>${LANG()}</dd></div><div><dt>${IC.users}${t('الطلاب','Students')}</dt><dd>${fmt(c.stu)}</dd></div></dl>
    <div class="cp-row"><button type="button" class="btn o cp-share">${IC.share}${t('شارك الدورة','Share')}</button><a class="btn o" href="${WA+encodeURIComponent(t('استفسار عن ','Question about ')+c.t[0])}" target="_blank" rel="noopener" aria-label="${t('استفسر عبر واتساب','Ask on WhatsApp')}">${IC.wa}${t('استفسر','Ask')}</a></div>
    ${own?'':`<p class="cp-note">${IC.lock}${t('دفع آمن عبر أموال باي','Secure payment with Amwal Pay')}</p>`}</aside>
   <nav class="pp-nav cp-nav" aria-label="${t('تنقل بين الدورات','Course navigation')}">${(()=>{const i=LIVE.indexOf(c),pr=LIVE[(i-1+LIVE.length)%LIVE.length],nx=LIVE[(i+1)%LIVE.length];return `<a href="#course/${pr.k}"><span>${t('الدورة السابقة','Previous course')}</span><b>${esc(pr.code)}</b></a><a href="#course/${nx.k}"><span>${t('الدورة التالية','Next course')}</span><b>${esc(nx.code)}</b></a>`})()}</nav></div>`;
  return true};
 PG.course.addEventListener('click',e=>{const a=e.target.closest('.cp-tabs a');if(a){e.preventDefault();PG.course.querySelectorAll('.cp-tabs a').forEach(x=>x.toggleAttribute('aria-current',x===a));const s=$i(a.dataset.sec);if(s){const top=s.getBoundingClientRect().top-PG.course.getBoundingClientRect().top+PG.course.scrollTop-150;PG.course.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}return}
  const n=e.target.closest('.cp-nav a');if(n){e.preventDefault();history.replaceState(null,'',n.getAttribute('href'));route();return}
  const sh=e.target.closest('.cp-share');if(sh){const u=location.href.split('#')[0]+'#course/'+PG.course.dataset.k;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{sh.lastChild.textContent=t('تم نسخ الرابط','Link copied');setTimeout(()=>route(),1600)},()=>{sh.lastChild.textContent=u})}});
 /* checkout */
 R.checkout=k=>{const c=BY[k];if(!c||c.soon||c.hid)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(owns(k)){history.replaceState(null,'','#learn/'+k);return 'redo'}
  setBack('checkout','#course/'+k,t('العودة إلى الدورة','Back to the course'));const l=L();
  body('checkout').innerHTML=`<div class="wrap ck">
   <div class="ck-main"><h2>${t('إتمام الشراء','Checkout')}</h2>
    <ol class="ck-steps"><li class="on">${t('الدورة','Course')}</li><li class="on">${t('الدفع','Payment')}</li><li>${t('ابدأ التعلم','Start learning')}</li></ol>
    <section class="ck-box"><h3>${t('بيانات الطالب','Student')}</h3><p><b>${esc(ST.u.n)}</b><br><bdi>${esc(ST.u.e)}</bdi>${ST.u.ph?` · <bdi>+968 ${esc(ST.u.ph)}</bdi>`:''}</p></section>
    <section class="ck-box"><h3>${t('طريقة الدفع','Payment method')}</h3>
     <label class="ck-pm on"><input type="radio" name="pm" checked><span class="ck-ap">Amwal Pay</span><span>${t('بطاقة بنكية، Apple Pay، أو محفظة أموال باي','Bank card, Apple Pay or Amwal Pay wallet')}</span></label>
     <p class="ck-demo">${IC.lock}${t('نسخة تجريبية: الضغط على "ادفع" يحاكي الدفع ولا يخصم أي مبلغ.','Demo version: "Pay" simulates the payment and charges nothing.')}</p></section>
    <section class="ck-box"><h3>${t('كوبون الخصم','Coupon')}</h3><div class="ck-cp"><input id="ck-cpn" type="text" dir="ltr" placeholder="${t('أدخل الرمز','Enter code')}" aria-label="${t('كوبون الخصم','Coupon')}"><button type="button" class="btn o" id="ck-apply">${t('تطبيق','Apply')}</button></div><p class="ck-cpm" role="status"></p></section>
   </div>
   <aside class="ck-sum"><img src="${cover(c)}" alt=""><h3>${bd(c.t[l])}</h3>
    <dl><div><dt>${t('سعر الدورة','Course price')}</dt><dd>${usd(c.old||c.price)}</dd></div>${c.old>c.price?`<div class="d"><dt>${t('الخصم','Discount')}</dt><dd>- ${usd(c.old-c.price)}</dd></div>`:''}<div class="tot"><dt>${t('الإجمالي','Total')}</dt><dd>${usd(c.price)}</dd></div><div class="omr"><dt>${t('المبلغ المحصّل بالريال العماني','Charged in Omani rials')}</dt><dd>${omr3(c.price)}</dd></div></dl>
    <button type="button" class="btn g" id="ck-pay">${IC.lock}${t('ادفع','Pay')} ${usd(c.price)}</button>
    <p class="cp-note">${t('بالضغط على ادفع فأنت توافق على شروط الاستخدام وسياسة الاسترجاع.','By paying you agree to the terms of use and refund policy.')}</p></aside></div>`;return true};
 PG.checkout.addEventListener('click',e=>{const k=PG.checkout.dataset.k,c=BY[k];
  if(e.target.closest('#ck-apply')){$i('ck-cpn').value.trim()?PG.checkout.querySelector('.ck-cpm').textContent=t('الكوبون غير صالح أو منتهي. الكوبونات تتفعّل مع التشغيل الفعلي.','This coupon is not valid. Coupons go live with the real launch.'):$i('ck-cpn').focus();return}
  const b=e.target.closest('#ck-pay');if(!b||b.disabled)return;b.disabled=true;b.innerHTML=`<span class="ck-spin" aria-hidden="true"></span>${t('جارٍ الدفع عبر أموال باي...','Paying with Amwal Pay...')}`;
  setTimeout(()=>{const no='ETQ-'+String(10241+ST.inv.length);ST.own[k]={at:Date.now(),done:[],cert:null};ST.inv.unshift({no,k,amt:c.price,at:Date.now()});save();const no2=(ST.inv.find(v=>v.k===k)||{}).no||no;
   body('checkout').innerHTML=`<div class="wrap ck-ok"><div class="ok-ic">${IC.chk}</div><h2>${t('تم الدفع بنجاح','Payment successful')}</h2><p>${t(`أصبحت مشتركاً في <b>${bd(c.t[0])}</b>. أرسلنا الفاتورة رقم <bdi>${no2}</bdi> إلى بريدك.`,`You are now enrolled in <b>${esc(c.t[1])}</b>. Invoice <bdi>${no2}</bdi> was sent to your email.`)}</p><div class="ck-oka"><a class="btn g" href="#learn/${k}">${IC.play}${t('ابدأ التعلم الآن','Start learning now')}</a><a class="btn o" href="#account">${t('اذهب إلى حسابي','Go to my account')}</a></div></div>`;PG.checkout.scrollTop=0;renderSec()},1400)});
 /* learn */
 R.learn=(k,ix)=>{const c=BY[k];if(!c||c.soon)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(!owns(k)){history.replaceState(null,'','#course/'+k);return 'redo'}
  setBack('learn','#account',t('دوراتي','My courses'));const o=ST.own[k],ls=lessons(c);let i=ix==null?Math.min(ls.findIndex((_,x)=>!o.done.includes(x)),ls.length-1):Math.max(0,Math.min(+ix,ls.length-1));if(i<0)i=0;
  const cur=ls[i],p=prog(k),ex=isQz(cur.s,cur.tt),done=o.done.includes(i);o.last=Date.now();o.li=i;save();
  body('learn').innerHTML=`<div class="ln"><aside class="ln-side"><div class="ln-hd"><b>${esc(c.code)}</b><span>${p}% ${t('مكتمل','complete')}</span><u><i style="width:${p}%"></i></u></div>
   <div class="ln-list">${c.cur.map(([s,n],si)=>`<details${si===cur.si?' open':''}><summary dir="auto"><b dir="ltr">${esc(s)}</b><span>${ls.filter((x,xi)=>x.si===si&&o.done.includes(xi)).length}/${n}</span></summary><ol>${ls.map((x,xi)=>x.si!==si?'':`<li><a dir="auto" href="#learn/${k}/${xi}"${xi===i?' aria-current="true"':''} class="${o.done.includes(xi)?'dn':''}">${o.done.includes(xi)?IC.chk:isQz(s,x.tt)?IC.quiz:IC.vid}<span>${lTitle(x)}</span></a></li>`).join('')}</ol></details>`).join('')}</div></aside>
   <div class="ln-main"><div class="ln-video${ex?' isq':''}">${ex?`<div class="qz" id="qz"></div>`:`<img src="${c.img?`img/courses/${c.wide||c.img}.webp`:cover(c)}" alt=""><button type="button" class="ln-play" aria-label="${t('تشغيل الدرس','Play lesson')}">${IC.play}</button><span class="ln-wm">${esc(ST.u.e)}</span>`}</div>
    <div class="ln-bar"><div><span class="muted"><bdi dir="ltr">${esc(cur.s)}</bdi> · ${t('الدرس','Lesson')} ${cur.j+1} ${t('من','of')} ${cur.n}</span><h2>${cur.tt?`<bdi dir="ltr">${esc(cur.tt)}</bdi>`:`${t('الدرس','Lesson')} ${cur.j+1}`}</h2></div>
     <div class="ln-acts">${i>0?`<a class="btn o" href="#learn/${k}/${i-1}">${t('السابق','Previous')}</a>`:''}<button type="button" class="btn g" id="ln-done" data-i="${i}">${done?t('الدرس التالي','Next lesson'):t('أكملت، التالي','Mark complete, next')}</button></div></div>
    <p class="ln-msg muted" role="status"></p>
    <p class="ln-demo"><button type="button" class="lnk" id="ln-all">${t('للتجربة: أكمل كل الدروس واحصل على الشهادة','Demo: complete all lessons and get the certificate')}</button></p></div></div>`;
  PG.learn.dataset.i=i;return true};
 const finish=k=>{const o=ST.own[k];if(o.done.length>=BY[k].lec&&!o.cert){o.cert={no:'ETQ-C-'+String(2601+Object.values(ST.own).filter(x=>x.cert).length).padStart(4,'0'),at:Date.now()}}};
 PG.learn.addEventListener('click',e=>{const k=PG.learn.dataset.k,o=ST.own[k];if(!o)return;
  if(e.target.closest('.ln-play')){PG.learn.querySelector('.ln-msg').textContent=t('مشغّل الفيديو المحمي (Vimeo) يتفعّل مع التشغيل الفعلي.','The protected video player (Vimeo) goes live with the real launch.');return}
  const a=e.target.closest('.ln-list a,.ln-acts a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));route();return}
  if(e.target.closest('#ln-all')){o.done=lessons(BY[k]).map((_,x)=>x);finish(k);save();history.replaceState(null,'','#cert/'+k);route();return}
  const b=e.target.closest('#ln-done');if(!b)return;const i=+b.dataset.i;if(!o.done.includes(i))o.done.push(i);finish(k);save();
  if(o.cert&&o.done.length>=BY[k].lec&&i===BY[k].lec-1){history.replaceState(null,'','#cert/'+k);route();return}
  history.replaceState(null,'',`#learn/${k}/${Math.min(i+1,BY[k].lec-1)}`);route()});
 /* certificate */
 R.cert=k=>{const c=BY[k],o=ST.own[k];if(!c||!o||!o.cert||!ST.u){history.replaceState(null,'','#account/certs');return 'redo'}setBack('cert','#account/certs',t('شهاداتي','My certificates'));
  body('cert').innerHTML=`<div class="wrap ct"><div class="ct-paper"><img class="ct-logo" src="img/logo-gold.webp" alt="إتقان"><p class="ct-k">${t('شهادة إتمام','Certificate of completion')}</p><p>${t('تشهد إتقان للاستشارات وإدارة المشاريع والتدريب بأن','Ettqan Consulting, Project Management and Training certifies that')}</p><h2>${esc(ST.u.n)}</h2><p>${t('أتمّ بنجاح','has successfully completed')}</p><h3>${bd(c.t[L()])}</h3><p class="muted">${c.h} ${t('ساعة تدريبية','training hours')} · ${dts(o.cert.at)}</p>
   <div class="ct-foot"><div><b>${t('رقم الشهادة','Certificate no.')}</b><bdi>${esc(o.cert.no)}</bdi></div><div><b>${t('التحقق','Verify')}</b><a href="#verify/${esc(o.cert.no)}"><bdi>ettqan.com/verify</bdi></a></div></div></div>
   <div class="ct-acts"><button type="button" class="btn g" id="ct-print">${IC.print}${t('اطبع أو احفظ PDF','Print or save PDF')}</button><a class="btn o" href="#course/${k}">${t('قيّم الدورة','Review the course')}</a></div><p class="ln-msg muted" role="status"></p></div>`;return true};
 PG.cert.addEventListener('click',e=>{if(e.target.closest('#ct-print')){certPrep();try{print()}catch(x){}setTimeout(certDone,1000);PG.cert.querySelector('.ln-msg').textContent=t('إذا ما ظهرت نافذة الطباعة، افتح الصفحة في المتصفح مباشرة.','If no print window opened, open the page directly in your browser.')}});
 /* account */
 R.account=tab=>{if(!ST.u){history.replaceState(null,'','#login');return 'redo'}tab=['home','courses','plan','certs','invoices','profile'].includes(tab)?tab:'home';setBack('account','#top',t('العودة إلى الموقع','Back to the site'));
  const l=L(),mine=Object.keys(ST.own).filter(k=>BY[k]),certs=mine.filter(k=>ST.own[k].cert);
  const T=[['home',IC.home,t('الرئيسية','Overview')],['courses',IC.grid,t('دوراتي','My courses'),mine.length],['plan',IC.cal,t('جدول المذاكرة','Study plan')],['certs',IC.award,t('شهاداتي','Certificates'),certs.length],['invoices',IC.inv,t('الفواتير','Invoices'),ST.inv.length],['profile',IC.user,t('الملف الشخصي','Profile')]];
  let main='';
  if(tab==='courses')main=mine.length?`<ul class="ac-courses">${mine.map(k=>{const c=BY[k],p=prog(k);return `<li><img src="${cover(c)}" alt=""><div><h3>${bd(c.t[l])}</h3><div class="cp-pbar"><span>${p===100?t('مكتملة','Completed'):t('التقدم','Progress')}</span><b>${p}%</b><u><i style="width:${p}%"></i></u></div><div class="ac-a"><a class="btn g" href="#learn/${k}">${p?t('تابع','Continue'):t('ابدأ','Start')}</a>${ST.own[k].cert?`<a class="btn o" href="#cert/${k}">${t('الشهادة','Certificate')}</a>`:''}</div></div></li>`}).join('')}</ul>`:`<div class="ac-empty">${IC.book}<p>${t('ما عندك دورات للحين. اختر دورتك الأولى وابدأ اليوم.','No courses yet. Pick your first course and start today.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  if(tab==='home')main=acHome(mine);if(tab==='plan')main=acPlan(mine);
  if(tab==='certs')main=certs.length?`<ul class="ac-certs">${certs.map(k=>`<li>${IC.award}<div><b>${bd(BY[k].t[l])}</b><span><bdi>${esc(ST.own[k].cert.no)}</bdi> · ${dts(ST.own[k].cert.at)}</span></div><a class="btn o" href="#cert/${k}">${t('عرض','View')}</a><a class="btn o" href="#verify/${esc(ST.own[k].cert.no)}">${t('رابط التحقق','Verify link')}</a></li>`).join('')}</ul>`:`<div class="ac-empty">${IC.award}<p>${t('تظهر شهاداتك هنا بعد إتمام كل دروس الدورة.','Your certificates appear here once you finish all lessons of a course.')}</p></div>`;
  if(tab==='invoices')main=ST.inv.length?`<div class="ac-tw"><table class="ac-inv"><thead><tr><th>${t('رقم الفاتورة','Invoice')}</th><th>${t('الدورة','Course')}</th><th>${t('التاريخ','Date')}</th><th>${t('المبلغ','Amount')}</th><th>${t('الحالة','Status')}</th></tr></thead><tbody>${ST.inv.map(v=>`<tr><td><bdi>${esc(v.no)}</bdi></td><td><bdi>${esc(BY[v.k]?.code||v.k)}</bdi></td><td>${dts(v.at)}</td><td>${usd(v.amt)}<small class="omr">${omr3(v.amt)}</small></td><td>${v.st==='refund'?`<span class="rf">${t('مستردة','Refunded')}</span>`:`<span class="ok">${t('مدفوعة','Paid')}</span>`}</td></tr>`).join('')}</tbody></table></div>`:`<div class="ac-empty">${IC.inv}<p>${t('ما فيه فواتير للحين.','No invoices yet.')}</p></div>`;
  if(tab==='profile')main=`<form class="ac-prof" id="ac-prof" novalidate><div class="ap-pic"><i aria-hidden="true">${avi()}</i><div><b>${t('الصورة الشخصية','Profile photo')}</b><span class="muted">${t('صورة مربعة واضحة لوجهك، بحد أقصى 5 ميجابايت.','A clear square photo of your face, up to 5 MB.')}</span><div class="ac-a"><label class="btn o ap-up"><input type="file" id="ap-pic" accept="image/png,image/jpeg,image/webp">${ST.u.pic?t('غيّر الصورة','Change photo'):t('ارفع صورة','Upload photo')}</label>${ST.u.pic?`<button type="button" class="btn o" id="ap-rm">${t('احذف الصورة','Remove photo')}</button>`:''}</div><span class="err" id="ap-err" role="alert"></span></div></div><div class="fld"><label for="ap-n">${t('الاسم الكامل (كما يظهر في الشهادة)','Full name (as on your certificate)')}</label><input id="ap-n" name="n" value="${esc(ST.u.n)}" autocomplete="name"><span class="err"></span></div><div class="fld"><label for="ap-e">${t('البريد الإلكتروني','Email')}</label><input id="ap-e" name="e" type="email" dir="ltr" value="${esc(ST.u.e)}"><span class="err"></span></div><div class="fld"><label for="ap-ph">${t('رقم الهاتف','Phone')}</label><div class="ph"><span>+968</span><input id="ap-ph" name="ph" type="tel" value="${esc(ST.u.ph||'')}"></div><span class="err"></span></div><div class="lg-msg" role="status" hidden></div><div class="ac-a"><button class="btn g" type="submit">${t('حفظ التغييرات','Save changes')}</button><button type="button" class="btn o" id="ac-out">${IC.out}${t('تسجيل الخروج','Sign out')}</button></div></form>`;
  body('account').innerHTML=`<div class="wrap ac"><div class="ac-hd"><i aria-hidden="true">${avi()}</i><div><h2>${t('أهلاً','Hello')} ${esc(first(ST.u.n))}</h2><p class="muted">${t('واصل رحلتك، كل درس يقرّبك من شهادتك.','Keep going. Every lesson brings you closer to your certificate.')}</p></div></div>
   <div class="ac-grid"><nav class="ac-nav" aria-label="${t('حسابي','My account')}">${T.map(([id,ic,x,n])=>`<a href="#account/${id}"${id===tab?' aria-current="page"':''}>${ic}<span>${x}</span>${n!=null?`<em>${n}</em>`:''}</a>`).join('')}</nav><div class="ac-main">${main}</div></div></div>`;
  PG.account.dataset.tab=tab;return true};
 PG.account.addEventListener('click',e=>{const a=e.target.closest('.ac-nav a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));route();return}
  if(e.target.closest('#ac-out')){ST.u=null;save();renderSec();history.replaceState(null,'','#top');route()}});
 PG.account.addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل.','Enter your full name.'):'');ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً صحيحاً.','Enter a valid email.'):'')&&ok;ok=setErr(f.ph,f.ph.value&&!PH.test(f.ph.value.replace(/\D/g,''))?t('رقم عماني من 8 أرقام.','An 8-digit Omani number.'):'')&&ok;if(!ok)return;
  ST.u={...ST.u,n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,'')};ST.prev=ST.u;save();const m=f.querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${t('تم حفظ بياناتك.','Your details were saved.')}</span>`;PG.account.querySelector('.ac-hd h2').textContent=t('أهلاً ','Hello ')+first(ST.u.n)});
 /* ---------- login / signup ---------- */
 const lp=PG.login;let lCtx=null;
 const tab=up=>{$i('lg-tin').setAttribute('aria-selected',!up);$i('lg-tup').setAttribute('aria-selected',up);$i('lg-in').hidden=up;$i('lg-up').hidden=!up};
 const ctx=()=>{const c=lCtx&&BY[lCtx],box=$i('lg-ctx');box.hidden=!c||c.soon;if(c&&!c.soon)box.innerHTML=`<img src="${badge(c.k)}" alt="" width="40" height="40"><span>${t(`سجّل دخولك أو أنشئ حساباً لإكمال شراء <b>${bd(c.t[0])}</b> بسعر ${usd(c.price)}.`,`Sign in or create an account to buy <b>${esc(c.t[1])}</b> for ${usd(c.price)}.`)}</span>`};
 R.login=(k,up)=>{if(ST.u){history.replaceState(null,'',k&&BY[k]&&!BY[k].soon?'#checkout/'+k:'#account');return 'redo'}lCtx=k&&BY[k]?k:null;ctx();tab(up);lp.querySelectorAll('.lg-msg').forEach(m=>m.hidden=true);return true};
 lp.querySelector('.lg-back').addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',lCtx?'#course/'+lCtx:'#top');route()});
 lp.addEventListener('click',e=>{const a=e.target.closest('.lg-alt a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href')+(lCtx?'/'+lCtx:''));route()}});
 $i('lg-tin').addEventListener('click',()=>{history.replaceState(null,'','#login'+(lCtx?'/'+lCtx:''));route()});
 $i('lg-tup').addEventListener('click',()=>{history.replaceState(null,'','#signup'+(lCtx?'/'+lCtx:''));route()});
 lp.querySelector('.lg-tabs').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const up=$i('lg-tup').getAttribute('aria-selected')!=='true';const b=up?$i('lg-tup'):$i('lg-tin');b.click();b.focus()}});
 lp.querySelectorAll('.eye').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling,s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-label',s?t('إخفاء كلمة المرور','Hide password'):t('إظهار كلمة المرور','Show password'))}));
 $i('lg-forgot').addEventListener('click',e=>{e.preventDefault();fpOpen()});
 const setErr=(inp,msg)=>{const f=inp.closest('.fld');f.classList.toggle('bad',!!msg);f.querySelector('.err').textContent=msg||'';inp.setAttribute('aria-invalid',!!msg);return !msg};
 const EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,PH=/^[79]\d{7}$/;
 const signed=()=>{save();renderSec();history.replaceState(null,'',lCtx&&BY[lCtx]&&!BY[lCtx].soon?'#checkout/'+lCtx:'#account');route()};
 $i('lg-in').addEventListener('submit',e=>{e.preventDefault();const f=e.target,em=f.e.value.trim(),pw=f.p.value,digits=em.replace(/\D/g,'').slice(-8);
  let ok=setErr(f.e,!em?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(em)&&!PH.test(digits)?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):''));
  ok=setErr(f.p,!pw?t('أدخل كلمة المرور.','Enter your password.'):'')&&ok;if(!ok){f.querySelector('[aria-invalid=true]').focus();return}
  /*DEMO*/
  if(BR){const r=BR.login(em,digits,pw);if(r.err){const i=r.f==='p'?f.p:f.e;setErr(i,r.err);i.focus();return}if(r.u){ST={u:r.u,prev:r.u,own:{},inv:[],plan:(ST.prev&&ST.prev.e===r.u.e&&ST.plan)||{}};f.reset();signed();return}}
  const prev=ST.prev&&(ST.prev.e===em||ST.prev.ph===digits)?ST.prev:null;
  ST.u=prev||{n:EM.test(em)?em.split('@')[0].replace(/[._-]+/g,' '):t('طالب إتقان','Ettqan learner'),e:EM.test(em)?em:'',ph:EM.test(em)?'':digits};f.reset();signed()});
 $i('lg-up').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;
  ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل (الاسم الأول واسم العائلة على الأقل).','Enter your full name (first and last name at least).'):'')&&ok;
  ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً إلكترونياً صحيحاً.','Enter a valid email address.'):'')&&ok;
  ok=setErr(f.ph,!PH.test(f.ph.value.replace(/\D/g,''))?t('أدخل رقماً عمانياً من 8 أرقام يبدأ بـ 7 أو 9.','Enter an 8-digit Omani number starting with 7 or 9.'):'')&&ok;
  ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;
  const tm=f.t.closest('label');tm.classList.toggle('bad',!f.t.checked);ok=f.t.checked&&ok;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.t).focus();return}
  let sid;if(BR){const r=BR.signup(f.n.value.trim(),f.e.value.trim(),f.ph.value.replace(/\D/g,''),f.p.value);if(r.err){const i=r.f==='ph'?f.ph:f.e;setErr(i,r.err);i.focus();return}sid=r.sid}
  ST.u={n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,''),...(sid?{sid}:{})};ST.prev=ST.u;f.reset();signed()});
 lp.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(i.closest('.fld.bad'))setErr(i,'');if(i.name==='t')i.closest('label').classList.remove('bad')}));
 /* ---------- account: overview, study plan, exams ---------- */
 const DAY=864e5,WD=[['الأحد','Sun'],['الاثنين','Mon'],['الثلاثاء','Tue'],['الأربعاء','Wed'],['الخميس','Thu'],['الجمعة','Fri'],['السبت','Sat']];
 const iso=d=>{const x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
 const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
 const dshort=d=>new Date(d).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
 const nextLesson=k=>{const c=BY[k],o=ST.own[k],ls=lessons(c);if(o.li!=null&&!o.done.includes(o.li))return o.li;const n=ls.findIndex((_,i)=>!o.done.includes(i));return n<0?ls.length-1:n};
 /* next live session: Sunday and Tuesday 8:30 PM Muscat (16:30 UTC) */
 const nextLive=c=>{if(!c.sch||!c.sch.wd)return null;const now=Date.now(),b=new Date();for(let i=0;i<9;i++){const d=Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()+i,c.sch.hm[0]-4,c.sch.hm[1]);if(d>now&&c.sch.wd.includes(new Date(d).getUTCDay()))return d}return null};
 const liveTxt=d=>new Date(d).toLocaleString(EN()?'en-GB':'ar-OM-u-nu-latn',{timeZone:'Asia/Muscat',weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'});
 const acHome=mine=>{if(!mine.length)return `<div class="ac-empty">${IC.book}<p>${t('ما عندك دورات للحين. اختر دورتك الأولى وابدأ اليوم.','No courses yet. Pick your first course and start today.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  const l=L(),act=mine.filter(k=>prog(k)<100),k=(act.length?act:mine).slice().sort((a,b)=>(ST.own[b].last||ST.own[b].at||0)-(ST.own[a].last||ST.own[a].at||0))[0],c=BY[k],p=prog(k),ni=nextLesson(k),nx=lessons(c)[ni];
  const cont=`<section class="ah-cont"><img src="${cover(c)}" alt=""><div class="ah-in"><span class="ah-k">${p?t('تابع من حيث وقفت','Pick up where you left off'):t('ابدأ دورتك','Start your course')}</span><h3>${bd(c.t[l])}</h3>
   <p class="ah-next" dir="auto">${isQz(nx.s,nx.tt)?IC.quiz:IC.vid}<span>${lTitle(nx)}</span><small><bdi dir="ltr">${esc(nx.s)}</bdi></small></p>
   <div class="cp-pbar"><span>${t('التقدم','Progress')}</span><b>${p}%</b><u><i style="width:${p}%"></i></u></div>
   <div class="ac-a"><a class="btn g" href="#learn/${k}/${ni}">${IC.play}${p?t('تابع الدرس','Continue lesson'):t('ابدأ أول درس','Start first lesson')}</a><a class="btn o" href="#course/${k}">${t('صفحة الدورة','Course page')}</a></div></div></section>`;
  const lv=mine.map(x=>[x,nextLive(BY[x])]).filter(x=>x[1]).sort((a,b)=>a[1]-b[1])[0];
  const live=lv?`<section class="ah-card ah-live"><h3>${IC.live}${t('الجلسة المباشرة القادمة','Next live session')}</h3><p class="ah-when">${esc(liveTxt(lv[1]))}</p><p class="muted">${t('بتوقيت مسقط','Muscat time')} · <bdi>${esc(BY[lv[0]].code)}</bdi> · Zoom</p><button type="button" class="btn o" disabled>${t('رابط الجلسة','Session link')}</button><small class="muted">${t('يظهر الرابط هنا قبل الجلسة بـ 15 دقيقة.','The link shows here 15 minutes before the session.')}</small></section>`
   :`<section class="ah-card ah-live"><h3>${IC.live}${t('الجلسات المباشرة','Live sessions')}</h3><p class="muted">${t('دوراتك الحالية مسجّلة، تقدر تتابعها في أي وقت يناسبك.','Your current courses are recorded. Learn at any time that suits you.')}</p></section>`;
  const pk=mine.find(x=>ST.plan&&ST.plan[x]);let today;
  if(pk){const sc=planSched(pk),td=iso(Date.now()),row=sc&&sc.rows.find(r=>r.d===td),nr=sc&&sc.rows.find(r=>r.d>td);
   today=`<section class="ah-card"><h3>${IC.cal}${t('مذاكرة اليوم','Today\'s study')}</h3>${row?`<ul class="ah-today">${row.items.map(i=>{const x=sc.ls[i],dn=ST.own[pk].done.includes(i);return `<li dir="auto" class="${dn?'dn':''}">${dn?IC.chk:isQz(x.s,x.tt)?IC.quiz:IC.vid}<a href="#learn/${pk}/${i}">${lTitle(x)}</a></li>`}).join('')}</ul>`:`<p class="muted">${t('ما عندك مذاكرة اليوم.','No study planned for today.')}${nr?` ${t('موعدك القادم','Next session')}: ${esc(dshort(fromIso(nr.d)))}.`:''}</p>`}<a class="lnk" href="#account/plan">${t('اعرض الجدول كامل','See the full plan')}</a></section>`}
  else today=`<section class="ah-card"><h3>${IC.cal}${t('جدول المذاكرة','Study plan')}</h3><p class="muted">${t('حدد موعد اختبارك وأيام مذاكرتك، ونوزّع لك الدروس على الأيام.','Set your exam date and study days, and we spread the lessons across them.')}</p><a class="btn o" href="#account/plan">${t('سوِّ جدولك','Create your plan')}</a></section>`;
  return cont+`<div class="ah-row">${live}${today}</div>`};
 /* study plan (temporary version until the final template) */
 let planK=null,planEdit=false;
 const avgMin=c=>c.h*60/c.lec;
 const planSched=k=>{const p=ST.plan&&ST.plan[k],c=BY[k];if(!p||!c)return null;const ls=lessons(c),dates=[];
  for(let d=fromIso(p.start);d<fromIso(p.exam);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1))if(p.days.includes(d.getDay()))dates.push(iso(d));
  if(!dates.length)return {ls,rows:[],short:true};const cap=Math.max(1,Math.floor(p.mins/avgMin(c))),need=Math.ceil(ls.length/dates.length),per=Math.max(cap,need);
  const rows=[];for(let i=0;i<dates.length&&i*per<ls.length;i++)rows.push({d:dates[i],items:Array.from({length:Math.min(per,ls.length-i*per)},(_,j)=>i*per+j)});
  return {ls,rows,short:need>cap,per}};
 const planStat=(k,sc)=>{const o=ST.own[k],td=iso(Date.now()),due=sc.rows.filter(r=>r.d<td).flatMap(r=>r.items).filter(i=>!o.done.includes(i)).length;
  if(o.done.length>=sc.ls.length)return ['done',t('أنهيت الخطة','Plan finished')];if(!due)return ['ok',t('على المسار','On track')];return [due>3?'late':'slip',`${due>3?t('متأخر','Behind'):t('متأخر قليلاً','Slightly behind')} · ${due} ${t('دروس','lessons')}`]};
 const planForm=(k,p)=>{const d0=p||{start:iso(Date.now()),exam:iso(Date.now()+42*DAY),days:[0,2,4],mins:60};
  return `<form class="pl-form" id="pl-form" novalidate data-k="${k}"><h3>${p?t('عدّل جدولك','Edit your plan'):t('جدول مذاكرة جديد','New study plan')}</h3>
   <div class="pl-g"><div class="fld"><label for="pl-s">${t('أبدأ من','Start on')}</label><input id="pl-s" name="start" type="date" value="${d0.start}"><span class="err"></span></div>
   <div class="fld"><label for="pl-e">${t('موعد الاختبار','Exam date')}</label><input id="pl-e" name="exam" type="date" value="${d0.exam}"><span class="err"></span></div>
   <div class="fld"><label for="pl-m">${t('دقائق المذاكرة في اليوم','Study minutes a day')}</label><input id="pl-m" name="mins" type="number" min="15" max="480" step="5" value="${d0.mins}" dir="ltr"><span class="err"></span></div></div>
   <fieldset class="fld pl-days"><legend>${t('أيام المذاكرة','Study days')}</legend><div>${WD.map((w,i)=>`<label><input type="checkbox" name="d" value="${i}"${d0.days.includes(i)?' checked':''}><span>${w[L()]}</span></label>`).join('')}</div><span class="err"></span></fieldset>
   <div class="ac-a"><button class="btn g" type="submit">${p?t('حفظ وإعادة التوزيع','Save and redistribute'):t('سوِّ الجدول','Create plan')}</button>${p?`<button type="button" class="btn o" id="pl-cancel">${t('إلغاء','Cancel')}</button>`:''}</div></form>`};
 const acPlan=mine=>{if(!mine.length)return `<div class="ac-empty">${IC.cal}<p>${t('جدول المذاكرة يظهر بعد اشتراكك في دورة.','Your study plan appears once you enroll in a course.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  if(!planK||!mine.includes(planK))planK=mine[0];const k=planK,c=BY[k],p=ST.plan&&ST.plan[k],l=L();
  const pick=mine.length>1?`<div class="ap-tabs" role="tablist">${mine.map(x=>`<button type="button" role="tab" data-k="${x}" aria-selected="${x===k}"><bdi>${esc(BY[x].code)}</bdi></button>`).join('')}</div>`:'';
  if(!p||planEdit)return pick+planForm(k,p);
  const sc=planSched(k),o=ST.own[k],td=iso(Date.now()),[st,stT]=planStat(k,sc),left=Math.ceil((fromIso(p.exam)-fromIso(td))/DAY);
  const out=planCal(k,p,sc,o,td);
  return pick+`<section class="pl-hd"><div><h3>${bd(c.t[l])}</h3><p class="muted">${t('الاختبار','Exam')} ${esc(dts(fromIso(p.exam)))} · ${p.mins} ${t('دقيقة يومياً','min a day')} · ${p.days.map(i=>WD[i][l]).join(t('، ',', '))}</p></div><span class="pl-st ${st}">${stT}</span>
   <div class="cp-pbar"><span>${left>0?`${t('باقي','')} ${left} ${t('يوم على الاختبار','days to the exam')}`:t('موعد الاختبار وصل','Exam date reached')}</span><b>${prog(k)}%</b><u><i style="width:${prog(k)}%"></i></u></div>
   ${sc.short?`<p class="pl-warn">${t(`الوقت المحدد ما يكفي لكل الدروس، فوزّعنا ${sc.per} دروس في اليوم. زِد أيام المذاكرة أو الدقائق إذا تبي يوم أخف.`,`Your time does not cover every lesson, so the plan uses ${sc.per} lessons a day. Add study days or minutes for lighter days.`)}</p>`:''}
   <div class="ac-a"><button type="button" class="btn o" id="pl-edit">${t('عدّل الجدول','Edit plan')}</button><button type="button" class="btn o" id="pl-del">${t('احذف الجدول','Delete plan')}</button></div></section>
   ${sc.rows.length?out:`<p class="muted pl-none">${t('ما فيه أيام مذاكرة بين البداية وموعد الاختبار.','No study days between the start and the exam date.')}</p>`}`};

 let calM=null,calD=null;
 const planCal=(k,p,sc,o,td)=>{const by={};sc.rows.forEach(r=>by[r.d]=r.items);
  const first=sc.rows[0].d,last=sc.rows[sc.rows.length-1].d;
  if(!calM||calM.k!==k){const base=td<first?first:(td>p.exam?last:td),b=fromIso(base);calM={k,y:b.getFullYear(),m:b.getMonth()};calD=by[td]?td:(sc.rows.find(r=>r.d>=td)||sc.rows[sc.rows.length-1]).d}
  const m0=new Date(calM.y,calM.m,1),dim=new Date(calM.y,calM.m+1,0).getDate(),lead=m0.getDay(),l=L();
  const minM=fromIso(p.start),maxM=fromIso(p.exam),canP=new Date(calM.y,calM.m,0)>=new Date(minM.getFullYear(),minM.getMonth(),1),canN=new Date(calM.y,calM.m+1,1)<=maxM;
  let cells='';for(let i=0;i<lead;i++)cells+='<div class="cl-x" aria-hidden="true"></div>';
  for(let d=1;d<=dim;d++){const ds=iso(new Date(calM.y,calM.m,d)),it=by[ds],ex=ds===p.exam,dn=it&&it.every(i=>o.done.includes(i)),nd=it?it.filter(i=>o.done.includes(i)).length:0;
   const cls=['cl-d',it?'has':'',ds===td?'td':'',ds<td?'past':'',dn?'dn':'',it&&ds<td&&!dn?'late':'',ex?'ex':'',ds===calD?'sel':''].filter(Boolean).join(' ');
   const lab=`${dshort(new Date(calM.y,calM.m,d))}${it?` · ${it.length} ${t('دروس','lessons')}`:''}${ex?' · '+t('موعد الاختبار','Exam date'):''}`;
   cells+=it||ex?`<button type="button" class="${cls}" data-d="${ds}" aria-label="${esc(lab)}" aria-pressed="${ds===calD}"><b>${d}</b>${ex?`<em>${t('الاختبار','Exam')}</em>`:`<span class="cl-n">${nd}/${it.length}</span><i class="cl-bar"><u style="width:${nd/it.length*100}%"></u></i>`}</button>`:`<div class="${cls}"><b>${d}</b></div>`}
  const mt=m0.toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{month:'long',year:'numeric'});
  const sel=by[calD],sd=calD&&fromIso(calD);
  const day=sel?`<section class="cl-day"><h4>${esc(dshort(sd))}${calD===td?`<em>${t('اليوم','Today')}</em>`:''}</h4><ul>${sel.map(i=>{const x=sc.ls[i],d2=o.done.includes(i);return `<li dir="auto" class="${d2?'dn':''}">${d2?IC.chk:isQz(x.s,x.tt)?IC.quiz:IC.vid}<a href="#learn/${k}/${i}">${lTitle(x)}</a><small><bdi dir="ltr">${esc(x.s)}</bdi></small></li>`}).join('')}</ul></section>`
   :calD===p.exam?`<section class="cl-day"><h4>${esc(dshort(sd))}</h4><p class="muted">${t('يوم الاختبار، بالتوفيق.','Exam day. Good luck.')}</p></section>`:'';
  return `<div class="cl"><div class="cl-hd"><button type="button" class="cl-nav" data-cm="-1"${canP?'':' disabled'} aria-label="${t('الشهر السابق','Previous month')}">${IC.arr}</button><h4>${esc(mt)}</h4><button type="button" class="cl-nav nx" data-cm="1"${canN?'':' disabled'} aria-label="${t('الشهر التالي','Next month')}">${IC.arr}</button></div>
   <div class="cl-wd">${WD.map(w=>`<span>${w[l]}</span>`).join('')}</div><div class="cl-g">${cells}</div>
   <div class="cl-lg"><span class="k td">${t('اليوم','Today')}</span><span class="k dn">${t('مكتمل','Done')}</span><span class="k late">${t('متأخر','Behind')}</span><span class="k ex">${t('الاختبار','Exam')}</span></div></div>${day}`};
 PG.account.addEventListener('click',e=>{const n=e.target.closest('[data-cm]');if(n&&calM){const d=new Date(calM.y,calM.m+ +n.dataset.cm,1);calM.y=d.getFullYear();calM.m=d.getMonth();R.account('plan');PG.account.querySelector(`[data-cm="${n.dataset.cm}"]`)?.focus();return}
  const c=e.target.closest('.cl-d[data-d]');if(c){calD=c.dataset.d;R.account('plan');PG.account.querySelector(`.cl-d[data-d="${calD}"]`)?.focus()}});
 PG.account.addEventListener('click',e=>{const tb=e.target.closest('.ap-tabs button');if(tb){planK=tb.dataset.k;planEdit=false;calM=null;R.account('plan');return}
  if(e.target.closest('#pl-edit')){planEdit=true;R.account('plan');$i('pl-s')?.focus();return}
  if(e.target.closest('#pl-cancel')){planEdit=false;R.account('plan');return}
  const del=e.target.closest('#pl-del');if(del){if(del.dataset.sure){delete ST.plan[planK];save();planEdit=false;R.account('plan')}else{del.dataset.sure=1;del.textContent=t('اضغط مرة ثانية للتأكيد','Press again to confirm');del.classList.add('warn')}}});
 PG.account.addEventListener('submit',e=>{const f=e.target;if(f.id!=='pl-form')return;e.preventDefault();e.stopImmediatePropagation();
  const ds=[...f.querySelectorAll('input[name=d]:checked')].map(x=>+x.value),s0=f.start.value,e0=f.exam.value,m=+f.mins.value;let ok=true;
  ok=setErr(f.start,!s0?t('اختر تاريخ البداية.','Pick a start date.'):'')&&ok;
  ok=setErr(f.exam,!e0?t('اختر موعد الاختبار.','Pick the exam date.'):(s0&&fromIso(e0)-fromIso(s0)<7*DAY?t('خلّ أسبوع على الأقل بين البداية والاختبار.','Leave at least a week before the exam.'):''))&&ok;
  ok=setErr(f.mins,!(m>=15&&m<=480)?t('من 15 إلى 480 دقيقة.','Between 15 and 480 minutes.'):'')&&ok;
  const fs=f.querySelector('.pl-days');fs.classList.toggle('bad',!ds.length);fs.querySelector('.err').textContent=ds.length?'':t('اختر يوماً واحداً على الأقل.','Pick at least one day.');ok=ds.length&&ok;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.querySelector('input[name=d]')).focus();return}
  ST.plan=ST.plan||{};ST.plan[f.dataset.k]={start:s0,exam:e0,days:ds.sort(),mins:m};save();planEdit=false;calM=null;R.account('plan')},true);
 const acExams=mine=>{const rows=mine.flatMap(k=>lessons(BY[k]).map((x,i)=>({k,i,x})).filter(r=>isQz(r.x.s,r.x.tt)));
  if(!rows.length)return `<div class="ac-empty">${IC.quiz}<p>${mine.length?t('دوراتك الحالية ما فيها اختبارات.','Your current courses have no exams.'):t('الاختبارات التجريبية تظهر بعد اشتراكك في دورة.','Practice exams appear once you enroll in a course.')}</p></div>`;
  const by={};rows.forEach(r=>(by[r.k]=by[r.k]||[]).push(r));
  return `<p class="muted ex-intro">${t('اختبارات تدريبية بنمط الاختبار الدولي. درجة النجاح 70%، وتقدر تعيد أي اختبار.','Exam-style practice tests. The pass mark is 70%, and you can retake any test.')}</p>`+Object.entries(by).map(([k,rs])=>`<section class="ex-c"><h3><bdi>${esc(BY[k].code)}</bdi><span class="muted">${rs.length} ${t('اختبار','tests')}</span></h3><ul>${rs.map(r=>{const sc=(ST.own[k].qz||{})[r.i];return `<li>${IC.quiz}<div><b><bdi dir="ltr">${esc(r.x.tt||r.x.s)}</bdi></b><span class="muted"><bdi dir="ltr">${esc(r.x.s)}</bdi></span></div>${sc!=null?`<span class="ex-sc ${sc>=70?'ok':'no'}">${sc}%</span>`:`<span class="ex-sc">${t('لم يُحل','Not taken')}</span>`}<a class="btn o" href="#learn/${k}/${r.i}">${sc!=null?t('أعد','Retake'):t('ابدأ','Start')}</a></li>`}).join('')}</ul></section>`).join('')};
 /* ---------- practice quiz player (sample questions for the demo) ---------- */
 const QB=[
  {q:'A team member has missed several deadlines in a row. What should the project manager do first?',qa:'أحد أعضاء الفريق تأخر في تسليم عدة مهام متتالية. ما أول ما يجب أن يفعله مدير المشروع؟',o:['Escalate the issue to the functional manager','Meet the team member privately to understand the cause','Reassign the tasks to another team member','Raise the issue in the next status meeting'],oa:['تصعيد المشكلة إلى المدير الوظيفي','الاجتماع بالعضو على انفراد لفهم السبب','إسناد المهام إلى عضو آخر','طرح المشكلة في اجتماع الحالة القادم'],a:1},
  {q:'In an adaptive project, who is mainly responsible for ordering the product backlog?',qa:'في مشروع تكيّفي، من المسؤول الرئيسي عن ترتيب قائمة متطلبات المنتج؟',o:['The Scrum Master','The development team','The product owner','The project sponsor'],oa:['مدير السكرم','فريق التطوير','مالك المنتج','راعي المشروع'],a:2},
  {q:'A key stakeholder asks for a change to an approved deliverable. What should the project manager do first?',qa:'طلب أحد أصحاب المصلحة الرئيسيين تغييراً على مُخرَج معتمد. ما أول ما يجب أن يفعله مدير المشروع؟',o:['Make the change to keep the stakeholder satisfied','Assess the impact of the change on the project','Reject the request because the scope is baselined','Update the schedule to absorb the change'],oa:['تنفيذ التغيير لإرضاء صاحب المصلحة','تقييم أثر التغيير على المشروع','رفض الطلب لأن النطاق معتمد','تحديث الجدول الزمني لاستيعاب التغيير'],a:1},
  {q:'Which document formally authorizes the existence of a project?',qa:'ما الوثيقة التي تعتمد وجود المشروع رسمياً؟',o:['Project management plan','Business case','Project charter','Stakeholder register'],oa:['خطة إدارة المشروع','دراسة الجدوى','ميثاق المشروع','سجل أصحاب المصلحة'],a:2},
  {q:'The team identifies a risk that is outside the project manager\'s authority. What is the best response?',qa:'حدد الفريق خطراً خارج صلاحيات مدير المشروع. ما أفضل استجابة؟',o:['Accept the risk','Escalate the risk','Mitigate the risk','Avoid the risk'],oa:['قبول الخطر','تصعيد الخطر','تخفيف الخطر','تجنّب الخطر'],a:1}];
 let QZ=null;
 const wmBg=()=>{const s=`${ST.u?.e||''}${ST.u?.ph?' · +968 '+ST.u.ph:''}`.replace(/[<&"]/g,'');const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="340" height="190"><text x="170" y="95" text-anchor="middle" transform="rotate(-24 170 95)" font-family="Arial,sans-serif" font-size="14" fill="#202940" fill-opacity=".09">${s}</text></svg>`;return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`};
 const qzScore=()=>QZ.ans.filter((x,i)=>x===QB[i].a).length;
 const qzNav=()=>`<nav class="qz-map" aria-label="${t('خريطة الأسئلة','Question map')}"><div class="qz-mh"><b>${t('الأسئلة','Questions')}</b><span>${QZ.ans.filter(x=>x!=null).length}/${QB.length} ${t('مجاب','answered')}</span></div><ol>${QB.map((_,i)=>{const r=QZ.st==='end',ok=QZ.ans[i]===QB[i].a;return `<li><button type="button" data-qn="${i}" class="${i===QZ.q&&!r?'cur ':''}${QZ.ans[i]!=null?'ans ':''}${QZ.flag.includes(i)?'flg ':''}${r?(ok?'ok':'no'):''}" aria-label="${t('السؤال','Question')} ${i+1}${QZ.flag.includes(i)?' · '+t('معلَّم','flagged'):''}"${i===QZ.q&&!r?' aria-current="true"':''}>${i+1}</button></li>`}).join('')}</ol>
   <div class="qz-lg"><span class="k ans">${t('مجاب','Answered')}</span><span class="k flg">${t('معلَّم للمراجعة','Flagged')}</span><span class="k">${t('بدون إجابة','Unanswered')}</span></div></nav>`;
 const qzOpts=(q,i,rev)=>q.o.map((x,j)=>{const sel=QZ.ans[i]===j,c=rev?(j===q.a?'r':sel?'w':''):'';return `<label class="${c}"><input type="radio" name="qz${i}" value="${j}"${sel?' checked':''}${rev?' disabled':''}><span>${String.fromCharCode(65+j)}</span><div>${esc(x)}${QZ.tr?`<small dir="rtl">${esc(q.oa[j])}</small>`:''}</div></label>`}).join('');
 const qzDraw=()=>{const el=$i('qz');if(!el||!QZ)return;const o=ST.own[QZ.k],best=(o.qz||{})[QZ.i];el.style.setProperty('--wm',wmBg());el.classList.toggle('live',QZ.st==='q');
  if(QZ.st==='intro'){el.innerHTML=`<div class="qz-in">${IC.quiz}<b><bdi dir="ltr">${esc(QZ.title)}</bdi></b><p>${QB.length} ${t('أسئلة','questions')} · ${t('درجة النجاح 70%','Pass mark 70%')}${best!=null?` · ${t('أفضل نتيجة','Best score')} ${best}%`:''}</p><ul class="qz-rules"><li>${t('تنقّل بين الأسئلة بحرية، وعلّم أي سؤال ترجع له قبل التسليم.','Move between questions freely, and flag any you want to revisit.')}</li><li>${t('تقدر تعرض ترجمة عربية لكل سؤال.','You can show an Arabic translation of each question.')}</li><li>${t('الأسئلة محمية من النسخ، وعليها علامة مائية باسم حسابك.','Questions are protected from copying and watermarked with your account.')}</li></ul><button type="button" class="btn g" data-q="go">${best!=null?t('أعد الاختبار','Retake test'):t('ابدأ الاختبار','Start test')}</button><small>${t('أسئلة نموذجية للعرض، وتُستبدل ببنك الأسئلة الفعلي عند التشغيل.','Sample questions for the demo, replaced by the real question bank at launch.')}</small></div>`;return}
  if(QZ.st==='end'){const n=qzScore(),sc=Math.round(n/QB.length*100),pass=sc>=70;
   el.innerHTML=`<div class="qz-wrap"><div class="qz-main"><div class="qz-in qz-res">${pass?IC.award:IC.quiz}<b>${pass?t('نجحت','You passed'):t('ما وصلت لدرجة النجاح','Below the pass mark')}</b><p class="qz-sc">${sc}%</p><p>${n} ${t('من','of')} ${QB.length} ${t('إجابات صحيحة','correct')}</p><div class="ac-a"><button type="button" class="btn ${pass?'o':'g'}" data-q="go">${t('أعد الاختبار','Retake test')}</button><button type="button" class="btn o" data-q="tr" aria-pressed="${QZ.tr}">${IC.lang}${QZ.tr?t('أخفِ الترجمة','Hide translation'):t('ترجمة','Translate')}</button></div></div>
    <div class="qz-rev"><h4>${t('مراجعة الإجابات','Review answers')}</h4>${QB.map((q,i)=>`<div class="qz-rq" id="qz-r${i}"><p class="qz-t" dir="ltr"><span>${i+1}.</span> ${esc(q.q)}</p>${QZ.tr?`<p class="qz-ta">${esc(q.qa)}</p>`:''}<div class="qz-o" dir="ltr">${qzOpts(q,i,true)}</div></div>`).join('')}</div></div>${qzNav()}<i class="qz-wm" aria-hidden="true"></i></div>`;return}
  const i=QZ.q,q=QB[i],fl=QZ.flag.includes(i),last=i===QB.length-1,un=QZ.ans.slice(0,QB.length).filter(x=>x!=null).length;
  el.innerHTML=`<div class="qz-wrap"><div class="qz-main"><div class="qz-top"><span>${t('السؤال','Question')} ${i+1} ${t('من','of')} ${QB.length}</span><u><i style="width:${un/QB.length*100}%"></i></u>
    <div class="qz-tools"><button type="button" class="qz-tb" data-q="tr" aria-pressed="${QZ.tr}">${IC.lang}<span>${QZ.tr?t('أخفِ الترجمة','Hide translation'):t('ترجمة','Translate')}</span></button><button type="button" class="qz-tb${fl?' on':''}" data-q="flag" aria-pressed="${fl}">${IC.flag}<span>${fl?t('معلَّم','Flagged'):t('علّم للمراجعة','Flag for review')}</span></button></div></div>
   <p class="qz-t" dir="ltr">${esc(q.q)}</p>${QZ.tr?`<p class="qz-ta">${esc(q.qa)}</p>`:''}
   <div class="qz-o" role="radiogroup" dir="ltr" aria-label="${t('الخيارات','Options')}">${qzOpts(q,i,false)}</div>
   <div class="qz-f"><button type="button" class="btn o" data-q="prev"${i?'':' disabled'}>${t('السابق','Previous')}</button><p class="qz-warn" role="status">${QZ.warn||''}</p>${last?`<button type="button" class="btn g" data-q="end">${t('إنهاء الاختبار','Finish test')}</button>`:`<button type="button" class="btn g" data-q="next">${t('التالي','Next')}</button>`}</div></div>
   ${qzNav()}<i class="qz-wm" aria-hidden="true"></i><div class="qz-shield" aria-hidden="true">${IC.lock}<span>${t('الأسئلة مخفية، ارجع للصفحة للمتابعة.','Questions are hidden. Come back to the page to continue.')}</span></div></div>`};
 const qzFinish=()=>{QZ.st='end';QZ.warn='';const o=ST.own[QZ.k],sc=Math.round(qzScore()/QB.length*100);o.qz=o.qz||{};o.qz[QZ.i]=Math.max(sc,o.qz[QZ.i]??0);
  if(sc>=70&&!o.done.includes(QZ.i))o.done.push(QZ.i);save();const keep=QZ;R.learn(keep.k,String(keep.i));QZ=keep;qzDraw();PG.learn.scrollTo({top:0})};
 PG.learn.addEventListener('change',e=>{const m=e.target.name&&e.target.name.match(/^qz(\d+)$/);if(m&&QZ&&QZ.st==='q'){QZ.ans[+m[1]]=+e.target.value;QZ.warn='';const nav=PG.learn.querySelector('.qz-map');if(nav)nav.outerHTML=qzNav()}});
 PG.learn.addEventListener('click',e=>{const n=e.target.closest('[data-qn]');if(n&&QZ){const i=+n.dataset.qn;if(QZ.st==='end'){$i('qz-r'+i)?.scrollIntoView({behavior:'smooth',block:'center'});return}QZ.q=i;QZ.warn='';qzDraw();PG.learn.querySelector(`[data-qn="${i}"]`)?.focus();return}
  const b=e.target.closest('[data-q]');if(!b||!QZ)return;const a=b.dataset.q;
  if(a==='go'){Object.assign(QZ,{st:'q',q:0,ans:[],flag:[],warn:'',sure:false})}
  else if(a==='tr'){QZ.tr=!QZ.tr}
  else if(a==='flag'){const f=QZ.flag,j=f.indexOf(QZ.q);j<0?f.push(QZ.q):f.splice(j,1)}
  else if(a==='prev'){QZ.q=Math.max(0,QZ.q-1);QZ.warn=''}
  else if(a==='next'){QZ.q=Math.min(QB.length-1,QZ.q+1);QZ.warn=''}
  else if(a==='end'){const left=QB.length-QZ.ans.filter(x=>x!=null).length,fl=QZ.flag.length;
   if((left||fl)&&!QZ.sure){QZ.sure=true;QZ.warn=[left?t(`باقي ${left} بدون إجابة.`,`${left} unanswered.`):'',fl?t(`${fl} معلَّمة للمراجعة.`,`${fl} flagged.`):'',t('اضغط "إنهاء الاختبار" مرة ثانية للتسليم.','Press "Finish test" again to submit.')].filter(Boolean).join(' ')}else return qzFinish()}
  qzDraw();const f=PG.learn.querySelector(`[data-q="${a}"]`)||PG.learn.querySelector('#qz input:not(:disabled),#qz button');f?.focus({preventScroll:true})});
 /* protection: no copy, select, right-click, drag or print; hide questions when the page loses focus */
 const inQz=e=>QZ&&QZ.st!=='intro'&&e.target.closest&&e.target.closest('#qz');
 ['copy','cut','contextmenu','dragstart','selectstart'].forEach(ev=>PG.learn.addEventListener(ev,e=>{if(inQz(e)){e.preventDefault();if(ev!=='selectstart'&&ev!=='dragstart')qzToast()}}));
 const qzToast=()=>{const w=PG.learn.querySelector('.qz-warn');if(w){w.textContent=t('الأسئلة محمية ولا يمكن نسخها.','Questions are protected and cannot be copied.');clearTimeout(qzToast.t);qzToast.t=setTimeout(()=>{if(w.isConnected&&QZ)w.textContent=QZ.warn||''},2500)}};
 addEventListener('keydown',e=>{if(!QZ||QZ.st==='intro'||open!=='learn'||!$i('qz'))return;const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&['c','x','p','s','a','u'].includes(k)||k==='printscreen'){e.preventDefault();qzToast()}});
 const qzHide=h=>{const q=$i('qz');if(q&&QZ&&QZ.st==='q')q.classList.toggle('hid',h)};
 addEventListener('blur',()=>qzHide(true));addEventListener('focus',()=>qzHide(false));document.addEventListener('visibilitychange',()=>qzHide(document.hidden));
 {const _lr=R.learn;R.learn=(k,i)=>{const r=_lr(k,i);if(r===true&&$i('qz')){const n=+$i('ln-done').dataset.i,x=lessons(BY[k])[n];if(!QZ||QZ.k!==k||QZ.i!==n)QZ={k,i:n,title:x.tt||x.s,st:'intro',q:0,ans:[],flag:[],tr:false,warn:''};qzDraw()}else if(r===true)QZ=null;return r}}
 const certPrep=()=>{const src=PG.cert.querySelector('.ct-paper');if(!src)return;let w=$i('print-cert');if(!w){w=document.createElement('div');w.id='print-cert';document.body.appendChild(w)}w.innerHTML='';w.appendChild(src.cloneNode(true));H.classList.add('cert-print')};
 const certDone=()=>{H.classList.remove('cert-print');$i('print-cert')?.remove()};
 /* ---------- certificate verification ---------- */
 const certs=()=>Object.entries(ST.own).filter(([k,o])=>o.cert&&BY[k]).map(([k,o])=>({k,no:o.cert.no,at:o.cert.at,n:ST.u?ST.u.n:'',rev:!!o.cert.rev}));
 R.verify=no=>{setBack('verify','#top',t('العودة إلى الموقع','Back to the site'));const l=L(),q=(no||'').toUpperCase(),hit=q&&((BR&&BR.cert(q))||certs().find(x=>x.no.toUpperCase()===q));
  body('verify').innerHTML=`<div class="wrap vf"><div class="vf-box">${IC.shield}<h2>${t('التحقق من الشهادة','Verify a certificate')}</h2><p class="muted">${t('أدخل رقم الشهادة المكتوب أسفلها للتأكد أنها صادرة من إتقان.','Enter the number printed on the certificate to confirm it was issued by Ettqan.')}</p>
   <form id="vf-form" class="ck-cp" novalidate><input id="vf-no" name="no" type="text" dir="ltr" value="${esc(no||'')}" placeholder="ETQ-C-0000" aria-label="${t('رقم الشهادة','Certificate number')}" autocomplete="off"><button class="btn g" type="submit">${t('تحقق','Verify')}</button></form>
   ${q?(hit?`<div class="vf-res ${hit.rev?'no':'ok'}">${hit.rev?IC.x:IC.chk}<div><b>${hit.rev?t('هذه الشهادة صدرت من إتقان ثم أُلغيت','This certificate was issued by Ettqan and later revoked'):t('شهادة صحيحة وصادرة من إتقان','Valid certificate issued by Ettqan')}</b><dl><div><dt>${t('الاسم','Name')}</dt><dd>${esc(hit.n||'')}</dd></div><div><dt>${t('الدورة','Course')}</dt><dd>${BY[hit.k]?bd(BY[hit.k].t[l]):esc(hit.code||'')}</dd></div><div><dt>${t('الساعات','Hours')}</dt><dd>${BY[hit.k]?BY[hit.k].h:'—'}</dd></div><div><dt>${t('تاريخ الإصدار','Issued on')}</dt><dd>${dts(hit.at)}</dd></div><div><dt>${t('رقم الشهادة','Certificate no.')}</dt><dd><bdi>${esc(hit.no)}</bdi></dd></div></dl></div></div>`
    :`<div class="vf-res no">${IC.x}<div><b>${t('ما لقينا شهادة بهذا الرقم','No certificate found with this number')}</b><p>${t('تأكد من الرقم وحاول مرة ثانية، أو تواصل معنا على واتساب.','Check the number and try again, or contact us on WhatsApp.')}</p></div></div>`):''}
   <p class="ck-demo">${IC.lock}${t('نسخة تجريبية: التحقق يشمل الشهادات الصادرة في هذا المتصفح فقط.','Demo version: verification covers certificates issued in this browser only.')}</p></div></div>`;return true};
 PG.verify.addEventListener('submit',e=>{e.preventDefault();const v=$i('vf-no').value.trim();if(!v){$i('vf-no').focus();return}history.replaceState(null,'','#verify/'+encodeURIComponent(v.replace(/[^\w-]/g,'')));route();$i('vf-no')?.focus()});
 /* ---------- forgot password (simulated) ---------- */
 const fp=document.createElement('div');fp.className='lg-form';fp.id='lg-fp';fp.hidden=true;lp.querySelector('.lg-main').appendChild(fp);let fpWho='';
 const fpShow=on=>{fp.hidden=!on;lp.querySelector('.lg-tabs').hidden=on;if(on){$i('lg-in').hidden=true;$i('lg-up').hidden=true;$i('lg-ctx').hidden=true}};
 const fpDraw=step=>{fp.dataset.step=step;
  if(step===1)fp.innerHTML=`<form id="fp1" novalidate><h3>${t('نسيت كلمة المرور؟','Forgot your password?')}</h3><p class="sub">${t('أدخل بريدك أو رقم هاتفك، ونرسل لك رمز تحقق لتعيين كلمة مرور جديدة.','Enter your email or phone, and we will send you a code to set a new password.')}</p><div class="fld"><label for="fp-e">${t('البريد الإلكتروني أو رقم الهاتف','Email or phone number')}</label><input id="fp-e" name="e" type="text" dir="ltr" autocomplete="username" value="${esc(fpWho)}" placeholder="name@example.com"><span class="err"></span></div><button type="submit" class="btn g">${t('أرسل الرمز','Send code')}</button><p class="lg-alt"><a href="#login" data-fp="back">${t('رجوع لتسجيل الدخول','Back to sign in')}</a></p></form>`;
  if(step===2)fp.innerHTML=`<form id="fp2" novalidate><h3>${t('أدخل رمز التحقق','Enter the code')}</h3><p class="sub">${t('أرسلنا رمزاً من 6 أرقام إلى','We sent a 6-digit code to')} <bdi>${esc(fpWho)}</bdi>. ${t('في النسخة التجريبية أي 6 أرقام تنفع.','In this demo any 6 digits work.')}</p><div class="fld"><label for="fp-c">${t('رمز التحقق','Code')}</label><input id="fp-c" name="c" type="text" inputmode="numeric" maxlength="6" dir="ltr" autocomplete="one-time-code" placeholder="000000"><span class="err"></span></div><div class="fld"><label for="fp-p">${t('كلمة المرور الجديدة','New password')}</label><input id="fp-p" name="p" type="password" dir="ltr" autocomplete="new-password" placeholder="${t('8 أحرف على الأقل','At least 8 characters')}"><span class="err"></span></div><button type="submit" class="btn g">${t('عيّن كلمة المرور','Set password')}</button><p class="lg-alt"><a href="#login" data-fp="1">${t('غيّر البريد أو الرقم','Change email or phone')}</a></p></form>`;
  if(step===3)fp.innerHTML=`<div class="fp-ok">${IC.chk}<h3>${t('تم تغيير كلمة المرور','Password changed')}</h3><p class="sub">${t('سجّل دخولك الحين بكلمة المرور الجديدة.','Sign in now with your new password.')}</p><button type="button" class="btn g" data-fp="back">${t('تسجيل الدخول','Sign in')}</button></div>`;
  fp.querySelector('input,button')?.focus({preventScroll:true})};
 const fpOpen=()=>{fpWho=$i('li-e').value.trim();fpDraw(1);fpShow(true)};
 fp.addEventListener('click',e=>{const a=e.target.closest('[data-fp]');if(!a)return;e.preventDefault();if(a.dataset.fp==='1')fpDraw(1);else{fpShow(false);tab(false);if(fpWho)$i('li-e').value=fpWho;$i('li-p').focus()}});
 fp.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='fp1'){const v=f.e.value.trim(),dg=v.replace(/\D/g,'').slice(-8);if(!setErr(f.e,!v?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(v)&&!PH.test(dg)?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):'')))return f.e.focus();fpWho=v;fpDraw(2)}
  if(f.id==='fp2'){let ok=setErr(f.c,!/^\d{6}$/.test(f.c.value.trim())?t('الرمز 6 أرقام.','The code is 6 digits.'):'');ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;if(!ok)return f.querySelector('[aria-invalid=true]').focus();fpDraw(3)}});
 fp.addEventListener('input',e=>{if(e.target.closest('.fld.bad'))setErr(e.target,'')});
 {const _ll=R.login;R.login=(k,up)=>{fpShow(false);const r=_ll(k,up);setTimeout(()=>BR&&BR.msg&&BR.msg(),0);return r}}


 /* ---------- profile photo ---------- */
 PG.account.addEventListener('change',e=>{if(e.target.id!=='ap-pic')return;const file=e.target.files&&e.target.files[0],er=$i('ap-err');if(!file)return;
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)){er.textContent=t('اختر صورة بصيغة JPG أو PNG أو WEBP.','Choose a JPG, PNG or WEBP image.');return}
  if(file.size>5*1024*1024){er.textContent=t('حجم الصورة أكبر من 5 ميجابايت.','The image is larger than 5 MB.');return}
  const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const S=256,c=document.createElement('canvas');c.width=c.height=S;const m=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(url);
   ST.u.pic=c.toDataURL('image/jpeg',.85);ST.prev=ST.u;save();R.account('profile');const m2=PG.account.querySelector('.lg-msg');if(m2){m2.hidden=false;m2.innerHTML=IC.chk+`<span>${t('تم تحديث صورتك.','Your photo was updated.')}</span>`}};
  img.onerror=()=>{URL.revokeObjectURL(url);er.textContent=t('ما قدرنا نقرأ الصورة، جرّب صورة ثانية.','We could not read this image. Try another one.')};img.src=url});
 PG.account.addEventListener('click',e=>{if(e.target.closest('#ap-rm')){delete ST.u.pic;ST.prev=ST.u;save();R.account('profile')}});
 /* ---------- language and theme switches inside student pages ---------- */
 const tgHTML=()=>`<button type="button" class="gp-tg" data-tg="lang" lang="${EN()?'ar':'en'}" aria-label="${EN()?'العربية':'English'}">${EN()?'ع':'EN'}</button><button type="button" class="gp-tg" data-tg="theme" aria-pressed="${H.dataset.theme==='dark'}" aria-label="${t('الوضع الداكن','Dark mode')}">${H.dataset.theme==='dark'?SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'):SV('<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>')}</button>`;
 Object.values(PG).forEach(pg=>{if(!pg)return;let acts=pg.querySelector('.gp-acts');if(!acts){const b=pg.querySelector('.lg-back');if(!b)return;acts=document.createElement('div');acts.className='gp-acts';b.replaceWith(acts);acts.appendChild(b)}const w=document.createElement('div');w.className='gp-tgs';w.innerHTML=tgHTML();acts.prepend(w)});
 const tgSync=()=>document.querySelectorAll('.gp-tgs').forEach(w=>w.innerHTML=tgHTML());
 document.addEventListener('click',e=>{const b=e.target.closest('.gp-tg');if(!b)return;const k=b.dataset.tg;$i(k==='lang'?'t-lang':'t-theme')?.click();setTimeout(()=>{tgSync();document.querySelector(`.gpage:not([hidden]) .gp-tg[data-tg="${k}"]`)?.focus()},30)});
 new MutationObserver(tgSync).observe(H,{attributes:true,attributeFilter:['data-theme','lang']});
 /*BRIDGE*/
 /* ---------- router ---------- */
 let open=null,back=null,from=false;
 const show=(p,on)=>{const el=PG[p];if(on){el.hidden=false;H.classList.add('gp-open');requestAnimationFrame(()=>el.classList.add('on'))}else{el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},350)}};
 const parse=h=>{let m;if(m=h.match(/^#course\/([\w-]+)$/))return['course',m[1]];if(m=h.match(/^#checkout\/([\w-]+)$/))return['checkout',m[1]];if(m=h.match(/^#learn\/([\w-]+)(?:\/(\d+))?$/))return['learn',m[1],m[2]];if(m=h.match(/^#account(?:\/(\w+))?$/))return['account',m[1]];if(m=h.match(/^#cert\/([\w-]+)$/))return['cert',m[1]];if(m=h.match(/^#verify(?:\/([\w-]+))?$/))return['verify',m[1]];if(m=h.match(/^#(login|signup)(?:\/([\w-]+))?$/))return['login',m[2],m[1]==='signup'];return null};
 const route=()=>{let r=parse(location.hash),res,n=0;
  while(r&&n++<4){res=R[r[0]](r[1],r[2]);if(res==='redo'){r=parse(location.hash);continue}break}
  if(r&&res===true){const p=r[0];if(open&&open!==p)show(open,false);if(open!==p){if(!open)back=document.activeElement;show(p,true)}open=p;PG[p].dataset.k=r[1]||'';
   PG[p].scrollTop=0;(PG[p].querySelector('.x-back,.lg-back')).focus({preventScroll:true})}
  else if(open){show(open,false);open=null;H.classList.remove('gp-open');back&&back.focus({preventScroll:true})}};
 document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a[href^="#"]');if(!a||!a.closest('.gpage'))return;const h=a.getAttribute('href');if(a.closest('.cp-nav,.ac-nav,.ln-list,.ln-acts,.lg-alt,.ap-tabs'))return;if(parse(h)&&open){e.preventDefault();history.pushState(null,'',h);route()}});
 document.querySelectorAll('.x-back').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.getAttribute('href');history.replaceState(null,'',h);route();if(!parse(h)){const t2=document.querySelector(h);t2&&t2.scrollIntoView()}}));
 addEventListener('beforeprint',()=>{if(open==='cert')certPrep()});addEventListener('afterprint',certDone);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!document.querySelector('dialog[open]')){e.preventDefault();(PG[open].querySelector('.x-back,.lg-back')).click()}});
 addEventListener('hashchange',route);
 /* logo outline in the sign-in panel */
 {const o=document.querySelector('.sig-draw'),side=lp.querySelector('.lg-side');if(o&&side){const m=o.cloneNode(true);m.setAttribute('class','lg-sig');m.innerHTML=m.innerHTML.replace(/id="sg"/,'id="sgl"').replace(/url\(#sg\)/g,'url(#sgl)');m.querySelector('.sig-fill')?.remove();side.prepend(m);window.__sigAnim&&window.__sigAnim(m)}}
 const PHS=[['su-n','كما تريده أن يظهر في الشهادة','As it should appear on your certificate'],['su-p','8 أحرف على الأقل','At least 8 characters']];
 const phs=()=>PHS.forEach(([id,a,e])=>{const i=$i(id);if(i)i.placeholder=EN()?e:a});
 new MutationObserver(()=>{renderSec();phs();hdr();if(open&&open!=='login'){const r=parse(location.hash);r&&R[r[0]](r[1],r[2])}else if(open==='login')ctx()}).observe(H,{attributes:true,attributeFilter:['lang']});
 addEventListener('storage',e=>{if(e.key===KEY){load();hdr();renderSec()}});
 hdr();renderSec();phs();route();
})();
