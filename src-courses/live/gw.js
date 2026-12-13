// mock of Supabase gateway: GoTrue subset + proxy to PostgREST (test only)
const http=require('http'),crypto=require('crypto'),{Pool}=require('pg');
const SECRET='test-secret-test-secret-test-secret-1234',KEY='sb_publishable_test',PORT=+process.env.PORT||54321;
const db=new Pool({host:'/tmp',port:5433,user:'postgres',database:'etq'});
const b64=o=>Buffer.from(typeof o==='string'?o:JSON.stringify(o)).toString('base64url');
const sign=p=>{const h=b64({alg:'HS256',typ:'JWT'}),b=b64(p);return h+'.'+b+'.'+crypto.createHmac('sha256',SECRET).update(h+'.'+b).digest('base64url')};
const verify=t=>{try{const [h,b,s]=t.split('.');if(crypto.createHmac('sha256',SECRET).update(h+'.'+b).digest('base64url')!==s)return null;const p=JSON.parse(Buffer.from(b,'base64url'));return p.exp*1000>Date.now()?p:null}catch(e){return null}};
const ANON=sign({role:'anon',exp:Math.floor(Date.now()/1000)+864000});
const RT={};let LAST_RECOVERY=null;const TTL=+process.env.TTL||3600;
const ses=u=>{const exp=Math.floor(Date.now()/1000)+TTL,rt=crypto.randomBytes(12).toString('hex');RT[rt]=u.id;return {access_token:sign({sub:u.id,role:'authenticated',email:u.email,exp,aud:'authenticated'}),token_type:'bearer',expires_in:TTL,expires_at:exp,refresh_token:rt,user:usr(u)}};
const usr=u=>({id:u.id,email:u.email,user_metadata:u.raw_user_meta_data||{},aud:'authenticated',role:'authenticated'});
const hp=p=>crypto.createHash('sha256').update(String(p)).digest('hex');
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey,authorization,content-type,prefer,x-client-info,range,accept-profile,content-profile','Access-Control-Allow-Methods':'GET,POST,PATCH,PUT,DELETE,OPTIONS','Access-Control-Expose-Headers':'content-range'};
const send=(res,code,obj)=>{res.writeHead(code,{...cors,'Content-Type':'application/json'});res.end(obj===undefined?'':JSON.stringify(obj))};
const body=req=>new Promise(r=>{let d='';req.on('data',c=>d+=c);req.on('end',()=>r(d))});
const STATS={req:0};
http.createServer(async(req,res)=>{STATS.req++;
 if(req.method==='OPTIONS'){res.writeHead(204,cors);return res.end()}
 const u=new URL(req.url,'http://x');
 if(u.pathname==='/mock/recovery')return send(res,200,{link:LAST_RECOVERY});
 if(u.pathname==='/mock/stats')return send(res,200,STATS);
 if(req.headers.apikey!==KEY)return send(res,401,{message:'Invalid API key'});
 if(process.env.DOWN&&require('fs').existsSync('/tmp/mock/DOWN')){req.socket.destroy();return}
 const raw=await body(req),auth=(req.headers.authorization||'').replace(/^Bearer /,''),jw=auth&&verify(auth);
 try{
 if(u.pathname.startsWith('/auth/v1/')){const p=u.pathname.slice(9),j=raw?JSON.parse(raw):{};
  if(p==='signup'){if(!j.email||!/@/.test(j.email))return send(res,400,{code:400,error_code:'validation_failed',msg:'Unable to validate email address: invalid format'});
   if(!j.password||j.password.length<6)return send(res,422,{code:422,error_code:'weak_password',msg:'Password should be at least 6 characters.'});
   const ex=await db.query('select 1 from auth.users where lower(email)=lower($1)',[j.email]);if(ex.rowCount)return send(res,422,{code:422,error_code:'user_already_exists',msg:'User already registered'});
   const r=await db.query('insert into auth.users(email,encrypted_password,raw_user_meta_data) values($1,$2,$3) returning *',[j.email.toLowerCase(),hp(j.password),j.data||{}]);return send(res,200,ses(r.rows[0]))}
  if(p==='token'){const g=u.searchParams.get('grant_type');
   if(g==='password'){const r=await db.query('select * from auth.users where lower(email)=lower($1)',[j.email||'']);const x=r.rows[0];if(!x||x.encrypted_password!==hp(j.password))return send(res,400,{code:400,error_code:'invalid_credentials',msg:'Invalid login credentials'});return send(res,200,ses(x))}
   if(g==='refresh_token'){const id=RT[j.refresh_token];if(!id)return send(res,400,{code:400,error_code:'refresh_token_not_found',msg:'Invalid Refresh Token: Refresh Token Not Found'});delete RT[j.refresh_token];STATS.refresh=(STATS.refresh||0)+1;const r=await db.query('select * from auth.users where id=$1',[id]);return send(res,200,ses(r.rows[0]))}}
  if(p==='recover'){const r=await db.query('select * from auth.users where lower(email)=lower($1)',[j.email||'']);if(r.rows[0]){const s=ses(r.rows[0]);LAST_RECOVERY=(u.searchParams.get('redirect_to')||j.redirect_to||'http://localhost:8123/')+'#access_token='+s.access_token+'&expires_at='+s.expires_at+'&expires_in=3600&refresh_token='+s.refresh_token+'&token_type=bearer&type=recovery'}return send(res,200,{})}
  if(p==='user'){if(!jw||!jw.sub)return send(res,401,{code:401,error_code:'no_authorization',msg:'This endpoint requires a valid Bearer token'});
   if(req.method==='PUT'){const j2=JSON.parse(raw||'{}');if(j2.password){if(j2.password.length<6)return send(res,422,{code:422,error_code:'weak_password',msg:'Password should be at least 6 characters.'});await db.query('update auth.users set encrypted_password=$1 where id=$2',[hp(j2.password),jw.sub])}}
   const r=await db.query('select * from auth.users where id=$1',[jw.sub]);return send(res,200,usr(r.rows[0]))}
  if(p==='logout')return send(res,204);
  return send(res,404,{msg:'not found'})}
 if(u.pathname.startsWith('/rest/v1/')){
  if(auth&&auth!==KEY&&!jw)return send(res,401,{code:'PGRST301',message:'JWT expired'});
  const hd={...req.headers,authorization:'Bearer '+(jw?auth:ANON)};delete hd.host;delete hd['content-length'];
  const pr=http.request({host:'127.0.0.1',port:3300,path:u.pathname.slice(8)+u.search,method:req.method,headers:{...hd,'content-length':Buffer.byteLength(raw)}},pres=>{const h={...pres.headers};Object.keys(h).forEach(k=>{if(k.startsWith('access-control-'))delete h[k]});res.writeHead(pres.statusCode,{...h,...cors});pres.pipe(res)});
  pr.on('error',e=>send(res,502,{message:String(e)}));pr.end(raw);return}
 send(res,404,{})}catch(e){console.error(e);send(res,500,{message:String(e)})}
}).listen(PORT,()=>console.log('gw',PORT));
