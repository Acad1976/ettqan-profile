/* courses: section, course page (#course/key), student login (#login, #login/key, #signup) — prototype, sample data */
(()=>{const H=document.documentElement,$i=id=>document.getElementById(id);
 const EN=()=>H.lang==='en',t=(a,e)=>EN()?e:a;
 const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),cal:SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:SV('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c1.9.6 3.1 2.6 3.5 5.5"/>'),pin:SV('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),globe:SV('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),chk:SV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),award:SV('<circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/>'),book:SV('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>'),test:SV('<path d="M9 3h6l1 3H8z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4"/>'),lock:SV('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'),cart:SV('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 001.5 1.3h8.8a1.5 1.5 0 001.5-1.2L21 8H6"/>'),wa:SV('<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1120.5 12z"/>'),arr:SV('<path d="M15 6l-6 6 6 6"/>'),bell:SV('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'),lang:SV('<path d="M4 5h8M8 3v2M5.5 5c.8 3.4 3 6 6.5 7.5M10.5 5C9.7 8.6 7.6 11.4 4 13"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),play:SV('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>')};
 const INS={i1:{n:["م. علي حسن عيديد","Eng. Ali Hassan Aidid"],t:["ماجستير إدارة مشاريع، مدرب معتمد من PMI","MSc Project Management, PMI-authorized trainer"],b:["أكثر من 15 عاماً في إدارة المشاريع الهندسية والتدريب.","Over 15 years in engineering project management and training."]},i2:{n:["م. سعيد المعمري","Eng. Saeed Al Maamari"],t:["مدرب Primavera معتمد","Certified Primavera trainer"],b:["متخصص في التخطيط والجدولة لمشاريع البنية التحتية.","Planning and scheduling specialist for infrastructure projects."]}};
 const MS={both:["حضوري وعن بُعد","In person or online"],online:["عن بُعد مباشر","Live online"],site:["حضوري في مسقط","In person, Muscat"]};
 const MODE={both:["حضوري في مسقط أو عن بُعد مباشر","In Muscat or live online"],online:["عن بُعد مباشر","Live online"],site:["حضوري في مسقط","In person, Muscat"]};
 /* sample data: matches the courses platform prototype */
 const C=[
  {k:"pmp",code:"PMP®",cat:"pmi",ar:"إدارة المشاريع الاحترافية",en:"Project Management Professional",price:245,h:35,w:6,mode:"both",start:"2027-01-10",stu:1480,ins:"i1",seats:[17,25],
   d:["برنامج تحضيري متكامل لاختبار PMP يغطي مجالات الاختبار الثلاثة، مع تطبيق عملي واختبارات محاكية.","A complete PMP exam prep covering all three exam domains, with practice and mock exams."],
   l:[["اجتياز اختبار PMP بثقة وفق مخطط الاختبار الحالي","Pass the PMP exam with confidence on the current outline"],["قيادة الفرق وإدارة أصحاب المصلحة","Lead teams and manage stakeholders"],["تطبيق الأساليب التنبؤية والرشيقة والهجينة","Apply predictive, agile and hybrid approaches"],["ربط المشروع ببيئة الأعمال وأهداف المؤسسة","Align the project with business goals"]],
   m:[["مدخل إلى إدارة المشاريع ومخطط الاختبار","Intro to project management and the exam outline",3],["مجال الأفراد: القيادة والفرق وأصحاب المصلحة","People: leadership, teams and stakeholders",8],["مجال العمليات: النطاق والجدول والتكلفة والجودة","Process: scope, schedule, cost and quality",10],["المخاطر والمشتريات والتواصل","Risk, procurement and communications",5],["الأساليب الرشيقة والهجينة","Agile and hybrid approaches",5],["بيئة الأعمال واختبارات محاكية","Business environment and mock exams",4]]},
  {k:"capm",code:"CAPM®",cat:"pmi",ar:"مشارك معتمد في إدارة المشاريع",en:"Certified Associate in Project Management",price:175,h:23,w:4,mode:"online",start:"2027-01-17",stu:960,ins:"i1",seats:[9,25],
   d:["البداية الصحيحة لمن يدخل مجال إدارة المشاريع، وتحضير لاختبار CAPM.","The right start for newcomers to project management, and prep for the CAPM exam."],
   l:[["أساسيات إدارة المشاريع ومصطلحاتها","Project management fundamentals and terms"],["دورة حياة المشروع والأساليب التنبؤية","Project life cycle and predictive methods"],["أساسيات الأسلوب الرشيق","Agile fundamentals"],["تحليل الأعمال للمشاريع","Business analysis for projects"]],
   m:[["مفاهيم إدارة المشاريع","Project management concepts",5],["الأساليب التنبؤية","Predictive methods",6],["الأساليب الرشيقة","Agile methods",6],["تحليل الأعمال واختبارات محاكية","Business analysis and mock exams",6]]},
  {k:"p6",code:"Primavera P6",cat:"tools",ar:"تخطيط وجدولة المشاريع",en:"Project planning and scheduling",price:200,h:24,w:3,mode:"site",start:"2027-01-24",stu:820,ins:"i2",seats:[6,16],
   d:["تعلّم بناء الجدول الزمني للمشروع وتحميل الموارد ومتابعة التقدم على Primavera P6 بمشاريع من الواقع.","Build schedules, load resources and track progress in Primavera P6 using real projects."],
   l:[["بناء هيكل تجزئة العمل والأنشطة والعلاقات","Build the WBS, activities and logic"],["تحميل الموارد والتكاليف","Load resources and costs"],["خط الأساس ومتابعة التقدم","Baselines and progress tracking"],["إخراج التقارير والمنحنيات","Produce reports and curves"]],
   m:[["إعداد المشروع وهيكل تجزئة العمل","Project setup and WBS",4],["الأنشطة والعلاقات والتقويمات","Activities, logic and calendars",6],["الموارد والتكاليف","Resources and costs",6],["خط الأساس والتحديث","Baselines and updates",4],["التقارير","Reporting",4]]},
  {k:"project-dpro",code:"Project DPro",cat:"ngo",ar:"إدارة مشاريع التنمية",en:"Development project management",price:175,h:20,w:3,mode:"online",start:"2027-02-07",stu:540,ins:"i1",seats:[12,30],
   d:["منهجية PM4NGOs لإدارة المشاريع في القطاع التنموي والإنساني، مع تحضير للشهادة.","The PM4NGOs method for development and humanitarian projects, with certification prep."],
   l:[["مراحل المشروع التنموي من التحديد حتى الإغلاق","Development project phases from identification to closure"],["الإطار المنطقي ومؤشرات الأداء","Logframe and indicators"],["إدارة المخاطر وأصحاب المصلحة","Risk and stakeholder management"],["التحضير لاختبار Project DPro","Project DPro exam prep"]],
   m:[["التحديد والتصميم","Identification and design",5],["التخطيط","Set up and planning",5],["التنفيذ والمتابعة","Implementation and monitoring",6],["الإغلاق واختبار تجريبي","Closure and mock exam",4]]},
  {k:"rmp",code:"PMI-RMP®",cat:"pmi",ar:"إدارة مخاطر المشاريع",en:"Project risk management",price:210,h:30,w:5,mode:"online",start:"2027-02-14",stu:310,ins:"i1",seats:[14,25],
   d:["تحضير لاختبار PMI-RMP مع أدوات عملية لتحديد المخاطر وتحليلها والاستجابة لها.","PMI-RMP exam prep with practical tools to identify, analyze and respond to risk."],
   l:[["استراتيجية المخاطر وخطة إدارتها","Risk strategy and planning"],["تحديد المخاطر وتحليلها نوعياً وكمياً","Identify and analyze risk, qualitative and quantitative"],["خطط الاستجابة ومتابعتها","Response plans and monitoring"],["التحضير لاختبار PMI-RMP","PMI-RMP exam prep"]],
   m:[["استراتيجية المخاطر والتخطيط","Risk strategy and planning",6],["تحديد المخاطر","Risk identification",6],["التحليل النوعي والكمي","Qualitative and quantitative analysis",8],["الاستجابة والمتابعة واختبارات محاكية","Response, monitoring and mock exams",10]]},
  {k:"ai-pm",code:"AI & PM",cat:"tools",ar:"الذكاء الاصطناعي في إدارة المشاريع",en:"AI in project management",price:150,h:12,w:2,mode:"online",start:"2027-01-31",stu:240,ins:"i2",seats:[20,30],
   d:["كيف تستخدم أدوات الذكاء الاصطناعي في التخطيط والتقارير ومتابعة المشاريع بشكل عملي ومسؤول.","Use AI tools in planning, reporting and project tracking, practically and responsibly."],
   l:[["استخدام أدوات الذكاء الاصطناعي في التخطيط","Use AI tools in planning"],["إعداد التقارير والملخصات بسرعة","Produce reports and summaries quickly"],["تحليل البيانات ودعم القرار","Data analysis and decision support"],["الاستخدام المسؤول وحماية البيانات","Responsible use and data protection"]],
   m:[["مدخل إلى أدوات الذكاء الاصطناعي","Intro to AI tools",3],["التخطيط والجدولة","Planning and scheduling",3],["التقارير والتواصل","Reporting and communication",3],["حالات عملية","Case studies",3]]},
  {k:"pba",code:"PMI-PBA®",cat:"pmi",ar:"تحليل الأعمال الاحترافية",en:"Professional in Business Analysis",soon:1},
  {k:"pra",code:"Primavera Risk",cat:"tools",ar:"تحليل مخاطر الجداول",en:"Schedule risk analysis",soon:1},
  {k:"program-dpro",code:"Program DPro",cat:"ngo",ar:"إدارة البرامج التنموية",en:"Development program management",soon:1},
  {k:"social-dpro",code:"Social Good DPro",cat:"ngo",ar:"مشاريع الأثر الاجتماعي",en:"Social good projects",soon:1},
  {k:"meal-dpro",code:"MEAL DPro",cat:"ngo",ar:"المتابعة والتقييم والمساءلة والتعلم",en:"Monitoring, evaluation, accountability and learning",soon:1},
  {k:"jira",code:"Jira",cat:"tools",ar:"إدارة المشاريع الرشيقة",en:"Agile project management",soon:1}];
 const BY=Object.fromEntries(C.map(c=>[c.k,c])),LIVE=C.filter(c=>!c.soon);
 const img=k=>`img/badges/${k}.webp`,nm=c=>EN()?c.en:c.ar,fmt=n=>n.toLocaleString('en-US'),cur=()=>t('ر.ع','OMR');
 const dt=s=>new Date(s+'T00:00:00').toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
 const ini=n=>n.replace(/^(م\.|Eng\.)\s*/,'').trim()[0];
 const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
 const WA='https://wa.me/96872720004?text=';
 /* badges in "our programs" open the course page */
 document.querySelectorAll('#programs .badges li').forEach(li=>{const m=(li.querySelector('img')||{}).getAttribute?.('src')?.match(/badges\/([\w-]+)\.webp/);if(!m||!BY[m[1]])return;const c=BY[m[1]];
  const a=document.createElement('a');a.className='bd-go';a.href='#course/'+c.k;a.setAttribute('aria-label',(c.code+'، '+c.ar));li.appendChild(a);
  if(c.soon){const s=document.createElement('span');s.className='soon';s.textContent='قريباً';li.appendChild(s)}});
 /* section */
 let F='all';
 const card=c=>`<li class="crs-card" data-cat="${c.cat}"><div class="cc-top"><img src="${img(c.k)}" alt="" width="300" height="300" loading="lazy" decoding="async"><div><b>${esc(c.code)}</b><span>${esc(nm(c))}</span></div></div>
  <div class="cc-body"><ul class="cc-meta"><li>${IC.clock}${c.h} ${t('ساعة تدريبية','training hours')}</li><li>${IC.cal}${t('تبدأ','Starts')} ${dt(c.start)}</li><li>${IC.pin}${MS[c.mode][EN()?1:0]}</li><li>${IC.users}${fmt(c.stu)} ${t('متدرب','learners')}</li></ul>
  <div class="cc-ins"><i aria-hidden="true">${ini(INS[c.ins].n[0])}</i>${esc(INS[c.ins].n[EN()?1:0])}</div>
  <div class="cc-foot"><span class="cc-price">${c.price}<small>${cur()}</small></span><span class="cc-go">${t('التفاصيل والتسجيل','Details and enrolment')}${IC.arr}</span></div></div>
  <a class="cc-link" href="#course/${c.k}" aria-label="${esc(c.code+' — '+nm(c))}"></a></li>`;
 const renderSec=()=>{const g=$i('crs-grid');if(!g)return;const L=LIVE.filter(c=>F==='all'||c.cat===F);
  g.innerHTML=L.length?L.map(card).join(''):`<li class="crs-empty">${t('لا توجد دورات متاحة في هذا التصنيف حالياً.','No open courses in this category right now.')}</li>`;
  const s=$i('crs-soon');s.querySelectorAll('a').forEach(a=>a.remove());
  C.filter(c=>c.soon&&(F==='all'||c.cat===F)).forEach(c=>{s.insertAdjacentHTML('beforeend',`<a href="#course/${c.k}"><img src="${img(c.k)}" alt="" width="300" height="300" loading="lazy"><bdi>${esc(c.code)}</bdi></a>`)});
  s.hidden=!s.querySelector('a')};
 document.querySelector('.crs-tabs')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;F=b.dataset.f;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderSec()});
 /* course page */
 const pg=$i('course-page');let cOpen=false,cBack=null,cFrom=false;
 const fillC=k=>{const c=BY[k];if(!c)return false;const L=EN()?1:0;
  $i('cp-img').src=img(c.k);$i('cp-img').alt=c.code;
  $i('cp-k').textContent=c.soon?t('قريباً','Coming soon'):(c.cat==='pmi'?t('برنامج تحضيري لشهادة دولية','International certification prep'):c.cat==='ngo'?t('برنامج معتمد من PM4NGOs','PM4NGOs accredited program'):t('دورة مهارات تطبيقية','Applied skills course'));
  $i('cp-t').innerHTML=`<bdi>${esc(c.code)}</bdi>`;
  $i('cp-sub').textContent=c.soon?(nm(c)+'. '+t('نجهّز الدفعة الأولى من هذه الدورة. سجّل اهتمامك ونبلغك أول ما يفتح التسجيل.','We are preparing the first cohort. Register your interest and we will tell you when enrolment opens.')):(nm(c)+'. '+c.d[L]);
  $i('cp-chips').innerHTML=c.soon?`<li>${IC.bell}${t('التسجيل قريباً','Enrolment opens soon')}</li>`:`<li>${IC.clock}${c.h} ${t('ساعة','hours')}</li><li>${IC.cal}${c.w} ${t('أسابيع','weeks')}</li><li>${IC.pin}${MODE[c.mode][L]}</li><li>${IC.lang}${t('بالعربية مع مادة إنجليزية','Arabic, English material')}</li>`;
  const main=pg.querySelector('.cp-main');main.hidden=!!c.soon;pg.querySelector('.cp-body').classList.toggle('soon',!!c.soon);
  if(!c.soon){$i('cp-learn').innerHTML=c.l.map(x=>`<li>${IC.chk}<span>${esc(x[L])}</span></li>`).join('');
   $i('cp-mods').innerHTML=c.m.map(x=>`<li><b>${esc(x[L])}</b><span>${x[2]} ${t('ساعات','hours')}</span></li>`).join('');
   const I=INS[c.ins];$i('cp-ins').innerHTML=`<i aria-hidden="true">${ini(I.n[0])}</i><div><b>${esc(I.n[L])}</b><span>${esc(I.t[L])}</span><p>${esc(I.b[L])}</p></div>`;
   $i('cp-inc').innerHTML=[[IC.play,t(`${c.h} ساعة تدريب مباشر`,`${c.h} hours of live training`)],[IC.book,t('المادة التدريبية كاملة','Full course material')],[IC.test,t('اختبارات قصيرة واختبارات محاكية','Quizzes and mock exams')],[IC.award,t('شهادة إتمام من إتقان','Ettqan certificate of completion')]].map(([i,x])=>`<li>${i}<span>${x}</span></li>`).join('')}
  const buy=$i('cp-buy');
  if(c.soon)buy.innerHTML=`<p style="color:var(--head);font-size:1.15rem;font-weight:700">${t('سجّل اهتمامك','Register your interest')}</p><p style="color:var(--mute);line-height:1.8">${t('نرسل لك الموعد والسعر أول ما تفتح الدفعة.','We will send you the date and price as soon as the cohort opens.')}</p><a class="btn g" href="${WA+encodeURIComponent(t('أرغب بالتسجيل في دورة ','I would like to join the course ')+c.code)}" target="_blank" rel="noopener">${IC.wa}${t('أبلغني عبر واتساب','Notify me on WhatsApp')}</a><a class="btn o" href="#courses">${t('تصفح الدورات المتاحة','Browse open courses')}</a>`;
  else{const left=c.seats[0],tot=c.seats[1];
   buy.innerHTML=`<div class="cp-price"><b>${c.price}</b><small>${cur()}</small></div>
   <dl class="cp-facts"><div><dt>${IC.cal}${t('تبدأ','Starts')}</dt><dd>${dt(c.start)}</dd></div><div><dt>${IC.clock}${t('المدة','Duration')}</dt><dd>${c.w} ${t('أسابيع','weeks')} · ${c.h} ${t('ساعة','hours')}</dd></div><div><dt>${IC.pin}${t('الحضور','Format')}</dt><dd>${MODE[c.mode][L]}</dd></div><div><dt>${IC.users}${t('المسجلون','Enrolled')}</dt><dd>${fmt(c.stu)} ${t('متدرب','learners')}</dd></div><div><dt>${IC.award}${t('الشهادة','Certificate')}</dt><dd>${t('شهادة إتمام','Completion')}</dd></div></dl>
   <div class="cp-seats">${t(`باقي <b>${left}</b> مقعد من ${tot} في الدفعة القادمة`,`<b>${left}</b> of ${tot} seats left in the next cohort`)}<u><i style="width:${Math.round((tot-left)/tot*100)}%"></i></u></div>
   <a class="btn g" href="#login/${c.k}">${IC.cart}${t('اشترِ الدورة','Buy the course')}</a>
   <a class="btn o" href="${WA+encodeURIComponent(t('استفسار عن دورة ','Question about the course ')+c.code)}" target="_blank" rel="noopener">${IC.wa}${t('استفسر عبر واتساب','Ask on WhatsApp')}</a>
   <p class="cp-note">${IC.lock}${t('دفع آمن عبر أموال باي','Secure payment with Amwal Pay')}</p>`}
  const list=C,i=list.indexOf(c),pr=list[(i-1+list.length)%list.length],nx=list[(i+1)%list.length];
  $i('cp-prev').href='#course/'+pr.k;$i('cp-prev').querySelector('b').textContent=pr.code;$i('cp-next').href='#course/'+nx.k;$i('cp-next').querySelector('b').textContent=nx.code;
  pg.dataset.k=k;return true};
 /* login page */
 const lp=$i('login-page');let lOpen=false,lBack=null,lFrom=false,lCtx=null;
 const tab=up=>{$i('lg-tin').setAttribute('aria-selected',!up);$i('lg-tup').setAttribute('aria-selected',up);$i('lg-in').hidden=up;$i('lg-up').hidden=!up};
 const ctx=()=>{const c=lCtx&&BY[lCtx],box=$i('lg-ctx');box.hidden=!c||c.soon;if(c&&!c.soon)box.innerHTML=`<img src="${img(c.k)}" alt="" width="40" height="40"><span>${t(`سجّل دخولك أو أنشئ حساباً لإكمال شراء دورة <bdi>${esc(c.code)}</bdi> بسعر ${c.price} ر.ع.`,`Sign in or create an account to complete your purchase of <bdi>${esc(c.code)}</bdi> for ${c.price} OMR.`)}</span>`};
 const open=(el,on)=>{if(on){el.hidden=false;H.classList.add('gp-open');requestAnimationFrame(()=>el.classList.add('on'))}else{el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},350)}};
 const sync=()=>{const h=location.hash,mc=h.match(/^#course\/([\w-]+)$/),ml=h.match(/^#(login|signup)(?:\/([\w-]+))?$/);
  if(mc&&fillC(mc[1])){if(!cOpen){cBack=document.activeElement;cOpen=true;open(pg,true)}pg.scrollTop=0;pg.querySelector('.cp-back').focus({preventScroll:true})}
  else if(cOpen){cOpen=false;cFrom=false;open(pg,false);if(!ml){H.classList.remove('gp-open');cBack&&cBack.focus({preventScroll:true})}}
  if(ml){lCtx=ml[2]||null;ctx();tab(ml[1]==='signup');if(!lOpen){lBack=document.activeElement;lOpen=true;open(lp,true)}lp.scrollTop=0;lp.querySelector('.lg-back').focus({preventScroll:true})}
  else if(lOpen){lOpen=false;lFrom=false;open(lp,false);if(!mc)H.classList.remove('gp-open');lBack&&!mc&&lBack.focus({preventScroll:true})}};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#course/"],a[href^="#login"],a[href^="#signup"]');if(!a)return;const h=a.getAttribute('href');if(h.startsWith('#course/')){if(!a.closest('#course-page,#login-page'))cFrom=true}else if(!a.closest('#login-page'))lFrom=!cOpen});
 pg.querySelector('.cp-back').addEventListener('click',e=>{e.preventDefault();if(cFrom)history.back();else{history.replaceState(null,'','#courses');sync();$i('courses')?.scrollIntoView()}});
 pg.querySelector('.cp-nav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));sync()});
 lp.querySelector('.lg-back').addEventListener('click',e=>{e.preventDefault();if(lCtx&&BY[lCtx]){history.replaceState(null,'','#course/'+lCtx);sync();return}if(lFrom)history.back();else{history.replaceState(null,'','#top');sync()}});
 lp.addEventListener('click',e=>{const a=e.target.closest('.lg-alt a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href')+(lCtx?'/'+lCtx:''));sync()}});
 $i('lg-tin').addEventListener('click',()=>{history.replaceState(null,'','#login'+(lCtx?'/'+lCtx:''));sync()});
 $i('lg-tup').addEventListener('click',()=>{history.replaceState(null,'','#signup'+(lCtx?'/'+lCtx:''));sync()});
 lp.querySelector('.lg-tabs').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const up=$i('lg-tup').getAttribute('aria-selected')!=='true';(up?$i('lg-tup'):$i('lg-tin')).click();(up?$i('lg-tup'):$i('lg-tin')).focus()}});
 lp.querySelectorAll('.eye').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling,s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-label',s?t('إخفاء كلمة المرور','Hide password'):t('إظهار كلمة المرور','Show password'))}));
 $i('lg-forgot').addEventListener('click',e=>{e.preventDefault();const m=$i('lg-in').querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${t('استعادة كلمة المرور تتفعّل مع تشغيل الحسابات في المرحلة القادمة.','Password reset will work once accounts go live in the next phase.')}</span>`});
 const setErr=(inp,msg)=>{const f=inp.closest('.fld');f.classList.toggle('bad',!!msg);f.querySelector('.err').textContent=msg||'';inp.setAttribute('aria-invalid',!!msg);return !msg};
 const EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,PH=/^[79]\d{7}$/;
 const done=(form,txt)=>{const m=form.querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${txt}</span>`};
 $i('lg-in').addEventListener('submit',e=>{e.preventDefault();const f=e.target,em=f.e.value.trim(),pw=f.p.value;
  let ok=setErr(f.e,!em?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(em)&&!PH.test(em.replace(/\D/g,'').slice(-8))?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):''));
  ok=setErr(f.p,!pw?t('أدخل كلمة المرور.','Enter your password.'):'')&&ok;f.querySelector('.lg-msg').hidden=true;
  if(!ok){f.querySelector('[aria-invalid=true]').focus();return}
  const c=lCtx&&BY[lCtx];done(f,c?t(`البيانات سليمة. في النسخة الفعلية ينقلك هذا الزر مباشرة إلى الدفع عبر أموال باي لإكمال شراء <bdi>${esc(c.code)}</bdi>.`,`Details look good. In the live version this takes you straight to Amwal Pay to buy <bdi>${esc(c.code)}</bdi>.`):t('البيانات سليمة. تسجيل الدخول الفعلي يتفعّل في المرحلة القادمة، وبعدها تنتقل مباشرة إلى صفحة دوراتك.','Details look good. Real sign-in goes live in the next phase and will take you to your courses.'))});
 $i('lg-up').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;
  ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل (الاسم الأول واسم العائلة على الأقل).','Enter your full name (first and last name at least).'):'')&&ok;
  ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً إلكترونياً صحيحاً.','Enter a valid email address.'):'')&&ok;
  ok=setErr(f.ph,!PH.test(f.ph.value.replace(/\D/g,''))?t('أدخل رقماً عمانياً من 8 أرقام يبدأ بـ 7 أو 9.','Enter an 8-digit Omani number starting with 7 or 9.'):'')&&ok;
  ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;
  const tm=f.t.closest('label');tm.style.color=f.t.checked?'':'#b42318';ok=f.t.checked&&ok;f.querySelector('.lg-msg').hidden=true;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.t).focus();return}
  done(f,t('تم التحقق من البيانات. إنشاء الحساب الفعلي ورسالة التأكيد يتفعّلان في المرحلة القادمة.','Details verified. Real account creation and the confirmation email go live in the next phase.'))});
 lp.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(i.closest('.fld.bad'))setErr(i,'')}));
 addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;if(lOpen){e.preventDefault();lp.querySelector('.lg-back').click()}else if(cOpen){e.preventDefault();pg.querySelector('.cp-back').click()}});
 addEventListener('hashchange',sync);
 const PHS=[['su-n','كما تريده أن يظهر في الشهادة','As it should appear on your certificate'],['su-p','8 أحرف على الأقل','At least 8 characters']];
 const phs=()=>PHS.forEach(([id,a,e])=>{const i=$i(id);if(i)i.placeholder=EN()?e:a});
 new MutationObserver(()=>{renderSec();phs();if(cOpen)fillC(pg.dataset.k);if(lOpen)ctx()}).observe(H,{attributes:true,attributeFilter:['lang']});
 renderSec();phs();sync();
})();
