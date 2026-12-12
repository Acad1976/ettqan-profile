/* Ettqan courses + student area (prototype: data saved in this browser only; payment simulated) */
(()=>{const H=document.documentElement,$i=id=>document.getElementById(id),EN=()=>H.lang==='en',t=(a,e)=>EN()?e:a,L=()=>EN()?1:0;
 const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),cal:SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:SV('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c1.9.6 3.1 2.6 3.5 5.5"/>'),chk:SV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),award:SV('<circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/>'),book:SV('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>'),lock:SV('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'),cart:SV('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 001.5 1.3h8.8a1.5 1.5 0 001.5-1.2L21 8H6"/>'),wa:SV('<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1120.5 12z"/>'),arr:SV('<path d="M15 6l-6 6 6 6"/>'),bell:SV('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'),lang:SV('<path d="M4 5h8M8 3v2M5.5 5c.8 3.4 3 6 6.5 7.5M10.5 5C9.7 8.6 7.6 11.4 4 13"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),play:SV('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>'),tag:SV('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>'),share:SV('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>'),star:SV('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),vid:SV('<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3z"/>'),quiz:SV('<path d="M9 3h6l1 3H8z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4"/>'),inv:SV('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),user:SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>'),out:SV('<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),grid:SV('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),down:SV('<path d="M6 9l6 6 6-6"/>'),print:SV('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>')};
