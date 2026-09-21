/* ============================================================
   Quiz banks — flagship concepts (M31.5, M32.5, M41.5, M46.5,
   M48.5, M61.5). 5 questions each, bilingual, teaching
   explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ipAddressQuiz: QuizQuestion[] = [
  {
    id: "ip-address-q1",
    conceptId: "ip-address",
    type: "mcq",
    prompt: {
      ar: "ما القيمة القصوى الممكنة لثُمانية (Octet) واحدة في عنوان IPv4؟",
      en: "What is the maximum possible value of one octet in an IPv4 address?",
    },
    options: {
      ar: ["255", "256", "128", "999"],
      en: ["255", "256", "128", "999"],
    },
    correctIndex: 0,
    explanation: {
      ar: "الثُمانية تُخزَّن في 8 بتات، وأكبر رقم يمثله 8 بتات هو 11111111 أي 255. القيمة 256 تحتاج 9 بتات.",
      en: "An octet is stored in 8 bits, and the largest 8-bit number is 11111111 = 255. The value 256 would need 9 bits.",
    },
  },
  {
    id: "ip-address-q2",
    conceptId: "ip-address",
    type: "mcq",
    prompt: {
      ar: "العنوان 192.168.1.10 مع القناع 255.255.255.0 — ما عنوان الشبكة؟",
      en: "Given 192.168.1.10 with mask 255.255.255.0 — what is the network address?",
    },
    options: {
      ar: ["192.168.1.0", "192.168.0.0", "192.168.1.10", "192.168.1.255"],
      en: ["192.168.1.0", "192.168.0.0", "192.168.1.10", "192.168.1.255"],
    },
    correctIndex: 0,
    explanation: {
      ar: "القناع 255.255.255.0 يعني أن أول 24 بتًا جزء الشبكة وآخر 8 بتات جزء المضيف؛ بتصفير جزء المضيف يصبح العنوان 192.168.1.0.",
      en: "The mask 255.255.255.0 makes the first 24 bits the network portion; zeroing the host portion yields 192.168.1.0.",
    },
  },
  {
    id: "ip-address-q3",
    conceptId: "ip-address",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا خطوات تحليل العنوان 192.168.1.10 من البداية:",
      en: "Order the steps of analyzing 192.168.1.10:",
    },
    items: {
      ar: ["قراءة العنوان كأربع ثُمانيات", "تحويل الثُمانية الأخيرة إلى بتات", "تطبيق قناع الشبكة 255.255.255.0", "فصل جزء الشبكة عن جزء المضيف", "استنتاج عنوان الشبكة 192.168.1.0"],
      en: ["Read the address as four octets", "Convert the last octet to bits", "Apply the mask 255.255.255.0", "Separate network portion from host portion", "Derive the network address 192.168.1.0"],
    },
    explanation: {
      ar: "التحليل يبدأ بالقراءة العشرية، ثم النظر إلى البتات، ثم تطبيق القناع ليظهر الفصل بين الشبكة والمضيف، وأخيرًا استنتاج عنوان الشبكة.",
      en: "Analysis starts with decimal reading, then the bit view, then applying the mask to reveal the split, and finally deriving the network address.",
    },
  },
  {
    id: "ip-address-q4",
    conceptId: "ip-address",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مصطلح بتعريفه:",
      en: "Match each term to its definition:",
    },
    pairs: {
      ar: [
        { term: "الثُمانية", def: "جزء من العنوان يُخزَّن في 8 بتات (0–255)" },
        { term: "قناع الشبكة", def: "القيمة التي تحدد حدود جزء الشبكة" },
        { term: "جزء المضيف", def: "البتات التي تميز الجهاز داخل شبكته" },
        { term: "IPv6", def: "عناوين من 128 بتًا لعلاج نفاد IPv4" },
      ],
      en: [
        { term: "Octet", def: "An address part stored in 8 bits (0–255)" },
        { term: "Subnet mask", def: "The value defining the network portion's boundary" },
        { term: "Host portion", def: "The bits distinguishing a device within its network" },
        { term: "IPv6", def: "128-bit addresses solving IPv4 exhaustion" },
      ],
    },
    explanation: {
      ar: "كل مصطلح يشير إلى طبقة مختلفة من بنية العنوان: البنية (ثُمانية)، الفاصل (قناع)، الهوية داخل الشبكة (جزء المضيف)، والحل المستقبلي (IPv6).",
      en: "Each term names a different layer of the address structure: anatomy (octet), the boundary (mask), identity within the network (host portion), and the future fix (IPv6).",
    },
  },
  {
    id: "ip-address-q5",
    conceptId: "ip-address",
    type: "mcq",
    prompt: {
      ar: "أي مما يلي عنوان خاص (Private) لا يُوجَّه عبر الإنترنت العام؟",
      en: "Which of these is a private address never routed across the public internet?",
    },
    options: {
      ar: ["192.168.1.10", "8.8.8.8", "93.184.216.34", "1.1.1.1"],
      en: ["192.168.1.10", "8.8.8.8", "93.184.216.34", "1.1.1.1"],
    },
    correctIndex: 0,
    explanation: {
      ar: "المدى 192.168.x.x من العناوين الخاصة المحجوزة للشبكات المنزلية والمكتبية؛ البقية عناوين عامة معروفة لخوادم DNS.",
      en: "The 192.168.x.x range is reserved for private home and office networks; the rest are well-known public DNS server addresses.",
    },
  },
];

export const dnsQuiz: QuizQuestion[] = [
  {
    id: "dns-q1",
    conceptId: "dns",
    type: "mcq",
    prompt: {
      ar: "ماذا يفعل الخادم الجذري (Root Server) حين يصله استعلام عن example.com؟",
      en: "What does the Root Server do when queried about example.com?",
    },
    options: {
      ar: ["يُحيل إلى خادم .com", "يجيب بالعنوان مباشرة", "يحفظ الاستعلام للتحقق", "يرفض الاستعلام"],
      en: ["Refers to the .com server", "Answers with the address directly", "Stores the query for verification", "Rejects the query"],
    },
    correctIndex: 0,
    explanation: {
      ar: "الجذر لا يعرف العناوين النهائية — دوره أن يحيل السائل إلى خادم النطاق الأعلى المسؤول عن الامتداد (.com هنا).",
      en: "The root never knows final addresses — its role is referring the asker to the TLD server responsible for the extension (.com here).",
    },
  },
  {
    id: "dns-q2",
    conceptId: "dns",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا محطات الاستعلام العودي بالترتيب الصحيح:",
      en: "Order the recursive resolution hops correctly:",
    },
    items: {
      ar: ["المتصفح يسأل المحلِّل", "المحلِّل يسأل الخادم الجذري", "الجذر يحيل إلى خادم .com", "خادم .com يحيل إلى الخادم المرجعي", "المرجعي يجيب بالسجل A"],
      en: ["Browser asks the resolver", "Resolver asks the root server", "Root refers to the .com server", ".com server refers to the authoritative server", "Authoritative answers with the A record"],
    },
    explanation: {
      ar: "السلسلة تصعد: متصفح ← محلِّل ← جذر ← نطاق أعلى ← خادم مرجعي؛ والإجابة تتراجع على المسار نفسه.",
      en: "The chain climbs: browser → resolver → root → TLD → authoritative; the answer then descends the same path.",
    },
  },
  {
    id: "dns-q3",
    conceptId: "dns",
    type: "mcq",
    prompt: {
      ar: "ما وظيفة سجل TTL في الذاكرة المؤقتة؟",
      en: "What does the TTL record do in the cache?",
    },
    options: {
      ar: ["يحدد مدة صلاحية الإجابة المخزنة", "يشفّر الاستعلام", "يضاعف سرعة الشبكة", "يحوِّل الاسم إلى عنوان"],
      en: ["Sets how long the cached answer stays valid", "Encrypts the query", "Doubles network speed", "Converts names to addresses"],
    },
    correctIndex: 0,
    explanation: {
      ar: "TTL (مدة البقاء) يمنح كل إجابة صلاحية مؤقتة؛ بعد انتهائها يجب إعادة الاستعلام حتى لو كانت النسخة لا تزال في الذاكرة.",
      en: "TTL (time to live) grants each answer temporary validity; once it expires the query must be repeated even if a copy sits in cache.",
    },
  },
  {
    id: "dns-q4",
    conceptId: "dns",
    type: "matching",
    prompt: {
      ar: "طابقوا كل خادم بدوره:",
      en: "Match each server to its role:",
    },
    pairs: {
      ar: [
        { term: "الخادم الجذري", def: "يعرف خوادم كل النطاقات العليا" },
        { term: "خادم النطاق الأعلى", def: "يدير امتدادًا كاملًا مثل .com" },
        { term: "الخادم المرجعي", def: "المالك الرسمي لسجلات النطاق" },
        { term: "المحلِّل", def: "يتولى السلسلة كاملة عن المتصفح" },
      ],
      en: [
        { term: "Root server", def: "Knows every top-level domain's servers" },
        { term: "TLD server", def: "Manages an entire extension like .com" },
        { term: "Authoritative server", def: "Official owner of the domain's records" },
        { term: "Resolver", def: "Owns the whole chain on the browser's behalf" },
      ],
    },
    explanation: {
      ar: "التخصص هو سر مرونة DNS: كل طبقة تعرف جزءها فقط، والإحالات تُكمل الصورة.",
      en: "Specialization is DNS's secret: each layer knows only its slice, and referrals complete the picture.",
    },
  },
];

export const tcpUdpQuiz: QuizQuestion[] = [
  {
    id: "tcp-udp-q1",
    conceptId: "tcp-udp",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا رسائل المصافحة الثلاثية بالترتيب:",
      en: "Order the three-way handshake messages:",
    },
    items: {
      ar: ["SYN", "SYN-ACK", "ACK"],
      en: ["SYN", "SYN-ACK", "ACK"],
    },
    explanation: {
      ar: "العميل يبدأ بـ SYN، والخادم يجمع الرد والطلب في SYN-ACK، ثم يختم العميل بـ ACK — وبعدها يصبح الاتصال ESTABLISHED.",
      en: "The client opens with SYN, the server combines reply and request in SYN-ACK, and the client seals with ACK — after which the connection is ESTABLISHED.",
    },
  },
  {
    id: "tcp-udp-q2",
    conceptId: "tcp-udp",
    type: "mcq",
    prompt: {
      ar: "لماذا لا يعيد UDP إرسال الحزم الضائعة؟",
      en: "Why doesn't UDP retransmit lost packets?",
    },
    options: {
      ar: ["لأن الحزمة المتأخرة لا قيمة لها في البث المباشر", "لأنه لا يعرف العنوان", "لأن الشبكة تمنعه", "لأنها تُعاد تلقائيًا بالبروتوكولات الأخرى"],
      en: ["Because a late packet has no value in live streaming", "Because it doesn't know the address", "Because the network forbids it", "Because other protocols retransmit automatically"],
    },
    correctIndex: 0,
    explanation: {
      ar: "فلسفة UDP أن الآنية أهم من الكمال: إعادة إرسال حزمة صوت قديمة سيجعلها تصل بعد فوات أوان سماعها، فلا فائدة منها.",
      en: "UDP's philosophy is liveness over completeness: retransmitting a stale voice packet would deliver it after its listening moment, making it worthless.",
    },
  },
  {
    id: "tcp-udp-q3",
    conceptId: "tcp-udp",
    type: "matching",
    prompt: {
      ar: "طابقوا كل تطبيق مع البروتوكول الأنسب له:",
      en: "Match each application with its best-fit protocol:",
    },
    pairs: {
      ar: [
        { term: "تنزيل ملف", def: "TCP" },
        { term: "مكالمة صوتية", def: "UDP" },
        { term: "البريد الإلكتروني", def: "TCP" },
        { term: "بث مباراة مباشر", def: "UDP" },
      ],
      en: [
        { term: "File download", def: "TCP" },
        { term: "Voice call", def: "UDP" },
        { term: "Email", def: "TCP" },
        { term: "Live match stream", def: "UDP" },
      ],
    },
    explanation: {
      ar: "القاعدة: الكمال يختار TCP والآنية تختار UDP — كل تطبيق هنا يقع بوضوح على أحد الجانبين.",
      en: "The rule: completeness chooses TCP, liveness chooses UDP — each application here falls clearly on one side.",
    },
  },
  {
    id: "tcp-udp-q4",
    conceptId: "tcp-udp",
    type: "mcq",
    prompt: {
      ar: "ماذا يفعل TCP بعد انتهاء مهلة الانتظار (Timeout) دون إشعار استلام؟",
      en: "What does TCP do after the timeout expires without an ACK?",
    },
    options: {
      ar: ["يعيد إرسال الحزمة غير المُؤكَّدة", "يغلق الاتصال فورًا", "يرسل حزمًا جديدة بدلها", "يحوِّل الاتصال إلى UDP"],
      en: ["Retransmits the unacknowledged packet", "Closes the connection immediately", "Sends new packets instead", "Switches the connection to UDP"],
    },
    correctIndex: 0,
    explanation: {
      ar: "المهلة صمت مقصود يسبق إعادة الإرسال — انتظار محسوب حتى لا تُغرق الشبكة بالتكرار قبل التأكد من الضياع.",
      en: "The timeout is deliberate silence before retransmission — calculated waiting so the network isn't flooded before loss is confirmed.",
    },
  },
];

export const rbOriginsQuiz: QuizQuestion[] = [
  {
    id: "rb-origins-q1",
    conceptId: "rb-origins",
    type: "mcq",
    prompt: {
      ar: "ما معنى الكلمة التشيكية «روبوتا» التي اشتُقت منها كلمة روبوت؟",
      en: "What does the Czech word \"robota\" — the root of \"robot\" — mean?",
    },
    options: {
      ar: ["العمل القسري", "الآلة الذكية", "الصديق الآلي", "العقل الصناعي"],
      en: ["Forced labor", "Intelligent machine", "Mechanical friend", "Artificial mind"],
    },
    correctIndex: 0,
    explanation: {
      ar: "اقتبس يوزف تشابيك اللفظة القديمة «روبوتا» أي السخرة، لتسمية الكائنات المصنوعة في مسرحية أخيه كارل عام 1920.",
      en: "Josef Čapek borrowed the old word \"robota\" — corvée labor — to name the manufactured beings in his brother Karel's 1920 play.",
    },
  },
  {
    id: "rb-origins-q2",
    conceptId: "rb-origins",
    type: "matching",
    prompt: {
      ar: "طابقوا كل عنصر بالركيزة التي يجسدها:",
      en: "Match each element to the pillar it embodies:",
    },
    pairs: {
      ar: [
        { term: "الكاميرا", def: "يُحِسّ" },
        { term: "خوارزمية المسار", def: "يُفكِّر" },
        { term: "المحرك", def: "يتحرَّك" },
      ],
      en: [
        { term: "Camera", def: "Sense" },
        { term: "Path algorithm", def: "Think" },
        { term: "Motor", def: "Act" },
      ],
    },
    explanation: {
      ar: "الروبوت يجمع الركائز الثلاث: المستشعرات تحسّ، والحساب يفكر، والمشغِّلات تتحرك — لا تكفي واحدة منها وحدها.",
      en: "A robot fuses all three pillars: sensors sense, computation thinks, actuators act — no single one suffices alone.",
    },
  },
  {
    id: "rb-origins-q3",
    conceptId: "rb-origins",
    type: "mcq",
    prompt: {
      ar: "لماذا لا تُعدّ الغسالة روبوتًا وفق التعريف الثلاثي؟",
      en: "Why is a washing machine not a robot under the three-part test?",
    },
    options: {
      ar: ["لأنها تتحرك دون أن تحسّ بمحيطها أو تقرر", "لأنها صغيرة الحجم", "لأنها لا تستخدم الكهرباء", "لأنها تعمل بالماء"],
      en: ["It moves without sensing its environment or deciding", "It's too small", "It doesn't use electricity", "It works with water"],
    },
    correctIndex: 0,
    explanation: {
      ar: "الغسالة تنفذ برنامجًا ثابتًا: لا مستشعرات للمحيط ولا قرارات متغيرة — تفتقد ركيزتي الإحساس والتفكير.",
      en: "The washer runs a fixed program: no environmental sensing and no changing decisions — it lacks the sense and think pillars.",
    },
  },
  {
    id: "rb-origins-q4",
    conceptId: "rb-origins",
    type: "ordering",
    prompt: {
      ar: "رتّبوا محطات التاريخ من الأقدم إلى الأحدث:",
      en: "Order these milestones from earliest to latest:",
    },
    items: {
      ar: ["Unimate يدخل مصنع جنرال موتورز (1961)", "ذراع ستانفورد الكهربائي (1969)", "ذراع SCARA للتجميع (1978)", "مكنسة Roomba المنزلية (2002)"],
      en: ["Unimate enters a GM plant (1961)", "The all-electric Stanford Arm (1969)", "The SCARA assembly arm (1978)", "The home Roomba vacuum (2002)"],
    },
    explanation: {
      ar: "من ذراع المصنع المقيّد (1961) إلى الذراع الكهربائية للبحث (1969) فذراع التجميع (1978) حتى أنجح روبوت منزلي (2002) — القصة من الصناعة إلى البيت.",
      en: "From the caged factory arm (1961) to the research arm (1969), the assembly arm (1978), then the most successful home robot (2002) — the story runs industry to home.",
    },
  },
];

export const rbIndustrialQuiz: QuizQuestion[] = [
  {
    id: "rb-industrial-q1",
    conceptId: "rb-industrial",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا دورة الالتقاط والوضع الكاملة:",
      en: "Order the full pick-and-place cycle:",
    },
    items: {
      ar: ["وضع الاستعداد", "الوصول إلى القطعة", "إغلاق القابض", "النقل عبر القوس", "الفتح والإفلات"],
      en: ["Home", "Reach the part", "Close the gripper", "Swing across", "Open and release"],
    },
    explanation: {
      ar: "الدورة الكانونية: استعداد ← وصول ← إمساك ← نقل ← إفلات ← عودة؛ كل مرحلة لها معنى وظيفي واحد واضح.",
      en: "The canonical cycle: home → reach → grip → swing → release → return; each phase carries one clear functional meaning.",
    },
  },
  {
    id: "rb-industrial-q2",
    conceptId: "rb-industrial",
    type: "mcq",
    prompt: {
      ar: "ما المهمة الخطيرة الأولى التي نفذتها Unimate في مصنع جنرال موتورز؟",
      en: "What was the first hazardous task Unimate performed at the GM plant?",
    },
    options: {
      ar: ["نقل قطع السباكة الساخنة من الماكينة إلى البراد", "دهن هياكل السيارات", "لحام الهياكل", "تجميع المحركات"],
      en: ["Moving hot die-cast parts from machine to quench", "Painting car bodies", "Welding frames", "Assembling engines"],
    },
    correctIndex: 0,
    explanation: {
      ar: "كانت مهمة السباكة تحت الضغط من أخطر الوظائف: معدن مصهور وأبخرة وإصابات يومية — الهدف الأول للذراع عام 1961.",
      en: "Die casting was among the most dangerous jobs: molten metal, fumes and daily injuries — the arm's first target in 1961.",
    },
  },
  {
    id: "rb-industrial-q3",
    conceptId: "rb-industrial",
    type: "mcq",
    prompt: {
      ar: "ما معنى «دقة التكرار (Repeatability)» في الذراع الصناعية؟",
      en: "What does \"repeatability\" mean for an industrial arm?",
    },
    options: {
      ar: ["العودة إلى الموضع نفسه بدقة مرة بعد مرة", "سرعة الحركة القصوى", "الوزن الأقصى المرفوع", "عدد المفاصل"],
      en: ["Returning to the same position precisely, time after time", "Maximum movement speed", "Maximum lifting weight", "Number of joints"],
    },
    correctIndex: 0,
    explanation: {
      ar: "دقة التكرار هي مقياس الذراع الأهم في الإنتاج: الثُماني بوصة أو أقل تعني أن كل قطعة تُوضع حيث وضعت سابقتها تمامًا.",
      en: "Repeatability is the arm's key production metric: a tenth of an inch or less means every part lands exactly where its predecessor did.",
    },
  },
  {
    id: "rb-industrial-q4",
    conceptId: "rb-industrial",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مفصل بدوره في سلسلة الحركة:",
      en: "Match each joint to its role in the motion chain:",
    },
    pairs: {
      ar: [
        { term: "القاعدة الدوّارة", def: "توجّه الذراع حول المحور العمودي" },
        { term: "الكتف", def: "يرفع الذراع ويخفضه" },
        { term: "الكوع", def: "يمدّ الذراع ويقوّصه" },
        { term: "الرسغ", def: "يوجّه القابض بزاوية الإمساك" },
      ],
      en: [
        { term: "Rotating base", def: "Aims the arm around the vertical axis" },
        { term: "Shoulder", def: "Raises and lowers the arm" },
        { term: "Elbow", def: "Extends or folds the reach" },
        { term: "Wrist", def: "Orients the gripper to the grasp angle" },
      ],
    },
    explanation: {
      ar: "سلسلة الحركة الافقية: القاعدة توجّه، الكتف يرفع، الكوع يمدّ، الرسغ يوجّه — كل مفصل يضيف إحداثية حتى تصل الأداة إلى الوضع المطلوب.",
      en: "The FK chain: base aims, shoulder lifts, elbow extends, wrist orients — each joint adds a coordinate until the tool reaches the pose.",
    },
  },
];

export const pyVariablesQuiz: QuizQuestion[] = [
  {
    id: "py-variables-q1",
    conceptId: "py-variables",
    type: "mcq",
    prompt: {
      ar: "ماذا يفعل السطر x = 7 بعد أن كان x = 5؟",
      en: "What does the line x = 7 do after x = 5?",
    },
    options: {
      ar: ["يستبدل القيمة 5 بالقيمة 7", "يجمع 7 إلى 5", "ينشئ متغيرًا جديدًا", "يسبب خطأ"],
      en: ["Replaces 5 with 7", "Adds 7 to 5", "Creates a new variable", "Raises an error"],
    },
    correctIndex: 0,
    explanation: {
      ar: "الإسناد يستبدل لا يعدِّل: القيمة القديمة 5 تُنسى، والاسم x يشير الآن إلى 7.",
      en: "Assignment replaces rather than modifies: the old 5 is forgotten and x now points to 7.",
    },
  },
  {
    id: "py-variables-q2",
    conceptId: "py-variables",
    type: "mcq",
    prompt: {
      ar: "في بايثون، ماذا يحدث عند كتابة b = a؟",
      en: "In Python, what happens when you write b = a?",
    },
    options: {
      ar: ["يرتبط الاسمان بالكائن نفسه في الذاكرة", "تُنسخ القيمة إلى صندوق جديد", "يُحذف الاسم a", "تتغير قيمة a"],
      en: ["Both names bind to the same object in memory", "The value is copied into a new box", "The name a is deleted", "The value of a changes"],
    },
    correctIndex: 0,
    explanation: {
      ar: "متغيرات بايثون ملصقات لا صناديق: b = a يلصق اسمًا ثانٍ على الكائن نفسه — وهذا يفسر مشاركة التعديلات لاحقًا مع القوائم.",
      en: "Python variables are tags, not boxes: b = a sticks a second name onto the same object — which explains shared mutations with lists later.",
    },
  },
  {
    id: "py-variables-q3",
    conceptId: "py-variables",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مثال بوصفه الصحيح:",
      en: "Match each example to its correct description:",
    },
    pairs: {
      ar: [
        { term: "x = 5", def: "إسناد قيمة إلى اسم" },
        { term: "x = x + 1", def: "ترقية القيمة من القديمة" },
        { term: "b = a", def: "ربط اسم ثانٍ بالكائن نفسه" },
      ],
      en: [
        { term: "x = 5", def: "Assigning a value to a name" },
        { term: "x = x + 1", def: "Upgrading the value from the old one" },
        { term: "b = a", def: "Binding a second name to the same object" },
      ],
    },
    explanation: {
      ar: "الأمثلة الثلاثة تظهر الأوجه المختلفة للإسناد: إنشاء، وإعادة إسناد محسوبة، وربط اسم إضافي.",
      en: "The three examples show assignment's different faces: creation, computed reassignment, and binding an extra name.",
    },
  },
  {
    id: "py-variables-q4",
    conceptId: "py-variables",
    type: "ordering",
    prompt: {
      ar: "رتّبوا ما يحدث عند تنفيذ السطر x = x + 3 وكان x = 5:",
      en: "Order what happens when x = x + 3 runs while x = 5:",
    },
    items: {
      ar: ["قراءة القيمة الحالية لـ x وهي 5", "حساب الجانب الأيمن: 5 + 3 = 8", "ربط الاسم x بالكائن الجديد 8", "يصبح الكائن القديم 5 دون ملصقات"],
      en: ["Read the current value of x, which is 5", "Evaluate the right side: 5 + 3 = 8", "Bind the name x to the new object 8", "The old object 5 is left with no tags"],
    },
    explanation: {
      ar: "الإسناد دائمًا يمينًا ثم يسارًا: يُقرأ الحالي، يُحسب الجديد، يُربط الاسم، ويُترك القديم ليجمعه جامع المخلفات — الترتيب هو قانون اللغة نفسه.",
      en: "Assignment always runs right then left: read current, compute new, rebind the name, release the old to the garbage collector — that order is the language's own law.",
    },
  },
];

/* ---------- registry ---------- */

import type { QuizQuestion as Q } from "@/lib/quiz/types";

export const QUIZ_BANKS: Record<string, Q[]> = {
  "ip-address": ipAddressQuiz,
  dns: dnsQuiz,
  "tcp-udp": tcpUdpQuiz,
  "rb-origins": rbOriginsQuiz,
  "rb-industrial": rbIndustrialQuiz,
  "py-variables": pyVariablesQuiz,
};

export function quizFor(conceptId: string): Q[] | undefined {
  return QUIZ_BANKS[conceptId];
}
