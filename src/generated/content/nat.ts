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
        "narration": "الفكرة: عنوان IPv4 عام مورد محدود، فيمنح المزود البيت عنوانًا واحدًا فقط تتشاركه كل الأجهزة: على المسرح ثلاثة أجهزة تطلب الإنترنت في اللحظة نفسها — الحاسوب المحمول والهاتف وجهاز الألعاب — والبوابة لا تملك إلا العنوان العام ⁦203.0.113.7⁩. مثال بالأرقام: 3 أجهزة وعنوان عام واحد، أي 3 ÷ 1؛ أما العناوين الممكنة في IPv4 كله فهي 2 أس 32 أي ⁦4294967296⁩، وهذا لا يكفي لأن يملك كل جهاز في الأرض عنوانًا عامًا. خطأ شائع: أن لكل جهاز في البيت عنوانًا عامًا خاصًا به — لا؛ المزود يمنح البوابة عنوانًا واحدًا، وكل ما يخرج يحمل هويته وحدها. في الواقع: حين تفتحون موقعًا يعرض «عنواني على الإنترنت» تروا عنوان البوابة، لا عنوان جهازكم.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "الداخل كله خاص",
        "narration": "الفكرة: خلف البوابة تأخذ الأجهزة عناوين خاصة، وكل حزمة صادرة تحمل عنوان ومنفذ مصدر: على المسرح الحاسوب المحمول ⁦192.168.1.10⁩ بمنفذ ⁦51034⁩، والهاتف ⁦192.168.1.20⁩ بمنفذ ⁦52880⁩، وجهاز الألعاب ⁦192.168.1.30⁩ بمنفذ ⁦49152⁩. مثال بالأرقام: المدى الخاص ⁦192.168.0.0/16⁩ يتسع 65536 عنوانًا (2 أس 16)، ومنافذ الأجهزة الثلاثة مختلفة، كلها من ⁦49152⁩ فما فوق. خطأ شائع: أن العنوان الخاص فريد في العالم — لا؛ ملايين البيوت تستخدم ⁦192.168.1.10⁩ نفسه، ولا يتعارض لأن أحدًا خارج البيت لا يراه. في الواقع: العناوين الخاصة ثلاثة نطاقات المحجوزة للشبكات الخاصة: ⁦10.0.0.0/8⁩ و⁦172.16.0.0/12⁩ و⁦192.168.0.0/16⁩.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "لحظة الترجمة",
        "narration": "الفكرة: عند البوابة يُعاد كتابة المصدر ويُقيَّد في جدول الترجمة سطر يتذكره، وبهذا تتشارك ثلاثة أجهزة عنوانًا واحدًا وتفرّق بينها المنافذ، وهذا هو PAT: على المسرح يتغير مصدر حزمة الحاسوب المحمول فقط، ويُكتب سطر جديد في الجدول مع كل حزمة. مثال بالأرقام: المصدر ⁦192.168.1.10:51034⁩ يصير ⁦203.0.113.7:40001⁩ والوجهة ⁦93.184.216.34:443⁩ لا تتغير، وتتبعها السطور ⁦40002⁩ للهاتف و⁦40003⁩ لجهاز الألعاب: 3 حزم و3 سطور. خطأ شائع: أن البوابة تغيّر عنوان الوجهة — لا؛ في الاتجاه الصادر تغيّر المصدر وحده. في الواقع: على لينكس يعرض الأمر ⁦conntrack -L⁩ جدولًا شبيهًا، ولكل عنوان عام عشرات الآلاف من المنافذ يمكن توزيعها على الأجهزة.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "الرد يجد صاحبه",
        "narration": "الفكرة: العنوان وحده لا يكفي لتوزيع الرد لأن الأجهزة الثلاثة تتشاركه، فيقرأ الموجِّه الجدول في الاتجاه المعاكس ويعيد كتابة الوجهة: على المسرح ردود تعود إلى ⁦203.0.113.7⁩ ويبحث كل رد عن سطره، وسطر مضيء يقود إلى صاحبه. مثال بالأرقام: رد وجهته ⁦203.0.113.7:40002⁩ يقابل السطر الثاني ⁦40002 → 192.168.1.20:52880⁩، فتصير وجهته ⁦192.168.1.20:52880⁩ ويدخل إلى الهاتف؛ وهكذا 3 ردود في 3 سطور بلا خطأ. خطأ شائع: أن العنوان العام يكفي لمعرفة صاحب الرد — لا؛ ثلاثة أجهزة تشترك فيه، والمنفذ هو الفيصل. في الواقع: يمسح الموجِّه السطر بعد مدة خمول، فلا يبقى الجدول ممتلئًا بمحادثات قديمة.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "بوابة لا تُفتح من الخارج",
        "narration": "الفكرة: الحزمة التي لم تبدأ محادثتها من الداخل لا سطر لها في الجدول، فلا يعرف الموجِّه لمن يسلّمها وترتد عند البوابة: على المسرح حزمة غريبة غير مطلوبة تطرق المنفذ ⁦51400⁩، ولا مقابلة له في الجدول، فترتد. مثال بالأرقام: الجدول فيه 3 سطور فقط هي ⁦40001⁩ و⁦40002⁩ و⁦40003⁩، والمنفذ ⁦51400⁩ لا يطابق أيًّا منها. خطأ شائع: أن NAT جدار ناري كامل — لا؛ منع غير المطلوب أثر جانبي لطريقة عمله، وليس ضمانًا للأمان. في الواقع: من يستضيف خدمة في بيته يضيف قاعدة تمرير منفذ ⁦Port Forwarding⁩ يدويًا، أو يطلبها جهازه تلقائيًا عبر ⁦UPnP⁩. سؤال سريع: ردٌّ وجهته ⁦203.0.113.7:40003⁩ — كيف يعرف الموجِّه صاحبه؟ أ) من العنوان العام وحده ب) من المنفذ ⁦40003⁩ عبر سطر الجدول ج) من عنوان الخادم. الجواب: ب — السطر الثالث يقول ⁦40003 → 192.168.1.30:49152⁩ فيدخل إلى جهاز الألعاب.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "Only one public address",
        "narration": "The idea: a public IPv4 address is a scarce resource, so the ISP gives a home a single address that all its devices share: on stage three devices ask for the internet in the same instant — the laptop, the phone and the game console — while the gateway holds only the public address ⁦203.0.113.7⁩. Worked example: 3 devices and one public address, that is 3 ÷ 1; all of IPv4 has 2 to the power 32, that is ⁦4294967296⁩ addresses, which is not enough for every device on Earth to have a public one. Common mistake: that every device in the home has its own public address — no; the ISP gives the gateway one address and everything leaving carries that identity alone. In real life: open a site that shows \"my address on the internet\" and you see the gateway's address, not your device's.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "Inside, everything is private",
        "narration": "The idea: behind the gateway the devices take private addresses, and every outbound packet carries a source address and port: on stage the laptop ⁦192.168.1.10⁩ on port ⁦51034⁩, the phone ⁦192.168.1.20⁩ on port ⁦52880⁩ and the console ⁦192.168.1.30⁩ on port ⁦49152⁩. Worked example: the private block ⁦192.168.0.0/16⁩ holds 65536 addresses (2 to the power 16), and the three devices use three different ports, all ⁦49152⁩ or above. Common mistake: that a private address is unique worldwide — no; millions of homes use the very same ⁦192.168.1.10⁩, and it never clashes because nobody outside the home sees it. In real life: the private ranges are three blocks reserved for private networks: ⁦10.0.0.0/8⁩, ⁦172.16.0.0/12⁩ and ⁦192.168.0.0/16⁩.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "The moment of translation",
        "narration": "The idea: at the gateway the source is rewritten and a row is recorded in the translation table so it can be remembered, so three devices share one address and ports tell them apart — that is PAT: on stage the laptop's packet has only its source changed, and a new table row is written with each packet. Worked example: the source ⁦192.168.1.10:51034⁩ becomes ⁦203.0.113.7:40001⁩ while the destination ⁦93.184.216.34:443⁩ does not change, followed by the rows ⁦40002⁩ for the phone and ⁦40003⁩ for the console: 3 packets and 3 rows. Common mistake: that the gateway changes the destination address — no; on the outbound leg it changes the source alone. In real life: on Linux the command ⁦conntrack -L⁩ lists a similar table, and each public address has tens of thousands of ports that can be shared out among devices.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "The reply finds its owner",
        "narration": "The idea: the address alone cannot route the reply because all three devices share it, so the router reads the table in reverse and rewrites the destination: on stage replies come back to ⁦203.0.113.7⁩ and each looks for its row, with a lit row leading to its owner. Worked example: a reply addressed to ⁦203.0.113.7:40002⁩ matches row two, ⁦40002 → 192.168.1.20:52880⁩, so its destination becomes ⁦192.168.1.20:52880⁩ and it enters to the phone; in all, 3 replies through 3 rows with no error. Common mistake: that the public address is enough to know the reply's owner — no; three devices share it, and the port is the disambiguator. In real life: the router deletes a row after a period of inactivity, so the table does not fill with stale conversations.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "A gate that won't open from outside",
        "narration": "The idea: a packet whose conversation did not begin inside has no row in the table, so the router does not know who to hand it to and it bounces off the gateway: on stage an unsolicited stranger packet knocks on port ⁦51400⁩, which has no counterpart in the table, so it bounces. Worked example: the table holds only 3 rows, ⁦40001⁩, ⁦40002⁩ and ⁦40003⁩, and port ⁦51400⁩ matches none of them. Common mistake: that NAT is a full firewall — no; blocking the unrequested is a side effect of how it works, not a security guarantee. In real life: anyone hosting a service at home adds a ⁦Port Forwarding⁩ rule by hand, or has their device request one automatically through ⁦UPnP⁩. Quick check: a reply addressed to ⁦203.0.113.7:40003⁩ — how does the router know its owner? a) from the public address alone b) from port ⁦40003⁩ through the table row c) from the server's address. Answer: b — row three reads ⁦40003 → 192.168.1.30:49152⁩, so it enters to the console.",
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
