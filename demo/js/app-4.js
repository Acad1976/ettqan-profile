
(()=>{const H=document.documentElement;
/* share */
const d=document.getElementById('shr'),b=document.getElementById('t-share'),U=d.querySelector('.u').textContent,cp=document.getElementById('shr-copy'),nt=document.getElementById('shr-native');
/* share card: half-visible gold mark on the left edge, like the closing */
{const o=document.querySelector('.sig-draw');if(o){const m=o.cloneNode(true);m.setAttribute('class','cl-sig shr-sig');m.innerHTML=m.innerHTML.replace(/id="sg"/,'id="sgs"').replace(/url\(#sg\)/g,'url(#sgs)');m.querySelector('.sig-fill')?.remove();d.prepend(m)}}
const canNative=!!navigator.share&&matchMedia('(pointer:coarse)').matches;
if(navigator.share)nt.hidden=false;
b.addEventListener('click',()=>{if(canNative){navigator.share({title:document.title,url:U}).catch(()=>{});return}d.showModal()});
d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
nt.onclick=()=>navigator.share({title:document.title,url:U}).catch(()=>{});
cp.onclick=async()=>{const t=cp.textContent;try{await navigator.clipboard.writeText(U)}catch(e){const r=document.createRange();r.selectNodeContents(d.querySelector('.u'));const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');s.removeAllRanges()}cp.textContent=H.lang==='en'?'Copied':'تم النسخ';setTimeout(()=>cp.textContent=t,1600)};
/* dots */
const L=[...document.querySelectorAll('.sdots a')],tg=L.map(a=>a.dataset.s==='top'?document.querySelector('.hero'):document.getElementById(a.dataset.s));
L.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();const t=tg[i];if(!t)return;(a.dataset.s==='top'?scrollTo({top:0,behavior:'smooth'}):t.scrollIntoView({behavior:'smooth',block:'start'}))}));
const upd=()=>{const y=innerHeight*.45;let k=0;tg.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<=y)k=i});L.forEach((a,i)=>a.classList.toggle('on',i===k))};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
/* wordmark fit */
const w=null;const fit=()=>{if(!w)return;const m=document.createElement('span');m.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-family:"Thmanyah Serif Display","Thmanyah Sans",serif;font-size:100px';m.textContent=w.dataset.t;document.body.append(m);const pw=m.offsetWidth;m.remove();if(pw)w.style.setProperty('--wm',(100*w.clientWidth*.94/pw).toFixed(1)+'px')};
document.fonts.ready.then(fit);addEventListener('resize',fit);
})();
