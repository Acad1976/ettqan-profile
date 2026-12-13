const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:950}});p.on('dialog',d=>d.dismiss());
await p.goto('http://localhost:8124/admin/');await p.waitForTimeout(1200);await p.fill('#ag-e','boss@ettqan.test');await p.fill('#ag-p','Admin12345');await p.click('#ag-b');await p.waitForTimeout(5000);
const X='<img src=x onerror=alert(1)>';
await p.evaluate(X=>{DB.surveys.push({id:'svx',on:true,at:Date.now(),name:[X,X],trig:'complete',cids:'all',qs:[{id:'q1',k:'rate',t:[X,X]},{id:'q2',k:'choice',t:[X,X],o:[[X,X],['b','b']]}]});(DB.instructors||[]).forEach(i=>i.name=[X,X]);save()},X);
const views=await p.evaluate(()=>Object.keys(VW));const extra=['surveys/svx','surveys/svx/qs','surveys/svx/res','surveys/svx/send'];
for(const v of [...views,...extra]){await p.evaluate(v=>location.hash='#/'+v,v);await p.waitForTimeout(350);
 const h=await p.evaluate(()=>[...document.querySelectorAll('img[src="x"]')].map(i=>(i.parentElement.outerHTML||'').slice(0,200)));if(h.length)console.log(v,'=>',h[0])}
await b.close()})()
