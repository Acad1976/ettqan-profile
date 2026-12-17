/* Arabic number agreement: 1, 2, 3-10, 11+ */
function arCount(n,one,two,few,many){return n===1?one:n===2?two:'يعرض '+n+' '+(n>=3&&n<=10?few:many)}

{
document.documentElement.classList.add('js');
const $=s=>document.querySelector(s);
const rm=matchMedia('(prefers-reduced-motion: reduce)');
window.STMT_AR=$('#stmt').textContent.trim();window.setStmt=t=>{$('#stmt').textContent=t};
/* closing: a half-visible copy of the mark on the page edge */
{const o=$('.sig-draw'),c=o.cloneNode(true);c.setAttribute('class','cl-sig');c.innerHTML=c.innerHTML.replace(/id="sg"/,'id="sgc"').replace(/url\(#sg\)/g,'url(#sgc)');c.querySelector('.sig-fill').remove();$('.closing').prepend(c)}
$('#yr').textContent=new Date().getFullYear();

/* mobile menu */
const mb=$('.menu'),nv=$('#mainnav');
const setNav=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>setNav(!nv.classList.contains('open'));
nv.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){setNav(false);mb.focus()}});

/* current section in nav */
const links=[...nv.querySelectorAll('a')];
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.setAttribute('aria-current',a.hash==='#'+en.target.id))}})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const s=document.querySelector(a.hash);if(s)io.observe(s)});

/* projects */
const P=[
 {k:'jazeera',n:5,t:'قصر الجزيرة',c:'اليمن',l:'عدن',d:'14,500 م²',f:1},
 {k:'green',n:5,t:'منتجع الجبل الأخضر',c:'سلطنة عمان',l:'الجبل الأخضر',d:'كبائن خشبية، 5,700 م²'},
 {k:'bawaba',n:3,t:'فلل البوابة',c:'السعودية',l:'مكة المكرمة',d:'مجمع فلل مع البنية التحتية، 7,500 م²'},
 {k:'itlala',n:2,t:'فلل الإطلالة',c:'اليمن',l:'حضرموت',d:'فيلا رئيسية وخمس فلل مستقلة'},
 {k:'selat-hotel',n:3,t:'فندق صلة البيت',c:'السعودية',l:'مكة المكرمة',d:'أربع نجوم، 14 طابقاً'},
 {k:'asas',n:5,t:'مجمع أساس',c:'قطر',l:'الريان',d:'60,500 م²'},
 {k:'sarouri',n:4,t:'فيلا السروري',c:'سلطنة عمان',l:'صلالة',d:'حديقة ومسبح'},
 {k:'rafahia',n:4,t:'فندق رفاهية',c:'السعودية',l:'مكة المكرمة',d:'أربع نجوم، 14 طابقاً'},
 {k:'rawabi',n:3,t:'الروابي للتنمية',c:'السودان',l:'ولاية شندي',d:'مشروع تنموي'},
 {k:'masa',n:2,t:'فندق الماسة',c:'السعودية',l:'مكة المكرمة',d:'أربع نجوم، 16 طابقاً'},
 {k:'selat-compound',n:2,t:'مجمع صلة البيت',c:'السعودية',l:'مكة المكرمة',d:'مجمع سكني'}
];
const C=['الكل',...new Set(P.map(p=>p.c))];
const fl=$('#filters'),grid=$('#grid'),fs=$('#fstatus');
fl.innerHTML=C.map((c,i)=>`<button type="button" data-c="${c}" aria-pressed="${i===0}">${c}</button>`).join('');
const imgIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';
const render=c=>{
 const list=P.filter(p=>c==='الكل'||p.c===c);
 grid.innerHTML=list.map((p,i)=>`<li class="${c==='الكل'&&p.f?'feat':''}"><button type="button" class="pc" data-k="${p.k}" aria-label="${p.t}، ${p.l}، ${p.c}. عرض ${p.n===2?'صورتين':p.n+(p.n>10?' صورة':' صور')}"><span class="im"><img decoding="async" src="img/p/${p.k}-1.webp" alt="" loading="lazy"><span class="cnt">${imgIco}${p.n===2?'صورتان':p.n+(p.n>10?' صورة':' صور')}</span></span><span class="t">${p.t}</span><span class="m"><span class="loc">${p.l}، ${p.c}</span> · ${p.d}</span></button><a class="pd-go" href="#project/${p.k}" aria-label="عرض تفاصيل ${p.t}">عرض التفاصيل<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></a></li>`).join('');
 fs.textContent=arCount(list.length,'يعرض مشروعاً واحداً','يعرض مشروعين','مشاريع','مشروعاً');
};
render('الكل');
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));render(b.dataset.c)});

/* gallery */
const g=$('#gal'),gi=$('#gal-img'),gt=$('#gal-t'),gm=$('#gal-m'),gn=$('#gal-n'),gp=$('#gal-prev'),gx=$('#gal-next'),th=$('#gal-th');
let cur=null,idx=0,opener=null;
const show=i=>{idx=i;gi.src=`img/p/${cur.k}-${i+1}.webp`;gi.alt=`${cur.t}، الصورة ${i+1} من ${cur.n}`;gn.textContent=`${i+1} من ${cur.n}`;gp.disabled=i===0;gx.disabled=i===cur.n-1;th.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',j===i))};
grid.addEventListener('click',e=>{const b=e.target.closest('.pc');if(!b)return;opener=b;cur=P.find(p=>p.k===b.dataset.k);gt.textContent=cur.t;gm.textContent=`${cur.l}، ${cur.c} · ${cur.d}`;
 th.innerHTML=Array.from({length:cur.n},(_,j)=>`<button type="button" aria-label="الصورة ${j+1}"><img decoding="async" src="img/p/${cur.k}-${j+1}.webp" alt="" loading="lazy"></button>`).join('');
 th.hidden=cur.n<2;show(0);g.showModal();$('#gal-x').focus()});
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...th.children].indexOf(b))});
gp.onclick=()=>idx>0&&show(idx-1);gx.onclick=()=>idx<cur.n-1&&show(idx+1);
$('#gal-x').onclick=()=>g.close();
window.__openGal=(k,i)=>{opener=document.activeElement;cur=P.find(p=>p.k===k);gt.textContent=cur.t;gm.textContent=`${cur.l}، ${cur.c} · ${cur.d}`;th.innerHTML=Array.from({length:cur.n},(_,j)=>`<button type="button" aria-label="الصورة ${j+1}"><img decoding="async" src="img/p/${cur.k}-${j+1}.webp" alt="" loading="lazy"></button>`).join('');th.hidden=cur.n<2;show(i);g.showModal();$('#gal-x').focus()};
window.__P=P;
g.addEventListener('click',e=>{if(e.target===g)g.close()});
g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();gx.click()}if(e.key==='ArrowRight'){e.preventDefault();gp.click()}});
g.addEventListener('close',()=>{opener&&opener.focus()});


