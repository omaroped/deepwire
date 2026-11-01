/* ============================================================
   rb-safety — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbSafety: BilingualConcept = {
    "meta": {
      "id": "rb-safety",
      "module": "robotics",
      "phase": 3,
      "order": 4,
      "minutes": 6,
      "difficulty": 1
    },
    "ar": {
      "title": "السلامة والتطبيقات والأخلاق",
      "tagline": "الروبوتات في المصنع والمستشفى والبيت",
      "overview": [
        "الصورة الذهنية للروبوت الصناعي ثابتة منذ أونيميت: ذراع ضخمة خلف سياج، أسرع وأقوى من أي إنسان، وأي دخول إلى منطقتها يعني توقفًا فوريًا أو حادثًا. هذه الذراع شريك مثالي في الخط الإنتاج طالما بقيت خلف السياج: لا تتعب ولا تتردد ولا تمل. المشكلة أن كثيرًا من المهام تحتاج إنسانًا وروبوتًا في المكان نفسه: التجميع الدقيق، والتغذية اليدوية للقطع، والمستشفيات والمختبرات.",
        "لهذا وُلد الروبوت التعاوني (Cobot): ذراع بحدود قوة مقننة في مفاصلها تتوقف لحظة لمسها أي شيء غير متوقع، تعمل بلا سياج إلى جانب العامل، وتُعلَّم بإمساكها باليد وتحريكها على المسار المطلوب — كما عُلّم روبوت باكستر العاملين عام 2012. لكن انتبهوا للمصطلح: لا يوجد «روبوت آمن» بمعزل عن استعماله؛ المعيار ISO 10218 ومعياره التكميلي TS 15066 يقولان شيئًا واحدًا: السلامة صفة للتطبيق كله في مكان عمله، لا للآلة وحدها في الكتالوج.",
        "والقواعد العملية للتعايش نوعان: حدود القوة والضغط في التصميم نفسه، ومراقبة السرعة والمسافة — الروبوت يبقى سريعًا في فراغه ثم يبطئ ويقف كلما اقتربتم، كزميل متأني لا كآلة عمياء. ونسخة 2025 من المعيار تؤكد الفكرة نفسها: صمّموا التطبيق كله بسلامة وقيسوا المخاطر في المكان لا على الورق. أما قوانين أسيموف الثلاثة فهي أدب جميل لا هندسة — الهندسة معايير وأرقام واختبارات، والأخلاق سؤال مستمر: من المسؤول حين تخطئ الآلة؟"
      ],
      "analogy": {
        "title": "زميلان في الورشة",
        "text": "زميل قوي جدًا يعمل خلف سياج زجاجي، سريع وصامت وزميل آخر يعمل بجانبك أبطأ لكنه يكشف قوته لحظة اقترابك — تختارون لكل مهمة زميلها المناسب، والورشة نفسها هي التي تُصمَّم آمنة لا الزميل وحده"
      },
      "keyTerms": [
        {
          "term": "Cobot",
          "ar": "روبوت تعاوني",
          "definition": "ذراع محدودة القوة تعمل بلا سياج في مساحة العمل نفسها مع البشر"
        },
        {
          "term": "Force limiting",
          "ar": "حدود القوة",
          "definition": "أقصى قوة وضغط مسموح بهما عند التلامس، مقننة بالمعايير"
        },
        {
          "term": "Fencing",
          "ar": "السياج",
          "definition": "حاجز مادي وأقفال تُبقي البشر خارج منطقة الذراع الصناعية"
        },
        {
          "term": "Speed-and-separation monitoring",
          "ar": "مراقبة السرعة والمسافة",
          "definition": "الروبوت يبطئ أو يقف كلما اقترب الإنسان من نطاقه"
        },
        {
          "term": "Application safety",
          "ar": "سلامة التطبيق",
          "definition": "السلامة تُشهد للمهمة الكاملة في مكانها، لا للروبوت في الكتالوج"
        }
      ],
      "realWorld": [
        "أونيميت الأولى رفعت سبائك معدنية محمّاة في مصنع جنرال موتورز عام 1961 — أخطر وظائف الخط صارت أول وظيفة روبوتية، خلف السياج",
        "روبوت باكستر عام 2012 عُلّم بتوجيه ذراعيه يدويًا بلا برمجة — لقطة مبكرة من فلسفة الروبوت التعاوني بلا سياج",
        "نسخة 2025 من المعيار ISO 10218 تؤكد رسميًا أن السلامة صفة للتطبيق في مكان استعماله لا للروبوت وحده"
      ]
    },
    "en": {
      "title": "Safety, Applications & Ethics",
      "tagline": "Robots in the factory, hospital, and home",
      "overview": [
        "The mental image of the industrial robot has been fixed since Unimate: a huge arm behind a fence, faster and stronger than any human, where any entry into its zone means an instant stop or an accident. That arm is the perfect partner on the production line as long as it stays behind the fence: it never tires, hesitates or bores. The trouble is that many tasks need a human and a robot in the same place: fine assembly, hand-feeding parts, hospitals and labs.",
        "So the collaborative robot (cobot) was born: an arm with force limits rated into its joints that stops the instant it touches anything unexpected, working fenceless beside the operator, and taught by holding it by hand and moving it along the wanted path — the way Baxter trained workers in 2012. But watch the term: there is no \"safe robot\" apart from its use; ISO 10218 and its companion TS 15066 say one thing — safety is a property of the whole application in its workplace, not of the machine alone in a catalog.",
        "The practical rules of coexistence are two: force and pressure limits designed into the machine itself, and speed-and-separation monitoring — the robot stays fast in its empty space, then slows and stops as you approach, like a considerate colleague rather than a blind machine. And the 2025 edition of the standard confirms the same idea: design the whole application safe and measure the risk in the place, not on paper. As for Asimov's Three Laws, they are beautiful literature, not engineering — engineering is standards, numbers and tests, and ethics is the standing question: who is responsible when the machine errs?"
      ],
      "analogy": {
        "title": "Two colleagues in the workshop",
        "text": "One colleague is enormously strong behind a glass fence, fast and silent; the other works beside you, slower, but reveals his strength the moment you come near — you pick the right colleague per task, and it is the workshop itself that is designed safe, not the colleague alone"
      },
      "keyTerms": [
        {
          "term": "Cobot",
          "ar": "روبوت تعاوني",
          "definition": "A force-limited arm working fenceless in the same workspace as humans"
        },
        {
          "term": "Force limiting",
          "ar": "حدود القوة",
          "definition": "The maximum force and pressure allowed on contact, rated by the standards"
        },
        {
          "term": "Fencing",
          "ar": "السياج",
          "definition": "A physical barrier and locks keeping humans out of the industrial arm's zone"
        },
        {
          "term": "Speed-and-separation monitoring",
          "ar": "مراقبة السرعة والمسافة",
          "definition": "The robot slows or stops whenever a human nears its range"
        },
        {
          "term": "Application safety",
          "ar": "سلامة التطبيق",
          "definition": "Safety is certified for the whole task in its place, not for the robot in a catalog"
        }
      ],
      "realWorld": [
        "The first Unimate lifted red-hot metal castings at a General Motors plant in 1961 — the line's most dangerous job became the first robotic one, behind a fence",
        "Baxter in 2012 was taught by guiding its arms by hand with no programming — an early snapshot of the fenceless collaborative philosophy",
        "The 2025 edition of ISO 10218 formally confirms that safety belongs to the application in its place of use, not to the robot alone"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "caged",
          "title": "العملاق خلف السياج المحكم",
          "narration": "الفكرة: الذراع الصناعية أسرع وأقوى بكثير من الإنسان، وسياجها المادي شرط تشغيل أساسي لحماية العاملين من طاقتها الحركية العالية. على المسرح الذراع تجري أسرع وأقوى من أي إنسان خلف السياج، والعامل كله خارج خط السياج. مثال بالأرقام: ذراع بمفصلين طولهما 0.42 م و0.34 م يبلغ مداها 0.76 م وسرعتها تتجاوز 2 م/ث، بينما يقف العامل خارج السياج تمامًا. خطأ شائع: ظنّ أن السياج إجراء مؤقت يُلغى بالإتقان — الطاقة الحركية لا تتفاوض؛ السياج شرط تشغيل لا يقبل النقاش. في الواقع: خطوط إنتاج السيارات مثل General Motors تعتمد أقفال أمان كهربائية تشل حركة الذراع فور فتح باب السياج.",
          "duration": 12
        },
        {
          "id": "cobot",
          "title": "الروبوت التعاوني بلا سياج",
          "narration": "الفكرة: الروبوت التعاوني (Cobot) يتشارك مساحة العمل مع البشر بلا سياج؛ إذ يراقب القوى الميكانيكية ويتوقف لحظة ملامسة أي عائق. على المسرح حلقة التحذير تفتح حول الذراع: العامل يدخلها فتتباطأ الحركة، وعند أول لمسة تتوقف فورًا. مثال بالأرقام: عند دخول العامل نطاق التحذير بنصف قطر 0.90 م، تتناقص سرعة الذراع تدريجيًا حتى تتوقف تمامًا عند زوايا 0° وقوة تلامس دون 140 نيوتن. خطأ شائع: افتراض أن الروبوت التعاوني آمن بذاته دائمًا؛ فإذا زُوِّد بمشرط حاد أو حمل قطعة معدنية ساخنة يصبح خطرًا كأي آلة أخرى. في الواقع: أذرع Universal Robots UR5 تعتمد حساسات عزم في كل مفصل لإيقاف الحركة خلال أجزاء من الثانية عند التلامس.",
          "duration": 14
        },
        {
          "id": "standards",
          "title": "الشهادة للتطبيق لا للكتالوج",
          "narration": "الفكرة: المعايير الدولية لا تمنح شهادة السلامة لذراع روبوتية وحدها في الكتالوج، بل تُشهد للخلية الإنتاجية الكاملة مع أداتها وبيئتها. على المسرح المعياران يقيسان المهمة كاملة في مكانها: الأداة والمسار والبيئة، لا الكتالوج وحده. مثال بالأرقام: المعيار ISO 10218 والمواصفة TS 15066 يحددان بدقة عتبات الضغط المسموحة (مثل 140 نيوتن لليد و210 نيوتن للذراع) مع اختبار سرعات الاصطدام. خطأ شائع: الاعتقاد بأن شراء ذراع حاصلة على ختم مطابقة يُعفي المصنع من تقييم مخاطر الأداة والمسار. في الواقع: هيئات الفحص مثل TÜV تختبر تطبيق اللحام أو التجميع بأكمله في موقعه الواقعي قبل منح ترخيص التشغيل.",
          "duration": 14
        },
        {
          "id": "sss",
          "title": "مراقبة السرعة والمسافة بالأرقام",
          "narration": "الفكرة: تقنية مراقبة السرعة والمسافة (SSM) تسمح للروبوت بالعمل بأقصى سرعة في الفراغ، ثم يبطئ عند اقتراب الإنسان ويقف تمامًا قبل أي تلامس. على المسرح ثلاث حالات للسرعة أمامكم: 1.00 في الفراغ، ثم 0.45 داخل حلقة التحذير، ثم وقوف كامل عند حلقة التوقف. مثال بالأرقام: يتحرك الروبوت بسرعة 1.00 م/ث حين تزيد المسافة عن 0.60 م، ثم تنخفض سرعته إلى 0.45 م/ث داخل حلقة التحذير، ويقف عند 0.00 م/ث بمجرد بلوغ 0.30 م. خطأ شائع: ظنّ أن التباطؤ التدريجي يغني عن حلقة التوقف — السرعات الثلاث قاعدة واحدة: لكل حلقة حدّها، والتوقف أصلها لا زايدة. في الواقع: ماسحات السلامة الليزرية من SICK تُبرمج بمناطق تحذير وتوقف تُرسل إشارات أمان مباشرة إلى متحكم القيادة.",
          "duration": 13
        },
        {
          "id": "ethics",
          "title": "أخلاقيات الروبوتات والمسؤولية التشغيلية",
          "narration": "الفكرة: تتجاوز السلامة الحسابات الهندسية لتمس قضايا مجتمعية عميقة: تأثير الأتمتة على الوظائف، وحماية الخصوصية، وتحديد المسؤول عن الأخطاء غير المتوقعة. على المسرح أسيموف حاضر كأدب لا كهندسة، والسؤال الحقيقي معلق على المسرح: من المسؤول حين تخطئ الآلة؟ مثال بالأرقام: عند وقوع حادث لمركبة تتبع مسارًا ذاتيًا بسرعة 0.45 م/ث، يتوزع التحقيق بين مطوري خوارزمية الرؤية، ومصنعي الحساسات، والمشغل البشري. خطأ شائع: توزيع المسؤولية على «الآلة» نفسها — التحقيق يمشي عبر الخوارزمية والحساس والمشغّل؛ الآلة لا تُحاسب، بل من صنعها وشغّلها. في الواقع: معايير IEEE للذكاء الاصطناعي الأخلاقي تُلزم الشركات بتسجيل بيانات القرارات لتسهيل المساءلة القانونية. سؤال سريع: روبوت تعاوني مقنن القوة زُوِّد بقاطع ليزري حراري — هل يُشغَّل بلا سياج؟ أ) نعم، لأن مفاصله تعاونية ب) لا، لأن طبيعة الأداة تجعل التطبيق خطرًا ويتطلب حماية مادية ج) نعم، إذا كانت سرعته منخفضة. الجواب: ب.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "caged",
          "title": "The giant behind the fence",
          "narration": "The idea: The industrial arm is far faster and stronger than any human, and its physical fence is an essential operating condition to protect workers from its high kinetic energy. On stage the arm runs faster and stronger than any human behind the fence, with the operator wholly outside the fence line. Worked example: A two-link arm with lengths 0.42 m and 0.34 m reaches 0.76 m at speeds exceeding 2 m/s, while the operator stands safely outside the fence. Common mistake: treating the fence as a temporary measure that skill can retire — kinetic energy does not negotiate; the fence is a non-negotiable operating condition. In real life: Automotive production lines like General Motors use electrical interlocks that cut motor power instantly if the cage gate opens.",
          "duration": 12
        },
        {
          "id": "cobot",
          "title": "The fenceless collaborative robot",
          "narration": "The idea: A collaborative robot (cobot) shares the workspace with humans without a fence; it monitors joint torques and halts the instant it touches an obstacle. On stage the warning ring opens around the arm: the worker steps in, the motion slows, and at first touch it stops at once. Worked example: When the worker enters the 0.90 m warning ring, arm speed decays steadily until full rest at 0° joint angles with contact force below 140 N. Common mistake: Assuming a cobot is always harmless on its own; if fitted with a sharp knife or a hot workpiece, it becomes hazardous regardless of joint limits. In real life: Universal Robots UR5 arms use joint torque sensors to stop motion in milliseconds upon unintended contact.",
          "duration": 14
        },
        {
          "id": "standards",
          "title": "Certification belongs to the application",
          "narration": "The idea: International standards do not certify a robotic arm alone in a catalog; they certify the complete workstation, including its tooling and environment. On stage the two standards measure the whole task in its place — tool, path and environment — not the catalogue alone. Worked example: ISO 10218 and TS 15066 specify strict biomechanical pressure limits (such as 140 N for hands and 210 N for arms) across all impact scenarios. Common mistake: Believing that buying an arm with a compliance seal relieves the facility of evaluating tooling and path hazards. In real life: Inspection bodies like TÜV inspect the full welding or assembly cell on-site before granting operational clearance.",
          "duration": 14
        },
        {
          "id": "sss",
          "title": "Speed and separation by numbers",
          "narration": "The idea: Speed-and-separation monitoring (SSM) lets the robot operate at full speed when clear, slowing as a human approaches and stopping before contact occurs. On stage three speed states in front of you: 1.00 in the open, 0.45 inside the warning ring, and a full stop at the stop ring. Worked example: The rover drives at 1.00 m/s when separation exceeds 0.60 m, drops to 0.45 m/s inside the 0.60 m warning ring, and halts at 0.00 m/s upon crossing the 0.30 m stop ring. Common mistake: letting the gradual slow-down replace the stop ring — the three speeds are one rule: each ring has its bound, and stopping is the base, not an extra. In real life: Safety laser scanners from makers like SICK define warning and safety fields that trigger speed reductions directly in the safety PLC.",
          "duration": 13
        },
        {
          "id": "ethics",
          "title": "Robotics ethics and operational liability",
          "narration": "The idea: Beyond mechanical safety, autonomous systems introduce vital ethical dilemmas: workforce impact, user privacy, and legal accountability when failures occur. On stage Asimov stands as literature, not engineering, while the real question hangs on stage: who is responsible when the machine errs? Worked example: If an autonomous mobile robot travelling at 0.45 m/s causes an incident, liability analysis inspects vision algorithms, sensor telemetry, and operator oversight. Common mistake: pinning the blame on the machine itself — the investigation walks through the algorithm, the sensor and the operator; machines are not tried, their makers and runners are. In real life: The IEEE Global Initiative on Ethics of Autonomous Systems requires audit logs to establish clear traceability for unexpected robot actions. Quick check: A force-limited cobot is fitted with a thermal laser cutting head — can it operate without a fence? a) Yes, because its joints are collaborative b) No, because the hazard of the tool requires physical safeguarding c) Yes, provided operating speed is low. Answer: b.",
          "duration": 15
        }
      ]
    },
    "loop": {
      "ar": "لوحتان متقابلتان: ذراع صناعية خلف سياج تعمل بسرعتها الكاملة، وروبوت تعاوني بلا سياج يبطئ كلما اقترب العامل — ثم خلاصة واحدة تشمل الاثنين: السلامة صفة للتطبيق",
      "en": "Two facing panels: an industrial arm behind its fence running at full speed, and a fenceless cobot slowing whenever the worker approaches — then one verdict covering both: safety is a property of the application"
    }
  };
