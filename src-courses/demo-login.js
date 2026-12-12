{const DS={e:'student@ettqan.demo',h:'0905b8591a8468964d160b87e0b879dd3bd84d826b303da078c825539aeff9d1'};
  const sha=v=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''));
  if(em.toLowerCase()==='admin@ettqan.demo'){setErr(f.e,t('هذا حساب لوحة التحكم، ادخل من رابط اللوحة الخاص.','This is a dashboard account. Sign in from the dashboard link.'));f.e.focus();return}
  if(em.toLowerCase()===DS.e){const go=h=>{if(h!==DS.h){setErr(f.p,t('كلمة المرور غير صحيحة.','Wrong password.'));f.p.focus();return}
   const N=Date.now(),D=864e5,dd=n=>{const x=new Date(N+n*D);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
   const u={n:'خالد سالم الحارثي',e:DS.e,ph:'91234567'};
   if(BR){const er=BR.ensure(u,'sha:'+DS.h);if(er){setErr(f.e,er);return}if(!u.fresh){ST={u,prev:u,own:{},inv:[],plan:{pmp:{start:dd(-14),exam:dd(45),days:[0,2,4],mins:90}}};f.reset();signed();return}delete u.fresh}
   ST={u,prev:u,own:{pmp:{at:N-20*D,last:N-D,li:14,done:[...Array(14).keys()],cert:null,qz:{8:80}},capm:{at:N-5*D,done:[0,1],cert:null},jira:{at:N-60*D,done:[...Array(18).keys()],cert:{no:'ETQ-C-2610',at:N-30*D}}},
    inv:[{no:'ETQ-10231',k:'jira',amt:100,at:N-60*D},{no:'ETQ-10247',k:'pmp',amt:200,at:N-20*D},{no:'ETQ-10252',k:'capm',amt:80,at:N-5*D}],
    plan:{pmp:{start:dd(-14),exam:dd(45),days:[0,2,4],mins:90}}};f.reset();signed()};
   if(window.crypto&&crypto.subtle)crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw)).then(b=>go([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')));else setErr(f.p,t('افتح الموقع من رابط https.','Open the site over https.'));return}}
