import re,json,sys
p=sys.argv[1];s=open(p,encoding='utf8').read()
css=open('/tmp/crs/crs.css').read()+open('/tmp/crs/crs2.css').read();sec=open('/tmp/crs/sec.html').read();pages=open('/tmp/crs/pages.html').read();import os
LIVE=os.environ.get('LIVE')
js=open('/tmp/crs/crs.js').read()
if LIVE:
    js=js.replace('/*BRIDGE*/',open('/tmp/crs/sbridge.js').read().replace('/*FEAT*/',open('/tmp/crs/sfeat.js').read())).replace('/*DEMO*/','').replace('/*DEMO0*/','').replace('/*DATA*/',open('/tmp/crs/data.js').read()).replace('/*DEMO0*/',"if(ST.u&&String(ST.u.e).toLowerCase()==='admin@ettqan.demo'){ST.u=null;if(ST.prev&&String(ST.prev.e).toLowerCase()==='admin@ettqan.demo')ST.prev=null;try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}" if __import__('os').environ.get('DEMO') else '').replace('/*BRIDGE*/',open('/tmp/crs/bridge.js').read() if __import__('os').environ.get('DEMO') else '').replace('/*DEMO*/',open('/tmp/crs/demo-login.js').read() if __import__('os').environ.get('DEMO') else '')
def rep(a,b,cnt=1):
    global s
    assert s.count(a)>=1,('missing',a[:80])
    s=s.replace(a,b,cnt)
# 1 hero title
rep('<h1 id="h-hero">الملف التعريفي</h1>','<h1 id="h-hero">نطوّر الكيان عبر تمكين الإنسان</h1>')
# 2 nav + side dots
rep('<a href="#programs">البرامج</a>','<a href="#programs">البرامج</a><a href="#courses">الدورات</a>')
rep('<li><a href="#programs" data-s="programs"><span>البرامج</span></a></li>','<li><a href="#programs" data-s="programs"><span>البرامج</span></a></li><li><a href="#courses" data-s="courses"><span>الدورات</span></a></li>')
# 3 account button
USER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/></svg>'
rep('  <a class="btn g" href="https://wa.me/96872720004">','  <a class="acct" href="#login" aria-label="تسجيل الدخول">'+USER+'<span>دخول</span></a>\n  <a class="btn g" href="https://wa.me/96872720004">')
# 4 courses section after programs
i=s.index('<section class="band tl-band" id="programs"');j=s.index('</section>',i)+len('</section>')
s=s[:j]+'\n\n'+sec+s[j:]
# 5 pages after all-gallery page (before lightbox)
k=s.index('<div class="gpage" id="all-gallery"')
s=s[:k]+pages+s[k:]
# 6 css before </style> (first style block end)
k=s.index('</style>');s=s[:k]+css+s[k:]
# 7 i18n
D={"نطوّر الكيان عبر تمكين الإنسان":"Developing organizations by empowering people","الدورات":"Courses","دخول":"Sign in","تسجيل الدخول":"Sign in",
"سجّل وابدأ رحلتك":"Enrol and start","الدورات التدريبية":"Training courses","دورات معتمدة بمواعيد قادمة، حضورياً في مسقط أو عن بُعد مباشر. اختر الدورة لتشاهد تفاصيلها وتسجّل فيها.":"Accredited courses with upcoming dates, in Muscat or live online. Pick a course to see its details and enrol.",
"تصفية الدورات":"Filter courses","الكل":"All","شهادات PMI":"PMI certifications","أدوات وتقنيات":"Tools and tech","التنمية":"Development sector","دورات قادمة قريباً":"Coming soon",
"العودة إلى الدورات":"Back to courses","ماذا ستتعلم":"What you will learn","محتوى الدورة":"Course content","المدرب":"Instructor","ما تشمله الدورة":"What is included","التسجيل في الدورة":"Enrol in the course",
"الدورة السابقة":"Previous course","الدورة التالية":"Next course","تنقل بين الدورات":"Course navigation","العودة إلى الموقع":"Back to the site",
"دوراتك ودروسك في مكان واحد، تكمل من حيث توقفت.":"Your courses and lessons in one place. Pick up where you left off.","شهاداتك محفوظة ويمكن التحقق منها.":"Your certificates are saved and verifiable.","فواتيرك ومدفوعاتك عبر أموال باي.":"Your invoices and payments through Amwal Pay.",
"انضم إلى أكثر من 10,000 متدرب طوّروا مسيرتهم مع إتقان.":"Join more than 10,000 learners who grew their careers with Ettqan.","شهادتك الدولية تبدأ بخطوة، ونحن معك حتى يوم الاختبار.":"Your international certificate starts with one step, and we are with you until exam day.","خبرة أكثر من 25 سنة في إدارة المشاريع، بين يديك.":"Over 25 years of project management experience, in your hands.","حساب الطالب":"Student account","إنشاء حساب":"Create account","أهلاً بعودتك":"Welcome back","سجّل دخولك لمتابعة دوراتك.":"Sign in to continue your courses.",
"البريد الإلكتروني أو رقم الهاتف":"Email or phone number","كلمة المرور":"Password","إظهار كلمة المرور":"Show password","تذكرني":"Remember me","نسيت كلمة المرور؟":"Forgot password?",
"ما عندك حساب؟":"No account yet?","أنشئ حساباً":"Create one","إنشاء حساب جديد":"Create a new account","حساب واحد لكل دوراتك وشهاداتك.":"One account for all your courses and certificates.",
"الاسم الكامل":"Full name","كما تريده أن يظهر في الشهادة":"As it should appear on your certificate","البريد الإلكتروني":"Email","رقم الهاتف":"Phone number","8 أحرف على الأقل":"At least 8 characters",
"أوافق على شروط الاستخدام وسياسة الخصوصية":"I agree to the terms of use and privacy policy","إنشاء الحساب":"Create account","عندك حساب؟":"Have an account?","سجّل دخولك":"Sign in","قريباً":"Soon"}
rep('const H=document.documentElement,D={','const H=document.documentElement,D={'+json.dumps(D,ensure_ascii=False)[1:-1]+',')
# 7b remove magnetic buttons
a=s.index(" if(FINE){const sel='.btn,.pd-go,.gp-back,.btt';");b=s.index("{passive:true});\n",a);b=s.index("\n",s.index("pointerleave",b))+1
s=s[:a]+s[b:]
# 8 js before closing body
pre=''
if LIVE:
    pre='<script>window.ETQ_SB='+open(LIVE).read().strip()+';\n'+open('/tmp/crs/sbc.js').read()+'</script>\n'
k=s.rindex('</body>');s=s[:k]+pre+'<script>\n'+js+'\n</script>\n'+s[k:]
open(p,'w',encoding='utf8').write(s);print('patched')
