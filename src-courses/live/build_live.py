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
tail='<script>window.ETQ_SB='+conf+';\n'+open('/tmp/crs/sbc.js').read()+'</script>\n'+site+'\n<script>\n'+open('/tmp/crs/async.js').read()+'\n</script>\n'
R=[('<body>','<body>'+g),('</title>','</title><meta name="robots" content="noindex,nofollow">'),
 ('const EVT={','const EVT={login:["user","var(--info)",s=>[`<b>${s}</b> سجّل دخوله`,`<b>${s}</b> signed in`]],'),
 ('const EVL={','const EVL={login:["سجّل دخوله","Signed in"],'),
 ('const HM=(()=>{const R=rng(5);return [0,1,2,3,4,5,6].map(d=>Array.from({length:12},(_,h)=>{const base=[.05,.03,.04,.12,.3,.38,.42,.55,.82,1,.86,.4][h],wk=d===5?.55:d===6?.78:1;return Math.round(base*wk*(.75+R()*.5)*72)}))})();','const HM=[0,1,2,3,4,5,6].map(()=>Array(12).fill(0));'),
 ('v=Array.from({length:12},(_,j)=>c.stats.stu/12*(.6+j*.07)*(.85+R()*.3))','v=window.ETQ_TREND?ETQ_TREND(c):Array.from({length:12},(_,j)=>c.stats.stu/12*(.6+j*.07)*(.85+R()*.3))'),
 ('n.textContent=Math.max(1,Math.round(19+Math.sin(Date.now()/9e4)*5+Math.random()*3)+live);','n.textContent=window.ETQ_LIVENOW?ETQ_LIVENOW():live;'),
 ('x.lastElementChild.style.height=(30+Math.round(Math.random()*65))+"%"','x.lastElementChild.style.height=(window.ETQ_LIVENOW?Math.min(95,4+ETQ_LIVENOW()*12):30+Math.round(Math.random()*65))+"%"'),
 ('<b id="lnow">23</b>','<b id="lnow">${window.ETQ_LIVENOW?ETQ_LIVENOW():23}</b>'),
 ('${30+Math.round(Math.abs(Math.sin(i*.7))*60)}%','${window.ETQ_LIVENOW?4:30+Math.round(Math.abs(Math.sin(i*.7))*60)}%')]
for a,b in R:
    assert s.count(a)>=1,a;s=s.replace(a,b,1)
for a,b in [('f[j]/f[j-1]','(f[j-1]?f[j]/f[j-1]:1)'),('f[4]/f[0]','(f[0]?f[4]/f[0]:0)'),('f[i]/f[i-1]','(f[i-1]?f[i]/f[i-1]:0)'),('f[i]/f[0]','(f[0]?f[i]/f[0]:0)'),('rv*(g[c]||0)/ts/5','rv*(g[c]||0)/(ts||1)/5'),('rv*ot/ts/5','rv*ot/(ts||1)/5')]:
    assert a in s,a;s=s.replace(a,b)
k=s.rindex('</body>');s=s[:k]+tail+s[k:]
open(out+'/admin/index.html','w',encoding='utf8').write(s)
print('built',out)
