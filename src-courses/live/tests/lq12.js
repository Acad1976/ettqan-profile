// dashboard fuzz: open every "add/new/settings" form, fill it with bad values, submit, then check for damage
const {chromium}=require('playwright');const U='http://localhost:8124/';
(async()=>{const b=await chromium.launch();const probs=[];let where='';const dialogs=[];
const ctx=await b.newContext({viewport:{width:1440,height:950}});await ctx.route('https://open.er-api.com/**',r=>r.fulfill({status:500,body:''}));const p=await ctx.newPage();
p.on('pageerror',e=>probs.push(where+' PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))probs.push(where+' CONSOLE '+m.text().slice(0,160))});p.on('dialog',d=>{dialogs.push(where+' '+d.message());d.dismiss()});
await p.goto(U+'admin/');await p.waitForTimeout(1200);await p.fill('#ag-e','boss@ettqan.test');await p.fill('#ag-p','Admin12345');await p.click('#ag-b');await p.waitForTimeout(5000);
const views=await p.evaluate(()=>Object.keys(VW));let forms=0;
const fill=async mode=>p.evaluate(mode=>{const f=document.getElementById('mf');if(!f)return 0;let n=0;
 f.querySelectorAll('input,textarea,select').forEach(el=>{if(el.type==='hidden'||el.type==='file'||el.readOnly||el.disabled)return;n++;
  if(mode==='empty'){if(el.type==='checkbox'||el.type==='radio')return;if(el.tagName==='SELECT')return;el.value='';return}
  if(el.type==='checkbox'){el.checked=!el.checked;return}if(el.type==='radio'||el.tagName==='SELECT')return;
  const v=el.type==='number'?(mode==='big'?'99999999':'-5'):el.type==='email'?'not-an-email':el.type==='date'?'1900-01-01':el.type==='time'?'25:99':el.type==='url'?'javascript:alert(1)':el.type==='color'?'#000000':el.tagName==='TEXTAREA'?'<script>alert(1)</script>'+'ن'.repeat(3000):(/link|url|http/i.test(el.name)?'javascript:alert(1)':'<img src=x onerror=alert(1)>'+'ط'.repeat(200));
  try{el.value=v}catch(e){}el.dispatchEvent(new Event('input',{bubbles:true}))});return n},mode);
const submit=async()=>{await p.evaluate(()=>{const f=document.getElementById('mf');const b=f&&f.querySelector('.ft .btn:not(.o):not([data-close])');if(b)b.click()});await p.waitForTimeout(500)};
const closeM=async()=>{await p.evaluate(()=>{document.getElementById('modal')?.classList.remove('show');document.getElementById('dw')?.classList.remove('show')});await p.waitForTimeout(150)};
for(const v of views){where=v;await p.evaluate(v=>location.hash='#/'+v,v);await p.waitForTimeout(600);
 const acts=await p.$$eval('#view [data-a]',l=>[...new Set(l.map(x=>x.dataset.a))].filter(a=>/^(add|new|[a-z]+(Add|New|Set|Form|Edit|Ed)\b|[a-z]+(Add|New|Set)$|[a-z]+Set:|[a-z]+Ed:)/.test(a)&&!/Del|del|Rm|rm|Reset|reset|Restore|Import|Now|Tog|Pay|Send|Copy|Dl/.test(a)).slice(0,8));
 for(const a of acts){for(const mode of ['bad','empty','big']){where=v+' '+a+' '+mode;await p.evaluate(a=>{const x=document.querySelector(`#view [data-a="${a}"]`);if(x)x.click()},a);await p.waitForTimeout(400);
   const n=await fill(mode);if(!n){await closeM();continue}forms++;await submit();await closeM();
   const bad=await p.evaluate(()=>{const t=document.getElementById('view').innerText;return /تعذّر عرض/.test(t)?'VIEW BROKEN':(t.match(/.{0,25}(NaN|undefined|\[object Object\]|Infinity).{0,25}/)||[''])[0]});if(bad)probs.push(where+' TEXT '+bad);
   await p.evaluate(v=>{if(!location.hash.endsWith(v))location.hash='#/'+v},v);await p.waitForTimeout(200)}}}
await p.waitForTimeout(3000);
// data sanity after the fuzz
const bad=await p.evaluate(()=>{const o=[];const neg=(x,k)=>typeof x==='number'&&(x<0||!isFinite(x));
 DB.courses.forEach(c=>{if(neg(c.price))o.push('course price '+c.price);(c.chapters||[]).forEach(ch=>(ch.items||[]).forEach(i=>{if(neg(+i.dur))o.push('lesson dur '+i.dur)}))});
 (DB.coupons||[]).forEach(c=>{if(c.type==='pct'&&(+c.val>100||+c.val<=0))o.push('coupon pct '+c.val);if(neg(+c.val))o.push('coupon val '+c.val)});
 (DB.webinars||[]).forEach(w=>{if(neg(w.price)||neg(w.seats)||!(w.dur>0))o.push('webinar '+JSON.stringify([w.price,w.seats,w.dur]));if(w.link&&!/^https:/.test(w.link))o.push('webinar link '+w.link)});
 (DB.bundles||[]).forEach(x=>{if(neg(+x.price))o.push('bundle price '+x.price)});
 const s=DB.settings;if(s.dev&&!(s.dev.max>=1&&s.dev.max<=10))o.push('dev max '+s.dev.max);
 JSON.stringify(DB).replace(/"(link|url|href|wa|site)":"javascript:[^"]*"/g,m=>{o.push('js link '+m.slice(0,60));return m});return o});
bad.forEach(x=>probs.push('DATA '+x));
console.log('forms fuzzed',forms);console.log(probs.length||dialogs.length?'FAILS '+(probs.length+dialogs.length):'ALL PASS');[...new Set(probs)].slice(0,80).forEach(x=>console.log(' -',x.slice(0,260)));dialogs.forEach(x=>console.log(' - DIALOG',x));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
