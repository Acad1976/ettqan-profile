{const DA={e:'admin@ettqan.demo',h:'4a3539843d991c32c6597a2857a38d39121f34f0e49b5ff87686b6d7e35861f8'},DS={e:'student@ettqan.demo',h:'0905b8591a8468964d160b87e0b879dd3bd84d826b303da078c825539aeff9d1'};
  const sha=v=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''));
  if(em.toLowerCase()===DA.e){if(!(window.crypto&&crypto.subtle)){setErr(f.p,t('افتح الموقع من رابط https.','Open the site over https.'));return}sha(pw).then(h=>{if(h!==DA.h){setErr(f.p,t('كلمة المرور غير صحيحة.','Wrong password.'));f.p.focus();return}try{sessionStorage.setItem('etq-adm','1')}catch(x){}f.reset();location.href='admin/'});return}
  if(em.toLowerCase()===DS.e){const go=h=>{if(h!==DS.h){setErr(f.p,t('كلمة المرور غير صحيحة.','Wrong password.'));f.p.focus();return}
   const N=Date.now(),D=864e5,dd=n=>{const x=new Date(N+n*D);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
   const u={n:'خالد سالم الحارثي',e:DS.e,ph:'91234567'};
   ST={u,prev:u,own:{pmp:{at:N-20*D,last:N-D,li:14,done:[...Array(14).keys()],cert:null,qz:{8:80}},capm:{at:N-5*D,done:[0,1],cert:null},jira:{at:N-60*D,done:[...Array(18).keys()],cert:{no:'ETQ-C-2610',at:N-30*D}}},
    inv:[{no:'ETQ-10231',k:'jira',amt:100,at:N-60*D},{no:'ETQ-10247',k:'pmp',amt:200,at:N-20*D},{no:'ETQ-10252',k:'capm',amt:80,at:N-5*D}],
    plan:{pmp:{start:dd(-14),exam:dd(45),days:[0,2,4],mins:90}}};f.reset();signed()};
   if(window.crypto&&crypto.subtle)crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw)).then(b=>go([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')));else setErr(f.p,t('افتح الموقع من رابط https.','Open the site over https.'));return}}
