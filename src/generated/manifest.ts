/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Course list + concept manifest, generated from courses/** (phase order).
 * Types are DERIVED from the literal data (as const) so a new course
 * folder extends the ModuleId union automatically (Q7.3). */

export const GENERATED_COURSES = [
  {
    "id": "networking",
    "title": "الشبكات",
    "titleEn": "Networking",
    "tagline": "كيف يتحدث كل جهاز إلى كل جهاز",
    "taglineEn": "How every device talks to every other device",
    "accentLight": "#3a76a9",
    "accentDark": "#3a76a9",
    "icon": "network",
    "order": 1,
    "status": "live",
    "storyboard": "networking",
    "phases": [
      {
        "id": "basics",
        "title": "الأساسيات",
        "titleEn": "The Basics",
        "order": 1,
        "conceptIds": [
          "ip-address",
          "dns",
          "ports",
          "mac-address",
          "packets"
        ]
      },
      {
        "id": "addressing",
        "title": "العناوين والبنية",
        "titleEn": "Addressing & Structure",
        "order": 2,
        "conceptIds": [
          "nat",
          "dhcp",
          "osi",
          "subnetting",
          "router-switch"
        ]
      },
      {
        "id": "transport",
        "title": "النقل والويب",
        "titleEn": "Transport & The Web",
        "order": 3,
        "conceptIds": [
          "tcp-udp",
          "http-https",
          "tls",
          "firewall",
          "vpn"
        ]
      }
    ]
  },
  {
    "id": "robotics",
    "title": "الروبوتات",
    "titleEn": "Robotics",
    "tagline": "كيف يرى الروبوت ويقرر ويتحرك — من الحلقة إلى الذكاء المتجسِّد",
    "taglineEn": "How a robot senses, decides, and moves — from the loop to embodied AI",
    "accentLight": "#8c6d46",
    "accentDark": "#8c6d46",
    "icon": "bot",
    "order": 2,
    "status": "live",
    "storyboard": "robotics",
    "phases": [
      {
        "id": "machine",
        "title": "الآلة المتحركة",
        "titleEn": "The Moving Machine",
        "order": 1,
        "conceptIds": [
          "rb-see-think-act",
          "rb-actuators",
          "rb-sensors",
          "rb-pid",
          "rb-fsm"
        ]
      },
      {
        "id": "space",
        "title": "المكان والحركة",
        "titleEn": "Space & Motion",
        "order": 2,
        "conceptIds": [
          "rb-frames",
          "rb-kinematics",
          "rb-ik",
          "rb-localization",
          "rb-slam",
          "rb-planning"
        ]
      },
      {
        "id": "modern",
        "title": "الروبوت الحديث",
        "titleEn": "The Modern Robot",
        "order": 3,
        "conceptIds": [
          "rb-vision",
          "rb-ros",
          "rb-ai",
          "rb-safety"
        ]
      }
    ]
  },
  {
    "id": "python",
    "title": "بايثون",
    "titleEn": "Python",
    "tagline": "لغة برمجة تُقرأ كالجُمل",
    "taglineEn": "A programming language that reads like sentences",
    "accentLight": "#4f7a52",
    "accentDark": "#4f7a52",
    "icon": "code",
    "order": 3,
    "status": "live",
    "storyboard": "python",
    "phases": [
      {
        "id": "basics",
        "title": "الأساسيات",
        "titleEn": "Basics",
        "order": 1,
        "conceptIds": [
          "py-variables",
          "py-types",
          "py-operators"
        ]
      },
      {
        "id": "control",
        "title": "التحكم في سير البرنامج",
        "titleEn": "Control Flow",
        "order": 2,
        "conceptIds": [
          "py-conditions",
          "py-loops",
          "py-functions"
        ]
      },
      {
        "id": "data",
        "title": "هياكل البيانات",
        "titleEn": "Data Structures",
        "order": 3,
        "conceptIds": [
          "py-lists",
          "py-dicts",
          "py-sets",
          "py-tuples"
        ]
      },
      {
        "id": "advanced",
        "title": "مواضيع متقدمة",
        "titleEn": "Advanced",
        "order": 4,
        "conceptIds": [
          "py-oop",
          "py-modules",
          "py-files",
          "py-exceptions",
          "py-libraries"
        ]
      }
    ]
  }
] as const;

export type GeneratedCourse = (typeof GENERATED_COURSES)[number];

