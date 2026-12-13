// admin design: every view at 360px dark-ar and 390px light-en + 1024 dark-en; overflow, page h-scroll, bad text, low contrast
const {chromium}=require('playwright');const U='http://localhost:8124/';
(async()=>{const b=await chromium.launch();const probs=[];let where='';
for(const [th,l,w] of [['dark','ar',360],['light','en',390],['dark','en',1024]]){
const ctx=await b.newContext({viewport:{width:w,height:800}});await ctx.addInitScript(([th,l])=>{if(!sessionStorage.x){localStorage.setItem('etq-th',th);localStorage.setItem('etq-l',l);sessionStorage.x=1}},[th,l]);
await ctx.route('https://open.er-api.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({result:'success',time_last_update_unix:Math.floor(Date.now()/1000),rates:{OMR:1,USD:2.6008,SAR:9.75,AED:9.55,EUR:2.4,GBP:2.05,KWD:0.8,QAR:9.47,BHD:0.98}})}));
const p=await ctx.newPage();p.on('pageerror',e=>probs.push(where+' PAGEERR '+e.message));p.on('dialog',d=>d.dismiss());
await p.goto(U+'admin/');await p.waitForTimeout(1200);await p.fill('#ag-e','boss@ettqan.test');await p.fill('#ag-p','Admin12345');await p.click('#ag-b');await p.waitForTimeout(5000);
const views=await p.evaluate(()=>Object.keys(VW));
const tag=th+'-'+l+'-'+w;
const chk=async()=>{const r=await p.evaluate(()=>{const root=document.getElementById('view');if(!root)return {};
 const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const [r,g,b,a]=m.map(Number);if(a===0)return null;const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)};
 const bgOf=e=>{for(let x=e;x;x=x.parentElement){const cs=getComputedStyle(x);if(cs.backgroundImage!=='none')return null;const m=cs.backgroundColor.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>0.5))return cs.backgroundColor}return getComputedStyle(document.body).backgroundColor};
 const low=[];[...root.querySelectorAll('*')].forEach(e=>{if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1))return;const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.3)return;const bg=bgOf(e);if(!bg)return;const a=lum(cs.color),c=lum(bg);if(a==null||c==null)return;const cr=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);if(cr<2.2)low.push(e.tagName+'.'+String(e.className).slice(0,25)+' "'+e.textContent.trim().slice(0,20)+'" '+cr.toFixed(1))});
 const clipped=e=>{for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){if(getComputedStyle(x).overflowX!=='visible')return 1}};
 const over=[...root.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left<-2)&&getComputedStyle(e).position!=='fixed'&&!clipped(e)}).slice(0,2).map(e=>e.tagName+'.'+String(e.className).slice(0,30));
 const txt=root.innerText;const bad=/undefined|NaN|\[object Object\]|Invalid Date/.exec(txt);
 return {over,low:low.slice(0,3),sw:document.documentElement.scrollWidth>innerWidth+2?document.documentElement.scrollWidth:0,bad:bad?txt.slice(Math.max(0,bad.index-30),bad.index+30):''}});
 (r.over||[]).forEach(x=>probs.push(where+' OVERFLOW '+x));(r.low||[]).forEach(x=>probs.push(where+' LOWCONTRAST '+x));if(r.sw)probs.push(where+' HSCROLL '+r.sw);if(r.bad)probs.push(where+' TEXT '+r.bad)};
for(const v of views){where=tag+' '+v;await p.evaluate(v=>{location.hash='#/'+v},v);await p.waitForTimeout(600);await chk();
 const tabs=await p.$$eval('#view [data-tab]',l=>l.map(x=>x.dataset.tab));
 for(const t of tabs.slice(0,8)){where=tag+' '+v+' tab '+t;await p.evaluate(t=>{const x=document.querySelector(`#view [data-tab="${t}"]`);if(x)x.click()},t);await p.waitForTimeout(300);await chk()}}
await ctx.close()}
console.log('PROBLEMS',probs.length);[...new Set(probs)].forEach(x=>console.log(' -',x));await b.close()})();
