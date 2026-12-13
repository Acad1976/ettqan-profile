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
 ('const EVL={','const EVL={login:["سجّل دخوله","Signed in"],')]
for a,b in R:
    assert s.count(a)>=1,a;s=s.replace(a,b,1)
k=s.rindex('</body>');s=s[:k]+tail+s[k:]
open(out+'/admin/index.html','w',encoding='utf8').write(s)
print('built',out)
