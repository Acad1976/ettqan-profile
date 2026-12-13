# build the live (Supabase) trial into OUT: python3 build_live.py <config.json> <outdir>
import subprocess,os,shutil,sys,json
cfg,out=sys.argv[1],sys.argv[2]
os.makedirs(out+'/admin',exist_ok=True)
main=subprocess.check_output(['git','-C','/tmp/prof','show','origin/main:index.html']).decode()
open(out+'/index.html','w').write(main)
subprocess.check_call(['python3','/tmp/crs/patch.py',out+'/index.html'],env={**os.environ,'LIVE':cfg})
s=open(out+'/index.html').read().replace('</title>','</title><meta name="robots" content="noindex,nofollow">',1);open(out+'/index.html','w').write(s)
if not os.path.exists(out+'/img'):shutil.copytree('/tmp/prof/img',out+'/img')
s=open('/mnt/project-files/ettqan/platform/ettqan-platform-v12.html',encoding='utf8').read()
g=open('/tmp/crs/gate-sb.html',encoding='utf8').read()
conf=open(cfg).read().strip()
site='<script>(()=>{const t=(a,e)=>a;\n'+open('/tmp/crs/data.js').read()+'\nwindow.ETQ_SITE_C=C})()</script>'
tail='<script>window.ETQ_SB='+conf+';\n'+open('/tmp/crs/sbc.js').read()+'</script>\n'+site+'\n<script>\n'+open('/tmp/crs/async.js').read()+'\n</script>\n<script>\n'+open('/tmp/crs/aext.js').read()+'\n</script>\n'
R=[('<body>','<body>'+g),('</title>','</title><meta name="robots" content="noindex,nofollow">'),
 ('const EVT={','const EVT={login:["user","var(--info)",s=>[`<b>${s}</b> سجّل دخوله`,`<b>${s}</b> signed in`]],'),
 ('const EVL={','const EVL={login:["سجّل دخوله","Signed in"],'),
 ('const HM=(()=>{const R=rng(5);return [0,1,2,3,4,5,6].map(d=>Array.from({length:12},(_,h)=>{const base=[.05,.03,.04,.12,.3,.38,.42,.55,.82,1,.86,.4][h],wk=d===5?.55:d===6?.78:1;return Math.round(base*wk*(.75+R()*.5)*72)}))})();','const HM=[0,1,2,3,4,5,6].map(()=>Array(12).fill(0));'),
 ('v=Array.from({length:12},(_,j)=>c.stats.stu/12*(.6+j*.07)*(.85+R()*.3))','v=window.ETQ_TREND?ETQ_TREND(c):Array.from({length:12},(_,j)=>c.stats.stu/12*(.6+j*.07)*(.85+R()*.3))'),
 ('n.textContent=Math.max(1,Math.round(19+Math.sin(Date.now()/9e4)*5+Math.random()*3)+live);','n.textContent=window.ETQ_LIVENOW?ETQ_LIVENOW():live;'),
 ('x.lastElementChild.style.height=(30+Math.round(Math.random()*65))+"%"','x.lastElementChild.style.height=(window.ETQ_LIVENOW?Math.min(95,4+ETQ_LIVENOW()*12):30+Math.round(Math.random()*65))+"%"'),
 ('T("الدفعات والجلسات المباشرة","Cohorts and live sessions")','T("الجلسات المباشرة","Live sessions")'),
 ('${t("طالباً يشاهدون دروساً في هذه اللحظة","students are watching lessons now")}','${t("طالب فاتح الموقع الآن (يتحدّث كل 10 ثوانٍ)","students have the site open now (updates every 10 seconds)")}'),
 ('<th class="num">${T("سعر الصرف مقابل 1 ر.ع.","Rate per 1 OMR")}</th>','<th class="num">${T("سعر الصرف مقابل 1 ر.ع. (تلقائي)","Rate per 1 OMR (automatic)")}</th>'),
 ('`<input class="inp" name="rt_${s.cmap[k]}_${k}" type="number" step="0.01" value="${s.rates[s.cmap[k]]}" style="width:100px;height:32px;text-align:end" dir="ltr">`','`<b class="jk" dir="ltr">${(+s.rates[s.cmap[k]]||0).toFixed(3)}</b>`'),
 ('<p class="note">${T("تُقرَّب الأسعار تلقائياً لأرقام مرتبة','<p class="note">${T(`أسعار الصرف تتحدث تلقائياً من السوق كل ساعة${s.fxSrc?` (آخر تحديث للسوق: ${dfmt(s.fxSrc)} ${tfmt(s.fxSrc)})`:""}. `,`Rates update automatically from the market every hour${s.fxSrc?` (last market update: ${dfmt(s.fxSrc)} ${tfmt(s.fxSrc)})`:""}. `)} <button type="button" class="lnk" data-a="fxNow">${T("حدّث الآن","Update now")}</button></p><p class="note">${T("تُقرَّب الأسعار تلقائياً لأرقام مرتبة'),
 ('["finance",["التقارير المالية ومستحقات المدربين","Finance reports and instructor payouts"]]','["finance",["التقارير المالية","Finance reports"]]'),
 ('الخصومات والمستردات وضريبة القيمة المضافة ${f.vat}% ورسوم البوابة ومستحقات المدربين','الخصومات وضريبة القيمة المضافة ${f.vat}% ورسوم البوابة'),
 ('[T("مستحقات المدربين","Instructor payouts"),money(cur.ins)]','[T("رسوم بوابة الدفع","Gateway fees"),money(cur.fee)]'),
 ('<div class="ticks" id="lnb" style="margin-top:10px">','<div class="lnl" id="lnl">${window.ETQ_LNL?ETQ_LNL():""}</div><div class="ticks" id="lnb" style="display:none">'),
 ('<b id="lnow">23</b>','<b id="lnow">${window.ETQ_LIVENOW?ETQ_LIVENOW():23}</b>'),
 ('${30+Math.round(Math.abs(Math.sin(i*.7))*60)}%','${window.ETQ_LIVENOW?4:30+Math.round(Math.abs(Math.sin(i*.7))*60)}%'),
 ('T("يدفع شخص قيمة الدورة ويهديها لغيره: يصل للمُهدى إليه كود يفتح به الدورة","Someone pays for a course and gives it to another person, who gets a code that unlocks it")','T("تهدي إتقان دورة مجاناً لأي شخص: تنفتح له أول ما يسجّل أو يدخل بإيميله، وتطلع له بطاقة فيها رسالتك","Ettqan gives a course for free: it opens when the person signs up or signs in with their email, with a card showing your message")'),
 ('[T("إهداءات مدفوعة","Gifts paid"),paid.length],[T("قيمتها","Their value"),money(sum(paid.map(g=>g.amt)))]','[T("الإهداءات","Gifts"),paid.length],[T("قيمة الدورات المهداة","Value of gifted courses"),money(sum(paid.map(g=>g.amt||course(g.cid)?.price||0)))]'),
 ('${T("خيار الإهداء في صفحة الدورة","Gift option on course pages")}','${T("صلاحية الإهداء","Gift validity")}'),
 ('${T(`الكود صالح ${gset.days} يوماً من تاريخ الإرسال، ويُكتب في خانة الكوبون عند الشراء`,`Codes are valid ${gset.days} days from sending and go in the coupon box at checkout`)}','${T(`يقدر الشخص يستلم الإهداء خلال ${gset.days} يوماً من تاريخه`,`The person can claim the gift within ${gset.days} days of its date`)}'),
 ('<button class="tg ${gset.on?"on":""}" data-a="gfTog"></button>',''),
 ('<div class="faint" style="font-size:12px">${money(g.amt)}</div>`},{h:["من","From"],v:g=>`<span>${esc(sname(g.from))}</span><div class="faint" style="font-size:12px">#${g.orderNo||"—"}</div>`}','<div class="faint" style="font-size:12px">${g.amt?money(g.amt):T("مجاناً","Free")}</div>`},{h:["من","From"],v:g=>`<span>${g.from?esc(sname(g.from)):T("إتقان","Ettqan")}</span>${g.orderNo?`<div class="faint" style="font-size:12px">#${g.orderNo}</div>`:""}`}')]
