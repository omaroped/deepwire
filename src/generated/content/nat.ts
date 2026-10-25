/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept nat — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const nat: BilingualConcept = {
  "meta": {
    "id": "nat",
    "module": "networking",
    "phase": 2,
    "order": 1,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "ترجمة عناوين الشبكة NAT",
    "tagline": "عنوان واحد لآلاف الأجهزة",
    "overview": [
      "يملك عنوان IPv4 واحد نحو 4.3 مليار احتمال فقط، وقد نفد المخزون العالمي منه مطلع عام 2011 — بينما تتجاوز أجهزة العالم المتصلة اليوم عشرة مليارات جهاز. كيف إذن يعمل الإنترنت؟ الحل الذي حمل الشبكة على كتفيه عقودًا هو ترجمة عناوين الشبكة (NAT): آلية تجلس في موجِّه منزلكم وتطلب من كل الأجهزة الداخلية أن تتشارك عنوانًا عامًا واحدًا. تأخذ الأجهزة الداخلية عناوين خاصة (Private IP) من مدًى محجوز لا يُوجَّه عبر الإنترنت، ويتولى الموجِّه ترجمة هويتها عند كل عبور إلى الخارج.",
      "حدد المعيار RFC 1918 ثلاث قطاعات للعناوين الخاصة: 10.0.0.0/8 و 172.16.0.0/12 و 192.168.0.0/16، ولهذا يبدأ عنوان كل جهاز في بيوتنا تقريبًا بـ 192.168. حين تخرج حزمة من جهازكم، يستبدل الموجِّه عنوان المصدر الخاص بزوج من عنوانه العام ورقم منفذ جديد، ويسجل المقابلة في جدول الترجمة (Translation Table). وحين يعود الرد من الإنترنت يفتح الموجِّه جدوله ويعكس العملية: يرى رقم المنفذ الخارجي فيعيد الحزمة إلى الجهاز الداخلي الصحيح وعنوانه الخاص. هذا الأسلوب المسمى ترجمة المنافذ (PAT) هو ما يسمح لآلاف المحادثات المتزامنة بالمرور من عنوان عام واحد.",
      "منحت NAT العالم وقتًا ثمينًا لتجاوز أزمة العناوين، لكنها غيّرت طبيعة الإنترنت بطرق يلمسها الجميع: الاتصالات الواردة غير المطلوبة تُحجب تلقائيًا لأن الموجِّه لا يعرف لمن يوجّهها — وهذا حماية غير مقصودة لكنها مريحة. وهي تعني أيضًا أن استضافة خدمة في منزلكم — من خادم ألعاب إلى كاميرا تريدون الوصول إليها من الخارج — تحتاج قاعدة تمرير ثابت (Port Forwarding) تُدوَّن في الموجِّه. بل إن مزودات الخدمة أنفسهم صاروا يطبقون NAT على مستوى الشبكة (CGNAT) فيضعون مئات المشتركين خلف عنوان عام واحد — وهو ما يفسّر أحيانًا تغيّر عنوانكم الظاهر من موقع «ما هو عنواني» خلال الساعات."
    ],
    "analogy": {
      "title": "مقسم البناية التجارية",
      "text": "تخيَّلوا بناية تجارية فيها مئات الموظفين لكن لديها رقم هاتف واحد فقط. حين يُجري أحد الموظفين اتصالًا خارجيًا، تسجِّل عاملة المقسم في دفترها: «الخط الداخلي 14 اتصل بالرقم الفلاني الساعة العاشرة»، فيظهر للعالم الخارجي اتصال واحد صادر من رقم البناية. وحين يرد الطرف الآخر، تعود الموظفة إلى دفترها وتعرف فورًا أن هذا الرد يخص الخط الداخلي 14. أما إن حاول غريب الاتصال بالبناية طالبًا موظفًا لم يسجّل اتصالًا من قبل، فلن تجد له في الدفتر — ويُرفض الطلب ما لم تكن هناك تعليمات استقبال مكتوبة مسبقًا."
    },
    "keyTerms": [
      {
        "term": "NAT",
        "ar": "ترجمة عناوين الشبكة",
        "definition": "آلية يستبدل بها الموجِّه العناوين الداخلية الخاصة بعنوانه العام عند كل عبور إلى الإنترنت."
      },
      {
        "term": "Private IP",
        "ar": "العنوان الخاص",
        "definition": "عنوان من مدى RFC 1918 مثل 192.168.x.x يعمل داخل الشبكة المحلية ولا يُوجَّه عبر الإنترنت."
      },
      {
        "term": "Public IP",
        "ar": "العنوان العام",
        "definition": "عنوان فريد عالميًا تمنحه مزودات الخدمة، وهو الوحيد الذي يراه الإنترنت."
      },
      {
        "term": "PAT",
        "ar": "ترجمة المنافذ",
        "definition": "صيغة NAT تفرِّق بين الأجهزة المتشاركة بأرقام منافذ مختلفة على العنوان العام نفسه."
      },
      {
        "term": "Translation Table",
        "ar": "جدول الترجمة",
        "definition": "سجل الموجِّه الذي يقابل كل محادثة داخلية بمنفذ خارجي لإعادة توجيه الردود."
      },
      {
        "term": "Port Forwarding",
        "ar": "التمرير الثابت",
        "definition": "قاعدة تُدوَّن في الموجِّه لتوجيه حزم واردة معينة إلى جهاز ومنفذ داخليين محددين."
      }
    ],
    "realWorld": [
      "أعلنت هيئة IANA نفاد مخزونها من عناوين IPv4 في 3 فبراير 2011، فصارت NAT و CGNAT وسيلة العالم للاستمرار حتى ينضج الانتقال إلى IPv6.",
      "ملايين المنازل حول العالم تستخدم العنوان 192.168.1.1 صفحةً لإدارة موجِّهها، ولا يقع أي تعارض لأن NAT يعزل كل شبكة محلية عن غيرها.",
      "مشغلو شبكات الجوال وكثير من مزودي الإنترنت يضعون مئات المشتركين خلف عنوان عام واحد بتقنية CGNAT، حتى إن العنوان الذي يظهر لكم قد يتغير خلال اليوم نفسه."
    ]
  },
  "en": {
    "title": "Network Address Translation (NAT)",
    "tagline": "One address for thousands of devices",
    "overview": [
      "A single IPv4 address offers only about 4.3 billion possibilities, and the world's global pool ran dry in early 2011 — yet connected devices now number over ten billion. How does the internet still work? The solution that carried the network on its shoulders for decades is Network Address Translation (NAT): a mechanism living in your home router that asks every internal device to share one public address. The internal devices take Private IPs from reserved ranges that are never routed across the internet, and the router translates their identity at every crossing to the outside.",
      "The RFC 1918 standard defines three private blocks: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 — which is why nearly every home device's address begins with 192.168. When a packet leaves your device, the router swaps the private source address for a pair of its own public address plus a new port number, and records the pairing in its Translation Table. When the reply comes back, the router opens its table and reverses the operation: it sees the external port number and returns the packet to the correct internal device and its private address. This technique, called Port Address Translation (PAT), is what lets thousands of simultaneous conversations pass through a single public address.",
      "NAT bought the world precious time to work past the address shortage, but it reshaped the internet in ways everyone touches: unsolicited inbound connections are blocked automatically because the router wouldn't know whom to deliver them to — an accidental yet comfortable form of protection. It also means hosting a service at home — a game server, a camera you want to reach from outside — requires a Port Forwarding rule written into the router. Even ISPs themselves now run network-level NAT (CGNAT), placing hundreds of subscribers behind a single public address — which is why the address a \"what is my IP\" site shows you can change from hour to hour."
    ],
    "analogy": {
      "title": "The office-building switchboard",
      "text": "Picture an office building with hundreds of employees but only one telephone number. Whenever an employee places an outside call, the switchboard operator writes in her ledger: \"extension 14 called that number at ten o'clock\" — so the outside world sees a single call from the building's number. When the other side calls back, the operator opens her ledger and knows instantly that this reply belongs to extension 14. But if a stranger phones the building asking for an employee who never placed a call, the ledger holds no entry for him — and the request is refused unless written reception instructions exist."
    },
    "keyTerms": [
      {
        "term": "NAT",
        "ar": "Network address translation",
        "definition": "The mechanism by which a router swaps internal private addresses for its own public address on every crossing to the internet."
      },
      {
        "term": "Private IP",
        "ar": "Private IP",
        "definition": "An address from an RFC 1918 block like 192.168.x.x that works inside the local network and is never routed across the internet."
      },
      {
        "term": "Public IP",
        "ar": "Public IP",
        "definition": "A globally unique address granted by ISPs — the only one the internet ever sees."
      },
      {
        "term": "PAT",
        "ar": "Port address translation",
        "definition": "The NAT flavor that distinguishes sharing devices by different port numbers on the same public address."
      },
      {
        "term": "Translation Table",
        "ar": "Translation table",
        "definition": "The router's ledger mapping each internal conversation to an external port so replies find their way back."
      },
      {
        "term": "Port Forwarding",
        "ar": "Port forwarding",
        "definition": "A rule written into the router that directs certain inbound packets to a specific internal device and port."
      }
    ],
    "realWorld": [
      "IANA announced the exhaustion of its IPv4 pool on February 3, 2011 — NAT and CGNAT became the world's way of carrying on until the IPv6 transition matures.",
      "Millions of homes worldwide use 192.168.1.1 as their router's admin page, and no conflict ever occurs because NAT isolates each local network from the rest.",
      "Mobile carriers and many ISPs place hundreds of subscribers behind one public address using CGNAT — so the address the outside world sees you under can change within the same day."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "one",
        "title": "عنوان عام واحد فقط",
        "narration": "ثلاثة أجهزة في البيت تطلب الإنترنت في اللحظة نفسها — الحاسوب المحمول والهاتف وجهاز الألعاب — لكن مزود الخدمة منح البوابة عنوانًا عامًا واحدًا فقط: 203.0.113.7. كل ما يعبر إلى العالم الخارجي سيحمل هذه الهوية وحدها، فيلزم حيلة ذكية تفرِّق بين الثلاثة.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "الداخل كله خاص",
        "narration": "خلف الجدران تأخذ الأجهزة عناوين خاصة من مدى 192.168.0.0/16 لا يُوجَّه عبر الإنترنت. وكل حزمة صادرة تحمل هوية كاملة: ip ومنفذ src — الحاسوب المحمول 192.168.1.10 بمنفذ 51034، والهاتف 192.168.1.20 بمنفذ 52880، وجهاز الألعاب 192.168.1.30 بمنفذ 49152. العالم الخارجي لن يرى شيئًا من هذا كله.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "لحظة الترجمة",
        "narration": "حزمة الحاسوب المحمول تبلغ البوابة فيُعاد كتابة الرأس حقلًا حقلًا: src يتغير من 192.168.1.10:51034 إلى 203.0.113.7:40001، وdst يبقى عنوان الخادم كما هو. وفي اللحظة نفسها يكتب جدول الترجمة سطره الأول: 40001 → 192.168.1.10:51034، ثم تضيف حزمة الهاتف السطر الثاني بمنفذ 40002، وحزمة جهاز الألعاب الثالث بمنفذ 40003 — ثلاثة أجهزة خلف عنوان واحد، والمنافذ هي التي تفرّق بينها: هذا هو PAT.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "الرد يجد صاحبه",
        "narration": "الرد عاد من الخادم حاملًا dst = 203.0.113.7:40002 — فأي جهاز من الثلاثة يخص؟ العنوان وحده لا يجيب، فالثلاثة يتشاركونه. يفتح الموجِّه جدوله ويطبق المقابلة العكسية: السطر الثاني يقول 40002 → 192.168.1.20:52880، فيُعاد كتابة dst إلى هوية الهاتف الخاصة وتعبر الحزمة إلى الداخل صاحبةً مكانها. المنفذ هو الفيصل.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "بوابة لا تُفتح من الخارج",
        "narration": "حزمة غريبة تصل من الإنترنت سائلةً عن منفذ 40007 — لا سطر لها في جدول الترجمة، فلا مقابلة عكسية تسمّي صاحبها، وترتد عند البوابة. هذه طبيعة NAT المزدوجة: ما لم تبدأ محادثته من الداخل لا يعبر — حماية تلقائية من جهة، وحاجز يعني أن استضافة خدمة في منزلكم تحتاج قاعدة تمرير ثابت Port Forwarding تكتبونها بأيديكم.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "Only one public address",
        "narration": "Three devices at home ask for the internet at the same instant — the laptop, the phone, the game console — yet the ISP granted the gateway a single public address: 203.0.113.7. Everything crossing to the outside will carry that one identity, so a clever trick is needed to tell the three apart.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "Inside, everything is private",
        "narration": "Behind the walls the devices take private addresses from the 192.168.0.0/16 block, never routed across the internet. Every outbound packet carries a full identity: an ip plus a src port — the laptop 192.168.1.10 on port 51034, the phone 192.168.1.20 on port 52880, the console 192.168.1.30 on port 49152. The outside world sees none of this.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "The moment of translation",
        "narration": "The laptop's packet reaches the gateway and the header is rewritten field by field: src changes from 192.168.1.10:51034 to 203.0.113.7:40001, while dst keeps the server's address untouched. In the same instant the translation table writes its first row: 40001 → 192.168.1.10:51034; the phone's packet adds row two on port 40002 and the console's row three on port 40003 — three devices behind one address, told apart by ports: that is PAT.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "The reply finds its owner",
        "narration": "The reply returns from the server carrying dst = 203.0.113.7:40002 — which of the three owns it? The address alone cannot say, for all three share it. The router opens its table and applies the inverse lookup: row two reads 40002 → 192.168.1.20:52880 — dst is rewritten to the phone's private identity and the packet crosses inside to its rightful owner. The port is the disambiguator.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "A gate that won't open from outside",
        "narration": "A strange packet arrives from the internet asking for port 40007 — it has no row in the translation table, no inverse lookup to name an owner, so it bounces off the gateway. That is NAT's double nature: nothing crosses unless its conversation began inside — automatic protection on one hand, and a barrier meaning a home-hosted service needs a Port Forwarding rule you write by hand.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "ثلاث حزم صادرة — من الحاسوب المحمول والهاتف وجهاز الألعاب — تعيد البوابة كتابة src حقولها إلى 203.0.113.7 بمنافذ 40001 و40002 و40003، ويتكوّن جدول الترجمة سطرًا فوق سطر؛ وردود عائدة يوزعها البحث العكسي وفق سطور الجدول على أجهزتها الصحيحة، والحزم بلا سطر ترتد عند البوابة.",
    "en": "Three outbound packets — from the laptop, the phone and the console — have their src rewritten at the gateway to 203.0.113.7 on ports 40001, 40002 and 40003 while the translation table forms row upon row; returning replies are handed out by the inverse lookup, row by row, to their rightful devices, and packets with no row bounce off the gate."
  },
  "motionIdeas": [
    {
      "id": "nat-translate",
      "ar": "الحزمة تعبر البوابة فيُستبدل حقل المصدر ويُضاء سطرها في جدول الترجمة",
      "en": "the packet crosses the gateway, its src field rewrites, and its table row lights",
      "steps": [
        2
      ]
    },
    {
      "id": "chip-swap",
      "ar": "رقعتا الترويسة قبل الترجمة وبعدها — الحقل الذي يتغير هو المصدر وحده",
      "en": "the header chips before and after the rewrite — src is the field that changes",
      "steps": []
    },
    {
      "id": "gateway-pulse",
      "ar": "نبض البوابة عند لحظة الترجمة والرد",
      "en": "the gateway's pulse at the rewrite and the reply",
      "steps": []
    },
    {
      "id": "caption-beats",
      "ar": "شرائح الشرح الثلاث تتبع نبضات الدورة الواحدة",
      "en": "the three caption beats ride the one clock",
      "steps": []
    }
  ]
};
