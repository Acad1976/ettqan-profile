
(()=>{const v=document.querySelector('.sig-vid video');if(!v)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.preload='auto';v.addEventListener('loadedmetadata',()=>{v.currentTime=6},{once:true});return}
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){v.play().catch(()=>{})}else{v.pause()}}),{threshold:.45}).observe(v.parentNode);
})();