/* ===== motion (phase 1) ===== */
if(!rm.matches){
 const H=document.documentElement;
 /* 1. smooth wheel scrolling (mouse / trackpad on desktop only) */
 if(matchMedia('(pointer:fine)').matches){
  let target=scrollY,pos=scrollY,raf=0;
  const max=()=>H.scrollHeight-innerHeight;
  const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0}};
  const step=()=>{pos+=(target-pos)*.09;if(Math.abs(target-pos)<.5){pos=target;raf=0}else raf=requestAnimationFrame(step);scrollTo({top:pos,behavior:'instant'})};
  addEventListener('wheel',e=>{
   if(e.ctrlKey||e.defaultPrevented||document.querySelector('dialog[open]')||H.classList.contains('gp-open')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
   e.preventDefault();
   const d=e.deltaY*(e.deltaMode===1?36:e.deltaMode===2?innerHeight:1);
   if(!raf){target=pos=scrollY}
   target=Math.max(0,Math.min(max(),target+d));
   if(!raf)raf=requestAnimationFrame(step);
  },{passive:false});
  addEventListener('keydown',stop);addEventListener('pointerdown',stop);
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))stop()});
 }
 /* 2. reveal on scroll */
 const groups=[['.sh','words'],['#stmt'],['.lead,.tl-head p'],['.areas li'],['.about figure'],['.tl li'],['.vmv article'],['.values li'],['.track'],['.filters'],['.badges li'],['.chips li'],['.accr li'],['.prog-foot h3'],['.tl-map'],['.trust .pics img'],['.gov'],['.gl-prev li'],['.partners h3'],['.marquee'],['.closing .wrap>*']];
 groups.forEach(([sel,kind])=>document.querySelectorAll(sel).forEach(el=>{if(el.closest('.hero'))return;el.dataset.r=kind||'';const sib=[...el.parentElement.children].filter(x=>x.matches(sel));el.style.setProperty('--d',Math.min(sib.indexOf(el),6))}));
 /* two-way: shows on the way in, hides once scrolled past, comes back on the way up */
 const ro=new IntersectionObserver(es=>es.forEach(en=>{const c=en.target.classList;if(en.isIntersecting){c.add('in');c.remove('out')}else{c.remove('in');c.toggle('out',en.boundingClientRect.top<0)}}),{rootMargin:'-4% 0px -10% 0px'});
 const watch=()=>document.querySelectorAll('[data-r]').forEach(el=>ro.observe(el));watch();
 const gridObs=new MutationObserver(()=>{grid.querySelectorAll('li').forEach((li,i)=>{li.dataset.r='curtain';li.style.setProperty('--d',i%4)});watch()});
 gridObs.observe(grid,{childList:true});grid.querySelectorAll('li').forEach((li,i)=>{li.dataset.r='curtain';li.style.setProperty('--d',i%3)});watch();
 /* 3. statement lights up word by word */
 const st=$('#stmt');let ws=[];
 window.setStmt=t=>{st.innerHTML=t.trim().split(/\s+/).map(w=>`<span class="w${/الإنسان|التطبيق|المعرفة|الخبرة|people|practical|knowledge|experience/i.test(w)?' g':''}">${w}</span> `).join('');ws=[...st.querySelectorAll('.w')]};
 setStmt(window.STMT_AR);
 /* 4. count-up facts */
 let fxRun=0;const fx=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting||fxRun)return;fxRun=1;setTimeout(()=>fxRun=0,1500);
  document.querySelectorAll('.facts dd').forEach(dd=>{const t=dd.textContent.replace(/[\d,]+/,dd.dataset.v||(dd.dataset.v=(dd.textContent.match(/[\d,]+/)||[''])[0])),m=t.match(/[\d,]+/);if(!m)return;const n=+m[0].replace(/,/g,''),t0=performance.now();
   const tick=now=>{const k=Math.min(1,(now-t0)/1400),v=Math.round(n*(1-Math.pow(1-k,3)));dd.textContent=t.replace(m[0],v.toLocaleString('en-US'));if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})}),{threshold:.4});
 fx.observe($('.facts'));
 /* 6. signature: all strokes write at once from both ends, then the gold fills in, endless loop */
 {
  const sigAnim=window.__sigAnim=sv=>{const g=sv.querySelector('.sig-g'),fl=sv.querySelector('.sig-fill'),ps=[...sv.querySelectorAll('path[pathLength]')];
  const vb=sv.viewBox.baseVal,cx=vb.x+vb.width/2,cy=vb.y+vb.height/2;
  const DRAW=13000,FILL=2200,HOLD=3200,FADE=2600,REST=500,T=DRAW+FILL+HOLD+FADE+REST;
  const ez='cubic-bezier(.45,0,.55,1)',anims=[];
  ps.forEach(p=>{
   const L=p.getTotalLength();let best=0,bd=-1;
   for(let i=0;i<120;i++){const q=p.getPointAtLength(L*i/120),d=(q.x-cx)**2+(q.y-cy)**2;if(d>bd){bd=d;best=i/120}}
   p.style.strokeDashoffset=(-best).toFixed(4);
   anims.push(p.animate([{strokeDasharray:'0 1 0 0',offset:0,easing:ez},{strokeDasharray:'0.5 0 0.5 0',offset:DRAW/T},{strokeDasharray:'0.5 0 0.5 0',offset:1}],{duration:T,iterations:Infinity,fill:'both'}));
  });
  fl&&anims.push(fl.animate([{opacity:0,offset:0},{opacity:0,offset:DRAW/T,easing:ez},{opacity:1,offset:(DRAW+FILL)/T},{opacity:1,offset:1}],{duration:T,iterations:Infinity,fill:'both'}));
  const f0=(DRAW+FILL+HOLD)/T,f1=(DRAW+FILL+HOLD+FADE)/T;
  anims.push(g.animate([{opacity:1,offset:0},{opacity:1,offset:f0,easing:ez},{opacity:0,offset:f1},{opacity:0,offset:1}],{duration:T,iterations:Infinity}));
  const vis=new IntersectionObserver(es=>es.forEach(en=>anims.forEach(a=>en.isIntersecting?a.play():a.pause())));
  vis.observe(sv);
 };
  document.querySelectorAll('.sig-draw,.cl-sig').forEach(sigAnim);
 }
 /* 5. scroll-linked frame: hero image drift, statement, timeline */
 const hi=$('.hero .bg'),tl=$('.tl'),tli=[...tl.children];
 const mp_=$('.tl-map'),mlands=[...document.querySelectorAll('.tl-map .land')],mpins=[...document.querySelectorAll('.tl-map .pin')],marcs=[...document.querySelectorAll('.tl-map .arc')];
 const clamp=v=>Math.max(0,Math.min(1,v));
 let ticking=false;
 const frame=()=>{ticking=false;const vh=innerHeight;
  const r=st.getBoundingClientRect(),sp=clamp((vh*.82-r.top)/(r.height+vh*.35));const on=Math.round(sp*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<on));
  const t=tl.getBoundingClientRect(),tp=clamp((vh*.8-t.top)/(t.height+vh*.3));tl.style.setProperty('--p',tp.toFixed(3));tli.forEach((li,i)=>li.classList.toggle('on',tp>=i/(tli.length-1)-.02));
  if(mp_){const mr=mp_.getBoundingClientRect(),q=clamp((vh*.88-mr.top)/(mr.height*.85))*4;mlands.forEach((e,i)=>e.classList.toggle('on',q>i*.95+.05));mpins.forEach((e,i)=>e.classList.toggle('on',q>i*.95+.05));marcs.forEach((a,i)=>a.style.strokeDashoffset=(1-clamp(q-1-i*.95)).toFixed(3))}
 };
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
}
/* programs */
}


(()=>{
 const sec=document.getElementById('training-stats');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fmt=n=>n.toLocaleString('en-US');
 const ease=t=>1-Math.pow(1-t,3);
 const DUR=reduce?0:2600;

 /* ---- dot field: 1000 dots, each = 10 trainees ---- */
 const cv=document.getElementById('dots'),ctx=cv.getContext('2d');
 const N=1000;let cols,rows,gap,W,H,pts=[],lit=0,mx=-1e3,my=-1e3,raf=0;
 const order=[...Array(N).keys()];
 for(let i=N-1;i>0;i--){const j=Math.random()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}
 const rank=new Array(N);order.forEach((d,i)=>rank[d]=i);
 function layout(){
  const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const ar=W/H;cols=Math.max(20,Math.round(Math.sqrt(N*ar)));rows=Math.ceil(N/cols);
  gap=Math.min(W/cols,H/rows);
  const ox=(W-gap*(cols-1))/2,oy=(H-gap*(rows-1))/2;
  pts=[];for(let i=0;i<N;i++){const c=i%cols,rr=i/cols|0;pts.push([W-(ox+c*gap),oy+rr*gap])}
  draw();
 }
 function draw(){
  ctx.clearRect(0,0,W,H);
  const base=Math.max(1.4,gap*.2);
  for(let i=0;i<N;i++){
   const [x,y]=pts[i];const on=rank[i]<lit;
   const d=Math.hypot(x-mx,y-my),h=Math.max(0,1-d/(gap*6));
   const rad=base*(on?1:.7)*(1+h*1.6);
   ctx.beginPath();ctx.arc(x,y,rad,0,7);
   if(on){ctx.fillStyle=h>0?`rgba(138,102,51,${.8+h*.2})`:'rgba(181,136,73,.85)';
    ctx.shadowColor='rgba(181,136,73,.6)';ctx.shadowBlur=h*10;}
   else{ctx.fillStyle='rgba(32,41,64,.08)';ctx.shadowBlur=0}
   ctx.fill();
  }
  ctx.shadowBlur=0;
 }
 const sched=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;sched()});
 cv.parentElement.addEventListener('pointerleave',()=>{mx=my=-1e3;sched()});
 new ResizeObserver(layout).observe(cv);

 /* ---- counters ---- */
 function run(){
  const els=[...sec.querySelectorAll('[data-count]')];
  const t0=performance.now();
  (function tick(t){
   const p=DUR?Math.min(1,(t-t0)/DUR):1,e=ease(p);
   els.forEach(el=>{el.textContent=fmt(Math.round(+el.dataset.count*e))});
   lit=Math.round(N*e);draw();
   if(p<1)requestAnimationFrame(tick);
  })(t0);
 }
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){sec.classList.add('on');run();io.disconnect()}},{threshold:.25});
 io.observe(sec);

 /* ---- orbit focus from legend ---- */
 const orbit=document.getElementById('orbit');
 sec.querySelectorAll('.grp').forEach(g=>{
  const on=()=>{orbit.classList.add('focus','hold');orbit.querySelectorAll('.ring').forEach(r=>r.classList.toggle('lit',r.dataset.g===g.dataset.g))};
  const off=()=>{orbit.classList.remove('focus','hold')};
  g.addEventListener('pointerenter',on);g.addEventListener('focus',on);
  g.addEventListener('pointerleave',off);g.addEventListener('blur',off);
 });
})();


