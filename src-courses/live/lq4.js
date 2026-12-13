const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const adm=await (await b.newContext({viewport:{width:1440,height:950}})).newPage();adm.on('pageerror',e=>errs.push('A '+e.message));
const av=f=>adm.evaluate(f);const asave=async(f,a)=>{await adm.evaluate(f,a);await adm.waitForTimeout(1800)};const apull=async()=>{await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(900)};
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(4000);
const signup=async(p,n,e,ph)=>{await p.goto(U+'#signup');await p.waitForTimeout(2000);await p.fill('#su-n',n);await p.fill('#su-e',e);await p.fill('#su-ph',ph);await p.fill('#su-p','pass12345');await p.check('#lg-up input[name=t]');await p.click('#lg-up button[type=submit]');await p.waitForTimeout(2500)};
// buyer
const bp=await (await b.newContext()).newPage();bp.on('pageerror',e=>errs.push('B '+e.message));await signup(bp,'علي الهنائي','ali.buyer@example.com','91111111');
await apull();const buyer=await av(()=>DB.students.find(s=>s.email==='ali.buyer@example.com')?.id);ok('buyer exists in dashboard',!!buyer);
// gifts: normal, scheduled (future), cancelled, expired, other person
const mk=(o)=>{const today=new Date(Date.now()+4*3600e3).toISOString().slice(0,10);const [cA,cB,cC]=DB.courses.filter(c=>c.status==='pub').map(c=>c.id);
 const G=(id,cid,email,extra)=>Object.assign({id,code:'GIFT-'+id.toUpperCase(),cid,from:o.buyer,to:{name:['ريم','ريم'],email},msg:['مبروك يا ريم، بالتوفيق في دراستك!','x'],at:Date.now(),send:today,st:'sent',amt:120},extra||{});
 DB.gifts.unshift(G('gt1',cA,'Reem.Gift@example.com'),G('gt2',cB,'reem.gift@example.com',{send:'2099-01-01'}),G('gt3',cC,'reem.gift@example.com',{st:'cancel'}),G('gt4',cC,'reem.gift@example.com',{send:'2020-01-01'}),G('gt5',cB,'someone.else@example.com'));
 save();return [cA,cB,cC]};
