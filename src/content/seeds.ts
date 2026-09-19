/* ============================================================
   Concept seeds — all 45 IDs with Arabic titles & taglines
   (Appendix A registry). Content records hang off these seeds.
   ============================================================ */

import type { ModuleId, Difficulty } from "./types";

type Seed = {
  id: string;
  module: ModuleId;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  minutes: number;
  difficulty: Difficulty;
};

const SEED_LIST: Seed[] = [
  /* ---------- Networking ---------- */
  {
    id: "ip-address", module: "networking", title: "عنوان IP", titleEn: "IP Address",
    tagline: "هوية جهازك على الشبكة", taglineEn: "Your device's identity on the network",
    minutes: 6, difficulty: 1,
  },
  {
    id: "dns", module: "networking", title: "نظام أسماء النطاقات DNS", titleEn: "Domain Name System",
    tagline: "دفتر عناوين الإنترنت", taglineEn: "The internet's address book",
    minutes: 7, difficulty: 1,
  },
  {
    id: "ports", module: "networking", title: "المنافذ", titleEn: "Ports",
    tagline: "أبواب الخدمات في جهازك", taglineEn: "The doors to your device's services",
    minutes: 6, difficulty: 1,
  },
  {
    id: "mac-address", module: "networking", title: "عنوان MAC", titleEn: "MAC Address",
    tagline: "البصمة الفيزيائية لبطاقة الشبكة", taglineEn: "The physical fingerprint of your NIC",
    minutes: 5, difficulty: 1,
  },
  {
    id: "packets", module: "networking", title: "الحزم", titleEn: "Packets",
    tagline: "كيف تسافر البيانات فعليًا", taglineEn: "How data actually travels",
    minutes: 7, difficulty: 1,
  },
  {
    id: "nat", module: "networking", title: "ترجمة عناوين الشبكة NAT", titleEn: "Network Address Translation",
    tagline: "عنوان واحد لآلاف الأجهزة", taglineEn: "One address for thousands of devices",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dhcp", module: "networking", title: "التهيئة الآلية للعناوين DHCP", titleEn: "Dynamic Host Configuration Protocol",
    tagline: "من يمنح جهازك عنوانه عند الاتصال؟", taglineEn: "Who hands your device its address?",
    minutes: 8, difficulty: 2,
  },
  {
    id: "osi", module: "networking", title: "نموذج OSI", titleEn: "The OSI Model",
    tagline: "طبقات الشبكة السبع", taglineEn: "The seven layers of networking",
    minutes: 9, difficulty: 2,
  },
  {
    id: "subnetting", module: "networking", title: "تقسيم الشبكات", titleEn: "Subnetting",
    tagline: "فن تجزئة الفضاء العنواني", taglineEn: "The art of splitting address space",
    minutes: 10, difficulty: 3,
  },
  {
    id: "router-switch", module: "networking", title: "الموجِّه مقابل المبدِّل", titleEn: "Router vs Switch",
    tagline: "مَن يوجَّه ومَن يُبلِّغ؟", taglineEn: "Who routes and who forwards?",
    minutes: 7, difficulty: 2,
  },
  {
    id: "tcp-udp", module: "networking", title: "TCP مقابل UDP", titleEn: "TCP vs UDP",
    tagline: "موثوقية مقابل سرعة", taglineEn: "Reliability versus speed",
    minutes: 9, difficulty: 2,
  },
  {
    id: "http-https", module: "networking", title: "HTTP/HTTPS", titleEn: "HTTP/HTTPS",
    tagline: "لغة الويب بين المتصفح والخادم", taglineEn: "The web's browser–server language",
    minutes: 8, difficulty: 2,
  },
  {
    id: "tls", module: "networking", title: "أمان طبقة النقل TLS", titleEn: "Transport Layer Security",
    tagline: "القفل الأخضر في متصفحك", taglineEn: "The padlock in your browser",
    minutes: 9, difficulty: 3,
  },
  {
    id: "firewall", module: "networking", title: "جدار الحماية", titleEn: "Firewall",
    tagline: "حارس نقاط العبور", taglineEn: "Guardian of the crossing points",
    minutes: 7, difficulty: 2,
  },
  {
    id: "vpn", module: "networking", title: "الشبكة الافتراضية الخاصة VPN", titleEn: "Virtual Private Network",
    tagline: "نفق خاص عبر شبكة عامة", taglineEn: "A private tunnel over a public network",
    minutes: 8, difficulty: 2,
  },

  /* ---------- Robotics ---------- */
  {
    id: "rb-origins", module: "robotics", title: "ما هو الروبوت؟", titleEn: "What is a Robot?",
    tagline: "من الخيال إلى المصنع", taglineEn: "From imagination to the factory floor",
    minutes: 6, difficulty: 1,
  },
  {
    id: "rb-laws", module: "robotics", title: "القوانين الثلاثة", titleEn: "The Three Laws",
    tagline: "أخلاقيات الآلات عند أسيموف", taglineEn: "Asimov's machine ethics",
    minutes: 6, difficulty: 1,
  },
  {
    id: "rb-industrial", module: "robotics", title: "الروبوت الصناعي (Unimate)", titleEn: "The Industrial Robot",
    tagline: "ذراع غيّرت خطوط الإنتاج عام 1961", taglineEn: "The arm that changed production lines in 1961",
    minutes: 8, difficulty: 2,
  },
  {
    id: "rb-timeline", module: "robotics", title: "ستة عقود", titleEn: "Six Decades",
    tagline: "خط زمني من المصنع إلى البيت", taglineEn: "A timeline from factory to home",
    minutes: 7, difficulty: 1,
  },
  {
    id: "rb-service", module: "robotics", title: "روبوتات الخدمة", titleEn: "Service Robots",
    tagline: "روبوتات تعيش بيننا", taglineEn: "Robots that live among us",
    minutes: 7, difficulty: 1,
  },
  {
    id: "rb-questions", module: "robotics", title: "الأسئلة الثلاثة", titleEn: "The Three Questions",
    tagline: "أين أنا؟ ماذا حولي؟ ماذا أفعل؟", taglineEn: "Where am I? What surrounds me? What should I do?",
    minutes: 6, difficulty: 2,
  },
  {
    id: "rb-see-think-act", module: "robotics", title: "ارَ–فكّر–تحرَّك", titleEn: "See–Think–Act",
    tagline: "الحلقة الأساسية لكل روبوت", taglineEn: "The fundamental loop of every robot",
    minutes: 7, difficulty: 2,
  },
  {
    id: "rb-perception", module: "robotics", title: "الإدراك", titleEn: "Perception",
    tagline: "كيف يرى الروبوت عالمه", taglineEn: "How a robot sees its world",
    minutes: 8, difficulty: 2,
  },
  {
    id: "rb-localization", module: "robotics", title: "تحديد الموقع", titleEn: "Localization",
    tagline: "أين أنا على الخريطة؟", taglineEn: "Where am I on the map?",
    minutes: 9, difficulty: 3,
  },
  {
    id: "rb-cognition", module: "robotics", title: "الإدراك العالي والتخطيط", titleEn: "Cognition & Planning",
    tagline: "من الإحساس إلى القرار", taglineEn: "From sensing to deciding",
    minutes: 9, difficulty: 3,
  },
  {
    id: "rb-middleware", module: "robotics", title: "الوسيط ROS", titleEn: "Middleware",
    tagline: "الغراء الذي يوصل البرمجيات", taglineEn: "The glue connecting software modules",
    minutes: 8, difficulty: 3,
  },
  {
    id: "rb-distributed", module: "robotics", title: "الأنظمة الموزعة", titleEn: "Distributed Systems",
    tagline: "روبوتات متعددة، هدف واحد", taglineEn: "Many robots, one goal",
    minutes: 8, difficulty: 3,
  },
  {
    id: "rb-transparency", module: "robotics", title: "الشفافية", titleEn: "Transparency",
    tagline: "إخفاء التعقيد عن المطور", taglineEn: "Hiding complexity from the developer",
    minutes: 7, difficulty: 3,
  },
  {
    id: "rb-scaling", module: "robotics", title: "قابلية التوسع", titleEn: "Scaling",
    tagline: "من روبوت واحد إلى أسراب", taglineEn: "From one robot to swarms",
    minutes: 7, difficulty: 3,
  },
  {
    id: "rb-architectures", module: "robotics", title: "DOS/NOS والعميل–الخادم", titleEn: "DOS/NOS & Client–Server",
    tagline: "معماريات برمجيات الروبوتات", taglineEn: "Robot software architectures",
    minutes: 8, difficulty: 3,
  },

  /* ---------- Python ---------- */
  {
    id: "py-variables", module: "python", title: "المتغيرات", titleEn: "Variables",
    tagline: "صناديق تحمل أسماء", taglineEn: "Boxes that carry names",
    minutes: 5, difficulty: 1,
  },
  {
    id: "py-types", module: "python", title: "الأنواع", titleEn: "Types",
    tagline: "int و str و bool — لكل شيء نوع", taglineEn: "int, str, bool — everything has a type",
    minutes: 6, difficulty: 1,
  },
  {
    id: "py-operators", module: "python", title: "العمليات", titleEn: "Operators",
    tagline: "الجمع والطرح... وما وراءهما", taglineEn: "Plus, minus… and beyond",
    minutes: 6, difficulty: 1,
  },
  {
    id: "py-conditions", module: "python", title: "الشروط", titleEn: "Conditions",
    tagline: "if و elif و else — مفترق الطرق", taglineEn: "if, elif, else — the crossroads",
    minutes: 7, difficulty: 1,
  },
  {
    id: "py-loops", module: "python", title: "الحلقات", titleEn: "Loops",
    tagline: "for و while — التكرار بلا تعب", taglineEn: "for and while — repetition without fatigue",
    minutes: 7, difficulty: 1,
  },
  {
    id: "py-functions", module: "python", title: "الدوال", titleEn: "Functions",
    tagline: "def — صناديق الأكواد القابلة لإعادة الاستخدام", taglineEn: "def — reusable code blocks",
    minutes: 8, difficulty: 2,
  },
  {
    id: "py-lists", module: "python", title: "القوائم", titleEn: "Lists",
    tagline: "تسلسل مرتب قابل للتغيير", taglineEn: "An ordered, mutable sequence",
    minutes: 7, difficulty: 2,
  },
  {
    id: "py-dicts", module: "python", title: "القواميس", titleEn: "Dictionaries",
    tagline: "مفتاح يقود إلى قيمة", taglineEn: "A key that leads to a value",
    minutes: 8, difficulty: 2,
  },
  {
    id: "py-sets", module: "python", title: "المجموعات", titleEn: "Sets",
    tagline: "عناصر فريدة بلا ترتيب", taglineEn: "Unique items without order",
    minutes: 6, difficulty: 2,
  },
  {
    id: "py-tuples", module: "python", title: "الصفوف", titleEn: "Tuples",
    tagline: "تسلسل ثابت لا يتغير", taglineEn: "A sequence that never changes",
    minutes: 6, difficulty: 2,
  },
  {
    id: "py-oop", module: "python", title: "الكائنات OOP", titleEn: "Objects & Classes",
    tagline: "الأصناف والكائنات والوراثة", taglineEn: "Classes, objects and inheritance",
    minutes: 10, difficulty: 3,
  },
  {
    id: "py-modules", module: "python", title: "الوحدات", titleEn: "Modules",
    tagline: "import — تقسيم البرنامج إلى ملفات", taglineEn: "import — splitting programs into files",
    minutes: 7, difficulty: 2,
  },
  {
    id: "py-files", module: "python", title: "الملفات", titleEn: "Files",
    tagline: "قراءة البيانات وكتابتها", taglineEn: "Reading and writing data",
    minutes: 8, difficulty: 2,
  },
  {
    id: "py-exceptions", module: "python", title: "الاستثناءات", titleEn: "Exceptions",
    tagline: "try و except — التعامل مع الأخطاء", taglineEn: "try and except — handling errors",
    minutes: 8, difficulty: 3,
  },
  {
    id: "py-libraries", module: "python", title: "المكتبات", titleEn: "Libraries",
    tagline: "الوقوف على أكتاف الآخرين", taglineEn: "Standing on the shoulders of others",
    minutes: 7, difficulty: 2,
  },

  /* ---------- Drones (كورس الطائرات المسيرة) ---------- */
  {
    id: "dr-anatomy", module: "drones", title: "تشريح الطائرة المسيرة", titleEn: "Anatomy of a Drone",
    tagline: "خمسة أنظمة تصنع طائرة واحدة", taglineEn: "Five systems that make one aircraft",
    minutes: 6, difficulty: 1,
  },
  {
    id: "dr-types", module: "drones", title: "عائلات الطائرات المسيرة", titleEn: "Drone Families",
    tagline: "متعددة المراوح، جناح ثابت، وإقلاع عمودي", taglineEn: "Multirotor, fixed-wing, and VTOL",
    minutes: 6, difficulty: 1,
  },
  {
    id: "dr-quad-dynamics", module: "drones", title: "ديناميكا الكوادكوبتر", titleEn: "Quadcopter Dynamics",
    tagline: "أربع مراوح وحركة واحدة دقيقة", taglineEn: "Four rotors, one precise motion",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-four-forces", module: "drones", title: "قوى الطيران الأربع", titleEn: "The Four Forces of Flight",
    tagline: "الرفع والسحب والدفع والوزن", taglineEn: "Lift, drag, thrust and weight",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-sky-conditions", module: "drones", title: "الهواء الذي نطير فيه", titleEn: "The Sky We Fly In",
    tagline: "الكثافة والرياح والجو في حسابات التصميم", taglineEn: "Density, wind and weather in the design math",
    minutes: 7, difficulty: 2,
  },
  {
    id: "dr-brushless", module: "drones", title: "المحرك عديم الفرش", titleEn: "The Brushless Motor",
    tagline: "ثلاثة أطوار تدور بلا تلامس", taglineEn: "Three phases spinning without contact",
    minutes: 7, difficulty: 2,
  },
  {
    id: "dr-esc-pwm", module: "drones", title: "متحكم السرعة ونبضة PWM", titleEn: "The ESC and the PWM Pulse",
    tagline: "كيف تتحول النبضة إلى دوران", taglineEn: "How a pulse becomes rotation",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-propulsion-choice", module: "drones", title: "هندسة اختيار الدفع", titleEn: "Engineering the Propulsion Choice",
    tagline: "من الوزن إلى الرفع: KV والمراوح والهامش", taglineEn: "From weight to thrust: KV, props and headroom",
    minutes: 9, difficulty: 3,
  },
  {
    id: "dr-battery", module: "drones", title: "اختيار البطارية", titleEn: "Choosing the Battery",
    tagline: "السعة ومعدل التفريغ وعدد الخلايا", taglineEn: "Capacity, C-rate and cell count",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-flight-time", module: "drones", title: "حساب زمن الطيران", titleEn: "Computing Flight Time",
    tagline: "قانون واحد يكشف دقائقك في الجو", taglineEn: "One law reveals your minutes aloft",
    minutes: 7, difficulty: 2,
  },
  {
    id: "dr-power-grid", module: "drones", title: "شبكة الطاقة والعناية", titleEn: "The Power Grid and Its Care",
    tagline: "من البطارية إلى كل نظام، بأمان", taglineEn: "From battery to every system, safely",
    minutes: 7, difficulty: 2,
  },
  {
    id: "dr-flight-controller", module: "drones", title: "عقل الطائرة", titleEn: "The Drone's Brain",
    tagline: "حساسات وبرمجيات تحفظ التوازن", taglineEn: "Sensors and firmware that keep the balance",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-rc-chain", module: "drones", title: "سلسلة الأوامر", titleEn: "The Command Chain",
    tagline: "من قبضة الطيّار إلى دوران المحرك", taglineEn: "From the pilot's sticks to motor spin",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-control-modes", module: "drones", title: "يدوي، ذاتي، مبرمج", titleEn: "Manual, Autonomous, Programmed",
    tagline: "ثلاث طرق لقيادة الطائرة نفسها", taglineEn: "Three ways to fly the same aircraft",
    minutes: 7, difficulty: 2,
  },
  {
    id: "dr-radio-link", module: "drones", title: "رابط الراديو", titleEn: "The Radio Link",
    tagline: "موجات 2.4 و5.8 غيغاهرتز تحمل الأوامر", taglineEn: "2.4 and 5.8 GHz waves carrying commands",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-gcs", module: "drones", title: "محطة التحكم الأرضية", titleEn: "The Ground Control Station",
    tagline: "خريطة ومسار ومكتب تلمترية", taglineEn: "A map, a plan and a telemetry desk",
    minutes: 8, difficulty: 2,
  },
  {
    id: "dr-build-to-fly", module: "drones", title: "من الهيكل إلى الإقلاع", titleEn: "From Frame to First Flight",
    tagline: "طرق التصنيع والمعمارية الكاملة", taglineEn: "Build methods and the full architecture",
    minutes: 10, difficulty: 3,
  },
];

export const CONCEPT_SEEDS: Record<string, Seed> = Object.fromEntries(
  SEED_LIST.map((s) => [s.id, s])
);

export const ALL_CONCEPT_IDS = SEED_LIST.map((s) => s.id);