/* gallery: preview on the page, full gallery as its own page (#all-gallery), shared lightbox */
(()=>{
 const gp=document.getElementById('all-gallery'),lb=document.getElementById('lb'),li=document.getElementById('lb-img'),lt=document.getElementById('lb-t'),lc=document.getElementById('lb-c'),st=document.getElementById('gp-status');
 const full=[...gp.querySelectorAll('.gl-full li')],fb=gp.querySelector('.gl-filters');let list=[],at=0,back=null,gFrom=false;
 const show=i=>{at=(i+list.length)%list.length;const l=list[at],im=l.querySelector('img');li.src=im.currentSrc||im.src;li.alt=im.alt;lt.textContent=l.querySelector('.gl-t').textContent;const gy=l.querySelector('.gl-y');lc.textContent=l.querySelector('.gl-cn').textContent+(gy?' · '+gy.textContent:'');lb.querySelector('.lb-p').hidden=lb.querySelector('.lb-n').hidden=list.length<2};
 document.addEventListener('click',e=>{const c=e.target.closest('.gl-card');if(!c)return;const ul=c.closest('ul');list=[...ul.children].filter(x=>!x.hidden);show(list.indexOf(c.parentElement));lb.showModal()});
 lb.querySelector('.lb-x').onclick=()=>lb.close();lb.querySelector('.lb-p').onclick=()=>show(at-1);lb.querySelector('.lb-n').onclick=()=>show(at+1);
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at+1);if(e.key==='ArrowRight')show(at-1)});
 fb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;full.forEach(l=>l.hidden=!(f==='all'||l.dataset.c===f));st.textContent=arCount(full.filter(l=>!l.hidden).length,'يعرض صورة واحدة','يعرض صورتين','صور','صورة')});
 const sync=()=>{const on=location.hash==='#all-gallery';if(on===!gp.hidden)return;gFrom=on&&document.readyState==='complete';
  if(on){back=document.activeElement;gp.hidden=false;gp.scrollTop=0;document.documentElement.classList.add('gp-open');requestAnimationFrame(()=>gp.classList.add('on'));gp.querySelector('.gp-back').focus({preventScroll:true})}
  else{gp.classList.remove('on');document.documentElement.classList.remove('gp-open');setTimeout(()=>{gp.hidden=true},350);const g=document.getElementById('gallery');if(g)g.scrollIntoView({block:'start',behavior:'instant'});back&&back.focus({preventScroll:true})}};
 gp.querySelector('.gp-back').addEventListener('click',e=>{e.preventDefault();if(gFrom&&location.hash==='#all-gallery')history.back();else{history.replaceState(null,'','#gallery');sync()}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!gp.hidden&&!lb.open){e.preventDefault();gp.querySelector('.gp-back').click()}});
 addEventListener('hashchange',sync);sync();
})();