/*DATA*/
 const BY=Object.fromEntries(C.map(c=>[c.k,c])),LIVE=C.filter(c=>!c.soon);
 const badge=k=>`img/badges/${k}.webp`,cover=c=>`img/courses/${c.img}.webp`,nm=c=>c.t?c.t[L()]:c.sub[L()];
 const fmt=n=>n.toLocaleString('en-US'),usd=n=>`${fmt(n)} $`,off=c=>Math.round((1-c.price/c.old)*100);
 const bd=s=>esc(s).replace(/([A-Za-z][A-Za-z0-9&;\-]*(?: [A-Za-z0-9&;\-]+)*[®™]?)/g,'<bdi>$1</bdi>');
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
 const dts=ms=>new Date(ms).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
 const WA='https://wa.me/96872720004?text=';
 const LANG=()=>t('الإنجليزية والعربية','English and Arabic');
 /* ---------- student state (this browser only) ---------- */
 const KEY='ettqan-student';let ST;
 const load=()=>{try{ST=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){ST={}}ST.own=ST.own||{};ST.inv=ST.inv||[];};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}hdr()};load();
 const owns=k=>!!ST.own[k],lessons=c=>{const o=[];c.cur.forEach(([s,n],si)=>{for(let j=0;j<n;j++)o.push({si,s,j,n})});return o};
 const prog=k=>{const c=BY[k],o=ST.own[k];if(!c||!o)return 0;return Math.round(o.done.length/c.lec*100)};
 const first=n=>String(n||'').trim().split(/\s+/)[0]||'';
 /* header account button */
 const acct=document.querySelector('.acct');
 const hdr=()=>{if(!acct)return;if(ST.u){acct.href='#account';acct.classList.add('in');acct.setAttribute('aria-label',t('حسابي','My account'));acct.innerHTML=`<i aria-hidden="true">${esc(first(ST.u.n)[0]||'')}</i><span>${esc(first(ST.u.n))}</span>`}else{acct.href='#login';acct.classList.remove('in');acct.setAttribute('aria-label',t('تسجيل الدخول','Sign in'));acct.innerHTML=SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>')+`<span>${t('دخول','Sign in')}</span>`}};
 /* ---------- programs badges -> course page ---------- */
 document.querySelectorAll('#programs .badges li').forEach(li=>{const m=(li.querySelector('img')?.getAttribute('src')||'').match(/badges\/([\w-]+)\.webp/);if(!m||!BY[m[1]])return;const c=BY[m[1]];
  const a=document.createElement('a');a.className='bd-go';a.href='#course/'+c.k;a.setAttribute('aria-label',c.code);li.appendChild(a);
  if(c.soon){const s=document.createElement('span');s.className='soon';s.textContent='قريباً';li.appendChild(s)}});
 /* ---------- section ---------- */
 let F='all';
 const price=c=>`<span class="pr"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s>`:''}</span>`;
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
 const PG={course:$i('course-page'),checkout:$i('checkout-page'),learn:$i('learn-page'),account:$i('account-page'),cert:$i('cert-page'),login:$i('login-page')};
 const body=p=>PG[p].querySelector('.x-body');
 const setBack=(p,href,label)=>{const a=PG[p].querySelector('.x-back');a.setAttribute('href',href);a.querySelector('span').textContent=label};
 /* course page */
 const R={};
 R.course=k=>{const c=BY[k];if(!c)return false;const l=L();setBack('course','#courses',t('العودة إلى الدورات','Back to courses'));
  if(c.soon){body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><span class="k">${t('قريباً','Coming soon')}</span><h2><bdi>${esc(c.code)}</bdi></h2><p class="cp-sub">${esc(c.sub[l])}. ${t('نجهّز الدفعة الأولى من هذه الدورة. سجّل اهتمامك ونبلغك أول ما يفتح التسجيل.','We are preparing the first cohort. Register your interest and we will tell you when enrolment opens.')}</p></div><img class="cp-badge" src="${badge(c.k)}" alt="" width="300" height="300"></div></div>
   <div class="wrap cp-body soon"><aside class="cp-buy"><p class="cp-bt">${t('سجّل اهتمامك','Register your interest')}</p><p class="muted">${t('نرسل لك الموعد والسعر أول ما تفتح الدفعة.','We will send you the date and price as soon as the cohort opens.')}</p><a class="btn g" href="${WA+encodeURIComponent(t('أرغب بالتسجيل في دورة ','I would like to join ')+c.code)}" target="_blank" rel="noopener">${IC.wa}${t('أبلغني عبر واتساب','Notify me on WhatsApp')}</a><a class="btn o" href="#courses">${t('تصفح الدورات المتاحة','Browse open courses')}</a></aside></div>`;return true}
  const I=c.ins&&INS[c.ins],own=owns(c.k);
  const tabs=[['ov',t('نظرة عامة','Overview')],['cu',t('المحتوى','Curriculum')],...(I?[['in',t('المدرب','Instructor')]]:[]),['rv',t('التقييمات','Reviews')]];
  body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw">
   <div><span class="k">${bd(c.sub[l])}</span><h2>${bd(c.t[l])}</h2><p class="cp-sub">${esc(c.s[l])}</p>
    <ul class="cp-chips"><li>${IC.star}${t(`(${(c.rev||[]).length}) تقييم`,`(${(c.rev||[]).length}) reviews`)}</li><li>${IC.users}${fmt(c.stu)} ${t('طالب','students')}</li><li>${IC.book}${c.lec} ${t('درساً','lessons')}</li><li>${IC.clock}${c.h} ${t('ساعة','hours')}</li><li>${IC.lang}${LANG()}</li></ul></div>
   <img class="cp-cover" src="img/courses/${c.wide||c.img}.webp" alt="${esc(c.t[l])}" decoding="async"></div></div>
   <div class="wrap cp-body"><div class="cp-main">
    <nav class="cp-tabs" aria-label="${t('أقسام الدورة','Course sections')}">${tabs.map(([id,x],i)=>`<a href="#course/${c.k}" data-sec="cs-${id}"${i?'':' aria-current="true"'}>${x}</a>`).join('')}</nav>
    <section class="cp-sec" id="cs-ov"><h3>${t('عن الدورة','About the course')}</h3><p class="cp-p">${esc(c.d[l])}</p>
     ${c.dom?`<div class="cp-dom">${c.dom.map(d=>`<div><span>${esc(d[l])}</span><b>${d[2]}%</b><u><i style="width:${d[2]}%"></i></u></div>`).join('')}</div>`:''}
     <h4>${t('ماذا ستتعلم','What you will learn')}</h4><ul class="cp-learn">${c.l.map(x=>`<li>${IC.chk}<span>${esc(x[l])}</span></li>`).join('')}</ul>
     ${c.sch?`<h4>${t('جدول الدورة','Course schedule')}</h4><dl class="cp-sch"><div><dt>${IC.cal}${t('موعد البدء','Start date')}</dt><dd>${t('يُعلن موعد الدفعة القادمة قريباً','Next cohort date coming soon')}</dd></div><div><dt>${IC.cal}${t('أيام الجلسات','Session days')}</dt><dd>${esc(c.sch.days[l])}</dd></div><div><dt>${IC.clock}${t('الوقت','Time')}</dt><dd>${esc(c.sch.time[l])}</dd></div><div><dt>${IC.book}${t('الجلسات','Sessions')}</dt><dd>${esc(c.sch.ses[l])}</dd></div><div><dt>${IC.play}${t('طريقة التقديم','Delivery')}</dt><dd>${esc(c.sch.via[l])}</dd></div></dl>`:''}
     ${c.f?`<h4>${t('مميزات الدورة','Course features')}</h4><ul class="cp-inc">${c.f.map(x=>`<li>${IC.award}<span>${esc(x[l])}</span></li>`).join('')}</ul>`:''}</section>
    <section class="cp-sec" id="cs-cu"><h3>${t('محتوى الدورة','Curriculum')}</h3><p class="muted">${c.cur.length} ${t('أقسام','sections')} · ${c.lec} ${t('درساً','lessons')} · ${c.h} ${t('ساعة','hours')}</p>
     <div class="cp-acc">${c.cur.map(([s,n],i)=>`<details${i?'':' open'}><summary><span class="n">${String(i+1).padStart(2,'0')}</span><b dir="ltr">${esc(s)}</b><span class="c">${n} ${n>2&&n<11?t('دروس','lessons'):t('درس','lessons')}</span>${IC.down}</summary><ol>${Array.from({length:n},(_,j)=>`<li>${/exam/i.test(s)?IC.quiz:IC.vid}<span>${t('الدرس','Lesson')} ${j+1}</span>${own?'':IC.lock}</li>`).join('')}</ol></details>`).join('')}</div></section>
    ${I?`<section class="cp-sec" id="cs-in"><h3>${t('المدرب','Instructor')}</h3><div class="cp-ins"><i aria-hidden="true">ع</i><div><b>${esc(I.n[l])}</b><span>${esc(I.t[l])}</span><p>${esc(I.b[l])}</p></div></div></section>`:''}
    <section class="cp-sec" id="cs-rv"><h3>${t('التقييمات','Reviews')}</h3>${(c.rev||[]).length?`<ul class="cp-rev">${c.rev.map(r=>`<li><i aria-hidden="true">${esc(r[0][0])}</i><div><b>${esc(r[0])}</b><p>${esc(r[1])}</p></div></li>`).join('')}</ul>`:`<p class="muted">${t('لا توجد تقييمات بعد. كن أول من يقيّم الدورة بعد إتمامها.','No reviews yet. Be the first to review it after you finish.')}</p>`}</section>
   </div>
   <aside class="cp-buy">${own?`<div class="cp-owned">${IC.chk}<span>${t('أنت مشترك في هذه الدورة','You are enrolled in this course')}</span></div><div class="cp-pbar"><span>${t('تقدّمك','Your progress')}</span><b>${prog(c.k)}%</b><u><i style="width:${prog(c.k)}%"></i></u></div><a class="btn g" href="#learn/${c.k}">${IC.play}${prog(c.k)?t('تابع التعلم','Continue learning'):t('ابدأ التعلم','Start learning')}</a>`
    :`<div class="cp-price"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s><span class="cp-off">${t('خصم','Save')} ${off(c)}%</span>`:''}</div>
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
 R.checkout=k=>{const c=BY[k];if(!c||c.soon)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(owns(k)){history.replaceState(null,'','#learn/'+k);return 'redo'}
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
    <dl><div><dt>${t('سعر الدورة','Course price')}</dt><dd>${usd(c.old||c.price)}</dd></div>${c.old>c.price?`<div class="d"><dt>${t('الخصم','Discount')}</dt><dd>- ${usd(c.old-c.price)}</dd></div>`:''}<div class="tot"><dt>${t('الإجمالي','Total')}</dt><dd>${usd(c.price)}</dd></div></dl>
    <button type="button" class="btn g" id="ck-pay">${IC.lock}${t('ادفع','Pay')} ${usd(c.price)}</button>
    <p class="cp-note">${t('بالضغط على ادفع فأنت توافق على شروط الاستخدام وسياسة الاسترجاع.','By paying you agree to the terms of use and refund policy.')}</p></aside></div>`;return true};
 PG.checkout.addEventListener('click',e=>{const k=PG.checkout.dataset.k,c=BY[k];
  if(e.target.closest('#ck-apply')){$i('ck-cpn').value.trim()?PG.checkout.querySelector('.ck-cpm').textContent=t('الكوبون غير صالح أو منتهي. الكوبونات تتفعّل مع التشغيل الفعلي.','This coupon is not valid. Coupons go live with the real launch.'):$i('ck-cpn').focus();return}
  const b=e.target.closest('#ck-pay');if(!b||b.disabled)return;b.disabled=true;b.innerHTML=`<span class="spin" aria-hidden="true"></span>${t('جارٍ الدفع عبر أموال باي...','Paying with Amwal Pay...')}`;
  setTimeout(()=>{const no='ETQ-'+String(10241+ST.inv.length);ST.own[k]={at:Date.now(),done:[],cert:null};ST.inv.unshift({no,k,amt:c.price,at:Date.now()});save();
   body('checkout').innerHTML=`<div class="wrap ck-ok"><div class="ok-ic">${IC.chk}</div><h2>${t('تم الدفع بنجاح','Payment successful')}</h2><p>${t(`أصبحت مشتركاً في <b>${bd(c.t[0])}</b>. أرسلنا الفاتورة رقم <bdi>${no}</bdi> إلى بريدك.`,`You are now enrolled in <b>${esc(c.t[1])}</b>. Invoice <bdi>${no}</bdi> was sent to your email.`)}</p><div class="ck-oka"><a class="btn g" href="#learn/${k}">${IC.play}${t('ابدأ التعلم الآن','Start learning now')}</a><a class="btn o" href="#account">${t('اذهب إلى حسابي','Go to my account')}</a></div></div>`;PG.checkout.scrollTop=0;renderSec()},1400)});
 /* learn */
 R.learn=(k,ix)=>{const c=BY[k];if(!c||c.soon)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(!owns(k)){history.replaceState(null,'','#course/'+k);return 'redo'}
  setBack('learn','#account',t('دوراتي','My courses'));const o=ST.own[k],ls=lessons(c);let i=ix==null?Math.min(ls.findIndex((_,x)=>!o.done.includes(x)),ls.length-1):Math.max(0,Math.min(+ix,ls.length-1));if(i<0)i=0;
  const cur=ls[i],p=prog(k),ex=/exam/i.test(cur.s),done=o.done.includes(i);
  body('learn').innerHTML=`<div class="ln"><aside class="ln-side"><div class="ln-hd"><b>${esc(c.code)}</b><span>${p}% ${t('مكتمل','complete')}</span><u><i style="width:${p}%"></i></u></div>
   <div class="ln-list">${c.cur.map(([s,n],si)=>`<details${si===cur.si?' open':''}><summary><b dir="ltr">${esc(s)}</b><span>${ls.filter((x,xi)=>x.si===si&&o.done.includes(xi)).length}/${n}</span></summary><ol>${ls.map((x,xi)=>x.si!==si?'':`<li><a href="#learn/${k}/${xi}"${xi===i?' aria-current="true"':''} class="${o.done.includes(xi)?'dn':''}">${o.done.includes(xi)?IC.chk:/exam/i.test(s)?IC.quiz:IC.vid}<span>${t('الدرس','Lesson')} ${x.j+1}</span></a></li>`).join('')}</ol></details>`).join('')}</div></aside>
   <div class="ln-main"><div class="ln-video">${ex?`<div class="ln-quiz">${IC.quiz}<b>${t('اختبار','Exam')}: <bdi>${esc(cur.s)}</bdi></b><p>${t('الاختبارات تعمل مع التشغيل الفعلي للمنصة. اضغط "أكملت" للمتابعة في التجربة.','Exams work once the platform goes live. Press "Mark complete" to continue in this demo.')}</p></div>`:`<img src="img/courses/${c.wide||c.img}.webp" alt=""><button type="button" class="ln-play" aria-label="${t('تشغيل الدرس','Play lesson')}">${IC.play}</button><span class="ln-wm">${esc(ST.u.e)}</span>`}</div>
    <div class="ln-bar"><div><span class="muted" dir="ltr">${esc(cur.s)}</span><h2>${t('الدرس','Lesson')} ${cur.j+1} ${t('من','of')} ${cur.n}</h2></div>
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
   <div class="ct-foot"><div><b>${t('رقم الشهادة','Certificate no.')}</b><bdi>${esc(o.cert.no)}</bdi></div><div><b>${t('التحقق','Verify')}</b><bdi>ettqan.com/verify</bdi></div></div></div>
   <div class="ct-acts"><button type="button" class="btn g" id="ct-print">${IC.print}${t('اطبع أو احفظ PDF','Print or save PDF')}</button><a class="btn o" href="#course/${k}">${t('قيّم الدورة','Review the course')}</a></div><p class="ln-msg muted" role="status"></p></div>`;return true};
 PG.cert.addEventListener('click',e=>{if(e.target.closest('#ct-print')){try{print()}catch(x){}PG.cert.querySelector('.ln-msg').textContent=t('إذا ما ظهرت نافذة الطباعة، افتح الصفحة في المتصفح مباشرة.','If no print window opened, open the page directly in your browser.')}});
 /* account */
 R.account=tab=>{if(!ST.u){history.replaceState(null,'','#login');return 'redo'}tab=['courses','certs','invoices','profile'].includes(tab)?tab:'courses';setBack('account','#top',t('العودة إلى الموقع','Back to the site'));
  const l=L(),mine=Object.keys(ST.own).filter(k=>BY[k]),certs=mine.filter(k=>ST.own[k].cert);
  const T=[['courses',IC.grid,t('دوراتي','My courses'),mine.length],['certs',IC.award,t('شهاداتي','Certificates'),certs.length],['invoices',IC.inv,t('الفواتير','Invoices'),ST.inv.length],['profile',IC.user,t('الملف الشخصي','Profile')]];
  let main='';
  if(tab==='courses')main=mine.length?`<ul class="ac-courses">${mine.map(k=>{const c=BY[k],p=prog(k);return `<li><img src="${cover(c)}" alt=""><div><h3>${bd(c.t[l])}</h3><div class="cp-pbar"><span>${p===100?t('مكتملة','Completed'):t('التقدم','Progress')}</span><b>${p}%</b><u><i style="width:${p}%"></i></u></div><div class="ac-a"><a class="btn g" href="#learn/${k}">${p?t('تابع','Continue'):t('ابدأ','Start')}</a>${ST.own[k].cert?`<a class="btn o" href="#cert/${k}">${t('الشهادة','Certificate')}</a>`:''}</div></div></li>`}).join('')}</ul>`:`<div class="ac-empty">${IC.book}<p>${t('ما عندك دورات للحين. اختر دورتك الأولى وابدأ اليوم.','No courses yet. Pick your first course and start today.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  if(tab==='certs')main=certs.length?`<ul class="ac-certs">${certs.map(k=>`<li>${IC.award}<div><b>${bd(BY[k].t[l])}</b><span><bdi>${esc(ST.own[k].cert.no)}</bdi> · ${dts(ST.own[k].cert.at)}</span></div><a class="btn o" href="#cert/${k}">${t('عرض','View')}</a></li>`).join('')}</ul>`:`<div class="ac-empty">${IC.award}<p>${t('تظهر شهاداتك هنا بعد إتمام كل دروس الدورة.','Your certificates appear here once you finish all lessons of a course.')}</p></div>`;
  if(tab==='invoices')main=ST.inv.length?`<div class="ac-tw"><table class="ac-inv"><thead><tr><th>${t('رقم الفاتورة','Invoice')}</th><th>${t('الدورة','Course')}</th><th>${t('التاريخ','Date')}</th><th>${t('المبلغ','Amount')}</th><th>${t('الحالة','Status')}</th></tr></thead><tbody>${ST.inv.map(v=>`<tr><td><bdi>${esc(v.no)}</bdi></td><td>${esc(BY[v.k]?.code||v.k)}</td><td>${dts(v.at)}</td><td>${usd(v.amt)}</td><td><span class="ok">${t('مدفوعة','Paid')}</span></td></tr>`).join('')}</tbody></table></div>`:`<div class="ac-empty">${IC.inv}<p>${t('ما فيه فواتير للحين.','No invoices yet.')}</p></div>`;
  if(tab==='profile')main=`<form class="ac-prof" id="ac-prof" novalidate><div class="fld"><label for="ap-n">${t('الاسم الكامل (كما يظهر في الشهادة)','Full name (as on your certificate)')}</label><input id="ap-n" name="n" value="${esc(ST.u.n)}" autocomplete="name"><span class="err"></span></div><div class="fld"><label for="ap-e">${t('البريد الإلكتروني','Email')}</label><input id="ap-e" name="e" type="email" dir="ltr" value="${esc(ST.u.e)}"><span class="err"></span></div><div class="fld"><label for="ap-ph">${t('رقم الهاتف','Phone')}</label><div class="ph"><span>+968</span><input id="ap-ph" name="ph" type="tel" value="${esc(ST.u.ph||'')}"></div><span class="err"></span></div><div class="lg-msg" role="status" hidden></div><div class="ac-a"><button class="btn g" type="submit">${t('حفظ التغييرات','Save changes')}</button><button type="button" class="btn o" id="ac-out">${IC.out}${t('تسجيل الخروج','Sign out')}</button></div></form>`;
  body('account').innerHTML=`<div class="wrap ac"><div class="ac-hd"><i aria-hidden="true">${esc(first(ST.u.n)[0]||'')}</i><div><h2>${t('أهلاً','Hello')} ${esc(first(ST.u.n))}</h2><p class="muted">${t('واصل رحلتك، كل درس يقرّبك من شهادتك.','Keep going. Every lesson brings you closer to your certificate.')}</p></div></div>
   <div class="ac-grid"><nav class="ac-nav" aria-label="${t('حسابي','My account')}">${T.map(([id,ic,x,n])=>`<a href="#account/${id}"${id===tab?' aria-current="page"':''}>${ic}<span>${x}</span>${n!=null?`<em>${n}</em>`:''}</a>`).join('')}</nav><div class="ac-main">${main}</div></div></div>`;
  PG.account.dataset.tab=tab;return true};
 PG.account.addEventListener('click',e=>{const a=e.target.closest('.ac-nav a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));route();return}
  if(e.target.closest('#ac-out')){ST.u=null;save();renderSec();history.replaceState(null,'','#top');route()}});
 PG.account.addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل.','Enter your full name.'):'');ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً صحيحاً.','Enter a valid email.'):'')&&ok;ok=setErr(f.ph,f.ph.value&&!PH.test(f.ph.value.replace(/\D/g,''))?t('رقم عماني من 8 أرقام.','An 8-digit Omani number.'):'')&&ok;if(!ok)return;
  ST.u={...ST.u,n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,'')};save();const m=f.querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${t('تم حفظ بياناتك.','Your details were saved.')}</span>`;PG.account.querySelector('.ac-hd h2').textContent=t('أهلاً ','Hello ')+first(ST.u.n)});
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
 $i('lg-forgot').addEventListener('click',e=>{e.preventDefault();const m=$i('lg-in').querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${t('استعادة كلمة المرور تتفعّل مع التشغيل الفعلي للحسابات.','Password reset goes live with real accounts.')}</span>`});
 const setErr=(inp,msg)=>{const f=inp.closest('.fld');f.classList.toggle('bad',!!msg);f.querySelector('.err').textContent=msg||'';inp.setAttribute('aria-invalid',!!msg);return !msg};
 const EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,PH=/^[79]\d{7}$/;
 const signed=()=>{save();renderSec();history.replaceState(null,'',lCtx&&BY[lCtx]&&!BY[lCtx].soon?'#checkout/'+lCtx:'#account');route()};
 $i('lg-in').addEventListener('submit',e=>{e.preventDefault();const f=e.target,em=f.e.value.trim(),pw=f.p.value,digits=em.replace(/\D/g,'').slice(-8);
  let ok=setErr(f.e,!em?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(em)&&!PH.test(digits)?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):''));
  ok=setErr(f.p,!pw?t('أدخل كلمة المرور.','Enter your password.'):'')&&ok;if(!ok){f.querySelector('[aria-invalid=true]').focus();return}
  const prev=ST.prev&&(ST.prev.e===em||ST.prev.ph===digits)?ST.prev:null;
  ST.u=prev||{n:EM.test(em)?em.split('@')[0].replace(/[._-]+/g,' '):t('طالب إتقان','Ettqan learner'),e:EM.test(em)?em:'',ph:EM.test(em)?'':digits};f.reset();signed()});
 $i('lg-up').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;
  ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل (الاسم الأول واسم العائلة على الأقل).','Enter your full name (first and last name at least).'):'')&&ok;
  ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً إلكترونياً صحيحاً.','Enter a valid email address.'):'')&&ok;
  ok=setErr(f.ph,!PH.test(f.ph.value.replace(/\D/g,''))?t('أدخل رقماً عمانياً من 8 أرقام يبدأ بـ 7 أو 9.','Enter an 8-digit Omani number starting with 7 or 9.'):'')&&ok;
  ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;
  const tm=f.t.closest('label');tm.classList.toggle('bad',!f.t.checked);ok=f.t.checked&&ok;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.t).focus();return}
  ST.u={n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,'')};ST.prev=ST.u;f.reset();signed()});
 lp.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(i.closest('.fld.bad'))setErr(i,'');if(i.name==='t')i.closest('label').classList.remove('bad')}));
 /* ---------- router ---------- */
 let open=null,back=null,from=false;
 const show=(p,on)=>{const el=PG[p];if(on){el.hidden=false;H.classList.add('gp-open');requestAnimationFrame(()=>el.classList.add('on'))}else{el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},350)}};
 const parse=h=>{let m;if(m=h.match(/^#course\/([\w-]+)$/))return['course',m[1]];if(m=h.match(/^#checkout\/([\w-]+)$/))return['checkout',m[1]];if(m=h.match(/^#learn\/([\w-]+)(?:\/(\d+))?$/))return['learn',m[1],m[2]];if(m=h.match(/^#account(?:\/(\w+))?$/))return['account',m[1]];if(m=h.match(/^#cert\/([\w-]+)$/))return['cert',m[1]];if(m=h.match(/^#(login|signup)(?:\/([\w-]+))?$/))return['login',m[2],m[1]==='signup'];return null};
 const route=()=>{let r=parse(location.hash),res,n=0;
  while(r&&n++<4){res=R[r[0]](r[1],r[2]);if(res==='redo'){r=parse(location.hash);continue}break}
  if(r&&res===true){const p=r[0];if(open&&open!==p)show(open,false);if(open!==p){if(!open)back=document.activeElement;show(p,true)}open=p;PG[p].dataset.k=r[1]||'';
   PG[p].scrollTop=0;(PG[p].querySelector('.x-back,.lg-back')).focus({preventScroll:true})}
  else if(open){show(open,false);open=null;H.classList.remove('gp-open');back&&back.focus({preventScroll:true})}};
 document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a[href^="#"]');if(!a||!a.closest('.gpage'))return;const h=a.getAttribute('href');if(a.closest('.cp-nav,.ac-nav,.ln-list,.ln-acts,.lg-alt'))return;if(parse(h)&&open){e.preventDefault();history.pushState(null,'',h);route()}});
 document.querySelectorAll('.x-back').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.getAttribute('href');history.replaceState(null,'',h);route();if(!parse(h)){const t2=document.querySelector(h);t2&&t2.scrollIntoView()}}));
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
