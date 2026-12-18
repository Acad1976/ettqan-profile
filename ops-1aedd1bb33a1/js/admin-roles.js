/* real admins and roles, checked by the server (owner / editor / viewer) */
(()=>{const S=()=>window.ETQ_SBA;
 const L=(a,e)=>{try{return typeof T==='function'?T(a,e):a}catch(x){return a}};
 const el=(tag,attrs,kids)=>{const n=document.createElement(tag);for(const k in attrs||{}){if(k==='text')n.textContent=attrs[k];else if(k==='style')n.style.cssText=attrs[k];else n.setAttribute(k,attrs[k])}(kids||[]).forEach(c=>c&&n.appendChild(typeof c==='string'?document.createTextNode(c):c));return n};
 const ROLES={owner:['مالك','Owner'],editor:['محرر','Editor'],viewer:['عرض فقط','View only']};
 const RHELP={owner:['كل الصلاحيات، ومنها الحذف وإدارة المشرفين.','Everything, including deleting and managing admins.'],
  editor:['يضيف ويعدّل، وما يقدر يحذف الطلاب والطلبات والشهادات والنسخ الاحتياطية.','Adds and edits. Cannot delete students, orders, certificates or backups.'],
  viewer:['يشوف البيانات بس، وما يقدر يعدّل.','Sees the data only, cannot change it.']};
 const rn=r=>L(...(ROLES[r]||['—','—']));
 const ERR={not_owner:['هذا الإجراء للمالك فقط.','Only the owner can do this.'],no_account:['ما فيه حساب بهذا البريد. خل الشخص يسجّل في الموقع أولاً بنفس البريد.','No account uses this email. Ask the person to sign up on the site first with this email.'],
  last_owner:['لازم يبقى مالك واحد على الأقل.','At least one owner must remain.'],bad_role:['الدور غير صحيح.','Invalid role.']};
 const em=r=>r.status===0?L('ما قدرنا نتصل بالخادم.','Could not reach the server.'):ERR[r.msg]?L(...ERR[r.msg]):L('تعذّر: ','Failed: ')+(r.msg||r.err||'');
 let ME=null,box=null;
 const close=()=>{if(box){box.remove();box=null}};
 const shell=(title,kids)=>{close();const card=el('div',{role:'dialog','aria-modal':'true',dir:'rtl',style:'width:min(620px,100%);max-height:92vh;overflow:auto;background:var(--card,#fff);color:var(--ink,#1d2333);border-radius:18px;padding:26px;display:grid;gap:14px;box-shadow:0 30px 80px -30px rgba(0,0,0,.6)'},[el('h2',{text:title,style:'margin:0;font-size:1.25rem'}),...kids]);
  box=el('div',{style:'position:fixed;inset:0;z-index:99990;background:rgba(20,26,40,.55);display:grid;place-items:center;padding:16px'},[card]);
  box.addEventListener('click',e=>{if(e.target===box)close()});document.body.appendChild(box);return card};
 const P=t=>el('p',{text:t,style:'margin:0;line-height:1.8;color:var(--mute,#5d6477)'});
 const btn=(t,cls)=>el('button',{type:'button',text:t,class:cls||'btn o'});
 const sel=v=>{const s=el('select',{style:'height:38px;border:1px solid var(--line,#e7e1d6);border-radius:8px;padding:0 8px;background:var(--card,#fff);color:inherit'});Object.keys(ROLES).forEach(k=>{const o=el('option',{value:k,text:rn(k)});if(k===v)o.selected=true;s.appendChild(o)});return s};
 const open=async()=>{shell(L('المشرفون والصلاحيات','Admins & permissions'),[P(L('لحظة...','One moment...'))]);
  const r=await S().rpc('admin_list');if(!box)return;
  if(!r.ok){const c=shell(L('المشرفون والصلاحيات','Admins & permissions'),[P(ME&&ME.role?L('دورك: ','Your role: ')+rn(ME.role)+'. '+em(r):em(r))]);const x=btn(L('إغلاق','Close'));x.onclick=close;c.appendChild(x);return}
  const er=el('div',{role:'alert',style:'color:#b42318;min-height:1.2em;font-size:.9rem'});
  const rows=(r.data||[]).map(a=>{const s=sel(a.role),rm=btn(L('إزالة','Remove'),'btn o');
   s.onchange=async()=>{er.textContent='';s.disabled=true;const x=await S().rpc('admin_set',{p_email:a.email,p_role:s.value});s.disabled=false;if(!x.ok){er.textContent=em(x);s.value=a.role;return}a.role=s.value;try{toast(L('تم تغيير الدور','Role changed'))}catch(e){}};
   rm.onclick=async()=>{if(!confirm(L('إزالة '+a.email+' من المشرفين؟',`Remove ${a.email} from admins?`)))return;er.textContent='';const x=await S().rpc('admin_remove',{p_email:a.email});if(!x.ok){er.textContent=em(x);return}if(a.me){location.reload();return}open()};
   return el('div',{style:'display:flex;gap:10px;align-items:center;flex-wrap:wrap;border:1px solid var(--line,#e7e1d6);border-radius:12px;padding:10px 12px'},[
    el('div',{style:'flex:1;min-width:180px'},[el('b',{text:a.email,dir:'ltr',style:'display:block'}),el('small',{text:(a.me?L('أنت · ','You · '):'')+(a.mfa?L('التحقق الثنائي مفعّل','Two-step sign-in on'):L('ما ربط تطبيق المصادقة للحين','No authenticator app yet')),style:'color:var(--mute,#5d6477)'})]),s,rm])});
  const ne=el('input',{type:'email',placeholder:'name@example.com',dir:'ltr',style:'flex:1;min-width:200px;height:40px;border:1px solid var(--line,#e7e1d6);border-radius:8px;padding:0 10px;background:var(--card,#fff);color:inherit'}),ns=sel('editor'),add=btn(L('إضافة مشرف','Add admin'),'btn');
  add.onclick=async()=>{const v=ne.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){er.textContent=L('اكتب بريداً صحيحاً.','Enter a valid email.');return}er.textContent='';add.disabled=true;const x=await S().rpc('admin_set',{p_email:v,p_role:ns.value});add.disabled=false;if(!x.ok){er.textContent=em(x);return}try{toast(L('أُضيف المشرف. بيطلب منه ربط تطبيق المصادقة عند أول دخول.','Admin added. They link an authenticator app at first sign-in.'))}catch(e){}open()};
  const x=btn(L('إغلاق','Close'));x.onclick=close;
  shell(L('المشرفون والصلاحيات','Admins & permissions'),[
   P(L('الصلاحيات يفرضها الخادم، مو بس الواجهة. كل مشرف لازم يدخل بكلمة المرور ورمز تطبيق المصادقة.','The server enforces these permissions, not just the screen. Every admin signs in with a password and an authenticator code.')),
   el('ul',{style:'margin:0;padding-inline-start:18px;line-height:1.9;color:var(--mute,#5d6477)'},Object.keys(ROLES).map(k=>el('li',{},[el('b',{text:rn(k)+': '}),L(...RHELP[k])]))),
   ...rows,
   el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;align-items:center'},[ne,ns,add]),
   P(L('الشخص لازم يكون مسجّل في الموقع بنفس البريد قبل ما تضيفه.','The person must already have an account on the site with this email.')),
   er,x])};
 /* the old mock-up page listed sample admins; open the real list instead */
 addEventListener('click',e=>{const b=e.target.closest('[data-go="admins"],[data-go^="admins/"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();try{document.getElementById('md')?.classList.remove('show')}catch(x){}open()},true);
 /* "reset sample data" would overwrite live data: off in the live dashboard */
 addEventListener('click',e=>{const b=e.target.closest('[data-a="dbReset"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();try{toast(L('إعادة البيانات التجريبية متوقفة في النسخة الحية.','Reset sample data is off in the live dashboard.'))}catch(x){alert(L('إعادة البيانات التجريبية متوقفة في النسخة الحية.','Reset sample data is off in the live dashboard.'))}},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&box)close()});
 /* role banner for view-only admins */
 const banner=async()=>{if(!S()||!S().ses)return;const r=await S().rpc('admin_status');if(!r.ok||!r.data)return;ME=r.data;
  if(ME.role==='viewer'&&!document.getElementById('etq-ro')){document.body.appendChild(el('div',{id:'etq-ro',role:'status',dir:'rtl',style:'position:fixed;bottom:14px;inset-inline-start:14px;z-index:9000;background:#202940;color:#fff;padding:8px 14px;border-radius:10px;font-size:.85rem;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)',text:L('صلاحيتك عرض فقط. أي تعديل ما يتحفظ.','You have view-only access. Changes are not saved.')}))}};
 const wait=setInterval(()=>{if(!document.getElementById('adm-gate')){clearInterval(wait);banner()}},1500);
 /* the mock-up student preview is not part of the live dashboard: send its links back to the dashboard */
 const noS=()=>{if(/^#\/s(\/|$)/.test(location.hash))location.replace('#/home')};noS();addEventListener('hashchange',noS);
 /* sign the admin out after 30 minutes with no activity (shared across tabs) */
 const IDLE=30*60*1000,AK='etq-adm-act',mark=()=>{try{localStorage.setItem(AK,String(Date.now()))}catch(e){}};
 let lastMark=0;['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{const n=Date.now();if(n-lastMark>15000){lastMark=n;mark()}},{passive:true,capture:true}));mark();
 setInterval(()=>{if(document.getElementById('adm-gate'))return;let a=0;try{a=+localStorage.getItem(AK)||0}catch(e){}if(a&&Date.now()-a>IDLE){const b=document.createElement('button');b.type='button';b.hidden=true;b.dataset.a='signOut';document.body.appendChild(b);b.click()}},60000);
 window.ETQ_ROLES={open};
})();