/* reading progress bar (always on) */
(()=>{const bar=document.querySelector('.rp');let t=0;const up=()=>{t=0;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(up)},{passive:true});addEventListener('resize',up);up()})();
/* intro: the mark writes itself once per visit */
(()=>{
 const H=document.documentElement;if(!H.classList.contains('intro'))return;
 try{sessionStorage.setItem('ettqan-intro','1')}catch(e){}
 const src=document.querySelector('.sig-draw');
 const scr=document.createElement('div');scr.className='intro-scr';scr.setAttribute('aria-hidden','true');
 const sv=src.cloneNode(true);sv.setAttribute('class','intro-sig');
 sv.innerHTML=sv.innerHTML.replace(/id="sg"/,'id="sgi"').replace(/url\(#sg\)/g,'url(#sgi)');
 scr.appendChild(sv);const w=document.createElement('span');w.className='intro-word';w.textContent='ETTQAN';scr.appendChild(w);
 document.body.appendChild(scr);H.classList.remove('intro');H.style.overflow='hidden';
 const op=[...src.querySelectorAll('path[pathLength]')],ps=[...sv.querySelectorAll('path[pathLength]')],fl=sv.querySelector('.sig-fill'),g=sv.querySelector('.sig-g');
 g.getAnimations&&g.getAnimations().forEach(a=>a.cancel());g.style.opacity=1;
 const vb=sv.viewBox.baseVal,cx=vb.x+vb.width/2,cy=vb.y+vb.height/2;
 const ez='cubic-bezier(.45,0,.2,1)',D=1700,an=[];
 ps.forEach((p,i)=>{let off=op[i]&&op[i].style.strokeDashoffset;
  if(!off){const L=p.getTotalLength();let best=0,bd=-1;for(let k=0;k<60;k++){const q=p.getPointAtLength(L*k/60),d=(q.x-cx)**2+(q.y-cy)**2;if(d>bd){bd=d;best=k/60}}off=(-best).toFixed(4)}
  p.style.strokeDashoffset=off;an.push(p.animate([{strokeDasharray:'0 1 0 0'},{strokeDasharray:'0.5 0 0.5 0'}],{duration:D,easing:ez,fill:'both'}))});
 fl.style.opacity=0;an.push(fl.animate([{opacity:0},{opacity:1}],{duration:650,delay:D-250,easing:'ease-out',fill:'both'}));
 setTimeout(()=>scr.classList.add('word'),D-200);
 let done=false;const end=fast=>{if(done)return;done=true;scr.classList.add('out');H.style.overflow='';if(fast)scr.style.transitionDuration='.45s,0s';setTimeout(()=>scr.remove(),fast?500:1000)};
 const tm=setTimeout(()=>end(false),D+900);
 ['click','keydown','wheel','touchstart'].forEach(e=>addEventListener(e,()=>{clearTimeout(tm);end(true)},{once:true,passive:true}));
})();

/* ===== language + theme ===== */
(()=>{
 const H=document.documentElement,D={"نطوّر الكيان عبر تمكين الإنسان": "Developing organizations by empowering people", "الدورات": "Courses", "دخول": "Sign in", "تسجيل الدخول": "Sign in", "سجّل وابدأ رحلتك": "Enrol and start", "الدورات التدريبية": "Training courses", "دورات معتمدة بمواعيد قادمة، حضورياً في مسقط أو عن بُعد مباشر. اختر الدورة لتشاهد تفاصيلها وتسجّل فيها.": "Accredited courses with upcoming dates, in Muscat or live online. Pick a course to see its details and enrol.", "تصفية الدورات": "Filter courses", "الكل": "All", "شهادات PMI": "PMI certifications", "أدوات وتقنيات": "Tools and tech", "التنمية": "Development sector", "دورات قادمة قريباً": "Coming soon", "العودة إلى الدورات": "Back to courses", "ماذا ستتعلم": "What you will learn", "محتوى الدورة": "Course content", "المدرب": "Instructor", "ما تشمله الدورة": "What is included", "التسجيل في الدورة": "Enrol in the course", "الدورة السابقة": "Previous course", "الدورة التالية": "Next course", "تنقل بين الدورات": "Course navigation", "العودة إلى الموقع": "Back to the site", "دوراتك ودروسك في مكان واحد، تكمل من حيث توقفت.": "Your courses and lessons in one place. Pick up where you left off.", "شهاداتك محفوظة ويمكن التحقق منها.": "Your certificates are saved and verifiable.", "فواتيرك ومدفوعاتك عبر أموال باي.": "Your invoices and payments through Amwal Pay.", "انضم إلى أكثر من 10,000 متدرب طوّروا مسيرتهم مع إتقان.": "Join more than 10,000 learners who grew their careers with Ettqan.", "شهادتك الدولية تبدأ بخطوة، ونحن معك حتى يوم الاختبار.": "Your international certificate starts with one step, and we are with you until exam day.", "خبرة أكثر من 25 سنة في إدارة المشاريع، بين يديك.": "Over 25 years of project management experience, in your hands.", "حساب الطالب": "Student account", "إنشاء حساب": "Create account", "أهلاً بعودتك": "Welcome back", "سجّل دخولك لمتابعة دوراتك.": "Sign in to continue your courses.", "البريد الإلكتروني أو رقم الهاتف": "Email or phone number", "كلمة المرور": "Password", "إظهار كلمة المرور": "Show password", "تذكرني": "Remember me", "نسيت كلمة المرور؟": "Forgot password?", "ما عندك حساب؟": "No account yet?", "أنشئ حساباً": "Create one", "إنشاء حساب جديد": "Create a new account", "حساب واحد لكل دوراتك وشهاداتك.": "One account for all your courses and certificates.", "الاسم الكامل": "Full name", "كما تريده أن يظهر في الشهادة": "As it should appear on your certificate", "البريد الإلكتروني": "Email", "رقم الهاتف": "Phone number", "8 أحرف على الأقل": "At least 8 characters", "أوافق على شروط الاستخدام وسياسة الخصوصية": "I agree to the terms of use and privacy policy", "أوافق على": "I agree to the", "شروط الاستخدام": "Terms of use", "و": " and the ", "سياسة الخصوصية": "Privacy policy", "، وعلى حفظ بياناتي لدى مزوّد الخدمة خارج سلطنة عُمان": ", and to my data being stored with the service provider outside Oman", "إنشاء الحساب": "Create account", "عندك حساب؟": "Have an account?", "سجّل دخولك": "Sign in", "قريباً": "Soon","مشاركة الملف التعريفي":"Share the profile","شارك الملف التعريفي":"Share the profile","امسح الرمز بكاميرا الجوال لفتح الموقع.":"Scan the code with your phone camera to open the site.","نسخ الرابط":"Copy link","مشاركة":"Share","البداية":"Top","رمز QR لرابط الملف التعريفي":"QR code for the profile link","عرض الخبر":"View news","إطلاق برنامج «إمكان 3» لرفع كفاءة الكوادر الوطنية العاملة في إدارة المشاريع والعقود في الجهات الحكومية.":"Launch of the “Imkan 3” program to raise the capability of national staff managing government projects and contracts.","16 فبراير 2026":"16 February 2026","24 سبتمبر 2026":"24 September 2026","21 أكتوبر 2026":"21 October 2026","3 ديسمبر 2026":"3 December 2026","برنامج تدريبي في «الهندسة القيمية» يستهدف مهندسي وفنيي بلدية مسندم والدوائر التابعة لها.":"A “Value Engineering” training program for the engineers and technicians of Musandam Municipality and its departments.","تنفيذ البرنامج التدريبي «ترميم المباني باستخدام أحدث التقنيات».":"Delivery of the “Building Restoration Using the Latest Technologies” training program.","ختام البرنامج التدريبي «إدارة المشاريع» (PMP) الذي نظّمه قسم إدارة التغيير بالوزارة على مدى خمسة أيام.":"Completion of the five-day “Project Management” (PMP) program organized by the ministry’s Change Management Section.","كلمات متدربين اجتازوا شهادات PMI الاحترافية، كما نشروها بأنفسهم على LinkedIn.":"Words from trainees who earned their PMI certifications, as they posted them on LinkedIn.","برنامج «إمكان 3»":"“Imkan 3” program","هيئة المشاريع والمناقصات والمحتوى المحلي":"Tender Board for Projects, Tenders and Local Content","هيئة المشاريع والمناقصات":"Tender Board","دورة التحضير لشهادة PMP":"PMP exam preparation course","وزارة التنمية الاجتماعية":"Ministry of Social Development","المشاركون في البرنامج التدريبي":"Training program participants","برنامج «إدارة المشاريع الاحترافية»":"“Professional Project Management” program","البرنامج التدريبي «ترميم المباني باستخدام أحدث التقنيات»":"“Building Restoration Using the Latest Technologies” training program","وزارة التعليم، المديرية العامة للموارد البشرية":"Ministry of Education, Directorate General of Human Resources","وزارة التعليم":"Ministry of Education","برنامج تدريبي حول الهندسة القيمية":"Value engineering training program","محافظة مسندم":"Musandam Governorate","العودة إلى الأعلى":"Back to top","آراء المتدربين":"Trainee testimonials","عرض المنشور":"View post","عرض المنشور على LinkedIn":"View post on LinkedIn","عرض المنشور على X":"View post on X","عرض التفاصيل": "View details", "العودة إلى المشاريع": "Back to projects", "الدولة": "Country", "المدينة": "City", "التفاصيل": "Details", "عدد الصور": "Photos", "أدارت إتقان هذا المشروع من التصميم حتى التسليم.": "Ettqan managed this project from design to handover.", "صور المشروع": "Project photos", "المشروع السابق": "Previous project", "المشروع التالي": "Next project", "تنقل بين المشاريع": "Project navigation", "دلائل الثقة": "Proof of trust", "موثوقون من قبل المتدربين": "Trusted by our trainees", "كلمات متدربين اجتازوا شهادة PMP، كما نشروها بأنفسهم على LinkedIn.": "Words from trainees who earned their PMP, as they posted them on LinkedIn.", "ما أعلنته الجهات الرسمية": "What official bodies announced", "وزارة الداخلية": "Ministry of Interior", "4 يوليو 2024": "4 July 2024", "أكاديمية السلطان قابوس لعلوم الشرطة": "Sultan Qaboos Academy for Police Sciences", "26 سبتمبر 2024": "26 September 2024", "محافظة شمال الباطنة": "North Al Batinah Governorate", "12 أكتوبر 2025": "12 October 2025", "اختتام البرنامج التدريبي «إدارة المشاريع» لتمكين مهندسي وفنيي الوزارة من مهارات إدارة المشاريع وأساليب تنفيذها.": "Completion of the “Project Management” program, equipping the ministry’s engineers and technicians with project management skills and delivery methods.", "اختتام دورات تأهيلية للضباط شملت إدارة المشاريع، لتعزيز معارفهم وتطوير مهاراتهم العملية.": "Completion of officer development courses that included project management, to build their knowledge and practical skills.", "اختتام البرنامج التدريبي «الهندسة القيمية» لتعزيز قدرات الموظفين ورفع الكفاءة والقيمة المضافة للمشاريع.": "Completion of the “Value Engineering” program to build staff capability and raise efficiency and value added to projects.", "آراء": "Voices","انتقل إلى المحتوى": "Skip to content", "من نحن": "About", "الخدمات": "Services", "المشاريع": "Projects", "البرامج": "Programs", "المعرض": "Gallery", "شركاؤنا": "Partners", "تواصل معنا": "Contact", "تواصل عبر": "Chat on", "واتساب": "WhatsApp", "الملف التعريفي": "Company Profile", "سنة خبرة في إدارة المشاريع وتطويرها": "years of experience in project management", "متدرب في برامج معتمدة دولياً": "trainees in internationally accredited programs", "دول حضور إقليمي منذ 2010": "countries of regional presence since 2010", "اعتمادات تدريب دولية": "international training accreditations", "منظومة متكاملة لإدارة المشاريع والتأهيل المهني والتحول المؤسسي": "An integrated system for project management, professional development and organizational transformation", "نعمل مع المؤسسات على بناء منظومة إدارة مشاريع متكاملة، من وضع المعايير حتى التنفيذ ونقل المعرفة إلى فرقها.": "We help organizations build a complete project management system, from setting standards to delivery and transferring the know-how to their own teams.", "وضع معايير ومنهجيات إدارة المشاريع": "Project management standards and methodologies", "حوكمة المشاريع وتنفيذها بكفاءة": "Project governance and efficient delivery", "بناء قدرات داخلية مستدامة": "Sustainable in-house capabilities", "مواءمة الممارسات مع أفضل المعايير العالمية": "Practices aligned with global best standards", "الخبرة والاحتراف": "Experience and expertise", "سجل حافل بالإنجازات": "A proven track record", "منذ 2010 تطورت إتقان من تنفيذ المشاريع بشكل مباشر إلى منظومة إقليمية متكاملة تقدّم خدمات إدارة المشاريع وبناء القدرات والتحول المؤسسي.": "Since 2010, Ettqan has grown from delivering projects directly into an integrated regional practice offering project management, capability building and organizational transformation.", "اليمن": "Yemen", "البداية بتنفيذ المشاريع وإدارتها مباشرة.": "Started by delivering and managing projects directly.", "المملكة العربية السعودية": "Saudi Arabia", "فنادق ومجمعات سكنية في مكة المكرمة.": "Hotels and residential complexes in Makkah.", "مصر": "Egypt", "توسّع الحضور الإقليمي.": "Expanded our regional presence.", "سلطنة عمان": "Oman", "المقر في مسقط، والتدريب المعتمد للجهات الحكومية.": "Headquartered in Muscat, delivering accredited training to government entities.", "السعودية": "Saudi Arabia", "رؤيتنا ورسالتنا": "Vision and mission", "مبادئنا التوجيهية": "Our guiding principles", "القيم": "Values", "الرؤية": "Vision", "أن نصبح مرجعاً إقليمياً موثوقاً في التميز بإدارة المشاريع وتطوير القدرات المهنية.": "To be a trusted regional reference for excellence in project management and professional capability development.", "الرسالة": "Mission", "تمكين المهنيين والمؤسسات بالمعرفة العملية والمعايير العالمية والتطبيق الواقعي، لتحقيق أداء مستدام وأثر حقيقي.": "To empower professionals and organizations with practical knowledge, global standards and real-world application, for sustainable performance and real impact.", "قيمنا الجوهرية": "Our core values", "النزاهة": "Integrity", "السلامة": "Safety", "الجودة": "Quality", "العمل الجماعي": "Teamwork", "الابتكار": "Innovation", "الاستدامة": "Sustainability", "خدماتنا": "Our services", "ماذا نقدّم": "What we offer", "ننفّذ المشروع ونبني الفريق الذي يديره من بعدنا، فتبقى المعرفة داخل المؤسسة.": "We deliver the project and build the team that runs it after us, so the knowledge stays inside the organization.", "المسار الأول": "Track one", "إدارة المشاريع والتنفيذ": "Project management and delivery", "إدارة المشاريع كخدمة": "Outsourced project management", "حوكمة المشاريع والإشراف التنفيذي": "Project governance and executive oversight", "إنشاء وتفعيل مكاتب إدارة المشاريع": "Setting up and running project management offices", "تطوير معايير وأطر إدارة المشاريع": "Developing project management standards and frameworks", "دعم التخطيط والتنفيذ والمتابعة وضبط الأداء": "Planning, execution, monitoring and performance control", "الاستشارات الهندسية المتكاملة": "Integrated engineering consultancy", "المسار الثاني": "Track two", "التأهيل المهني وبناء القدرات": "Professional development and capability building", "التدريب المهني والتحضير للشهادات الاحترافية": "Professional training and certification preparation", "برامج بناء القدرات المؤسسية": "Organizational capability-building programs", "الإرشاد والتوجيه القيادي لمديري المشاريع": "Leadership coaching and mentoring for project managers", "ورش عمل تطبيقية ودراسات حالة مخصصة": "Hands-on workshops and tailored case studies", "نقل المعرفة وبناء أنظمة الدروس المستفادة": "Knowledge transfer and lessons-learned systems", "الفعاليات والندوات الإلكترونية": "Events and webinars", "بصماتنا في مشاريعنا": "Our work", "مشاريع أدرناها من التصميم حتى التسليم": "Projects we managed from design to handover", "فنادق وقصور ومجمعات سكنية ومنتجعات ومشاريع تنموية. اختر مشروعاً لعرض صوره.": "Hotels, palaces, residential complexes, resorts and development projects. Select a project to see its photos.", "الكل": "All", "قطر": "Qatar", "السودان": "Sudan", "قصر الجزيرة": "Al Jazeera Palace", "منتجع الجبل الأخضر": "Jabal Akhdar Resort", "فندق صلة البيت": "Silat Al Bait Hotel", "مجمع أساس": "Asas Complex", "فيلا السروري": "Al Sarouri Villa", "فلل البوابة": "Al Bawaba Villas", "فلل الإطلالة": "Al Itlala Villas", "حضرموت": "Hadramout", "مجمع فلل مع البنية التحتية": "villa compound with infrastructure", "فيلا رئيسية وخمس فلل مستقلة": "main villa and five separate villas", "فندق رفاهية": "Rafahia Hotel", "الروابي للتنمية": "Al Rawabi Development", "فندق الماسة": "Al Masa Hotel", "مجمع صلة البيت": "Silat Al Bait Complex", "التدريب بالأرقام": "Training in numbers", "أكثر من عشرة آلاف متدرب، والمسيرة مستمرة": "More than ten thousand trainees, and counting", "برامج تحضير للشهادات الدولية وبرامج مؤسسية، يقدمها شريك تدريب معتمد لدى ثلاث جهات دولية.": "International certification preparation and organizational programs, delivered by a training partner accredited by three international bodies.", "إجمالي المتدربين": "Total trainees", "متدرب ومتدربة من جهات حكومية وخاصة ومنظمات تنموية": "trainees from government, private and development organizations", "كل نقطة تمثل 10 متدربين": "Each dot represents 10 trainees", "خريج": "Graduates", "أتمّوا مسارات الشهادات": "completed certification tracks", "شهادة دولية": "International certifications", "من PMP إلى MEAL DPro": "From PMP to MEAL DPro", "برامج مؤسسية": "Organizational programs", "مصممة حسب احتياج الجهة": "tailored to each organization", "اعتمادات دولية": "International accreditations", "مدار الشهادات": "Certification orbit", "اثنتا عشرة شهادة دولية في ثلاثة مسارات. مرّر على أي مسار ليضيء مداره.": "Twelve international certifications in three tracks. Hover a track to light up its orbit.", "إدارة المشاريع": "Project management", "المشاريع التنموية والإنسانية": "Development and humanitarian projects", "الأدوات والتخصصات": "Tools and specializations", "شريك تدريب معتمد": "Authorized training partner", "برامجنا التأهيلية": "Our training programs", "برامج تحضير للشهادات الدولية وبرامج مؤسسية مصممة حسب احتياج الجهة، يقدمها مدربون معتمدون.": "International certification preparation and organizational programs tailored to each client, delivered by certified trainers.", "إدارة المشاريع الاحترافية": "Project Management Professional", "مشارك معتمد في إدارة المشاريع": "Certified Associate in Project Management", "إدارة المخاطر الاحترافية": "Risk Management Professional", "تحليل الأعمال الاحترافية": "Professional in Business Analysis", "إدارة الجداول الزمنية": "Schedule management", "تحليل مخاطر الجداول": "Schedule risk analysis", "إدارة المشاريع التنموية": "Development project management", "إدارة البرامج التنموية": "Development program management", "مشاريع الأثر الاجتماعي": "Social impact projects", "المتابعة والتقييم والمساءلة والتعلم": "Monitoring, evaluation, accountability and learning", "إدارة المشاريع الرشيقة": "Agile project management", "الذكاء الاصطناعي في إدارة المشاريع": "AI in project management", "برامج مؤسسية مصممة حسب الاحتياج": "Organizational programs tailored to your needs", "حوكمة المشاريع واتخاذ القرار": "Project governance and decision-making", "تأسيس مكتب إدارة المشروعات": "Setting up a project management office", "التميز المؤسسي": "Organizational excellence", "الهندسة القيمية": "Value engineering", "مهارات القيادة والإدارة": "Leadership and management skills", "لحظات من برامجنا وفعالياتنا": "Moments from our programs and events", "عرض جميع الصور": "View all photos", "ختام البرنامج التدريبي «الهندسة القيمية»": "Closing of the “Value Engineering” program", "محافظة شمال الباطنة": "North Al Batinah Governorate", "البرنامج التدريبي «إدارة المشاريع»": "“Project Management” training program", "وزارة الداخلية، دائرة تنمية الموارد البشرية": "Ministry of Interior, Human Resources Development Department", "دورات إدارة المشاريع وإعداد الخطط": "Project management and planning courses", "أكاديمية السلطان قابوس لعلوم الشرطة، معهد الضباط": "Sultan Qaboos Academy for Police Sciences, Officers Institute", "تسليم شهادات «الهندسة القيمية»": "“Value Engineering” certificate ceremony", "العودة إلى الملف التعريفي": "Back to the profile", "جميع الصور": "All photos", "وزارة الداخلية": "Ministry of Interior", "أكاديمية السلطان قابوس لعلوم الشرطة": "Sultan Qaboos Academy for Police Sciences", "جلسات تطبيقية على مبادئ الهندسة القيمية": "Hands-on sessions on value engineering principles", "مشاركات في برنامج «الهندسة القيمية»": "Participants in the “Value Engineering” program", "دلائل الثقة المؤسسية": "Institutional trust", "موثوقون من الجهات الحكومية": "Trusted by government entities", "تعمل إتقان عن قرب مع الجهات الحكومية والمؤسسات العامة لتنفيذ برامج بناء القدرات، والتدريب التطبيقي، ومبادرات التمكين المهني، بما يتوافق مع الأولويات الوطنية والمعايير الدولية.": "Ettqan works closely with government entities and public institutions on capability-building programs, applied training and professional empowerment initiatives, in line with national priorities and international standards.", "الشركاء الاستراتيجيون وشركاء الاعتماد": "Strategic and accreditation partners", "شكرًا على المشاهدة": "Thank you for watching", "نتطلّع إلى أن نكون شريككم في تطوير المشاريع وتمكين الإنسان.": "We look forward to being your partner in developing projects and empowering people.", "الهاتف": "Phone", "البريد الإلكتروني": "Email", "لينكدإن": "LinkedIn", "إنستغرام": "Instagram", "إتقان للاستشارات وإدارة المشاريع والتدريب · مسقط، سلطنة عمان": "Ettqan Consulting, Project Management and Training · Muscat, Oman", "إتقان، العودة إلى أعلى الصفحة": "Ettqan, back to top", "أقسام الصفحة": "Page sections", "القائمة": "Menu", "قصر الجزيرة على البحيرة أمام الجبل": "Al Jazeera Palace on the lake in front of the mountain", "إتقان بالأرقام": "Ettqan in numbers", "ما نؤمن به": "What we believe", "توقيع اتفاقية شراكة بين إتقان وشركة فيمس": "Signing a partnership agreement between Ettqan and Famous", "خريطة الحضور الإقليمي لإتقان: اليمن 2010، السعودية 2013، مصر 2017، سلطنة عمان 2022": "Ettqan's regional presence: Yemen 2010, Saudi Arabia 2013, Egypt 2017, Oman 2022", "تصفية المشاريع حسب الدولة": "Filter projects by country", "إغلاق المعرض": "Close gallery", "الصورة السابقة": "Previous photo", "الصورة التالية": "Next photo", "أكثر من 10,000 متدرب": "More than 10,000 trainees", "مدار الشهادات: إتقان في المركز وحولها اثنتا عشرة شهادة في ثلاث مجموعات": "Certification orbit: Ettqan at the center with twelve certifications in three groups", "برامج الشهادات الدولية": "International certification programs", "إتقان": "Ettqan", "تصفية الصور حسب الجهة": "Filter photos by organization", "إغلاق": "Close", "متدربون من جهة حكومية عمانية مع فريق إتقان في ختام برنامج تدريبي": "Trainees from an Omani government entity with the Ettqan team at the close of a program", "تسليم شهادة لأحد المشاركين في برنامج تدريبي لإتقان": "Presenting a certificate to a participant in an Ettqan program", "جهات حكومية عملنا معها": "Government entities we have worked with", "وزارة الدفاع": "Ministry of Defence", "وزارة الإسكان والتخطيط العمراني": "Ministry of Housing and Urban Planning", "شرطة عمان السلطانية، أكاديمية السلطان قابوس لعلوم الشرطة": "Royal Oman Police, Sultan Qaboos Academy for Police Sciences", "المنطقة الاقتصادية الخاصة بالدقم": "Special Economic Zone at Duqm", "محافظة ظفار": "Dhofar Governorate", "بلدية مسقط": "Muscat Municipality", "بلدية ظفار": "Dhofar Municipality", "محافظة مسقط": "Muscat Governorate", "وزارة الصحة": "Ministry of Health", "وزارة الأوقاف والشؤون الدينية": "Ministry of Endowments and Religious Affairs", "شعارات الشركاء": "Partner logos", "فيمس": "Famous", "مسافات للإعمار": "Masafat Construction", "ركاز": "Raakaz", "منصة أشغال": "Ashghal Platform", "نقابة المهندسين اليمنيين": "Yemen Engineers Syndicate", "صلة البيت": "Silat Al Bait", "عمرانيون": "Omraniyoun", "معهد الكفاءة للتدريب": "Efficiency Training Institute", "شركة شهلا الخير": "Shahla Alkher", "زواد للتطوير والاستشارات": "Zawad Development & Consultancy", "روابط التذييل": "Footer links", "شعار إتقان": "Ettqan logo"},T={"عدن": "Aden", "الجبل الأخضر": "Jabal Akhdar", "مكة المكرمة": "Makkah", "الريان": "Al Rayyan", "صلالة": "Salalah", "حضرموت": "Hadramout", "مجمع فلل مع البنية التحتية": "villa compound with infrastructure", "فيلا رئيسية وخمس فلل مستقلة": "main villa and five separate villas", "ولاية شندي": "Shendi", "سلطنة عمان": "Oman", "السعودية": "Saudi Arabia", "اليمن": "Yemen", "قطر": "Qatar", "السودان": "Sudan", "كبائن خشبية": "wooden cabins", "أربع نجوم": "four stars", "طابقاً": "floors", "حديقة ومسبح": "garden and pool", "مشروع تنموي": "development project", "مجمع سكني": "residential complex", "م²": "m²", "محافظة شمال الباطنة": "North Al Batinah Governorate", "وزارة الداخلية، دائرة تنمية الموارد البشرية": "Ministry of Interior, Human Resources Development Department", "أكاديمية السلطان قابوس لعلوم الشرطة، معهد الضباط": "Sultan Qaboos Academy for Police Sciences, Officers Institute", "عرض الصورة": "view photo"},STMT_EN="At Ettqan, we believe that sustainable organizational growth begins with empowering people, and that real capability is built through practical application, methodical knowledge and real-world experience.";
 /* trainee quotes first posted in Arabic: English shown in EN mode, marked as translated */
 Object.assign(D,{"كما أتوجه بالشكر لفريق الدعم الفني بالأكاديمية على تعاونهم المستمر وحرصهم على توفير بيئة تعليمية داعمة ومحفزة طوال فترة الإعداد.": "I also thank the academy's technical support team for their constant cooperation and their care to provide a supportive, motivating learning environment throughout the preparation.", "وأود هنا أن أتوجه بشكر خاص وجزيل الامتنان للمدرب القدير": "Here I would like to give special thanks and deep gratitude to the skilled trainer", "على جهوده الكبيرة، وشرحه المتميز، ومتابعته المستمرة التي كانت الركيزة الأساسية في تبسيط المفاهيم واجتياز الاختبار من المحاولة الأولى.": "for his great effort, outstanding explanations and constant follow-up, which were the foundation for simplifying the concepts and passing the exam on the first attempt.", "اجتزت الاختبار الدولي لشهادة إدارة المشاريع الاحترافية… محققًا تصنيف": "I passed the international Project Management Professional exam… achieving", "، بأداء تجاوز المستوى المستهدف في جميع مجالات التقييم الثلاثة. خالص الشكر والتقدير للمهندس": ", performing above target in all three assessment domains. Sincere thanks and appreciation to", "على جهوده ومتابعته ودعمه المستمر.": "for his effort, follow-up and constant support.", "وأتوجه بالشكر والتقدير للمهندس": "My thanks and appreciation go to", "على دعمه وتوجيهه ومشاركته لخبراته، والتي كان لها أثر ملموس في الوصول إلى هذا الإنجاز.": "for his support, guidance and the experience he shared, which made a real difference in reaching this achievement.", "وأغتنم هذه المناسبة لأتقدم بخالص الشكر والتقدير للأستاذ المهندس": "I take this opportunity to offer my sincere thanks and appreciation to", "في Ettqan على جهوده المتميزة في التدريب والتوجيه، وعلى ما قدمه من معرفة عملية وخبرة ثرية كان لها أثر كبير في الاستعداد للاختبار…": "at Ettqan for his outstanding training and guidance, and for the practical knowledge and rich experience he shared, which had a great impact on my exam preparation…", "وأود أن أتقدم بخالص الشكر والتقدير للمدرب": "I would like to offer my sincere thanks and appreciation to the trainer", "على جهوده الكبيرة وتوجيهاته القيّمة ودعمه خلال فترة التحضير.": "for his great effort, valuable guidance and support during the preparation.", "مدير الدائرة الفنية، محافظة حضرموت": "Director of the Technical Department, Hadramout Governorate", "وأتقدم بخالص الشكر والتقدير للمهندس علي عيديد، ممثل أكاديمية إتقان، على دعمه وتوجيهه وتعاونه طوال رحلة الإعداد للاختبار، فله مني كل التقدير والامتنان.": "I offer my sincere thanks and appreciation to Eng. Ali Aidid, Ettqan Academy's representative, for his support, guidance and cooperation throughout my exam preparation. He has all my appreciation and gratitude."});
 const TK=Object.keys(T).sort((a,b)=>b.length-a.length);
 const RX=[[/^يعرض مشروعاً واحداً$/,'Showing 1 project'],[/^يعرض مشروعين$/,'Showing 2 projects'],[/^يعرض (\d+) (?:مشاريع|مشروعاً)$/,'Showing $1 projects'],[/^يعرض صورة واحدة$/,'Showing 1 photo'],[/^يعرض صورتين$/,'Showing 2 photos'],[/^يعرض (\d+) (?:صور|صورة)$/,'Showing $1 photos'],[/^عرض تفاصيل (.+)$/,(m,x)=>'View details: '+(tr(x)||x)],[/^(\d+) صور$/,'$1 photos'],[/^صورتان$/,'2 photos'],[/^(\d+) من (\d+)$/,'$1 of $2'],[/^الصورة (\d+)$/,'Photo $1']];
 const AR=/[؀-ۿ]/;
 const tr=t=>{if(D[t])return D[t];for(const[r,v]of RX)if(r.test(t))return t.replace(r,v);let o=t;
  o=o.replace(/الصورة (\d+) من (\d+)/g,'photo $1 of $2').replace(/عرض (\d+) صور(?:ة)?/g,'view $1 photos').replace(/عرض صورتين/g,'view 2 photos');
  for(const k of Object.keys(D).sort((a,b)=>b.length-a.length))if(k.length>3&&o.includes(k))o=o.split(k).join(D[k]);
  for(const k of TK)if(o.includes(k))o=o.split(k).join(T[k]);
  o=o.replace(/،\s?/g,', ').replace(/«/g,'“').replace(/»/g,'”').replace(/\s*·\s*/g,' · ');return AR.test(o)?null:o};
 const saved=new Map(),attrs=['aria-label','alt','title'];
 const doNode=n=>{const t=n.textContent,k=t.trim();if(!k||!AR.test(k))return;const e=tr(k);if(e==null)return;if(!saved.has(n))saved.set(n,t);n.textContent=t.replace(k,e)};
 const doEl=el=>{attrs.forEach(a=>{const v=el.getAttribute&&el.getAttribute(a);if(v&&AR.test(v)){const e=tr(v);if(e!=null){if(!el.hasAttribute('data-ar-'+a))el.setAttribute('data-ar-'+a,v);el.setAttribute(a,e)}}})};
 const walk=root=>{if(root.nodeType===3){if(!root.parentElement||!root.parentElement.closest('script,style,#stmt'))doNode(root);return}
  if(root.nodeType!==1||root.closest('script,style'))return;doEl(root);root.querySelectorAll('*').forEach(doEl);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(p&&!p.closest('script,style,#stmt'))doNode(n)}};
 const mo=new MutationObserver(ms=>{if(H.lang!=='en')return;ms.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')walk(m.target);else if(m.type==='attributes'&&AR.test(m.target.getAttribute(m.attributeName)||''))doEl(m.target)})});
 const tl=document.getElementById('t-lang'),tt=document.getElementById('t-theme');
 const setLang=(l,first)=>{H.lang=l;H.dir=l==='en'?'ltr':'rtl';try{localStorage.setItem('ettqan-lang',l)}catch(e){}
  if(l==='en'){walk(document.body);document.title='Ettqan | Courses, Consulting & Project Management';mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});window.setStmt(STMT_EN)}
  else{mo.disconnect();saved.forEach((v,n)=>{n.textContent=v});saved.clear();document.querySelectorAll('[data-ar-aria-label],[data-ar-alt],[data-ar-title]').forEach(el=>attrs.forEach(a=>{const v=el.getAttribute('data-ar-'+a);if(v!=null){el.setAttribute(a,v);el.removeAttribute('data-ar-'+a)}}));document.title=window.__titleAr;window.setStmt(window.STMT_AR)}
  tl.textContent=l==='en'?'ع':'EN';tl.setAttribute('lang',l==='en'?'ar':'en');tl.setAttribute('aria-label',l==='en'?'العربية':'English');tt.setAttribute('aria-label',l==='en'?(H.dataset.theme==='dark'?'Light mode':'Dark mode'):(H.dataset.theme==='dark'?'الوضع الفاتح':'الوضع الداكن'));
  if(!first)dispatchEvent(new Event('resize'))};
 const applyTheme=d=>{if(d)H.dataset.theme='dark';else delete H.dataset.theme};
 const setTheme=(d,first)=>{
  if(first)applyTheme(d);
  else if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const r=tt.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
   H.classList.add('vt');const t=document.startViewTransition(()=>applyTheme(d));
   t.ready.then(()=>H.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'}));
   t.finished.finally(()=>H.classList.remove('vt'));
  }else{H.classList.add('theming');setTimeout(()=>H.classList.remove('theming'),500);applyTheme(d)}
try{localStorage.setItem('ettqan-theme',d?'dark':'light')}catch(e){}
  tt.setAttribute('aria-pressed',d);tt.setAttribute('aria-label',H.lang==='en'?(d?'Light mode':'Dark mode'):(d?'الوضع الفاتح':'الوضع الداكن'))};
 window.__titleAr=document.title;
 tl.addEventListener('click',()=>{const l=H.lang==='en'?'ar':'en';
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){setLang(l);return}
  const fromLeft=l==='en';H.classList.add('vt','vt-lang');
  const secs=[...document.querySelectorAll('main > section,body > section')].filter(x=>x.offsetParent&&getComputedStyle(x).position!=='fixed'),an=secs.find(x=>x.getBoundingClientRect().bottom>90)||null,ao=an?an.getBoundingClientRect().top:0;
  const fix=()=>{if(an)window.scrollTo({top:an.getBoundingClientRect().top+scrollY-ao,behavior:'instant'})};
  const t=document.startViewTransition(async()=>{setLang(l);fix();await new Promise(r=>setTimeout(r,80));fix()});
  t.finished.then(fix);
  t.ready.then(()=>{const E='cubic-bezier(.77,0,.18,1)';
   H.animate({clipPath:[fromLeft?'inset(0 100% 0 0)':'inset(0 0 0 100%)','inset(0 0 0 0)']},{duration:950,easing:E,pseudoElement:'::view-transition-new(root)'});
   H.animate({transform:['translateX(0)',`translateX(${fromLeft?'6%':'-6%'})`],opacity:[1,.35],filter:['blur(0)','blur(6px)']},{duration:950,easing:E,pseudoElement:'::view-transition-old(root)'})});
  t.finished.finally(()=>H.classList.remove('vt','vt-lang'))});
 tt.addEventListener('click',()=>setTheme(H.dataset.theme!=='dark'));
 setTheme(H.dataset.theme==='dark',true);if(H.lang==='en')setLang('en',true);
})();

