// full crawl of every admin view, tab and row action, run after lq6 (uses its data)
const {chromium}=require('playwright');const U='http://localhost:8124/';
(async()=>{const b=await chromium.launch();const probs=[];
const actx=await b.newContext({viewport:{width:1440,height:950}});
await actx.route('https://open.er-api.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({result:'success',time_last_update_unix:Math.floor(Date.now()/1000),rates:{OMR:1,USD:2.6008,SAR:9.75,AED:9.55,EUR:2.4,GBP:2.05,KWD:0.8,QAR:9.47,BHD:0.98}})}));
const p=await actx.newPage();let where='';
p.on('pageerror',e=>probs.push(where+' PAGEERR '+e.message));
p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_TUNNEL/.test(m.text()))probs.push(where+' CONSOLE '+m.text().slice(0,300))});
p.on('dialog',d=>d.dismiss());
await p.goto(U+'admin/');await p.waitForTimeout(1200);await p.fill('#ag-e','boss@ettqan.test');await p.fill('#ag-p','Admin12345');await p.click('#ag-b');await p.waitForTimeout(5000);
const views=await p.evaluate(()=>Object.keys(VW));console.log('views',views.length);
const bad=async()=>p.evaluate(()=>{const v=document.getElementById('view');return v&&/تعذّر عرض هذه الصفحة|could not be shown/.test(v.innerText)});
const closeAll=async()=>{await p.keyboard.press('Escape');await p.evaluate(()=>{document.querySelectorAll('.modal,.drawer,.ov,.sheet').forEach(x=>{const c=x.querySelector('[data-a="close"],.x,.cls');if(c)c.click()})});await p.waitForTimeout(150)};
for(const v of views){where=v;await p.evaluate(v=>{location.hash='#/'+v},v);await p.waitForTimeout(700);
 if(await bad())probs.push(v+' VIEW FAILED');
 const tabs=await p.$$eval('#view [data-tab]',l=>l.map(x=>x.dataset.tab));
 for(const t of tabs){where=v+' tab '+t;await p.evaluate(t=>{const x=document.querySelector(`#view [data-tab="${t}"]`);if(x)x.click()},t);await p.waitForTimeout(350);if(await bad())probs.push(where+' FAILED')}
 // open first row/detail actions (view/open/edit buttons) but nothing destructive
 const acts=await p.$$eval('#view [data-a]',l=>[...new Set(l.map(x=>x.dataset.a))]);
 const safe=acts.filter(a=>/^(open|view|show|det|tk|tic|rv|ed|edit|see|preview|stu|ord|plan|rep|wbRegs|wbEd|sv|lead|cart|cm|msg|reply|read)/i.test(a)&&!/del|rm|remove|cancel|refund|ban|reset|restore|import|pay|send|now|approve|reject|tog|ok|no$/i.test(a)).slice(0,6);
 for(const a of safe){where=v+' act '+a;await p.evaluate(a=>{const x=document.querySelector(`#view [data-a="${a}"]`);if(x)x.click()},a);await p.waitForTimeout(450);if(await bad())probs.push(where+' FAILED');await closeAll();await p.evaluate(v=>{if(!location.hash.includes(v))location.hash='#/'+v},v);await p.waitForTimeout(200)}
}
// notifications bell
where='bell';const bell=await p.$('[data-a="notif"],[data-a="bell"],#bell,.bell');if(bell){await bell.click();await p.waitForTimeout(500);const items=await p.$$eval('.np [data-go],.notif [data-go],[data-a^="nGo"],[data-go]',l=>l.length);console.log('bell items',items)}
console.log(probs.length?'FAILS '+probs.length:'ALL PASS');console.log('PROBLEMS',probs.length);probs.forEach(x=>console.log(' -',x));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