export const GENERATED_CONCEPTS = [
  {
    "id": "ip-address",
    "course": "networking",
    "phase": "basics",
    "order": 1,
    "minutes": 6,
    "difficulty": 1,
    "title": "عنوان IP",
    "titleEn": "IP Address",
    "tagline": "هوية جهازك على الشبكة",
    "taglineEn": "Your device's identity on the network",
    "phoneHidden": false
  },
  {
    "id": "dns",
    "course": "networking",
    "phase": "basics",
    "order": 2,
    "minutes": 7,
    "difficulty": 1,
    "title": "نظام أسماء النطاقات DNS",
    "titleEn": "Domain Name System",
    "tagline": "دفتر عناوين الإنترنت",
    "taglineEn": "The internet's address book",
    "phoneHidden": false
  },
  {
    "id": "ports",
    "course": "networking",
    "phase": "basics",
    "order": 3,
    "minutes": 6,
    "difficulty": 1,
    "title": "المنافذ",
    "titleEn": "Ports",
    "tagline": "أبواب الخدمات في جهازك",
    "taglineEn": "The doors to your device's services",
    "phoneHidden": false
  },
  {
    "id": "mac-address",
    "course": "networking",
    "phase": "basics",
    "order": 4,
    "minutes": 5,
    "difficulty": 1,
    "title": "عنوان MAC",
    "titleEn": "MAC Address",
    "tagline": "البصمة الفيزيائية لبطاقة الشبكة",
    "taglineEn": "The physical fingerprint of your NIC",
    "phoneHidden": false
  },
  {
    "id": "packets",
    "course": "networking",
    "phase": "basics",
    "order": 5,
    "minutes": 7,
    "difficulty": 1,
    "title": "الحزم",
    "titleEn": "Packets",
    "tagline": "كيف تسافر البيانات فعليًا",
    "taglineEn": "How data actually travels",
    "phoneHidden": false
  },
  {
    "id": "nat",
    "course": "networking",
    "phase": "addressing",
    "order": 1,
    "minutes": 8,
    "difficulty": 2,
    "title": "ترجمة عناوين الشبكة NAT",
    "titleEn": "Network Address Translation",
    "tagline": "عنوان واحد لآلاف الأجهزة",
    "taglineEn": "One address for thousands of devices",
    "phoneHidden": false
  },
  {
    "id": "dhcp",
    "course": "networking",
    "phase": "addressing",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "التهيئة الآلية للعناوين DHCP",
    "titleEn": "Dynamic Host Configuration Protocol",
    "tagline": "من يمنح جهازك عنوانه عند الاتصال؟",
    "taglineEn": "Who hands your device its address?",
    "phoneHidden": false
  },
  {
    "id": "osi",
    "course": "networking",
    "phase": "addressing",
    "order": 3,
    "minutes": 9,
    "difficulty": 2,
    "title": "نموذج OSI",
    "titleEn": "The OSI Model",
    "tagline": "طبقات الشبكة السبع",
    "taglineEn": "The seven layers of networking",
    "phoneHidden": false
  },
  {
    "id": "subnetting",
    "course": "networking",
    "phase": "addressing",
    "order": 4,
    "minutes": 10,
    "difficulty": 3,
    "title": "تقسيم الشبكات",
    "titleEn": "Subnetting",
    "tagline": "فن تقسيم نطاق العناوين",
    "taglineEn": "The art of splitting address space",
    "phoneHidden": false
  },
  {
    "id": "router-switch",
    "course": "networking",
    "phase": "addressing",
    "order": 5,
    "minutes": 7,
    "difficulty": 2,
    "title": "الموجِّه مقابل المبدِّل",
    "titleEn": "Router vs Switch",
    "tagline": "مَن يربط الشبكات ومَن يربط الأجهزة؟",
    "taglineEn": "Who routes and who forwards?",
    "phoneHidden": false
  },
  {
    "id": "tcp-udp",
    "course": "networking",
    "phase": "transport",
    "order": 1,
    "minutes": 9,
    "difficulty": 2,
    "title": "TCP مقابل UDP",
    "titleEn": "TCP vs UDP",
    "tagline": "موثوقية مقابل سرعة",
    "taglineEn": "Reliability versus speed",
    "phoneHidden": false
  },
  {
    "id": "http-https",
    "course": "networking",
    "phase": "transport",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "HTTP/HTTPS",
    "titleEn": "HTTP/HTTPS",
    "tagline": "لغة الويب بين المتصفح والخادم",
    "taglineEn": "The web's browser–server language",
    "phoneHidden": false
  },
  {
    "id": "tls",
    "course": "networking",
    "phase": "transport",
    "order": 3,
    "minutes": 9,
    "difficulty": 3,
    "title": "أمان طبقة النقل TLS",
    "titleEn": "Transport Layer Security",
    "tagline": "سرّ القفل في شريط العنوان",
    "taglineEn": "The padlock in your browser",
    "phoneHidden": false
  },
  {
    "id": "firewall",
    "course": "networking",
    "phase": "transport",
    "order": 4,
    "minutes": 7,
    "difficulty": 2,
    "title": "جدار الحماية",
    "titleEn": "Firewall",
    "tagline": "حارس نقاط العبور",
    "taglineEn": "Guardian of the crossing points",
    "phoneHidden": false
  },
  {
    "id": "vpn",
    "course": "networking",
    "phase": "transport",
    "order": 5,
    "minutes": 8,
    "difficulty": 2,
    "title": "الشبكة الافتراضية الخاصة VPN",
    "titleEn": "Virtual Private Network",
    "tagline": "نفق خاص عبر شبكة عامة",
    "taglineEn": "A private tunnel over a public network",
    "phoneHidden": false
  },
  {
    "id": "rb-see-think-act",
    "course": "robotics",
    "phase": "machine",
    "order": 1,
    "minutes": 6,
    "difficulty": 1,
    "title": "حلقة الإحساس والتفكير والعمل",
    "titleEn": "The Sense–Think–Act Loop",
    "tagline": "نبض كل روبوت: حلقة واحدة تتكرر بلا توقف",
    "taglineEn": "The pulse of every robot: one loop, forever",
    "phoneHidden": false
  },
  {
    "id": "rb-actuators",
    "course": "robotics",
    "phase": "machine",
    "order": 2,
    "minutes": 7,
    "difficulty": 2,
    "title": "المشغّلات والمحركات",
    "titleEn": "Actuators & Motors",
    "tagline": "كيف يحوّل الروبوت الأمر إلى حركة",
    "taglineEn": "How a robot turns a command into motion",
    "phoneHidden": false
  },
  {
    "id": "rb-sensors",
    "course": "robotics",
    "phase": "machine",
    "order": 3,
    "minutes": 7,
    "difficulty": 2,
    "title": "حزمة الحساسات",
    "titleEn": "The Sensor Suite",
    "tagline": "عين الروبوت ولمسه وتوازنه",
    "taglineEn": "The robot's eyes, touch, and balance",
    "phoneHidden": false
  },
  {
    "id": "rb-pid",
    "course": "robotics",
    "phase": "machine",
    "order": 4,
    "minutes": 8,
    "difficulty": 3,
    "title": "التحكم المغلق و PID",
    "titleEn": "Closed-Loop Control & PID",
    "tagline": "المصحّح الذي يبقي الروبوت على المسار",
    "taglineEn": "The corrector that keeps a robot on track",
    "phoneHidden": false
  },
  {
    "id": "rb-fsm",
    "course": "robotics",
    "phase": "machine",
    "order": 5,
    "minutes": 6,
    "difficulty": 2,
    "title": "آلات الحالة والسلوك",
    "titleEn": "State Machines & Behavior",
    "tagline": "عقل بسيط يقرر ماذا يفعل الآن",
    "taglineEn": "A simple mind deciding what to do now",
    "phoneHidden": false
  },
  {
    "id": "rb-frames",
    "course": "robotics",
    "phase": "space",
    "order": 1,
    "minutes": 7,
    "difficulty": 2,
    "title": "الإطارات المرجعية",
    "titleEn": "Coordinate Frames",
    "tagline": "أين أنا؟ الجواب يختلف باختلاف نقطة المرجع",
    "taglineEn": "Where am I? It depends who you ask",
    "phoneHidden": false
  },
  {
    "id": "rb-kinematics",
    "course": "robotics",
    "phase": "space",
    "order": 2,
    "minutes": 8,
    "difficulty": 3,
    "title": "درجات الحرية والحركة الأمامية",
    "titleEn": "DOF & Forward Kinematics",
    "tagline": "من زوايا المفاصل إلى موضع اليد",
    "taglineEn": "From joint angles to hand position",
    "phoneHidden": false
  },
  {
    "id": "rb-ik",
    "course": "robotics",
    "phase": "space",
    "order": 3,
    "minutes": 8,
    "difficulty": 3,
    "title": "الحركة العكسية",
    "titleEn": "Inverse Kinematics",
    "tagline": "أعطني الهدف، وأنا أحسب زوايا المفاصل",
    "taglineEn": "Give me the target — I compute the joints",
    "phoneHidden": false
  },
  {
    "id": "rb-localization",
    "course": "robotics",
    "phase": "space",
    "order": 4,
    "minutes": 7,
    "difficulty": 3,
    "title": "تحديد الموقع",
    "titleEn": "Localization",
    "tagline": "أين أنا على الخريطة؟ الاحتمال يجيب",
    "taglineEn": "Where am I on the map? Probability answers",
    "phoneHidden": false
  },
  {
    "id": "rb-slam",
    "course": "robotics",
    "phase": "space",
    "order": 5,
    "minutes": 8,
    "difficulty": 3,
    "title": "الرسم مع التحديد SLAM",
    "titleEn": "Mapping & SLAM",
    "tagline": "يبني الخريطة ويعرف مكانه فيها في الوقت نفسه",
    "taglineEn": "Building the map while finding itself in it",
    "phoneHidden": false
  },
  {
    "id": "rb-planning",
    "course": "robotics",
    "phase": "space",
    "order": 6,
    "minutes": 7,
    "difficulty": 3,
    "title": "تخطيط المسار",
    "titleEn": "Path Planning",
    "tagline": "من هنا إلى هناك دون اصطدام",
    "taglineEn": "From here to there without hitting anything",
    "phoneHidden": false
  },
  {
    "id": "rb-vision",
    "course": "robotics",
    "phase": "modern",
    "order": 1,
    "minutes": 7,
    "difficulty": 2,
    "title": "الرؤية الحاسوبية",
    "titleEn": "Computer Vision",
    "tagline": "من البكسلات إلى «أرى الكوب»",
    "taglineEn": "From pixels to \"I see the cup\"",
    "phoneHidden": false
  },
  {
    "id": "rb-ros",
    "course": "robotics",
    "phase": "modern",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "نظام ROS 2 والمحاكاة",
    "titleEn": "ROS 2 & Simulation",
    "tagline": "الإطار الذي يربط أجزاء الروبوت ببعضها",
    "taglineEn": "The operating system that unites a robot",
    "phoneHidden": false
  },
  {
    "id": "rb-ai",
    "course": "robotics",
    "phase": "modern",
    "order": 3,
    "minutes": 8,
    "difficulty": 3,
    "title": "الذكاء الاصطناعي في الروبوتات",
    "titleEn": "AI in Robotics",
    "tagline": "من التعلم المعزز إلى نماذج الرؤية-اللغة-العمل",
    "taglineEn": "From reinforcement learning to VLA models",
    "phoneHidden": false
  },
  {
    "id": "rb-safety",
    "course": "robotics",
    "phase": "modern",
    "order": 4,
    "minutes": 6,
    "difficulty": 1,
    "title": "السلامة والتطبيقات والأخلاق",
    "titleEn": "Safety, Applications & Ethics",
    "tagline": "الروبوتات في المصنع والمستشفى والبيت",
    "taglineEn": "Robots in the factory, hospital, and home",
    "phoneHidden": false
  },
  {
    "id": "py-variables",
    "course": "python",
    "phase": "basics",
    "order": 1,
    "minutes": 5,
    "difficulty": 1,
    "title": "المتغيرات",
    "titleEn": "Variables",
    "tagline": "صناديق تحمل أسماء",
    "taglineEn": "Boxes that carry names",
    "phoneHidden": false
  },
  {
    "id": "py-types",
    "course": "python",
    "phase": "basics",
    "order": 2,
    "minutes": 6,
    "difficulty": 1,
    "title": "الأنواع",
    "titleEn": "Types",
    "tagline": "int و str و bool — لكل شيء نوع",
    "taglineEn": "int, str, bool — everything has a type",
    "phoneHidden": false
  },
  {
    "id": "py-operators",
    "course": "python",
    "phase": "basics",
    "order": 3,
    "minutes": 6,
    "difficulty": 1,
    "title": "العمليات",
    "titleEn": "Operators",
    "tagline": "الجمع والطرح... وما وراءهما",
    "taglineEn": "Plus, minus… and beyond",
    "phoneHidden": false
  },
  {
    "id": "py-conditions",
    "course": "python",
    "phase": "control",
    "order": 1,
    "minutes": 7,
    "difficulty": 1,
    "title": "الشروط",
    "titleEn": "Conditions",
    "tagline": "if و elif و else — مفترق الطرق",
    "taglineEn": "if, elif, else — the crossroads",
    "phoneHidden": false
  },
  {
    "id": "py-loops",
    "course": "python",
    "phase": "control",
    "order": 2,
    "minutes": 7,
    "difficulty": 1,
    "title": "الحلقات",
    "titleEn": "Loops",
    "tagline": "for و while — التكرار بلا تعب",
    "taglineEn": "for and while — repetition without fatigue",
    "phoneHidden": false
  },
  {
    "id": "py-functions",
    "course": "python",
    "phase": "control",
    "order": 3,
    "minutes": 8,
    "difficulty": 2,
    "title": "الدوال",
    "titleEn": "Functions",
    "tagline": "def — كود تكتبونه مرة وتستخدمونه كثيرًا",
    "taglineEn": "def — reusable code blocks",
    "phoneHidden": false
  },
  {
    "id": "py-lists",
    "course": "python",
    "phase": "data",
    "order": 1,
    "minutes": 7,
    "difficulty": 2,
    "title": "القوائم",
    "titleEn": "Lists",
    "tagline": "تسلسل مرتب قابل للتغيير",
    "taglineEn": "An ordered, mutable sequence",
    "phoneHidden": false
  },
  {
    "id": "py-dicts",
    "course": "python",
    "phase": "data",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "القواميس",
    "titleEn": "Dictionaries",
    "tagline": "مفتاح يقود إلى قيمة",
    "taglineEn": "A key that leads to a value",
    "phoneHidden": false
  },
  {
    "id": "py-sets",
    "course": "python",
    "phase": "data",
    "order": 3,
    "minutes": 6,
    "difficulty": 2,
    "title": "المجموعات",
    "titleEn": "Sets",
    "tagline": "عناصر فريدة بلا ترتيب",
    "taglineEn": "Unique items without order",
    "phoneHidden": false
  },
  {
    "id": "py-tuples",
    "course": "python",
    "phase": "data",
    "order": 4,
    "minutes": 6,
    "difficulty": 2,
    "title": "الصفوف",
    "titleEn": "Tuples",
    "tagline": "تسلسل ثابت لا يتغير",
    "taglineEn": "A sequence that never changes",
    "phoneHidden": false
  },
  {
    "id": "py-oop",
    "course": "python",
    "phase": "advanced",
    "order": 1,
    "minutes": 10,
    "difficulty": 3,
    "title": "الكائنات OOP",
    "titleEn": "Objects & Classes",
    "tagline": "الأصناف والكائنات والوراثة",
    "taglineEn": "Classes, objects and inheritance",
    "phoneHidden": false
  },
  {
    "id": "py-modules",
    "course": "python",
    "phase": "advanced",
    "order": 2,
    "minutes": 7,
    "difficulty": 2,
    "title": "الوحدات",
    "titleEn": "Modules",
    "tagline": "import — تقسيم البرنامج إلى ملفات",
    "taglineEn": "import — splitting programs into files",
    "phoneHidden": false
  },
  {
    "id": "py-files",
    "course": "python",
    "phase": "advanced",
    "order": 3,
    "minutes": 8,
    "difficulty": 2,
    "title": "الملفات",
    "titleEn": "Files",
    "tagline": "قراءة البيانات وكتابتها",
    "taglineEn": "Reading and writing data",
    "phoneHidden": false
  },
  {
    "id": "py-exceptions",
    "course": "python",
    "phase": "advanced",
    "order": 4,
    "minutes": 8,
    "difficulty": 3,
    "title": "الاستثناءات",
    "titleEn": "Exceptions",
    "tagline": "try و except — التعامل مع الأخطاء",
    "taglineEn": "try and except — handling errors",
    "phoneHidden": false
  },
  {
    "id": "py-libraries",
    "course": "python",
    "phase": "advanced",
    "order": 5,
    "minutes": 7,
    "difficulty": 2,
    "title": "المكتبات",
    "titleEn": "Libraries",
    "tagline": "الوقوف على أكتاف الآخرين",
    "taglineEn": "Standing on the shoulders of others",
    "phoneHidden": false
  }
] as const;

export type GeneratedConcept = (typeof GENERATED_CONCEPTS)[number];

export const GENERATED_CONCEPT_IDS: readonly string[] = GENERATED_CONCEPTS.map((c) => c.id);

export const GENERATED_BESPOKE_GUIDED_IDS: readonly string[] = ["ip-address","dns","ports","mac-address","packets","nat","dhcp","osi","subnetting","router-switch","tcp-udp","http-https","tls","firewall","vpn","rb-see-think-act","rb-actuators","rb-sensors","rb-pid","rb-fsm","rb-frames","rb-kinematics","rb-ik","rb-localization","rb-slam","rb-planning","rb-vision","rb-ros","rb-ai","rb-safety","py-variables","py-types","py-operators","py-conditions","py-loops","py-functions","py-lists","py-dicts","py-sets","py-tuples","py-oop","py-modules","py-files","py-exceptions","py-libraries"];
export const GENERATED_ARCHETYPE_IDS: readonly string[] = [];

/** concept id → owning course id (pure data lookup). */
export function generatedCourseOfConcept(id: string): string | undefined {
  return GENERATED_CONCEPTS.find((c) => c.id === id)?.course;
}
