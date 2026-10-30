/* ============================================================
   Quiz banks — flagship concepts. 5 questions each, bilingual, teaching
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
    wrongWhy: {
      ar: [
      "",
      "القيمة 256 تحتاج 9 بتات، بينما الثُمانية تُخزَّن في 8 بتات فقط.",
      "128 تدخل فعليًا في 8 بتات لكنها ليست أكبر رقم يمثله 8 بتات؛ الأقصى هو 11111111 = 255.",
      "يتجاوز 999 أقصى ما تمثله 8 بتات وهو 255، فلا يمكن تخزينه في ثُمانية واحدة.",
      ],
      en: [
      "",
      "256 would need 9 bits, while an octet is stored in only 8 bits.",
      "128 does fit in 8 bits but is not the largest 8-bit number; the maximum is 11111111 = 255.",
      "999 exceeds the most 8 bits can represent (255), so it cannot be stored in a single octet.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "التصفير هنا تجاوز الحد: صُفِّر جزء من الـ24 بت المخصصة للشبكة، والصحيح تصفير آخر 8 بتات (جزء المضيف) فقط.",
      "هذا هو العنوان الأصلي دون تغيير؛ جزء المضيف في آخر 8 بتات لم يُصفَّر.",
      "جزء المضيف هنا ضُبط على 255 بدلًا من تصفير آخر 8 بتات.",
      ],
      en: [
      "",
      "Zeroing went too far here: part of the 24-bit network portion was wiped, when only the last 8 bits (host portion) should be zeroed.",
      "That is the original address unchanged; the host portion in the last 8 bits was never zeroed.",
      "The host portion here is set to 255 instead of zeroing the last 8 bits.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "عنوان عام معروف لخادم DNS، وليس ضمن المدى الخاص 192.168.x.x المحجوز للشبكات المنزلية والمكتبية.",
      "ليست ضمن المدى الخاص 192.168.x.x؛ فهي من العناوين العامة المعروفة لخوادم DNS.",
      "المدى الخاص يقتصر على 192.168.x.x، وهذا من عناوين خوادم DNS العامة المعروفة أيضًا.",
      ],
      en: [
      "",
      "A well-known public DNS server address, not part of the private 192.168.x.x range reserved for home and office networks.",
      "Not within the private 192.168.x.x range; it is one of the well-known public DNS server addresses.",
      "The private range is only 192.168.x.x, and this is another well-known public DNS server address.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "الجذر لا يعرف العناوين النهائية أصلًا، فلا يملك ما يُجيب به؛ دوره الإحالة لا تقديم العنوان.",
      "حفظ الاستعلام للتحقق ليس من دور الجذر؛ دوره أن يحيل السائل إلى خادم النطاق الأعلى المسؤول عن الامتداد.",
      "لا رفض هنا؛ الخادم الجذري يُحيل السائل إلى خادم .com المسؤول عن الامتداد.",
      ],
      en: [
      "",
      "The root never knows final addresses, so it has nothing to answer with — its role is referral, not handing out an address.",
      "Storing the query for verification is not the root's role — it refers the asker to the TLD server responsible for the extension.",
      "No rejection happens here — the root server refers the asker to the .com server responsible for the extension.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "التشفير خارج عمل TTL تمامًا؛ وظيفته الوحيدة منح الإجابة المخزنة صلاحية مؤقتة.",
      "لا يضاعف TTL السرعة؛ دوره منح الإجابة صلاحية مؤقتة، وبعد انتهائها يجب إعادة الاستعلام.",
      "دور سجل TTL ليس التحويل؛ هو يمنح الإجابة المخزنة صلاحية مؤقتة، وبعد انتهائها يجب إعادة الاستعلام.",
      ],
      en: [
      "",
      "Encryption is entirely outside TTL's job — its sole role is granting the stored answer temporary validity.",
      "TTL does not double speed — its role is temporary validity for the answer, and once it expires the query must be repeated.",
      "Conversion is not the TTL record's role — it grants the stored answer temporary validity, and once that expires the query must be repeated.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "المشكلة في التوقيت لا في العنوان؛ الحزمة المُعاد إرسالها تصل بعد فوات لحظة سماعها فلا فائدة منها.",
      "الشبكة لا تحظر إعادة الإرسال؛ المانع فلسفي: الآنية أهم من الكمال، وحزمة صوت قديمة تصل متأخرة بلا قيمة.",
      "لا تقاسم أدوار مع بروتوكولات أخرى؛ UDP نفسه يتخلى عن إعادة الإرسال لأن حزمة صوت قديمة تصل بعد فوات أوان سماعها فلا معنى لها.",
      ],
      en: [
      "",
      "The issue is timing, not addressing — a retransmitted packet arrives after its listening moment, so it has no value.",
      "The network doesn't ban retransmission; the blocker is philosophical — liveness over completeness, and a stale voice packet arriving late has no value.",
      "It's not a division of labor with other protocols — UDP itself forgoes retransmission because a stale voice packet arriving after its listening moment is pointless.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "انتهاء المهلة ليس نهاية للاتصال؛ هو صمت مقصود غايته إعادة الإرسال بعد التأكد من الضياع.",
      "الحزم الجديدة لا تعالج الحزمة غير المُؤكَّدة؛ الصمت المقصود يسبق إعادة إرسال هذه الحزمة تحديدًا، لا إرسال بدائل عنها.",
      "المهلة انتظار محسوب يسبق إعادة الإرسال ضمن TCP نفسه، وليست إشارة إلى التحول إلى UDP.",
      ],
      en: [
      "",
      "The timeout isn't the end of the connection — it's deliberate silence whose purpose is retransmission once loss is confirmed.",
      "New packets don't fix the unacknowledged one — the deliberate silence precedes that packet's own retransmission, not the sending of substitutes.",
      "The timeout is calculated waiting before retransmission within TCP itself, not a signal to switch to UDP.",
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: "المهلة صمت مقصود يسبق إعادة الإرسال — انتظار محسوب حتى لا تُغرق الشبكة بالتكرار قبل التأكد من الضياع.",
      en: "The timeout is deliberate silence before retransmission — calculated waiting so the network isn't flooded before loss is confirmed.",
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
    wrongWhy: {
      ar: [
      "",
      "الإسناد عملية استبدال لا حساب: لا يُجمع شيء، فالقيمة القديمة 5 تُنسى ويشير الاسم x إلى 7.",
      "الاسم x موجود مسبقًا؛ الإسناد لا ينشئ متغيرًا جديدًا بل يعيد توجيهه إلى القيمة 7.",
      "إعادة إسناد قيمة جديدة إلى اسم موجود أمر مشروع تمامًا في بايثون، فيحدث الاستبدال بلا أي خطأ.",
      ],
      en: [
      "",
      "Assignment is replacement, not arithmetic — nothing gets added; the old 5 is simply forgotten and x now points to 7.",
      "The name x already exists; the assignment creates no new variable, it just repoints the same name to 7.",
      "Reassigning a new value to an existing name is perfectly legal in Python, so replacement happens with no error.",
      ],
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
    wrongWhy: {
      ar: [
      "",
      "متغيرات بايثون ملصقات لا صناديق؛ لا يُنسخ شيء، بل يُلصق الاسم b على الكائن نفسه الذي يشير إليه a.",
      "الإسناد يضيف اسمًا ثانيًا ولا يحذف شيئًا؛ يبقى a مرتبطًا بالكائن كما كان.",
      "b = a تقرأ قيمة a فقط ولا تعدِّلها؛ كل ما يحدث هو ربط اسم جديد بالكائن ذاته.",
      ],
      en: [
      "",
      "Python variables are tags, not boxes — nothing is copied; the name b is stuck onto the very object a already points to.",
      "Assignment adds a second name and deletes nothing — a stays bound to the object exactly as before.",
      "b = a only reads a's value and never modifies it; all that happens is binding a new name to that same object.",
      ],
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
  "py-variables": pyVariablesQuiz,
};

export function quizFor(conceptId: string): Q[] | undefined {
  return QUIZ_BANKS[conceptId];
}
