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
        "narration": "المنزل أمامكم: أجهزة كثيرة تشتاق إلى الإنترنت — حاسوب وهاتف وتلفاز ذكي — لكن مزود الخدمة منح الموجِّه عنوانًا عامًا واحدًا فقط. لاحظوا بطاقة العنوان الوحيدة المعلقة عند البوابة.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "الداخل كله خاص",
        "narration": "خلف الجدران تأخذ الأجهزة عناوين خاصة تبدأ بـ 192.168 — انظروا كيف تختفي هذه العناوين تمامًا عند البوابة. العالم الخارجي لا يرى منها شيئًا؛ ما يعبر إلى الخارج هو هوية الموجِّه وحده.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "لحظة الترجمة",
        "narration": "حزمة من الحاسوب تبلغ البوابة الآن: يُحجب عنوان المصدر 192.168.1.10 وتُكتب فوقه هوية الموجِّه العامة مع منفذ جديد رقمه 40001. وفي اللحظة نفسها يقيد الجدول المقابلة: المنفذ 40001 يعني محادثة الحاسوب.",
        "duration": 13
      },
      {
        "id": "return",
        "title": "الرد يجد صاحبه",
        "narration": "الرد عاد من الإنترنت إلى المنفذ 40001. يفتح الموجِّه جدول الترجمة، يجد المقابلة، ويعكس العملية: تعبر الحزمة إلى الداخل وهي تحمل عنوان الحاسوب الأصلي من جديد. أربعة أجهزة طلبت في آنٍ واحد، وكل رد وصل إلى صاحبه دون خطأ.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "بوابة لا تُفتح من الخارج",
        "narration": "حزمة غريبة تصل من الإنترنت دون أن يطلبها أحد — لا وجود لها في الجدول، فترتد عند البوابة. هذه سمة NAT المزدوجة: حماية تلقائية من جهة، وحاجز يعني أن استضافة خدمة منزلية تحتاج قاعدة تمرير ثابت تكتبونها بأيديكم.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "Only one public address",
        "narration": "Here is the home: many devices eager for the internet — a computer, a phone, a smart TV — yet the ISP granted the router a single public address. Note the lone address card hanging at the gateway.",
        "duration": 10
      },
      {
        "id": "inside",
        "title": "Inside, everything is private",
        "narration": "Behind the walls the devices hold private addresses starting with 192.168 — watch how these addresses vanish entirely at the gateway. The outside world sees none of them; what crosses outward is the router's identity alone.",
        "duration": 11
      },
      {
        "id": "translate",
        "title": "The moment of translation",
        "narration": "A packet from the computer reaches the gateway now: the source address 192.168.1.10 is masked, and the router's public identity with fresh port 40001 is written over it. In the same instant the table records the pairing: port 40001 means the computer's conversation.",
        "duration": 13
      },
      {
        "id": "return",
        "title": "The reply finds its owner",
        "narration": "The reply has come back from the internet to port 40001. The router opens the translation table, finds the pairing, and reverses the operation: the packet crosses inside carrying the computer's original address again. Four devices requested at once, and every reply reached its owner without error.",
        "duration": 12
      },
      {
        "id": "walls",
        "title": "A gate that won't open from outside",
        "narration": "A strange packet arrives from the internet that nobody requested — it has no entry in the table, so it bounces off the gateway. That is NAT's double nature: automatic protection on one hand, and a barrier meaning a home-hosted service needs a port forwarding rule you write by hand.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "حزم صادرة تتبدل هويتها عند بوابة NAT ويسجلها جدول الترجمة، وردود عائدة توزَّع على أجهزة المنزل وفق سطور الجدول، والحزم الغريبة ترتد عند البوابة.",
    "en": "Outbound packets change identity at the NAT gateway while the translation table records them; returning replies fan out to the home's devices by table rows, and stranger packets bounce off the gate."
  }
};
