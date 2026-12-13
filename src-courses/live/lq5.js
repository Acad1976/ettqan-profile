const {chromium}=require('playwright');const {Client}=require('/tmp/mock/node_modules/pg');
const U='http://localhost:8124/';let fails=0;const ok=(n,c,i='')=>{console.log((c?'PASS ':'FAIL ')+n+(i?' | '+i:''));if(!c)fails++};
const db=new Client({host:'/tmp',port:5433,user:'postgres',database:'etq'});const q=async s=>(await db.query(s)).rows;
(async()=>{await db.connect();const b=await chromium.launch();const errs=[];
const adm=await (await b.newContext({viewport:{width:1440,height:950}})).newPage();adm.on('pageerror',e=>errs.push('A '+e.message));const av=f=>adm.evaluate(f);
await adm.goto(U+'admin/');await adm.waitForTimeout(1200);await adm.fill('#ag-e','boss@ettqan.test');await adm.fill('#ag-p','Admin12345');await adm.click('#ag-b');await adm.waitForTimeout(4000);
await av(()=>{location.hash='#gifts'});await adm.waitForTimeout(800);
const view=await av(()=>document.querySelector('main')?.innerText||document.body.innerText);
ok('no paid wording / toggle in gifts view',!view.includes('يدفع شخص')&&!view.includes('إهداءات مدفوعة'),view.slice(0,200));
ok('toggle removed',await av(()=>!document.querySelector('[data-a="gfTog"]')));
await adm.click('[data-a="gfAdd"]');await adm.waitForTimeout(600);
const m=await av(()=>{const d=document.querySelector('dialog[open],.modal,.mdl');return d?d.innerText:''});
ok('modal has no buyer or payment field',m&&!m.includes('المشتري')&&!m.includes('حالة الدفع')&&!m.includes('Buyer'),m.replace(/\n/g,' / ').slice(0,300));
await adm.screenshot({path:'/tmp/gift-modal.png'});
const form=await av(()=>{const d=document.querySelector('dialog[open],.modal,.mdl');return [...d.querySelectorAll('input,select,textarea')].map(x=>x.name||x.id).join(',')});console.log('fields',form);
const sel=n=>`dialog[open] [name="${n}"], .modal [name="${n}"]`;
await adm.fill(sel('tna'),'حسن بن علي');await adm.fill(sel('tem'),'bad-email');await adm.fill(sel('msg'),'هدية من فريق إتقان، بالتوفيق!');
await adm.evaluate(()=>{const d=document.querySelector('dialog[open],.modal');d.querySelector('button[type=submit],.btn.p,.btn:not(.o)')});
const sub=async()=>{await adm.evaluate(()=>{const d=document.querySelector('dialog[open],.modal');const f=d.querySelector('form');if(f)f.requestSubmit();});await adm.waitForTimeout(800)};
await sub();ok('bad email rejected',await av(()=>!!document.querySelector('dialog[open],.modal'))&&await av(()=>!(DB.gifts||[]).length));
await adm.fill(sel('tem'),'hasan.gift@example.com');await sub();await adm.waitForTimeout(1500);
const g=await av(()=>DB.gifts[0]);ok('gift created free from Ettqan',g&&g.amt===0&&g.from===''&&!g.orderNo,JSON.stringify(g).slice(0,200));
ok('no order created',await av(()=>!DB.orders.some(o=>o.method==='gift')));
const v2=await av(()=>document.body.innerText);ok('list shows Ettqan + Free',v2.includes('إتقان')&&v2.includes('مجاناً'));
// duplicate
await adm.click('[data-a="gfAdd"]');await adm.waitForTimeout(500);await adm.fill(sel('tna'),'حسن');await adm.fill(sel('tem'),'HASAN.gift@example.com');await sub();
ok('duplicate gift blocked',await av(()=>DB.gifts.length===1));await adm.keyboard.press('Escape');await adm.waitForTimeout(300);
// recipient
const p=await (await b.newContext()).newPage();p.on('pageerror',e=>errs.push('S '+e.message));
await p.goto(U+'#signup');await p.waitForTimeout(1800);await p.fill('#su-n','حسن بن علي');await p.fill('#su-e','hasan.gift@example.com');await p.fill('#su-ph','94444444');await p.fill('#su-p','pass12345');await p.check('#lg-up input[name=t]');await p.click('#lg-up button[type=submit]');await p.waitForTimeout(3500);
const c=await p.evaluate(()=>document.getElementById('gft')?.innerText||'');ok('recipient card: from Ettqan with message',c.includes('إتقان أهدتك دورة')&&c.includes('هدية من فريق إتقان'),c.replace(/\n/g,' / '));
await p.screenshot({path:'/tmp/gift-card2.png'});
await av(()=>ETQ_LIVE.pull());await adm.waitForTimeout(1200);ok('dashboard shows redeemed',await av(()=>DB.gifts[0].st==='red'));
// cancel free gift: no refund text
await av(()=>{location.hash='#gifts'});await adm.waitForTimeout(500);
ok('revenue untouched',await av(()=>!DB.orders.length));
ok('no page errors',!errs.length,errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();await db.end()})().catch(e=>{console.error(e);process.exit(1)});
