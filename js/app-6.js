
/* Ettqan courses + student area (prototype: data saved in this browser only; payment simulated) */
(()=>{const H=document.documentElement,$i=id=>document.getElementById(id),EN=()=>H.lang==='en',t=(a,e)=>EN()?e:a,L=()=>EN()?1:0;
  const arN=(n,one,two,few,many)=>(n=+n)===1?one:n===2?two:n+' '+(n>2&&n<11?few:many);
 const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={flag:SV('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'),home:SV('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),live:SV('<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4M4.9 4.9a10 10 0 000 14.2M19.1 4.9a10 10 0 010 14.2"/>'),shield:SV('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),x:SV('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),cal:SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),users:SV('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c1.9.6 3.1 2.6 3.5 5.5"/>'),chk:SV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),award:SV('<circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/>'),book:SV('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>'),lock:SV('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'),cart:SV('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 001.5 1.3h8.8a1.5 1.5 0 001.5-1.2L21 8H6"/>'),wa:SV('<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1120.5 12z"/>'),arr:SV('<path d="M15 6l-6 6 6 6"/>'),bell:SV('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'),lang:SV('<path d="M4 5h8M8 3v2M5.5 5c.8 3.4 3 6 6.5 7.5M10.5 5C9.7 8.6 7.6 11.4 4 13"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),play:SV('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>'),tag:SV('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>'),share:SV('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>'),star:SV('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),vid:SV('<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3z"/>'),quiz:SV('<path d="M9 3h6l1 3H8z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4"/>'),inv:SV('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),user:SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>'),out:SV('<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),grid:SV('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),down:SV('<path d="M6 9l6 6 6-6"/>'),print:SV('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>')};
 /* real course data from ettqan.com (Dec 2026) */
 const INS={i1:{n:["م. علي حسن عيديد","Eng. Ali Hasan Aidid"],t:["مدرب معتمد من PMI وممارس في إدارة المشاريع","PMI Authorized Trainer and experienced practitioner"],b:["ماجستير في إدارة المشاريع، وأكثر من 15 عاماً في إدارة المشاريع الهندسية والتدريب.","MSc in project management, with over 15 years in engineering project management and training."]}};
 const C=[
  {k:"pmp",code:"PMP®",cat:"pmi",sub:["إدارة المشاريع الاحترافية (PMP)","Project Management Professional (PMP)"],t:["دورة التحضير لاختبار PMP®","PMP® Exam Preparation Course"],price:200,old:250,lec:58,h:35,stu:0,img:"pmp",wide:"pmp-wide",ins:"i1",
   s:["برنامج مباشر عبر الإنترنت من 12 جلسة يجهّزك لاختبار PMP® وفق المخطط الجديد ECO 2026.","A 12-session live online program that prepares you for the PMP® exam under the new ECO 2026 outline."],
   d:["تُعدّ هذه الدورة المباشرة المهنيين لاختبار شهادة PMP® الدولية وفق مخطط محتوى الاختبار الجديد ECO 2026، عبر 12 جلسة يقدّمها المدرب مع شرح وأمثلة عملية وتدريب على أسئلة بنمط الاختبار وتوجيه في حل السيناريوهات.","This live online course prepares project professionals for the international PMP® exam under the new ECO 2026 outline, through 12 instructor-led sessions with explanations, practical examples, exam-style practice and scenario guidance."],
   dom:[["الأفراد","People",33],["العمليات","Process",41],["بيئة الأعمال","Business Environment",26]],
   l:[["مقدمة الدورة ومتطلبات التقديم للاختبار","Introduction and exam application"],["الصورة الكبرى: المجالات ودورة الحياة والحوكمة","The big picture: domains, life cycle and governance"],["أصحاب المصلحة والرؤية والتواصل","Stakeholders, vision and communication"],["الفريق وإدارة النزاعات والمعرفة","Team, conflict and knowledge"],["التخطيط الأساسي: النطاق والقيمة والموارد والمالية والمخاطر","Core planning: scope, value, resources, finance and risk"],["التخطيط المتكامل: المنهجية والخطة والجدول والجودة والمشتريات","Integrated planning: approach, plan, schedule, quality and procurement"],["التنفيذ والمتابعة وإدارة التغيير والعوائق","Execution, monitoring, change and impediments"],["بيئة الأعمال والتحسين المستمر والإغلاق","Business environment, continuous improvement and closure"],["التحضير للاختبار","Exam preparation"]],
   f:[["مادة تدريبية معتمدة من PMI ومتوافقة مع ECO 2026","PMI-authorized material aligned with ECO 2026"],["يقدّمها م. علي حسن عيديد، مدرب معتمد من PMI","Delivered by PMI Authorized Trainer Eng. Ali Hasan Aidid"],["بنك أسئلة لمحاكاة اختبار PMP","PMP exam simulation question bank"],["متابعة ودعم مستمر","Ongoing follow-up and support"]],
   sch:{days:["الأحد والثلاثاء من كل أسبوع","Every Sunday and Tuesday"],time:["8:30 مساءً بتوقيت مسقط (7:30 مكة، 4:30 غرينتش)","8:30 PM Muscat (7:30 PM Makkah, 4:30 PM GMT)"],ses:["12 جلسة مباشرة خلال 6 أسابيع","12 live sessions over 6 weeks"],via:["مباشر عبر Zoom","Live on Zoom"],wd:[0,2],hm:[20,30]},
   cur:[["Introduction",2],["Lesson 01: Foundational Project Management Concepts",7],["Lesson 02: Setting the Vision, Stakeholders, and Governance",6],["Lesson 03: Defining Scope, Value, and Select Project Approach",6],["Lesson 04: Building the PMP & Scope Management",4],["Lesson 05: Schedule Management",3],["Lesson 06: Resources & Finance Management",4],["Lesson 07: Stakeholders Engagement Communication Management",3],["Lesson 08: Risk Management",2],["Lesson 09: Lead The Project Team",5],["Lesson 10: Support Project Team Performance",3],["Lesson 11: Closing the project successfully",3],["PMP Domain Review",3],["Domain Exams",3],["Advanced Exams",4]],
   lt:[["Introduction", "PMP Application"], ["Project Management Principles", "A System for Value Delivery", "Organizational Structures", "Project Management Office (PMO)", "Project & Product Life Cycle", "PMBOK Guide 8th", "Quiz 01"], ["Business Documents", "Initiate Project or Phase", "Identifying Stakeholders", "Defining and Establishing Governance", "Project Compliance", "Quiz 02"], ["Projects Approaches", "Agile Mindset", "Kanban Board", "Scrum Framework - Part 1", "Scrum Framework - Part 2", "Quiz 03"], ["Project Management Plan Components", "Scope Planning", "Exam Content Outline (ECO)", "Quiz 04"], ["Schedule Planning", "Exam Content Outline (ECO)", "Quiz 05"], ["Resources Planning", "Finance Planning", "Exam Content Outline (ECO)", "Quiz 06"], ["Stakeholders Engagement", "Communication Planning", "Exam Content Outline (ECO)"], ["Risk Planning", "Exam Content Outline (ECO)"], ["Manage Conflict", "Craft The Leadership Skills", "Empower the Team", "Support Team Member Performance", "Training, Coaching and Mentoring"], ["Evaluate Project Progress", "Manage Issues and Impediments", "Manage Changes"], ["Benefits Realization", "Knowledge Transfer", "Project/Phase Closure"], ["Domain 01 - People - Tips", "Domain 02 - Process - Tips", "Domain 03 - Business Environment - Tips"], ["Domain 01 - People", "Domain 02 - Process", "Domain 03 - Business Environment"], ["Exam 01", "Exam 02", "Exam 03", "Exam 04"]],
   rev:[["Mahmoud Essam","good"],["Riyadh Mahkoom Ali Al Hinai","أفضل مدرب شرح لي PMP لحد الان"]]},
  {k:"rmp",code:"PMI-RMP®",cat:"pmi",sub:["إدارة المخاطر الاحترافية (PMI-RMP)","Risk Management Professional (PMI-RMP)"],t:["دورة التحضير لاختبار PMI-RMP® (30 ساعة)","RMP Exam Preparation Course (30 Hours)"],price:160,old:200,lec:36,h:30,stu:0,img:"rmp",
   s:["تحضير لاختبار PMI-RMP® مبني على مجالات الاختبار، مع تطبيقات عملية وأسئلة اختبارات تجريبية.","Domain-based PMI-RMP® exam prep with practical applications and mock exam questions."],
   d:["تجهّز هذه الدورة المشاركين لاختبار شهادة PMI-RMP® من خلال دروس مبنية على مجالات الاختبار، وتطبيقات عملية، وأسئلة اختبارات تجريبية تتبع مخطط محتوى الاختبار الحالي.","The course prepares participants for the PMI-RMP® exam through domain-based lessons, practical applications and mock exam questions that follow the current exam content outline."],
   l:[["هيكل مخطط محتوى اختبار PMI-RMP ومجالاته","The PMI-RMP exam outline and its domains"],["ربط استراتيجية المخاطر وتخطيطها بأهداف المؤسسة","Aligning risk strategy and planning with organizational goals"],["تحديد المخاطر بأساليب منظمة وبمشاركة أصحاب المصلحة","Structured risk identification with stakeholder input"],["التحليل النوعي والكمي للمخاطر","Qualitative and quantitative risk analysis"],["استراتيجيات الاستجابة للتهديدات والفرص","Response strategies for threats and opportunities"],["متابعة المخاطر وضبطها وتصعيدها والتواصل بشأنها","Monitoring, controlling, escalating and communicating risk"],["أدوات عملية: سجل المخاطر، هيكل تجزئة المخاطر، المصفوفات ولوحات المتابعة","Practical tools: risk registers, breakdown structures, matrices and dashboards"],["أسئلة اختبار مبنية على سيناريوهات","Scenario-based exam questions"]],
   cur:[["Introduction",1],["Risk Management Framework",6],["Plan Risk Management",6],["Risk Identification",4],["Risk Analysis",3],["Risk Response",2],["Monitor & Close Risk",4],["Domains Exams",5],["Advanced Exams",5]],
   lt:[["Introduction"], ["Risk Management Introduction", "Risk Management Terminology", "Risk Roles and Responsibilities", "Project Management Methodology", "Conducting Stakeholder Analysis", "Risk Communication Plan"], ["Document Analysis", "Assess the Project Environment", "Confirm Risk Thresholds", "Establish a Risk Management Strategy", "Document the Risk Management Plan", "Lead Risk Management Activities"], ["Examine Assumption & Constraint Analysis", "Conduct Risk Identification", "Document Risk Triggers & Thresholds", "Develop Risk Register"], ["Perform Qualitative Analysis", "Perform Quantitative Analysis", "Threats & Opportunities"], ["Planning Risk Response", "Implement Risk Response"], ["Gather and Analyze Performance Data", "Monitor Residual & Secondary Risks", "Update Relevant Project Documents", "Monitor Project Risk Levels"], ["Domain 1 -Exam (60 Question)", "Domain 2 -Exam (45 Question)", "Domain 3 -Exam (35 Question)", "Domain 4 -Exam (40 Question)", "Domain 5 -Exam (45 Question)"], ["Exam 01", "Exam 02", "Exam 03", "Exam 04", "Exam 05"]]},
  {k:"capm",code:"CAPM®",cat:"pmi",sub:["مشارك معتمد في إدارة المشاريع (CAPM)","Certified Associate in Project Management (CAPM)"],t:["دورة التحضير لاختبار CAPM®","CAPM® Exam Preparation Course"],price:80,old:150,lec:47,h:23,stu:0,img:"capm",
   s:["البداية الصحيحة في إدارة المشاريع: الأساسيات والأساليب التنبؤية والرشيقة والهجينة، مع أسئلة بنمط الاختبار.","Your first step in project management: fundamentals, predictive, agile and hybrid approaches, with exam-style questions."],
   d:["تجهّزك هذه الدورة لشهادة CAPM® من PMI بتغطية أساسيات إدارة المشاريع، والأساليب التنبؤية والرشيقة والهجينة، ومفاهيم تحليل الأعمال، مع أمثلة عملية ونقاشات يقودها المدرب وأسئلة بنمط الاختبار.","The course prepares you for PMI's CAPM® certification, covering project management fundamentals, predictive, agile and hybrid approaches and business analysis, with practical examples, instructor-led discussion and exam-style questions."],
   l:[["أساسيات إدارة المشاريع ومفاهيمها الجوهرية","Project management fundamentals and core concepts"],["دورات حياة المشروع وأساليب التطوير","Project life cycles and development approaches"],["الإدارة التنبؤية القائمة على الخطة","Predictive, plan-based project management"],["الأطر الرشيقة والمنهجيات التكيفية","Agile frameworks and adaptive methods"],["الأساليب الهجينة في تسليم المشاريع","Hybrid delivery approaches"],["أساسيات تحليل الأعمال","Business analysis fundamentals"],["إدارة النطاق والجدول والتكلفة والجودة والمخاطر","Scope, schedule, cost, quality and risk management"],["أصحاب المصلحة والتواصل وقيادة الفريق","Stakeholders, communication and team leadership"],["أساليب التحضير للاختبار وتمارين المحاكاة","Exam techniques and simulation exercises"]],
   cur:[["Introduction",3],["Lesson 01: Project Management Fundamentals",5],["Lesson 02: Pre-Project Work",4],["Lesson 03: Start the Project",3],["Lesson 04: Plan the Project",8],["Lesson 05: Monitor the Project",2],["Lesson 06: Adaptive Methodology",3],["Domain Exams",11],["Advanced Exams",8]],
   lt:[["Webinar", "Introduction", "PMI Student Membership Registeration"], ["Foundation", "Project Roles & Responsibly", "Organizational Structures", "Project Tailoring", "Strategic Alignment"], ["Project Management Office", "Project Benefits and Value", "Business Case", "Benefit Management Plan"], ["Project Charter", "Identify Stakeholders", "Project Management Methodology Types"], ["Planning Projects", "Scope Management", "Schedule Management", "Resource Management", "Budget Management", "Quality Management", "Communication Management", "Risk Management"], ["Evaluate Project Progress", "Manage Project Changes"], ["Agile Values & Principles", "Kanban Board", "Scrum Framework"], ["Lesson 01 : Project Management Fundamentals", "Lesson 02 : Pre-Work Project", "Lesson 03 : Start the project", "Lesson 04.1 : Scope Management", "Lesson 04.2 : Schedule Management", "Lesson 04.3 : Resource Management", "Lesson 04.4 : Budget Management", "Lesson 04.5 : Quality Management", "Lesson 04.6 : Communication Management", "Lesson 04.7 : Risk Management", "Lesson 05 : Monitor the project"], ["Exam 01", "Exam 02", "Exam 03", "Exam 04", "Exam 05", "Exam 06", "Exam 07", "Exam 08"]]},
  {k:"pba",code:"PMI-PBA®",cat:"pmi",sub:["تحليل الأعمال الاحترافي (PMI-PBA)","PMI Professional in Business Analysis (PMI-PBA)"],t:["دورة التحضير لاختبار PMI-PBA®","PMI-PBA® Exam Preparation Course"],price:130,old:200,lec:39,h:35,stu:0,img:"pba",
   s:["برنامج شامل لتحديد احتياجات الأعمال وتقديم حلول تحقق القيمة، متوافق مع مخطط اختبار PMI-PBA.","A full program on identifying business needs and delivering value-driven solutions, aligned with the PMI-PBA outline."],
   d:["تساعدك هذه الدورة على تحديد احتياجات الأعمال وتقديم حلول تحقق القيمة، وهي متوافقة مع دليل PMI لتحليل الأعمال ومخطط محتوى اختبار PMI-PBA، وتجمع بين التطبيق العملي والتحضير للاختبار.","The course helps you identify business needs and deliver value-driven solutions. It is aligned with PMI's business analysis guide and the PMI-PBA exam outline, combining practice with exam preparation."],
   l:[["دور محلل الأعمال في المشاريع والبرامج","The business analyst's role in projects and programs"],["تحديد مشكلات الأعمال وفرصها","Identifying business problems and opportunities"],["استخلاص المتطلبات وتحليلها وإدارتها","Eliciting, analyzing and managing requirements"],["أدوات وأساليب تحليل الأعمال","Business analysis tools and techniques"],["ربط مخرجات المشروع بقيمة الأعمال","Aligning deliverables with business value"],["التحضير لاختبار PMI-PBA","Preparing for the PMI-PBA exam"]],
   f:[["أمثلة من الواقع ودراسات حالة","Real-world examples and case studies"],["تمارين تطبيقية","Hands-on exercises"],["قوالب وأدوات جاهزة","Templates and tools"],["أسئلة محاكاة للاختبار","Exam simulation questions"]],
   cur:[["Introduction",3],["Needs Assessment",7],["Stakeholders Engagement",7],["Elicitation",4],["Analysis",9],["Traceability and Monitoring",4],["Solution Evaluation",4],["Advanced Exams",1]],
   lt:[["Introduction to Business Analysis.", "The Environment in which Business Analysis conducted", "The Role of the Business Analyst"], ["Identify Problem or Opportunity", "Assess Current State", "Determine Future State", "Determine Viable Options and Provide Recommendations", "Facilitate Product Roadmap Development", "Assemble Business Case", "Support Charter Development"], ["Identify Stakeholders", "Conduct Stakeholders Analysis", "Determine Stakeholders Engagement and Communication approach", "Conduct Business Analysis Planning", "Prepare for Transition to Future State", "Manage Stakeholder Engagement and Communication", "Assess Business Analysis Performance"], ["Determine Elicitation Approach", "Prepare for Elicitation", "Conduct Elicitation", "Confirm Elicitation Results"], ["Determine Analysis Approach", "Create and Analyze Models", "Define and Elaborate Requirements", "Define Acceptance Criteria", "Verify Requirements", "Validate Requirements", "Prioritize Requirements and Other Product Information", "Identify and Analyze Product Risks", "Assess Product Design Options"], ["Determine Traceability and Monitoring Approach", "Establish Relationships and Dependencies", "Select and Approve Requirements", "Manage Changes to Requirements and Other Product Information"], ["Evaluate Solution Performance", "Determine Solution Evaluation Approach", "Evaluate Acceptance Results and Address Defects", "Obtain Solution Acceptance for Release"], ["Exam 01"]]},
  {k:"ai-pm",code:"PMI-CPMAI™",cat:"pmi",sub:["الذكاء الاصطناعي وإدارة المشاريع","AI & PM"],t:["دورة التحضير لاختبار PMI-CPMAI™ والشهادة","PMI-CPMAI™ Exam Prep Course & Certification"],price:200,old:300,lec:3,h:21,stu:0,img:"ai-pm",
   s:["تجهّزك لاختبار PMI-CPMAI™ وتعلّمك إدارة مشاريع الذكاء الاصطناعي من تحديد الحاجة حتى التشغيل.","Prepares you for the PMI-CPMAI™ exam and for managing AI projects from business need to operation."],
   d:["تجهّز هذه الدورة المهنيين لاختبار PMI-CPMAI™، وتغطي إدارة مشاريع الذكاء الاصطناعي من تحديد حاجة الأعمال مروراً بالبيانات والتطوير والاختبار وحتى التشغيل.","The course prepares professionals for the PMI-CPMAI™ exam and covers managing AI projects from business need through data, development, testing and operation."],
   l:[["لماذا تحتاج مشاريع الذكاء الاصطناعي إلى إدارة خاصة","Why AI projects need their own management"],["مواءمة الذكاء الاصطناعي مع احتياجات الأعمال وقيمتها","Matching AI with business needs and value"],["تحديد احتياجات البيانات وإدارة تجهيزها","Identifying data needs and managing data preparation"],["التطوير والتسليم التكراري","Iterative development and delivery"],["اختبار أنظمة الذكاء الاصطناعي وتقييمها","Testing and evaluating AI systems"],["تشغيل الحلول ومتابعتها","Operationalizing and monitoring solutions"],["الجاهزية لاختبار PMI-CPMAI","PMI-CPMAI exam readiness"]],
   f:[["21 ساعة تعليم معتمدة","21 contact hours"],["محتوى متوافق مع مخطط الاختبار","Content aligned with the exam outline"],["أسئلة تدريبية مبنية على سيناريوهات","Scenario-based practice questions"],["اختبارات تجريبية","Mock exams"],["قوالب وموارد جاهزة","Templates and resources"],["دعم من المدرب","Instructor support"]],
   cur:[["Advanced Exams",3]],
   lt:[["Exam 01", "Exam 02", "Exam 03"]]},
  {k:"p6",code:"Primavera P6",cat:"tools",sub:["Primavera P6","Primavera P6"],t:["دورة Primavera P6 (تخطيط + متابعة)","PRIMAVERA P6 Course (Planning + Controlling)"],price:100,old:200,lec:42,h:10,stu:0,img:"p6",
   s:["مقدمة شاملة في Primavera P6: التخطيط والجدولة وتوزيع الموارد ومتابعة التقدم وضبط المشروع.","A full introduction to Primavera P6: planning, scheduling, resources, progress tracking and project control."],
   d:["مقدمة شاملة في Primavera P6 تغطي التخطيط والجدولة وتوزيع الموارد ومتابعة التقدم وضبط المشروع، وتمنحك مهارات عملية لإدارة المشروع من بدايته حتى نهايته.","A comprehensive introduction to Primavera P6 covering planning, scheduling, resource allocation, progress tracking and project control, with practical skills to manage a project from start to finish."],
   l:[["مقدمة في إدارة المشاريع وإدارة الجدول الزمني","Project and schedule management basics"],["التعرف على Primavera P6: التثبيت والواجهة","Primavera P6 overview: installation and interface"],["إعداد المشروع: EPS وOBS وWBS والتقويمات والعملة","Project setup: EPS, OBS, WBS, calendars and currency"],["التخطيط والجدولة: الأنشطة والعلاقات والموارد والتكاليف وخط الأساس","Planning and scheduling: activities, relationships, resources, costs and baselines"],["متابعة المشروع: تحديث التواريخ والتكاليف الفعلية ونسب الإنجاز","Controlling: actual dates, costs and percent complete"],["المخرجات: التدفق النقدي والمدرجات والتقارير ولوحة Excel","Outputs: cash flow, histograms, reports and an Excel dashboard"]],
   cur:[["Introduction",1],["Section 01: Project Management",1],["Section 02: Primavera Setup",2],["Section 03: Project Setup",8],["Section 04: Project Activities",9],["Section 05: Schedule Format",4],["Section 06: Project Resources",4],["Section 07: Project Cost",4],["Section 08: Schedule Baseline",3],["Section 09: Schedule Updating",6]],
   lt:[["Course Overview"], ["Project Management"], ["App Downloading", "Primavera Setup"], ["Section 3 Contents", "Enterprise Project Structure (EPS)", "Organizational Breakdown Structure (OBS)", "Create New Project", "Calendars", "Currencies", "Time Units & Dates", "Export & Import Files"], ["Section 4 Contents", "Work Breakdown Structure (WBS)", "Activities Types", "Activities Inserting By Primavera", "Activities Inserting By Excel", "Activities Relationships", "Activities Constraints", "Activities Steps", "Activities Codes"], ["Section 5 Contents", "Group & Sort by.", "Activities Filtering", "Bars Schedule Format"], ["Section 6 Contents", "Resources Types in P6.", "Resources Breakdown Structure ( RBS )", "Resources Assignment"], ["Section 7 Contents", "Cost Types in P6.", "Resources Cost.", "Expenses"], ["Section 8 Contents", "Schedule Baseline.", "Maintain Baseline & Assign Baseline"], ["Section 9 Contents", "Schedule Updating.", "% Complete Type.", "Schedule Updating - Time ( By Manual )", "Schedule Updating - Time ( By Update Progress )", "Schedule Updating - Cost ( By Manual )"]]},
  {k:"jira",code:"Jira",cat:"tools",sub:["Jira Software","Jira Software"],t:["ورشة Scrum وJira وExcel العملية","Scrum, Jira & Excel – Practical Workshop"],price:100,old:200,lec:18,h:15,stu:0,img:"jira",
   s:["تدريب عملي على الإدارة الرشيقة باستخدام Jira وExcel: Scrum وتخطيط السبرنت ولوحات Kanban والتقارير.","Hands-on agile training with Jira and Excel: Scrum, sprint planning, Kanban boards and reports."],
   d:["ورشة عملية في الإدارة الرشيقة للمشاريع باستخدام Jira وExcel، تغطي أساسيات Scrum وتخطيط السبرنت ومتابعة المهام ولوحات Scrum وKanban والتقارير، إضافة إلى أدوات مثل Confluence وLoom وRovo Chat.","A hands-on workshop in agile project management with Jira and Excel, covering Scrum, sprint planning, task tracking, Scrum and Kanban boards and reporting, plus tools such as Confluence, Loom and Rovo Chat."],
   l:[["المنهجية الرشيقة وإطار Scrum","Agile and the Scrum framework"],["بناء قائمة المنتج وإدارتها","Building and managing the product backlog"],["تخطيط السبرنت وتنظيمه","Planning and organizing sprints"],["إنشاء المهام وإسنادها ومتابعتها في Jira","Creating, assigning and tracking tasks in Jira"],["تصميم لوحات Scrum وKanban","Designing Scrum and Kanban boards"],["متابعة التقدم بلوحات Jira","Tracking progress with Jira dashboards"],["تقارير Agile: Burndown وVelocity وتقرير السبرنت","Agile reports: burndown, velocity and sprint report"],["التخطيط والمتابعة في Excel","Planning and tracking in Excel"],["التوثيق في Confluence وتسجيل الشروحات بـ Loom","Documenting in Confluence and recording with Loom"]],
   cur:[["Section 01: Introduction to Jira",16],["Section 02: Excel Workshop",1],["Section 03: Jira Workshop",1]],
   lt:[["1.1 Introduction & Project Life Cycle Approach", "1.2 Agile Principles & Values", "1.3 Agile two Pizza Rule", "1.4 Agile is Delivering Value Early", "1.5 Scrum Framework", "1.6 Scrum Pillars", "1.7 Scrum Roles & Responsibilities", "1.8 Scrum Activities", "1.9 Scrum Artifacts", "1.10 Scrum Work Types", "1.11 Scrum Story Points", "1.12 Scrum team Velocity", "1.13 Product Backlog Prioritization (RICE Model)", "1.14 Product Backlog Prioritization (MosCOW Model)", "1.15 Product Backlog Prioritization (KANO Model)", "1.16 Agile Information Radiator"], ["2.1 Excel Workshop"], ["3.1 Jira Workshop"]]},
  {k:"pra",code:"Primavera Risk",cat:"tools",sub:["تحليل مخاطر الجداول","Schedule risk analysis"],soon:1},
  {k:"project-dpro",code:"Project DPro",cat:"ngo",sub:["إدارة المشاريع التنموية","Development project management"],soon:1},
  {k:"program-dpro",code:"Program DPro",cat:"ngo",sub:["إدارة البرامج التنموية","Development program management"],soon:1},
  {k:"social-dpro",code:"Social Good DPro",cat:"ngo",sub:["مشاريع الأثر الاجتماعي","Social good projects"],soon:1},
  {k:"meal-dpro",code:"MEAL DPro",cat:"ngo",sub:["المتابعة والتقييم والمساءلة والتعلم","Monitoring, evaluation, accountability and learning"],soon:1}];

 let BY=Object.fromEntries(C.map(c=>[c.k,c])),LIVE=C.filter(c=>!c.soon),BR=null;
 const badge=k=>BY[k]&&BY[k].cimg!==undefined&&!BY[k].img?(BY[k].cimg||'img/logo-gold.webp'):`img/badges/${k}.webp`,cover=c=>c.cimg2||(c.img?`img/courses/${c.img}.webp`:(c.cimg||'img/logo-gold.webp')),nm=c=>c.t?c.t[L()]:c.sub[L()];
 const fmt=n=>n.toLocaleString('en-US'),usd=n=>`${fmt(Math.round(n))} $`,OMR=()=>1/(+window.ETQ_FX||2.6),omr=n=>`${fmt(Math.round(n*OMR()))} ${t('ر.ع.','OMR')}`,omr3=n=>`${(n*OMR()).toFixed(3)} ${t('ر.ع.','OMR')}`,off=c=>Math.round((1-c.price/c.old)*100);
 const bd=s=>esc(s).replace(/([A-Za-z][A-Za-z0-9&;\-]*(?: [A-Za-z0-9&;\-]+)*[®™]?)/g,m=>'<bdi>'+m.replace(/[^\s]*-[^\s]*/g,w=>`<span class="nw">${w}</span>`)+'</bdi>');
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
 const dts=ms=>new Date(ms).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
 const WA='https://wa.me/96872720004?text=';
 const LANG=()=>t('الإنجليزية والعربية','English and Arabic');
 /* ---------- student state (this browser only) ---------- */
 const KEY='ettqan-student';let ST;
 const load=()=>{try{ST=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){ST={}}ST.own=ST.own||{};ST.inv=ST.inv||[];};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}BR&&BR.push();hdr()};load();
 const owns=k=>!!ST.own[k],lessons=c=>{const o=[];c.cur.forEach(([s,n],si)=>{for(let j=0;j<n;j++)o.push({si,s,j,n,tt:(c.lt&&c.lt[si]&&c.lt[si][j])||''})});return o};
 const isQz=(s,tt)=>/\u2063$/.test(tt||'')||/exams?$/i.test(String(s).trim())||/^quiz\b|^exam\s*\d|-\s*exam/i.test(tt||'');
 const lTitle=(x)=>x.tt?`<bdi dir="ltr">${esc(x.tt)}</bdi>`:`${t('الدرس','Lesson')} ${x.j+1}`;
 const prog=k=>{const c=BY[k],o=ST.own[k];if(!c||!o)return 0;return Math.round(o.done.length/c.lec*100)};
 const first=n=>String(n||'').trim().split(/\s+/)[0]||'';
 const okPic=p=>typeof p==='string'&&p.length<400000&&/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/=]+$/.test(p);
 const avi=()=>ST.u&&okPic(ST.u.pic)?`<img src="${esc(ST.u.pic)}" alt="">`:esc(first(ST.u&&ST.u.n)[0]||'');
 /* header account button */
 const acct=document.querySelector('.acct');
 const hdr=()=>{if(!acct)return;if(ST.u){acct.href='#account';acct.classList.add('in');acct.setAttribute('aria-label',t('حسابي','My account'));acct.innerHTML=`<i aria-hidden="true">${avi()}</i><span>${esc(first(ST.u.n))}</span>`}else{acct.href='#login';acct.classList.remove('in');acct.setAttribute('aria-label',t('تسجيل الدخول','Sign in'));acct.innerHTML=SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>')+`<span>${t('دخول','Sign in')}</span>`}};
 /* ---------- programs badges -> course page ---------- */
 document.querySelectorAll('#programs .badges li').forEach(li=>{const m=(li.querySelector('img')?.getAttribute('src')||'').match(/badges\/([\w-]+)\.webp/);if(!m||!BY[m[1]])return;const c=BY[m[1]];
  const a=document.createElement('a');a.className='bd-go';a.href='#course/'+c.k;a.setAttribute('aria-label',c.code);li.appendChild(a);
  if(c.soon){const s=document.createElement('span');s.className='soon';s.textContent='قريباً';li.appendChild(s)}});
 /* ---------- section ---------- */
 let F='all';
 const price=c=>`<span class="crs-pr"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s>`:''}<small class="omr">≈ ${omr(c.price)}</small></span>`;
 const card=c=>`<li class="crs-card"><div class="cc-cov"><img src="${cover(c)}" alt="" loading="lazy" decoding="async">${c.old>c.price?`<span class="cc-off" dir="ltr">-${off(c)}%</span>`:''}${owns(c.k)?`<span class="cc-own">${t('مشترك','Enrolled')}</span>`:''}</div>
  <div class="cc-body"><span class="cc-cat">${bd(c.sub[L()])}</span><h3>${bd(nm(c))}</h3><p>${esc(c.s[L()])}</p>
  <ul class="cc-meta"><li>${IC.book}${t(arN(c.lec,'درس واحد','درسان','دروس','درساً'),c.lec+' lessons')}</li><li>${IC.clock}${t(arN(c.h,'ساعة واحدة','ساعتان','ساعات','ساعة'),c.h+' hours')}</li>${c.stu>0?`<li>${IC.users}${fmt(c.stu)} ${t('طالب','students')}</li>`:''}</ul>
  <div class="cc-foot">${price(c)}<span class="cc-go">${owns(c.k)?t('تابع التعلم','Continue'):t('التفاصيل','Details')}${IC.arr}</span></div></div>
  <a class="cc-link" href="#course/${c.k}" aria-label="${esc(nm(c))}"></a></li>`;
 const renderSec=()=>{const g=$i('crs-grid');if(!g)return;const list=LIVE.filter(c=>F==='all'||c.cat===F);
  g.innerHTML=list.length?list.map(card).join(''):`<li class="crs-empty">${t('لا توجد دورات متاحة في هذا التصنيف حالياً، شاهد القادمة بالأسفل.','No open courses in this category yet. See what is coming below.')}</li>`;
  const s=$i('crs-soon');s.querySelectorAll('a').forEach(a=>a.remove());
  C.filter(c=>c.soon&&(F==='all'||c.cat===F)).forEach(c=>s.insertAdjacentHTML('beforeend',`<a href="#course/${c.k}"><img src="${badge(c.k)}" alt="" width="300" height="300" loading="lazy"><bdi>${esc(c.code)}</bdi></a>`));
  s.hidden=!s.querySelector('a');if(HK.sec)try{HK.sec()}catch(e){console.error(e)}};
 document.querySelector('.crs-tabs')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;F=b.dataset.f;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderSec()});
 /* ---------- pages ---------- */
 const PG={course:$i('course-page'),checkout:$i('checkout-page'),learn:$i('learn-page'),account:$i('account-page'),cert:$i('cert-page'),login:$i('login-page'),verify:$i('verify-page'),x:$i('x-page')};
 const body=p=>PG[p].querySelector('.x-body');
 const setBack=(p,href,label)=>{const a=PG[p].querySelector('.x-back');a.setAttribute('href',href);a.querySelector('span').textContent=label};
 /* course page */
 const R={},HK={};R.x=()=>false;
 R.course=k=>{const c=BY[k];if(!c||(c.hid&&!owns(k)))return false;const l=L();setBack('course','#courses',t('العودة إلى الدورات','Back to courses'));
  if(c.soon){body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><span class="k">${t('قريباً','Coming soon')}</span><h2><bdi>${esc(c.code)}</bdi></h2><p class="cp-sub">${esc(c.sub[l])}. ${t('نجهّز الدفعة الأولى من هذه الدورة. سجّل اهتمامك ونبلغك أول ما يفتح التسجيل.','We are preparing the first cohort. Register your interest and we will tell you when enrolment opens.')}</p></div><img class="cp-badge" src="${badge(c.k)}" alt="" width="300" height="300"></div></div>
   <div class="wrap cp-body soon"><aside class="cp-buy"><p class="cp-bt">${t('سجّل اهتمامك','Register your interest')}</p><p class="muted">${t('نرسل لك الموعد والسعر أول ما تفتح الدفعة.','We will send you the date and price as soon as the cohort opens.')}</p>${HK.lead?HK.lead(c):''}<a class="btn ${HK.lead?'o':'g'}" href="${WA+encodeURIComponent(t('أرغب بالتسجيل في دورة ','I would like to join ')+c.code)}" target="_blank" rel="noopener">${IC.wa}${t('أبلغني عبر واتساب','Notify me on WhatsApp')}</a><a class="btn o" href="#courses">${t('تصفح الدورات المتاحة','Browse open courses')}</a></aside></div>`;return true}
  const I=c.ins&&INS[c.ins],own=owns(c.k);
  const tabs=[['ov',t('نظرة عامة','Overview')],['cu',t('المحتوى','Curriculum')],...(I?[['in',t('المدرب','Instructor')]]:[]),['rv',t('التقييمات','Reviews')]];
  body('course').innerHTML=`<div class="cp-hero"><div class="wrap cp-hw">
   <div><span class="k">${bd(c.sub[l])}</span><h2>${bd(c.t[l])}</h2><p class="cp-sub">${esc(c.s[l])}</p>
    <ul class="cp-chips"><li>${IC.star}${t(`(${(c.rev||[]).length}) تقييم`,`(${(c.rev||[]).length}) reviews`)}</li>${c.stu>0?`<li>${IC.users}${fmt(c.stu)} ${t('طالب','students')}</li>`:''}<li>${IC.book}${t(arN(c.lec,'درس واحد','درسان','دروس','درساً'),c.lec+' lessons')}</li><li>${IC.clock}${t(arN(c.h,'ساعة واحدة','ساعتان','ساعات','ساعة'),c.h+' hours')}</li><li>${IC.lang}${LANG()}</li></ul></div>
   <img class="cp-cover" src="${c.img&&!c.cimg2?`img/courses/${c.wide||c.img}.webp`:cover(c)}" alt="${esc(c.t[l])}" decoding="async"></div></div>
   <div class="wrap cp-body"><div class="cp-main">
    <nav class="cp-tabs" aria-label="${t('أقسام الدورة','Course sections')}">${tabs.map(([id,x],i)=>`<a href="#course/${c.k}" data-sec="cs-${id}"${i?'':' aria-current="true"'}>${x}</a>`).join('')}</nav>
    <section class="cp-sec" id="cs-ov"><h3>${t('عن الدورة','About the course')}</h3><p class="cp-p">${esc(c.d[l])}</p>
     ${c.dom?`<div class="cp-dom">${c.dom.map(d=>`<div><span>${esc(d[l])}</span><b>${d[2]}%</b><u><i style="width:${d[2]}%"></i></u></div>`).join('')}</div>`:''}
     ${c.l&&c.l.length?`<h4>${t('ماذا ستتعلم','What you will learn')}</h4><ul class="cp-learn">${c.l.map(x=>`<li>${IC.chk}<span>${esc(x[l])}</span></li>`).join('')}</ul>`:''}
     ${c.sch?`<h4>${t('جدول الدورة','Course schedule')}</h4><dl class="cp-sch"><div><dt>${IC.cal}${t('موعد البدء','Start date')}</dt><dd>${t('يُعلن موعد الدفعة القادمة قريباً','Next cohort date coming soon')}</dd></div><div><dt>${IC.cal}${t('أيام الجلسات','Session days')}</dt><dd>${esc(c.sch.days[l])}</dd></div><div><dt>${IC.clock}${t('الوقت','Time')}</dt><dd>${esc(c.sch.time[l])}</dd></div><div><dt>${IC.book}${t('الجلسات','Sessions')}</dt><dd>${esc(c.sch.ses[l])}</dd></div><div><dt>${IC.play}${t('طريقة التقديم','Delivery')}</dt><dd>${esc(c.sch.via[l])}</dd></div></dl>`:''}
     ${c.f?`<h4>${t('مميزات الدورة','Course features')}</h4><ul class="cp-inc">${c.f.map(x=>`<li>${IC.award}<span>${esc(x[l])}</span></li>`).join('')}</ul>`:''}</section>
    <section class="cp-sec" id="cs-cu"><h3>${t('محتوى الدورة','Curriculum')}</h3><p class="muted">${c.cur.length} ${t('أقسام','sections')} · ${t(arN(c.lec,'درس واحد','درسان','دروس','درساً'),c.lec+' lessons')} · ${t(arN(c.h,'ساعة واحدة','ساعتان','ساعات','ساعة'),c.h+' hours')}</p>
     <div class="cp-acc">${c.cur.map(([s,n],i)=>`<details${i?'':' open'}><summary dir="auto"><span class="n">${String(i+1).padStart(2,'0')}</span><b dir="ltr">${esc(s)}</b><span class="c">${t(arN(n,'درس واحد','درسان','دروس','درساً'),n+' lessons')}</span>${IC.down}</summary><ol>${Array.from({length:n},(_,j)=>{const tt=(c.lt&&c.lt[i]&&c.lt[i][j])||'';return `<li dir="auto">${isQz(s,tt)?IC.quiz:IC.vid}<span>${lTitle({tt,j})}</span>${own?'':IC.lock}</li>`}).join('')}</ol></details>`).join('')}</div></section>
    ${I?`<section class="cp-sec" id="cs-in"><h3>${t('المدرب','Instructor')}</h3><div class="cp-ins"><i aria-hidden="true">ع</i><div><b>${esc(I.n[l])}</b><span>${esc(I.t[l])}</span><p>${esc(I.b[l])}</p></div></div></section>`:''}
    <section class="cp-sec" id="cs-rv"><h3>${t('التقييمات','Reviews')}</h3>${HK.rev?HK.rev(c,own):(c.rev||[]).length?`<ul class="cp-rev">${c.rev.map(r=>`<li><i aria-hidden="true">${esc(r[0][0])}</i><div><b>${esc(r[0])}</b><p>${esc(r[1])}</p></div></li>`).join('')}</ul>`:`<p class="muted">${t('لا توجد تقييمات بعد. كن أول من يقيّم الدورة بعد إتمامها.','No reviews yet. Be the first to review it after you finish.')}</p>`}</section>
   </div>
   <aside class="cp-buy">${own?`<div class="cp-owned">${IC.chk}<span>${t('أنت مشترك في هذه الدورة','You are enrolled in this course')}</span></div><div class="cp-pbar"><span>${t('تقدّمك','Your progress')}</span><b>${prog(c.k)}%</b><u><i style="width:${prog(c.k)}%"></i></u></div><a class="btn g" href="#learn/${c.k}">${IC.play}${prog(c.k)?t('تابع التعلم','Continue learning'):t('ابدأ التعلم','Start learning')}</a>`
    :`<div class="cp-price"><b>${usd(c.price)}</b>${c.old>c.price?`<s>${usd(c.old)}</s><span class="cp-off">${t('خصم','Save')} ${off(c)}%</span>`:''}</div><p class="cp-omr">${t('يعادل','About')} ${omr(c.price)} ${t('تقريباً، ويُحصّل بالريال العماني.','charged in Omani rials.')}</p>
    <a class="btn g" href="${ST.u?'#checkout/':'#login/'}${c.k}">${IC.cart}${t('اشترِ الدورة','Buy course')}</a>`}
    <dl class="cp-facts"><div><dt>${IC.book}${t('الدروس','Lectures')}</dt><dd>${c.lec}</dd></div><div><dt>${IC.clock}${t('المدة','Duration')}</dt><dd>${t(arN(c.h,'ساعة واحدة','ساعتان','ساعات','ساعة'),c.h+' hours')}</dd></div><div><dt>${IC.tag}${t('الموضوع','Subject')}</dt><dd><bdi>${esc(c.code.replace(/[®™]/g,''))}</bdi></dd></div><div><dt>${IC.lang}${t('اللغة','Language')}</dt><dd>${LANG()}</dd></div>${c.stu>0?`<div><dt>${IC.users}${t('الطلاب','Students')}</dt><dd>${fmt(c.stu)}</dd></div>`:''}</dl>
    <div class="cp-row"><button type="button" class="btn o cp-share">${IC.share}${t('شارك الدورة','Share')}</button><a class="btn o" href="${WA+encodeURIComponent(t('استفسار عن ','Question about ')+c.t[0])}" target="_blank" rel="noopener" aria-label="${t('استفسر عبر واتساب','Ask on WhatsApp')}">${IC.wa}${t('استفسر','Ask')}</a></div>
    ${own?'':`<p class="cp-note">${IC.lock}${t('دفع آمن عبر أموال باي','Secure payment with Amwal Pay')}</p>`}</aside>
   <nav class="pp-nav cp-nav" aria-label="${t('تنقل بين الدورات','Course navigation')}">${(()=>{const i=LIVE.indexOf(c),pr=LIVE[(i-1+LIVE.length)%LIVE.length],nx=LIVE[(i+1)%LIVE.length];return `<a href="#course/${pr.k}"><span>${t('الدورة السابقة','Previous course')}</span><b>${esc(pr.code)}</b></a><a href="#course/${nx.k}"><span>${t('الدورة التالية','Next course')}</span><b>${esc(nx.code)}</b></a>`})()}</nav></div>`;
  return true};
 PG.course.addEventListener('click',e=>{const a=e.target.closest('.cp-tabs a');if(a){e.preventDefault();PG.course.querySelectorAll('.cp-tabs a').forEach(x=>x.toggleAttribute('aria-current',x===a));const s=$i(a.dataset.sec);if(s){const top=s.getBoundingClientRect().top-PG.course.getBoundingClientRect().top+PG.course.scrollTop-150;PG.course.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}return}
  const n=e.target.closest('.cp-nav a');if(n){e.preventDefault();history.replaceState(null,'',n.getAttribute('href'));route();return}
  const sh=e.target.closest('.cp-share');if(sh){const u=location.href.split('#')[0]+'#course/'+PG.course.dataset.k;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{sh.lastChild.textContent=t('تم نسخ الرابط','Link copied');setTimeout(()=>route(),1600)},()=>{sh.lastChild.textContent=u})}});
 /* checkout */
 R.checkout=k=>{CP=null;const c=BY[k];if(!c||c.soon||c.hid)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(owns(k)){history.replaceState(null,'','#learn/'+k);return 'redo'}
  setBack('checkout','#course/'+k,t('العودة إلى الدورة','Back to the course'));const l=L();
  body('checkout').innerHTML=`<div class="wrap ck">
   <div class="ck-main"><h2>${t('إتمام الشراء','Checkout')}</h2>
    <ol class="ck-steps"><li class="on">${t('الدورة','Course')}</li><li class="on">${t('الدفع','Payment')}</li><li>${t('ابدأ التعلم','Start learning')}</li></ol>
    <section class="ck-box"><h3>${t('بيانات الطالب','Student')}</h3><p><b>${esc(ST.u.n)}</b><br><bdi>${esc(ST.u.e)}</bdi>${ST.u.ph?` · <bdi>+968 ${esc(ST.u.ph)}</bdi>`:''}</p></section>
    <section class="ck-box"><h3>${t('طريقة الدفع','Payment method')}</h3>
     <label class="ck-pm on"><input type="radio" name="pm" checked><span class="ck-ap">Amwal Pay</span><span>${t('بطاقة بنكية، Apple Pay، أو محفظة أموال باي','Bank card, Apple Pay or Amwal Pay wallet')}</span></label>
     <p class="ck-demo">${IC.lock}${t('نسخة تجريبية: الضغط على "ادفع" يحاكي الدفع ولا يخصم أي مبلغ.','Demo version: "Pay" simulates the payment and charges nothing.')}</p></section>
    <section class="ck-box"><h3>${t('كوبون الخصم','Coupon')}</h3><div class="ck-cp"><input id="ck-cpn" type="text" dir="ltr" placeholder="${t('أدخل الرمز','Enter code')}" aria-label="${t('كوبون الخصم','Coupon')}"><button type="button" class="btn o" id="ck-apply">${t('تطبيق','Apply')}</button></div><p class="ck-cpm" role="status"></p></section>
   </div>
   <aside class="ck-sum"><img src="${cover(c)}" alt=""><h3>${bd(c.t[l])}</h3>
    <dl><div><dt>${t('سعر الدورة','Course price')}</dt><dd>${usd(c.old||c.price)}</dd></div>${c.old>c.price?`<div class="d"><dt>${t('الخصم','Discount')}</dt><dd>- ${usd(c.old-c.price)}</dd></div>`:''}<div class="tot"><dt>${t('الإجمالي','Total')}</dt><dd>${usd(c.price)}</dd></div><div class="omr"><dt>${t('المبلغ المحصّل بالريال العماني','Charged in Omani rials')}</dt><dd>${omr3(c.price)}</dd></div></dl>
    <button type="button" class="btn g" id="ck-pay">${IC.lock}${t('ادفع','Pay')} ${usd(c.price)}</button>
    <p class="cp-note">${t('بالضغط على ادفع فأنت توافق على شروط الاستخدام وسياسة الاسترجاع.','By paying you agree to the terms of use and refund policy.')}</p></aside></div>`;return true};
 let CP=null;
 const ckTot=c=>{const d=CP&&CP.k===c.k?CP.disc:0,box=PG.checkout.querySelector('.ck-sum dl');if(!box)return;const base=c.old||c.price,dd=(c.old>c.price?c.old-c.price:0)+d;
  box.innerHTML=`<div><dt>${t('سعر الدورة','Course price')}</dt><dd>${usd(base)}</dd></div>${dd?`<div class="d"><dt>${t('الخصم','Discount')}</dt><dd>- ${usd(dd)}</dd></div>`:''}<div class="tot"><dt>${t('الإجمالي','Total')}</dt><dd>${usd(c.price-d)}</dd></div><div class="omr"><dt>${t('المبلغ المحصّل بالريال العماني','Charged in Omani rials')}</dt><dd>${omr3(c.price-d)}</dd></div>`;
  const pb=$i('ck-pay');if(pb&&!pb.disabled)pb.innerHTML=`${IC.lock}${t('ادفع','Pay')} ${usd(c.price-d)}`};
 PG.checkout.addEventListener('click',e=>{const k=PG.checkout.dataset.k,c=BY[k];
  if(e.target.closest('#ck-apply')){const cv=$i('ck-cpn').value.trim(),cm=PG.checkout.querySelector('.ck-cpm');
   if(BR&&BR.coupon){if(!cv){$i('ck-cpn').focus();return}const ab=e.target.closest('#ck-apply');ab.disabled=true;cm.classList.remove('ok');cm.textContent=t('جارٍ التحقق من الكوبون...','Checking the coupon...');
    BR.coupon(k,cv).then(r=>{ab.disabled=false;if(r.err){CP=null;cm.textContent=r.err;ckTot(c);return}CP={k,code:r.code,disc:r.disc};cm.classList.add('ok');cm.textContent=t(`تم تطبيق الكوبون ${r.code}: خصم ${usd(r.disc)}.`,`Coupon ${r.code} applied: ${usd(r.disc)} off.`);ckTot(c)});return}
   cv?PG.checkout.querySelector('.ck-cpm').textContent=t('الكوبون غير صالح أو منتهي. الكوبونات تتفعّل مع التشغيل الفعلي.','This coupon is not valid. Coupons go live with the real launch.'):$i('ck-cpn').focus();return}
  const b=e.target.closest('#ck-pay');if(!b||b.disabled)return;const cpc=CP&&CP.k===k?CP.code:'';b.disabled=true;b.innerHTML=`<span class="ck-spin" aria-hidden="true"></span>${t('جارٍ الدفع عبر أموال باي...','Paying with Amwal Pay...')}`;
  const okv=no2=>{body('checkout').innerHTML=`<div class="wrap ck-ok"><div class="ok-ic">${IC.chk}</div><h2>${t('تم الدفع بنجاح','Payment successful')}</h2><p>${t(`أصبحت مشتركاً في <b>${bd(c.t[0])}</b>. أرسلنا الفاتورة رقم <bdi>${no2}</bdi> إلى بريدك.`,`You are now enrolled in <b>${esc(c.t[1])}</b>. Invoice <bdi>${no2}</bdi> was sent to your email.`)}</p><div class="ck-oka"><a class="btn g" href="#learn/${k}">${IC.play}${t('ابدأ التعلم الآن','Start learning now')}</a><a class="btn o" href="#account">${t('اذهب إلى حسابي','Go to my account')}</a></div></div>`;PG.checkout.scrollTop=0;renderSec()};
  if(BR&&BR.buy){Promise.all([BR.buy(k,cpc),new Promise(r=>setTimeout(r,900))]).then(([r])=>{if(!r.err){okv(r.no);return}
    b.disabled=false;b.innerHTML=`${IC.lock}${t('ادفع','Pay')} ${usd(c.price-(CP&&CP.k===k?CP.disc:0))}`;let pe=PG.checkout.querySelector('.ck-perr');if(!pe){pe=document.createElement('p');pe.className='ck-perr';pe.setAttribute('role','alert');b.after(pe)}pe.textContent=r.err;
    if(r.out){ST.u=null;save();renderSec();history.replaceState(null,'','#login/'+k);route()}});return}
  setTimeout(()=>{const no='ETQ-'+String(10241+ST.inv.length);ST.own[k]={at:Date.now(),done:[],cert:null};ST.inv.unshift({no,k,amt:c.price,at:Date.now()});save();okv((ST.inv.find(v=>v.k===k)||{}).no||no)},1400)});
 /* learn */
 R.learn=(k,ix)=>{const c=BY[k];if(!c||c.soon)return false;if(!ST.u){history.replaceState(null,'','#login/'+k);return 'redo'}if(!owns(k)){history.replaceState(null,'','#course/'+k);return 'redo'}
  setBack('learn','#account',t('دوراتي','My courses'));const o=ST.own[k],ls=lessons(c);let i=ix==null?Math.min(ls.findIndex((_,x)=>!o.done.includes(x)),ls.length-1):Math.max(0,Math.min(+ix,ls.length-1));if(i<0)i=0;
  const cur=ls[i],p=prog(k),ex=isQz(cur.s,cur.tt),done=o.done.includes(i);o.last=Date.now();o.li=i;save();
  body('learn').innerHTML=`<div class="ln"><aside class="ln-side"><div class="ln-hd"><b>${esc(c.code)}</b><span>${p}% ${t('مكتمل','complete')}</span><u><i style="width:${p}%"></i></u></div>
   <div class="ln-list">${c.cur.map(([s,n],si)=>`<details${si===cur.si?' open':''}><summary dir="auto"><b dir="ltr">${esc(s)}</b><span>${ls.filter((x,xi)=>x.si===si&&o.done.includes(xi)).length}/${n}</span></summary><ol>${ls.map((x,xi)=>x.si!==si?'':`<li><a dir="auto" href="#learn/${k}/${xi}"${xi===i?' aria-current="true"':''} class="${o.done.includes(xi)?'dn':''}">${o.done.includes(xi)?IC.chk:isQz(s,x.tt)?IC.quiz:IC.vid}<span>${lTitle(x)}</span></a></li>`).join('')}</ol></details>`).join('')}</div></aside>
   <div class="ln-main"><div class="ln-video${ex?' isq':''}">${ex?`<div class="qz" id="qz"></div>`:`<img src="${c.img&&!c.cimg2?`img/courses/${c.wide||c.img}.webp`:cover(c)}" alt=""><button type="button" class="ln-play" aria-label="${t('تشغيل الدرس','Play lesson')}">${IC.play}</button><span class="ln-wm">${esc(ST.u.e)}</span>`}</div>
    <div class="ln-bar"><div><span class="muted"><bdi dir="ltr">${esc(cur.s)}</bdi> · ${t('الدرس','Lesson')} ${cur.j+1} ${t('من','of')} ${cur.n}</span><h2>${cur.tt?`<bdi dir="ltr">${esc(cur.tt)}</bdi>`:`${t('الدرس','Lesson')} ${cur.j+1}`}</h2></div>
     <div class="ln-acts">${i>0?`<a class="btn o" href="#learn/${k}/${i-1}">${t('السابق','Previous')}</a>`:''}<button type="button" class="btn g" id="ln-done" data-i="${i}">${done?t('الدرس التالي','Next lesson'):t('أكملت، التالي','Mark complete, next')}</button></div></div>
    <p class="ln-msg muted" role="status"></p>
    ${HK.learn?HK.learn(k,i,cur):''}</div></div>`;
  PG.learn.dataset.i=i;return true};
 const finish=k=>{const o=ST.own[k];if(o.done.length>=BY[k].lec&&!o.cert){o.cert=BR&&BR.remote?{no:'…',at:Date.now(),wait:1}:{no:'ETQ-'+String(new Date().getFullYear()).slice(2)+'-'+String(401+Object.values(ST.own).filter(x=>x.cert).length).padStart(4,'0'),at:Date.now()}}};
 PG.learn.addEventListener('click',e=>{const k=PG.learn.dataset.k,o=ST.own[k];if(!o)return;
  if(e.target.closest('.ln-play')){PG.learn.querySelector('.ln-msg').textContent=t('مشغّل الفيديو المحمي (Vimeo) يتفعّل مع التشغيل الفعلي.','The protected video player (Vimeo) goes live with the real launch.');return}
  const a=e.target.closest('.ln-list a,.ln-acts a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));route();return}
  if(e.target.closest('#ln-all')){o.done=lessons(BY[k]).map((_,x)=>x);finish(k);save();history.replaceState(null,'','#cert/'+k);route();return}
  const b=e.target.closest('#ln-done');if(!b)return;const i=+b.dataset.i;if(!o.done.includes(i))o.done.push(i);finish(k);save();
  if(o.cert&&o.done.length>=BY[k].lec&&i===BY[k].lec-1){history.replaceState(null,'','#cert/'+k);route();return}
  history.replaceState(null,'',`#learn/${k}/${Math.min(i+1,BY[k].lec-1)}`);route()});
 /* certificate */
 R.cert=k=>{const c=BY[k],o=ST.own[k];if(!c||!o||!o.cert||!ST.u){history.replaceState(null,'','#account/certs');return 'redo'}setBack('cert','#account/certs',t('شهاداتي','My certificates'));
  if(HK.cert){const h=HK.cert(k,c,o);if(h){body('cert').innerHTML=h;return true}}
  body('cert').innerHTML=`<div class="wrap ct"><div class="ct-paper"><img class="ct-logo" src="img/logo-gold.webp" alt="إتقان"><p class="ct-k">${t('شهادة إتمام','Certificate of completion')}</p><p>${t('تشهد إتقان للاستشارات وإدارة المشاريع والتدريب بأن','Ettqan Consulting, Project Management and Training certifies that')}</p><h2>${esc(ST.u.n)}</h2><p>${t('أتمّ بنجاح','has successfully completed')}</p><h3>${bd(c.t[L()])}</h3><p class="muted">${c.h} ${t('ساعة تدريبية','training hours')} · ${dts(o.cert.at)}</p>
   <div class="ct-foot"><div><b>${t('رقم الشهادة','Certificate no.')}</b><bdi>${esc(o.cert.no)}</bdi></div><div><b>${t('التحقق','Verify')}</b><a href="#verify/${esc(o.cert.no)}"><bdi>ettqan.com/verify</bdi></a></div></div></div>
   <div class="ct-acts"><button type="button" class="btn g" id="ct-print">${IC.print}${t('اطبع أو احفظ PDF','Print or save PDF')}</button><a class="btn o" href="#course/${k}">${t('قيّم الدورة','Review the course')}</a></div><p class="ln-msg muted" role="status"></p></div>`;return true};
 PG.cert.addEventListener('click',e=>{if(e.target.closest('#ct-print')){certPrep();try{print()}catch(x){}setTimeout(certDone,1000);PG.cert.querySelector('.ln-msg').textContent=t('إذا ما ظهرت نافذة الطباعة، افتح الصفحة في المتصفح مباشرة.','If no print window opened, open the page directly in your browser.')}});
 /* account */
 R.account=tab=>{if(!ST.u){history.replaceState(null,'','#login');return 'redo'}const XT=HK.tabs?HK.tabs():[];tab=['home','courses','plan','certs','invoices','profile',...XT.map(x=>x[0])].includes(tab)?tab:'home';setBack('account','#top',t('العودة إلى الموقع','Back to the site'));
  const l=L(),mine=Object.keys(ST.own).filter(k=>BY[k]),certs=mine.filter(k=>ST.own[k].cert);
  const T=[['home',IC.home,t('الرئيسية','Overview')],['courses',IC.grid,t('دوراتي','My courses'),mine.length],['plan',IC.cal,t('جدول المذاكرة','Study plan')],['certs',IC.award,t('شهاداتي','Certificates'),certs.length],['invoices',IC.inv,t('الفواتير','Invoices'),ST.inv.length],...XT,['profile',IC.user,t('الملف الشخصي','Profile')]];
  let main='';
  if(tab==='courses')main=mine.length?`<ul class="ac-courses">${mine.map(k=>{const c=BY[k],p=prog(k);return `<li><img src="${cover(c)}" alt=""><div><h3>${bd(c.t[l])}</h3><div class="cp-pbar"><span>${p===100?t('مكتملة','Completed'):t('التقدم','Progress')}</span><b>${p}%</b><u><i style="width:${p}%"></i></u></div><div class="ac-a"><a class="btn g" href="#learn/${k}">${p?t('تابع','Continue'):t('ابدأ','Start')}</a>${ST.own[k].cert?`<a class="btn o" href="#cert/${k}">${t('الشهادة','Certificate')}</a>`:''}</div></div></li>`}).join('')}</ul>`:`<div class="ac-empty">${IC.book}<p>${t('ما عندك دورات للحين. اختر دورتك الأولى وابدأ اليوم.','No courses yet. Pick your first course and start today.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  if(tab==='home')main=acHome(mine);if(tab==='plan')main=acPlan(mine);if(HK.acc&&HK.acc[tab])main=HK.acc[tab]();
  if(tab==='certs')main=certs.length?`<ul class="ac-certs">${certs.map(k=>`<li>${IC.award}<div><b>${bd(BY[k].t[l])}</b><span><bdi>${esc(ST.own[k].cert.no)}</bdi> · ${dts(ST.own[k].cert.at)}</span></div><a class="btn o" href="#cert/${k}">${t('عرض','View')}</a><a class="btn o" href="#verify/${esc(ST.own[k].cert.no)}">${t('رابط التحقق','Verify link')}</a></li>`).join('')}</ul>`:`<div class="ac-empty">${IC.award}<p>${t('تظهر شهاداتك هنا بعد إتمام كل دروس الدورة.','Your certificates appear here once you finish all lessons of a course.')}</p></div>`;
  if(tab==='invoices')main=ST.inv.length?`<div class="ac-tw"><table class="ac-inv"><thead><tr><th>${t('رقم الفاتورة','Invoice')}</th><th>${t('الدورة','Course')}</th><th>${t('التاريخ','Date')}</th><th>${t('المبلغ','Amount')}</th><th>${t('الحالة','Status')}</th></tr></thead><tbody>${ST.inv.map(v=>`<tr><td><bdi>${esc(v.no)}</bdi></td><td><bdi>${esc(BY[v.k]?.code||v.k)}</bdi></td><td>${dts(v.at)}</td><td>${usd(v.amt)}<small class="omr">${omr3(v.amt)}</small></td><td>${v.st==='refund'?`<span class="rf">${t('مستردة','Refunded')}</span>`:`<span class="ok">${t('مدفوعة','Paid')}</span>`}</td></tr>`).join('')}</tbody></table></div>`:`<div class="ac-empty">${IC.inv}<p>${t('ما فيه فواتير للحين.','No invoices yet.')}</p></div>`;
  if(tab==='profile')main=`<form class="ac-prof" id="ac-prof" novalidate><div class="ap-pic"><i aria-hidden="true">${avi()}</i><div><b>${t('الصورة الشخصية','Profile photo')}</b><span class="muted">${t('صورة مربعة واضحة لوجهك، بحد أقصى 5 ميجابايت.','A clear square photo of your face, up to 5 MB.')}</span><div class="ac-a"><label class="btn o ap-up"><input type="file" id="ap-pic" accept="image/png,image/jpeg,image/webp">${ST.u.pic?t('غيّر الصورة','Change photo'):t('ارفع صورة','Upload photo')}</label>${ST.u.pic?`<button type="button" class="btn o" id="ap-rm">${t('احذف الصورة','Remove photo')}</button>`:''}</div><span class="err" id="ap-err" role="alert"></span></div></div><div class="fld"><label for="ap-n">${t('الاسم الكامل (كما يظهر في الشهادة)','Full name (as on your certificate)')}</label><input id="ap-n" name="n" value="${esc(ST.u.n)}" autocomplete="name"><span class="err"></span></div><div class="fld"><label for="ap-e">${t('البريد الإلكتروني','Email')}</label><input id="ap-e" name="e" type="email" dir="ltr" value="${esc(ST.u.e)}"${BR&&BR.remote?` readonly aria-describedby="ap-eh"`:''}>${BR&&BR.remote?`<small class="muted" id="ap-eh">${t('لتغيير البريد تواصل معنا.','To change your email, contact us.')}</small>`:''}<span class="err"></span></div><div class="fld"><label for="ap-ph">${t('رقم الهاتف','Phone')}</label><div class="ph"><span>+968</span><input id="ap-ph" name="ph" type="tel" value="${esc(ST.u.ph||'')}"></div><span class="err"></span></div><div class="lg-msg" role="status" hidden></div><div class="ac-a"><button class="btn g" type="submit">${t('حفظ التغييرات','Save changes')}</button><button type="button" class="btn o" id="ac-out">${IC.out}${t('تسجيل الخروج','Sign out')}</button></div></form>`;
  body('account').innerHTML=`<div class="wrap ac"><div class="ac-hd"><i aria-hidden="true">${avi()}</i><div><h2>${t('أهلاً','Hello')} ${esc(first(ST.u.n))}</h2><p class="muted">${t('واصل رحلتك، كل درس يقرّبك من شهادتك.','Keep going. Every lesson brings you closer to your certificate.')}</p></div></div>
   <div class="ac-grid"><nav class="ac-nav" aria-label="${t('حسابي','My account')}">${T.map(([id,ic,x,n])=>`<a href="#account/${id}"${id===tab?' aria-current="page"':''}>${ic}<span>${x}</span>${n!=null?`<em>${n}</em>`:''}</a>`).join('')}</nav><div class="ac-main">${main}</div></div></div>`;
  PG.account.dataset.tab=tab;return true};
 PG.account.addEventListener('click',e=>{const a=e.target.closest('.ac-nav a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));route();return}
  if(e.target.closest('#ac-out')){ST.u=null;save();renderSec();history.replaceState(null,'','#top');route()}});
 PG.account.addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل.','Enter your full name.'):'');ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً صحيحاً.','Enter a valid email.'):'')&&ok;ok=setErr(f.ph,f.ph.value&&!PH.test(f.ph.value.replace(/\D/g,''))?t('رقم عماني من 8 أرقام.','An 8-digit Omani number.'):'')&&ok;if(!ok)return;
  ST.u={...ST.u,n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,'')};ST.prev=ST.u;save();const m=f.querySelector('.lg-msg');m.hidden=false;m.innerHTML=IC.chk+`<span>${t('تم حفظ بياناتك.','Your details were saved.')}</span>`;PG.account.querySelector('.ac-hd h2').textContent=t('أهلاً ','Hello ')+first(ST.u.n)});
 /* ---------- login / signup ---------- */
 const lp=PG.login;let lCtx=null;
 const tab=up=>{$i('lg-tin').setAttribute('aria-selected',!up);$i('lg-tup').setAttribute('aria-selected',up);$i('lg-in').hidden=up;$i('lg-up').hidden=!up};
 const ctx=()=>{const c=lCtx&&BY[lCtx],box=$i('lg-ctx');box.hidden=!c||c.soon;if(c&&!c.soon)box.innerHTML=`<img src="${badge(c.k)}" alt="" width="40" height="40"><span>${t(`سجّل دخولك أو أنشئ حساباً لإكمال شراء <b>${bd(c.t[0])}</b> بسعر ${usd(c.price)}.`,`Sign in or create an account to buy <b>${esc(c.t[1])}</b> for ${usd(c.price)}.`)}</span>`};
 R.login=(k,up)=>{if(ST.u){history.replaceState(null,'',k&&BY[k]&&!BY[k].soon?'#checkout/'+k:'#account');return 'redo'}lCtx=k&&BY[k]?k:null;ctx();tab(up);lp.querySelectorAll('.lg-msg').forEach(m=>m.hidden=true);return true};
 lp.querySelector('.lg-back').addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',lCtx?'#course/'+lCtx:'#top');route()});
 lp.addEventListener('click',e=>{const a=e.target.closest('.lg-alt a');if(a){e.preventDefault();history.replaceState(null,'',a.getAttribute('href')+(lCtx?'/'+lCtx:''));route()}});
 $i('lg-tin').addEventListener('click',()=>{history.replaceState(null,'','#login'+(lCtx?'/'+lCtx:''));route()});
 $i('lg-tup').addEventListener('click',()=>{history.replaceState(null,'','#signup'+(lCtx?'/'+lCtx:''));route()});
 lp.querySelector('.lg-tabs').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const up=$i('lg-tup').getAttribute('aria-selected')!=='true';const b=up?$i('lg-tup'):$i('lg-tin');b.click();b.focus()}});
 lp.querySelectorAll('.eye').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling,s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-label',s?t('إخفاء كلمة المرور','Hide password'):t('إظهار كلمة المرور','Show password'))}));
 $i('lg-forgot').addEventListener('click',e=>{e.preventDefault();fpOpen()});
 const busyBtn=(f,on)=>{const b=f.querySelector('button[type=submit]');if(!b)return;b.disabled=on;b.setAttribute('aria-busy',on);if(on){b.dataset.tx=b.innerHTML;b.innerHTML='<span class="ck-spin" aria-hidden="true"></span>'+t('لحظة...','One moment...')}else if(b.dataset.tx!=null){b.innerHTML=b.dataset.tx;delete b.dataset.tx}};
 const setErr=(inp,msg)=>{const f=inp.closest('.fld');f.classList.toggle('bad',!!msg);f.querySelector('.err').textContent=msg||'';inp.setAttribute('aria-invalid',!!msg);return !msg};
 const EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,PH=/^[79]\d{7}$/;
 const signed=()=>{save();renderSec();history.replaceState(null,'',lCtx&&BY[lCtx]&&!BY[lCtx].soon?'#checkout/'+lCtx:'#account');route()};
 $i('lg-in').addEventListener('submit',e=>{e.preventDefault();const f=e.target,em=f.e.value.trim(),pw=f.p.value,digits=em.replace(/\D/g,'').slice(-8);
  let ok=setErr(f.e,!em?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(em)&&!PH.test(digits)?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):''));
  ok=setErr(f.p,!pw?t('أدخل كلمة المرور.','Enter your password.'):'')&&ok;if(!ok){f.querySelector('[aria-invalid=true]').focus();return}
  
  if(BR){const go=r=>{if(!r)return false;if(r.err){const i=r.f==='p'?f.p:f.e;setErr(i,r.err);i.focus();return true}if(r.u){if(!r.st)ST={u:r.u,prev:r.u,own:{},inv:[],plan:(ST.prev&&ST.prev.e===r.u.e&&ST.plan)||{}};f.reset();signed();return true}return false};const r=BR.login(em,digits,pw);if(r&&r.then){busyBtn(f,true);r.then(x=>{busyBtn(f,false);go(x)},()=>busyBtn(f,false));return}if(go(r))return}
  const prev=ST.prev&&(ST.prev.e===em||ST.prev.ph===digits)?ST.prev:null;
  ST.u=prev||{n:EM.test(em)?em.split('@')[0].replace(/[._-]+/g,' '):t('طالب إتقان','Ettqan learner'),e:EM.test(em)?em:'',ph:EM.test(em)?'':digits};f.reset();signed()});
 $i('lg-up').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;
  ok=setErr(f.n,f.n.value.trim().split(/\s+/).length<2?t('اكتب اسمك الكامل (الاسم الأول واسم العائلة على الأقل).','Enter your full name (first and last name at least).'):'')&&ok;
  ok=setErr(f.e,!EM.test(f.e.value.trim())?t('أدخل بريداً إلكترونياً صحيحاً.','Enter a valid email address.'):'')&&ok;
  ok=setErr(f.ph,!PH.test(f.ph.value.replace(/\D/g,''))?t('أدخل رقماً عمانياً من 8 أرقام يبدأ بـ 7 أو 9.','Enter an 8-digit Omani number starting with 7 or 9.'):'')&&ok;
  ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;
  const tm=f.t.closest('label');tm.classList.toggle('bad',!f.t.checked);ok=f.t.checked&&ok;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.t).focus();return}
  const fin=sid=>{ST.u={n:f.n.value.trim(),e:f.e.value.trim(),ph:f.ph.value.replace(/\D/g,''),...(sid?{sid}:{})};ST.prev=ST.u;f.reset();signed()};
  if(BR){const go=r=>{if(!r)return;if(r.err){const i=r.f==='ph'?f.ph:r.f==='p'?f.p:f.e;setErr(i,r.err);i.focus();return}if(r.st){f.reset();signed();return}fin(r.sid)};const r=BR.signup(f.n.value.trim(),f.e.value.trim(),f.ph.value.replace(/\D/g,''),f.p.value);if(r&&r.then){busyBtn(f,true);r.then(x=>{busyBtn(f,false);go(x)},()=>busyBtn(f,false))}else go(r);return}
  fin()});
 lp.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(i.closest('.fld.bad'))setErr(i,'');if(i.name==='t')i.closest('label').classList.remove('bad')}));
 /* ---------- account: overview, study plan, exams ---------- */
 const DAY=864e5,WD=[['الأحد','Sun'],['الاثنين','Mon'],['الثلاثاء','Tue'],['الأربعاء','Wed'],['الخميس','Thu'],['الجمعة','Fri'],['السبت','Sat']];
 const iso=d=>{const x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
 const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
 const dshort=d=>new Date(d).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
 const nextLesson=k=>{const c=BY[k],o=ST.own[k],ls=lessons(c);if(o.li!=null&&!o.done.includes(o.li))return o.li;const n=ls.findIndex((_,i)=>!o.done.includes(i));return n<0?ls.length-1:n};
 /* next live session: Sunday and Tuesday 8:30 PM Muscat (16:30 UTC) */
 const nextLive=c=>{if(!c.sch||!c.sch.wd)return null;const now=Date.now(),b=new Date();for(let i=0;i<9;i++){const d=Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()+i,c.sch.hm[0]-4,c.sch.hm[1]);if(d>now&&c.sch.wd.includes(new Date(d).getUTCDay()))return d}return null};
 const liveTxt=d=>new Date(d).toLocaleString(EN()?'en-GB':'ar-OM-u-nu-latn',{timeZone:'Asia/Muscat',weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'});
 const acHome=mine=>{if(!mine.length)return `<div class="ac-empty">${IC.book}<p>${t('ما عندك دورات للحين. اختر دورتك الأولى وابدأ اليوم.','No courses yet. Pick your first course and start today.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  const l=L(),act=mine.filter(k=>prog(k)<100),k=(act.length?act:mine).slice().sort((a,b)=>(ST.own[b].last||ST.own[b].at||0)-(ST.own[a].last||ST.own[a].at||0))[0],c=BY[k],p=prog(k),ni=nextLesson(k),nx=lessons(c)[ni];
  const cont=`<section class="ah-cont"><img src="${cover(c)}" alt=""><div class="ah-in"><span class="ah-k">${p?t('تابع من حيث وقفت','Pick up where you left off'):t('ابدأ دورتك','Start your course')}</span><h3>${bd(c.t[l])}</h3>
   <p class="ah-next" dir="auto">${isQz(nx.s,nx.tt)?IC.quiz:IC.vid}<span>${lTitle(nx)}</span><small><bdi dir="ltr">${esc(nx.s)}</bdi></small></p>
   <div class="cp-pbar"><span>${t('التقدم','Progress')}</span><b>${p}%</b><u><i style="width:${p}%"></i></u></div>
   <div class="ac-a"><a class="btn g" href="#learn/${k}/${ni}">${IC.play}${p?t('تابع الدرس','Continue lesson'):t('ابدأ أول درس','Start first lesson')}</a><a class="btn o" href="#course/${k}">${t('صفحة الدورة','Course page')}</a></div></div></section>`;
  const lv=mine.map(x=>[x,nextLive(BY[x])]).filter(x=>x[1]).sort((a,b)=>a[1]-b[1])[0];
  const live=lv?`<section class="ah-card ah-live"><h3>${IC.live}${t('الجلسة المباشرة القادمة','Next live session')}</h3><p class="ah-when">${esc(liveTxt(lv[1]))}</p><p class="muted">${t('بتوقيت مسقط','Muscat time')} · <bdi>${esc(BY[lv[0]].code)}</bdi> · Zoom</p><button type="button" class="btn o" disabled>${t('رابط الجلسة','Session link')}</button><small class="muted">${t('يظهر الرابط هنا قبل الجلسة بـ 15 دقيقة.','The link shows here 15 minutes before the session.')}</small></section>`
   :`<section class="ah-card ah-live"><h3>${IC.live}${t('الجلسات المباشرة','Live sessions')}</h3><p class="muted">${t('دوراتك الحالية مسجّلة، تقدر تتابعها في أي وقت يناسبك.','Your current courses are recorded. Learn at any time that suits you.')}</p></section>`;
  const pk=mine.find(x=>ST.plan&&ST.plan[x]);let today;
  if(pk){const sc=planSched(pk),td=iso(Date.now()),row=sc&&sc.rows.find(r=>r.d===td),nr=sc&&sc.rows.find(r=>r.d>td);
   today=`<section class="ah-card"><h3>${IC.cal}${t('مذاكرة اليوم','Today\'s study')}</h3>${row?`<ul class="ah-today">${row.items.map(i=>{const x=sc.ls[i],dn=ST.own[pk].done.includes(i);return `<li dir="auto" class="${dn?'dn':''}">${dn?IC.chk:isQz(x.s,x.tt)?IC.quiz:IC.vid}<a href="#learn/${pk}/${i}">${lTitle(x)}</a></li>`}).join('')}</ul>`:`<p class="muted">${t('ما عندك مذاكرة اليوم.','No study planned for today.')}${nr?` ${t('موعدك القادم','Next session')}: ${esc(dshort(fromIso(nr.d)))}.`:''}</p>`}<a class="lnk" href="#account/plan">${t('اعرض الجدول كامل','See the full plan')}</a></section>`}
  else today=`<section class="ah-card"><h3>${IC.cal}${t('جدول المذاكرة','Study plan')}</h3><p class="muted">${t('حدد موعد اختبارك وأيام مذاكرتك، ونوزّع لك الدروس على الأيام.','Set your exam date and study days, and we spread the lessons across them.')}</p><a class="btn o" href="#account/plan">${t('سوِّ جدولك','Create your plan')}</a></section>`;
  return cont+`<div class="ah-row">${live}${today}</div>`};
 /* study plan (temporary version until the final template) */
 let planK=null,planEdit=false;
 const avgMin=c=>c.h*60/c.lec;
 const planSched=k=>{const p=ST.plan&&ST.plan[k],c=BY[k];if(!p||!c)return null;const ls=lessons(c),dates=[];
  for(let d=fromIso(p.start);d<fromIso(p.exam);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1))if(p.days.includes(d.getDay()))dates.push(iso(d));
  if(!dates.length)return {ls,rows:[],short:true};const cap=Math.max(1,Math.floor(p.mins/avgMin(c))),need=Math.ceil(ls.length/dates.length),per=Math.max(cap,need);
  const rows=[];for(let i=0;i<dates.length&&i*per<ls.length;i++)rows.push({d:dates[i],items:Array.from({length:Math.min(per,ls.length-i*per)},(_,j)=>i*per+j)});
  return {ls,rows,short:need>cap,per}};
 const planStat=(k,sc)=>{const o=ST.own[k],td=iso(Date.now()),due=sc.rows.filter(r=>r.d<td).flatMap(r=>r.items).filter(i=>!o.done.includes(i)).length;
  if(o.done.length>=sc.ls.length)return ['done',t('أنهيت الخطة','Plan finished')];if(!due)return ['ok',t('على المسار','On track')];return [due>3?'late':'slip',`${due>3?t('متأخر','Behind'):t('متأخر قليلاً','Slightly behind')} · ${due} ${t('دروس','lessons')}`]};
 const planForm=(k,p)=>{const d0=p||{start:iso(Date.now()),exam:iso(Date.now()+42*DAY),days:[0,2,4],mins:60};
  return `<form class="pl-form" id="pl-form" novalidate data-k="${k}"><h3>${p?t('عدّل جدولك','Edit your plan'):t('جدول مذاكرة جديد','New study plan')}</h3>
   <div class="pl-g"><div class="fld"><label for="pl-s">${t('أبدأ من','Start on')}</label><input id="pl-s" name="start" type="date" value="${d0.start}"><span class="err"></span></div>
   <div class="fld"><label for="pl-e">${t('موعد الاختبار','Exam date')}</label><input id="pl-e" name="exam" type="date" value="${d0.exam}"><span class="err"></span></div>
   <div class="fld"><label for="pl-m">${t('دقائق المذاكرة في اليوم','Study minutes a day')}</label><input id="pl-m" name="mins" type="number" min="15" max="480" step="5" value="${d0.mins}" dir="ltr"><span class="err"></span></div></div>
   <fieldset class="fld pl-days"><legend>${t('أيام المذاكرة','Study days')}</legend><div>${WD.map((w,i)=>`<label><input type="checkbox" name="d" value="${i}"${d0.days.includes(i)?' checked':''}><span>${w[L()]}</span></label>`).join('')}</div><span class="err"></span></fieldset>
   <div class="ac-a"><button class="btn g" type="submit">${p?t('حفظ وإعادة التوزيع','Save and redistribute'):t('سوِّ الجدول','Create plan')}</button>${p?`<button type="button" class="btn o" id="pl-cancel">${t('إلغاء','Cancel')}</button>`:''}</div></form>`};
 const acPlan=mine=>{if(!mine.length)return `<div class="ac-empty">${IC.cal}<p>${t('جدول المذاكرة يظهر بعد اشتراكك في دورة.','Your study plan appears once you enroll in a course.')}</p><a class="btn g" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`;
  if(!planK||!mine.includes(planK))planK=mine[0];const k=planK,c=BY[k],p=ST.plan&&ST.plan[k],l=L();
  const pick=mine.length>1?`<div class="ap-tabs" role="tablist">${mine.map(x=>`<button type="button" role="tab" data-k="${x}" aria-selected="${x===k}"><bdi>${esc(BY[x].code)}</bdi></button>`).join('')}</div>`:'';
  if(!p||planEdit)return pick+planForm(k,p);
  const sc=planSched(k),o=ST.own[k],td=iso(Date.now()),[st,stT]=planStat(k,sc),left=Math.ceil((fromIso(p.exam)-fromIso(td))/DAY);
  const out=planCal(k,p,sc,o,td);
  return pick+`<section class="pl-hd"><div><h3>${bd(c.t[l])}</h3><p class="muted">${t('الاختبار','Exam')} ${esc(dts(fromIso(p.exam)))} · ${p.mins} ${t('دقيقة يومياً','min a day')} · ${p.days.map(i=>WD[i][l]).join(t('، ',', '))}</p></div><span class="pl-st ${st}">${stT}</span>
   <div class="cp-pbar"><span>${left>0?`${t('باقي','')} ${left} ${t('يوم على الاختبار','days to the exam')}`:t('موعد الاختبار وصل','Exam date reached')}</span><b>${prog(k)}%</b><u><i style="width:${prog(k)}%"></i></u></div>
   ${sc.short?`<p class="pl-warn">${t(`الوقت المحدد ما يكفي لكل الدروس، فوزّعنا ${sc.per} دروس في اليوم. زِد أيام المذاكرة أو الدقائق إذا تبي يوم أخف.`,`Your time does not cover every lesson, so the plan uses ${sc.per} lessons a day. Add study days or minutes for lighter days.`)}</p>`:''}
   <div class="ac-a"><button type="button" class="btn o" id="pl-edit">${t('عدّل الجدول','Edit plan')}</button><button type="button" class="btn o" id="pl-del">${t('احذف الجدول','Delete plan')}</button></div></section>
   ${sc.rows.length?out:`<p class="muted pl-none">${t('ما فيه أيام مذاكرة بين البداية وموعد الاختبار.','No study days between the start and the exam date.')}</p>`}`};

 let calM=null,calD=null;
 const planCal=(k,p,sc,o,td)=>{const by={};sc.rows.forEach(r=>by[r.d]=r.items);
  const first=sc.rows[0].d,last=sc.rows[sc.rows.length-1].d;
  if(!calM||calM.k!==k){const base=td<first?first:(td>p.exam?last:td),b=fromIso(base);calM={k,y:b.getFullYear(),m:b.getMonth()};calD=by[td]?td:(sc.rows.find(r=>r.d>=td)||sc.rows[sc.rows.length-1]).d}
  const m0=new Date(calM.y,calM.m,1),dim=new Date(calM.y,calM.m+1,0).getDate(),lead=m0.getDay(),l=L();
  const minM=fromIso(p.start),maxM=fromIso(p.exam),canP=new Date(calM.y,calM.m,0)>=new Date(minM.getFullYear(),minM.getMonth(),1),canN=new Date(calM.y,calM.m+1,1)<=maxM;
  let cells='';for(let i=0;i<lead;i++)cells+='<div class="cl-x" aria-hidden="true"></div>';
  for(let d=1;d<=dim;d++){const ds=iso(new Date(calM.y,calM.m,d)),it=by[ds],ex=ds===p.exam,dn=it&&it.every(i=>o.done.includes(i)),nd=it?it.filter(i=>o.done.includes(i)).length:0;
   const cls=['cl-d',it?'has':'',ds===td?'td':'',ds<td?'past':'',dn?'dn':'',it&&ds<td&&!dn?'late':'',ex?'ex':'',ds===calD?'sel':''].filter(Boolean).join(' ');
   const lab=`${dshort(new Date(calM.y,calM.m,d))}${it?` · ${it.length} ${t('دروس','lessons')}`:''}${ex?' · '+t('موعد الاختبار','Exam date'):''}`;
   cells+=it||ex?`<button type="button" class="${cls}" data-d="${ds}" aria-label="${esc(lab)}" aria-pressed="${ds===calD}"><b>${d}</b>${ex?`<em>${t('الاختبار','Exam')}</em>`:`<span class="cl-n">${nd}/${it.length}</span><i class="cl-bar"><u style="width:${nd/it.length*100}%"></u></i>`}</button>`:`<div class="${cls}"><b>${d}</b></div>`}
  const mt=m0.toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{month:'long',year:'numeric'});
  const sel=by[calD],sd=calD&&fromIso(calD);
  const day=sel?`<section class="cl-day"><h4>${esc(dshort(sd))}${calD===td?`<em>${t('اليوم','Today')}</em>`:''}</h4><ul>${sel.map(i=>{const x=sc.ls[i],d2=o.done.includes(i);return `<li dir="auto" class="${d2?'dn':''}">${d2?IC.chk:isQz(x.s,x.tt)?IC.quiz:IC.vid}<a href="#learn/${k}/${i}">${lTitle(x)}</a><small><bdi dir="ltr">${esc(x.s)}</bdi></small></li>`}).join('')}</ul></section>`
   :calD===p.exam?`<section class="cl-day"><h4>${esc(dshort(sd))}</h4><p class="muted">${t('يوم الاختبار، بالتوفيق.','Exam day. Good luck.')}</p></section>`:'';
  return `<div class="cl"><div class="cl-hd"><button type="button" class="cl-nav" data-cm="-1"${canP?'':' disabled'} aria-label="${t('الشهر السابق','Previous month')}">${IC.arr}</button><h4>${esc(mt)}</h4><button type="button" class="cl-nav nx" data-cm="1"${canN?'':' disabled'} aria-label="${t('الشهر التالي','Next month')}">${IC.arr}</button></div>
   <div class="cl-wd">${WD.map(w=>`<span>${w[l]}</span>`).join('')}</div><div class="cl-g">${cells}</div>
   <div class="cl-lg"><span class="k td">${t('اليوم','Today')}</span><span class="k dn">${t('مكتمل','Done')}</span><span class="k late">${t('متأخر','Behind')}</span><span class="k ex">${t('الاختبار','Exam')}</span></div></div>${day}`};
 PG.account.addEventListener('click',e=>{const n=e.target.closest('[data-cm]');if(n&&calM){const d=new Date(calM.y,calM.m+ +n.dataset.cm,1);calM.y=d.getFullYear();calM.m=d.getMonth();R.account('plan');PG.account.querySelector(`[data-cm="${n.dataset.cm}"]`)?.focus();return}
  const c=e.target.closest('.cl-d[data-d]');if(c){calD=c.dataset.d;R.account('plan');PG.account.querySelector(`.cl-d[data-d="${calD}"]`)?.focus()}});
 PG.account.addEventListener('click',e=>{const tb=e.target.closest('.ap-tabs button');if(tb){planK=tb.dataset.k;planEdit=false;calM=null;R.account('plan');return}
  if(e.target.closest('#pl-edit')){planEdit=true;R.account('plan');$i('pl-s')?.focus();return}
  if(e.target.closest('#pl-cancel')){planEdit=false;R.account('plan');return}
  const del=e.target.closest('#pl-del');if(del){if(del.dataset.sure){delete ST.plan[planK];save();planEdit=false;R.account('plan')}else{del.dataset.sure=1;del.textContent=t('اضغط مرة ثانية للتأكيد','Press again to confirm');del.classList.add('warn')}}});
 PG.account.addEventListener('submit',e=>{const f=e.target;if(f.id!=='pl-form')return;e.preventDefault();e.stopImmediatePropagation();
  const ds=[...f.querySelectorAll('input[name=d]:checked')].map(x=>+x.value),s0=f.start.value,e0=f.exam.value,m=+f.mins.value;let ok=true;
  ok=setErr(f.start,!s0?t('اختر تاريخ البداية.','Pick a start date.'):'')&&ok;
  ok=setErr(f.exam,!e0?t('اختر موعد الاختبار.','Pick the exam date.'):(s0&&fromIso(e0)-fromIso(s0)<7*DAY?t('خلّ أسبوع على الأقل بين البداية والاختبار.','Leave at least a week before the exam.'):''))&&ok;
  ok=setErr(f.mins,!(m>=15&&m<=480)?t('من 15 إلى 480 دقيقة.','Between 15 and 480 minutes.'):'')&&ok;
  const fs=f.querySelector('.pl-days');fs.classList.toggle('bad',!ds.length);fs.querySelector('.err').textContent=ds.length?'':t('اختر يوماً واحداً على الأقل.','Pick at least one day.');ok=ds.length&&ok;
  if(!ok){(f.querySelector('[aria-invalid=true]')||f.querySelector('input[name=d]')).focus();return}
  ST.plan=ST.plan||{};ST.plan[f.dataset.k]={start:s0,exam:e0,days:ds.sort(),mins:m};save();planEdit=false;calM=null;R.account('plan')},true);
 const acExams=mine=>{const rows=mine.flatMap(k=>lessons(BY[k]).map((x,i)=>({k,i,x})).filter(r=>isQz(r.x.s,r.x.tt)));
  if(!rows.length)return `<div class="ac-empty">${IC.quiz}<p>${mine.length?t('دوراتك الحالية ما فيها اختبارات.','Your current courses have no exams.'):t('الاختبارات التجريبية تظهر بعد اشتراكك في دورة.','Practice exams appear once you enroll in a course.')}</p></div>`;
  const by={};rows.forEach(r=>(by[r.k]=by[r.k]||[]).push(r));
  return `<p class="muted ex-intro">${t('اختبارات تدريبية بنمط الاختبار الدولي. درجة النجاح 70%، وتقدر تعيد أي اختبار.','Exam-style practice tests. The pass mark is 70%, and you can retake any test.')}</p>`+Object.entries(by).map(([k,rs])=>`<section class="ex-c"><h3><bdi>${esc(BY[k].code)}</bdi><span class="muted">${rs.length} ${t('اختبار','tests')}</span></h3><ul>${rs.map(r=>{const sc=(ST.own[k].qz||{})[r.i];return `<li>${IC.quiz}<div><b><bdi dir="ltr">${esc(r.x.tt||r.x.s)}</bdi></b><span class="muted"><bdi dir="ltr">${esc(r.x.s)}</bdi></span></div>${sc!=null?`<span class="ex-sc ${sc>=70?'ok':'no'}">${sc}%</span>`:`<span class="ex-sc">${t('لم يُحل','Not taken')}</span>`}<a class="btn o" href="#learn/${k}/${r.i}">${sc!=null?t('أعد','Retake'):t('ابدأ','Start')}</a></li>`}).join('')}</ul></section>`).join('')};
 /* ---------- practice quiz player (sample questions for the demo) ---------- */
 const QB0=[
  {q:'A team member has missed several deadlines in a row. What should the project manager do first?',qa:'أحد أعضاء الفريق تأخر في تسليم عدة مهام متتالية. ما أول ما يجب أن يفعله مدير المشروع؟',o:['Escalate the issue to the functional manager','Meet the team member privately to understand the cause','Reassign the tasks to another team member','Raise the issue in the next status meeting'],oa:['تصعيد المشكلة إلى المدير الوظيفي','الاجتماع بالعضو على انفراد لفهم السبب','إسناد المهام إلى عضو آخر','طرح المشكلة في اجتماع الحالة القادم'],a:1},
  {q:'In an adaptive project, who is mainly responsible for ordering the product backlog?',qa:'في مشروع تكيّفي، من المسؤول الرئيسي عن ترتيب قائمة متطلبات المنتج؟',o:['The Scrum Master','The development team','The product owner','The project sponsor'],oa:['مدير السكرم','فريق التطوير','مالك المنتج','راعي المشروع'],a:2},
  {q:'A key stakeholder asks for a change to an approved deliverable. What should the project manager do first?',qa:'طلب أحد أصحاب المصلحة الرئيسيين تغييراً على مُخرَج معتمد. ما أول ما يجب أن يفعله مدير المشروع؟',o:['Make the change to keep the stakeholder satisfied','Assess the impact of the change on the project','Reject the request because the scope is baselined','Update the schedule to absorb the change'],oa:['تنفيذ التغيير لإرضاء صاحب المصلحة','تقييم أثر التغيير على المشروع','رفض الطلب لأن النطاق معتمد','تحديث الجدول الزمني لاستيعاب التغيير'],a:1},
  {q:'Which document formally authorizes the existence of a project?',qa:'ما الوثيقة التي تعتمد وجود المشروع رسمياً؟',o:['Project management plan','Business case','Project charter','Stakeholder register'],oa:['خطة إدارة المشروع','دراسة الجدوى','ميثاق المشروع','سجل أصحاب المصلحة'],a:2},
  {q:'The team identifies a risk that is outside the project manager\'s authority. What is the best response?',qa:'حدد الفريق خطراً خارج صلاحيات مدير المشروع. ما أفضل استجابة؟',o:['Accept the risk','Escalate the risk','Mitigate the risk','Avoid the risk'],oa:['قبول الخطر','تصعيد الخطر','تخفيف الخطر','تجنّب الخطر'],a:1}];
 let QZ=null,QB=QB0;
 const wmBg=()=>{const s=`${ST.u?.e||''}${ST.u?.ph?' · +968 '+ST.u.ph:''}`.replace(/[<&"]/g,'');const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="340" height="190"><text x="170" y="95" text-anchor="middle" transform="rotate(-24 170 95)" font-family="Arial,sans-serif" font-size="14" fill="#202940" fill-opacity=".09">${s}</text></svg>`;return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`};
 const qzScore=()=>QZ.ans.filter((x,i)=>x===QB[i].a).length;
 const qzNav=()=>`<nav class="qz-map" aria-label="${t('خريطة الأسئلة','Question map')}"><div class="qz-mh"><b>${t('الأسئلة','Questions')}</b><span>${QZ.ans.filter(x=>x!=null).length}/${QB.length} ${t('مجاب','answered')}</span></div><ol>${QB.map((_,i)=>{const r=QZ.st==='end',ok=QZ.ans[i]===QB[i].a;return `<li><button type="button" data-qn="${i}" class="${i===QZ.q&&!r?'cur ':''}${QZ.ans[i]!=null?'ans ':''}${QZ.flag.includes(i)?'flg ':''}${r?(ok?'ok':'no'):''}" aria-label="${t('السؤال','Question')} ${i+1}${QZ.flag.includes(i)?' · '+t('معلَّم','flagged'):''}"${i===QZ.q&&!r?' aria-current="true"':''}>${i+1}</button></li>`}).join('')}</ol>
   <div class="qz-lg"><span class="k ans">${t('مجاب','Answered')}</span><span class="k flg">${t('معلَّم للمراجعة','Flagged')}</span><span class="k">${t('بدون إجابة','Unanswered')}</span></div></nav>`;
 const qzOpts=(q,i,rev)=>q.o.map((x,j)=>{const sel=QZ.ans[i]===j,c=rev?(j===q.a?'r':sel?'w':''):'';return `<label class="${c}"><input type="radio" name="qz${i}" value="${j}"${sel?' checked':''}${rev?' disabled':''}><span>${String.fromCharCode(65+j)}</span><div>${esc(x)}${QZ.tr?`<small dir="rtl">${esc(q.oa[j])}</small>`:''}</div></label>`}).join('');
 const qzDraw=()=>{const el=$i('qz');if(!el||!QZ)return;const o=ST.own[QZ.k],best=(o.qz||{})[QZ.i];el.style.setProperty('--wm',wmBg());el.classList.toggle('live',QZ.st==='q');
  if(!QB.length){el.innerHTML=`<div class="qz-in">${IC.quiz}<b><bdi dir="ltr">${esc(QZ.title)}</bdi></b><p>${t('أسئلة هذا الاختبار قيد الإعداد، وبتظهر هنا أول ما تجهز. تقدر تكمل باقي الدروس.','The questions for this test are being prepared and will appear here soon. You can carry on with the other lessons.')}</p></div>`;return}
  if(QZ.st==='intro'){el.innerHTML=`<div class="qz-in">${IC.quiz}<b><bdi dir="ltr">${esc(QZ.title)}</bdi></b><p>${QB.length} ${t('أسئلة','questions')} · ${t('درجة النجاح','Pass mark')} ${QB.pass||70}%${best!=null?` · ${t('أفضل نتيجة','Best score')} ${best}%`:''}</p><ul class="qz-rules"><li>${t('تنقّل بين الأسئلة بحرية، وعلّم أي سؤال ترجع له قبل التسليم.','Move between questions freely, and flag any you want to revisit.')}</li><li>${t('تقدر تعرض ترجمة عربية لكل سؤال.','You can show an Arabic translation of each question.')}</li><li>${t('الأسئلة محمية من النسخ، وعليها علامة مائية باسم حسابك.','Questions are protected from copying and watermarked with your account.')}</li></ul><button type="button" class="btn g" data-q="go">${best!=null?t('أعد الاختبار','Retake test'):t('ابدأ الاختبار','Start test')}</button><small>${t('أسئلة نموذجية للعرض، وتُستبدل ببنك الأسئلة الفعلي عند التشغيل.','Sample questions for the demo, replaced by the real question bank at launch.')}</small></div>`;return}
  if(QZ.st==='end'){const n=QZ.srv?QZ.srv.n:qzScore(),sc=QZ.srv?QZ.srv.sc:Math.round(n/QB.length*100),pass=QZ.srv?!!QZ.srv.passed:sc>=(QB.pass||70);
   el.innerHTML=`<div class="qz-wrap"><div class="qz-main"><div class="qz-in qz-res">${pass?IC.award:IC.quiz}<b>${pass?t('نجحت','You passed'):t('ما وصلت لدرجة النجاح','Below the pass mark')}</b><p class="qz-sc">${sc}%</p><p>${n} ${t('من','of')} ${QB.length} ${t('إجابات صحيحة','correct')}</p><div class="ac-a"><button type="button" class="btn ${pass?'o':'g'}" data-q="go">${t('أعد الاختبار','Retake test')}</button><button type="button" class="btn o" data-q="tr" aria-pressed="${QZ.tr}">${IC.lang}${QZ.tr?t('أخفِ الترجمة','Hide translation'):t('ترجمة','Translate')}</button></div></div>
    <div class="qz-rev"><h4>${t('مراجعة الإجابات','Review answers')}</h4>${QB.map((q,i)=>`<div class="qz-rq" id="qz-r${i}"><p class="qz-t" dir="ltr"><span>${i+1}.</span> ${esc(q.q)}</p>${QZ.tr?`<p class="qz-ta">${esc(q.qa)}</p>`:''}<div class="qz-o" dir="ltr">${qzOpts(q,i,true)}</div></div>`).join('')}</div></div>${qzNav()}<i class="qz-wm" aria-hidden="true"></i></div>`;return}
  const i=QZ.q,q=QB[i],fl=QZ.flag.includes(i),last=i===QB.length-1,un=QZ.ans.slice(0,QB.length).filter(x=>x!=null).length;
  el.innerHTML=`<div class="qz-wrap"><div class="qz-main"><div class="qz-top"><span>${t('السؤال','Question')} ${i+1} ${t('من','of')} ${QB.length}</span><u><i style="width:${un/QB.length*100}%"></i></u>
    <div class="qz-tools"><button type="button" class="qz-tb" data-q="tr" aria-pressed="${QZ.tr}">${IC.lang}<span>${QZ.tr?t('أخفِ الترجمة','Hide translation'):t('ترجمة','Translate')}</span></button><button type="button" class="qz-tb${fl?' on':''}" data-q="flag" aria-pressed="${fl}">${IC.flag}<span>${fl?t('معلَّم','Flagged'):t('علّم للمراجعة','Flag for review')}</span></button></div></div>
   <p class="qz-t" dir="ltr">${esc(q.q)}</p>${QZ.tr?`<p class="qz-ta">${esc(q.qa)}</p>`:''}
   <div class="qz-o" role="radiogroup" dir="ltr" aria-label="${t('الخيارات','Options')}">${qzOpts(q,i,false)}</div>
   <div class="qz-f"><button type="button" class="btn o" data-q="prev"${i?'':' disabled'}>${t('السابق','Previous')}</button><p class="qz-warn" role="status">${QZ.warn||''}</p>${last?`<button type="button" class="btn g" data-q="end">${t('إنهاء الاختبار','Finish test')}</button>`:`<button type="button" class="btn g" data-q="next">${t('التالي','Next')}</button>`}</div></div>
   ${qzNav()}<i class="qz-wm" aria-hidden="true"></i><div class="qz-shield" aria-hidden="true">${IC.lock}<span>${t('الأسئلة مخفية، ارجع للصفحة للمتابعة.','Questions are hidden. Come back to the page to continue.')}</span></div></div>`};
 const qzFinish=async()=>{if(QZ.busy)return;let srv=null;
  if(QB.srv&&BR&&BR.qsub){QZ.busy=true;QZ.warn=t('جارٍ تصحيح الاختبار…','Grading your test…');qzDraw();const r=await BR.qsub(QZ.k,QZ.i,QB.map((_,i)=>QZ.ans[i]==null?-1:QZ.ans[i]));QZ.busy=false;
   if(!r||r.err){QZ.warn=(r&&r.err)||t('ما قدرنا نصحح الاختبار. تأكد من الإنترنت وحاول مرة ثانية.','We could not grade the test. Check your connection and try again.');qzDraw();return}
   QB.forEach((q,i)=>{q.a=r.a[i]});srv=r}
  QZ.st='end';QZ.warn='';const o=ST.own[QZ.k],sc=srv?srv.sc:Math.round(qzScore()/QB.length*100);o.qz=o.qz||{};o.qz[QZ.i]=Math.max(sc,o.qz[QZ.i]??0);
  QZ.srv=srv;if((srv?srv.passed:sc>=(QB.pass||70))&&!o.done.includes(QZ.i))o.done.push(QZ.i);finish(QZ.k);save();const keep=QZ;R.learn(keep.k,String(keep.i));QZ=keep;qzDraw();PG.learn.scrollTo({top:0})};
 PG.learn.addEventListener('change',e=>{const m=e.target.name&&e.target.name.match(/^qz(\d+)$/);if(m&&QZ&&QZ.st==='q'){QZ.ans[+m[1]]=+e.target.value;QZ.warn='';const nav=PG.learn.querySelector('.qz-map');if(nav)nav.outerHTML=qzNav()}});
 PG.learn.addEventListener('click',e=>{const n=e.target.closest('[data-qn]');if(n&&QZ){const i=+n.dataset.qn;if(QZ.st==='end'){$i('qz-r'+i)?.scrollIntoView({behavior:'smooth',block:'center'});return}QZ.q=i;QZ.warn='';qzDraw();PG.learn.querySelector(`[data-qn="${i}"]`)?.focus();return}
  const b=e.target.closest('[data-q]');if(!b||!QZ)return;const a=b.dataset.q;
  if(a==='go'){Object.assign(QZ,{st:'q',q:0,ans:[],flag:[],warn:'',sure:false,srv:null})}
  else if(a==='tr'){QZ.tr=!QZ.tr}
  else if(a==='flag'){const f=QZ.flag,j=f.indexOf(QZ.q);j<0?f.push(QZ.q):f.splice(j,1)}
  else if(a==='prev'){QZ.q=Math.max(0,QZ.q-1);QZ.warn=''}
  else if(a==='next'){QZ.q=Math.min(QB.length-1,QZ.q+1);QZ.warn=''}
  else if(a==='end'){const left=QB.length-QZ.ans.filter(x=>x!=null).length,fl=QZ.flag.length;
   if((left||fl)&&!QZ.sure){QZ.sure=true;QZ.warn=[left?t(`باقي ${left} بدون إجابة.`,`${left} unanswered.`):'',fl?t(`${fl} معلَّمة للمراجعة.`,`${fl} flagged.`):'',t('اضغط "إنهاء الاختبار" مرة ثانية للتسليم.','Press "Finish test" again to submit.')].filter(Boolean).join(' ')}else return qzFinish()}
  qzDraw();const f=PG.learn.querySelector(`[data-q="${a}"]`)||PG.learn.querySelector('#qz input:not(:disabled),#qz button');f?.focus({preventScroll:true})});
 /* protection: no copy, select, right-click, drag or print; hide questions when the page loses focus */
 const inQz=e=>QZ&&QZ.st!=='intro'&&e.target.closest&&e.target.closest('#qz');
 ['copy','cut','contextmenu','dragstart','selectstart'].forEach(ev=>PG.learn.addEventListener(ev,e=>{if(inQz(e)){e.preventDefault();if(ev!=='selectstart'&&ev!=='dragstart')qzToast()}}));
 const qzToast=()=>{const w=PG.learn.querySelector('.qz-warn');if(w){w.textContent=t('الأسئلة محمية ولا يمكن نسخها.','Questions are protected and cannot be copied.');clearTimeout(qzToast.t);qzToast.t=setTimeout(()=>{if(w.isConnected&&QZ)w.textContent=QZ.warn||''},2500)}};
 addEventListener('keydown',e=>{if(!QZ||QZ.st==='intro'||open!=='learn'||!$i('qz'))return;const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&['c','x','p','s','a','u'].includes(k)||k==='printscreen'){e.preventDefault();qzToast()}});
 const qzHide=h=>{const q=$i('qz');if(q&&QZ&&QZ.st==='q')q.classList.toggle('hid',h)};
 addEventListener('blur',()=>qzHide(true));addEventListener('focus',()=>qzHide(false));document.addEventListener('visibilitychange',()=>qzHide(document.hidden));
 {const _lr=R.learn;R.learn=(k,i)=>{const r=_lr(k,i);if(r===true&&$i('qz')){const n=+$i('ln-done').dataset.i,x=lessons(BY[k])[n];if(!QZ||QZ.k!==k||QZ.i!==n){const qq=BR&&BR.quiz&&BR.quiz(k,n);QB=qq&&qq.length?qq:(BR&&BR.quiz?[]:QB0);QZ={k,i:n,title:(x.tt||x.s).replace(/\u2063$/,''),st:'intro',q:0,ans:[],flag:[],tr:false,warn:''}}qzDraw()}else if(r===true)QZ=null;return r}}
 const certPrep=()=>{const src=PG.cert.querySelector('.ct-paper,.ctt');if(!src)return;let w=$i('print-cert');if(!w){w=document.createElement('div');w.id='print-cert';document.body.appendChild(w)}w.innerHTML='';w.appendChild(src.cloneNode(true));H.classList.add('cert-print')};
 const certDone=()=>{H.classList.remove('cert-print');$i('print-cert')?.remove()};
 /* ---------- certificate verification ---------- */
 const certs=()=>Object.entries(ST.own).filter(([k,o])=>o.cert&&BY[k]).map(([k,o])=>({k,no:o.cert.no,at:o.cert.at,n:ST.u?ST.u.n:'',rev:!!o.cert.rev}));
 R.verify=no=>{setBack('verify','#top',t('العودة إلى الموقع','Back to the site'));const l=L(),q=(no||'').toUpperCase(),hit=q&&((BR&&BR.cert(q))||certs().find(x=>x.no.toUpperCase()===q));
  body('verify').innerHTML=`<div class="wrap vf"><div class="vf-box">${IC.shield}<h2>${t('التحقق من الشهادة','Verify a certificate')}</h2><p class="muted">${t('أدخل رقم الشهادة المكتوب أسفلها للتأكد أنها صادرة من إتقان.','Enter the number printed on the certificate to confirm it was issued by Ettqan.')}</p>
   <form id="vf-form" class="ck-cp" novalidate><input id="vf-no" name="no" type="text" dir="ltr" value="${esc(no||'')}" placeholder="ETQ-${String(new Date().getFullYear()).slice(2)}-0000" aria-label="${t('رقم الشهادة','Certificate number')}" autocomplete="off"><button class="btn g" type="submit">${t('تحقق','Verify')}</button></form>
   ${q?(hit&&hit.wait?`<div class="vf-res" role="status"><span class="ck-spin" aria-hidden="true"></span><div><b>${t('جارٍ التحقق من الرقم...','Checking the number...')}</b></div></div>`:hit&&hit.fail?`<div class="vf-res no" role="alert">${IC.x}<div><b>${t('ما قدرنا نتصل بالخادم','We could not reach the server')}</b><p>${t('تأكد من الإنترنت وحاول مرة ثانية.','Check your connection and try again.')}</p></div></div>`:hit?`<div class="vf-res ${hit.rev?'no':'ok'}">${hit.rev?IC.x:IC.chk}<div><b>${hit.rev?t('هذه الشهادة صدرت من إتقان ثم أُلغيت','This certificate was issued by Ettqan and later revoked'):t('شهادة صحيحة وصادرة من إتقان','Valid certificate issued by Ettqan')}</b><dl><div><dt>${t('الاسم','Name')}</dt><dd>${esc(hit.n||'')}</dd></div><div><dt>${t('الدورة','Course')}</dt><dd>${BY[hit.k]?bd(BY[hit.k].t[l]):esc(hit.code||'')}</dd></div><div><dt>${t('الساعات','Hours')}</dt><dd>${BY[hit.k]?BY[hit.k].h:'—'}</dd></div><div><dt>${t('تاريخ الإصدار','Issued on')}</dt><dd>${dts(hit.at)}</dd></div><div><dt>${t('رقم الشهادة','Certificate no.')}</dt><dd><bdi>${esc(hit.no)}</bdi></dd></div></dl></div></div>`
    :`<div class="vf-res no">${IC.x}<div><b>${t('ما لقينا شهادة بهذا الرقم','No certificate found with this number')}</b><p>${t('تأكد من الرقم وحاول مرة ثانية، أو تواصل معنا على واتساب.','Check the number and try again, or contact us on WhatsApp.')}</p></div></div>`):''}
   ${BR&&BR.remote?'':`<p class="ck-demo">${IC.lock}${t('نسخة تجريبية: التحقق يشمل الشهادات الصادرة في هذا المتصفح فقط.','Demo version: verification covers certificates issued in this browser only.')}</p>`}</div></div>`;return true};
 PG.verify.addEventListener('submit',e=>{e.preventDefault();const v=$i('vf-no').value.trim();if(!v){$i('vf-no').focus();return}history.replaceState(null,'','#verify/'+encodeURIComponent(v.replace(/[^\w-]/g,'')));route();$i('vf-no')?.focus()});
 /* ---------- forgot password (simulated) ---------- */
 const fp=document.createElement('div');fp.className='lg-form';fp.id='lg-fp';fp.hidden=true;lp.querySelector('.lg-main').appendChild(fp);let fpWho='';
 const fpShow=on=>{fp.hidden=!on;lp.querySelector('.lg-tabs').hidden=on;if(on){$i('lg-in').hidden=true;$i('lg-up').hidden=true;$i('lg-ctx').hidden=true}};
 const fpDraw=step=>{fp.dataset.step=step;
  if(step===1)fp.innerHTML=`<form id="fp1" novalidate><h3>${t('نسيت كلمة المرور؟','Forgot your password?')}</h3><p class="sub">${BR&&BR.recover?t('أدخل بريدك أو رقم هاتفك، ونرسل لك رابطاً لتعيين كلمة مرور جديدة.','Enter your email or phone, and we will send you a link to set a new password.'):t('أدخل بريدك أو رقم هاتفك، ونرسل لك رمز تحقق لتعيين كلمة مرور جديدة.','Enter your email or phone, and we will send you a code to set a new password.')}</p><div class="fld"><label for="fp-e">${t('البريد الإلكتروني أو رقم الهاتف','Email or phone number')}</label><input id="fp-e" name="e" type="text" dir="ltr" autocomplete="username" value="${esc(fpWho)}" placeholder="name@example.com"><span class="err"></span></div><button type="submit" class="btn g">${BR&&BR.recover?t('أرسل الرابط','Send link'):t('أرسل الرمز','Send code')}</button><p class="lg-alt"><a href="#login" data-fp="back">${t('رجوع لتسجيل الدخول','Back to sign in')}</a></p></form>`;
  if(step===2)fp.innerHTML=`<form id="fp2" novalidate><h3>${t('أدخل رمز التحقق','Enter the code')}</h3><p class="sub">${t('أرسلنا رمزاً من 6 أرقام إلى','We sent a 6-digit code to')} <bdi>${esc(fpWho)}</bdi>. ${t('في النسخة التجريبية أي 6 أرقام تنفع.','In this demo any 6 digits work.')}</p><div class="fld"><label for="fp-c">${t('رمز التحقق','Code')}</label><input id="fp-c" name="c" type="text" inputmode="numeric" maxlength="6" dir="ltr" autocomplete="one-time-code" placeholder="000000"><span class="err"></span></div><div class="fld"><label for="fp-p">${t('كلمة المرور الجديدة','New password')}</label><input id="fp-p" name="p" type="password" dir="ltr" autocomplete="new-password" placeholder="${t('8 أحرف على الأقل','At least 8 characters')}"><span class="err"></span></div><button type="submit" class="btn g">${t('عيّن كلمة المرور','Set password')}</button><p class="lg-alt"><a href="#login" data-fp="1">${t('غيّر البريد أو الرقم','Change email or phone')}</a></p></form>`;
  if(step===3)fp.innerHTML=`<div class="fp-ok">${IC.chk}<h3>${t('تم تغيير كلمة المرور','Password changed')}</h3><p class="sub">${t('سجّل دخولك الحين بكلمة المرور الجديدة.','Sign in now with your new password.')}</p><button type="button" class="btn g" data-fp="back">${t('تسجيل الدخول','Sign in')}</button></div>`;
  if(step==='sent')fp.innerHTML=`<div class="fp-ok">${IC.chk}<h3>${t('افتح بريدك','Check your email')}</h3><p class="sub">${t('إذا كان عندك حساب، أرسلنا رابطاً لتعيين كلمة مرور جديدة إلى','If you have an account, we sent a link to set a new password to')} ${/@/.test(fpWho)?`<bdi dir="ltr">${esc(fpWho)}</bdi>`:t('البريد المسجّل بهذا الرقم','the email registered with this number')}. ${t('افتح الرابط من نفس هذا الجهاز. إذا ما وصلك خلال دقائق، شوف مجلد الرسائل غير المرغوب فيها.','Open the link on this same device. If it does not arrive within minutes, check your spam folder.')}</p><button type="button" class="btn g" data-fp="back">${t('رجوع لتسجيل الدخول','Back to sign in')}</button></div>`;
  if(step==='n')fp.innerHTML=`<form id="fpn" novalidate><h3>${t('عيّن كلمة مرور جديدة','Set a new password')}</h3><p class="sub">${t('اختر كلمة مرور جديدة لحسابك.','Choose a new password for your account.')}</p><div class="fld"><label for="fp-p">${t('كلمة المرور الجديدة','New password')}</label><input id="fp-p" name="p" type="password" dir="ltr" autocomplete="new-password" placeholder="${t('8 أحرف على الأقل','At least 8 characters')}"><span class="err"></span></div><div class="fld"><label for="fp-p2">${t('أعد كتابة كلمة المرور','Repeat the password')}</label><input id="fp-p2" name="p2" type="password" dir="ltr" autocomplete="new-password"><span class="err"></span></div><button type="submit" class="btn g">${t('احفظ وادخل','Save and sign in')}</button></form>`;
  fp.querySelector('input,button')?.focus({preventScroll:true})};
 const fpOpen=()=>{fpWho=$i('li-e').value.trim();fpDraw(1);fpShow(true)};
 fp.addEventListener('click',e=>{const a=e.target.closest('[data-fp]');if(!a)return;e.preventDefault();if(a.dataset.fp==='1')fpDraw(1);else{fpShow(false);tab(false);if(fpWho)$i('li-e').value=fpWho;$i('li-p').focus()}});
 fp.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='fp1'){const v=f.e.value.trim(),dg=v.replace(/\D/g,'').slice(-8);if(!setErr(f.e,!v?t('أدخل بريدك الإلكتروني أو رقم هاتفك.','Enter your email or phone number.'):(!EM.test(v)&&!PH.test(dg)?t('تأكد من البريد الإلكتروني أو رقم الهاتف.','Check the email or phone number.'):'')))return f.e.focus();fpWho=v;
   if(BR&&BR.recover){busyBtn(f,true);BR.recover(v).then(r=>{busyBtn(f,false);if(r.err){setErr(f.e,r.err);f.e.focus();return}fpWho=v;fpDraw('sent')});return}fpDraw(2)}
  if(f.id==='fpn'){let ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'');ok=setErr(f.p2,f.p2.value!==f.p.value?t('كلمتا المرور غير متطابقتين.','The passwords do not match.'):'')&&ok;if(!ok)return f.querySelector('[aria-invalid=true]').focus();
   busyBtn(f,true);BR.setPw(f.p.value).then(r=>{busyBtn(f,false);if(r.err){setErr(f.p,r.err);f.p.focus();return}fpShow(false);signed()})}
  if(f.id==='fp2'){let ok=setErr(f.c,!/^\d{6}$/.test(f.c.value.trim())?t('الرمز 6 أرقام.','The code is 6 digits.'):'');ok=setErr(f.p,f.p.value.length<8?t('كلمة المرور 8 أحرف على الأقل.','Password must be at least 8 characters.'):'')&&ok;if(!ok)return f.querySelector('[aria-invalid=true]').focus();fpDraw(3)}});
 fp.addEventListener('input',e=>{if(e.target.closest('.fld.bad'))setErr(e.target,'')});
 {const _ll=R.login;R.login=(k,up)=>{fpShow(false);const r=_ll(k,up);if(r===true&&BR&&BR.rec){fpDraw('n');fpShow(true)}setTimeout(()=>BR&&BR.msg&&BR.msg(),0);return r}}


 /* ---------- profile photo ---------- */
 PG.account.addEventListener('change',e=>{if(e.target.id!=='ap-pic')return;const file=e.target.files&&e.target.files[0],er=$i('ap-err');if(!file)return;
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)){er.textContent=t('اختر صورة بصيغة JPG أو PNG أو WEBP.','Choose a JPG, PNG or WEBP image.');return}
  if(file.size>5*1024*1024){er.textContent=t('حجم الصورة أكبر من 5 ميجابايت.','The image is larger than 5 MB.');return}
  const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const S=256,c=document.createElement('canvas');c.width=c.height=S;const m=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(url);
   ST.u.pic=(w=>w.startsWith('data:image/webp')?w:c.toDataURL('image/jpeg',.85))(c.toDataURL('image/webp',.82));ST.prev=ST.u;save();R.account('profile');const m2=PG.account.querySelector('.lg-msg');if(m2){m2.hidden=false;m2.innerHTML=IC.chk+`<span>${t('تم تحديث صورتك.','Your photo was updated.')}</span>`}};
  img.onerror=()=>{URL.revokeObjectURL(url);er.textContent=t('ما قدرنا نقرأ الصورة، جرّب صورة ثانية.','We could not read this image. Try another one.')};img.src=url});
 PG.account.addEventListener('click',e=>{if(e.target.closest('#ap-rm')){delete ST.u.pic;ST.prev=ST.u;save();R.account('profile')}});
 /* ---------- language and theme switches inside student pages ---------- */
 const tgHTML=()=>`<button type="button" class="gp-tg" data-tg="lang" lang="${EN()?'ar':'en'}" aria-label="${EN()?'العربية':'English'}">${EN()?'ع':'EN'}</button><button type="button" class="gp-tg" data-tg="theme" aria-pressed="${H.dataset.theme==='dark'}" aria-label="${t('الوضع الداكن','Dark mode')}">${H.dataset.theme==='dark'?SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'):SV('<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>')}</button>`;
 Object.values(PG).forEach(pg=>{if(!pg)return;let acts=pg.querySelector('.gp-acts');if(!acts){const b=pg.querySelector('.lg-back');if(!b)return;acts=document.createElement('div');acts.className='gp-acts';b.replaceWith(acts);acts.appendChild(b)}const w=document.createElement('div');w.className='gp-tgs';w.innerHTML=tgHTML();acts.prepend(w)});
 const tgSync=()=>document.querySelectorAll('.gp-tgs').forEach(w=>w.innerHTML=tgHTML());
 document.addEventListener('click',e=>{const b=e.target.closest('.gp-tg');if(!b)return;const k=b.dataset.tg;$i(k==='lang'?'t-lang':'t-theme')?.click();setTimeout(()=>{tgSync();document.querySelector(`.gpage:not([hidden]) .gp-tg[data-tg="${k}"]`)?.focus()},30)});
 new MutationObserver(tgSync).observe(H,{attributes:true,attributeFilter:['data-theme','lang']});
  /* ---------- live bridge: site <-> Supabase (trial launch) ---------- */
 {const CF=window.ETQ_SB;if(CF&&CF.url&&window.SBC){
  const RATE=2.6,sb=SBC(CF.url,CF.key,'etq-sb'),CK='etq-sbc';
  const BASE=JSON.parse(JSON.stringify(C.filter(c=>!c.soon)));
  const tx2=(a,i)=>Array.isArray(a)?(a[i]||a[0]||''):String(a||'');
  const its=pc=>(pc.chapters||[]).filter(ch=>!ch.hidden).flatMap(ch=>(ch.items||[]).filter(i=>!i.hidden));
  const keyOf=pc=>pc.site||('p'+pc.id);
  const dig=p=>String(p||'').replace(/\D/g,'').slice(-8);
  const cut=s=>{s=String(s||'');return s.length>150?s.slice(0,147).replace(/\s+\S*$/,'')+'...':s};
  let D=null,ME=null,MY={enr:[],orders:[],certs:[]},MSG='',REC=false,ONLINE=true;
  try{D=JSON.parse(localStorage.getItem(CK))}catch(e){}
  const FXR=()=>+(D&&D.pub&&D.pub.rate)||RATE;window.ETQ_FX=FXR();
  const pcOf=k=>D&&D.courses.find(pc=>keyOf(pc)===k);
  const QM='\u2063',itT=it=>{if(it.type!=='quiz')return tx2(it.title,1);const q=D.qz&&D.qz[it.quiz];return String((q&&tx2(q.title,1))||(D.qt&&D.qt[it.quiz])||tx2(it.title,1)||'Quiz')+QM};
  /* dashboard -> site: courses (same rules as the local demo bridge) */
  const apply=()=>{if(!D||!D.courses||!D.courses.length)return;const seen=new Set();
   D.courses.forEach(pc=>{const k=keyOf(pc);seen.add(k);let c=BY[k];const b=BASE.find(x=>x.k===k);
    const list=its(pc),cur=[],lt=[];(pc.chapters||[]).filter(ch=>!ch.hidden).forEach(ch=>{const v=(ch.items||[]).filter(i=>!i.hidden);if(!v.length)return;cur.push([tx2(ch.title,1),v.length]);lt.push(v.map(itT))});
    if(!c){if(b)return;c={k,cat:'other',sub:[tx2(pc.title,0),tx2(pc.title,1)],ins:pc.ins||'i1',stu:0,s:['',''],d:['',''],l:null,f:null,old:0,soon:false,cimg:pc.img||null};C.push(c)}
    c.code=pc.code||c.code;c.t=[tx2(pc.title,0),tx2(pc.title,1)];if(!b)c.sub=c.t;
    const dd=[tx2(pc.desc,0),tx2(pc.desc,1)];c.d=dd[0]||dd[1]?dd:(b?b.d:['','']);c.s=b&&b.d[0]===c.d[0]&&b.d[1]===c.d[1]?b.s:[cut(c.d[0]),cut(c.d[1])];
    c.price=(+pc.price||0)*FXR();c.old=b?b.old:0;if(c.old<=c.price)c.old=0;
    c.hid=pc.status!=='pub';if(!b){const lr=(pc.learn||[]).map(x=>Array.isArray(x)?x:[x,x]).filter(x=>x[0]||x[1]);c.l=lr.length?lr:null}c.cur=cur.length?cur:[[t('المحتوى','Content'),0]];c.lt=lt;c.lec=list.length;
    c.h=b?b.h:Math.max(1,Math.round(list.reduce((a,i)=>a+(+i.dur||0),0)/60));if(!b){c.stu=0;c.cimg=pc.img||null}else c.cimg2=pc.img||null;c.ins=pc.ins||c.ins||'i1';
    if(b){const lr=(pc.learn||[]).map(x=>Array.isArray(x)?x:[x,x]).filter(x=>x[0]||x[1]);c.l=lr.length?lr:b.l}
    const ins=(D.instructors||[]).find(i=>i.id===c.ins);if(ins)INS[c.ins]={n:ins.name,t:ins.title||['',''],b:ins.bio||['','']}});
   C.forEach(c=>{if(!c.soon&&!seen.has(c.k))c.hid=true});
   BY=Object.fromEntries(C.map(c=>[c.k,c]));LIVE=C.filter(c=>!c.soon&&!c.hid)};
  /* dashboard -> site: this student's account */
  const uOf=m=>{const d=m.data||{},u={n:tx2(d.name,0)||m.email.split('@')[0],e:m.email,ph:dig(d.phone),sid:m.id};if(d.pic)u.pic=d.pic;return u};
  const pull=()=>{if(!ME){if(ST.u){ST.u=null;ST.own={};ST.inv=[]}return}
   ST.u=uOf(ME);ST.prev=ST.u;ST.plan=(ME.data&&ME.data.plan&&typeof ME.data.plan==='object')?JSON.parse(JSON.stringify(ME.data.plan)):{};
   window.ETQ_CTRY=window.ETQ_CTRY||{};const CTRY=window.ETQ_CTRY;const own={};MY.enr.forEach(e=>{const pc=D&&D.courses.find(c=>c.id===e.cid);if(!pc)return;const k=keyOf(pc),ids=its(pc).map(i=>i.id),o=ST.own[k]||{},ed=e.data||{};
    const ce=MY.certs.find(x=>x.cid===pc.id),qz={};Object.entries(ed.quiz||{}).forEach(([id,q])=>{const i=ids.indexOf(id);if(i>=0&&q)qz[i]=q.best});
    own[k]={at:ed.at||Date.now(),done:ids.map((id,i)=>ed.done&&ed.done[id]?i:-1).filter(i=>i>=0),qz,li:o.li,last:Math.max(o.last||0,ed.last||0),
     cert:ce?{no:ce.data.no||ce.id,at:ce.data.at,rev:ce.data.st==='revoked'}:(o.cert&&o.cert.wait?o.cert:null)};
    if(!own[k].cert&&ids.length&&own[k].done.length>=ids.length&&!CTRY[k]){CTRY[k]=1;own[k].cert={no:'…',at:Date.now(),wait:1}}});
   ST.own=own;
   ST.inv=MY.orders.map(o=>o.data).filter(o=>o&&(o.st==='paid'||o.st==='refund')).sort((a,b)=>b.at-a.at).map(o=>{const pc=D&&D.courses.find(c=>c.id===o.cid);return {no:'ETQ-'+o.no,k:pc?keyOf(pc):'',amt:((+o.amt||0)-(+o.disc||0))*FXR(),at:o.at,st:o.st}})};
  const keepST=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
  /* fetch everything this visitor may see */
  const errOf=r=>r&&r.msg==='phone_taken'?t('رقم الهاتف هذا مسجّل لحساب ثاني.','This phone number belongs to another account.'):r.status===0?t('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.','We could not reach the server. Check your connection and try again.'):t('صار خطأ في الخادم. حاول مرة ثانية بعد قليل.','Something went wrong on the server. Try again shortly.');
  let CSIG='';
  const loadContent=async()=>{const Q='&pub=eq.true&id=not.in.(m:cert,m:wimg)';
   /* cheap check first: only download the full content again when a row changed */
   const v=await sb.sel('content','select=id,updated_at'+Q);if(!v.ok||!Array.isArray(v.data))return false;const sig=v.data.map(x=>x.id+'@'+x.updated_at).sort().join('|');
   if(sig&&sig===CSIG&&D&&Array.isArray(D.courses)&&D.courses.length){window.ETQ_FX=FXR();return true}
   const r=await sb.sel('content','select=id,data'+Q);if(!r.ok||!Array.isArray(r.data))return false;CSIG=sig;
   const nd={courses:[],qt:{},qz:{},instructors:[],pub:{}};r.data.forEach(x=>{if(x.id.startsWith('c:'))nd.courses.push(x.data);else if(x.id==='m:qt')nd.qt=x.data||{};else if(x.id==='m:instructors')nd.instructors=x.data||[];else if(x.id==='m:qz')nd.qz=x.data||{};else if(x.id==='m:pub')nd.pub=x.data||{}});
   nd.courses.sort((a,b)=>String(a.id).localeCompare(String(b.id)));D=nd;window.ETQ_FX=FXR();try{localStorage.setItem(CK,JSON.stringify(D))}catch(e){}return true};
  let KICKED='';
  const devInfo=()=>{const u=navigator.userAgent||'',os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS X|Macintosh/.test(u)?'Mac':/Linux/.test(u)?'Linux':t('جهاز','Device');
   const br=/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'';
   const type=/iPad|Tablet/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'tablet':/Mobi|iPhone|Android/.test(u)?'phone':'desktop';
   let city='';try{city=(Intl.DateTimeFormat().resolvedOptions().timeZone||'').split('/').pop().replace(/_/g,' ')}catch(e){}
   return {name:os+(br?' · '+br:''),os,br,type,city}};
  let loadMine=async(login,fresh)=>{if(!sb.ses){ME=null;return 'out'}
   const m=await sb.rpc('me',{p_login:!!login});if(!m.ok){if(m.status===401||m.status===403){sb.signOut();ME=null;return 'out'}return 'net'}
   const x=m.data;if(!x){sb.signOut();ME=null;return 'out'}
   if(x.dev==='out'){
    if(fresh){const h=await sb.rpc('dev_hello',{p_info:devInfo()});
     if(!h.ok){sb.signOut();ME=null;return 'net'}
     if(h.data==='blocked'){sb.signOut();ME=null;MSG=t('وصلت للحد المسموح من الأجهزة لحسابك. ادخل من جهازك المعتاد، أو تواصل مع إتقان لإضافة هذا الجهاز.','You have reached the device limit for your account. Use your usual device, or contact Ettqan to add this one.');return 'blocked'}
     if(String(h.data).startsWith('kicked'))KICKED=String(h.data).slice(7)||t('جهاز قديم','an older device');
     return loadMine(login,false)}
    sb.signOut();ME=null;MSG=t('سجّلنا خروجك من هذا الجهاز، لأن حسابك دخل من جهاز ثاني أو لأن إتقان أخرجته. سجّل دخولك من جديد.','You were signed out on this device because your account signed in on another device, or Ettqan signed it out. Sign in again.');return 'devout'}
   if(!x.id){sb.signOut();ME=null;return x.admin?'admin':'out'}
   if(x.active===false){sb.signOut();ME=null;MSG=t('حسابك موقوف حالياً. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.');return 'suspended'}
   await loadGifts();
   const q='select=*&sid=eq.'+sb.enc(x.id);const [e,o,c]=await Promise.all([sb.sel('enrollments',q),sb.sel('orders',q),sb.sel('certs',q)]);
   if(!e.ok||!o.ok||!c.ok)return 'net';ME=x;MY={enr:e.data,orders:o.data,certs:c.data};return 'ok'};
  /* gifts: the recipient sees a welcome card the first time they sign in with the gift email */
  let GIFTS=[],GOPEN=false;const GSEEN=new Set();
  const loadGifts=async()=>{try{const r=await sb.rpc('gift_inbox',{});if(r.ok&&Array.isArray(r.data))GIFTS=r.data.filter(g=>g&&g.id&&!GSEEN.has(g.id))}catch(e){}};
  const GIC='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="19" width="34" height="23" rx="3"/><rect x="4" y="12" width="40" height="8" rx="2"/><path d="M24 12v30"/><path d="M24 12c-2.5-5-9-8-11.5-4.5S16.5 12 24 12zM24 12c2.5-5 9-8 11.5-4.5S31.5 12 24 12z"/></svg>';
  const giftCard=()=>{if(GOPEN||REC||!ST.u||!ME||!GIFTS.length||$i('gft'))return;
   const g=GIFTS[0],pc=D&&D.courses.find(c=>c.id===g.cid),k=pc?keyOf(pc):'',c=k&&BY[k];if(!c||!ST.own[k]){GIFTS.shift();return giftCard()}
   const i=EN()?1:0,fr=g.from||t('إتقان','Ettqan'),nm=String(g.to||ST.u.n||'').trim(),prev=document.activeElement;GOPEN=true;
   const w=document.createElement('div');w.id='gft';w.className='gft';
   w.innerHTML=`<div class="gft-card" role="dialog" aria-modal="true" aria-labelledby="gft-h" aria-describedby="gft-d">
    <div class="gft-top"><span class="gft-ic">${GIC}</span>${nm?`<p class="gft-hi">${esc(t('أهلاً ','Hi ')+nm)}</p>`:''}<h2 id="gft-h">${g.from?esc(t(fr+' أهداك دورة',fr+' gifted you a course')):esc(t('إتقان أهدتك دورة','Ettqan gifted you a course'))}</h2></div>
    <div class="gft-c"><img src="${esc(cover(c))}" alt="" loading="lazy"><div><b>${esc(c.t[i])}</b>${c.code?`<span>${esc(c.code)}</span>`:''}</div></div>
    ${g.msg?`<blockquote class="gft-msg"><p dir="auto">${esc(g.msg)}</p><cite>${esc(fr)}</cite></blockquote>`:''}
    <p class="gft-note" id="gft-d">${t('الدورة مفتوحة لك الحين في حسابك، وما عليك تدفع شيء.','The course is now open in your account, with nothing to pay.')}</p>
    <div class="gft-act"><a class="btn g" href="#learn/${esc(k)}" data-g="go">${t('ابدأ الدورة','Start the course')}</a><button type="button" class="gft-later" data-g="x">${t('لاحقاً','Later')}</button></div></div>`;
   document.body.appendChild(w);const ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
   const close=()=>{GSEEN.add(g.id);GIFTS=GIFTS.filter(x=>x.id!==g.id);
    if(ME&&ME.data){const sn=Array.isArray(ME.data.giftSeen)?ME.data.giftSeen:[];if(!sn.includes(g.id))ME.data.giftSeen=sn.concat(g.id)}
    sb.rpc('gift_seen',{p_id:g.id});w.remove();removeEventListener('keydown',key,true);document.documentElement.style.overflow=ov;GOPEN=false;
    if(GIFTS.length)setTimeout(giftCard,400);else if(prev&&prev.focus&&document.contains(prev))try{prev.focus()}catch(e){}};
   const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}else if(e.key==='Tab'){const f=[...w.querySelectorAll('a,button')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
   addEventListener('keydown',key,true);
   w.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)close();else if(e.target===w)close()});
   requestAnimationFrame(()=>{w.classList.add('on');const b=w.querySelector('[data-g="go"]');if(b)b.focus()})};
  /* site -> dashboard: profile, plan, progress, quiz results, certificates */
  let GEN=0,chain=Promise.resolve(),tmr=null;
  const flush=()=>chain=chain.then(async()=>{
   if(!ST.u){if(sb.ses){sb.signOut()}ME=null;MY={enr:[],orders:[],certs:[]};return}
   if(!ME||ST.u.sid!==ME.id)return;
   const d0=ME.data||{},want={...d0,name:tx2(d0.name,0)===ST.u.n?d0.name:[ST.u.n,ST.u.n],phone:ST.u.ph?'+968 '+ST.u.ph:'',plan:ST.plan||{}};if(ST.u.pic)want.pic=ST.u.pic;else delete want.pic;
   if(JSON.stringify(want)!==JSON.stringify(d0)){const r=await sb.patch('students','id=eq.'+sb.enc(ME.id),{data:want});if(r.ok)ME.data=JSON.parse(JSON.stringify(want))}
   const evs=[],now=Date.now();
   for(const [k,o] of Object.entries(ST.own)){const pc=pcOf(k);if(!pc)continue;const e=MY.enr.find(x=>x.cid===pc.id);if(!e)continue;const ids=its(pc),ed=e.data||{},nd={...ed,done:{...(ed.done||{})},quiz:{...(ed.quiz||{})}};
    (o.done||[]).forEach(i=>{const it=ids[i];if(it&&!nd.done[it.id]){nd.done[it.id]=now;evs.push({sid:ME.id,data:{t:'lesson',sid:ME.id,cid:pc.id,at:now,amt:0}})}});
    Object.entries(o.qz||{}).forEach(([i,sc])=>{const it=ids[+i];if(!it)return;const q=nd.quiz[it.id];if(!q||q.best!==sc){nd.quiz[it.id]={best:sc,tries:(q?q.tries:0)+1,passed:sc>=70}}});
    if(o.last&&o.last>(ed.last||0)+60e3)nd.last=o.last;
    if(JSON.stringify(nd)!==JSON.stringify(ed)){const r=await sb.patch('enrollments','id=eq.'+sb.enc(e.id),{data:nd});if(r.ok)e.data=nd}}
   if(evs.length)await sb.ins('events',evs);
   for(const [k,o] of Object.entries(ST.own)){if(!o.cert||!o.cert.wait)continue;const pc=pcOf(k);if(!pc)continue;
    const r=await sb.rpc('issue_cert',{p_cid:pc.id});if(r.ok&&r.data){MY.certs=MY.certs.filter(x=>x.cid!==pc.id);MY.certs.push({id:r.data.no,cid:pc.id,data:r.data})}else o.cert=null;
    pull();keepST();redraw(true)}
  }).catch(e=>console.error(e));
  const push=()=>{GEN++;clearTimeout(tmr);tmr=setTimeout(flush,350)};
  /* redraw what is on screen after new data arrives */
  const sig=()=>JSON.stringify([ST.u,ST.own,ST.inv,ST.plan,LIVE.map(c=>[c.k,c.price,c.t,c.lec,c.hid]),(MY.items||[]).map(x=>[x.id,x.data&&(x.data.upd||x.data.st||x.data.read||x.data.reply&&1)]),D&&D.pub]);
  const typing=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('.gpage form')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
  let last='';
  const redraw=force=>{const s=sig();if(!force&&s===last)return;if(!force&&typing())return;last=s;try{renderSec();hdr();
   if(typeof open==='undefined'||!open||open==='login')return;
   if(open==='learn'&&ST.u){const r=parse(location.hash);if(r&&r[0]==='learn'&&ST.own[r[1]]&&document.querySelector('#qz .qz-q,#qz .qz-opt'))return}
   const r=parse(location.hash),res=r&&R[r[0]](r[1],r[2]);if(r&&res!==true){history.replaceState(null,'',ST.u?'#account':'#top');route()}}catch(e){}};
  let busy=false,lastR=0;
  const refresh=async(force)=>{if(busy||REC)return;if(!force&&Date.now()-lastR<4000)return;busy=true;lastR=Date.now();try{
   await flush();const g=GEN,had=!!ST.u;
   const [okc,mine]=await Promise.all([loadContent(),loadMine(false)]);ONLINE=okc;
   if(g!==GEN){busy=false;return refresh(true)}
   if(okc)apply();if(mine!=='net')pull();keepST();if(Object.values(ST.own||{}).some(o=>o&&o.cert&&o.cert.wait))push();
   if(had&&!ST.u){try{renderSec();hdr();history.replaceState(null,'','#login');route();lmsg()}catch(e){}}else redraw();setTimeout(giftCard,250)}
   finally{busy=false}};
  const lmsg=()=>{if(!MSG)return;const m=$i('lg-in')&&$i('lg-in').querySelector('.lg-msg');if(m){m.hidden=false;m.classList.add('bad');m.textContent=MSG}MSG=''};
  /* sign-in, sign-up, purchase */
  const after=async(login)=>{const s=await loadMine(login,true);
   if(s==='blocked'||s==='devout'){const m=MSG;MSG='';return {err:m,f:'p'}}
   if(s==='admin')return {err:t('هذا حساب لوحة التحكم، ادخل من رابط اللوحة الخاص.','This is a dashboard account. Sign in from the dashboard link.'),f:'e'};
   if(s==='suspended'){const m=MSG;MSG='';return {err:m,f:'e'}}
   if(s!=='ok'){sb.signOut();ME=null;return {err:t('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.','We could not reach the server. Check your connection and try again.'),f:'p'}}
   await loadContent();apply();ST={own:{},inv:[]};pull();keepST();last=sig();setTimeout(giftCard,600);return {u:ST.u,st:true}};
  const API={on:true,remote:true,push,
   signup:async(n,e,ph,pw)=>{const c=await sb.rpc('signup_check',{p_email:e,p_phone:ph});if(!c.ok)return {err:errOf(c),f:'e'};
    if(c.data==='email')return {err:t('هذا البريد مسجّل من قبل. سجّل دخولك بدلاً من ذلك.','This email is already registered. Sign in instead.'),f:'e'};
    if(c.data==='phone')return {err:t('رقم الهاتف مسجّل من قبل.','This phone number is already registered.'),f:'ph'};
    const r=await sb.signUp(e,pw,{name:n,phone:ph});
    if(!r.ok){if(r.err==='user_already_exists'||r.err==='email_exists')return {err:t('هذا البريد مسجّل من قبل. سجّل دخولك بدلاً من ذلك.','This email is already registered. Sign in instead.'),f:'e'};
     if(r.err==='weak_password')return {err:t('كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع أرقام.','The password is too weak. Use at least 8 characters with numbers.'),f:'p'};
     if(r.err==='validation_failed'||r.err==='email_address_invalid')return {err:t('البريد الإلكتروني غير مقبول. تأكد منه.','This email address was not accepted. Check it.'),f:'e'};
     if(r.err==='over_email_send_rate_limit'||r.err==='over_request_rate_limit')return {err:t('محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.','Too many attempts. Wait a minute and try again.'),f:'e'};
     return {err:errOf(r),f:'e'}}
    if(!r.data||!r.data.access_token)return {err:t('أرسلنا رابط تأكيد إلى بريدك. افتحه ثم سجّل دخولك.','We sent a confirmation link to your email. Open it, then sign in.'),f:'e'};
    return after(false)},
   login:async(em,dg,pw)=>{let e=em;if(!/@/.test(em)){const r=await sb.rpc('login_phone',{p_phone:dg,p_pw:pw});if(!r.ok)return {err:r.msg==='too_many'?t('محاولات كثيرة. انتظر شوي وحاول مرة ثانية.','Too many attempts. Wait a little and try again.'):errOf(r),f:'p'};if(!r.data)return {err:t('رقم الهاتف أو كلمة المرور غير صحيحة.','Wrong phone number or password.'),f:'p'};e=r.data}
    const r=await sb.signIn(e,pw);
    if(!r.ok){if(r.err==='invalid_credentials'||r.err==='invalid_grant')return {err:t('البريد أو كلمة المرور غير صحيحة.','Wrong email or password.'),f:'p'};
     if(r.err==='email_not_confirmed')return {err:t('أكّد بريدك أولاً من الرابط اللي أرسلناه لك.','Confirm your email first using the link we sent you.'),f:'e'};
     if(r.err==='over_request_rate_limit')return {err:t('محاولات كثيرة. انتظر دقيقة وحاول مرة ثانية.','Too many attempts. Wait a minute and try again.'),f:'p'};
     return {err:errOf(r),f:'p'}}
    return after(true)},
   buy:async(k,code)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};trk('checkout',k);await flush();
    let r=await sb.rpc('buy',{p_cid:pc.id,p_coupon:code||''});if(!r.ok&&r.err==='PGRST202'&&!code)r=await sb.rpc('buy',{p_cid:pc.id});
    if(!r.ok){const m=r.msg;if(m==='already_enrolled'){await refresh(true);return {no:(ST.inv.find(v=>v.k===k)||{}).no||''}}
     if(m==='course_unavailable')return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};
     if(m==='payment_required')return {err:t('الدفع الإلكتروني يتفعّل قريباً. للتسجيل في الدورات المدفوعة الحين تواصل معنا على واتساب.','Online payment is coming soon. To join a paid course now, contact us on WhatsApp.')};
     if(m==='suspended')return {err:t('حسابك موقوف. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.')};
     if(CPE[m])return {err:CPE[m]()};
     if(m==='not_signed_in'||r.status===401)return {err:t('انتهت جلستك. سجّل دخولك مرة ثانية.','Your session ended. Sign in again.'),out:true};
     return {err:errOf(r)}}
    MY.orders.push({id:String(r.data.no),data:r.data});MY.enr.push({id:ME.id+'|'+pc.id,cid:pc.id,data:{at:r.data.at,done:{},quiz:{},last:r.data.at}});pull();keepST();last=sig();
    setTimeout(()=>refresh(true),50);return {no:'ETQ-'+r.data.no}},
   coupon:async(k,code)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};const r=await sb.rpc('coupon_check',{p_cid:pc.id,p_code:code});
    if(!r.ok)return {err:errOf(r)};const x=r.data||{};if(x.err)return {err:(CPE[x.err]||CPE.coupon_invalid)()};return {code:x.code,disc:(+x.disc||0)*FXR()}},
   quiz:(k,n)=>{const pc=pcOf(k);if(!pc)return null;const it=its(pc)[n];if(!it||it.type!=='quiz')return null;const q=D.qz&&D.qz[it.quiz];if(!q||!Array.isArray(q.qs)||!q.qs.length)return null;
    const srv=!q.qs.some(x=>x&&x.a!=null);const qs=q.qs.map(x=>x&&Array.isArray(x.o)&&x.o.length>1?{q:tx2(x.t,1),qa:tx2(x.t,0),o:x.o.map(o=>tx2(o,1)),oa:x.o.map(o=>tx2(o,0)),a:srv?-1:+x.a||0}:null);
    if(srv){if(qs.some(x=>!x))return null;qs.srv=true;qs.qid=it.quiz;qs.pass=Math.min(100,Math.max(1,+q.pass||70))}return srv?qs:qs.filter(Boolean)},
   qsub:async(k,n,ans)=>{const pc=pcOf(k);if(!pc)return {err:t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};const it=its(pc)[n];if(!it||!it.quiz)return {err:errOf({status:500})};
    await flush();const r=await sb.rpc('quiz_submit',{p_cid:pc.id,p_qid:it.quiz,p_ans:ans});
    if(!r.ok){const m=r.msg;return {err:m==='no_access'?t('انتهت مدة وصولك لهذه الدورة.','Your access to this course has ended.'):m==='too_many'?t('محاولات كثيرة خلال ساعة. ارجع بعد شوي.','Too many attempts this hour. Come back a bit later.'):r.status===401?t('انتهت جلستك. سجّل دخولك مرة ثانية.','Your session ended. Sign in again.'):errOf(r)}}
    const x=r.data||{};const e=MY.enr.find(z=>z.cid===pc.id);if(e){const ed=e.data||{};ed.quiz=ed.quiz||{};ed.quiz[it.id]={best:x.best,tries:((ed.quiz[it.id]||{}).tries||0)+1,passed:x.best>=x.pass};if(x.passed){ed.done=ed.done||{};ed.done[it.id]=ed.done[it.id]||Date.now()}e.data=ed}
    return {sc:+x.sc||0,n:+x.n||0,pass:+x.pass||70,a:x.a||[],passed:!!x.passed}},
   cert:no=>{const c=CC[no];if(c!==undefined)return c||null;CC[no]={wait:1};sb.rpc('verify_cert',{p_no:no}).then(r=>{if(!r.ok){delete CC[no];CC[no]={fail:1}}else{const x=r.data;CC[no]=x?{k:(()=>{const pc=D&&D.courses.find(c=>c.id===x.cid);return pc?keyOf(pc):''})(),no:x.no,at:x.at,n:x.n,rev:!!x.rev,code:x.code}:false}
     try{const p=parse(location.hash);if(open==='verify'&&p&&p[0]==='verify'&&String(p[1]||'').toUpperCase()===no)R.verify(p[1])}catch(e){}if(CC[no]&&CC[no].fail)delete CC[no]});return {wait:1}},
   recover:async v=>{let e=v;if(!/@/.test(v)){const r=await sb.rpc('recover_phone',{p_phone:v.replace(/\D/g,'').slice(-8),p_redirect:location.origin+location.pathname});if(!r.ok)return {err:r.msg==='too_many'?t('محاولات كثيرة. انتظر شوي وحاول مرة ثانية.','Too many attempts. Wait a little and try again.'):errOf(r)};return {ok:true,e:v}}
    const r=await sb.recover(e,location.origin+location.pathname);if(!r.ok)return {err:r.err==='email_address_invalid'?t('البريد الإلكتروني غير صحيح.','This email address is not valid.'):r.err==='email_address_not_authorized'?t('إرسال رسائل الاسترجاع غير مفعّل في النسخة التجريبية. تواصل معنا على واتساب.','Reset emails are not enabled in this trial. Contact us on WhatsApp.'):r.err==='over_email_send_rate_limit'?t('أرسلنا رسائل كثيرة لهذا البريد. انتظر قليلاً وحاول مرة ثانية.','Too many emails sent. Wait a bit and try again.'):errOf(r)};return {ok:true,e}},
   setPw:async pw=>{const r=await sb.setPw(pw);if(!r.ok)return {err:r.err==='weak_password'?t('كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع أرقام.','The password is too weak. Use at least 8 characters with numbers.'):r.err==='same_password'?t('اختر كلمة مرور مختلفة عن القديمة.','Choose a password different from the old one.'):r.status===401?t('انتهت صلاحية الرابط. اطلب رابطاً جديداً.','The link expired. Request a new one.'):errOf(r)};
    REC=false;API.rec=false;return after(true)},
   get rec(){return REC},set rec(v){REC=v},
   msg:()=>lmsg()};
  const CC={};
  const CPE={coupon_invalid:()=>t('الكوبون غير صالح.','This coupon is not valid.'),coupon_expired:()=>t('الكوبون منتهي.','This coupon has expired.'),coupon_not_started:()=>t('الكوبون ما بدأ للحين.','This coupon has not started yet.'),
   coupon_other_course:()=>t('الكوبون مخصص لدورة ثانية.','This coupon is for another course.'),coupon_not_yours:()=>t('الكوبون مخصص لطالب آخر.','This coupon belongs to another student.'),coupon_used_up:()=>t('الكوبون استُخدم بالكامل.','This coupon has been fully used.'),course_unavailable:()=>t('هذه الدورة غير متاحة حالياً.','This course is not available right now.')};
  /* visit counters for the dashboard funnel (one per page and day) */
  const trk=(kind,key)=>{try{const d=new Date().toDateString(),id='etq-t-'+kind+(key||'');if(sessionStorage.getItem(id)===d)return;sessionStorage.setItem(id,d)}catch(e){}sb.rpc('track',{p_k:kind})};
  {const _c=R.course;R.course=(k,...a)=>{const r=_c(k,...a);if(r===true)trk('view',k);return r};const _k=R.checkout;R.checkout=(k,...a)=>{const r=_k(k,...a);if(r===true)trk('cart',k);return r}}
  trk('visit');
  sb.onOut(()=>{ME=null;if(ST.u){ST.u=null;ST.own={};ST.inv=[];keepST();try{renderSec();hdr();if(open&&open!=='login'){history.replaceState(null,'','#login');route()}}catch(e){}}});
  /* links from emails: password reset or sign-up confirmation */
  const fromLink=()=>{const ty=sb.fromHash(location.hash);REC=ty==='recovery';history.replaceState(null,'',REC?'#login':'#account');if(REC){ME=null;ST={own:{},inv:[],prev:ST.prev};keepST()}return ty};
  if(/access_token=/.test(location.hash))fromLink();
  addEventListener('hashchange',()=>{if(/access_token=/.test(location.hash)){fromLink();try{renderSec();hdr()}catch(e){}if(!REC)refresh(true)}});
  if(/error_code=|error=/.test(location.hash)){MSG=t('الرابط غير صالح أو انتهت صلاحيته. اطلب رابطاً جديداً.','This link is invalid or has expired. Request a new one.');history.replaceState(null,'','#login')}
  if(!sb.ses&&ST.u){ST={own:{},inv:[],prev:ST.prev};keepST()}
  /* ======================================================================
     site features fed by the dashboard: notifications, questions, reviews,
     lesson questions, surveys, abandoned checkouts, interest list, bundles,
     webinars, custom pages, certificate template, live presence
     ====================================================================== */
  const PUB=()=>(D&&D.pub)||{};
  const itemsOf=k=>(MY.items||[]).filter(x=>x.kind===k).map(x=>x.data);
  const TXI=a=>tx2(a,L());
  const ERR={payment_required:()=>t('الدفع الإلكتروني يتفعّل قريباً. للتسجيل في الدورات المدفوعة الحين تواصل معنا على واتساب.','Online payment is coming soon. To join a paid course now, contact us on WhatsApp.'),not_signed_in:()=>t('انتهت جلستك. سجّل دخولك مرة ثانية.','Your session ended. Sign in again.'),suspended:()=>t('حسابك موقوف. تواصل مع إتقان.','Your account is suspended. Contact Ettqan.'),
   too_many:()=>t('أرسلت رسائل كثيرة. انتظر قليلاً وحاول مرة ثانية.','You sent a lot of messages. Wait a bit and try again.'),empty:()=>t('اكتب رسالتك أولاً.','Write your message first.'),
   not_enrolled:()=>t('هذا متاح للمشتركين في الدورة فقط.','This is only for students enrolled in the course.'),already_reviewed:()=>t('أرسلت تقييمك لهذه الدورة من قبل.','You already reviewed this course.'),
   already_answered:()=>t('أرسلت إجاباتك من قبل. شكراً لك.','You already answered. Thank you.'),bundle_unavailable:()=>t('هذه الباقة غير متاحة حالياً.','This bundle is not available right now.'),
   already_enrolled:()=>t('أنت مشترك في كل دورات هذه الباقة.','You are already enrolled in every course of this bundle.'),webinar_unavailable:()=>t('هذه الندوة غير متاحة حالياً.','This webinar is not available right now.'),
   webinar_over:()=>t('انتهت هذه الندوة.','This webinar has ended.'),webinar_full:()=>t('اكتمل العدد في هذه الندوة.','This webinar is full.'),already_registered:()=>t('أنت مسجّل في هذه الندوة.','You are registered for this webinar.'),
   not_registered:()=>t('سجّل في الندوة أولاً.','Register for the webinar first.'),too_early:()=>t('رابط الندوة يفتح قبل موعدها بـ15 دقيقة.','The link opens 15 minutes before the start.'),
   missing:()=>t('اكتب اسمك ورقم هاتفك أو بريدك.','Enter your name and your phone or email.'),bad_email:()=>t('البريد الإلكتروني غير صحيح.','This email address is not valid.')};
  const callE=async(fn,args)=>{const r=await sb.rpc(fn,args);if(r.ok)return {ok:true,data:r.data};const m=r.msg;return {ok:false,err:(ERR[m]?ERR[m]():r.status===0?t('ما قدرنا نتصل بالخادم. تأكد من الإنترنت وحاول مرة ثانية.','We could not reach the server. Check your connection and try again.'):t('صار خطأ. حاول مرة ثانية بعد قليل.','Something went wrong. Try again shortly.')),code:m}};
  const loadItems=async()=>{if(!ME)return;const r=await sb.sel('items','select=id,kind,cid,at,data&sid=eq.'+sb.enc(ME.id)+'&order=at.desc&limit=300');if(r.ok)MY.items=r.data};
  const fdt=ms=>new Date(ms).toLocaleString(EN()?'en-GB':'ar-OM-u-nu-latn',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  const fday=ms=>new Date(ms).toLocaleDateString(EN()?'en-GB':'ar-OM-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
  const ftime=ms=>new Date(ms).toLocaleTimeString(EN()?'en-GB':'ar-OM-u-nu-latn',{hour:'2-digit',minute:'2-digit'});
  const msg=(el,tx,bad)=>{if(!el)return;el.hidden=false;el.textContent=tx;el.classList.toggle('bad',!!bad);el.classList.toggle('ok',!bad)};
  const pcByKey=k=>pcOf(k),keyByCid=cid=>{const pc=D&&D.courses.find(c=>c.id===cid);return pc?keyOf(pc):''};
  const RT=()=>+(PUB().rate)||RATE;
  const stars=(n,cls)=>`<span class="x-stars ${cls||''}" aria-label="${n} ${t('من 5','out of 5')}">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')}</span>`;
  /* live presence: tells the dashboard who has the site open right now */
  const doing=()=>{try{const p=parse(location.hash)||[],pc=p[1]&&pcOf(p[1]),cn=pc?(pc.code||tx2(pc.title,0)):'';
    if(p[0]==='learn'&&pc){const n=+(p[2]||0),it=its(pc)[n];return 'يذاكر '+cn+(it?' · '+(it.type==='quiz'?'اختبار: ':'درس: ')+tx2(it.title,0):'')}
    if(p[0]==='course')return 'يتصفح دورة '+cn;if(p[0]==='checkout')return 'في صفحة الدفع: '+cn;if(p[0]==='cert')return 'يشوف شهادته: '+cn;
    if(p[0]==='account')return ({inbox:'يقرأ الإشعارات',help:'في الأسئلة والدعم',webs:'في ندواته',plan:'في جدول المذاكرة'})[p[1]]||'في حسابه';
    if(p[0]==='x')return p[1]==='webinar'||p[1]==='webinars'?'يتصفح الندوات':p[1]==='bundle'?'يتصفح باقة':'يتصفح صفحة';
    return 'في الصفحة الرئيسية'}catch(e){return ''}};
  let pingAt=0,pingW='';
  const ping=async(force)=>{if(!ME||document.hidden)return;const w=doing();if(force!==true&&w===pingW&&Date.now()-pingAt<25000)return;pingAt=Date.now();pingW=w;
   let r=await sb.rpc('ping',{p_where:w});if(!r.ok&&r.status===404)r=await sb.rpc('ping',{});
   if(r.ok&&r.data==='dev'&&window.ETQ_REFRESH)ETQ_REFRESH()};
  addEventListener('hashchange',()=>setTimeout(()=>ping(),400));
  setInterval(()=>ping(true),30000);document.addEventListener('visibilitychange',ping);
  /* ---------- account: notifications ---------- */
  const unread=()=>itemsOf('inbox').filter(m=>!m.read).length;
  const acInbox=()=>{const L2=itemsOf('inbox').sort((a,b)=>b.at-a.at);if(unread()){sb.rpc('inbox_read',{}).then(r=>{if(r.ok){(MY.items||[]).forEach(x=>{if(x.kind==='inbox')x.data.read=true});const a=PG.account.querySelector('.ac-nav a[href="#account/inbox"] em');if(a)a.remove()}})}
   return L2.length?`<ul class="x-inbox">${L2.map(m=>`<li class="${m.read?'':'new'}">${IC.bell}<div><p dir="auto">${esc(TXI(m.text))}</p><span>${esc(fdt(m.at))}</span></div></li>`).join('')}</ul>`:`<div class="ac-empty">${IC.bell}<p>${t('ما عندك إشعارات للحين. تقارير تقدّمك وردودنا على أسئلتك تظهر هنا.','No notifications yet. Your progress reports and our replies appear here.')}</p></div>`};
  /* ---------- account: questions and support ---------- */
  const CATS=[['content',['سؤال عن محتوى الدورة','A question about the course']],['tech',['مشكلة تقنية','A technical problem']],['pay',['الدفع والفواتير','Payment and invoices']],['cert',['الشهادة','Certificate']],['other',['استفسار عام','General enquiry']]];
  const TST={open:[t('بانتظار الرد','Awaiting reply'),'w'],pend:[t('بانتظار ردّك','Awaiting you'),'a'],closed:[t('مغلق','Closed'),'n'],done:[t('مغلق','Closed'),'n']};
  let tkOpen=null;
  const acHelp=()=>{const tks=itemsOf('ticket').sort((a,b)=>(b.upd||b.at)-(a.upd||a.at)),mine=Object.keys(ST.own).filter(k=>BY[k]);
   const form=`<form class="x-form" id="x-tk" novalidate><h3>${t('اسأل سؤالاً أو اطلب مساعدة','Ask a question or get help')}</h3>
    <div class="x-g2"><div class="fld"><label for="tk-cat">${t('النوع','Type')}</label><select id="tk-cat" name="cat">${CATS.map(([k,l])=>`<option value="${k}">${esc(tx2(l,L()))}</option>`).join('')}</select><span class="err"></span></div>
    <div class="fld"><label for="tk-c">${t('الدورة','Course')}</label><select id="tk-c" name="c"><option value="">${t('بدون دورة محددة','No specific course')}</option>${mine.map(k=>`<option value="${k}">${esc(BY[k].code)}</option>`).join('')}</select><span class="err"></span></div></div>
    <div class="fld"><label for="tk-s">${t('العنوان','Subject')}</label><input id="tk-s" name="subj" maxlength="140" required><span class="err"></span></div>
    <div class="fld"><label for="tk-m">${t('رسالتك','Your message')}</label><textarea id="tk-m" name="m" rows="4" maxlength="2000" required></textarea><span class="err"></span></div>
    <div class="ac-a"><button class="btn g" type="submit">${t('إرسال','Send')}</button></div><p class="x-msg" role="status" hidden></p></form>`;
   const list=tks.length?`<ul class="x-tks">${tks.map(k=>{const s=TST[k.st]||TST.open,op=tkOpen===k.id;return `<li class="${op?'op':''}"><button type="button" class="x-tkh" data-tk="${esc(k.id)}" aria-expanded="${op}"><b dir="auto">${esc(TXI(k.subj))}</b><span class="x-pill ${s[1]}">${s[0]}</span><small>${esc(fdt(k.upd||k.at))}</small></button>
     ${op?`<div class="x-thread">${(k.msgs||[]).map(m=>`<div class="x-m ${m.by==='s'?'me':'them'}"><b>${m.by==='s'?t('أنت','You'):t('فريق إتقان','Ettqan team')}</b><p dir="auto">${esc(TXI(m.t))}</p><span>${esc(fdt(m.at))}</span></div>`).join('')}
      <form class="x-form x-rep" data-tk="${esc(k.id)}" novalidate><div class="fld"><label for="tr-${esc(k.id)}">${t('أضف رداً','Add a reply')}</label><textarea id="tr-${esc(k.id)}" name="m" rows="2" maxlength="2000"></textarea><span class="err"></span></div><div class="ac-a"><button class="btn o" type="submit">${t('إرسال الرد','Send reply')}</button></div></form></div>`:''}</li>`}).join('')}</ul>`:'';
   const lqs=(MY.items||[]).filter(x=>x.kind==='comment'&&x.data).map(x=>Object.assign({},x.data,{cid:x.data.cid||x.cid,at:x.data.at||x.at})),tms=v=>typeof v==='number'?v:(Date.parse(v)||0);lqs.sort((a,b)=>tms(b.at)-tms(a.at));
   const lql=lqs.length?`<ul class="x-tks x-lqa">${lqs.map(q=>{const pc=D&&(D.courses.find(c=>c.id===q.cid)||D.courses.find(c=>its(c).some(x=>x.id===q.item))),k=pc?keyOf(pc):'',L1=pc?its(pc):[],i=L1.findIndex(x=>x.id===q.item),it=L1[i];
     const where=[k&&BY[k]?BY[k].code:'',it?tx2(it.title,L()):''].filter(Boolean).join(' · ');
     return `<li><div class="x-lqh"><b dir="auto">${esc(TXI(q.text))}</b><span class="x-pill ${q.reply?'a':'w'}">${q.reply?t('تم الرد','Answered'):t('بانتظار الرد','Awaiting reply')}</span><small>${where?`<bdi>${esc(where)}</bdi> · `:''}${esc(fdt(q.at))}${it&&BY[k]?` · <a href="#learn/${esc(k)}/${i}">${t('افتح الدرس','Open the lesson')}</a>`:''}</small></div>${q.reply?`<div class="x-thread"><div class="x-m them"><b>${t('فريق إتقان','Ettqan team')}</b><p dir="auto">${esc(TXI(q.reply))}</p></div></div>`:''}</li>`}).join('')}</ul>`:'';
   return form+(tks.length?`<h3 class="x-h">${t('أسئلتك السابقة','Your questions')}</h3>`+list:'')+(lqs.length?`<h3 class="x-h">${t('أسئلتك على الدروس','Your lesson questions')}</h3>`+lql:'')};
  /* ---------- account: my webinars ---------- */
  const webs=()=>(PUB().webinars||[]).slice().sort((a,b)=>a.at-b.at);
  const myW=()=>itemsOf('wreg').map(r=>r.wid);
  const wState=w=>{const n=Date.now();return n>w.at+w.dur*6e4?'over':n>=w.at-15*6e4?'live':'soon'};
  const acWebs=()=>{const ids=myW(),L2=webs().filter(w=>ids.includes(w.id));
   return L2.length?`<ul class="x-wl">${L2.map(w=>{const s=wState(w);return `<li><div><b dir="auto">${esc(TXI(w.title))}</b><span>${esc(fday(w.at))} · ${esc(ftime(w.at))} · ${w.dur} ${t('دقيقة','min')}</span></div>${s==='live'?`<button type="button" class="btn g" data-join="${esc(w.id)}">${IC.live}${t('ادخل الندوة','Join now')}</button>`:s==='soon'?`<span class="x-pill w">${t('الرابط يفتح قبل الموعد بربع ساعة','Link opens 15 min before')}</span>`:`<span class="x-pill n">${t('انتهت','Ended')}</span>`}</li>`}).join('')}</ul><p class="x-msg" role="status" hidden></p>`:`<div class="ac-empty">${IC.live}<p>${t('ما سجّلت في أي ندوة للحين.','You have not registered for any webinar yet.')}</p>${webs().some(w=>wState(w)!=='over')?`<a class="btn g" href="#webinars">${t('شوف الندوات القادمة','See upcoming webinars')}</a>`:''}</div>`};
  HK.tabs=()=>{if(!ME)return [];const T=[['inbox',IC.bell,t('الإشعارات','Notifications'),unread()||null],['help',IC.users,t('أسئلتي والدعم','Questions and help'),itemsOf('ticket').filter(k=>k.st==='pend').length||null]];
   if(itemsOf('wreg').length||webs().some(w=>wState(w)!=='over'))T.push(['webs',IC.live,t('ندواتي','My webinars'),itemsOf('wreg').length||null]);return T};
  HK.acc={inbox:acInbox,help:acHelp,webs:acWebs};
  const reAcc=tab=>{if(open==='account'&&PG.account.dataset.tab===tab){const y=PG.account.scrollTop;R.account(tab);PG.account.scrollTop=y}};
  PG.account.addEventListener('click',async e=>{const h=e.target.closest('.x-tkh');if(h){tkOpen=tkOpen===h.dataset.tk?null:h.dataset.tk;reAcc('help');const b=PG.account.querySelector(`.x-tkh[data-tk="${tkOpen}"]`);if(b)b.focus();return}
   const j=e.target.closest('[data-join]');if(j){j.disabled=true;const r=await callE('web_link',{p_wid:j.dataset.join});j.disabled=false;const m=PG.account.querySelector('.x-msg');
    if(!r.ok){msg(m,r.err,true);return}if(!r.data){msg(m,t('ما أُضيف رابط الندوة للحين. تواصل معنا على واتساب.','The webinar link has not been added yet. Contact us on WhatsApp.'),true);return}window.open(r.data,'_blank','noopener')}},true);
  PG.account.addEventListener('submit',async e=>{const f=e.target;if(f.id==='x-tk'){e.preventDefault();e.stopImmediatePropagation();let ok=setErr(f.subj,f.subj.value.trim()?'':t('اكتب عنواناً قصيراً.','Write a short subject.'));ok=setErr(f.m,f.m.value.trim()?'':t('اكتب رسالتك.','Write your message.'))&&ok;if(!ok)return;
     busyBtn(f,true);const pc=f.c.value?pcOf(f.c.value):null;const r=await callE('item_add',{p_kind:'ticket',p_cid:pc?pc.id:'',p_data:{cat:f.cat.value,subj:f.subj.value.trim(),text:f.m.value.trim()}});busyBtn(f,false);
     if(!r.ok){msg(f.querySelector('.x-msg'),r.err,true);return}MY.items=[{id:r.data.id,kind:'ticket',cid:r.data.cid,at:r.data.at,data:r.data},...(MY.items||[])];tkOpen=r.data.id;reAcc('help');msg(PG.account.querySelector('#x-tk .x-msg'),t('وصلنا سؤالك، ونرد عليك هنا وفي الإشعارات.','We got your question. We will reply here and in your notifications.'));return}
    if(f.classList.contains('x-rep')){e.preventDefault();e.stopImmediatePropagation();if(!setErr(f.m,f.m.value.trim()?'':t('اكتب ردك.','Write your reply.')))return;busyBtn(f,true);const r=await callE('ticket_msg',{p_id:f.dataset.tk,p_text:f.m.value.trim()});busyBtn(f,false);
     if(!r.ok){setErr(f.m,r.err);return}const it=(MY.items||[]).find(x=>x.id===f.dataset.tk);if(it)it.data=r.data;reAcc('help')}},true);
  /* ---------- course page: reviews ---------- */
  HK.rev=(c,own)=>{const pc=pcOf(c.k),rv=pc?(PUB().reviews||[]).filter(r=>r.cid===pc.id):[],mineR=pc&&itemsOf('review').find(r=>r.cid===pc.id);
   const avg=rv.length?Math.round(rv.reduce((a,r)=>a+r.stars,0)/rv.length*10)/10:0;
   const list=rv.length?`<p class="x-avg">${stars(Math.round(avg))}<b>${avg}</b><span class="muted">${rv.length} ${t('تقييم','reviews')}</span></p><ul class="cp-rev">${rv.sort((a,b)=>b.at-a.at).map(r=>`<li><i aria-hidden="true">${esc((r.n||'؟')[0])}</i><div><b>${esc(r.n||t('طالب','Student'))}</b>${stars(r.stars,'sm')}<p dir="auto">${esc(TXI(r.text))}</p></div></li>`).join('')}</ul>`:`<p class="muted">${t('لا توجد تقييمات بعد.','No reviews yet.')}</p>`;
   let form='';if(own&&pc){if(mineR)form=`<p class="x-note">${mineR.st==='ok'?t('شكراً، تقييمك منشور.','Thank you, your review is published.'):t('شكراً، وصلنا تقييمك ويظهر بعد مراجعته.','Thank you. Your review will appear once it is checked.')}</p>`;
    else form=`<form class="x-form" id="x-rv" novalidate data-cid="${esc(pc.id)}"><h4>${t('قيّم الدورة','Review this course')}</h4><fieldset class="x-rate"><legend class="vh">${t('التقييم','Rating')}</legend>${[5,4,3,2,1].map(n=>`<input type="radio" name="s" id="rs${n}" value="${n}"${n===5?' checked':''}><label for="rs${n}" title="${n}">★</label>`).join('')}</fieldset>
     <div class="fld"><label for="rv-t">${t('رأيك في الدورة','Your thoughts')}</label><textarea id="rv-t" name="m" rows="3" maxlength="2000"></textarea><span class="err"></span></div><div class="ac-a"><button class="btn g" type="submit">${t('إرسال التقييم','Send review')}</button></div><p class="x-msg" role="status" hidden></p></form>`}
   return list+form};
  PG.course.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='x-rv')return;e.preventDefault();e.stopImmediatePropagation();if(!setErr(f.m,f.m.value.trim().length>=3?'':t('اكتب رأيك بجملة على الأقل.','Write at least a sentence.')))return;
   busyBtn(f,true);const r=await callE('item_add',{p_kind:'review',p_cid:f.dataset.cid,p_data:{stars:+(f.querySelector('input[name=s]:checked')||{value:5}).value,text:f.m.value.trim()}});busyBtn(f,false);
   if(!r.ok){msg(f.querySelector('.x-msg'),r.err,true);return}MY.items=[{id:r.data.id,kind:'review',cid:r.data.cid,at:r.data.at,data:r.data},...(MY.items||[])];f.outerHTML=`<p class="x-note">${t('شكراً، وصلنا تقييمك ويظهر بعد مراجعته.','Thank you. Your review will appear once it is checked.')}</p>`},true);
  /* ---------- course page (coming soon): interest list ---------- */
  HK.lead=c=>`<form class="x-form x-lead" id="x-lead" novalidate data-k="${esc(c.k)}"><div class="fld"><label for="ld-n">${t('الاسم','Name')}</label><input id="ld-n" name="n" autocomplete="name" value="${esc(ST.u?ST.u.n:'')}"><span class="err"></span></div>
   <div class="fld"><label for="ld-p">${t('رقم الهاتف','Phone')}</label><input id="ld-p" name="p" type="tel" inputmode="numeric" dir="ltr" autocomplete="tel" value="${esc(ST.u?ST.u.ph:'')}"><span class="err"></span></div>
   <div class="fld"><label for="ld-e">${t('البريد (اختياري)','Email (optional)')}</label><input id="ld-e" name="e" type="email" dir="ltr" autocomplete="email" value="${esc(ST.u?ST.u.e:'')}"><span class="err"></span></div>
   <button class="btn g" type="submit">${t('سجّل اهتمامي','Register my interest')}</button><p class="x-msg" role="status" hidden></p></form>`;
  const leadSubmit=async(f,cid,note)=>{const n=f.n.value.trim(),p=f.p.value.replace(/\D/g,''),em=f.e.value.trim();let ok=setErr(f.n,n.length>=2?'':t('اكتب اسمك.','Enter your name.'));
   ok=setErr(f.p,p.length>=8||(!p&&em)?'':t('اكتب رقم هاتف صحيح من 8 أرقام.','Enter a valid 8-digit phone number.'))&&ok;ok=setErr(f.e,!em||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)?'':t('البريد الإلكتروني غير صحيح.','This email address is not valid.'))&&ok;if(!ok)return;
   busyBtn(f,true);const r=await callE('lead_add',{p_name:n,p_phone:p,p_email:em,p_cid:cid||'',p_note:note||''});busyBtn(f,false);
   if(!r.ok){msg(f.querySelector('.x-msg'),r.err,true);return}f.innerHTML=`<p class="x-note ok">${IC.chk}${t('تم تسجيل اهتمامك. نتواصل معك أول ما يفتح التسجيل.','Your interest is registered. We will contact you as soon as registration opens.')}</p>`};
  PG.course.addEventListener('submit',e=>{const f=e.target;if(f.id!=='x-lead')return;e.preventDefault();e.stopImmediatePropagation();const c=BY[f.dataset.k];leadSubmit(f,'',t('مهتم بدورة ','Interested in ')+(c?c.code:f.dataset.k))},true);
  /* ---------- learn page: a question about this lesson + surveys ---------- */
  /* ---------- lesson videos (only for students with access) and access expiry ---------- */
  const MED={},medBusy={};let ACC={};
  const vimeoSrc=v=>{v=String(v||'').trim();if(!v)return '';let m=v.match(/(?:vimeo\.com\/(?:video\/)?)?(\d{5,12})(?:[\/?#](?:h=)?([0-9a-f]{6,20}))?/i);
   if(m)return 'https://player.vimeo.com/video/'+m[1]+'?dnt=1&title=0&byline=0&portrait=0'+(m[2]?'&h='+m[2]:'');
   m=v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);if(m)return 'https://www.youtube-nocookie.com/embed/'+m[1]+'?rel=0';return ''};
  const medLoad=async cid=>{if(MED[cid]||medBusy[cid])return;medBusy[cid]=true;try{const r=await sb.rpc('lesson_media',{p_cid:cid});if(r.ok&&r.data&&typeof r.data==='object'){MED[cid]=r.data;medShow()}}finally{medBusy[cid]=false}};
  const medShow=()=>{const p=parse(location.hash);if(!p||p[0]!=='learn')return;const pc=pcOf(p[1]);if(!pc||!MED[pc.id])return;const n=+(PG.learn.dataset.i||0),it=its(pc)[n],box=PG.learn.querySelector('.ln-video:not(.isq)');if(!it||!box)return;
   if(ST.u&&it.type!=='quiz'){const ok=vwKey(pc.id,it.id),ov=VW[ok]=VW[ok]||{w:0};if(!ov.open&&!ov.asked){ov.asked=1;sb.rpc('lesson_open',{p_cid:pc.id,p_lid:it.id}).then(r=>{if(r.ok&&r.data)ov.open=+r.data||Date.now()}).catch(()=>{})}}
   const src=vimeoSrc(MED[pc.id][it.id]);if(!src||box.dataset.src===src)return;box.dataset.src=src;box.classList.add('has-v');
   box.innerHTML=`<iframe src="${esc(src)}" title="${esc(tx2(it.title,L()))}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><span class="ln-wm">${esc(ST.u?ST.u.e:'')}</span>`;vwOpen(pc.id,it,box)};
  /* lesson watch tracking: the server records when the lesson was opened; Vimeo reports real playback */
  const VW={},vwKey=(c,l)=>c+'|'+l,VO='https://player.vimeo.com';
  const vwMsg=m=>{const x=PG.learn.querySelector('.ln-msg');if(x)x.textContent=m};
  const vwOpen=(cid,it,box)=>{const k=vwKey(cid,it.id);const v=VW[k]=VW[k]||{w:0};
   if(!v.open)sb.rpc('lesson_open',{p_cid:cid,p_lid:it.id}).then(r=>{if(r.ok&&r.data)v.open=+r.data||Date.now()});
   const f=box.querySelector('iframe');if(f&&f.src.indexOf(VO+'/')===0)f.dataset.vw=k};
  addEventListener('message',e=>{if(e.origin!==VO)return;let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(x){return}}if(!d||typeof d!=='object')return;
   const f=[...document.querySelectorAll('iframe[data-vw]')].find(x=>x.contentWindow===e.source);if(!f)return;const v=VW[f.dataset.vw];if(!v)return;
   if(d.event==='ready'){['playProgress','ended'].forEach(n=>f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:n}),VO));return}
   if(d.event==='playProgress'&&d.data){const sc=+d.data.seconds||0,du=+d.data.duration||0;if(v.last!=null){const dt=sc-v.last;if(dt>0&&dt<=3)v.w+=dt}v.last=sc;if(du>0)v.du=du}
   if(!v.ok&&v.du&&(v.w>=v.du*0.8||(d.event==='ended'&&v.w>=v.du*0.8))){v.ok=true;vwMsg(t('شاهدت معظم الدرس، تقدر الحين تعلّمه مكتمل.','You watched most of the lesson. You can mark it complete now.'))}});
  PG.learn.addEventListener('click',e=>{const b=e.target.closest('#ln-done');if(!b)return;const p=parse(location.hash);const k=PG.learn.dataset.k||(p&&p[1]);const pc=k&&pcOf(k);if(!pc||!MED[pc.id])return;
   const i=+b.dataset.i,it=its(pc)[i];if(!it)return;const src=vimeoSrc(MED[pc.id][it.id]);if(!src)return;const o=ST.own[k];if(o&&(o.done||[]).includes(i))return;
   const v=VW[vwKey(pc.id,it.id)]||{},tOK=!!v.open&&Date.now()-v.open>=(+it.dur||0)*6e4*0.4,wOK=src.indexOf(VO+'/')===0?!!v.ok:true;
   if(tOK&&wOK)return;e.preventDefault();e.stopImmediatePropagation();
   vwMsg(t('كمّل مشاهدة الفيديو أولاً، ويُحتسب الدرس بعد مشاهدة معظمه.','Keep watching first. The lesson counts once you have watched most of it.'))},true);
  {const _l=R.learn;R.learn=(k,i)=>{const pc=pcOf(k);
    if(pc&&ST.u&&ACC[pc.id]===false){setBack('learn','#account',t('دوراتي','My courses'));body('learn').innerHTML=`<div class="wrap x-exp"><div class="xw-empty">${IC.lock}<h3>${t('انتهت مدة وصولك لهذه الدورة','Your access to this course has ended')}</h3><p>${t('تقدر تجدد اشتراكك وترجع تكمل من نفس المكان. تقدمك محفوظ.','Renew to continue from where you stopped. Your progress is saved.')}</p><a class="btn g" href="https://wa.me/96872720004" target="_blank" rel="noopener">${t('جدد عبر واتساب','Renew on WhatsApp')}</a></div></div>`;return true}
    const r=_l(k,i);if(r===true&&pc){if(MED[pc.id])medShow();else medLoad(pc.id)}return r}}
  HK.learn=(k,i)=>{const pc=pcOf(k);if(!pc)return '';const it=its(pc)[i];if(!it)return '';const qs=itemsOf('comment').filter(c=>c.item===it.id).sort((a,b)=>a.at-b.at);
   return `<section class="x-lq"><h3>${t('عندك سؤال عن هذا الدرس؟','A question about this lesson?')}</h3>${qs.length?`<ul class="x-lql">${qs.map(q=>`<li><p dir="auto">${esc(TXI(q.text))}</p>${q.reply?`<div class="x-ans"><b>${t('رد إتقان','Ettqan replied')}</b><p dir="auto">${esc(TXI(q.reply))}</p></div>`:`<span class="x-pill w">${t('بانتظار الرد','Awaiting reply')}</span>`}</li>`).join('')}</ul>`:''}
    <form class="x-form" id="x-lqf" novalidate data-cid="${esc(pc.id)}" data-it="${esc(it.id)}"><div class="fld"><label for="lq-m" class="vh">${t('سؤالك','Your question')}</label><textarea id="lq-m" name="m" rows="2" maxlength="2000" placeholder="${t('اكتب سؤالك ويوصل للمدرب مباشرة','Type your question and it goes straight to the instructor')}"></textarea><span class="err"></span></div><div class="ac-a"><button class="btn o" type="submit">${t('أرسل السؤال','Send question')}</button></div><p class="x-msg" role="status" hidden></p></form></section>`};
  PG.learn.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='x-lqf')return;e.preventDefault();e.stopImmediatePropagation();if(!setErr(f.m,f.m.value.trim()?'':t('اكتب سؤالك.','Write your question.')))return;
   busyBtn(f,true);const r=await callE('item_add',{p_kind:'comment',p_cid:f.dataset.cid,p_data:{item:f.dataset.it,text:f.m.value.trim()}});busyBtn(f,false);if(!r.ok){msg(f.querySelector('.x-msg'),r.err,true);return}
   MY.items=[{id:r.data.id,kind:'comment',cid:r.data.cid,at:r.data.at,data:r.data},...(MY.items||[])];const sec=f.closest('.x-lq'),k=PG.learn.dataset.k,i=+PG.learn.dataset.i;sec.outerHTML=HK.learn(k,i);msg(PG.learn.querySelector('#x-lqf .x-msg'),t('وصل سؤالك، ونرد عليك هنا وفي الإشعارات.','Your question was sent. We will reply here and in your notifications.'))},true);
  /* surveys: halfway and at the end of a course */
  let svOpen=false;const svSkip=new Set();
  const svDue=k=>{const pc=pcOf(k);if(!pc||!ME)return null;const p=prog(k),ans=new Set(itemsOf('sresp').map(r=>r.sv+'|'+r.cid));
   return (PUB().surveys||[]).find(v=>(v.cids==='all'||(Array.isArray(v.cids)&&v.cids.includes(pc.id)))&&((v.trig==='half'&&p>=50)||(v.trig==='complete'&&p>=100))&&!ans.has(v.id+'|'+pc.id)&&!svSkip.has(v.id+'|'+pc.id)&&Array.isArray(v.qs)&&v.qs.length)};
  const svShow=(k,v)=>{if(svOpen||$i('x-sv'))return;const pc=pcOf(k);svOpen=true;const prev=document.activeElement;
   const q=x=>x.k==='nps'?`<fieldset class="x-sq"><legend dir="auto">${esc(TXI(x.t))}</legend><div class="x-nps">${Array.from({length:11},(_,n)=>`<label><input type="radio" name="${esc(x.id)}" value="${n}"><span>${n}</span></label>`).join('')}</div><div class="x-npsl"><span>${t('مستبعد','Not likely')}</span><span>${t('أكيد','Very likely')}</span></div></fieldset>`
    :x.k==='rate'?`<fieldset class="x-sq"><legend dir="auto">${esc(TXI(x.t))}</legend><div class="x-rate">${[5,4,3,2,1].map(n=>`<input type="radio" name="${esc(x.id)}" id="${esc(x.id)}_${n}" value="${n}"><label for="${esc(x.id)}_${n}" title="${n}">★</label>`).join('')}</div></fieldset>`
    :x.k==='choice'?`<fieldset class="x-sq"><legend dir="auto">${esc(TXI(x.t))}</legend><div class="x-ch">${(x.o||[]).map((o,n)=>`<label><input type="radio" name="${esc(x.id)}" value="${n}"><span dir="auto">${esc(TXI(o))}</span></label>`).join('')}</div></fieldset>`
    :`<div class="fld x-sq"><label for="sv-${esc(x.id)}" dir="auto">${esc(TXI(x.t))}</label><textarea id="sv-${esc(x.id)}" name="${esc(x.id)}" rows="2" maxlength="1000"></textarea></div>`;
   const w=document.createElement('div');w.id='x-sv';w.className='gft x-svw';
   w.innerHTML=`<form class="gft-card x-svc" role="dialog" aria-modal="true" aria-labelledby="sv-h" novalidate><div class="x-svh"><h2 id="sv-h" dir="auto">${esc(TXI(v.name))}</h2><p>${v.trig==='half'?t('وصلت لمنتصف الدورة. رأيك يساعدنا نحسّنها لك.','You are halfway through. Your view helps us improve it for you.'):t('مبروك على إتمام الدورة! شاركنا رأيك في دقيقة.','Congratulations on finishing! Share your view in a minute.')}</p></div>
    <div class="x-svb">${v.qs.map(q).join('')}</div><p class="x-msg" role="status" hidden></p><div class="gft-act"><button class="btn g" type="submit">${t('إرسال','Send')}</button><button type="button" class="gft-later" data-sv="x">${t('لاحقاً','Later')}</button></div></form>`;
   document.body.appendChild(w);const ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';requestAnimationFrame(()=>{w.classList.add('on');const f=w.querySelector('input,textarea');if(f)f.focus()});
   const close=()=>{w.remove();document.documentElement.style.overflow=ov;svOpen=false;removeEventListener('keydown',key,true);if(prev&&prev.focus&&document.contains(prev))try{prev.focus()}catch(x){}};
   const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();svSkip.add(v.id+'|'+pc.id);close()}};addEventListener('keydown',key,true);
   w.addEventListener('click',e=>{if(e.target.closest('[data-sv="x"]')){svSkip.add(v.id+'|'+pc.id);close()}});
   w.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,a={};let miss=0;v.qs.forEach(x=>{if(x.k==='text'){const val=(f.elements[x.id]||{}).value||'';a[x.id]=[val.trim(),val.trim()]}else{const c=f.querySelector(`input[name="${CSS.escape(x.id)}"]:checked`);if(c)a[x.id]=+c.value;else miss++}});
    if(miss){msg(f.querySelector('.x-msg'),t('جاوب على كل الأسئلة اللي فيها اختيارات.','Answer every multiple-choice question.'),true);return}
    busyBtn(f,true);const r=await callE('item_add',{p_kind:'sresp',p_cid:pc.id,p_data:{sv:v.id,a}});busyBtn(f,false);
    if(!r.ok&&r.code!=='already_answered'){msg(f.querySelector('.x-msg'),r.err,true);return}if(r.ok)MY.items=[{id:r.data.id,kind:'sresp',cid:pc.id,at:r.data.at,data:r.data},...(MY.items||[])];
    f.innerHTML=`<div class="x-svh"><h2>${t('شكراً لك','Thank you')}</h2><p>${t('وصلنا رأيك.','We got your answers.')}</p></div><div class="gft-act"><button type="button" class="btn g" data-sv="x">${t('إغلاق','Close')}</button></div>`;f.querySelector('button').focus()})};
  /* ---------- after each page opens ---------- */
  HK.after=(p,a)=>{if(p==='checkout'&&ME){const pc=pcOf(a);if(pc)sb.rpc('cart_touch',{p_cid:pc.id})}
   if(p==='learn'&&ME){const v=svDue(a);if(v)setTimeout(()=>{if(open==='learn'&&PG.learn.dataset.k===a&&!document.querySelector('#qz .qz-q'))svShow(a,v)},700)}};
  /* ---------- main page: bundles and webinars; menu: custom pages ---------- */
  const bFull=b=>b.cids.reduce((s,cid)=>{const k=keyByCid(cid);return s+(k&&BY[k]?BY[k].price:0)},0);
  const bOk=b=>b.cids.every(cid=>{const k=keyByCid(cid);return k&&BY[k]&&!BY[k].hid})&&b.cids.length>1;
  HK.sec=()=>{const host=$i('crs-soon');if(!host)return;let x=$i('crs-x');if(!x){x=document.createElement('div');x.id='crs-x';host.parentNode.insertBefore(x,host)}
   const bs=(PUB().bundles||[]).filter(bOk),ws=webs().filter(w=>wState(w)!=='over').slice(0,3),l=L();
   x.innerHTML=(bs.length?`<section class="x-sec"><h3>${t('باقات الدورات','Course bundles')}</h3><ul class="x-bgrid">${bs.map(b=>{const full=bFull(b),pr=Math.round(b.price*RT()*100)/100,sv=full>pr?Math.round((1-pr/full)*100):0;return `<li><a href="#bundle/${esc(b.id)}"><b dir="auto">${esc(tx2(b.title,l))}</b><span class="x-bc">${b.cids.map(cid=>`<bdi>${esc(BY[keyByCid(cid)].code)}</bdi>`).join('<i>+</i>')}</span><span class="x-bp"><strong>${usd(pr)}</strong>${full>pr?`<s>${usd(full)}</s><em>${t('توفير','Save')} ${sv}%</em>`:''}</span></a></li>`}).join('')}</ul></section>`:'')
    +(ws.length?`<section class="x-sec"><div class="x-sech"><h3>${t('الندوات القادمة','Upcoming webinars')}</h3><a class="lnk" href="#webinars">${t('كل الندوات','All webinars')}</a></div><ul class="x-wgrid">${ws.map(w=>`<li><a href="#webinar/${esc(w.id)}"><span class="x-wd"><b>${new Date(w.at).getDate()}</b>${esc(new Date(w.at).toLocaleDateString(EN()?'en-GB':'ar-OM',{month:'short'}))}</span><div><b dir="auto">${esc(TXI(w.title))}</b><span>${esc(ftime(w.at))} · ${w.price?usd(Math.round(w.price*RT()*100)/100):t('مجانية','Free')}</span></div></a></li>`).join('')}</ul></section>`:'');
   const nv=$i('mainnav');if(nv&&!nv.querySelector('[data-x]')){const ct=nv.querySelector('a[href="#contact"]'),a=document.createElement('a');a.href='#webinars';a.dataset.x='1';a.textContent=t('الندوات','Webinars');nv.insertBefore(a,ct||null)}
   else if(nv){const a=nv.querySelector('a[data-x]');if(a&&a.textContent!==t('الندوات','Webinars'))a.textContent=t('الندوات','Webinars')}};
  /* ---------- extra pages: #webinars, #webinar/id, #bundle/id, #page/slug ---------- */
  const xb=()=>PG.x.querySelector('.x-body');
  R.x=(kind,id)=>{const l=L(),P=PUB();
   if(kind!=='webinars'&&!Array.isArray(P.webinars)){setBack('x','#top',t('العودة إلى الموقع','Back to the site'));xb().innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><h2>${t('جارٍ التحميل…','Loading…')}</h2></div></div></div>`;return true}
   if(kind==='page'){const p=(P.pages||[]).find(x=>x.slug===id);if(!p)return false;setBack('x','#top',t('العودة إلى الموقع','Back to the site'));
    const body=String(tx2(p.body,l)||'').split(/\n{2,}/).map(par=>`<p dir="auto">${esc(par).replace(/\n/g,'<br>')}</p>`).join('');
    xb().innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><h2 dir="auto">${esc(tx2(p.title,l))}</h2></div></div></div><div class="wrap x-page">${body||`<p class="muted">${t('ما فيه محتوى في هذه الصفحة للحين.','This page has no content yet.')}</p>`}</div>`;return true}
   if(kind==='webinars'){setBack('x','#courses',t('العودة إلى الدورات','Back to courses'));const ws=webs(),up=ws.filter(w=>wState(w)!=='over');wiLoad();
    const [f,...rest]=up;
    xb().innerHTML=`<div class="cp-hero xw-top"><div class="wrap cp-hw"><div><span class="k">${t('مباشر عبر الإنترنت','Live online')}</span><h2>${t('الندوات التدريبية','Webinars')}</h2><p class="cp-sub">${t('جلسات مباشرة قصيرة مع مدربي إتقان. سجّل مقعدك، ويفتح لك رابط الدخول قبل الموعد بربع ساعة.','Short live sessions with Ettqan trainers. Book your seat, and your join link opens 15 minutes before the start.')}</p></div></div></div>
     <div class="wrap xw-wrap">${up.length?`<article class="xw-feat">${wCover(f,'xw-fc')}<div class="xw-fb"><p class="xw-when">${IC.cal}<span>${esc(fday(f.at))} · ${esc(ftime(f.at))}</span></p><h3 dir="auto"><a href="#webinar/${esc(f.id)}">${esc(TXI(f.title))}</a></h3>${TXI(f.desc)?`<p class="xw-ds" dir="auto">${esc(String(TXI(f.desc)).split(/\n+/)[0])}</p>`:''}${wFacts(f)}<div class="xw-fa"><span class="xw-pr">${wPrice(f)}</span>${wBtn(f)}</div></div></article>
      ${rest.length?`<h3 class="xw-h">${t('ندوات قادمة بعدها','More upcoming webinars')}</h3><ul class="xw-grid">${rest.map(w=>`<li class="xw-card">${wCover(w,'xw-cc')}<div class="xw-cb"><p class="xw-when">${esc(fday(w.at))} · ${esc(ftime(w.at))}</p><h4 dir="auto"><a href="#webinar/${esc(w.id)}">${esc(TXI(w.title))}</a></h4><p class="xw-meta">${w.dur} ${t('دقيقة','min')}${w.seats?` · ${Math.max(0,w.seats-w.taken)} ${t('مقعد متبقٍ','seats left')}`:''}</p><div class="xw-ca"><span class="xw-pr">${wPrice(w)}</span><a class="xw-lk" href="#webinar/${esc(w.id)}">${myW().includes(w.id)?t('مسجّل','Registered'):t('التفاصيل','Details')}</a></div></div></li>`).join('')}</ul>`:''}`
      :`<div class="xw-empty">${IC.live}<h3>${t('ما فيه ندوات قادمة حالياً','No upcoming webinars right now')}</h3><p>${t('ننزّل الندوات الجديدة هنا أول بأول. تابعنا قريباً.','New webinars appear here as soon as they are announced. Check back soon.')}</p><a class="btn o" href="#courses">${t('تصفح الدورات','Browse courses')}</a></div>`}</div>`;return true}
   if(kind==='webinar'){const w=webs().find(x=>x.id===id);if(!w)return false;setBack('x','#webinars',t('كل الندوات','All webinars'));wiLoad();const reg=myW().includes(w.id),s=wState(w),left=w.seats?Math.max(0,w.seats-w.taken):null,pr=w.price?Math.round(w.price*RT()*100)/100:0;
    const learn=String(TXI(w.learn)||'').split(/\n+/).map(x=>x.trim()).filter(Boolean),desc=String(TXI(w.desc)||'').split(/\n+/).filter(Boolean);
    xb().innerHTML=`<div class="cp-hero xw-hero"><div class="wrap xw-hg"><div class="xw-ht"><span class="k">${s==='live'?t('مباشرة الآن','Live now'):t('ندوة مباشرة عبر الإنترنت','Live online webinar')}</span><h2 dir="auto">${esc(TXI(w.title))}</h2>${desc[0]?`<p class="cp-sub" dir="auto">${esc(desc[0])}</p>`:''}<ul class="cp-chips"><li>${IC.cal}${esc(fday(w.at))}</li><li>${IC.clock}${esc(ftime(w.at))} · ${w.dur} ${t('دقيقة','min')}</li>${w.host?`<li>${IC.user}${esc(TXI(w.host))}</li>`:''}</ul></div>${wCover(w,'xw-hc')}</div></div>
     <div class="wrap cp-body xw-body"><div class="cp-main">
      <section class="cp-sec"><h3>${t('عن الندوة','About this webinar')}</h3>${desc.map(x=>`<p dir="auto">${esc(x)}</p>`).join('')||`<p class="muted">${t('التفاصيل تنزل قريباً.','Details coming soon.')}</p>`}</section>
      ${learn.length?`<section class="cp-sec"><h3>${t('وش راح تستفيد','What you will learn')}</h3><ul class="xw-learn">${learn.map(x=>`<li dir="auto">${IC.chk}<span>${esc(x)}</span></li>`).join('')}</ul></section>`:''}
      <section class="cp-sec"><h3>${t('كيف تحضر','How to join')}</h3><ol class="xw-steps"><li><b>${t('سجّل مقعدك','Book your seat')}</b><span>${pr?t('ادفع من صفحة الندوة، ويوصلك تأكيد التسجيل في حسابك.','Pay on this page and the confirmation appears in your account.'):t('التسجيل مجاني، ويوصلك التأكيد في حسابك.','Registration is free, and the confirmation appears in your account.')}</span></li><li><b>${t('ادخل قبل الموعد','Join before the start')}</b><span>${t('رابط الدخول يفتح هنا وفي حسابك قبل الموعد بربع ساعة.','The join link opens here and in your account 15 minutes before.')}</span></li><li><b>${t('تابع مباشرة','Take part live')}</b><span>${t('اسأل المدرب وشارك في النقاش طول الندوة.','Ask the trainer and join the discussion throughout.')}</span></li></ol></section>
     </div>
     <aside class="cp-buy xw-buy"><div class="xw-date"><span class="xw-dd"><b>${new Date(w.at).getDate()}</b>${esc(new Date(w.at).toLocaleDateString(EN()?'en-GB':'ar-OM',{month:'long'}))}</span><span class="xw-dt"><b>${esc(new Date(w.at).toLocaleDateString(EN()?'en-GB':'ar-OM',{weekday:'long'}))}</b>${esc(ftime(w.at))} · ${w.dur} ${t('دقيقة','min')}</span></div>
      ${s==='soon'?`<p class="xw-cd">${IC.clock}<span>${wLeft(w)}</span></p>`:''}
      ${w.seats?`<div class="xw-seats"><div class="xw-sb"><i style="width:${Math.min(100,Math.round(w.taken/w.seats*100))}%"></i></div><span>${left?`${left} ${t('مقعد متبقٍ من','seats left of')} ${w.seats}`:t('اكتمل العدد','Fully booked')}</span></div>`:''}
      ${reg?`<div class="cp-owned">${IC.chk}<span>${t('أنت مسجّل في هذه الندوة','You are registered')}</span></div>${s==='live'?`<button type="button" class="btn g" data-wjoin="${esc(w.id)}">${IC.live}${t('ادخل الندوة','Join now')}</button>`:`<p class="muted x-sm">${s==='over'?t('انتهت الندوة.','The webinar has ended.'):t('يفتح رابط الدخول هنا وفي حسابك قبل الموعد بربع ساعة.','The join link opens here and in your account 15 minutes before the start.')}</p>`}`
      :s==='over'?`<p class="muted">${t('انتهت هذه الندوة.','This webinar has ended.')}</p>`:left===0?`<p class="muted">${t('اكتمل العدد.','Fully booked.')}</p>`
      :`<p class="cp-price"><b>${pr?usd(pr):t('مجانية','Free')}</b>${pr?`<small>≈ ${omr3(pr)}</small>`:''}</p><button type="button" class="btn g" data-wbuy="${esc(w.id)}">${pr?t('سجّل وادفع','Register and pay'):t('سجّل مجاناً','Register for free')}</button>${pr?`<p class="muted x-sm">${IC.lock}${t('الدفع عبر أموال باي (تجريبي حالياً)','Payment via Amwal Pay (simulated in this trial)')}</p>`:''}`}<p class="x-msg" role="status" hidden></p></aside></div>`;return true}
   if(kind==='bundle'){const b=(P.bundles||[]).find(x=>x.id===id);if(!b||!bOk(b))return false;setBack('x','#courses',t('العودة إلى الدورات','Back to courses'));const full=bFull(b),pr=Math.round(b.price*RT()*100)/100,ks=b.cids.map(keyByCid),have=ks.filter(k=>owns(k)).length;
    xb().innerHTML=`<div class="cp-hero"><div class="wrap cp-hw"><div><span class="k">${t('باقة دورات','Course bundle')}</span><h2 dir="auto">${esc(tx2(b.title,l))}</h2><p class="cp-sub">${ks.length} ${t('دورات بسعر واحد','courses for one price')}${full>pr?` · ${t('توفّر','you save')} ${usd(full-pr)}`:''}</p></div></div></div>
     <div class="wrap cp-body"><div class="cp-main"><section class="cp-sec"><h3>${t('الدورات في الباقة','Courses in the bundle')}</h3><ul class="ac-courses x-bl">${ks.map(k=>{const c=BY[k];return `<li><img src="${cover(c)}" alt=""><div><h3>${bd(c.t[l])}</h3><p class="muted">${t(arN(c.lec,'درس واحد','درسان','دروس','درساً'),c.lec+' lessons')} · ${usd(c.price)}${owns(k)?` · ${t('مشترك فيها','enrolled')}`:''}</p><a class="lnk" href="#course/${k}">${t('تفاصيل الدورة','Course details')}</a></div></li>`}).join('')}</ul></section></div>
     <aside class="cp-buy"><p class="cp-price"><b>${usd(pr)}</b>${full>pr?`<s>${usd(full)}</s>`:''}<small>≈ ${omr3(pr)}</small></p>${have===ks.length?`<div class="cp-owned">${IC.chk}<span>${t('أنت مشترك في كل دورات الباقة','You own every course in this bundle')}</span></div>`:`${have?`<p class="muted x-sm">${t('عندك بعض الدورات، والباقي يُضاف لحسابك.','You own some of these. The rest are added to your account.')}</p>`:''}<button type="button" class="btn g" data-bbuy="${esc(b.id)}">${t('اشترِ الباقة','Buy the bundle')}</button><p class="muted x-sm">${IC.lock}${t('الدفع عبر أموال باي (تجريبي حالياً)','Payment via Amwal Pay (simulated in this trial)')}</p>`}<p class="x-msg" role="status" hidden></p></aside></div>`;return true}
   return false};
  let WI={},wiV='',wiBusy=false;
  const wiKey=()=>webs().filter(w=>w.img).map(w=>w.img).join('|');
  const wiLoad=async()=>{const k=wiKey();if(!k||k===wiV||wiBusy)return;wiBusy=true;try{const r=await sb.sel('content','select=data&id=eq.m:wimg');if(r.ok&&r.data[0]&&r.data[0].data){WI=r.data[0].data;wiV=k;
    document.querySelectorAll('[data-wimg]').forEach(el=>{const u=WI[el.dataset.wimg];if(u&&!el.querySelector('img')){const im=new Image();im.alt='';im.decoding='async';im.src=u;el.classList.add('has');el.prepend(im)}})}}finally{wiBusy=false}};
  const wCover=(w,cls)=>{const d=new Date(w.at),u=w.img&&WI[w.id];return `<div class="xw-cov ${cls}${u?' has':''}" data-wimg="${esc(w.id)}">${u?`<img src="${u}" alt="" decoding="async">`:''}<span class="xw-art" aria-hidden="true"><b>${d.getDate()}</b><small>${esc(d.toLocaleDateString(EN()?'en-GB':'ar-OM',{month:'long'}))}</small></span>${wState(w)==='live'?`<em class="xw-live">${t('مباشر الآن','Live now')}</em>`:''}</div>`};
  const wPrice=w=>w.price?`${usd(Math.round(w.price*RT()*100)/100)}<small>≈ ${omr3(Math.round(w.price*RT()*100)/100)}</small>`:t('مجانية','Free');
  const wFacts=w=>`<ul class="xw-facts"><li>${IC.clock}<span>${w.dur} ${t('دقيقة','min')}</span></li>${w.host?`<li>${IC.user}<span>${esc(TXI(w.host))}</span></li>`:''}${w.seats?`<li>${IC.users}<span>${Math.max(0,w.seats-w.taken)} ${t('مقعد متبقٍ','seats left')}</span></li>`:''}<li>${IC.live}<span>${t('عبر الإنترنت','Online')}</span></li></ul>`;
  const wBtn=w=>`<a class="btn g" href="#webinar/${esc(w.id)}">${myW().includes(w.id)?t('أنت مسجّل · التفاصيل','Registered · details'):wState(w)==='live'?t('مباشر الآن · ادخل','Live now · join'):t('التفاصيل والتسجيل','Details and register')}</a>`;
  const wLeft=w=>{const m=Math.max(0,Math.round((w.at-Date.now())/6e4)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mi=m%60;
   return d?t(`تبدأ بعد ${d} ${d===1?'يوم':d===2?'يومين':d<11?'أيام':'يوم'}${h?` و${h} ساعة`:''}`,`Starts in ${d} day${d>1?'s':''}${h?` ${h} h`:''}`):h?t(`تبدأ بعد ${h} ساعة${mi?` و${mi} دقيقة`:''}`,`Starts in ${h} h ${mi} min`):t(`تبدأ بعد ${mi} دقيقة`,`Starts in ${mi} min`)};
  const wRow=w=>{const s=wState(w),reg=myW().includes(w.id);return `<li><div><b dir="auto">${esc(TXI(w.title))}</b><span>${esc(fday(w.at))} · ${esc(ftime(w.at))} · ${w.dur} ${t('دقيقة','min')} · ${w.price?usd(Math.round(w.price*RT()*100)/100):t('مجانية','Free')}</span></div><a class="btn ${reg?'o':'g'}" href="#webinar/${esc(w.id)}">${reg?t('مسجّل','Registered'):s==='live'?t('مباشر الآن','Live now'):t('التفاصيل والتسجيل','Details and register')}</a></li>`};
  PG.x.addEventListener('click',async e=>{const m=()=>PG.x.querySelector('.x-msg');
   const wb=e.target.closest('[data-wbuy],[data-bbuy]');if(wb){if(!ST.u||!ME){history.replaceState(null,'','#login');route();return}wb.disabled=true;const tx0=wb.innerHTML;wb.innerHTML=`<span class="ck-spin"></span>${t('لحظة...','One moment...')}`;
    const isW=!!wb.dataset.wbuy,r=isW?await callE('web_buy',{p_wid:wb.dataset.wbuy}):await callE('bundle_buy',{p_bid:wb.dataset.bbuy});wb.disabled=false;wb.innerHTML=tx0;
    if(!r.ok&&r.code!=='already_registered'){msg(m(),r.err,true);return}await refresh(true);R.x(isW?'webinar':'bundle',isW?wb.dataset.wbuy:wb.dataset.bbuy);
    msg(m(),isW?t('تم التسجيل. يفتح لك رابط الدخول قبل الموعد بربع ساعة، وتلقاه في حسابك تحت «ندواتي».','You are registered. The join link opens 15 minutes before, under "My webinars" in your account.'):t('تم الشراء وأُضيفت الدورات لحسابك.','Purchase complete. The courses are in your account.'));return}
   const j=e.target.closest('[data-wjoin]');if(j){j.disabled=true;const r=await callE('web_link',{p_wid:j.dataset.wjoin});j.disabled=false;if(!r.ok){msg(m(),r.err,true);return}if(!r.data){msg(m(),t('ما أُضيف رابط الندوة للحين. تواصل معنا على واتساب.','The webinar link has not been added yet. Contact us on WhatsApp.'),true);return}window.open(r.data,'_blank','noopener')}});
  /* ---------- certificate on your own design ---------- */
  let CT=null,ctLoading=false;
  const ctLoad=async()=>{const v=(PUB().cert||{}).v;if(CT&&CT.v===v)return CT;if(ctLoading)return null;ctLoading=true;try{const r=await sb.sel('content','select=data&id=eq.m:cert');if(r.ok&&r.data[0]&&r.data[0].data&&r.data[0].data.tpls)CT={v,tpls:r.data[0].data.tpls}}finally{ctLoading=false}return CT};
  const ctHtml=(k,c,o,tp)=>{const y=tp.y||{},col=esc(tp.color||'#202940'),l=L();
   return `<div class="wrap ct"><div class="ctt"><img src="${tp.img}" alt=""><span class="ctt-f ctt-n" style="top:${+y.name||47}%;color:${col}" dir="auto">${esc(ST.u.n)}</span><span class="ctt-f ctt-c" style="top:${+y.course||61}%;color:${col}" dir="auto">${t('أتمّ بنجاح دورة','has successfully completed')} <b>${esc(c.code)}</b> · ${bd(c.t[l])}</span><span class="ctt-f ctt-d" style="top:${+y.date||76}%;color:${col}">${esc(dts(o.cert.at))} · <bdi>${esc(o.cert.no)}</bdi></span></div>
    <div class="ct-acts"><button type="button" class="btn g" id="ct-print">${IC.print}${t('اطبع أو احفظ PDF','Print or save PDF')}</button><a class="btn o" href="#verify/${esc(o.cert.no)}">${t('رابط التحقق','Verify link')}</a><a class="btn o" href="#course/${k}">${t('قيّم الدورة','Review the course')}</a></div><p class="ln-msg muted" role="status"></p></div>`};
  HK.cert=(k,c,o)=>{const pc=pcOf(k);if(!pc||!(PUB().cert||{}).on||!o.cert||o.cert.wait)return null;
   if(CT&&CT.v===PUB().cert.v){const tp=CT.tpls[pc.tpl];return tp?ctHtml(k,c,o,tp):null}
   ctLoad().then(T=>{if(T&&open==='cert'&&PG.cert.dataset.k===k)R.cert(k)});return `<div class="wrap ct"><p class="muted ct-wait"><span class="ck-spin"></span>${t('نجهّز شهادتك...','Preparing your certificate...')}</p></div>`};
  /* refresh hooks: reload items with the student's data */
  const _lm=loadMine;loadMine=async(login,fresh)=>{const s=await _lm(login,fresh);if(s==='ok'){await loadItems();try{const ar=await sb.rpc('my_access',{});if(ar.ok&&ar.data&&typeof ar.data==='object')ACC=ar.data}catch(e){}ping(true);if(KICKED){const k=KICKED;KICKED='';setTimeout(()=>xToast(t(`دخلت من هذا الجهاز، وسجّلنا خروج «${k}» لأن حسابك وصل لحد الأجهزة.`,`You signed in here, so we signed out “${k}” because your account reached its device limit.`)),900)}}return s};
  const xToast=m=>{let d=document.getElementById('x-toast');if(!d){d=document.createElement('div');d.id='x-toast';d.className='x-toast';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=m;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove('on'),7000)};

  apply();BR=API;window.ETQ_REFRESH=()=>refresh(true);
  setTimeout(()=>{refresh(true);if(REC)setTimeout(()=>{try{R.login(null,false)}catch(e){}},0)},0);
  setInterval(()=>{if(!document.hidden)refresh(false)},30000);
  addEventListener('focus',()=>refresh(false));document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh(false)})}}

 /* ---------- router ---------- */
 let open=null,back=null,from=false;
 const show=(p,on)=>{const el=PG[p];if(on){el.hidden=false;H.classList.add('gp-open');requestAnimationFrame(()=>el.classList.add('on'))}else{el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},350)}};
 const parse=h=>{let m;if(m=h.match(/^#course\/([\w-]+)$/))return['course',m[1]];if(m=h.match(/^#checkout\/([\w-]+)$/))return['checkout',m[1]];if(m=h.match(/^#learn\/([\w-]+)(?:\/(\d+))?$/))return['learn',m[1],m[2]];if(m=h.match(/^#account(?:\/(\w+))?$/))return['account',m[1]];if(m=h.match(/^#cert\/([\w-]+)$/))return['cert',m[1]];if(m=h.match(/^#verify(?:\/([\w-]+))?$/))return['verify',m[1]];if(m=h.match(/^#(login|signup)(?:\/([\w-]+))?$/))return['login',m[2],m[1]==='signup'];if(m=h.match(/^#(webinars|webinar|bundle|page)(?:\/([\w-]+))?$/))return['x',m[1],m[2]];return null};
 const route=()=>{let r=parse(location.hash),res,n=0;
  while(r&&n++<4){res=R[r[0]](r[1],r[2]);if(res==='redo'){r=parse(location.hash);continue}break}
  if(r&&res===true){const p=r[0];if(open&&open!==p)show(open,false);if(open!==p){if(!open)back=document.activeElement;show(p,true)}open=p;PG[p].dataset.k=r[1]||'';
   PG[p].scrollTop=0;(PG[p].querySelector('.x-back,.lg-back')).focus({preventScroll:true});if(HK.after)try{HK.after(p,r[1],r[2])}catch(e){console.error(e)}}
  else if(open){show(open,false);open=null;H.classList.remove('gp-open');back&&back.focus({preventScroll:true})}};
 document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a[href^="#"]');if(!a||!a.closest('.gpage'))return;const h=a.getAttribute('href');if(a.closest('.cp-nav,.ac-nav,.ln-list,.ln-acts,.lg-alt,.ap-tabs'))return;if(parse(h)&&open){e.preventDefault();history.pushState(null,'',h);route()}});
 document.querySelectorAll('.x-back').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.getAttribute('href');history.replaceState(null,'',h);route();if(!parse(h)){const t2=document.querySelector(h);t2&&t2.scrollIntoView()}}));
 addEventListener('beforeprint',()=>{if(open==='cert')certPrep()});addEventListener('afterprint',certDone);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!document.querySelector('dialog[open]')){e.preventDefault();(PG[open].querySelector('.x-back,.lg-back')).click()}});
 addEventListener('hashchange',route);
 /* logo outline in the sign-in panel */
 {const o=document.querySelector('.sig-draw'),side=lp.querySelector('.lg-side');if(o&&side){const m=o.cloneNode(true);m.setAttribute('class','lg-sig');m.innerHTML=m.innerHTML.replace(/id="sg"/,'id="sgl"').replace(/url\(#sg\)/g,'url(#sgl)');m.querySelector('.sig-fill')?.remove();side.prepend(m);window.__sigAnim&&window.__sigAnim(m)}}
 const PHS=[['su-n','كما تريده أن يظهر في الشهادة','As it should appear on your certificate'],['su-p','8 أحرف على الأقل','At least 8 characters']];
 const phs=()=>PHS.forEach(([id,a,e])=>{const i=$i(id);if(i)i.placeholder=EN()?e:a});
 new MutationObserver(()=>{renderSec();phs();hdr();if(open&&open!=='login'){const r=parse(location.hash);r&&R[r[0]](r[1],r[2])}else if(open==='login')ctx()}).observe(H,{attributes:true,attributeFilter:['lang']});
 addEventListener('storage',e=>{if(e.key===KEY){load();hdr();renderSec()}});
 hdr();renderSec();phs();route();
})();

