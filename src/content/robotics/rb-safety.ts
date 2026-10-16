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
          "title": "العملاق خلف السياج",
          "narration": "الذراع الصناعية أسرع وأقوى من الإنسان، وسياجها ليس ترفًا بل شرط تشغيل لا يقبل النقاش.",
          "duration": 10
        },
        {
          "id": "cobot",
          "title": "الزميل بلا سياج",
          "narration": "حدود قوة في المفاصل، توقف لحظة اللمس، وتعليم بالإمساك والتحريك — هكذا صار التعاون ممكنًا.",
          "duration": 12
        },
        {
          "id": "standards",
          "title": "الشهادة للتطبيق",
          "narration": "ISO 10218 وTS 15066 يقولان: سلامة الآلة وحدها لا تكفي — قيسوا المهمة كاملة في مكانها.",
          "duration": 12
        },
        {
          "id": "sss",
          "title": "التعايش بالأرقام",
          "narration": "مراقبة السرعة والمسافة: سريع في الفراغ، يبطئ عند اقترابكم، ويقف عند الاقتراب الكامل.",
          "duration": 10
        },
        {
          "id": "ethics",
          "title": "وبعد السلامة؟",
          "narration": "قوانين أسيموف أدب لا هندسة؛ الهندسة معايير واختبارات، والأخلاق سؤال مستمر: من المسؤول حين تخطئ الآلة؟",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "caged",
          "title": "The giant behind the fence",
          "narration": "The industrial arm is faster and stronger than any human, and its fence is not a luxury but a non-negotiable operating condition.",
          "duration": 10
        },
        {
          "id": "cobot",
          "title": "The colleague without a fence",
          "narration": "Force limits in the joints, a stop at first touch, and teaching by hand-guiding — that is how collaboration became possible.",
          "duration": 12
        },
        {
          "id": "standards",
          "title": "The certificate goes to the application",
          "narration": "ISO 10218 and TS 15066 say it: the machine alone is not enough — measure the whole task in its place.",
          "duration": 12
        },
        {
          "id": "sss",
          "title": "Coexistence by numbers",
          "narration": "Speed-and-separation monitoring: fast in open space, slowing as you approach, stopping at full closeness.",
          "duration": 10
        },
        {
          "id": "ethics",
          "title": "And after safety?",
          "narration": "Asimov's laws are literature, not engineering; engineering is standards and tests, and ethics keeps asking: who answers when the machine errs?",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "لوحتان متقابلتان: ذراع صناعية خلف سياج تعمل بسرعتها الكاملة، وروبوت تعاوني بلا سياج يبطئ كلما اقترب العامل — ثم خلاصة واحدة تشمل الاثنين: السلامة صفة للتطبيق",
      "en": "Two facing panels: an industrial arm behind its fence running at full speed, and a fenceless cobot slowing whenever the worker approaches — then one verdict covering both: safety is a property of the application"
    }
  };
