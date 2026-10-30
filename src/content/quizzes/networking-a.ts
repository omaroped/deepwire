/* ============================================================
   CONTENT-NET-A — Quiz banks for networking batch A
   Concepts: ports · mac-address · packets · nat · dhcp · osi
   5 questions each (3 mcq + 1 ordering + 1 matching),
   bilingual, teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

const portsQuiz: QuizQuestion[] = [
  {
    id: "ports-q1",
    conceptId: "ports",
    type: "mcq",
    prompt: {
      ar: "ما القيمة القصوى الممكنة لرقم منفذ (Port)؟",
      en: "What is the maximum possible value of a port number?",
    },
    options: {
      ar: ["65535", "255", "1023", "9999"],
      en: ["65535", "255", "1023", "9999"],
    },
    wrongWhy: {
      ar: [
      "",
      "أقصى ما تمثله 16 بتًا هو 65535، والرقم 255 يبقى بعيدًا عن قمة المدى من 0 إلى 65535.",
      "أن تقع القيمة داخل المدى من 0 إلى 65535 لا يجعلها القصوى؛ فالقصوى هي نهايته: 65535.",
      "شكل الرقم 9999 لا يوسّع سعة التخزين؛ فما تمثله 16 بتًا يبلغ أقصاه 65535، وهو أعلى منه.",
      ],
      en: [
      "",
      "The most 16 bits can hold is 65535, and 255 falls far short of the top of the 0–65535 range.",
      "Falling inside the 0–65535 range doesn't make a value the maximum — the maximum is that range's end: 65535.",
      "A tidy-looking number like 9999 doesn't expand the storage: what 16 bits represent tops out at 65535, above 9999.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "المنفذ يُخزَّن في 16 بتًا، وأكبر قيمة تمثلها 16 بتًا هي 65535 — ولذلك يتراوح المدى من 0 إلى 65535.",
      en: "A port is stored in 16 bits, and the largest value 16 bits can hold is 65535 — hence the range 0 to 65535.",
    },
  },
  {
    id: "ports-q2",
    conceptId: "ports",
    type: "mcq",
    prompt: {
      ar: "على أي منفذ يستمع خادم الويب للنسخة المشفّرة HTTPS؟",
      en: "On which port does a web server listen for encrypted HTTPS?",
    },
    options: {
      ar: ["443", "80", "53", "22"],
      en: ["443", "80", "53", "22"],
    },
    wrongWhy: {
      ar: [
      "",
      "المنفذ 80 يخدم صفحات HTTP العادية غير المشفّرة، لا HTTPS المشفّرة التي يستمع لها خادم الويب.",
      "استعلامات DNS هي نصيب المنفذ 53، واختياره يحيل الطلب إلى خدمة أخرى غير HTTPS المشفّرة.",
      "جلسات SSH هي ما يخدمه المنفذ 22، وليس الاستماع إلى HTTPS المشفّرة على خادم الويب.",
      ],
      en: [
      "",
      "Port 80 serves plain, unencrypted HTTP pages — not the encrypted HTTPS the web server listens for.",
      "DNS queries are what port 53 serves, so picking it hands the request to a service other than encrypted HTTPS.",
      "SSH sessions are what port 22 serves — not listening for encrypted HTTPS on the web server.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "المنفذ 443 مخصص لـ HTTPS المشفّرة، بينما يخدم المنفذ 80 صفحات HTTP العادية، و53 لاستعلامات DNS، و22 لجلسات SSH.",
      en: "Port 443 serves encrypted HTTPS, while port 80 serves plain HTTP pages, 53 DNS queries, and 22 SSH sessions.",
    },
  },
  {
    id: "ports-q3",
    conceptId: "ports",
    type: "mcq",
    prompt: {
      ar: "لماذا يفتح متصفحكم منفذًا مؤقتًا (Ephemeral) عند طلب صفحة ويب؟",
      en: "Why does your browser open an ephemeral port when requesting a web page?",
    },
    options: {
      ar: [
        "ليعود الرد من الخادم إلى محادثته الصحيحة دون سواها",
        "ليخفي عنوان IP الحقيقي عن الخادم",
        "ليضاعف سرعة تنزيل الصفحة",
        "لأن المنافذ المعروفة محجوزة دائمًا للخوادم",
      ],
      en: [
        "So the server's reply returns to its own conversation and nothing else",
        "To hide the real IP address from the server",
        "To double the page download speed",
        "Because well-known ports are always reserved for servers",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "مهمة المنفذ المؤقت تمييز المحادثة لا إخفاء شيء؛ به يعرف نظام التشغيل أن الرد بعينه يعود إلى المتصفح.",
      "لا علاقة لهذا المنفذ بسرعة التنزيل؛ دوره أن يعود الرد إلى المتصفح لا إلى مكالمة أو لعبة تعمل معه.",
      "طرف العميل يحصل على منفذ خاص به في المدى 49152–65535، فالمنافذ ليست حجزًا للخوادم وحدها — المتصفح نفسه يفتح واحدًا.",
      ],
      en: [
      "",
      "The ephemeral port's job is marking the conversation, not hiding anything — the OS uses it to know that exact reply belongs to the browser.",
      "This port has nothing to do with download speed; its role is that the reply returns to the browser — not to a call or game running beside it.",
      "The client side gets its own port in the 49152–65535 range, so ports aren't reserved for servers alone — the browser opens one itself.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "كل محادثة يحتاج طرف العميل فيها منفذًا خاصًا بها في المدى 49152–65535؛ به يعرف نظام التشغيل أن هذا الرد بعينه يعود إلى المتصفح، لا إلى مكالمة أو لعبة تعمل معه.",
      en: "Each client conversation needs its own port in 49152–65535; that's how the OS knows this exact reply belongs to the browser — not to a call or game running beside it.",
    },
  },
  {
    id: "ports-q4",
    conceptId: "ports",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا مجموعات المنافذ الثلاث تصاعديًا حسب أرقامها:",
      en: "Order the three port groups by their ascending ranges:",
    },
    items: {
      ar: ["المنافذ المعروفة 0–1023", "المنافذ المسجلة 1024–49151", "المنافذ المؤقتة 49152–65535"],
      en: ["Well-known ports 0–1023", "Registered ports 1024–49151", "Ephemeral ports 49152–65535"],
    },
    explanation: {
      ar: "المجموعات الثلاث تتعاقب مباشرة: المعروفة للخدمات الأساسية، ثم المسجلة لتطبيقات الشركات، ثم المؤقتة التي يفتحها نظام التشغيل لمحادثات العملاء.",
      en: "The three groups follow each other directly: well-known for core services, then registered for vendor applications, then ephemeral ones the OS opens for client conversations.",
    },
  },
  {
    id: "ports-q5",
    conceptId: "ports",
    type: "matching",
    prompt: {
      ar: "طابقوا كل منفذ معروف بالخدمة التي تخصص له:",
      en: "Match each well-known port with the service assigned to it:",
    },
    pairs: {
      ar: [
        { term: "المنفذ 80", def: "HTTP — صفحات الويب العادية" },
        { term: "المنفذ 443", def: "HTTPS — نسخة الويب المشفّرة" },
        { term: "المنفذ 53", def: "DNS — ترجمة الأسماء إلى عناوين" },
        { term: "المنفذ 22", def: "SSH — الإدارة الآمنة عن بُعد" },
      ],
      en: [
        { term: "Port 80", def: "HTTP — plain web pages" },
        { term: "Port 443", def: "HTTPS — encrypted web" },
        { term: "Port 53", def: "DNS — resolving names to addresses" },
        { term: "Port 22", def: "SSH — secure remote administration" },
      ],
    },
    explanation: {
      ar: "هذه الأرقام محفوظة في المعايير ويحفظها المهندسون: 80 و 443 للويب، و53 لاستعلامات الأسماء، و22 للدخول الآمن إلى الخوادم.",
      en: "These numbers are set by standards and memorized by engineers: 80 and 443 for the web, 53 for name queries, and 22 for secure server access.",
    },
  },
];

const macAddressQuiz: QuizQuestion[] = [
  {
    id: "mac-address-q1",
    conceptId: "mac-address",
    type: "mcq",
    prompt: {
      ar: "كم طول عنوان MAC؟",
      en: "How long is a MAC address?",
    },
    options: {
      ar: ["48 بتًا", "32 بتًا", "64 بتًا", "128 بتًا"],
      en: ["48 bits", "32 bits", "64 bits", "128 bits"],
    },
    wrongWhy: {
      ar: [
      "",
      "32 بتًا أقل من المطلوب؛ ستة أزواج سداسية عشرية تعني 48 بتًا كاملة.",
      "الطول الصحيح يقسم العنوان إلى ثلاثة أزواج للشركة المصنعة وثلاثة للبطاقة نفسها، أي 48 بتًا لا 64.",
      "الستة أزواج وحدها هي ما يُكتب في عنوان MAC، فـ 128 بتًا تتجاوز الطول الفعلي بكثير.",
      ],
      en: [
      "",
      "32 bits falls short; six hexadecimal pairs mean 48 bits in full.",
      "The right length splits into three pairs for the manufacturer and three for the card itself — 48 bits, not 64.",
      "Only six pairs are written into a MAC address; 128 bits goes far beyond the actual length.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "عنوان MAC طوله 48 بتًا تُكتب في ستة أزواج سداسية عشرية مثل 3C:5A:B4:9F:1E:02 — ثلاثة أزواج للشركة المصنعة وثلاثة للبطاقة نفسها.",
      en: "A MAC address is 48 bits, written as six hexadecimal pairs like 3C:5A:B4:9F:1E:02 — three pairs for the manufacturer and three for the card itself.",
    },
  },
  {
    id: "mac-address-q2",
    conceptId: "mac-address",
    type: "mcq",
    prompt: {
      ar: "ماذا يكشف النصف الأول من عنوان MAC (الأزواج الثلاثة الأولى)؟",
      en: "What does the first half of a MAC address (its first three pairs) reveal?",
    },
    options: {
      ar: ["الشركة المصنعة للبطاقة", "مزود خدمة الإنترنت", "نظام التشغيل المثبت", "اسم مستخدم الجهاز"],
      en: ["The card's manufacturer", "The internet service provider", "The installed operating system", "The device's user name"],
    },
    wrongWhy: {
      ar: [
      "",
      "معرِّف المنظمة (OUI) تمنحه هيئة IEEE للشركة المصنعة، فلا علاقة له بمزود خدمة الإنترنت.",
      "قراءة الأزواج الثلاثة الأولى تكشف من صنع البطاقة، ولا تخبر شيئًا عن نظام التشغيل المثبت.",
      "النصف الأول يخص الشركة المصنعة وحدها؛ اسم مستخدم الجهاز لا علاقة له بصناعة البطاقة.",
      ],
      en: [
      "",
      "The OUI is granted by the IEEE to the manufacturer, so it has nothing to do with the internet service provider.",
      "Reading the first three pairs reveals who built the card; it says nothing about the installed operating system.",
      "The first half concerns the manufacturer alone; the device's user name has nothing to do with who built the card.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "الأزواج الثلاثة الأولى تسمى معرِّف المنظمة (OUI) وتمنحه هيئة IEEE للشركة المصنعة، فقراءتها وحدها تكشف من صنع البطاقة.",
      en: "The first three pairs form the OUI, granted by the IEEE to the manufacturer — reading them alone reveals who built the card.",
    },
  },
  {
    id: "mac-address-q3",
    conceptId: "mac-address",
    type: "mcq",
    prompt: {
      ar: "ماذا يحدث لعنوان MAC عندما تعبر الحزمة موجِّهًا متجهة إلى شبكة بعيدة؟",
      en: "What happens to the MAC address when a packet crosses a router toward a distant network?",
    },
    options: {
      ar: ["يُستبدل عند كل قفزة بينما يبقى عنوان IP ثابتًا", "يرافق الحزمة كما هو حتى وجهتها النهائية", "يُشفَّر بالكامل عند كل موجِّه", "يُحذف من الحزمة بعد القفزة الأولى"],
      en: ["It is replaced at every hop while the IP address stays fixed", "It accompanies the packet unchanged to the final destination", "It is fully encrypted at every router", "It is deleted from the packet after the first hop"],
    },
    wrongWhy: {
      ar: [
      "",
      "عنوان MAC محلي المدى، فيتغير عند كل موجِّه؛ ما يثبت حتى نهاية الرحلة هو عنوانا IP للمصدر والوجهة.",
      "ما يحدث عند كل موجِّه هو استبدال العنوان بعنوان القفزة التالية، لا تشفيره بالكامل.",
      "العنوان لا يُحذف؛ الاستبدال عند كل موجِّه يعني أن الحزمة تحمل دائمًا عنوان MAC للقفزة التالية.",
      ],
      en: [
      "",
      "MAC scope is local, so it changes at every router; what stays fixed to the end of the journey is the source and destination IPs.",
      "What happens at every router is a swap for the next hop's address, not full encryption.",
      "The address is not deleted; the swap at every router means the packet always carries a MAC address for the next hop.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "عنوان MAC محلي المدى: عند كل موجِّه يُستبدل بعنوان القفزة التالية، بينما يبقى عنوانا IP للمصدر والوجهة كما هما حتى نهاية الرحلة.",
      en: "MAC scope is local: each router swaps it for the next hop's address, while the source and destination IPs remain unchanged to the end of the journey.",
    },
  },
  {
    id: "mac-address-q4",
    conceptId: "mac-address",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا خطوات تحليل عنوان MAC من أوله إلى نتيجته:",
      en: "Order the steps of analyzing a MAC address from start to conclusion:",
    },
    items: {
      ar: [
        "قراءة الأزواج الستة للعنوان",
        "تقسيمه نصفين: ثلاثة أزواج ثم ثلاثة أزواج",
        "البحث عن النصف الأول في سجل IEEE",
        "تحديد الشركة المصنعة من معرِّف OUI",
        "معرفة أن النصف الثاني رقم فريد للبطاقة نفسها",
      ],
      en: [
        "Read the address's six pairs",
        "Split it in half: three pairs then three pairs",
        "Look up the first half in the IEEE registry",
        "Identify the manufacturer from the OUI",
        "Note that the second half is the card's unique number",
      ],
    },
    explanation: {
      ar: "التحليل يبدأ بالبنية (أزواج)، ثم القسمة (نصفان)، ثم الاستعلام (سجل IEEE)، فالاستنتاج (المصنع)، وينتهي بفهم تفرد البطاقة.",
      en: "Analysis starts with structure (pairs), then the split (two halves), then the lookup (IEEE registry), then the conclusion (maker), ending with the card's uniqueness.",
    },
  },
  {
    id: "mac-address-q5",
    conceptId: "mac-address",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مصطلح بتعريفه:",
      en: "Match each term to its definition:",
    },
    pairs: {
      ar: [
        { term: "MAC Address", def: "هوية فيزيائية من 48 بتًا لبطاقة الشبكة" },
        { term: "OUI", def: "الأزواج الثلاثة الأولى تمنحها IEEE للمصنع" },
        { term: "ARP", def: "يطابق عنوان IP بعنوان MAC داخل الشبكة المحلية" },
        { term: "IP Address", def: "هوية منطقية تتغير مع كل شبكة جديدة" },
      ],
      en: [
        { term: "MAC Address", def: "A 48-bit physical identity for the network card" },
        { term: "OUI", def: "The first three pairs, granted by the IEEE to the maker" },
        { term: "ARP", def: "Matches an IP address to a MAC inside the local network" },
        { term: "IP Address", def: "A logical identity that changes with every new network" },
      ],
    },
    explanation: {
      ar: "المصطلحات تفصل الهويتين: الفيزيائية (MAC ونصفها OUI) عن المنطقية (IP)، ويجسر ARP بينهما داخل الحي المحلي.",
      en: "The terms separate the two identities: physical (MAC and its OUI half) from logical (IP), with ARP bridging them inside the local neighborhood.",
    },
  },
];

const packetsQuiz: QuizQuestion[] = [
  {
    id: "packets-q1",
    conceptId: "packets",
    type: "mcq",
    prompt: {
      ar: "أي قسم من الحزمة يقرؤه الموجِّه ليقرر طريقها؟",
      en: "Which part of a packet does a router read to decide its path?",
    },
    options: {
      ar: ["الرأس (Header)", "الحمولة (Payload)", "البايت الأخير فقط", "جدول التوجيه داخل الحزمة"],
      en: ["The Header", "The Payload", "Only the last byte", "The routing table inside the packet"],
    },
    wrongWhy: {
      ar: [
      "",
      "الحمولة تبقى مغلقة لا تُفتح في الطريق، والموجِّه يقرر طريق الحزمة من الرأس وحده.",
      "قرار الطريق يُبنى على حقول الرأس — الوجهة والمصدر و TTL — لا على بايت واحد.",
      "ما يقرؤه الموجِّه هو حقول الرأس — الوجهة والمصدر و TTL — لا جدول توجيه محمول داخل الحزمة.",
      ],
      en: [
      "",
      "The payload stays closed and is never opened en route; the router decides the packet's path from the header alone.",
      "The path decision rests on the header's fields — destination, source, TTL — not on a single byte.",
      "What the router reads is the header's fields — destination, source, TTL — not a routing table carried inside the packet.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "الموجِّه يقرأ حقول الرأس — الوجهة والمصدر و TTL — ويعيد توجيه الحزمة فورًا؛ أما الحمولة فتبقى مغلقة لا تُفتح في الطريق.",
      en: "A router reads the header's fields — destination, source, TTL — and forwards instantly; the payload stays closed and is never opened en route.",
    },
  },
  {
    id: "packets-q2",
    conceptId: "packets",
    type: "mcq",
    prompt: {
      ar: "لماذا قد تصل حزم الرسالة الواحدة إلى وجهتها بترتيب مختلف؟",
      en: "Why might the packets of one message arrive at their destination out of order?",
    },
    options: {
      ar: [
        "لأن كل حزمة تُوجَّه باستقلال وقد تسلك مسارات مختلفة",
        "لأن الشبكة تعيد ترتيبها عشوائيًا للموازنة",
        "لأن الحمولة أكبر من أن تسافر معًا",
        "لأن المستقبل يطلبها معكوسة عمدًا",
      ],
      en: [
        "Because each packet is routed independently and may take different paths",
        "Because the network shuffles them randomly for load balancing",
        "Because the payload is too large to travel together",
        "Because the receiver intentionally requests them reversed",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "التفاوت نتيجة توجيه كل حزمة باستقلال، لا نتيجة خلط عشوائي من الشبكة؛ رأس كل حزمة يُقرأ ويُوجَّه وحده.",
      "لا توجد رحلة جماعية أصلًا: كل حزمة مواطن مستقل يقرأ الموجِّه رأسها ويوجهها، فحجم الحمولة ليس سبب اختلاف الترتيب.",
      "أرقام الترتيب تصلح الاختلاف عند الوصول، وليس انعكاسًا مقصودًا من المستقبل؛ التفاوت أثر استقلال كل حزمة في التوجيه.",
      ],
      en: [
      "",
      "The variance results from routing each packet independently, not from a random shuffle by the network; each packet's header is read and forwarded alone.",
      "There is no group journey in the first place: each packet is an independent citizen the router reads and forwards, so payload size is not the cause of the ordering difference.",
      "Sequence numbers repair the difference on arrival — not an intentional reversal by the receiver; the variance is the effect of each packet's independent routing.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "لا توجد رحلة جماعية للحزم: كل حزمة مواطن مستقل يقرأ الموجِّه رأسها ويوجهها — فتتفاوت المسارات والزمن، ويصحح أرقام الترتيب الاختلاف عند الوصول.",
      en: "Packets share no group journey: each is an independent citizen the router reads and forwards — so paths and timing differ, and sequence numbers repair the difference on arrival.",
    },
  },
  {
    id: "packets-q3",
    conceptId: "packets",
    type: "mcq",
    prompt: {
      ar: "ما وظيفة عداد مدة البقاء (TTL) في رأس الحزمة؟",
      en: "What is the job of the TTL counter in a packet's header?",
    },
    options: {
      ar: [
        "ينقص عند كل موجِّه وتُتلف الحزمة عند بلوغه الصفر",
        "يحدد حجم حمولة الحزمة القصوى",
        "يحمل رقم ترتيب الحزمة ضمن رسالتها",
        "يشفّر محتوى الحزمة عن المتنصتين",
      ],
      en: [
        "It decrements at every router and the packet is destroyed at zero",
        "It sets the packet's maximum payload size",
        "It carries the packet's sequence number",
        "It encrypts the packet's content from eavesdroppers",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "وظيفته ضمان ضد التيهان: لو دارت الحزمة في حلقة مغلقة لبلغ العداد صفرًا فتُتلف — بلا علاقة بحجم الحمولة.",
      "العداد لا يحمل رقم ترتيب: قيمته تتناقص حتى الصفر فتُتلف الحزمة في الحلقة المغلقة، وهذا كل دوره.",
      "أثره الظاهر هو رسائل انتهاء الوقت المفيدة للتشخيص لا إخفاء للمحتوى؛ دوره إتلاف الحزمة عند الصفر لا حمايتها من المتنصتين.",
      ],
      en: [
      "",
      "Its job is the guarantee against wandering: if the packet circled in a loop the counter hits zero and it dies — nothing to do with payload size.",
      "The counter carries no sequence number: its value decrements to zero and the packet dies in the closed loop — that is all it does.",
      "Its visible trace is the timeout messages useful for diagnosis, not content hiding; its role is the packet's destruction at zero, not protection from eavesdroppers.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "TTL ضمان ضد التيهان: لو دارت الحزمة في حلقة مغلقة لبلغ العداد صفرًا فتُتلف — ولهذا يرى فنيو الشبكات أثرها في رسائل انتهاء الوقت المفيدة للتشخيص.",
      en: "TTL is the guarantee against wandering: if a packet circled in a loop, the counter hits zero and it dies — which is why technicians use its timeout messages for diagnosis.",
    },
  },
  {
    id: "packets-q4",
    conceptId: "packets",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا رحلة رسالة تُرسل على شكل حزم:",
      en: "Order the journey of a message sent as packets:",
    },
    items: {
      ar: [
        "تقسيم البيانات إلى حزم صغيرة",
        "إضافة رأس لكل حزمة بعنوانين ورقم ترتيب",
        "توجيه الحزم عبر موجِّهات على مسارات مختلفة",
        "وصول الحزم إلى الوجهة بترتيب مبعثر",
        "إعادة تجميع الرسالة بأرقام الترتيب",
      ],
      en: [
        "Split the data into small packets",
        "Add a header to each packet with addresses and a sequence number",
        "Route the packets through routers along different paths",
        "Arrive at the destination in scattered order",
        "Reassemble the message by sequence numbers",
      ],
    },
    explanation: {
      ar: "الرحلة الكاملة: تقطيع، فترويسة، فتوجيه مستقل، فوصول مبعثر، فتجميع نهائي — وهذا هو التسلسل الذي يجري في كل ملف تنزله أو صفحة تفتحها.",
      en: "The full journey: slicing, headering, independent routing, scattered arrival, final reassembly — the sequence behind every file you download and page you open.",
    },
  },
  {
    id: "packets-q5",
    conceptId: "packets",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مصطلح بمعناه:",
      en: "Match each term to its meaning:",
    },
    pairs: {
      ar: [
        { term: "Header", def: "معلومات التوجيه في مقدمة الحزمة" },
        { term: "Payload", def: "البيانات الفعلية التي تسافر للتطبيق" },
        { term: "MTU", def: "أكبر حمولة لحزمة واحدة، نحو 1500 بايت في الإيثرنت" },
        { term: "TTL", def: "عداد يُتلف الحزمة عند الصفر كي لا تتيه" },
      ],
      en: [
        { term: "Header", def: "Routing information at the packet's front" },
        { term: "Payload", def: "The actual data traveling for the application" },
        { term: "MTU", def: "The largest single-packet payload, about 1500 bytes on Ethernet" },
        { term: "TTL", def: "A counter that kills the packet at zero so it can't wander" },
      ],
    },
    explanation: {
      ar: "أجزاء الحزمة تتوزع الأدوار: الرأس يوجّه، والحمولة تحمل، و MTU يحدد السعة، و TTL يحمي الشبكة من الحزم التائهة.",
      en: "The packet's parts divide the labor: the header routes, the payload carries, MTU caps the capacity, and TTL protects the network from lost wanderers.",
    },
  },
];

const natQuiz: QuizQuestion[] = [
  {
    id: "nat-q1",
    conceptId: "nat",
    type: "mcq",
    prompt: {
      ar: "أي العناوين الآتية عنوان خاص (Private) لا يُوجَّه عبر الإنترنت؟",
      en: "Which of these is a Private address never routed across the internet?",
    },
    options: {
      ar: ["172.16.4.9", "8.8.8.8", "1.1.1.1", "93.184.216.34"],
      en: ["172.16.4.9", "8.8.8.8", "1.1.1.1", "93.184.216.34"],
    },
          wrongWhy: {
        ar: ["", "هذا عنوان DNS العام لجوجل، ليس ضمن النطاق الخاص 172.16.0.0/12.", "هذا عنوان DNS العام لـ Cloudflare، ليس ضمن النطاق الخاص 172.16.0.0/12.", "هذا عنوان ويب عام مثال، ليس ضمن النطاق الخاص 172.16.0.0/12."],
        en: ["", "This is Google's public DNS address, not in the private 172.16.0.0/12 range.", "This is Cloudflare's public DNS address, not in the private 172.16.0.0/12 range.", "This is an example public web address, not in the private 172.16.0.0/12 range."],
      },
correctIndex: 0,
    explanation: {
      ar: "المدى 172.16.0.0/12 (من 172.16 إلى 172.31) من العناوين الخاصة وفق RFC 1918؛ أما البقية فمن أشهر العناوين العامة لخوادم DNS والويب.",
      en: "The 172.16.0.0/12 block (172.16 through 172.31) is private per RFC 1918; the rest are famous public DNS and web server addresses.",
    },
  },
  {
    id: "nat-q2",
    conceptId: "nat",
    type: "mcq",
    prompt: {
      ar: "ماذا يفعل الموجِّه حين تخرج حزمة من جهاز داخلي إلى الإنترنت؟",
      en: "What does the router do when a packet leaves an internal device for the internet?",
    },
    options: {
      ar: [
        "يستبدل المصدر الخاص بعنوانه العام ومنفذ جديد ويسجل المقابلة",
        "يحذف الحزمة لأن عنوانها غير صالح",
        "ينسخ العنوان الخاص إلى حقل الوجهة",
        "يطلب من مزود الخدمة عنوانًا جديدًا لكل حزمة",
      ],
      en: [
        "Swaps the private source for its public address plus a new port and records the pairing",
        "Drops the packet because its address is invalid",
        "Copies the private address into the destination field",
        "Asks the ISP for a new address per packet",
      ],
    },
          wrongWhy: {
        ar: ["", "عناوين خاصة صالحة داخل الشبكة، والموجِّه لا يحذفها بل يترجمها.", "العنوان الخاص يبقى في حقل المصدر، بينما يُضاف عنوان عام جديد في حقل المصدر.", "المزوّد لا يعطي عنوانًا لكل حزمة — الموجِّه المنزلي هو من يترجم داخليًا"],
        en: ["", "Private addresses are valid internally; the router doesn't drop them but translates them.", "The private address stays in source field; a new public address is added there.", "ISPs don't hand out an address per packet — the home router translates in-house"],
      },
correctIndex: 0,
    explanation: {
      ar: "هذه هي الترجمة بعينها: عنوان المصدر الخاص يختفي ويظهر زوج (العنوان العام + منفذ جديد)، ويقيَّد في جدول الترجمة ليعرف الموجِّه لمن يعيد الرد.",
      en: "This is the translation itself: the private source disappears, a (public address + new port) pair appears, and the translation table records it so the router knows who gets the reply.",
    },
  },
  {
    id: "nat-q3",
    conceptId: "nat",
    type: "mcq",
    prompt: {
      ar: "لماذا لا يستطيع أصدقاؤكم الوصول إلى خادم ألعاب في منزلكم دون إعداد إضافي؟",
      en: "Why can't your friends reach a game server at your home without extra setup?",
    },
    options: {
      ar: [
        "لأن الاتصالات الواردة غير المسجلة في جدول الترجمة تُحجب، فيلزم تمرير ثابت",
        "لأن سرعة الرفع في المنازل صفر دائمًا",
        "لأن خوادم الألعاب تعمل بنظام التشغيل نفسه فقط",
        "لأن عنوان المنزل يشفَّر بالكامل خارج البلد",
      ],
      en: [
        "Because unsolicited inbound traffic has no table entry and is blocked — port forwarding is required",
        "Because home upload speed is always zero",
        "Because game servers run on only one operating system",
        "Because your home address is fully encrypted abroad",
      ],
    },
          wrongWhy: {
        ar: ["", "سرعة الرفع قد تكون بطيئة لكنها ليست صفرًا، ويمكن الوصول إلى الخوادم المنزلية.", "خوادم الألعاب تعمل على أنظمة تشغيل متعددة وليس نظامًا واحدًا فقط.", "التشفير ليس الموضوع — الرد لا يعود إلا بسجلٍّ في جدول الترجمة عند البوابة"],
        en: ["", "Upload speeds may be slow but not zero; home servers can be reached.", "Game servers run on multiple operating systems, not just one.", "Encryption isn't the issue — the reply can't come back without a translation-table entry at the gateway"],
      },
correctIndex: 0,
    explanation: {
      ar: "جدول NAT يعرف المحادثات التي بدأت من الداخل فقط؛ الحزم الواردة بلا سجل ترتد عند البوابة، والتقوية الوحيدة قاعدة تمرير ثابت توجهها لجهازكم.",
      en: "The NAT table only knows conversations started from inside; inbound packets with no record bounce at the gate, and only a port-forwarding rule steers them to your device.",
    },
  },
  {
    id: "nat-q4",
    conceptId: "nat",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا رحلة حزمة من جهاز داخل المنزل إلى خادم في الإنترنت وردِّها:",
      en: "Order the round trip of a packet from a home device to an internet server and back:",
    },
    items: {
      ar: [
        "يرسل الجهاز الداخلي حزمة بعنوانه الخاص",
        "يستبدل الموجِّه المصدر بعنوانه العام ومنفذ جديد",
        "يصل الطلب إلى الخادم في الخارج",
        "يعود الرد إلى الموجِّه على المنفذ المسجل",
        "يعيد الجدول الحزمة إلى الجهاز الصحيح",
      ],
      en: [
        "The internal device sends a packet with its private address",
        "The router swaps the source for its public address and a new port",
        "The request reaches the outside server",
        "The reply returns to the router on the recorded port",
        "The table routes the packet back to the right device",
      ],
    },
    explanation: {
      ar: "الرحلة مزدوجة الاتجاه: خروج بترجمة وسجل، ورجوع يستعمل السجل نفسه بالعكس — هذه البنية تتكرر مع كل نقرة تقومون بها.",
      en: "The trip runs both ways: outbound with translation and a ledger entry, inbound using the same ledger reversed — a structure repeating with every click you make.",
    },
  },
  {
    id: "nat-q5",
    conceptId: "nat",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مصطلح بتعريفه:",
      en: "Match each term to its definition:",
    },
    pairs: {
      ar: [
        { term: "Private IP", def: "عنوان داخلي من مدى RFC 1918 لا يراه الإنترنت" },
        { term: "Public IP", def: "عنوان فريد عالميًا يراه العالم الخارجي" },
        { term: "PAT", def: "تمييز الأجهزة المتشاركة بأرقام منافذ مختلفة" },
        { term: "Port Forwarding", def: "قاعدة استقبال توجِّه حزمًا واردة إلى جهاز محدد" },
      ],
      en: [
        { term: "Private IP", def: "An internal RFC 1918 address the internet never sees" },
        { term: "Public IP", def: "A globally unique address the outside world sees" },
        { term: "PAT", def: "Telling sharing devices apart by different port numbers" },
        { term: "Port Forwarding", def: "A reception rule steering inbound packets to a chosen device" },
      ],
    },
    explanation: {
      ar: "مصطلحات NAT تصف الأدوار: هويّتان للعنوان (خاص وعام)، وأسلوب للمشاركة (PAT)، وباب استقبال اختياري (التمرير الثابت).",
      en: "NAT's terms map the roles: two address identities (private and public), a sharing technique (PAT), and an optional reception door (port forwarding).",
    },
  },
];

const dhcpQuiz: QuizQuestion[] = [
  {
    id: "dhcp-q1",
    conceptId: "dhcp",
    type: "mcq",
    prompt: {
      ar: "ماذا يمنح خادم DHCP جهازكم إلى جانب عنوان الـIP؟",
      en: "Besides the IP address, what else does a DHCP server grant your device?",
    },
    options: {
      ar: [
        "قناع الشبكة والبوابة وعناوين خوادم DNS",
        "اسم المستخدم وكلمة المرور",
        "رقم المنفذ الثابت للجهاز",
        "عنوان MAC جديدًا",
      ],
      en: [
        "The subnet mask, gateway, and DNS server addresses",
        "A user name and password",
        "The device's fixed port number",
        "A brand-new MAC address",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "الباقة الكاملة تضم قناع الشبكة والبوابة وعناوين DNS ومدة الإيجار — لا اسم مستخدم ولا كلمة مرور.",
      "في الرسالة الواحدة التي يرسلها خادم DHCP القناع والبوابة وعناوين DNS — لا رقم منفذ ثابت للجهاز.",
      "ما يحتاجه الجهاز للعمل والخروج إلى الإنترنت هو القناع والبوابة وعناوين DNS ومدة الإيجار، لا عنوان MAC جديد.",
      ],
      en: [
      "",
      "The full bundle holds the subnet mask, gateway, DNS addresses and the lease — no user name or password among its items.",
      "The one-message bundle from the DHCP server carries mask, gateway and DNS — not a fixed port number for the device.",
      "What the device needs to work and reach the internet is the mask, gateway, DNS addresses and the lease — not a brand-new MAC.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "الباقة الكاملة تضم العنوان والقناع والبوابة وعناوين DNS ومدة الإيجار — كل ما يحتاجه الجهاز للعمل والخروج إلى الإنترنت في رسالة واحدة.",
      en: "The full bundle includes the address, mask, gateway, DNS addresses and the lease — everything the device needs to work and reach the internet in one message.",
    },
  },
  {
    id: "dhcp-q2",
    conceptId: "dhcp",
    type: "mcq",
    prompt: {
      ar: "ماذا يعني ظهور عنوان يبدأ بـ 169.254 في إعدادات جهازكم؟",
      en: "What does an address starting with 169.254 in your device's settings indicate?",
    },
    options: {
      ar: [
        "أن الجهاز لم يجد خادم DHCP فعيّن لنفسه عنوانًا ذاتيًا",
        "أن الاتصال بالإنترنت يعمل بأقصى سرعة",
        "أن الجهاز اتصل بشبكة جيرانكم",
        "أن عنوان IP العام الخاص بكم تغيَّر",
      ],
      en: [
        "The device found no DHCP server and self-assigned an address",
        "The internet connection is running at full speed",
        "The device joined your neighbors' network",
        "Your public IP address has changed",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "السرعة ليست مما يدل عليه 169.254؛ المدى ذاته لافتة يقرؤها فنيو الدعم على أن خادم DHCP لم يجب.",
      "لا صلة لشبكة الجيران بالأمر؛ معنى 169.254.x.x أن خادم DHCP لم يجيب فعيّن الجهاز لنفسه عنوانًا ذاتيًا.",
      "العنوان الذاتي APIPA يظهر في إعدادات الجهاز حين لا يجيبه خادم DHCP؛ لا علاقة له بتغيُّر عنوان IP العام.",
      ],
      en: [
      "",
      "Speed isn't what 169.254 indicates; the range itself is the sign support techs read that no DHCP server answered.",
      "Your neighbors' network has nothing to do with it; 169.254.x.x means no DHCP server answered, so the device self-assigned its own address.",
      "The self-assigned APIPA address appears in the device's own settings when no DHCP server answers; it has nothing to do with your public IP changing.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "المدى 169.254.x.x هو العنوان الذاتي (APIPA): يظهر حين لا يجيبه خادم DHCP — لافتة يقرؤها فنيو الدعم فورًا قبل أي فحص آخر.",
      en: "The 169.254.x.x range is the self-assigned (APIPA) address: it appears when no DHCP server answers — a sign support techs read before any other test.",
    },
  },
  {
    id: "dhcp-q3",
    conceptId: "dhcp",
    type: "mcq",
    prompt: {
      ar: "متى يطلب الجهاز عادةً تجديد إيجار عنوانه؟",
      en: "When does a device normally request renewal of its address lease?",
    },
    options: {
      ar: ["عند منتصف مدة الإيجار تقريبًا", "بعد انتهاء الإيجار بأسبوع", "كل ستين ثانية دون توقف", "عند إغلاق الجهاز فقط"],
      en: ["Around the halfway point of the lease", "A week after the lease expires", "Every sixty seconds nonstop", "Only when the device shuts down"],
    },
    wrongWhy: {
      ar: [
      "",
      "الفرص المتعددة لا تبقى بعد انتهاء الإيجار؛ التجديد عند منتصف المدة هو ما يمنع انقطاع الشبكة.",
      "لا داعي لتكرار التجديد كل ستين ثانية؛ التجديد المبكر عند منتصف المدة يجدد العنوان بصمت.",
      "التجديد يجري أثناء عمل الجهاز عند منتصف المدة قبل انتهاء الإيجار، لا عند إغلاقه.",
      ],
      en: [
      "",
      "The several chances don't survive past lease expiry; it's the halfway renewal that keeps your connection from dropping.",
      "No need to repeat renewal every sixty seconds; early renewal at the halfway mark renews the address silently.",
      "Renewal happens while the device is working, at the halfway point before expiry — not only at shut-down.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "التجديد المبكر عند منتصف المدة يمنح الجهاز فرصًا متعددة قبل انتهاء الإيجار، فيتجدد العنوان بصمت دون أن تنقطع عليكم الشبكة لحظة.",
      en: "Renewing at the halfway mark gives the device several chances before expiry, so the address renews silently without your connection ever dropping.",
    },
  },
  {
    id: "dhcp-q4",
    conceptId: "dhcp",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا رسائل رقصة DORA بالترتيب الصحيح:",
      en: "Order the DORA dance messages correctly:",
    },
    items: {
      ar: [
        "Discover — نداء بث عام بحثًا عن خادم",
        "Offer — عرض عنوان وإعدادات وإيجار",
        "Request — طلب العنوان المعروض",
        "ACK — إقرار نهائي وتثبيت الإيجار",
      ],
      en: [
        "Discover — a broadcast call searching for a server",
        "Offer — proposing an address, settings and a lease",
        "Request — asking for the offered address",
        "ACK — final acknowledgment sealing the lease",
      ],
    },
    explanation: {
      ar: "الرقصة تبدأ بسؤال مفتوح، فعرض، فطلب محدد، فتثبيت نهائي — وبعد ACK فقط يصبح العنوان ملك يدي الجهاز حتى انتهاء الإيجار.",
      en: "The dance opens with an open question, then an offer, a specific request, and a final seal — only after ACK does the address become the device's own until the lease ends.",
    },
  },
  {
    id: "dhcp-q5",
    conceptId: "dhcp",
    type: "matching",
    prompt: {
      ar: "طابقوا كل مصطلح بتعريفه:",
      en: "Match each term to its definition:",
    },
    pairs: {
      ar: [
        { term: "Discover", def: "نداء عام في الشبكة بحثًا عن خادم DHCP" },
        { term: "Lease", def: "مدة احتفاظ الجهاز بالعنوان قبل التجديد" },
        { term: "Broadcast", def: "رسالة تصل كل أجهزة الشبكة المحلية" },
        { term: "Gateway", def: "بوابة الموجِّه التي تعبرها الحزم خارج الشبكة" },
      ],
      en: [
        { term: "Discover", def: "A network-wide call searching for a DHCP server" },
        { term: "Lease", def: "How long the device keeps its address before renewing" },
        { term: "Broadcast", def: "A message reaching every device on the local network" },
        { term: "Gateway", def: "The router's crossing point for packets leaving the network" },
      ],
    },
    explanation: {
      ar: "المصطلحات تحكي القصة: نداء يبحث، ومدة تحكم، وبث يصل الجميع، وبوابة تفتح العالم الخارجي — كلها تصنع انضمامًا سلسًا لأي شبكة.",
      en: "The terms tell the story: a call that searches, a term that governs, a broadcast that reaches all, and a gateway that opens the outside — together they make joining any network seamless.",
    },
  },
];

const osiQuiz: QuizQuestion[] = [
  {
    id: "osi-q1",
    conceptId: "osi",
    type: "mcq",
    prompt: {
      ar: "في أي طبقة من طبقات OSI يعمل بروتوكول TCP؟",
      en: "At which OSI layer does the TCP protocol operate?",
    },
    options: {
      ar: ["طبقة النقل (الرابعة)", "طبقة الشبكة (الثالثة)", "طبقة التطبيق (السابعة)", "طبقة ربط البيانات (الثانية)"],
      en: ["The Transport layer (4th)", "The Network layer (3rd)", "The Application layer (7th)", "The Data Link layer (2nd)"],
    },
    wrongWhy: {
      ar: [
      "",
      "هنا يسكن IP لا TCP؛ تقسيم الرسالة إلى مقاطع مرقّمة وضمان الوصول كاملة مهمة طبقة النقل فوقها.",
      "تقع فوق موضع تقسيم الرسالة إلى مقاطع مرقّمة؛ ضمان وصولها كاملة يبقى في طبقة النقل دونها.",
      "أدنى حتى من الشبكة التي يسكنها IP، وTCP لا ينزل عن طبقة النقل حيث يُضمن الوصول كاملة.",
      ],
      en: [
      "",
      "IP lives here, not TCP; splitting the message into numbered segments and guaranteeing completeness are the Transport layer's job above.",
      "It sits above where the message splits into numbered segments; guaranteeing their complete arrival stays in the Transport layer below.",
      "Lower even than the Network layer where IP dwells; TCP never leaves Transport, where complete arrival is guaranteed.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "TCP و UDP يعملان في طبقة النقل: هنا تُقسم الرسالة إلى مقاطع مرقّمة ويُضمن وصولها كاملة — أما IP فيسكن الطبقة الأدنى مباشرة (الشبكة).",
      en: "TCP and UDP live at Transport: the message splits into numbered segments and completeness is guaranteed here — while IP dwells one layer below (Network).",
    },
  },
  {
    id: "osi-q2",
    conceptId: "osi",
    type: "mcq",
    prompt: {
      ar: "ماذا يحدث للمعطيات عند نزولها طبقة إضافية في الجهاز المرسل؟",
      en: "What happens to data each time it descends one more layer at the sender?",
    },
    options: {
      ar: [
        "تُضاف ترويسة جديدة تحيط بما تحتها",
        "تُشطَب نصفها لضغط الحجم",
        "تُحوَّل إلى نبضات كهربائية في كل طبقة",
        "تُشفَّر مرة واحدة إضافية",
      ],
      en: [
        "A new header is added wrapping everything beneath it",
        "Half of it is trimmed to compress the size",
        "It is converted to electrical pulses at every layer",
        "It is encrypted one additional time",
      ],
    },
    wrongWhy: {
      ar: [
      "",
      "التغليف يضيف ولا يحذف: الحزمة تتسمك في نزولها ولا يتقلص حجمها إلى النصف.",
      "ما يقع في كل طبقة هو إضافة ترويسة حول معطيات الطبقة الأعلى، لا تحويل إلى نبضات كهربائية.",
      "الحزمة تتسمك بترويسات متراكمة؛ التشفير ليس مما يحدث في هذا النزول طبقةً طبقة.",
      ],
      en: [
      "",
      "Encapsulation adds and never removes: the packet thickens on the way down instead of shrinking by half.",
      "What happens at each layer is adding a header around the layer above's data, not converting into electrical pulses.",
      "The packet thickens with stacked headers; encryption is not part of this layer-by-layer descent.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "هذا هو التغليف (Encapsulation): كل طبقة تضيف ترويستها حول معطيات الطبقة الأعلى، فتتسمك الحزمة في نزولها وتُنزع الأغلفة طابقًا طابقًا عند المستقبل.",
      en: "This is Encapsulation: each layer adds its own header around the layer above's data; the packet thickens on the way down and sheds wrappers floor by floor at the receiver.",
    },
  },
  {
    id: "osi-q3",
    conceptId: "osi",
    type: "mcq",
    prompt: {
      ar: "أي طبقة تحوّل البتات إلى نبضات كهربائية أو ضوئية على السلك؟",
      en: "Which layer converts bits into electrical or optical pulses on the wire?",
    },
    options: {
      ar: ["الفيزيائية (الأولى)", "ربط البيانات (الثانية)", "الشبكة (الثالثة)", "العرض (السادسة)"],
      en: ["Physical (layer 1)", "Data Link (layer 2)", "Network (layer 3)", "Presentation (layer 6)"],
    },
    wrongWhy: {
      ar: [
      "",
      "فوق القاع مباشرة، لكنها لا تلمس الواقع؛ الكابلات والنبضات والإشارات اللاسلكية شأن الطبقة الفيزيائية.",
      "طبقة الشبكة تسكن أعلى من القاع، وتحويل البتات إلى نبضات كهربائية أو ضوئية يبقى عمل الفيزيائية.",
      "الطبقة السادسة تبعد عن القاع الذي يبدأ عنده تشخيص الأعطال بسؤال «هل الكابل موصول؟».",
      ],
      en: [
      "",
      "Just above the floor, yet it never touches reality; cables, pulses and radio signals belong to the Physical layer.",
      "The Network layer dwells above the floor; converting bits into electrical or optical pulses remains the Physical layer's job.",
      "Layer 6 sits far from the floor where troubleshooting begins with \"is the cable plugged in?\".",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "الطبقة الفيزيائية هي القاع الذي يلامس الواقع: كابلات ونبضات وإشارات لاسلكية — ولهذا يبدأ تشخيص الأعطال الشهير من «هل الكابل موصول؟».",
      en: "The Physical layer is the floor touching reality: cables, pulses, radio signals — which is why the famous troubleshooting ritual starts with \"is the cable plugged in?\"",
    },
  },
  {
    id: "osi-q4",
    conceptId: "osi",
    type: "ordering",
    prompt: {
      ar: "رتِّبوا طبقات OSI السبع من الأعلى (عند المستخدم) إلى الأسفل (عند السلك):",
      en: "Order OSI's seven layers from the top (user side) down to the bottom (wire):",
    },
    items: {
      ar: [
        "التطبيق (Application)",
        "العرض (Presentation)",
        "الجلسة (Session)",
        "النقل (Transport)",
        "الشبكة (Network)",
        "ربط البيانات (Data Link)",
        "الفيزيائي (Physical)",
      ],
      en: [
        "Application",
        "Presentation",
        "Session",
        "Transport",
        "Network",
        "Data Link",
        "Physical",
      ],
    },
    explanation: {
      ar: "الترتيب من 7 إلى 1 هو القاعدة التي تُبنى عليها كل الشروحات: كل ما يلمسه المستخدم في الأعلى، وكل ما يلمس السلك في القاع — وبينهما الترتيب والنقل.",
      en: "The 7-to-1 order underlies every explanation: user-facing layers on top, wire-touching layers at the base — with ordering and transport in between.",
    },
  },
  {
    id: "osi-q5",
    conceptId: "osi",
    type: "matching",
    prompt: {
      ar: "طابقوا كل طبقة بمهمتها الأساسية:",
      en: "Match each layer to its core job:",
    },
    pairs: {
      ar: [
        { term: "التطبيق (Application)", def: "البرامج التي تلمسونها: متصفح وبريد" },
        { term: "النقل (Transport)", def: "مقاطع مرقّمة مع TCP و UDP" },
        { term: "الشبكة (Network)", def: "عناوين IP والتوجيه بين الشبكات" },
        { term: "ربط البيانات (Data Link)", def: "إطارات محلية بعناوين MAC" },
      ],
      en: [
        { term: "Application", def: "Programs you touch: browser and email" },
        { term: "Transport", def: "Numbered segments via TCP and UDP" },
        { term: "Network", def: "IP addresses and routing between networks" },
        { term: "Data Link", def: "Local frames addressed by MAC" },
      ],
    },
    explanation: {
      ar: "كل طبقة تفهم طبقتها فقط: التطبيق لا يعرف شيئًا عن الإطارات، والربط لا يعرف شيئًا عن المتصفح — وهذا الفصل هو ما يجعل الشبكة قابلة للفهم والإصلاح.",
      en: "Each layer understands only itself: Application knows nothing of frames, Data Link nothing of browsers — that separation is what makes networks comprehensible and repairable.",
    },
  },
];

export const NETWORKING_A_QUIZZES: Record<string, QuizQuestion[]> = {
  ports: portsQuiz,
  "mac-address": macAddressQuiz,
  packets: packetsQuiz,
  nat: natQuiz,
  dhcp: dhcpQuiz,
  osi: osiQuiz,
};
