// crawl every site page as visitor and as student, both languages, desktop + mobile
const {chromium}=require('playwright');const U='http://localhost:8124/';
(async()=>{const b=await chromium.launch();const probs=[];let where='',N=0;
const mk=async(vw)=>{const c=await b.newContext({viewport:vw});await c.route('https://zoom.us/**',r=>r.fulfill({status:200,body:'ok'}));const p=await c.newPage();
 p.on('pageerror',e=>probs.push(where+' PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_TUNNEL|net::/.test(m.text()))probs.push(where+' CONSOLE '+m.text().slice(0,200))});return p};
const check=async(p,h,tag)=>{where=tag+' '+h;await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{const g=document.querySelector('.gpage.on');const txt=(g?g.innerText:document.body.innerText).trim();const bad=/undefined|NaN|\[object Object\]|null ·/.test(txt);
  const over=[...document.querySelectorAll('.gpage.on *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'}).slice(0,2).map(e=>e.tagName+'.'+e.className);return {open:g?g.id:'home',len:txt.length,bad:bad?txt.match(/.{0,30}(undefined|NaN|\[object Object\]|null ·).{0,30}/)[0]:'',over}});
 N++;if(N%25===1)console.log('sample',where,JSON.stringify(r));if(r.bad)probs.push(where+' TEXT '+r.bad);if(r.len<30)probs.push(where+' EMPTY '+r.open);if(r.over.length)probs.push(where+' OVERFLOW '+r.over.join(','));return r};
const courses=['pmp','capm','p6','rmp','pba','ai','jira'];
const routes=['#','#courses','#webinars','#webinar/wb1','#webinar/wb2','#bundle/bd9','#page/about-trial','#verify','#login','#signup',...courses.map(c=>'#course/'+c)];
for(const [vw,tag] of [[{width:1440,height:900},'desk'],[{width:390,height:844},'mob']]){
 const v=await mk(vw);await v.goto(U);await v.waitForTimeout(3500);
 for(const lang of ['ar','en']){if(lang==='en')await v.evaluate(()=>document.querySelector('[data-lang],.lang,#lang')?.click());for(const h of routes)await check(v,h,'visitor-'+tag+'-'+lang)}
 await v.context().close();
 const s=await mk(vw);await s.goto(U+'#login');await s.waitForTimeout(2500);await s.fill('#li-e','salim@example.com');await s.fill('#li-p','pass12345');await s.click('#lg-in button[type=submit]');await s.waitForTimeout(4000);
 const own=await s.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('etq-courses')||'{}').own||{}));
 const sr=[...routes.filter(h=>!/login|signup/.test(h)),'#account','#account/courses','#account/inbox','#account/help','#account/webs','#account/plan','#account/inv','#account/profile','#account/certs',...courses.map(c=>'#learn/'+c+'/0'),...courses.map(c=>'#learn/'+c+'/3'),...courses.map(c=>'#checkout/'+c),...courses.map(c=>'#cert/'+c)];
 for(const h of sr)await check(s,h,'student-'+tag);
 await s.context().close()}
console.log('checks',N,'PROBLEMS',probs.length);[...new Set(probs)].forEach(x=>console.log(' -',x));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
