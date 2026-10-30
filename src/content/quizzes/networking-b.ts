/* ============================================================
   CONTENT-NET-B — Quiz banks for networking concepts batch B:
   subnetting · router-switch · http-https · tls · firewall · vpn
   5 questions each: 3 mcq + 1 ordering + 1 matching.
   Bilingual prompts/options/items/pairs + teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const NETWORKING_B_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- subnetting ---------------- */
  subnetting: [
    {
      id: "subnetting-q1",
      conceptId: "subnetting",
      type: "mcq",
      prompt: {
        ar: "استعرتم بتين من جزء المضيف في شبكة /24 — ما القناع الجديد؟",
        en: "You borrow two bits from the host portion of a /24 network — what is the new prefix?",
      },
      options: {
        ar: ["/26", "/22", "/25", "/28"],
        en: ["/26", "/22", "/25", "/28"],
      },
      wrongWhy: {
        ar: [
        "",
        "الاستعارة تُطيل البادئة ولا تقصّرها؛ /22 أقصر حتى من /24 الأصلية.",
        "هذه نتيجة استعارة بت واحد فقط؛ بتان يحوّلان /24 إلى /26.",
        "بادئة أبعد من /26 تعني استعارة أكثر من البتين المطلوبين.",
        ],
        en: [
        "",
        "Borrowing lengthens the prefix, never shortens it — /22 is even shorter than /24.",
        "That results from borrowing a single bit; two bits turn /24 into /26.",
        "A prefix beyond /26 means borrowing more than the required two bits.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "كل بت مستعار يطيل البادئة واحدًا؛ بتان يحوّلان /24 إلى /26، وكل بت إضافي يضاعف عدد الشبكات ويصغّر حجمها إلى النصف.",
        en: "Each borrowed bit lengthens the prefix by one; two bits turn /24 into /26, and every extra bit doubles the subnet count while halving the size.",
      },
    },
    {
      id: "subnetting-q2",
      conceptId: "subnetting",
      type: "mcq",
      prompt: {
        ar: "كم عنوانًا صالحًا للأجهزة تمنحكم الشبكة الفرعية /26؟",
        en: "How many usable device addresses does a /26 subnet give you?",
      },
      options: {
        ar: ["62", "64", "32", "126"],
        en: ["62", "64", "32", "126"],
      },
      wrongWhy: {
        ar: [
        "",
        "64 هو إجمالي العناوين قبل الحجز؛ بعد حجز عنوان الشبكة وعنوان البث يتبقى 62.",
        "أقل من مدى /26 البالغ 64 عنوانًا؛ الحجز يقتصر على عنوان الشبكة والبث فقط.",
        "يفوق هذا العدد إجمالي عناوين /26 وهو 64؛ ولا يمكن لعدد الصالح للأجهزة أن يتجاوز الكلي.",
        ],
        en: [
        "",
        "64 is the total before reservations; after reserving the network and broadcast addresses, 62 remain.",
        "That falls short of the 64 addresses a /26 spans; only the network and broadcast addresses are reserved.",
        "126 exceeds the entire /26 span of 64 addresses — the usable count can't top the total.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "/26 تعني 64 عنوانًا؛ يُحجز أولها لعنوان الشبكة وآخرها للبث، فيتبقى 62 عنوانًا صالحًا للأجهزة.",
        en: "A /26 means 64 addresses; the first is the network address and the last is broadcast, leaving 62 usable for devices.",
      },
    },
    {
      id: "subnetting-q3",
      conceptId: "subnetting",
      type: "mcq",
      prompt: {
        ar: "قسّمنا 192.168.1.0/24 إلى شبكات /26 — ما عنوان البث للشبكة الفرعية الرابعة؟",
        en: "We split 192.168.1.0/24 into /26 subnets — what is the broadcast address of the fourth subnet?",
      },
      options: {
        ar: ["192.168.1.255", "192.168.1.192", "192.168.1.191", "192.168.1.128"],
        en: ["192.168.1.255", "192.168.1.192", "192.168.1.191", "192.168.1.128"],
      },
      wrongWhy: {
        ar: [
        "",
        "هذه بداية الشبكة الرابعة نفسها؛ عنوان البث آخر عنوان فيها لا أولها.",
        "يقع قبل بداية الشبكة الرابعة 192.168.1.192 مباشرة، فهو خارج نطاقها.",
        "خارج نطاق الشبكة الرابعة الذي يبدأ من 192.168.1.192 ويمتد عبر 64 عنوانًا.",
        ],
        en: [
        "",
        "That's where the fourth subnet starts; its broadcast is the last address, not the first.",
        "It sits just before the fourth subnet's start at 192.168.1.192, so it lies outside its span.",
        "Outside the fourth subnet's range, which starts at 192.168.1.192 and spans 64 addresses.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الشبكة الرابعة تبدأ من 192.168.1.192 وتضم 64 عنوانًا؛ عنوان البث آخر عنوان فيها أي 192.168.1.255 حيث كل بتات المضيف آحاد.",
        en: "The fourth subnet starts at 192.168.1.192 and spans 64 addresses; its broadcast is the last one, 192.168.1.255, with all host bits set.",
      },
    },
    {
      id: "subnetting-q4",
      conceptId: "subnetting",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا خطوات تقسيم الشبكة من البداية:",
        en: "Order the subnetting steps from the start:",
      },
      items: {
        ar: [
          "تحديد حجم الشبكة الأصلية وقناعها",
          "اختيار عدد البتات المستعارة",
          "حساب عدد الشبكات الفرعية وحجم كل منها",
          "تحديد عنوان الشبكة وعنوان البث لكل قسم",
          "منح الأجهزة العناوين الصالحة بين العنوانين المحجوزين",
        ],
        en: [
          "Identify the original network's size and mask",
          "Choose how many bits to borrow",
          "Compute the subnet count and each one's size",
          "Determine each subnet's network and broadcast addresses",
          "Assign devices the usable addresses between the two reserved ones",
        ],
      },
      explanation: {
        ar: "التقسيم عملية متدرجة: نفهم الأصل، نقرر الاستعارة، نحسب النتائج، نحدد الحدود، ثم نوزع العناوين الصالحة.",
        en: "Subnetting is stepwise: understand the original, decide the borrowing, compute the results, mark the boundaries, then assign usable addresses.",
      },
    },
    {
      id: "subnetting-q5",
      conceptId: "subnetting",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "CIDR", def: "ترميز يكتب طول البادئة بجوار العنوان مثل /26" },
          { term: "البتات المستعارة", def: "بتات من جزء المضيف تُضاف إلى جزء الشبكة" },
          { term: "عنوان الشبكة", def: "أول عنوان في القسم وبتات مضيفه أصفار" },
          { term: "عنوان البث", def: "آخر عنوان في القسم وبتات مضيفه آحاد" },
          { term: "VLSM", def: "أقنعة مختلفة الأطوال لأجزاء مختلفة من الشبكة" },
        ],
        en: [
          { term: "CIDR", def: "Notation writing the prefix length beside the address, e.g. /26" },
          { term: "Borrowed bits", def: "Bits moved from the host portion to the network portion" },
          { term: "Network address", def: "A subnet's first address with all host bits zero" },
          { term: "Broadcast address", def: "A subnet's last address with all host bits one" },
          { term: "VLSM", def: "Different mask lengths for different segments of one network" },
        ],
      },
      explanation: {
        ar: "كل مصطلح يصف مفصلًا من عملية التقسيم: الترميز، والاستعارة، والحدّان المحجوزان في كل قسم، وأخيرًا التنويع في أطوال الأقنعة.",
        en: "Each term marks a joint of the process: the notation, the borrowing, the two reserved boundary addresses, and finally varying mask lengths.",
      },
    },
  ],

  /* ---------------- router-switch ---------------- */
  "router-switch": [
    {
      id: "router-switch-q1",
      conceptId: "router-switch",
      type: "mcq",
      prompt: {
        ar: "في أي طبقة من نموذج OSI يعمل المبدِّل (Switch)؟",
        en: "At which OSI layer does the Switch operate?",
      },
      options: {
        ar: [
          "الطبقة الثانية — الإطار وعنوان MAC",
          "الطبقة الثالثة — الحزمة وعنوان IP",
          "الطبقة الأولى — الإشارة الكهربائية",
          "الطبقة الرابعة — المنافذ",
        ],
        en: [
          "Layer 2 — frames and MAC addresses",
          "Layer 3 — packets and IP addresses",
          "Layer 1 — electrical signals",
          "Layer 4 — ports",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "قراءة عناوين IP والمسارات بين الشبكات من مهام الموجِّه؛ المبدِّل يتعامل مع الإطار وعنوان MAC لا مع الحزمة.",
        "الإشارة الكهربائية وحدها لا تُظهر عنوانًا؛ عمل المبدِّل هو قراءة عنوان MAC داخل الإطار وتسليمه من المنفذ الصحيح.",
        "المنافذ وسيلة التسليم عند المبدِّل لا طبقة عمله؛ طبقته هي الثانية، حيث يقرأ عنوان MAC داخل الإطار.",
        ],
        en: [
        "",
        "Reading IP addresses and paths between networks is the router's job; the switch works on the frame and MAC address, not the packet.",
        "Electrical signals alone reveal no address; the switch's work is reading the MAC address inside the frame and delivering it out the right port.",
        "Ports are just how the switch delivers, not a layer it works at; it operates at Layer 2, reading the MAC address inside the frame.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المبدِّل جهاز طبقة ثانية: يقرأ عنوان MAC داخل الإطار ويسلّمه من المنفذ الصحيح؛ أما قراءة عناوين IP والمسارات بين الشبكات فمهمة الموجِّه.",
        en: "A switch is a Layer 2 device: it reads the MAC address inside a frame and delivers it out the right port; reading IP addresses and routing is the router's job.",
      },
    },
    {
      id: "router-switch-q2",
      conceptId: "router-switch",
      type: "mcq",
      prompt: {
        ar: "ماذا يحدث لرسالة البث (Broadcast) عند كل من المبدِّل والموجِّه؟",
        en: "What happens to a broadcast at the switch and the router respectively?",
      },
      options: {
        ar: [
          "يمررها المبدِّل إلى كل منافذه ويوقفها الموجِّه عند حدوده",
          "يوقفها المبدِّل ويمررها الموجِّه",
          "كلاهما يوقفها عند حدود الشبكة",
          "كلاهما يمررها إلى كل الأجهزة",
        ],
        en: [
          "The switch floods it to all its ports; the router stops it at its boundary",
          "The switch stops it; the router passes it on",
          "Both stop it at the network edge",
          "Both pass it to every device",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "المبدِّل يغرق منافذه بالبث ولا يوقفه لأنه لا يعرف وجهته؛ الذي يعزل نطاقات البث ويوقفه هو الموجِّه.",
        "الإيقاف ليس فعل المبدِّل؛ يغرق به كل منافذه لجهله بوجهته، والوقف عند الحدود شأن الموجِّه وحده.",
        "الموجِّه يعزل نطاقات البث ويوقفه عند حدوده، فلا يعبُر إلى الشبكة التالية أبدًا.",
        ],
        en: [
        "",
        "The switch floods its ports with the broadcast rather than stopping it, since it can't map it; the one isolating broadcast domains and stopping it is the router.",
        "Stopping is not the switch's act; it floods every port because it can't map it, and halting at the boundary is the router's role alone.",
        "The router isolates broadcast domains and stops the broadcast at its boundary, so it never crosses to the next network.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المبدِّل يغرق كل منافذه بالبث لأنه لا يعرف وجهته، أما الموجِّه فيعزل نطاقات البث؛ فالبث يتوقف عنده ولا يعبر الشبكة التالية.",
        en: "A switch floods broadcasts to all ports since it can't map them, while a router isolates broadcast domains; a broadcast stops at its edge.",
      },
    },
    {
      id: "router-switch-q3",
      conceptId: "router-switch",
      type: "mcq",
      prompt: {
        ar: "جهازكم يريد خادمًا خارج الشبكة المحلية — إلى أين تُسلَّم الحزمة أولًا؟",
        en: "Your device wants a server outside the local network — where is the packet handed first?",
      },
      options: {
        ar: [
          "إلى البوابة الافتراضية (Default Gateway)",
          "إلى الخادم مباشرة عبر المبدِّل",
          "إلى كل الأجهزة كرسالة بث",
          "إلى أقرب موجِّه في الإنترنت",
        ],
        en: [
          "To the Default Gateway",
          "Straight to the server through the switch",
          "To every device as a broadcast",
          "To the nearest internet router",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "خروج الوجهة عن الشبكة المحلية يعني أن التسليم يكون إلى البوابة الافتراضية — عنوان الموجِّه المحلي — لا عبر المبدِّل.",
        "الحزمة تُسلَّم إلى عنوان محدد هو البوابة الافتراضية — عنوان الموجِّه المحلي — لا تبث إلى كل الأجهزة.",
        "التسليم الأول يكون إلى البوابة الافتراضية — عنوان الموجِّه المحلي — لا إلى موجِّه بعيد في الإنترنت؛ ثم يختار جدول التوجيه الخطوة التالية.",
        ],
        en: [
        "",
        "The destination being outside the local network means the packet is handed to the default gateway — the router's local address — not sent through the switch.",
        "The packet is handed to one specific address — the default gateway, the router's local address — not broadcast to every device.",
        "The first handoff is the default gateway — the router's local address — not a distant internet router; its routing table then picks the next hop.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "حين تكون الوجهة خارج الشبكة، يسلّم الجهاز الحزمة إلى البوابة الافتراضية — عنوان الموجِّه المحلي — وهو الذي يقلّب في جدول التوجيه ويختار الخطوة التالية.",
        en: "When the destination lies outside, the device hands the packet to the default gateway — the router's local address — which consults its routing table for the next hop.",
      },
    },
    {
      id: "router-switch-q4",
      conceptId: "router-switch",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا منطق التعلم والتبليغ عند المبدِّل:",
        en: "Order the switch's learn-and-forward logic:",
      },
      items: {
        ar: [
          "وصول إطار إلى المبدِّل",
          "تسجيل عنوان MAC للمصدر مع منفذه في الجدول",
          "البحث عن عنوان الوجهة في جدول عناوين MAC",
          "إن وُجد المنفذ فالتسليم مباشرة إليه",
          "وإن لم يوجد فإغراق كل المنافذ الأخرى",
        ],
        en: [
          "A frame arrives at the switch",
          "The source MAC and its port are recorded in the table",
          "The MAC address table is searched for the destination",
          "If the port is found, delivery goes straight to it",
          "If not found, all other ports are flooded",
        ],
      },
      explanation: {
        ar: "هذا منطق المبدِّل كاملًا: سجّل ثم ابحث ثم سلّم أو أغرق — والجدول يمتلئ مع كل إطار حتى يكاد الإغراق يختفي.",
        en: "This is the switch's whole logic: record, search, then deliver or flood — the table fills with every frame until flooding nearly vanishes.",
      },
    },
    {
      id: "router-switch-q5",
      conceptId: "router-switch",
      type: "matching",
      prompt: {
        ar: "طابقوا كل جهاز أو جدول بدوره:",
        en: "Match each device or table to its role:",
      },
      pairs: {
        ar: [
          { term: "المبدِّل", def: "يبلّغ الإطارات داخل شبكة واحدة وفق MAC" },
          { term: "الموجِّه", def: "يمرر الحزم بين شبكات مختلفة وفق IP" },
          { term: "جدول عناوين MAC", def: "خريطة تربط كل عنوان بالمنفذ الذي رُصد عليه" },
          { term: "البوابة الافتراضية", def: "عنوان الموجِّه الذي تُسلَّم له الحزم الخارجية" },
          { term: "جدول التوجيه", def: "قائمة الشبكات التي يقلّب فيها الموجِّه لاختيار المسار" },
        ],
        en: [
          { term: "Switch", def: "Forwards frames within one network by MAC" },
          { term: "Router", def: "Forwards packets between different networks by IP" },
          { term: "MAC address table", def: "A map linking each address to the port it was seen on" },
          { term: "Default gateway", def: "The router address outbound packets are handed to" },
          { term: "Routing table", def: "The list of networks a router searches to pick a path" },
        ],
      },
      explanation: {
        ar: "الخمسة توزع الأدوار: المبدِّل وجدوله للداخل، والموجِّه وجدوله للخارج، والبوابة هي نقطة التسليم بين الداخل والخارج.",
        en: "The five split the roles: the switch and its table for inside, the router and its table for outside, with the gateway as the hand-off point.",
      },
    },
  ],

  /* ---------------- http-https ---------------- */
  "http-https": [
    {
      id: "http-https-q1",
      conceptId: "http-https",
      type: "mcq",
      prompt: {
        ar: "رمز الحالة 404 ينتمي إلى أي فئة وماذا يعني؟",
        en: "Status code 404 belongs to which class and what does it mean?",
      },
      options: {
        ar: [
          "4xx — خطأ من طرف العميل: العنوان غير موجود",
          "5xx — خطأ من الخادم الداخلي",
          "3xx — إعادة توجيه دائمة",
          "2xx — نجاح الطلب",
        ],
        en: [
          "4xx — a client-side error: address not found",
          "5xx — an internal server error",
          "3xx — a permanent redirect",
          "2xx — the request succeeded",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الـ 5xx مثل 500 مسؤوليتها على الخادم، بينما 404 خطأ في الطلب نفسه: العنوان المطلوب غير موجود.",
        "إعادة التوجيه ليست معنى 404؛ فهو من فئة 4xx يعني أن العنوان المطلوب غير موجود أصلًا.",
        "النجاح نقيض 404؛ فهو رمز خطأ يفيد بأن العنوان المطلوب غير موجود.",
        ],
        en: [
        "",
        "5xx errors like 500 are the server's fault, while 404 is a request error: the requested address doesn't exist.",
        "Redirecting is not what 404 means; it belongs to the 4xx class: the requested address doesn't exist at all.",
        "Success is the opposite of 404, which is an error code saying the requested address doesn't exist.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "فئة 4xx أخطاء الطلب نفسه و404 أشهرها: العنوان المطلوب غير موجود. أما 5xx مثل 500 فمسؤوليتها على الخادم.",
        en: "The 4xx class covers request errors, with 404 the most famous: the requested address doesn't exist. 5xx errors like 500 are the server's fault.",
      },
    },
    {
      id: "http-https-q2",
      conceptId: "http-https",
      type: "mcq",
      prompt: {
        ar: "ما الفرق الجوهري بين GET و POST؟",
        en: "What is the essential difference between GET and POST?",
      },
      options: {
        ar: [
          "GET يطلب بيانات دون تغييرها وPOST يرسل بيانات لمعالجتها",
          "GET أسرع دائمًا من POST في كل الشبكات",
          "POST يُستخدم للصور فقط",
          "لا فرق بينهما إلا في التسمية",
        ],
        en: [
          "GET requests data without changing it; POST submits data for processing",
          "GET is always faster than POST on every network",
          "POST is used only for images",
          "They differ in name only",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الفرق الجوهري في فعل الطلب لا في السرعة: GET يجلب المورد كما هو، وPOST يرسل بيانات لمعالجتها.",
        "دور POST أوسع من الصور: يرسل بيانات ليعالجها الخادم كتسجيل نموذج أو رفع ملف.",
        "الاختلاف في الفعل نفسه: GET يجلب موردًا دون تغييره، وPOST يرسل بيانات للمعالجة، فليس التسمية فقط.",
        ],
        en: [
        "",
        "The essential difference is the request's verb, not speed: GET fetches the resource unchanged, and POST submits data for processing.",
        "POST's role is broader than images: it submits data for the server to process, like a form signup or upload.",
        "The verbs themselves differ: GET fetches a resource unchanged and POST submits data for processing — it's not just the name.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الطريقة هي فعل الطلب: GET يجلب موردًا كما هو، وPOST يرسل بيانات ليعالجها الخادم كتسجيل نموذج أو رفع ملف.",
        en: "The method is the request's verb: GET fetches a resource unchanged, while POST submits data for the server to process, like a form signup or upload.",
      },
    },
    {
      id: "http-https-q3",
      conceptId: "http-https",
      type: "mcq",
      prompt: {
        ar: "ماذا يضيف حرف الـ S في HTTPS؟",
        en: "What does the S in HTTPS add?",
      },
      options: {
        ar: [
          "نقل HTTP داخل نفق TLS مشفَّر",
          "سرعة أكبر في تحميل الصفحات",
          "ضغطًا للبيانات المتبادلة",
          "نسخة مخزنة من الموقع",
        ],
        en: [
          "Carrying HTTP inside an encrypted TLS tunnel",
          "Faster page loading",
          "Compression of the exchanged data",
          "A cached copy of the site",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "حرف الـ S لا يعني سرعة أكبر؛ معناه تشفير TLS يحول دون أن يفهم أي وسيط على الطريق المحتوى.",
        "الضغط ليس مما يضيفه الـ S؛ وظيفته تشفير TLS يحمي المحتوى من أي وسيط على الطريق.",
        "تخزين نسخة من الموقع ليس مما يضيفه الـ S؛ بل تشفير TLS مع الموثوقية عبر شهادة الخادم.",
        ],
        en: [
        "",
        "The S doesn't mean faster loading; it means TLS encryption that keeps any intermediary on the path from reading the content.",
        "Compression is not what the S adds; its role is TLS encryption protecting the content from any intermediary on the path.",
        "Storing a copy of the site is not what the S adds; rather TLS encryption with authenticity via the server's certificate.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "HTTPS هو HTTP نفسه داخل تشفير TLS: لا يفهم أي وسيط على الطريق المحتوى، وتُضاف الموثوقية عبر شهادة الخادم.",
        en: "HTTPS is the same HTTP inside TLS encryption: no intermediary on the path can read it, and the server's certificate adds authenticity.",
      },
    },
    {
      id: "http-https-q4",
      conceptId: "http-https",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا دورة حياة الطلب والرد في HTTP:",
        en: "Order the HTTP request–response life cycle:",
      },
      items: {
        ar: [
          "يحدد المتصفح الطريقة والمسار — مثل GET /weather",
          "يضيف الترويسات التي تصف الطلب",
          "يُرسل الطلب إلى الخادم عبر الشبكة",
          "يفحص الخادم الطلب ويجهّز الرد",
          "يعيد رمز الحالة مع الترويسات والجسم",
        ],
        en: [
          "The browser sets the method and path — e.g. GET /weather",
          "Headers describing the request are added",
          "The request is sent to the server across the network",
          "The server inspects it and prepares the reply",
          "It returns a status code with headers and the body",
        ],
      },
      explanation: {
        ar: "حوار HTTP مرتب: طلب من فعل ومسار وترويسات، ثم رد من رمز حالة وترويسات وجسم — كل طرف يعرف شكل رسالته سلفًا.",
        en: "The HTTP dialogue is ordered: a request of verb, path, and headers, then a reply of status code, headers, and body — each side knows its message's shape.",
      },
    },
    {
      id: "http-https-q5",
      conceptId: "http-https",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "الطريقة (Method)", def: "فعل الطلب مثل GET وPOST" },
          { term: "رمز الحالة", def: "رقم من ثلاث خانات يلخص النتيجة مثل 200" },
          { term: "الترويسة (Header)", def: "مفتاح وقيمة يصفان الطلب أو الرد" },
          { term: "عديم الحالة (Stateless)", def: "كل طلب مستقل لا يتذكر ما قبله" },
          { term: "TLS", def: "طبقة التشفير التي تحوّل HTTP إلى HTTPS" },
        ],
        en: [
          { term: "Method", def: "The request's verb, e.g. GET and POST" },
          { term: "Status code", def: "A three-digit summary of the outcome, e.g. 200" },
          { term: "Header", def: "A key and value describing the request or response" },
          { term: "Stateless", def: "Every request stands alone, remembering nothing" },
          { term: "TLS", def: "The encryption layer turning HTTP into HTTPS" },
        ],
      },
      explanation: {
        ar: "هذه مفردات لغة الويب: الفعل يحدد الغاية، والرمز يلخص النتيجة، والترويسة تصف، وعديم الحالة يضمن الاستقلال، وTLS يؤمّن.",
        en: "These are the web language's words: the verb sets intent, the code summarizes, headers describe, statelessness keeps requests independent, TLS secures.",
      },
    },
  ],

  /* ---------------- tls ---------------- */
  tls: [
    {
      id: "tls-q1",
      conceptId: "tls",
      type: "mcq",
      prompt: {
        ar: "ما الوعود الثلاثة التي يحققها TLS دفعة واحدة؟",
        en: "Which three promises does TLS deliver at once?",
      },
      options: {
        ar: [
          "السرية والسلامة والموثوقية",
          "السرعة والضغط والتخزين المؤقت",
          "التوجيه والتبديل والترجمة",
          "الشهرة والتوسع والتكرار",
        ],
        en: [
          "Confidentiality, integrity, and authenticity",
          "Speed, compression, and caching",
          "Routing, switching, and translation",
          "Fame, scaling, and redundancy",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "مزايا أداء لا وعود هي السرعة والضغط والتخزين المؤقت؛ ما يحققه TLS إخفاء المحتوى عن العيون ومنع تعديله وإثبات هوية الطرف الآخر.",
        "التوجيه والتبديل والترجمة أعمال نقل وتحويل للبيانات، لا تخفي شيئًا عن العيون ولا تثبت هوية أحد عبر الشهادة.",
        "لا صلة للشهرة والتوسع والتكرار بمنع التعديل في الطريق ولا بالشهادة التي تثبت هوية الطرف الآخر.",
        ],
        en: [
        "",
        "Speed, compression, and caching are performance perks, not promises; what TLS delivers is hiding content from eyes, preventing tampering, and proving identity.",
        "None of routing, switching, or translation hides content from eyes or proves identity via the certificate — they only move and convert data.",
        "Fame, scaling, and redundancy have no link to preventing tampering in transit or to the certificate proving the other side's identity.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "يخفي TLS المحتوى عن العيون (سرية)، ويمنع تعديله في الطريق (سلامة)، ويثبت هوية الطرف الآخر عبر الشهادة (موثوقية).",
        en: "TLS hides content from eyes (confidentiality), prevents tampering in transit (integrity), and proves the other side's identity via the certificate.",
      },
    },
    {
      id: "tls-q2",
      conceptId: "tls",
      type: "mcq",
      prompt: {
        ar: "ما الذي يثبت للمتصفح أنه يخاطب الخادم الصحيح لا مقلّدًا؟",
        en: "What proves to the browser it is talking to the real server, not an impostor?",
      },
      options: {
        ar: [
          "الشهادة الرقمية الموقَّعة من جهة إصدار موثوقة",
          "سرعة الاستجابة من الخادم",
          "طول اسم النطاق",
          "عدد الترويسات في الرد",
        ],
        en: [
          "A digital certificate signed by a trusted certificate authority",
          "The server's response speed",
          "The domain name's length",
          "The number of headers in the reply",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "المقلّد قد يكون سريعًا أيضًا: سرعة الاستجابة أداء فقط، أما إثبات الهوية فبشهادة موقَّعة تربط النطاق بمفتاحه العام.",
        "لا أهمية لطول اسم النطاق بذاته؛ الثقة تأتي من سلسلة تنتهي عند جهة جذر مثبتة مسبقًا في المتصفح.",
        "عدد الترويسات وصف لشكل الرد، بلا توقيع يثبت الهوية وبلا ربط لاسم النطاق بمفتاحه العام.",
        ],
        en: [
        "",
        "An impostor can be just as fast: response speed is performance only, while identity is proven by a signed certificate binding the domain to its public key.",
        "A domain name's length proves nothing by itself; trust comes from a chain ending at a root preinstalled in the browser.",
        "The number of headers describes the reply's shape: no signature proving identity, no binding of the domain name to its public key.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الشهادة وثيقة موقَّعة تربط اسم النطاق بمفتاحه العام، وسلسلة الثقة تنتهي عند جهة جذر مثبتة مسبقًا في المتصفح — هكذا تثبت الهوية.",
        en: "A certificate binds the domain to its public key; its chain of trust ends at a root preinstalled in the browser — that's how identity is proven.",
      },
    },
    {
      id: "tls-q3",
      conceptId: "tls",
      type: "mcq",
      prompt: {
        ar: "كم جولة ذهاب وإياب تحتاج المصافحة القياسية في TLS 1.3؟",
        en: "How many round trips does the standard TLS 1.3 handshake need?",
      },
      options: {
        ar: ["جولة واحدة", "جولتان", "ثلاث جولات", "خمس جولات"],
        en: ["One round trip", "Two round trips", "Three round trips", "Five round trips"],
      },
      wrongWhy: {
        ar: [
        "",
        "جولتان هي كلفة TLS 1.2 التي اختصرتها TLS 1.3 إلى جولة واحدة.",
        "لا شيء في TLS 1.3 يكلّف ثلاث جولات؛ المصافحة القياسية جولة واحدة، و0-RTT استئناف للزوار العائدين لا مصافحة قياسية.",
        "حتى TLS 1.2 لم تكن سوى جولتين قبل الاختصار، فخمس جولات رقم بلا سند في المصافحة.",
        ],
        en: [
        "",
        "Two round trips are TLS 1.2's cost, which TLS 1.3 cut down to one.",
        "Nothing in TLS 1.3 costs three round trips: the standard handshake is one, and 0-RTT is resumption for returning visitors, not the standard handshake.",
        "Even TLS 1.2 was only two before the cut, so five round trips is a number with no basis in the handshake.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "TLS 1.3 (RFC 8446 عام 2018) اختصرت المصافحة إلى جولة واحدة بدل جولتين في TLS 1.2، وأضافت الاستئناس الفوري 0-RTT للزوار العائدين.",
        en: "TLS 1.3 (RFC 8446, 2018) cut the handshake to one round trip instead of TLS 1.2's two, adding instant 0-RTT resumption for returning visitors.",
      },
    },
    {
      id: "tls-q4",
      conceptId: "tls",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا خطوات مصافحة TLS 1.3:",
        en: "Order the TLS 1.3 handshake steps:",
      },
      items: {
        ar: [
          "يرسل العميل رسالة ClientHello بأطقم التشفير",
          "يرد الخادم بـServerHello واختيار الطقم",
          "يقدّم الخادم شهادته للمتصفح",
          "يستنتج الطرفان المفتاح المشترك عبر ECDHE",
          "تتبادل رسالتا Finished ويبدأ التشفير",
        ],
        en: [
          "The client sends ClientHello with its cipher suites",
          "The server replies with ServerHello and its chosen suite",
          "The server presents its certificate",
          "Both sides derive the shared key via ECDHE",
          "The Finished messages cross and encryption begins",
        ],
      },
      explanation: {
        ar: "المصافحة رقصة مرتبة: تحية العميل فاختيار الخادم فالشهادة فاستنتاج المفتاح فالتأكيد — وبعدها تبدأ البيانات الحقيقية.",
        en: "The handshake is an ordered dance: client greeting, server choice, certificate, key derivation, confirmation — and only then does real data flow.",
      },
    },
    {
      id: "tls-q5",
      conceptId: "tls",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "المصافحة (Handshake)", def: "تبادل الرسائل الافتتاحي لاتفاق الخوارزميات والمفاتيح" },
          { term: "الشهادة (Certificate)", def: "وثيقة موقَّعة تربط النطاق بمفتاحه العام" },
          { term: "ECDHE", def: "تبادل مفاتيح إيمائي دون إرسال المفتاح عبر الأسلاك" },
          { term: "التشفير المتماثل", def: "تشفير الجلسة السريع بمفتاح واحد بعد المصافحة" },
          { term: "السرية الأمامية", def: "بقاء الجلسات القديمة آمنة حتى لو سُرق المفتاح لاحقًا" },
        ],
        en: [
          { term: "Handshake", def: "The opening exchange agreeing algorithms and keys" },
          { term: "Certificate", def: "A signed document binding the domain to its public key" },
          { term: "ECDHE", def: "Ephemeral key exchange without sending the key on the wire" },
          { term: "Symmetric encryption", def: "Fast single-key session encryption after the handshake" },
          { term: "Forward secrecy", def: "Old sessions stay safe even if the key is stolen later" },
        ],
      },
      explanation: {
        ar: "مصطلحات TLS تصف رحلة الجلسة: افتتاح، فإثبات هوية، فتوليد مفتاح، فتشفير سريع، ثم ميزة تحمي الماضي كله.",
        en: "TLS's terms trace the session's journey: opening, identity proof, key birth, fast encryption, and a property protecting the entire past.",
      },
    },
  ],

  /* ---------------- firewall ---------------- */
  firewall: [
    {
      id: "firewall-q1",
      conceptId: "firewall",
      type: "mcq",
      prompt: {
        ar: "ما الفرق الجوهري بين الجدار ذي الحالة والعديم الحالة؟",
        en: "What is the essential difference between a stateful and a stateless firewall?",
      },
      options: {
        ar: [
          "ذو الحالة يتذكّر الاتصالات فيسمح بعودة الردود وحدها",
          "ذو الحالة أسرع دائمًا في كل الأحوال",
          "عديم الحالة يقرأ محتوى الحزم دائمًا",
          "لا فرق بينهما عمليًا",
        ],
        en: [
          "Stateful remembers connections, so it admits only the returning replies",
          "Stateful is always faster in every case",
          "Stateless always reads packet contents",
          "There is no practical difference",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "جوهر الفرق في الذاكرة لا السرعة: ذو الحالة يمسك جدول اتصالات، وعديم الحالة بلا ذاكرة.",
        "تعريف عديم الحالة هو الحكم على كل حزمة وحدها بلا ذاكرة — والفرق الجوهري في الذاكرة، لا في قراءة المحتوى.",
        "عمليًا الفرق واضح: ذو الحالة وحده من يسجّل الطلب الصادر ويممر رده وحده.",
        ],
        en: [
        "",
        "The essential difference is memory, not speed: stateful keeps a connection table, while stateless has no such memory.",
        "Stateless is defined as judging each packet alone with no memory — the essential difference is memory, not content reading.",
        "Practically the difference is clear: it is the stateful firewall that records the outbound request and lets only its reply back in.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الجدار ذو الحالة يمسك جدول اتصالات فيسجّل الطلب الصادر ويمرر رده وحده؛ أما عديم الحالة فيحكم على كل حزمة وحدها بلا ذاكرة.",
        en: "A stateful firewall keeps a connection table: it records the outbound request and lets only its reply back in; stateless judges each packet alone.",
      },
    },
    {
      id: "firewall-q2",
      conceptId: "firewall",
      type: "mcq",
      prompt: {
        ar: "ماذا تعني سياسة المنع الافتراضي (Default Deny)؟",
        en: "What does the Default Deny policy mean?",
      },
      options: {
        ar: [
          "حظر كل شيء إلا ما سمحت به قاعدة صريحة",
          "السماح بكل شيء إلا ما حظرته قاعدة",
          "حظر الأجهزة القديمة فقط",
          "إيقاف الإنترنت عن الشبكة كلها",
        ],
        en: [
          "Block everything unless an explicit rule permits it",
          "Allow everything unless a rule blocks it",
          "Block only old devices",
          "Shut the internet off for the whole network",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "هذه هي السياسة المعاكسة تمامًا؛ «اسمح للكل» أوسع ثغرة، والمنع الافتراضي لا يمر إلا المذكور صراحة.",
        "نطاق المنع الافتراضي الكل: حظر كل شيء إلا ما سمحت به قاعدة صريحة، فلا يقتصر على فئة كالأجهزة القديمة.",
        "ما تسمح به القاعدة الصريحة يمرّ؛ فالمنع الافتراضي ليس قطعًا تامًا للإنترنت عن الشبكة كلها.",
        ],
        en: [
        "",
        "This is the exact opposite policy: allow-all is the widest hole, whereas default deny passes only the explicitly listed.",
        "Default deny's scope is everything: block all except what an explicit rule permits, not just a subset like old devices.",
        "What an explicit rule permits still passes; default deny is not a total cut-off of the internet for the whole network.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المنع الافتراضي يقلب السؤال: لا يمر إلا المذكور صراحة، فتصغر القائمة البيضاء ويصبح الشذوذ واضحًا؛ وعكسه «اسمح للكل» أوسع ثغرة.",
        en: "Default deny flips the question: only the explicitly listed passes, keeping the whitelist short and anomalies visible; allow-all is the widest hole.",
      },
    },
    {
      id: "firewall-q3",
      conceptId: "firewall",
      type: "mcq",
      prompt: {
        ar: "السطر الأول يمنع المنفذ 443 والسطر الثاني يسمحه — حزمتانان على المنفذ 443 تصلان، فماذا يحدث؟",
        en: "Line 1 blocks port 443 and line 2 allows it — packets on port 443 arrive; what happens?",
      },
      options: {
        ar: [
          "تُرفض؛ لأن أول قاعدة مطابقة هي التي تحسم",
          "تُقبل؛ لأن السماح جاء بعدها",
          "تُحفظ حتى تُضاف قاعدة ثالثة",
          "تُطبَّق عليهما القاعدتان معًا",
        ],
        en: [
          "Denied; the first matching rule wins",
          "Allowed; the permit came later",
          "Held until a third rule is added",
          "Both rules apply simultaneously",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "مكان السماح في السطر الثاني لا ينفعه؛ أول تطابق يوقف البحث قبل الوصول إليه.",
        "لا انتظار لقاعدة ثالثة؛ أول تطابق يحسم النتيجة، والسطر الأول طابق الحزمتين فعلًا.",
        "قاعدة واحدة تحسم لا اثنتان؛ الفحص يتوقف عند أول تطابق فلا تُطبَّق القاعدتان معًا.",
        ],
        en: [
        "",
        "The permit's later position doesn't help: the first match ends the search before it is ever reached.",
        "No waiting for a third rule: the first match decides the result, and line 1 has already matched these packets.",
        "One rule decides, not two: checking stops at the first match, so the rules are never applied together.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "القواعد تُفحص بالترتيب من الأعلى وأول تطابق يوقف البحث؛ لذلك ترتيب القواعد قرار أمني لا تفصيل شكلي.",
        en: "Rules are checked top-down and the first match ends the search; that's why rule order is a security decision, not a cosmetic detail.",
      },
    },
    {
      id: "firewall-q4",
      conceptId: "firewall",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا دورة الحالة عند الجدار ذي الحالة:",
        en: "Order the stateful firewall's state cycle:",
      },
      items: {
        ar: [
          "يصدر طلب من جهاز داخلي نحو الإنترنت",
          "يسجّل الجدار الاتصال في جدول الاتصالات",
          "يعبر الطلب إلى الخارج",
          "يعود الرد من الإنترنت إلى البوابة",
          "يطابق الجدار الرد مع السجل فيسمح بمروره",
        ],
        en: [
          "An internal device issues a request toward the internet",
          "The firewall records the connection in its table",
          "The request crosses to the outside",
          "The reply returns from the internet to the gate",
          "The firewall matches the reply with its record and lets it pass",
        ],
      },
      explanation: {
        ar: "هذه دورة الحالة: خروج مسجَّل، فعبور، فرجوع متوقع يطابق السجل — والحزمة التي تدّعي الرد بلا سجل تُوقف عند العتبة.",
        en: "This is the stateful cycle: a recorded exit, the crossing, then an expected return matching the record — claimants without records are stopped.",
      },
    },
    {
      id: "firewall-q5",
      conceptId: "firewall",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "القاعدة (Rule)", def: "تعليمة سماح أو منع تطابق المصدر والوجهة والمنفذ" },
          { term: "عديم الحالة (Stateless)", def: "تصفية تحكم على كل حزمة بمعزل عن سابقاتها" },
          { term: "ذو حالة (Stateful)", def: "تصفية تتذكر الاتصالات فتسمح بردها" },
          { term: "المنع الافتراضي (Default Deny)", def: "حظر كل ما لم تنص قاعدة على السماح به" },
          { term: "الفحص العميق (DPI)", def: "قراءة محتوى الحزمة للتفريق بين التطبيقات" },
        ],
        en: [
          { term: "Rule", def: "An allow/deny instruction matching source, destination, and port" },
          { term: "Stateless", def: "Filtering that judges each packet in isolation" },
          { term: "Stateful", def: "Filtering that remembers connections and admits their replies" },
          { term: "Default deny", def: "Blocking whatever no rule explicitly permits" },
          { term: "Deep packet inspection", def: "Reading packet contents to tell applications apart" },
        ],
      },
      explanation: {
        ar: "الخمسة أدوات الحارس: القاعدة لغة القرار، والذاكرة تفرّق الجيلين، والمنع الافتراضي فلسفة، والفحص العميق عين على المحتوى.",
        en: "The five are the guard's tools: rules are the decision language, memory separates the generations, default deny is the philosophy, DPI is the eye.",
      },
    },
  ],

  /* ---------------- vpn ---------------- */
  vpn: [
    {
      id: "vpn-q1",
      conceptId: "vpn",
      type: "mcq",
      prompt: {
        ar: "ما الذي تعنيه التغليف (Encapsulation) في الشبكات الافتراضية الخاصة؟",
        en: "What does Encapsulation mean in VPNs?",
      },
      options: {
        ar: [
          "لفّ الحزمة الأصلية داخل حزمة خارجية وجهتها بوابة VPN",
          "ضغط الحزمة لتصغير حجمها",
          "تقسيم الحزمة إلى أجزاء أصغر",
          "حذف ترويسات الحزمة الأصلية",
        ],
        en: [
          "Wrapping the original packet inside an outer packet bound for the VPN gateway",
          "Compressing the packet to shrink it",
          "Splitting the packet into smaller pieces",
          "Deleting the original packet's headers",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "التغليف يضيف غلافًا جديدًا حول حزمتكم بعنوانها الداخلي ولا يقلّص حجمها؛ فهي تُفك كما هي عند البوابة.",
        "حزمتكم بعنوانها الداخلي تسافر كاملة داخل غلاف واحد وجهته البوابة، فلا تقسيم في التغليف.",
        "لا يُحذف شيء من الحزمة؛ الغلاف الخارجي يُلفّ حولها كما هي لكي تُفك عند البوابة وتكمل طريقها الداخلي.",
        ],
        en: [
        "",
        "Encapsulation adds a new wrapper around your packet with its internal address; it doesn't shrink it — the packet is unwrapped intact at the gateway.",
        "Your packet with its internal address travels whole inside one wrapper bound for the gateway — no splitting in encapsulation.",
        "Nothing is deleted from the packet; the outer wrapper is wrapped around it as it is, to be unwrapped at the gateway and continue its inward path.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التغليف جوهر النفق: حزمتكم بعنوانها الداخلي تسافر داخل غلاف جديد وجهته البوابة، فتُفك هناك وتواصل طريقها الداخلي.",
        en: "Encapsulation is the tunnel's heart: your packet with its internal address rides a new wrapper bound for the gateway, unwrapped there to continue inward.",
      },
    },
    {
      id: "vpn-q2",
      conceptId: "vpn",
      type: "mcq",
      prompt: {
        ar: "شركة تريد ربط فرع كامل بالمقر الرئيسي — أي نوع من الأنفاق يناسبها؟",
        en: "A company wants to link a whole branch to headquarters — which tunnel type fits?",
      },
      options: {
        ar: [
          "نفق بين المواقع (Site-to-Site)",
          "نفق الوصول البعيد (Remote Access)",
          "رسالة بث إلى كل الأجهزة",
          "لا يمكن ربط موقعين إلا بكابل",
        ],
        en: [
          "A Site-to-Site tunnel",
          "A Remote Access tunnel",
          "A broadcast to every device",
          "Two sites can only be linked by cable",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الوصول البعيد يخدم موظفًا متنقلًا واحدًا، أما ربط شبكتين كاملتين عبر بوابتيهما فهو دور النفق بين المواقع.",
        "الفرعان يعملان كشبكة واحدة عبر نفق يصل بوابتيهما؛ فالربط بين الشبكتين الكاملتين لا يتم بإرسال رسالة لكل الأجهزة.",
        "النفق بين المواقع يصل شبكتين كاملتين عبر بوابتيهما فيعمل الفرع والمقر كشبكة واحدة، دون كابل.",
        ],
        en: [
        "",
        "Remote access serves one traveling employee; joining two whole networks through their gateways is the site-to-site tunnel's job.",
        "The branches act as one network through a tunnel joining their two gateways — linking two whole networks is not done by messaging every device.",
        "A site-to-site tunnel joins the two whole networks through their gateways so the branch and headquarters act as one — no cable involved.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "النفق بين المواقع يصل شبكتين كاملتين عبر بوابتيهما فيعمل الفرعان كشبكة واحدة؛ أما الوصول البعيد فيخدم موظفًا متنقلًا واحدًا.",
        en: "A site-to-site tunnel joins two whole networks through their gateways so branches act as one; remote access serves one traveling employee.",
      },
    },
    {
      id: "vpn-q3",
      conceptId: "vpn",
      type: "mcq",
      prompt: {
        ar: "أي عبارة صحيحة بخصوص خصوصية الشبكات الافتراضية التجارية؟",
        en: "Which statement is true about commercial VPN privacy?",
      },
      options: {
        ar: [
          "التشفير يحميكم من عيون الطريق لكن مزود النفق يرى وجهتكم",
          "لا أحد إطلاقًا يستطيع رؤية وجهتكم ولو كان مزود النفق",
          "الشبكة الافتراضية تشفّر جهازكم بالكامل من الفيروسات",
          "الشبكة الافتراضية تزيد سرعة الاتصال دائمًا",
        ],
        en: [
          "Encryption shields you from the road's eyes, but the tunnel provider sees your destination",
          "No one at all can see your destination, not even the provider",
          "A VPN encrypts your whole device against viruses",
          "A VPN always increases connection speed",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "لا، يرى طرف النفق الآخر — المزود — وجهاتكم الحقيقية؛ فالثقة انتقلت إليه ولم تختفِ.",
        "التشفير هنا يخفي حركتكم عن مزودكم ونقطة الواي فاي، ولا يمتد إلى حماية جهازكم كله من الفيروسات.",
        "ليس دور النفق زيادة السرعة؛ مهمته أن يخفي حركتكم عن مزودكم ونقطة الواي فاي.",
        ],
        en: [
        "",
        "No — the tunnel's other end, the provider, sees your real destinations; trust moved to it and didn't vanish.",
        "Encryption here hides your traffic from your ISP and the hotspot; it doesn't extend to protecting your whole device from viruses.",
        "Increasing speed is not the tunnel's role; its job is to hide your traffic from your ISP and the hotspot.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "النقل المشفَّر يخفي حركتكم عن مزودكم ونقطة الواي فاي، لكن طرف النفق الآخر — المزود — يرى وجهاتكم الحقيقية؛ الثقة انتقلت ولم تختفِ.",
        en: "The tunnel hides your traffic from your ISP and the hotspot, but the tunnel's other end — the provider — sees your real destinations; trust moved.",
      },
    },
    {
      id: "vpn-q4",
      conceptId: "vpn",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا رحلة الحزمة عبر النفق:",
        en: "Order the packet's journey through the tunnel:",
      },
      items: {
        ar: [
          "يتصل جهازكم ببوابة VPN عبر الإنترنت العام",
          "تُغلَّف الحزمة الأصلية داخل غلاف مشفَّر",
          "يعبر الغلاف النفق نحو البوابة",
          "تنزع البوابة الغلاف وتفك التشفير",
          "تُمرَّر الحزمة الأصلية إلى الشبكة الداخلية",
        ],
        en: [
          "Your device connects to the VPN gateway across the public internet",
          "The original packet is sealed inside an encrypted wrapper",
          "The wrapper crosses the tunnel toward the gateway",
          "The gateway strips the wrapper and decrypts",
          "The original packet is forwarded onto the internal network",
        ],
      },
      explanation: {
        ar: "رحلة النفق من طرف إلى طرف: اتصال، فختم، فعبور مشفَّر، ففتح عند البوابة، فتسليم داخلي — والرد يعود بالمسار نفسه معكوسًا.",
        en: "The tunnel journey end to end: connect, seal, cross encrypted, unwrap at the gateway, deliver inside — and the reply takes the same path reversed.",
      },
    },
    {
      id: "vpn-q5",
      conceptId: "vpn",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "النفق (Tunnel)", def: "ممر مشفَّر تعبره الحزم عبر شبكة عامة" },
          { term: "التغليف (Encapsulation)", def: "لفّ الحزمة الأصلية بترويسات خارجية جديدة" },
          { term: "IPsec", def: "حزمة معايير كلاسيكية لتأمين الأنفاق في طبقة IP" },
          { term: "WireGuard", def: "بروتوكول أنفاق حديث بسيط دخل نواة لينكس عام 2020" },
          { term: "بوابة VPN", def: "الطرف الذي ينهي النفق ويمرر الحزم داخليًا" },
        ],
        en: [
          { term: "Tunnel", def: "An encrypted passage for packets across a public network" },
          { term: "Encapsulation", def: "Wrapping the original packet in new outer headers" },
          { term: "IPsec", def: "The classic standards suite securing tunnels at the IP layer" },
          { term: "WireGuard", def: "A modern minimal protocol, in the Linux kernel since 2020" },
          { term: "VPN gateway", def: "The endpoint that terminates the tunnel and forwards packets inward" },
        ],
      },
      explanation: {
        ar: "مصطلحات VPN ترسم مسار الحزمة: ممر، فختم، فبروتوكول الحماية — كلاسيكي أو حديث — وبوابة تنهي الرحلة وتفتح الداخل.",
        en: "VPN's terms draw the packet's path: a passage, a seal, a protection protocol — classic or modern — and a gateway that ends the journey.",
      },
    },
  ],
};