/* cinematic hero disabled: static palace image by request */
(()=>{return;
 const hero=document.querySelector('.hero'),bg=hero.querySelector('.bg'),tx=hero.querySelector('.tx'),gl=hero.querySelector('.glow');
 const fine=matchMedia('(pointer:fine)').matches;let tx_=0,ty_=0,x=0,y=0,raf=0,vis=true;
 const loop=()=>{raf=0;x+=(tx_-x)*.06;y+=(ty_-y)*.06;const vh=innerHeight,hp=Math.max(0,Math.min(1,scrollY/(vh*.9)));
  bg.style.transform=`translate3d(${(-x*22).toFixed(2)}px,${(hp*120-y*14).toFixed(2)}px,0) scale(${(1.07+hp*.07).toFixed(4)})`;
  tx.style.transform=`translate3d(${(x*12).toFixed(2)}px,${(y*8-hp*70).toFixed(2)}px,0)`;tx.style.opacity=(1-hp*1.25).toFixed(3);
  if(vis&&(Math.abs(tx_-x)>.001||Math.abs(ty_-y)>.001))raf=requestAnimationFrame(loop)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
 if(fine)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx_=(e.clientX-r.left)/r.width*2-1;ty_=(e.clientY-r.top)/r.height*2-1;gl.style.setProperty('--gx',(e.clientX-r.left)+'px');gl.style.setProperty('--gy',(e.clientY-r.top)+'px');kick()});
 hero.addEventListener('pointerleave',()=>{tx_=0;ty_=0;kick()});
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)kick()}).observe(hero);kick();
})();

