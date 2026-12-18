(()=>{const $=id=>document.getElementById(id),S=window.ETQ_SB;
 const set=(id,t,c)=>{const e=$(id);e.textContent=t;e.className=c};
 const ago=ms=>{const h=Math.round((Date.now()-ms)/36e5);return h<1?'قبل أقل من ساعة':h<48?'قبل '+h+' ساعة':'قبل '+Math.round(h/24)+' يوم'};
 const run=async()=>{const t0=performance.now();let r=null;
  try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),10000);
   r=await fetch(S.url+'/rest/v1/rpc/health',{method:'POST',headers:{apikey:S.key,'Content-Type':'application/json'},body:'{}',signal:ac.signal});clearTimeout(tm)}catch(e){r=null}
  const ms=Math.round(performance.now()-t0);let d=null;try{d=r&&r.ok?await r.json():null}catch(e){}
  if(d&&d.ok){set('s-db','تعمل','ok');set('s-ms',ms+' ms',ms<1500?'ok':'bad');
   if(d.backup){const old=Date.now()-d.backup>36*36e5;set('s-bk',ago(d.backup),old?'bad':'ok')}else set('s-bk','لا توجد','bad')}
  else{set('s-db',r?'خطأ '+r.status:'لا تستجيب','bad');set('s-ms','-','wait');set('s-bk','-','wait')}
  $('s-at').textContent='آخر فحص: '+new Date().toLocaleTimeString('ar-OM')};
 run();setInterval(run,30000)})();
