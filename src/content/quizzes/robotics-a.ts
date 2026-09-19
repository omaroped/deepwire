/* ============================================================
   CONTENT-RBT-A — Quiz banks for robotics concepts batch A
   (rb-laws, rb-timeline, rb-service, rb-questions,
   rb-see-think-act, rb-perception).
   5 questions each: 3 mcq + 1 ordering + 1 matching, bilingual,
   teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ROBOTICS_A_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- rb-laws ---------------- */
  "rb-laws": [
    {
      id: "rb-laws-q1",
      conceptId: "rb-laws",
      type: "mcq",
      prompt: {
        ar: "متى وأين ظهرت القوانين الثلاثة بصياغتها الكاملة لأول مرة؟",
        en: "When and where did the Three Laws first appear in full?",
      },
      options: {
        ar: [
          "في قصة «Runaround» لإسحاق أسيموف عام 1942",
          "في براءة اختراع شركة Unimation عام 1961",
          "في ميثاق أصدرته الأمم المتحدة عام 1950",
          "في مختبر ستانفورد للذكاء الاصطناعي عام 1969",
        ],
        en: [
          "In Isaac Asimov's 1942 story \"Runaround\"",
          "In a 1961 Unimation patent",
          "In a 1950 United Nations charter",
          "At Stanford's AI Lab in 1969",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "نشرت مجلة Astounding قصة Runaround في مارس 1942، وفيها وردت القوانين الثلاثة كاملة لأول مرة — قبل أي روبوت حقيقي بنحو عشرين عامًا.",
        en: "Astounding magazine published \"Runaround\" in March 1942, and the Three Laws appear there in full for the first time — some twenty years before any real robot.",
      },
    },
    {
      id: "rb-laws-q2",
      conceptId: "rb-laws",
      type: "mcq",
      prompt: {
        ar: "لماذا لا تصلح القوانين الثلاثة قواعدَ هندسية للروبوتات الحقيقية؟",
        en: "Why can't the Three Laws serve as engineering rules for real robots?",
      },
      options: {
        ar: [
          "لأنها تفترض عقلًا يفهم معنى «الأذى» ويزن الأولويات، ولا روبوت حقيقي يملك ذلك",
          "لأن الروبوتات الحقيقية لا تملك ذاكرة تكفي لحفظها",
          "لأن الدول تمنع سنّ قواعد سلوك للآلات",
          "لأن القوانين الثلاثة مكتوبة بالتشيكية",
        ],
        en: [
          "They assume a mind that grasps \"harm\" and weighs priorities — which no real robot possesses",
          "Real robots lack enough memory to store them",
          "Countries ban rules of machine conduct",
          "The Three Laws are written in Czech",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "القوانين أدبية تفترض فهمًا للضرر؛ أما السلامة الهندسية فتُبنى بمعايير قابلة للقياس مثل (ISO 10218) وحدود القوة في (ISO/TS 15066).",
        en: "The Laws are literary and assume an understanding of harm; engineering safety is built instead on measurable standards like ISO 10218 and the force limits of ISO/TS 15066.",
      },
    },
    {
      id: "rb-laws-q3",
      conceptId: "rb-laws",
      type: "mcq",
      prompt: {
        ar: "ما الذي يحدده الملحق التقني (ISO/TS 15066) للروبوتات التعاونية؟",
        en: "What does the technical specification ISO/TS 15066 define for collaborative robots?",
      },
      options: {
        ar: [
          "حدودًا قصوى للقوة والضغط عند تلامس الروبوت مع جسم الإنسان",
          "ألوان هيكل الروبوت التعاوني",
          "سرعة الإنترنت اللازمة للمصنع",
          "عدد الساعات التي يعملها الروبوت يوميًا",
        ],
        en: [
          "Maximum force and pressure limits for contact between robot and human body",
          "The body colors of collaborative robots",
          "The internet speed a factory needs",
          "How many hours a robot may work daily",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "صدر عام 2016 ليحدد حدود القوة والضغط المسموحة على جسم الإنسان؛ بهذه الحدود يعمل الروبوت التعاوني بلا قفص قرب العمال وتبقى اللمسة تحت حد الألم.",
        en: "Published in 2016, it sets permissible force and pressure on the human body; under these limits a collaborative robot works fenceless beside workers with every touch below the pain threshold.",
      },
    },
    {
      id: "rb-laws-q4",
      conceptId: "rb-laws",
      type: "ordering",
      prompt: {
        ar: "رتّبوا قوانين أسيموف بحسب الأسبقية من الأعلى إلى الأدنى:",
        en: "Order Asimov's laws by priority, from highest to lowest:",
      },
      items: {
        ar: [
          "القانون الصفري: حماية البشرية جمعاء",
          "القانون الأول: عدم إيذاء الإنسان",
          "القانون الثاني: طاعة أوامر البشر",
          "القانون الثالث: حماية وجود الروبوت",
        ],
        en: [
          "Zeroth Law: protect humanity as a whole",
          "First Law: never harm a human",
          "Second Law: obey human orders",
          "Third Law: protect the robot's own existence",
        ],
      },
      explanation: {
        ar: "سلّم أسبقيات صارم: البشرية فوق الفرد، والفرد فوق الطاعة، والطاعة فوق النفس — وكل قانون يستسلم لما فوقه عند التعارض.",
        en: "A strict priority ladder: humanity above the individual, the individual above obedience, obedience above the self — each law yields to those above it on conflict.",
      },
    },
    {
      id: "rb-laws-q5",
      conceptId: "rb-laws",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بمعناه:",
        en: "Match each term to its meaning:",
      },
      pairs: {
        ar: [
          { term: "Runaround", def: "قصة 1942 التي ظهرت فيها القوانين كاملة أول مرة" },
          { term: "Zeroth Law", def: "إضافة 1985: حماية البشرية جمعاء أولًا" },
          { term: "ISO 10218", def: "المعيار الدولي لسلامة الروبوتات الصناعية" },
          { term: "ISO/TS 15066", def: "حدود القوة والضغط للروبوتات التعاونية" },
          { term: "Collaborative Robot", def: "آلة تشارك الإنسان مساحة العمل بلا سياج" },
        ],
        en: [
          { term: "Runaround", def: "The 1942 story where the Laws first appeared in full" },
          { term: "Zeroth Law", def: "The 1985 addition: humanity's safety comes first" },
          { term: "ISO 10218", def: "The international industrial-robot safety standard" },
          { term: "ISO/TS 15066", def: "Force and pressure limits for collaborative robots" },
          { term: "Collaborative Robot", def: "A machine sharing the workspace with humans, fence-free" },
        ],
      },
      explanation: {
        ar: "من قصة خيالية إلى معيارين مقيسين — هذا هو الطريق من أسيموف إلى هندسة السلامة الحقيقية.",
        en: "From a fictional story to two measurable standards — that is the road from Asimov to real safety engineering.",
      },
    },
  ],

  /* ---------------- rb-timeline ---------------- */
  "rb-timeline": [
    {
      id: "rb-timeline-q1",
      conceptId: "rb-timeline",
      type: "mcq",
      prompt: {
        ar: "أين عملت ذراع (Unimate) الأولى عام 1961؟",
        en: "Where did the first Unimate arm work in 1961?",
      },
      options: {
        ar: [
          "في خط صبّ المعادن بمصنع جنرال موتورز",
          "في مستشفى بنيوجيرسي",
          "في مختبر لوكالة ناسا",
          "في محطة قطار بطوكيو",
        ],
        en: [
          "On the die-casting line at a General Motors plant",
          "In a New Jersey hospital",
          "In a NASA laboratory",
          "At a Tokyo train station",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "نُصبت في مصنع جنرال موتورز قرب ترينتون لترفع سبائك الألمنيوم المحمّاة من آلة الصب — أخطر وظائف الخط وأولاها بالأتمتة.",
        en: "It was installed at GM's plant near Trenton to unload red-hot aluminum castings from the die-casting machine — the line's most dangerous job and the first to be automated.",
      },
    },
    {
      id: "rb-timeline-q2",
      conceptId: "rb-timeline",
      type: "mcq",
      prompt: {
        ar: "ما الذي ميّز ذراع (SCARA) اليابانية عام 1978؟",
        en: "What distinguished the Japanese SCARA arm of 1978?",
      },
      options: {
        ar: [
          "امتثال انتقائي: صلبة أفقيًا مطواعة عموديًا بما يناسب التجميع الإلكتروني",
          "أنها أول ذراع تعمل بالهيدروليك",
          "أنها أول روبوت يمشي على قدمين",
          "أنها صُنعت لاستكشاف الفضاء",
        ],
        en: [
          "Selective compliance: stiff horizontally yet yielding vertically, fitting electronics assembly",
          "It was the first hydraulic arm",
          "It was the first bipedal robot",
          "It was built for space exploration",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "طوّرها هيروشي ماكينو بجامعة ياماناشي: حركة أفقية صلبة مع انحناء عمودي مطواع — مثالية لإنزال القطع في خطوط التجميع.",
        en: "Hiroshi Makino developed it at Yamanashi University: stiff horizontal motion with compliant vertical give — ideal for inserting parts on assembly lines.",
      },
    },
    {
      id: "rb-timeline-q3",
      conceptId: "rb-timeline",
      type: "mcq",
      prompt: {
        ar: "لماذا تُعدّ مكنسة (Roomba) عام 2002 محطة تاريخية؟",
        en: "Why is the 2002 Roomba a historic milestone?",
      },
      options: {
        ar: [
          "لأنها أول روبوت منزلي جماهيري بيع بالملايين ودخل البيوت العادية",
          "لأنها أول روبوت يمشي على قدمين",
          "لأنها أول آلة تهزم البشر في الشطرنج",
          "لأنها أول ذراع صناعية كهربائية",
        ],
        en: [
          "It was the first mass-market home robot, selling millions and entering ordinary households",
          "It was the first bipedal robot",
          "It was the first machine to beat humans at chess",
          "It was the first electric industrial arm",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "بسعر دون مئتي دولار باعت أول مليون مكنسة خلال عامين، ففتحت سوق الروبوتات المنزلية لغير المتخصصين.",
        en: "Priced under two hundred dollars, it sold its first million vacuums within two years, opening the home-robot market to non-specialists.",
      },
    },
    {
      id: "rb-timeline-q4",
      conceptId: "rb-timeline",
      type: "ordering",
      prompt: {
        ar: "رتّبوا محطات تاريخ الروبوتات من الأقدم إلى الأحدث:",
        en: "Order robot-history milestones from earliest to latest:",
      },
      items: {
        ar: [
          "ذراع Unimate في جنرال موتورز",
          "ذراع ستانفورد الكهربائية",
          "ذراع SCARA لخطوط التجميع",
          "مكنسة Roomba المنزلية",
          "روبوت Baxter التعاوني",
        ],
        en: [
          "The Unimate arm at General Motors",
          "The Stanford electric arm",
          "The SCARA assembly arm",
          "The Roomba home vacuum",
          "The Baxter collaborative robot",
        ],
      },
      explanation: {
        ar: "1961 ثم 1969 ثم 1978 ثم 2002 ثم 2012 — الرحلة من القوة الصناعية إلى المهارة فالبيت فالمشاركة مع الإنسان.",
        en: "1961, then 1969, then 1978, then 2002, then 2012 — the journey from industrial force to finesse, then home, then partnership with people.",
      },
    },
    {
      id: "rb-timeline-q5",
      conceptId: "rb-timeline",
      type: "matching",
      prompt: {
        ar: "طابقوا كل محطة بدورها في ستة العقود:",
        en: "Match each milestone to its role across six decades:",
      },
      pairs: {
        ar: [
          { term: "Unimate", def: "أول ذراع صناعية هيدروليكية عام 1961" },
          { term: "Stanford Arm", def: "أول ذراع كهربائية بالكامل من مختبر ستانفورد" },
          { term: "AIBO", def: "كلب آلي ترفيهي نفدت دفعته في عشرين دقيقة" },
          { term: "Baxter", def: "ذراعان تعاونيتان تُعلَّمان بتوجيه اليدين" },
          { term: "Atlas", def: "إنسان آلي انتقل إلى هيكل كهربائي كامل" },
        ],
        en: [
          { term: "Unimate", def: "The first hydraulic industrial arm, 1961" },
          { term: "Stanford Arm", def: "The first fully electric arm from Stanford's lab" },
          { term: "AIBO", def: "An entertainment robot dog whose first batch sold out in twenty minutes" },
          { term: "Baxter", def: "Two collaborative arms taught by hand-guiding" },
          { term: "Atlas", def: "A humanoid that moved to a fully electric body" },
        ],
      },
      explanation: {
        ar: "كل محطة أضافت صفة جديدة: القوة، فالمهارة، فالبهجة، فالجيرة الآمنة، فالجسد الشبيه بأجسادنا.",
        en: "Each milestone added a new trait: force, then finesse, then delight, then safe neighborliness, then a body like ours.",
      },
    },
  ],

  /* ---------------- rb-service ---------------- */
  "rb-service": [
    {
      id: "rb-service-q1",
      conceptId: "rb-service",
      type: "mcq",
      prompt: {
        ar: "ما القاسم المشترك الذي يجمع روبوتات الخدمة كلها؟",
        en: "What do all service robots share?",
      },
      options: {
        ar: [
          "تعمل في محيط بشري مفتوح غير منضبط خارج خطوط التصنيع",
          "تعمل بالهيدروليك حصرًا",
          "لا تحتوي على أي مستشعرات",
          "تعمل في الفضاء الخارجي فقط",
        ],
        en: [
          "They operate in an open, unpredictable human environment outside manufacturing",
          "They run exclusively on hydraulics",
          "They carry no sensors at all",
          "They work only in outer space",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "تعريف الاتحاد الدولي للروبوتات: أداء خدمات نافعة خارج التصنيع — في البيوت والشوارع والمستشفيات حيث لا سياج ولا انتظام.",
        en: "Per the IFR definition: performing useful services outside manufacturing — in homes, streets and hospitals, where there is no fence and no order.",
      },
    },
    {
      id: "rb-service-q2",
      conceptId: "rb-service",
      type: "mcq",
      prompt: {
        ar: "كيف يعمل الجرّاح مع منظومة (da Vinci)؟",
        en: "How does a surgeon work with the da Vinci system?",
      },
      options: {
        ar: [
          "يجلس على وحدة تحكم بعيدة وتقلّد أذرع آلية حركة معصمه داخل جسم المريض",
          "يقود الروبوت بيده من داخل غرفة المحركات",
          "يكتب أمرًا نصيًا فينفّذ الروبوت العملية وحده",
          "يضغط زرًا واحدًا فيبدأ برنامج جراحي ثابت",
        ],
        en: [
          "Seated at a distant console, robotic arms mirror his wrist motions inside the patient",
          "He drives the robot by hand from an engine room",
          "He types a command and the robot performs surgery alone",
          "He presses one button and a fixed surgical program runs",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "دافنشي تشغيل عن بُعد: قرار الجرّاح بشري، ويداه تُقلَّد بأذرع أوسع مدًى وأقل ارتعاشًا عبر شقوق ملليمترية.",
        en: "da Vinci is teleoperation: the surgeon's decision stays human while his hands are mirrored by arms with wider range and less tremor through millimeter incisions.",
      },
    },
    {
      id: "rb-service-q3",
      conceptId: "rb-service",
      type: "mcq",
      prompt: {
        ar: "إلى أي فئة تنتمي روبوتات التوصيل التي تجوب الأرصفة؟",
        en: "Which category do sidewalk delivery robots belong to?",
      },
      options: {
        ar: [
          "روبوتات الخدمة المهنية",
          "الروبوتات الصناعية",
          "الروبوتات الفضائية",
          "لا تُعدّ روبوتات أصلًا",
        ],
        en: [
          "Professional service robots",
          "Industrial robots",
          "Space robots",
          "They are not robots at all",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التوصيل خدمة مهنية خارج المنزل والتصنيع — وعائلتها تضم كذلك روبوتات الفنادق والتعقيم والتعامل مع البضائع.",
        en: "Delivery is a professional service outside home and manufacturing — a family that also includes hotel, disinfection and goods-handling robots.",
      },
    },
    {
      id: "rb-service-q4",
      conceptId: "rb-service",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة روبوت توصيل من الطلب حتى التسليم:",
        en: "Order a delivery robot's trip from order to hand-off:",
      },
      items: {
        ar: [
          "استلام الطلب وتحميله في المقصورة",
          "تحديد الموقع ورسم مسار عبر الأرصفة",
          "السير بين المارة وتفادي العوائق",
          "الوصول إلى عنوان الزبون وإشعاره",
          "فتح المقصورة والتسليم وتوثيق العملية",
        ],
        en: [
          "Receive the order and load it into the compartment",
          "Localize and plan a route along the sidewalks",
          "Drive among pedestrians and avoid obstacles",
          "Arrive at the customer's address and notify them",
          "Unlock the compartment, deliver and log the trip",
        ],
      },
      explanation: {
        ar: "حلقة كاملة: موقع، فإدراك، فتخطيط، فتنفيذ وتوثيق — وكل خطوة تعتمد على سابقتها ولا معنى لها بترتيب آخر.",
        en: "A full loop: localize, perceive, plan, then execute and log — each step depends on the one before it and no other order makes sense.",
      },
    },
    {
      id: "rb-service-q5",
      conceptId: "rb-service",
      type: "matching",
      prompt: {
        ar: "طابقوا كل روبوت بفئته من فئات الخدمة الثلاث:",
        en: "Match each robot to its service category:",
      },
      pairs: {
        ar: [
          { term: "Roomba", def: "روبوت خدمة منزلية: تنظيف الأرضيات" },
          { term: "Starship", def: "روبوت خدمة مهنية: توصيل على الأرصفة" },
          { term: "da Vinci", def: "روبوت خدمة طبية: جراحة عن بُعد" },
          { term: "UVD Robots", def: "روبوت خدمة مهنية: تعقيم بالأشعة فوق البنفسجية" },
        ],
        en: [
          { term: "Roomba", def: "Domestic service robot: floor cleaning" },
          { term: "Starship", def: "Professional service robot: sidewalk delivery" },
          { term: "da Vinci", def: "Medical service robot: remote surgery" },
          { term: "UVD Robots", def: "Professional service robot: UV disinfection" },
        ],
      },
      explanation: {
        ar: "العائلات الثلاث كما يصنفها الاتحاد الدولي: منزلية ومهنية وطبية — والضابط طبيعة الخدمة لا شكل الروبوت.",
        en: "The IFR's three families — domestic, professional and medical — are defined by the nature of the service, not the robot's shape.",
      },
    },
  ],

  /* ---------------- rb-questions ---------------- */
  "rb-questions": [
    {
      id: "rb-questions-q1",
      conceptId: "rb-questions",
      type: "mcq",
      prompt: {
        ar: "أي فرع من الروبوتات يجيب عن السؤال «ماذا حولي؟»",
        en: "Which robotics branch answers the question \"What is around me?\"",
      },
      options: {
        ar: [
          "الإدراك الحسّي وبناء الخريطة (Perception/Mapping)",
          "هندسة الحاسوب فقط",
          "التحكم الهيدروليكي",
          "الطباعة ثلاثية الأبعاد",
        ],
        en: [
          "Perception and mapping",
          "Computer engineering alone",
          "Hydraulic control",
          "3D printing",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "السؤال الثاني يخص المحيط: تفسير قراءات المستشعرات وبناء خريطة للجدران والعوائق ومن يتحرك بينها الآن.",
        en: "The second question concerns the surroundings: interpreting sensor readings and building a map of walls, obstacles and whoever moves among them now.",
      },
    },
    {
      id: "rb-questions-q2",
      conceptId: "rb-questions",
      type: "mcq",
      prompt: {
        ar: "لماذا لا ينتظر مسبار (Perseverance) أوامر الأرض أثناء السير على المريخ؟",
        en: "Why doesn't the Perseverance rover wait for Earth's commands while driving on Mars?",
      },
      options: {
        ar: [
          "لأن الإشارة تستغرق حتى نحو عشرين دقيقة في كل اتجاه فيجيب عن الأسئلة بنفسه",
          "لأن المريخ لا يستقبل موجات الراديو",
          "لأن الطاقة الشمسية تنقطع نهارًا",
          "لأن الأرض لا ترسل أوامر إلا في الصيف",
        ],
        en: [
          "A signal takes up to about twenty minutes each way, so the rover answers by itself",
          "Mars cannot receive radio waves",
          "Solar power cuts out in daytime",
          "Earth only sends commands in summer",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المسافة الكوكبية تمنع الحوار اللحظي؛ لذلك يحدد المسبار موضعه ويقرأ التضاريس ويتفادى العقبات عبر نظام (AutoNav) أثناء السير.",
        en: "Interplanetary distance forbids live dialogue; so the rover fixes its position, reads the terrain and dodges hazards through AutoNav while driving.",
      },
    },
    {
      id: "rb-questions-q3",
      conceptId: "rb-questions",
      type: "mcq",
      prompt: {
        ar: "ما مشكلة (SLAM) التي وُلدت من تشابك السؤالين الأول والثاني؟",
        en: "What is the SLAM problem, born from the first two questions' interlock?",
      },
      options: {
        ar: [
          "حل «أين أنا؟» و«ماذا حولي؟» معًا: كل منهما يحتاج الآخر ليكتمل",
          "إلصاق العجلات بالرمال المتحركة",
          "ضغط صور الكاميرا قبل تخزينها",
          "شحن البطارية لاسلكيًا من الأرض",
        ],
        en: [
          "Solving \"Where am I?\" and \"What's around me?\" together — each needs the other",
          "Gluing wheels to shifting sands",
          "Compressing camera images before storage",
          "Wireless charging from Earth",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "لا خريطة بلا موقع معروف ولا موقع بلا خريطة؛ يحل (SLAM) المسألتين آنيًا بترشيح احتمالي يرسم المكان ويثبّت الموضع في آن واحد.",
        en: "No map without a known position, no position without a map; SLAM solves both at once with probabilistic filtering that sketches the place and pins the pose together.",
      },
    },
    {
      id: "rb-questions-q4",
      conceptId: "rb-questions",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة الأسئلة الثلاثة كما تُبنى عليها الاستقلالية:",
        en: "Order the three-questions cycle as autonomy is built on it:",
      },
      items: {
        ar: [
          "أين أنا؟ — تحديد الموقع على الخريطة",
          "ماذا حولي؟ — إدراك المحيط وبناء الخريطة",
          "ماذا أفعل؟ — التخطيط والمسار إلى الهدف",
          "التحقق من نتيجة الحركة وتغذية الأسئلة من جديد",
        ],
        en: [
          "Where am I? — localization on the map",
          "What's around me? — perception and mapping",
          "What should I do? — planning the path to the goal",
          "Check the motion's result and feed the questions again",
        ],
      },
      explanation: {
        ar: "دورة مغلقة لا محطات منتهية: كل حركة تنتج رصدًا جديدًا يعيد طرح الأسئلة الثلاثة — وهذا هو معنى الاستقلالية.",
        en: "A closed cycle, not finished stations: every motion yields new observations that re-ask all three questions — that is what autonomy means.",
      },
    },
    {
      id: "rb-questions-q5",
      conceptId: "rb-questions",
      type: "matching",
      prompt: {
        ar: "طابقوا كل سؤال بفرعه الذي يجيب عنه:",
        en: "Match each question to the branch that answers it:",
      },
      pairs: {
        ar: [
          { term: "أين أنا؟", def: "تحديد الموقع (Localization)" },
          { term: "ماذا حولي؟", def: "الإدراك وبناء الخريطة (Perception/Mapping)" },
          { term: "ماذا أفعل؟", def: "التخطيط (Planning)" },
          { term: "SLAM", def: "حل السؤالين الأول والثاني معًا آنيًا" },
        ],
        en: [
          { term: "Where am I?", def: "Localization" },
          { term: "What's around me?", def: "Perception and mapping" },
          { term: "What should I do?", def: "Planning" },
          { term: "SLAM", def: "Solving the first and second questions together, live" },
        ],
      },
      explanation: {
        ar: "الأسئلة الثلاثة هي عمود أي منظومة ذاتية — من مكنسة صغيرة إلى مسبار على سطح المريخ.",
        en: "The three questions are the backbone of any autonomous system — from a small vacuum to a rover on Mars.",
      },
    },
  ],

  /* ---------------- rb-see-think-act ---------------- */
  "rb-see-think-act": [
    {
      id: "rb-see-think-act-q1",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "ما العنصر الذي يحوّل سلسلة أوامر إلى «حلقة» فعلية؟",
        en: "Which element turns a chain of commands into an actual \"loop\"?",
      },
      options: {
        ar: [
          "عودة قياس نتيجة الفعل إلى المستشعرات — التغذية الراجعة",
          "زيادة عدد المحركات",
          "سرعة الاتصال بالإنترنت",
          "لون هيكل الروبوت",
        ],
        en: [
          "The measured result of the action returning to the sensors — feedback",
          "Adding more motors",
          "Internet connection speed",
          "The robot's body color",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "السهم العائد يغلق الدائرة: يقيس الأثر فيقارن بالمطلوب فيصحّح — وبلا عودة تبقى الأوامر خطًا مفتوحًا لا حلقة.",
        en: "The returning arrow closes the circle: measure the effect, compare with the target, correct — without the return, commands remain an open line, not a loop.",
      },
    },
    {
      id: "rb-see-think-act-q2",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "روبوت يكرر مساره المبرمج دون أي تحقق من نتيجته — ما نوع حلقته؟",
        en: "A robot repeats its programmed path without checking the result — what kind of loop is that?",
      },
      options: {
        ar: [
          "حلقة مفتوحة (Open-Loop)",
          "حلقة مغلقة (Closed-Loop)",
          "حلقة احتمالية",
          "حلقة كمومية",
        ],
        en: [
          "An open loop",
          "A closed loop",
          "A probabilistic loop",
          "A quantum loop",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التنفيذ بلا قياس للنتيجة حلقة مفتوحة: أمانها بالقفص لا بالتصحيح، وأول عائق جديد يصدمه الروبوت بلا توقف.",
        en: "Executing without measuring the outcome is open-loop: its safety comes from a cage, not correction, and the first new obstacle is struck without pause.",
      },
    },
    {
      id: "rb-see-think-act-q3",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "ماذا يعني أن تردد التحكم في روبوت هو 100 هرتز؟",
        en: "What does a control frequency of 100 hertz mean for a robot?",
      },
      options: {
        ar: [
          "تكتمل دورة ارَ–فكّر–تحرّك لديه مئة مرة في الثانية",
          "أنه يحمل مئة مستشعر",
          "أنه يستهلك مئة واط من الكهرباء",
          "أن وزنه مئة كيلوغرام",
        ],
        en: [
          "A full see–think–act cycle completes one hundred times per second",
          "It carries a hundred sensors",
          "It consumes a hundred watts",
          "It weighs a hundred kilograms",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التردد هو إيقاع الحلقة: كلما ارتفع صار التصحيح ألصق باللحظة، وقل أثر تغيّر العالم بين دورتين متتاليتين.",
        en: "Frequency is the loop's rhythm: the higher it is, the closer correction sticks to the moment, and the less the world changes between two consecutive cycles.",
      },
    },
    {
      id: "rb-see-think-act-q4",
      conceptId: "rb-see-think-act",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة ارَ–فكّر–تحرَّك كما تُنفَّذ فعلًا:",
        en: "Order the see–think–act cycle as it actually executes:",
      },
      items: {
        ar: [
          "المستشعرات تقرأ حالة العالم الحالية",
          "الحاسوب يفسّر القراءة ويقرر الحركة التالية",
          "المشغّلات تنفّذ الحركة في العالم الفيزيائي",
          "المستشعرات تلتقط نتيجة الحركة — التغذية الراجعة",
          "الحاسوب يقارن النتيجة بالمطلوب ويصحّح",
        ],
        en: [
          "Sensors read the world's current state",
          "The computer interprets the reading and decides the next motion",
          "Actuators execute the motion in the physical world",
          "Sensors capture the motion's result — feedback",
          "The computer compares result to target and corrects",
        ],
      },
      explanation: {
        ar: "هذه حلقة مغلقة: قراءة، فقرار، فتنفيذ، فرصد، فتصحيح — ثم تبدأ من جديد بلا توقف.",
        en: "This is a closed loop: read, decide, execute, observe, correct — then start again without stopping.",
      },
    },
    {
      id: "rb-see-think-act-q5",
      conceptId: "rb-see-think-act",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Sensor", def: "عضو الإحساس: كاميرا أو ليدار أو مقياس دوران" },
          { term: "Actuator", def: "عضو الحركة: محرك ينفّذ قرار الحاسوب" },
          { term: "Feedback", def: "قياس نتيجة الفعل وإعادتها لتصحيح الخطوة التالية" },
          { term: "Control Frequency", def: "عدد دورات الحلقة المكتملة في الثانية" },
          { term: "Closed-Loop", def: "منظومة تصحّح نفسها بالتغذية الراجعة" },
        ],
        en: [
          { term: "Sensor", def: "The organ of sensing: camera, lidar or wheel encoder" },
          { term: "Actuator", def: "The organ of motion: a motor executing the computer's decision" },
          { term: "Feedback", def: "Measuring an action's result and returning it to correct the next step" },
          { term: "Control Frequency", def: "The number of complete loop cycles per second" },
          { term: "Closed-Loop", def: "A system that corrects itself through feedback" },
        ],
      },
      explanation: {
        ar: "المستشعر يقرأ، والمشغّل ينفّذ، والتغذية الراجعة تصل بينهما — والتردد هو نبض الدورة كلها.",
        en: "The sensor reads, the actuator executes, feedback bridges the two — and frequency is the pulse of the whole cycle.",
      },
    },
  ],

  /* ---------------- rb-perception ---------------- */
  "rb-perception": [
    {
      id: "rb-perception-q1",
      conceptId: "rb-perception",
      type: "mcq",
      prompt: {
        ar: "ما ميزة الكاميرا الكبرى على الليدار؟",
        en: "What is the camera's chief advantage over lidar?",
      },
      options: {
        ar: [
          "ثراء الألوان والتفاصيل البصرية",
          "قياس دقيق للمسافات بالسنتيمتر",
          "العمل الأمثل في العواصف الرملية",
          "استهلاك طاقة معدوم",
        ],
        en: [
          "Rich color and visual detail",
          "Centimeter-accurate distance measurement",
          "Top performance in sandstorms",
          "Zero energy consumption",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الكاميرا أغنى محتوى لكنها ضعيفة في العمق والعتمة؛ والليدار يقيس البعد بدقة ولا يرى الألوان — ولهذا يُدمجان معًا.",
        en: "The camera is richest in content yet weak at depth and darkness; lidar measures distance precisely but sees no color — which is why they are fused.",
      },
    },
    {
      id: "rb-perception-q2",
      conceptId: "rb-perception",
      type: "mcq",
      prompt: {
        ar: "لماذا يُعدّ الضجيج (Noise) جزءًا أصيلًا من كل قياس حسّي؟",
        en: "Why is noise an inseparable part of every sensory measurement?",
      },
      options: {
        ar: [
          "لأن كل قراءة تحمل اضطرابًا عشوائيًا فيتكرر القياس نفسه بقيم مختلفة",
          "لأن الروبوتات تحب الأصوات المزعجة",
          "لأن الضجيج اسم شركة مستشعرات",
          "لأن المستشعرات تعمل بالبطارية فقط",
        ],
        en: [
          "Every reading carries random disturbance, so the same measurement repeats with different values",
          "Robots enjoy loud sounds",
          "Noise is a sensor-company name",
          "Sensors only run on batteries",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الاضطراب العشوائي يلازم القياس الفيزيائي؛ لذلك يتعامل الإدراك مع القراءات كتقديرات احتمالية لا حقائق مطلقة.",
        en: "Random disturbance accompanies every physical measurement; perception therefore treats readings as probabilistic estimates, never absolute truths.",
      },
    },
    {
      id: "rb-perception-q3",
      conceptId: "rb-perception",
      type: "mcq",
      prompt: {
        ar: "ما وظيفة دمج المستشعرات (Sensor Fusion)؟",
        en: "What does sensor fusion do?",
      },
      options: {
        ar: [
          "مزج قياسات عدة مستشعرات في تقدير واحد أدق وأمتن من كل قياس منفرد",
          "إيقاف المستشعرات بالتناوب لتوفير الطاقة",
          "طباعة القياسات على الورق للتوثيق",
          "رفع السعر النهائي للروبوت",
        ],
        en: [
          "Blending several sensors' readings into one estimate more accurate and robust than any alone",
          "Switching sensors off in turns to save power",
          "Printing readings on paper for records",
          "Raising the robot's final price",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "كل مستشعر قوي في جانب أعمى في آخر؛ والدمج — كلاسيكيًا بمرشّح كالمان — يستخرج أفضل تقدير مشترك من الشهادات جميعها.",
        en: "Every sensor is strong where another is blind; fusion — classically via the Kalman filter — extracts the best joint estimate from all testimonies.",
      },
    },
    {
      id: "rb-perception-q4",
      conceptId: "rb-perception",
      type: "ordering",
      prompt: {
        ar: "رتّبوا سلّم الإدراك من البيانات الخام إلى المعنى:",
        en: "Order perception's ladder from raw data to meaning:",
      },
      items: {
        ar: [
          "تدفق بيانات خام من المستشعرات: نقاط وصور ونبضات",
          "دمج القياسات في نموذج موحد مع تقدير عدم اليقين",
          "استخلاص السمات: خطوط وزوايا ومعالم مميزة",
          "مطابقة السمات مع الخريطة وفهم المشهد",
        ],
        en: [
          "Raw data streams in from sensors: points, images, pulses",
          "Readings fuse into one model with an uncertainty estimate",
          "Features are extracted: lines, corners, distinctive landmarks",
          "Features match the map and the scene is understood",
        ],
      },
      explanation: {
        ar: "سلّم ثلاثي: خام، فسمات، فمعنى — كل درجة تقلّل حجم البيانات وتزيد الفهم حتى يصبح المشهد جاهزًا للقرار.",
        en: "A three-step ladder: raw, features, meaning — each rung shrinks the data and deepens understanding until the scene is ready for decision.",
      },
    },
    {
      id: "rb-perception-q5",
      conceptId: "rb-perception",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مستشعر بوظيفته:",
        en: "Match each sensor to its function:",
      },
      pairs: {
        ar: [
          { term: "Lidar", def: "قياس المسافات بنبضات ليزر ورسم سحابة نقاط" },
          { term: "Sonar", def: "كشف المدى بموجات فوق صوتية زهيدة الثمن" },
          { term: "Encoder", def: "عدّ دورات العجلات لإحساس الروبوت بحركته" },
          { term: "IMU", def: "قياس التسارع والدوران بوحدة عطالية" },
          { term: "Camera", def: "التقاط الألوان والتفاصيل البصرية الغنية" },
        ],
        en: [
          { term: "Lidar", def: "Measuring distances with laser pulses and drawing a point cloud" },
          { term: "Sonar", def: "Detecting range with inexpensive ultrasonic waves" },
          { term: "Encoder", def: "Counting wheel rotations for the robot's sense of its own motion" },
          { term: "IMU", def: "Measuring acceleration and rotation with an inertial unit" },
          { term: "Camera", def: "Capturing rich colors and visual detail" },
        ],
      },
      explanation: {
        ar: "خمس عيون ناقصة تتكامل: البعد واللون وحركة الجسد الداخلية — والدمج وحده يصنع منها عالمًا واحدًا صالحًا للقرار.",
        en: "Five incomplete eyes that complete one another: distance, color and inner-body motion — fusion alone turns them into one world fit for decisions.",
      },
    },
  ],
};