/* gold cursor */
(()=>{if(!matchMedia('(pointer:fine) and (hover:hover)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const H=document.documentElement,c=document.createElement('div'),d=document.createElement('div');c.className='cur';d.className='cur-dot';document.body.append(c,d);
 let mx=-100,my=-100,x=-100,y=-100,raf=0;
 const loop=()=>{x+=(mx-x)*.18;y+=(my-y)*.18;c.style.transform=`translate3d(${x}px,${y}px,0)`;raf=(Math.abs(mx-x)>.1||Math.abs(my-y)>.1)?requestAnimationFrame(loop):0};
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'){H.classList.remove('cur-on');return}H.classList.add('cur-on');mx=e.clientX;my=e.clientY;d.style.transform=`translate3d(${mx}px,${my}px,0)`;if(!raf)raf=requestAnimationFrame(loop);
  const t=e.target;const img=t.closest&&t.closest('.gl-card,.pc,.about figure');const hov=!img&&t.closest&&t.closest('a,button,[role=button],label,select');
  c.classList.toggle('img',!!img);c.classList.toggle('hov',!!hov);H.classList.toggle('cur-hide',!!document.querySelector('dialog[open]'))},{passive:true});
 document.addEventListener('pointerleave',()=>H.classList.remove('cur-on'));
 addEventListener('pointerdown',()=>c.classList.add('down'));addEventListener('pointerup',()=>c.classList.remove('down'));
})();

