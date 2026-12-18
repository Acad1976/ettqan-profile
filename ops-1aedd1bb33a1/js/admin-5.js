window.ETQ_SB={"url":"https://kicfwwahusbctmjsqntf.supabase.co","key":"sb_publishable_R-JoByj4_gFG3ZEyMaZf1w_NU-E6REZ"};
/* minimal Supabase client (auth + REST), no external library */
window.SBC=(url,key,store)=>{let ses=null,OUT=null,refreshing=null;
 const DK=(()=>{try{let k=localStorage.getItem('etq-dev');if(!k||k.length<16){k=((window.crypto&&crypto.randomUUID)?crypto.randomUUID():(Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2))).replace(/-/g,'');localStorage.setItem('etq-dev',k)}return k}catch(e){return ''}})();
 try{ses=JSON.parse(localStorage.getItem(store))}catch(e){}
 const keep=s=>{ses=s?{access_token:s.access_token,refresh_token:s.refresh_token,expires_at:+s.expires_at||Math.floor(Date.now()/1000)+(+s.expires_in||3600)}:null;try{ses?localStorage.setItem(store,JSON.stringify(ses)):localStorage.removeItem(store)}catch(e){}};
 const jwtKey=/^eyJ/.test(key);
 const req=async(path,o={})=>{let r;const h={apikey:key,'Content-Type':'application/json',...(o.h||{})};if(DK&&path.startsWith('/rest/'))h['x-etq-dev']=DK;const tk=o.tok||(jwtKey?key:'');if(tk)h.Authorization='Bearer '+tk;
  /* 20s timeout per try; reads (GET) get one retry after a network error or a 502/503/504 */
  const get=(o.m||'GET')==='GET';
  for(let n=0;;n++){const ac=typeof AbortController!=='undefined'?new AbortController():null,tm=ac&&setTimeout(()=>ac.abort(),20000);
   try{r=await fetch(url+path,{method:o.m||'GET',headers:h,body:o.b===undefined?undefined:JSON.stringify(o.b),signal:ac?ac.signal:undefined})}catch(e){r=null}finally{tm&&clearTimeout(tm)}
   if(get&&n<1&&(!r||r.status===502||r.status===503||r.status===504)){await new Promise(z=>setTimeout(z,700+Math.random()*600));continue}break}
  if(!r)return {ok:false,status:0,err:'network'};
  let tx='';try{tx=await r.text()}catch(e){}let d=null;try{d=tx?JSON.parse(tx):null}catch(e){d=tx}
  return {ok:r.ok,status:r.status,data:d,err:r.ok?null:((d&&(d.error_code||d.code||d.error))||('http_'+r.status)),msg:(d&&(d.message||d.msg||d.error_description))||''}};
 const token=async()=>{if(!ses)return null;if(ses.expires_at*1000-Date.now()>60e3)return ses.access_token;
  if(!refreshing)refreshing=req('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:ses.refresh_token}}).then(r=>{refreshing=null;
   if(r.ok&&r.data&&r.data.access_token){keep(r.data);return ses.access_token}
   if(r.status>=400&&r.status<500){keep(null);OUT&&OUT();return null}
   return ses?ses.access_token:null});
  return refreshing};
 const rest=async(path,o={})=>{let tk=await token();let r=await req('/rest/v1/'+path,{...o,tok:tk});
  if(r.status===401&&ses&&tk){ses.expires_at=0;tk=await token();if(tk)r=await req('/rest/v1/'+path,{...o,tok:tk})}return r};
 const enc=encodeURIComponent;
 return {get ses(){return ses},get email(){try{return JSON.parse(atob(ses.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email||''}catch(e){return ''}},onOut:f=>{OUT=f},
  signUp:(email,password,data)=>req('/auth/v1/signup',{m:'POST',b:{email,password,data}}).then(r=>{if(r.ok&&r.data&&r.data.access_token)keep(r.data);return r}),
  signIn:(email,password)=>req('/auth/v1/token?grant_type=password',{m:'POST',b:{email,password}}).then(r=>{if(r.ok&&r.data&&r.data.access_token)keep(r.data);return r}),
  signOut:()=>{const t=ses&&ses.access_token;keep(null);if(t)req('/auth/v1/logout',{m:'POST',tok:t})},
  recover:(email,redirect)=>req('/auth/v1/recover?redirect_to='+enc(redirect),{m:'POST',b:{email}}),
  setPw:async pw=>{const tk=await token();if(!tk)return {ok:false,status:401,err:'no_session'};return req('/auth/v1/user',{m:'PUT',tok:tk,b:{password:pw}})},
  fromHash:h=>{const p=new URLSearchParams(String(h||'').replace(/^#/,''));if(!p.get('access_token'))return null;keep({access_token:p.get('access_token'),refresh_token:p.get('refresh_token'),expires_at:+p.get('expires_at')||0,expires_in:+p.get('expires_in')||3600});return p.get('type')||'login'},
  sel:(t,q)=>rest(t+'?'+q),
  ups:(t,rows)=>rest(t,{m:'POST',b:rows,h:{Prefer:'resolution=merge-duplicates,return=minimal'}}),
  ins:(t,rows)=>rest(t,{m:'POST',b:rows,h:{Prefer:'return=minimal'}}),
  patch:(t,q,b)=>rest(t+'?'+q,{m:'PATCH',b,h:{Prefer:'return=minimal'}}),
  del:(t,q)=>rest(t+'?'+q,{m:'DELETE',h:{Prefer:'return=minimal'}}),
  rpc:(fn,args)=>rest('rpc/'+fn,{m:'POST',b:args||{}}),
  auth:async(path,o={})=>{const tk=await token();if(!tk)return {ok:false,status:401,err:'no_session'};return req('/auth/v1/'+path,{...o,tok:tk})},
  setSes:s=>{if(s&&s.access_token)keep(s)},
  get aal(){try{return JSON.parse(atob(ses.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).aal||''}catch(e){return ''}},
  enc}};
