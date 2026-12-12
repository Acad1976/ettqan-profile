import subprocess,os,shutil
os.makedirs('/tmp/demo/admin',exist_ok=True)
main=subprocess.check_output(['git','-C','/tmp/prof','show','origin/main:index.html']).decode()
open('/tmp/demo/index.html','w').write(main)
subprocess.check_call(['python3','/tmp/crs/patch.py','/tmp/demo/index.html'],env={**os.environ,'DEMO':'1'})
s=open('/tmp/demo/index.html').read().replace('</title>','</title><meta name="robots" content="noindex,nofollow">',1);open('/tmp/demo/index.html','w').write(s)
if not os.path.exists('/tmp/demo/img'):shutil.copytree('/tmp/prof/img','/tmp/demo/img')
s=open('/mnt/project-files/ettqan/platform/ettqan-platform-v12.html',encoding='utf8').read()
g=open('/tmp/crs/gate.html',encoding='utf8').read()
R=[('<body>','<body>'+g),('</title>','</title><meta name="robots" content="noindex,nofollow">'),
 ('const EVT={','const EVT={login:["user","var(--info)",s=>[`<b>${s}</b> سجّل دخوله`,`<b>${s}</b> signed in`]],'),
 ('const EVL={','const EVL={login:["سجّل دخوله","Signed in"],')]
for a,b in R:
    assert s.count(a)>=1,a;s=s.replace(a,b,1)
open('/tmp/demo/admin/index.html','w',encoding='utf8').write(s)
print('built')