/* pinned vision → mission → values (desktop, motion on) */
(()=>{const band=document.querySelector('.vm-band');if(!band||matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<1000||innerHeight<640)return;
 const wrap=band.querySelector('.wrap'),vmv=band.querySelector('.vmv'),arts=[...vmv.querySelectorAll('article')],vh=band.querySelector('#h-values'),vals=band.querySelector('.values');
 const st=document.createElement('div');st.className='stages';
 const mk=els=>{const d=document.createElement('div');d.className='stg';els.forEach(e=>d.append(e));st.append(d);return d};
 const S=[mk([arts[0]]),mk([arts[1]]),mk([vh,vals])];S[0].classList.add('vmv');S[1].classList.add('vmv');vmv.remove();
 const steps=document.createElement('div');steps.className='steps';steps.setAttribute('role','group');
 ['الرؤية','الرسالة','القيم'].forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{const top=band.getBoundingClientRect().top+scrollY,len=band.offsetHeight-innerHeight;scrollTo({top:top+len*(i+.5)/3,behavior:'smooth'})};steps.append(b)});
 wrap.append(st,steps);band.classList.add('pin');
 {const W=[["تمكين",3],["تميّز",3],["أثر",3],["ريادة",2],["موثوقية",2],["معرفة",2],["جودة",2],["استدامة",2],["معايير",2],["احترافية",2],["شراكة",2],["منهجية",1],["خبرة",1],["تطوير",1],["قدرات",1],["نزاهة",1],["ابتكار",1],["قيادة",1]];
  const vd=document.createElement('div');vd.className='vm-vid';vd.setAttribute('aria-hidden','true');
  vd.innerHTML=W.map(([t])=>`<span>${t}</span>`).join('');wrap.append(vd);const E=[...vd.children];
  const lay=()=>{const g=S[0].style.cssText;S[0].style.transition='none';S[0].style.transform='none';const cr=S[0].querySelector('article').getBoundingClientRect();S[0].style.cssText=g;const vr=wrap.getBoundingClientRect(),left=vd.getBoundingClientRect().left;
   const w=Math.max(0,cr.left+Math.min(110,cr.width*.1)-left),h=vr.height;vd.style.width=w+'px';if(w<360){vd.hidden=true;return}vd.hidden=false;vd._w=w;vd._h=h;clp();const K={x:cr.left-left,t:cr.top-vr.top,b:cr.bottom-vr.top};
   const fs=[.026,.038,.052,.078].map(k=>Math.max(13,Math.round(Math.min(w*2.2,h*1.4)*k/1.4)));
   let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,box=[],pad=Math.max(10,w*.02);
   E.forEach((e,k)=>{e.style.fontSize=fs[W[k][1]]+'px';const ew=e.offsetWidth,eh=fs[W[k][1]]*1.15;let ok=false;
    for(let n=0;n<600&&!ok;n++){const edge=k>3&&k%3==1&&n<300,x=edge?K.x-ew*(.35+rnd()*.3):pad+rnd()*(w-pad-ew*(k<11?.55:.4)),y=edge?K.t+eh*.6+rnd()*(K.b-K.t-eh*2.2):h*.08+rnd()*(h*.84-eh),r={x,y,w:ew,h:eh};
     if(!(x+ew>w-2&&!(y>K.t&&y+eh<K.b))&&!(x+ew>K.x&&((y<K.t+eh*.4&&y+eh>K.t-eh*.4)||(y<K.b+eh*.4&&y+eh>K.b-eh*.4)||(x>K.x+20&&y+eh>K.t&&y<K.b)))&&box.every(b=>x+ew+pad<b.x||b.x+b.w+pad<x||y+eh+pad*.6<b.y||b.y+b.h+pad*.6<y)){box.push(r);e.style.left=x+'px';e.style.top=y+'px';e.style.display='';ok=true}}
    if(!ok)e.style.display='none'})};
  const clp=()=>{const w=vd._w,h=vd._h;if(!w)return;const act=S.find(e=>e.classList.contains('act'))||S[0],el=act.querySelector('article')||act.querySelector('.values')||act,vr=wrap.getBoundingClientRect(),left=vd.getBoundingClientRect().left;
   const r=[...el.querySelectorAll(':scope > li')];const rs=r.length?r.map(x=>x.getBoundingClientRect()):[el.getBoundingClientRect()];
   const c0=Math.min(...rs.map(q=>q.top))-vr.top,c1=Math.max(...rs.map(q=>q.bottom))-vr.top,cx=Math.min(...rs.map(q=>q.left))-left;
   vd.style.clipPath=`polygon(0 0,${w}px 0,${w}px ${c0}px,${cx}px ${c0}px,${cx}px ${c1}px,${w}px ${c1}px,${w}px ${h}px,0 ${h}px)`};
  new MutationObserver(()=>{setTimeout(clp,60);setTimeout(clp,1000)}).observe(st,{attributes:true,subtree:true,attributeFilter:['class']});
  lay();addEventListener('resize',lay);document.fonts&&document.fonts.ready.then(lay);
  const n=E.length,T=15000,s0=200,gap=Math.round(6800/n),fin=1800,hold=10000,outGap=Math.round(1600/n),fout=1500,ez='cubic-bezier(.25,.1,.25,1)';
  const ord=E.map((e,k)=>k).sort((a,b)=>((a*11)%n)-((b*11)%n));
  const A=ord.map((idx,k)=>{const a=s0+k*gap,b=a+fin,c=hold+k*outGap,d=c+fout;
   return E[idx].animate([{opacity:0,transform:'translateY(10px) scale(.97)',offset:0},{opacity:0,transform:'translateY(10px) scale(.97)',offset:a/T,easing:ez},{opacity:1,transform:'none',offset:b/T},{opacity:1,transform:'none',offset:c/T,easing:'ease-in'},{opacity:0,transform:'translateY(-6px)',offset:d/T},{opacity:0,transform:'translateY(-6px)',offset:1}],{duration:T,iterations:Infinity})});
  A.forEach(a=>a.pause());
  new IntersectionObserver(es=>es.forEach(e=>A.forEach(a=>e.isIntersecting?a.play():a.pause())),{threshold:.3}).observe(wrap)}
 const B=[...steps.children];let cur=-1;
 const up=()=>{const r=band.getBoundingClientRect(),len=band.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-r.top/len)),k=Math.min(2,Math.floor(p*3));
  B.forEach((b,i)=>b.style.setProperty('--f',Math.max(0,Math.min(1,p*3-i)).toFixed(3)));
  if(k!==cur){cur=k;S.forEach((e,i)=>{e.classList.toggle('act',i===k);e.classList.toggle('past',i<k)});B.forEach((b,i)=>b.setAttribute('aria-current',i===k))}};
 let t=0;addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(()=>{t=0;up()})},{passive:true});addEventListener('resize',up);up();
})();

