/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Course list + concept manifest, generated from courses/** (phase order). */

export interface GeneratedPhase {
  id: string;
  title: string;
  titleEn: string;
  order: number;
  conceptIds: string[];
}

export interface GeneratedCourse {
  id: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  accentLight: string;
  accentDark: string;
  icon: string;
  order: number;
  status: "live" | "coming-soon";
  phases: GeneratedPhase[];
}

export interface GeneratedConcept {
  id: string;
  course: string;
  phase: string;
  order: number;
  minutes: number;
  difficulty: number;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
}

export const GENERATED_COURSES: readonly GeneratedCourse[] = [
  {
    "id": "networking",
    "title": "الشبكات",
    "titleEn": "Networking",
    "tagline": "كيف يتحدث كل جهاز إلى كل جهاز",
    "taglineEn": "How every device talks to every other device",
    "accentLight": "#3e7cb1",
    "accentDark": "#3e7cb1",
    "icon": "network",
    "order": 1,
    "status": "live",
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
    "tagline": "كيف يرى الروبوت ويقرر ويتحرك",
    "taglineEn": "How a robot senses, decides, and moves",
    "accentLight": "#8c6d46",
    "accentDark": "#8c6d46",
    "icon": "bot",
    "order": 2,
    "status": "live",
    "phases": [
      {
        "id": "roots",
        "title": "الجذور",
        "titleEn": "Roots",
        "order": 1,
        "conceptIds": [
          "rb-origins",
          "rb-laws",
          "rb-industrial",
          "rb-timeline",
          "rb-service"
        ]
      },
      {
        "id": "loop",
        "title": "الحلقة",
        "titleEn": "The Loop",
        "order": 2,
        "conceptIds": [
          "rb-questions",
          "rb-see-think-act",
          "rb-perception",
          "rb-localization",
          "rb-cognition"
        ]
      },
      {
        "id": "distributed",
        "title": "الأنظمة الموزعة",
        "titleEn": "Distributed Systems",
        "order": 3,
        "conceptIds": [
          "rb-middleware",
          "rb-distributed",
          "rb-transparency",
          "rb-scaling",
          "rb-architectures"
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
        "title": "التحكم",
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
        "title": "المتقدم",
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
  },
  {
    "id": "drones",
    "title": "الطائرات المسيرة",
    "titleEn": "Drones",
    "tagline": "فيزياء الطائرات المسيرة على الشاشة",
    "taglineEn": "The physics of drones, on screen",
    "accentLight": "#6d34c9",
    "accentDark": "#6d34c9",
    "icon": "plane",
    "order": 4,
    "status": "live",
    "phases": [
      {
        "id": "families",
        "title": "الطائرة وعائلاتها",
        "titleEn": "The Aircraft & Its Families",
        "order": 1,
        "conceptIds": [
          "dr-anatomy",
          "dr-types"
        ]
      },
      {
        "id": "aero",
        "title": "ديناميكا الهواء",
        "titleEn": "Air Dynamics",
        "order": 2,
        "conceptIds": [
          "dr-quad-dynamics",
          "dr-four-forces",
          "dr-sky-conditions"
        ]
      },
      {
        "id": "propulsion",
        "title": "نظام الدفع",
        "titleEn": "The Propulsion System",
        "order": 3,
        "conceptIds": [
          "dr-brushless",
          "dr-esc-pwm",
          "dr-propulsion-choice"
        ]
      },
      {
        "id": "power",
        "title": "نظام الطاقة",
        "titleEn": "The Power System",
        "order": 4,
        "conceptIds": [
          "dr-battery",
          "dr-flight-time",
          "dr-power-grid"
        ]
      },
      {
        "id": "control",
        "title": "نظام التحكم",
        "titleEn": "The Control System",
        "order": 5,
        "conceptIds": [
          "dr-flight-controller",
          "dr-rc-chain",
          "dr-control-modes"
        ]
      },
      {
        "id": "comms",
        "title": "الاتصال والإقلاع",
        "titleEn": "Comms & Takeoff",
        "order": 6,
        "conceptIds": [
          "dr-radio-link",
          "dr-gcs",
          "dr-build-to-fly"
        ]
      }
    ]
  }
];

export const GENERATED_CONCEPTS: readonly GeneratedConcept[] = [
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
    "taglineEn": "Your device's identity on the network"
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
    "taglineEn": "The internet's address book"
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
    "taglineEn": "The doors to your device's services"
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
    "taglineEn": "The physical fingerprint of your NIC"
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
    "taglineEn": "How data actually travels"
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
    "taglineEn": "One address for thousands of devices"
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
    "taglineEn": "Who hands your device its address?"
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
    "taglineEn": "The seven layers of networking"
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
    "tagline": "فن تجزئة الفضاء العنواني",
    "taglineEn": "The art of splitting address space"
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
    "tagline": "مَن يوجَّه ومَن يُبلِّغ؟",
    "taglineEn": "Who routes and who forwards?"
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
    "taglineEn": "Reliability versus speed"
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
    "taglineEn": "The web's browser–server language"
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
    "tagline": "القفل الأخضر في متصفحك",
    "taglineEn": "The padlock in your browser"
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
    "taglineEn": "Guardian of the crossing points"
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
    "taglineEn": "A private tunnel over a public network"
  },
  {
    "id": "rb-origins",
    "course": "robotics",
    "phase": "roots",
    "order": 1,
    "minutes": 6,
    "difficulty": 1,
    "title": "ما هو الروبوت؟",
    "titleEn": "What is a Robot?",
    "tagline": "من الخيال إلى المصنع",
    "taglineEn": "From imagination to the factory floor"
  },
  {
    "id": "rb-laws",
    "course": "robotics",
    "phase": "roots",
    "order": 2,
    "minutes": 6,
    "difficulty": 1,
    "title": "القوانين الثلاثة",
    "titleEn": "The Three Laws",
    "tagline": "أخلاقيات الآلات عند أسيموف",
    "taglineEn": "Asimov's machine ethics"
  },
  {
    "id": "rb-industrial",
    "course": "robotics",
    "phase": "roots",
    "order": 3,
    "minutes": 8,
    "difficulty": 2,
    "title": "الروبوت الصناعي (Unimate)",
    "titleEn": "The Industrial Robot",
    "tagline": "ذراع غيّرت خطوط الإنتاج عام 1961",
    "taglineEn": "The arm that changed production lines in 1961"
  },
  {
    "id": "rb-timeline",
    "course": "robotics",
    "phase": "roots",
    "order": 4,
    "minutes": 7,
    "difficulty": 1,
    "title": "ستة عقود",
    "titleEn": "Six Decades",
    "tagline": "خط زمني من المصنع إلى البيت",
    "taglineEn": "A timeline from factory to home"
  },
  {
    "id": "rb-service",
    "course": "robotics",
    "phase": "roots",
    "order": 5,
    "minutes": 7,
    "difficulty": 1,
    "title": "روبوتات الخدمة",
    "titleEn": "Service Robots",
    "tagline": "روبوتات تعيش بيننا",
    "taglineEn": "Robots that live among us"
  },
  {
    "id": "rb-questions",
    "course": "robotics",
    "phase": "loop",
    "order": 1,
    "minutes": 6,
    "difficulty": 2,
    "title": "الأسئلة الثلاثة",
    "titleEn": "The Three Questions",
    "tagline": "أين أنا؟ ماذا حولي؟ ماذا أفعل؟",
    "taglineEn": "Where am I? What surrounds me? What should I do?"
  },
  {
    "id": "rb-see-think-act",
    "course": "robotics",
    "phase": "loop",
    "order": 2,
    "minutes": 7,
    "difficulty": 2,
    "title": "ارَ–فكّر–تحرَّك",
    "titleEn": "See–Think–Act",
    "tagline": "الحلقة الأساسية لكل روبوت",
    "taglineEn": "The fundamental loop of every robot"
  },
  {
    "id": "rb-perception",
    "course": "robotics",
    "phase": "loop",
    "order": 3,
    "minutes": 8,
    "difficulty": 2,
    "title": "الإدراك",
    "titleEn": "Perception",
    "tagline": "كيف يرى الروبوت عالمه",
    "taglineEn": "How a robot sees its world"
  },
  {
    "id": "rb-localization",
    "course": "robotics",
    "phase": "loop",
    "order": 4,
    "minutes": 9,
    "difficulty": 3,
    "title": "تحديد الموقع",
    "titleEn": "Localization",
    "tagline": "أين أنا على الخريطة؟",
    "taglineEn": "Where am I on the map?"
  },
  {
    "id": "rb-cognition",
    "course": "robotics",
    "phase": "loop",
    "order": 5,
    "minutes": 9,
    "difficulty": 3,
    "title": "الإدراك العالي والتخطيط",
    "titleEn": "Cognition & Planning",
    "tagline": "من الإحساس إلى القرار",
    "taglineEn": "From sensing to deciding"
  },
  {
    "id": "rb-middleware",
    "course": "robotics",
    "phase": "distributed",
    "order": 1,
    "minutes": 8,
    "difficulty": 3,
    "title": "الوسيط ROS",
    "titleEn": "Middleware",
    "tagline": "الغراء الذي يوصل البرمجيات",
    "taglineEn": "The glue connecting software modules"
  },
  {
    "id": "rb-distributed",
    "course": "robotics",
    "phase": "distributed",
    "order": 2,
    "minutes": 8,
    "difficulty": 3,
    "title": "الأنظمة الموزعة",
    "titleEn": "Distributed Systems",
    "tagline": "روبوتات متعددة، هدف واحد",
    "taglineEn": "Many robots, one goal"
  },
  {
    "id": "rb-transparency",
    "course": "robotics",
    "phase": "distributed",
    "order": 3,
    "minutes": 7,
    "difficulty": 3,
    "title": "الشفافية",
    "titleEn": "Transparency",
    "tagline": "إخفاء التعقيد عن المطور",
    "taglineEn": "Hiding complexity from the developer"
  },
  {
    "id": "rb-scaling",
    "course": "robotics",
    "phase": "distributed",
    "order": 4,
    "minutes": 7,
    "difficulty": 3,
    "title": "قابلية التوسع",
    "titleEn": "Scaling",
    "tagline": "من روبوت واحد إلى أسراب",
    "taglineEn": "From one robot to swarms"
  },
  {
    "id": "rb-architectures",
    "course": "robotics",
    "phase": "distributed",
    "order": 5,
    "minutes": 8,
    "difficulty": 3,
    "title": "DOS/NOS والعميل–الخادم",
    "titleEn": "DOS/NOS & Client–Server",
    "tagline": "معماريات برمجيات الروبوتات",
    "taglineEn": "Robot software architectures"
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
    "taglineEn": "Boxes that carry names"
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
    "taglineEn": "int, str, bool — everything has a type"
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
    "taglineEn": "Plus, minus… and beyond"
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
    "taglineEn": "if, elif, else — the crossroads"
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
    "taglineEn": "for and while — repetition without fatigue"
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
    "tagline": "def — صناديق الأكواد القابلة لإعادة الاستخدام",
    "taglineEn": "def — reusable code blocks"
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
    "taglineEn": "An ordered, mutable sequence"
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
    "taglineEn": "A key that leads to a value"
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
    "taglineEn": "Unique items without order"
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
    "taglineEn": "A sequence that never changes"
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
    "taglineEn": "Classes, objects and inheritance"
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
    "taglineEn": "import — splitting programs into files"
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
    "taglineEn": "Reading and writing data"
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
    "taglineEn": "try and except — handling errors"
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
    "taglineEn": "Standing on the shoulders of others"
  },
  {
    "id": "dr-anatomy",
    "course": "drones",
    "phase": "families",
    "order": 1,
    "minutes": 6,
    "difficulty": 1,
    "title": "تشريح الطائرة المسيرة",
    "titleEn": "Anatomy of a Drone",
    "tagline": "خمسة أنظمة تصنع طائرة واحدة",
    "taglineEn": "Five systems that make one aircraft"
  },
  {
    "id": "dr-types",
    "course": "drones",
    "phase": "families",
    "order": 2,
    "minutes": 6,
    "difficulty": 1,
    "title": "عائلات الطائرات المسيرة",
    "titleEn": "Drone Families",
    "tagline": "متعددة المراوح، جناح ثابت، وإقلاع عمودي",
    "taglineEn": "Multirotor, fixed-wing, and VTOL"
  },
  {
    "id": "dr-quad-dynamics",
    "course": "drones",
    "phase": "aero",
    "order": 1,
    "minutes": 8,
    "difficulty": 2,
    "title": "ديناميكا الكوادكوبتر",
    "titleEn": "Quadcopter Dynamics",
    "tagline": "أربع مراوح وحركة واحدة دقيقة",
    "taglineEn": "Four rotors, one precise motion"
  },
  {
    "id": "dr-four-forces",
    "course": "drones",
    "phase": "aero",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "قوى الطيران الأربع",
    "titleEn": "The Four Forces of Flight",
    "tagline": "الرفع والسحب والدفع والوزن",
    "taglineEn": "Lift, drag, thrust and weight"
  },
  {
    "id": "dr-sky-conditions",
    "course": "drones",
    "phase": "aero",
    "order": 3,
    "minutes": 7,
    "difficulty": 2,
    "title": "الهواء الذي نطير فيه",
    "titleEn": "The Sky We Fly In",
    "tagline": "الكثافة والرياح والجو في حسابات التصميم",
    "taglineEn": "Density, wind and weather in the design math"
  },
  {
    "id": "dr-brushless",
    "course": "drones",
    "phase": "propulsion",
    "order": 1,
    "minutes": 7,
    "difficulty": 2,
    "title": "المحرك عديم الفرش",
    "titleEn": "The Brushless Motor",
    "tagline": "ثلاثة أطوار تدور بلا تلامس",
    "taglineEn": "Three phases spinning without contact"
  },
  {
    "id": "dr-esc-pwm",
    "course": "drones",
    "phase": "propulsion",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "متحكم السرعة ونبضة PWM",
    "titleEn": "The ESC and the PWM Pulse",
    "tagline": "كيف تتحول النبضة إلى دوران",
    "taglineEn": "How a pulse becomes rotation"
  },
  {
    "id": "dr-propulsion-choice",
    "course": "drones",
    "phase": "propulsion",
    "order": 3,
    "minutes": 9,
    "difficulty": 3,
    "title": "هندسة اختيار الدفع",
    "titleEn": "Engineering the Propulsion Choice",
    "tagline": "من الوزن إلى الرفع: KV والمراوح والهامش",
    "taglineEn": "From weight to thrust: KV, props and headroom"
  },
  {
    "id": "dr-battery",
    "course": "drones",
    "phase": "power",
    "order": 1,
    "minutes": 8,
    "difficulty": 2,
    "title": "اختيار البطارية",
    "titleEn": "Choosing the Battery",
    "tagline": "السعة ومعدل التفريغ وعدد الخلايا",
    "taglineEn": "Capacity, C-rate and cell count"
  },
  {
    "id": "dr-flight-time",
    "course": "drones",
    "phase": "power",
    "order": 2,
    "minutes": 7,
    "difficulty": 2,
    "title": "حساب زمن الطيران",
    "titleEn": "Computing Flight Time",
    "tagline": "قانون واحد يكشف دقائقك في الجو",
    "taglineEn": "One law reveals your minutes aloft"
  },
  {
    "id": "dr-power-grid",
    "course": "drones",
    "phase": "power",
    "order": 3,
    "minutes": 7,
    "difficulty": 2,
    "title": "شبكة الطاقة والعناية",
    "titleEn": "The Power Grid and Its Care",
    "tagline": "من البطارية إلى كل نظام، بأمان",
    "taglineEn": "From battery to every system, safely"
  },
  {
    "id": "dr-flight-controller",
    "course": "drones",
    "phase": "control",
    "order": 1,
    "minutes": 8,
    "difficulty": 2,
    "title": "عقل الطائرة",
    "titleEn": "The Drone's Brain",
    "tagline": "حساسات وبرمجيات تحفظ التوازن",
    "taglineEn": "Sensors and firmware that keep the balance"
  },
  {
    "id": "dr-rc-chain",
    "course": "drones",
    "phase": "control",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "سلسلة الأوامر",
    "titleEn": "The Command Chain",
    "tagline": "من قبضة الطيّار إلى دوران المحرك",
    "taglineEn": "From the pilot's sticks to motor spin"
  },
  {
    "id": "dr-control-modes",
    "course": "drones",
    "phase": "control",
    "order": 3,
    "minutes": 7,
    "difficulty": 2,
    "title": "يدوي، ذاتي، مبرمج",
    "titleEn": "Manual, Autonomous, Programmed",
    "tagline": "ثلاث طرق لقيادة الطائرة نفسها",
    "taglineEn": "Three ways to fly the same aircraft"
  },
  {
    "id": "dr-radio-link",
    "course": "drones",
    "phase": "comms",
    "order": 1,
    "minutes": 8,
    "difficulty": 2,
    "title": "رابط الراديو",
    "titleEn": "The Radio Link",
    "tagline": "موجات 2.4 و5.8 غيغاهرتز تحمل الأوامر",
    "taglineEn": "2.4 and 5.8 GHz waves carrying commands"
  },
  {
    "id": "dr-gcs",
    "course": "drones",
    "phase": "comms",
    "order": 2,
    "minutes": 8,
    "difficulty": 2,
    "title": "محطة التحكم الأرضية",
    "titleEn": "The Ground Control Station",
    "tagline": "خريطة ومسار ومكتب تلمترية",
    "taglineEn": "A map, a plan and a telemetry desk"
  },
  {
    "id": "dr-build-to-fly",
    "course": "drones",
    "phase": "comms",
    "order": 3,
    "minutes": 10,
    "difficulty": 3,
    "title": "من الهيكل إلى الإقلاع",
    "titleEn": "From Frame to First Flight",
    "tagline": "طرق التصنيع والمعمارية الكاملة",
    "taglineEn": "Build methods and the full architecture"
  }
];

export const GENERATED_CONCEPT_IDS: readonly string[] = GENERATED_CONCEPTS.map((c) => c.id);

export const GENERATED_BESPOKE_GUIDED_IDS: readonly string[] = ["ip-address","dns","ports","mac-address","packets","nat","dhcp","osi","subnetting","router-switch","tcp-udp","http-https","tls","firewall","vpn","rb-origins","rb-laws","rb-industrial","rb-timeline","rb-service","rb-questions","rb-see-think-act","rb-perception","rb-localization","rb-cognition","rb-middleware","rb-distributed","rb-transparency","rb-scaling","rb-architectures","py-variables","py-types","py-operators","py-conditions","py-loops","py-functions","py-lists","py-dicts","py-sets","py-tuples","py-oop","py-modules","py-files","py-exceptions","dr-anatomy","dr-types","dr-quad-dynamics","dr-four-forces","dr-sky-conditions","dr-brushless","dr-esc-pwm","dr-propulsion-choice","dr-battery","dr-flight-time","dr-power-grid","dr-flight-controller","dr-rc-chain","dr-control-modes","dr-radio-link","dr-gcs","dr-build-to-fly"];

/** concept id → owning course id (pure data lookup). */
export function generatedCourseOfConcept(id: string): string | undefined {
  return GENERATED_CONCEPTS.find((c) => c.id === id)?.course;
}
