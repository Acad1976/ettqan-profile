/* admin two-step sign-in (Supabase MFA, TOTP authenticator app) */
(()=>{const S=()=>window.ETQ_SBA;
 const L=(a,e)=>{try{return typeof T==='function'?T(a,e):a}catch(x){return a}};
 const el=(tag,attrs,kids)=>{const n=document.createElement(tag);for(const k in attrs||{}){if(k==='text')n.textContent=attrs[k];else if(k==='style')n.style.cssText=attrs[k];else n.setAttribute(k,attrs[k])}(kids||[]).forEach(c=>c&&n.appendChild(c));return n};
 const NET='ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.';
 const errMsg=r=>r.status===0?NET:(r.err==='mfa_verification_failed'||/invalid.*code|verification/i.test(r.msg||''))?'الرمز غير صحيح أو انتهت صلاحيته. اكتب الرمز الظاهر الحين.':r.status===429||/rate/i.test(String(r.err))?'محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.':/disabled|not enabled|mfa_.*_disabled/i.test((r.err||'')+' '+(r.msg||''))?'المصادقة الثنائية غير مفعّلة في إعدادات Supabase.':('تعذّر: '+(r.msg||r.err||''));
 const factors=async()=>{const r=await S().auth('user');if(!r.ok)return {r};const f=((r.data&&r.data.factors)||[]).filter(x=>x.factor_type==='totp');return {r,ok:f.filter(x=>x.status==='verified'),un:f.filter(x=>x.status!=='verified')}};
 const verify=async(fid,code)=>{const c=await S().auth('factors/'+fid+'/challenge',{m:'POST',b:{}});if(!c.ok)return c;
  const v=await S().auth('factors/'+fid+'/verify',{m:'POST',b:{challenge_id:c.data&&c.data.id,code}});if(v.ok&&v.data&&v.data.access_token)S().setSes(v.data);return v};
 const codeInput=()=>el('input',{type:'text',inputmode:'numeric',autocomplete:'one-time-code',maxlength:'6',pattern:'[0-9]{6}',placeholder:'123456',dir:'ltr',style:'letter-spacing:6px;text-align:center;font-size:1.3rem'});

 /* step at sign-in: every admin needs the authenticator code. An admin with no linked app links one here first (it cannot be skipped). */
 const svgUrl=q=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(q);
 const qrOf=t=>{t=t||{};
  try{if(t.uri&&typeof qrcode==='function'){const q=qrcode(0,'M');q.addData(String(t.uri));q.make();return svgUrl(q.createSvgTag({cellSize:6,margin:2,scalable:true}))}}catch(e){}
  let q=String(t.qr_code||'');const k=q.indexOf('<svg');if(k>=0&&!/^data:image\/svg\+xml;base64,/i.test(q))return svgUrl(decodeURIComponent(q.slice(k).replace(/%(?![0-9a-f]{2})/gi,'%25')));return /^data:image\//i.test(q)?q:''};
 const IC=d=>{const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 24 24');n.setAttribute('aria-hidden','true');n.innerHTML=d;return n};
 const gate=async()=>{const g=document.getElementById('adm-gate');if(!g||!S()||!S().auth)return 'ok';
  if(S().aal==='aal2')return 'ok';
  const F=await factors();if(!F.r.ok)return F.r.status===0?'net':'err';
  const host=document.getElementById('ag-main')||g,keepH=[...host.children].map(n=>[n,n.hidden]);keepH.forEach(([n])=>{n.hidden=true});
  const eye=t=>el('span',{class:'ag-eye'},[IC('<path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>'),document.createTextNode(t)]);
  const steps=n=>el('div',{class:'ag-steps','aria-hidden':'true'},[el('i',{class:'on'}),el('i',{class:n>1?'on':''}),el('i',{class:n>2?'on':''})]);
  let fid,head;
  if(F.ok.length){fid=F.ok[0].id;head=[steps(3),eye('التحقق الثنائي'),el('div',{},[el('h1',{text:'رمز التحقق'}),el('p',{text:'افتح تطبيق المصادقة في جوالك واكتب الرمز المكوّن من 6 أرقام.'})])]}
  else{for(const u of F.un)await S().auth('factors/'+u.id,{m:'DELETE'});
   const r=await S().auth('factors',{m:'POST',b:{factor_type:'totp',friendly_name:'Ettqan '+new Date().toISOString().slice(0,16),issuer:'Ettqan'}});
   if(!r.ok||!r.data||!r.data.totp){keepH.forEach(([n,h])=>{n.hidden=h});return r.status===0?'net':'err'}
   fid=r.data.id;const src=qrOf(r.data.totp),sec=String(r.data.totp.secret||''),cp=el('button',{type:'button',text:'نسخ'});
   cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(sec);cp.textContent='نُسخ ✓'}catch(e){cp.textContent='انسخه يدوياً'}setTimeout(()=>{cp.textContent='نسخ'},2000)});
   head=[steps(2),eye('إعداد لمرة واحدة'),
    el('div',{},[el('h1',{text:'اربط تطبيق المصادقة'}),el('p',{text:'التحقق الثنائي إلزامي لكل مشرف. تحتاج تسويه مرة وحدة بس.'})]),
    el('div',{class:'ag-qr'},[src?el('img',{src,alt:'رمز QR لربط تطبيق المصادقة'}):null,
     el('ol',{},[el('li',{text:'ثبّت Google Authenticator أو Microsoft Authenticator.'}),el('li',{text:'اضغط + ثم «مسح رمز QR».'}),el('li',{text:'اكتب الرمز اللي يظهر في التطبيق.'})])]),
    el('label',{},[document.createTextNode('ما تقدر تمسح الرمز؟ اكتب هذا المفتاح في التطبيق'),el('span',{class:'ag-key'},[el('code',{text:sec}),cp])])]}
  const inp=codeInput();inp.className='ag-code';inp.removeAttribute('style');
  const er=el('div',{class:'er',role:'alert'}),b=el('button',{type:'submit',class:'ag-go',text:F.ok.length?'تحقق':'تفعيل والدخول'}),
   cancel=el('a',{href:'#',text:'خروج'}),
   f=el('form',{id:'ag-m',class:'ag-card',novalidate:''},[...head,el('label',{},[document.createTextNode('رمز التحقق'),inp]),er,b,el('small',{},[cancel])]);
  host.appendChild(f);setTimeout(()=>inp.focus(),30);
  return new Promise(res=>{const done=v=>{f.remove();keepH.forEach(([n,h])=>{n.hidden=h});res(v)};
   cancel.addEventListener('click',e=>{e.preventDefault();done('out')});
   inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\D/g,'').slice(0,6);if(inp.value.length===6)f.requestSubmit?f.requestSubmit():b.click()});
   f.addEventListener('submit',async e=>{e.preventDefault();const code=inp.value.replace(/\D/g,'');if(code.length!==6){er.textContent='اكتب الرمز كاملاً (6 أرقام).';return}
    if(b.disabled)return;b.disabled=true;const t0=b.textContent;b.textContent='لحظة...';er.textContent='';const v=await verify(fid,code);b.disabled=false;b.textContent=t0;
    if(v.ok&&S().aal==='aal2')return done('ok');er.textContent=errMsg(v);inp.select()})})};

 /* setup from the account menu */
 let box=null;
 const close=()=>{if(box){box.remove();box=null}};
 const shell=(title,kids)=>{close();const card=el('div',{role:'dialog','aria-modal':'true',dir:'rtl',style:'width:min(440px,100%);max-height:92vh;overflow:auto;background:var(--card,#fff);color:var(--ink,#1d2333);border-radius:18px;padding:26px;display:grid;gap:12px;box-shadow:0 30px 80px -30px rgba(0,0,0,.6)'},[el('h2',{text:title,style:'margin:0;font-size:1.25rem'}),...kids]);
  box=el('div',{style:'position:fixed;inset:0;z-index:99990;background:rgba(20,26,40,.55);display:grid;place-items:center;padding:16px'},[card]);
  box.addEventListener('click',e=>{if(e.target===box)close()});document.body.appendChild(box);return card};
 const P=t=>el('p',{text:t,style:'margin:0;line-height:1.8;color:var(--mute,#5d6477)'});
 const btn=(t,primary)=>el('button',{type:'button',text:t,class:primary?'btn':'btn o'});
 const ER=()=>el('div',{role:'alert',style:'color:#b42318;min-height:1.2em;font-size:.9rem'});
 const qrSrc=q=>{q=String(q||'');if(/^<svg/i.test(q))return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(q);const i=q.indexOf(',');if(/^data:image\/svg\+xml/i.test(q)&&i>0&&/[<#]/.test(q.slice(i+1)))return q.slice(0,i)+','+encodeURIComponent(q.slice(i+1));return /^data:image\//i.test(q)?q:''};
 const open=async()=>{shell(L('المصادقة الثنائية','Two-step sign-in'),[P(L('لحظة...','One moment...'))]);
  const F=await factors();if(!box)return;
  if(!F.r.ok){const c=shell(L('المصادقة الثنائية','Two-step sign-in'),[P(errMsg(F.r))]);const x=btn(L('إغلاق','Close'));x.onclick=close;c.appendChild(x);return}
  if(F.ok.length){const er=ER(),off=btn(L('تغيير التطبيق','Change the app')),x=btn(L('إغلاق','Close'),1);
   shell(L('المصادقة الثنائية مفعّلة','Two-step sign-in is on'),[P(L('حسابك مربوط بتطبيق مصادقة، واللوحة تطلب الرمز عند كل دخول جديد. التحقق الثنائي إلزامي لكل المشرفين.','Your account is linked to an authenticator app, and the dashboard asks for its code at each new sign-in. Two-step sign-in is required for every admin.')),er,el('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},[x,off])]);
   x.onclick=close;
   off.onclick=async()=>{if(!confirm(L('بعد إلغاء الربط بنسجّل خروجك، وعند الدخول القادم تربط تطبيقاً جديداً. متأكد؟','After unlinking you are signed out, and you link a new app at the next sign-in. Are you sure?')))return;
    off.disabled=true;const r=await S().auth('factors/'+F.ok[0].id,{m:'DELETE'});off.disabled=false;
    if(r.ok){close();try{S().signOut()}catch(e){}location.reload()}else er.textContent=S().aal!=='aal2'?L('سجّل خروج وادخل من جديد بالرمز، ثم ألغِ الربط.','Sign out and sign in again with the code, then unlink.'):errMsg(r)};return}
  for(const u of F.un)await S().auth('factors/'+u.id,{m:'DELETE'});
  const r=await S().auth('factors',{m:'POST',b:{factor_type:'totp',friendly_name:'Ettqan '+new Date().toISOString().slice(0,16),issuer:'Ettqan'}});if(!box)return;
  if(!r.ok||!r.data||!r.data.totp){const c=shell(L('المصادقة الثنائية','Two-step sign-in'),[P(errMsg(r))]);const x=btn(L('إغلاق','Close'));x.onclick=close;c.appendChild(x);return}
  const fid=r.data.id,src=qrOf(r.data.totp),sec=String(r.data.totp.secret||''),inp=codeInput(),er=ER(),ok=btn(L('تفعيل','Turn on'),1),x=btn(L('إلغاء','Cancel'));
  inp.style.cssText+=';height:46px;border:1px solid var(--line,#e7e1d6);border-radius:10px;width:100%;box-sizing:border-box';
  shell(L('ربط تطبيق المصادقة','Link an authenticator app'),[
   P(L('1. افتح Google Authenticator أو Microsoft Authenticator في جوالك وامسح هذا الرمز.','1. Open Google Authenticator or Microsoft Authenticator on your phone and scan this code.')),
   src?el('img',{src,alt:L('رمز QR للربط','QR code to link'),style:'width:200px;height:200px;justify-self:center;background:#fff;border-radius:8px;padding:6px'}):null,
   P(L('أو اكتب هذا المفتاح في التطبيق:','Or type this key in the app:')),
   el('code',{text:sec,dir:'ltr',style:'display:block;word-break:break-all;background:var(--soft2,#f4efe6);padding:10px;border-radius:8px;font-size:.95rem;user-select:all'}),
   P(L('2. اكتب الرمز المكوّن من 6 أرقام اللي يظهر في التطبيق:','2. Type the 6-digit code the app shows:')),inp,er,
   el('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},[ok,x])]);
  setTimeout(()=>inp.focus(),30);
  x.onclick=async()=>{close();S().auth('factors/'+fid,{m:'DELETE'})};
  const go=async()=>{const code=inp.value.replace(/\D/g,'');if(code.length!==6){er.textContent=L('اكتب الرمز كاملاً (6 أرقام).','Type the full 6-digit code.');return}
   ok.disabled=true;er.textContent='';const v=await verify(fid,code);ok.disabled=false;
   if(!v.ok){er.textContent=errMsg(v);inp.select();return}
   const c=shell(L('تم تفعيل المصادقة الثنائية','Two-step sign-in is on'),[P(L('من الدخول القادم بتطلب اللوحة الرمز من التطبيق بعد كلمة المرور. لا تحذف الحساب من التطبيق.','From your next sign-in, the dashboard asks for the app code after the password. Keep the account in the app.'))]);
   const y=btn(L('تمام','Done'),1);y.onclick=close;c.appendChild(y)};
  ok.onclick=go;inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})};
 addEventListener('click',e=>{const b=e.target.closest('[data-a="mfaMe"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();try{document.getElementById('md')?.classList.remove('show')}catch(x){}open()},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&box)close()});
 window.ETQ_MFA={gate,open};
})();