/* project detail pages: #project/<key> */
(()=>{const pg=document.getElementById('project-page'),P=window.__P;if(!pg||!P)return;
 const H=document.documentElement,$i=id=>document.getElementById(id);let back=null,open=false,fromPage=false;
 const fill=k=>{const i=P.findIndex(p=>p.k===k);if(i<0)return false;const p=P[i];
  const im=$i('pp-img');im.src=`img/p/${p.k}-1.webp`;im.alt=p.t;
  $i('pp-t').textContent=p.t;$i('pp-loc').textContent=`${p.l}، ${p.c}`;$i('pp-c').textContent=p.c;$i('pp-l').textContent=p.l;$i('pp-d').textContent=p.d;$i('pp-n').textContent=p.n;
  const ds=$i('pp-desc');ds.hidden=!p.desc;ds.textContent=p.desc||'';
  $i('pp-grid').innerHTML=Array.from({length:p.n},(_,j)=>`<li><button type="button" data-i="${j}" aria-label="${p.t}، الصورة ${j+1}"><img src="img/p/${p.k}-${j+1}.webp" alt="" loading="lazy" decoding="async"></button></li>`).join('');
  const pr=P[(i-1+P.length)%P.length],nx=P[(i+1)%P.length];
  $i('pp-prev').href='#project/'+pr.k;$i('pp-prev').querySelector('b').textContent=pr.t;
  $i('pp-next').href='#project/'+nx.k;$i('pp-next').querySelector('b').textContent=nx.t;
  pg.dataset.k=k;return true};
 const sync=()=>{const m=location.hash.match(/^#project\/([\w-]+)$/);
  if(m&&fill(m[1])){if(!open){back=document.activeElement;open=true;pg.hidden=false;H.classList.add('gp-open');requestAnimationFrame(()=>pg.classList.add('on'))}
   pg.scrollTop=0;pg.querySelector('.pp-back').focus({preventScroll:true})}
  else if(open){open=false;fromPage=false;pg.classList.remove('on');H.classList.remove('gp-open');setTimeout(()=>{if(!open)pg.hidden=true},350);back&&back.focus({preventScroll:true})}};
 document.addEventListener('click',e=>{const a=e.target.closest('.pd-go');if(a)fromPage=true});
 pg.querySelector('.pp-back').addEventListener('click',e=>{e.preventDefault();if(fromPage)history.back();else{history.replaceState(null,'','#projects');sync()}});
 pg.querySelector('.pp-nav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));sync()});
 $i('pp-grid').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&window.__openGal)window.__openGal(pg.dataset.k,+b.dataset.i)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!document.querySelector('dialog[open]')){e.preventDefault();pg.querySelector('.pp-back').click()}});
 addEventListener('hashchange',sync);sync();
})();

/* official posts: paste the X / LinkedIn post URLs here */
(()=>{const POSTS={moi:'https://www.moi.gov.om/ar-om/news/%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9-%D8%AA%D8%AE%D8%AA%D8%AA%D9%85-%D8%A7%D9%84%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC-%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%D9%8A-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-20240704135035550',police:'',batinah:'https://x.com/BatinahN_gov/status/1977362918053212557',imkan:'https://ptlc.gov.om/ar/Pages/News-Detail.aspx?id=105',musandam:'https://x.com/Governermusn/status/2103038988684775763',moe:'https://x.com/EduGovOman/status/2112848928223998168',moh:'https://www.linkedin.com/feed/update/urn:li:ugcPost:7534162395443642368/'};
 document.querySelectorAll('.offs li[data-post]').forEach(li=>{const u=POSTS[li.dataset.post],a=li.querySelector('.post-go');if(!u||!a)return;a.href=u;a.hidden=false;a.textContent=/linkedin\.com/.test(u)?'عرض المنشور على LinkedIn':/(x|twitter)\.com/.test(u)?'عرض المنشور على X':'عرض الخبر'})})();

/* ===== motion set (6) ===== */
(()=>{const H=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer:fine) and (hover:hover)').matches;
 /* 4 header pill + 6 back to top (scroll driven) */
 const btt=document.querySelector('.btt'),pr=btt&&btt.querySelector('.pr');let tk=0;
 const onS=()=>{tk=0;const y=scrollY,h=H.scrollHeight-innerHeight;H.classList.toggle('hdr-sc',y>40);
  if(btt){btt.classList.toggle('show',y>innerHeight*.8);pr.style.strokeDashoffset=(100-(h>0?Math.min(1,y/h):0)*100).toFixed(2)}};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(onS)},{passive:true});addEventListener('resize',onS);onS();
 btt&&btt.addEventListener('click',()=>{scrollTo({top:0,behavior:RM?'instant':'smooth'});document.querySelector('.skip,a[href="#main"],header a')?.focus?.({preventScroll:true})});
 if(RM)return;
 /* 1 headings word by word (whole words: Arabic stays joined), restored to plain text after */
 const play=h=>{if(h.__w)return;const nodes=[...h.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(!nodes.length)return;
  const made=[];let i=0;
  nodes.forEach(n=>{const f=document.createDocumentFragment(),parts=n.textContent.split(/(\s+)/),spans=[];
   parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const sp=document.createElement('span');sp.className='wd';sp.style.setProperty('--i',i++);sp.textContent=p;f.appendChild(sp);spans.push(sp)});
   const first=f.firstChild,last=f.lastChild;made.push({n,first,last});n.replaceWith(f)});
  h.__w=1;h.classList.add('wprep');h.classList.remove('wplay');void h.offsetWidth;requestAnimationFrame(()=>{h.classList.add('wplay')});
  setTimeout(()=>{made.forEach(({n,first,last})=>{const r=document.createRange();r.setStartBefore(first);r.setEndAfter(last);r.deleteContents();r.insertNode(n)});h.classList.remove('wprep','wplay');h.__w=0},i*80+1100)};
 const hs=[...document.querySelectorAll('.sh')];
 const mo=new MutationObserver(ms=>ms.forEach(m=>{const h=m.target;if(h.classList.contains('in')&&!h.__was){h.__was=1;play(h)}else if(!h.classList.contains('in'))h.__was=0}));
 hs.forEach(h=>mo.observe(h,{attributes:true,attributeFilter:['class']}));
 /* 3 magnetic buttons (desktop pointer only) */
})();