const [cA,cB,cC]=await adm.evaluate(mk,{buyer});await adm.waitForTimeout(1800);
// recipient signs up
const rc=await b.newContext({viewport:{width:1280,height:900}});const rp=await rc.newPage();rp.on('pageerror',e=>errs.push('R '+e.message));
await signup(rp,'ريم سالم','reem.gift@example.com','92222222');await rp.waitForTimeout(1200);
const card=await rp.evaluate(()=>{const w=document.getElementById('gft');return w?w.innerText:''});
ok('gift card shows after sign-up',!!card,card.slice(0,200).replace(/\n/g,' / '));
ok('card names the giver',card.includes('علي الهنائي'));ok('card shows the message',card.includes('مبروك يا ريم'));
const title=await rp.evaluate(cid=>{return ''},cA);
ok('focus is on Start button',await rp.evaluate(()=>document.activeElement&&document.activeElement.dataset.g==='go'));
await rp.screenshot({path:'/tmp/gift-desktop.png'});
const enr=await q("select id,data->>'by' by,data->>'gift' g from enrollments where sid=(select id from students where email='reem.gift@example.com')");
ok('only the valid gift unlocked (not scheduled, cancelled, expired)',enr.length===1&&enr[0].g==='gt1'&&enr[0].by==='gift',JSON.stringify(enr));
ok('other person gift untouched',(await q("select 1 from enrollments where data->>'gift'='gt5'")).length===0);
await rp.click('#gft [data-g="go"]');await rp.waitForTimeout(1500);
ok('Start goes to the course player',await rp.evaluate(()=>location.hash.startsWith('#learn/')&&!document.getElementById('gft')),await rp.evaluate(()=>location.hash));
ok('scroll unlocked after close',await rp.evaluate(()=>document.documentElement.style.overflow!=='hidden'));
await rp.waitForTimeout(800);ok('seen saved on server',(await q("select data->'giftSeen' s from students where email='reem.gift@example.com'"))[0].s?.includes('gt1'));
await rp.reload();await rp.waitForTimeout(3000);ok('card not shown again after reload',await rp.evaluate(()=>!document.getElementById('gft')));
// progress/profile flush does not wipe giftSeen
await rp.evaluate(()=>{location.hash='#account/profile'});await rp.waitForTimeout(800);await rp.fill('#ap-n','ريم سالم الجديدة');await rp.click('#ac-prof button[type=submit]');await rp.waitForTimeout(1800);
ok('profile save keeps giftSeen',(await q("select data->'giftSeen' s from students where email='reem.gift@example.com'"))[0].s?.includes('gt1'));
// dashboard sees it as redeemed + note
await apull();const st=await av(()=>DB.gifts.find(g=>g.id==='gt1'));ok('dashboard marks gift redeemed',st.st==='red'&&!!st.redSid,st.st);
ok('dashboard got a note',await av(()=>DB.notes.some(n=>n.t==='gift')));
ok('dashboard: scheduled/cancelled untouched',await av(()=>DB.gifts.find(g=>g.id==='gt2').st==='sent'&&DB.gifts.find(g=>g.id==='gt3').st==='cancel'));
// a free gift from Ettqan while signed in, English UI
await asave(c=>{const today=new Date(Date.now()+4*3600e3).toISOString().slice(0,10);DB.gifts.unshift({id:'gt6',code:'GIFT-GT6',cid:c,from:DB.students[0].id,to:{name:['Reem','Reem'],email:'reem.gift@example.com'},msg:['',''],at:Date.now(),send:today,st:'sent',amt:0});save()},cC);
await rp.evaluate(()=>{document.documentElement.lang='en'});await rp.evaluate(()=>ETQ_REFRESH());await rp.waitForTimeout(2000);
const c2=await rp.evaluate(()=>{const w=document.getElementById('gft');return w?w.innerText:''});
ok('second gift appears while signed in',!!c2,c2.replace(/\n/g,' / '));ok('free gift says Ettqan',/Ettqan/.test(c2)&&!c2.includes('علي'));ok('no empty message box',await rp.evaluate(()=>!document.querySelector('#gft .gft-msg')));
const hadC=await rp.evaluate(()=>!!document.getElementById('gft'));await rp.keyboard.press('Escape');await rp.waitForTimeout(500);ok('Escape closes',hadC&&await rp.evaluate(()=>!document.getElementById('gft')),await rp.evaluate(()=>String(!!document.getElementById('gft'))+' active='+document.activeElement.outerHTML.slice(0,80)));
ok('course C now owned',(await q(`select 1 from enrollments where data->>'gift'='gt6'`)).length===1);
// manual redeem by admin before signup: recipient still gets the card
await asave(c=>{const today=new Date(Date.now()+4*3600e3).toISOString().slice(0,10);DB.gifts.unshift({id:'gt7',code:'GIFT-GT7',cid:c,from:DB.students.find(s=>s.email==='ali.buyer@example.com').id,to:{name:['منى','منى'],email:'mona@example.com'},msg:['هدية لك',''],at:Date.now(),send:today,st:'sent',amt:120});save()},cA);
await asave(()=>{const g=DB.gifts.find(g=>g.id==='gt7');const s={id:'s_mona',name:['منى','منى'],email:g.to.email,phone:'',country:'OM',city:'',joined:Date.now(),active:true,live:true};DB.students.push(s);enrol(s.id,g.cid,{by:'gift'});g.st='red';g.redSid=s.id;g.redAt=Date.now();save()});
const mp=await (await b.newContext({viewport:{width:390,height:844},isMobile:true})).newPage();mp.on('pageerror',e=>errs.push('M '+e.message));
await mp.goto(U);await mp.evaluate(()=>{document.documentElement.dataset.theme='dark'});await signup(mp,'منى الرواحية','mona@example.com','93333333');await mp.waitForTimeout(1200);
const c3=await mp.evaluate(()=>{const w=document.getElementById('gft');return w?w.innerText:''});ok('manually redeemed gift still shows card',c3.includes('هدية لك'),c3.replace(/\n/g,' / '));
ok('no duplicate enrollment',(await q("select count(*) n from enrollments where sid='s_mona'"))[0].n==1);
await mp.screenshot({path:'/tmp/gift-mobile.png'});
const fits=await mp.evaluate(()=>{const r=document.querySelector('#gft .gft-card').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth});ok('fits on mobile',fits);
// logged-out visitor never sees it
const vp=await (await b.newContext()).newPage();await vp.goto(U);await vp.waitForTimeout(2500);ok('visitor sees no card',await vp.evaluate(()=>!document.getElementById('gft')));
// anon cannot call the RPCs
const an=await fetch('http://localhost:54321/rest/v1/rpc/gift_inbox',{method:'POST',headers:{apikey:'sb_publishable_test','content-type':'application/json'},body:'{}'});ok('anon blocked from gift_inbox',an.status===401||an.status===403||an.status===404,String(an.status));
ok('no page errors',!errs.length,errs.join(' | '));
console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();await db.end();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