for a,b in R:
    assert s.count(a)>=1,a;s=s.replace(a,b,1)
for a,b in [('f[j]/f[j-1]','(f[j-1]?f[j]/f[j-1]:1)'),('f[4]/f[0]','(f[0]?f[4]/f[0]:0)'),('f[i]/f[i-1]','(f[i-1]?f[i]/f[i-1]:0)'),('f[i]/f[0]','(f[0]?f[i]/f[0]:0)'),('rv*(g[c]||0)/ts/5','rv*(g[c]||0)/(ts||1)/5'),('rv*ot/ts/5','rv*ot/(ts||1)/5'),('Object.assign(v,MFILES);','Object.assign(v,MFILES);if(typeof v.code==="string")v.code=v.code.replace(/[<>"\'`&\\\\]/g,"").trim().slice(0,32);'),('<div class="faint" style="font-size:12px">#${x.orderNo}</div>','${x.orderNo?`<div class="faint" style="font-size:12px">#${x.orderNo}</div>`:""}'),('Math.sqrt(v/f[0])*mh','Math.sqrt(f[0]?v/f[0]:0)*mh'),('inp.name==="tpl"?1600:900','inp.name==="tpl"?1600:inp.name==="wimg"?1400:900')]:
    assert a in s,a;s=s.replace(a,b)
s=s.replace('sname(g.from)','(g.from?sname(g.from):T("إتقان","Ettqan"))')
k=s.rindex('</body>');s=s[:k]+tail+s[k:]
open(out+'/admin/index.html','w',encoding='utf8').write(s)
print('built',out)
