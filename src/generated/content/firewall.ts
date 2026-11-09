/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept firewall — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const firewall: BilingualConcept = {
  "meta": {
    "id": "firewall",
    "module": "networking",
    "phase": 3,
    "order": 4,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "جدار الحماية",
    "tagline": "حارس نقاط العبور",
    "overview": [
      "بين شبكتكم الداخلية والعالم الخارجي يقف حارس لا ينام: جدار الحماية (Firewall)، وكل حزمة تريد العبور تعرض عليه بطاقتها — عنوان المصدر والوجهة والمنفذ والبروتوكول — فيقابلها بقائمة القواعد (Rules) سطرًا سطرًا: اسمح أو امنع. القوة ليست في الرفض وحده بل في الانتقائية الدقيقة: يمرَّر العمل من مكاتبكم إلى المواقع، ويوقف محاولات الاتصال الغريبة التي لم يطلبها أحد. ويعمل هذا الحارس في موضعين: جدار محيطي عند حافة الشبكة، وجدار مضيف (Host Firewall) يعمل داخل كل جهاز على حدة.",
      "وللجدران النارية جيلان يُفرَّق بينهما سؤال واحد: هل يتذكّر الحارس ما سبق؟ الجدار عديم الحالة (Stateless) يحكم على كل حزمة معزولة بذاتها: سؤال «من أين وإلى أين وبأي منفذ؟» جوابه قاعدة صريحة وإلا فالمنع، وهو سريع وبسيط لكنه أعمى عن السياق. أما الجدار ذو الحالة (Stateful) فيمسك دفتر اتصالات (Connection Table): حين تخرج من جهازكم طلبات إلى موقع، يسجّلها فيسمح للرد وحده بالعودة، ويوقف كل حزمة تدّعي أنها «رد» وليست في الدفتر. هذه الذاكرة الصغيرة هي الفرق بين فتح الباب عشوائيًا وفتحه لمن خرج منه قبل قليل.",
      "الفلسفة الاحترافية تُسمى المنع الافتراضي (Default Deny): كل شيء ممنوع إلا ما أُذن له صراحة، فيكون الشذوذ واضحًا والقائمة قصيرة. وقد تطورت الجدران إلى جيل يعرف التطبيقات: الفحص العميق (Deep Packet Inspection) ينظر داخل الحمولة لا الترويسة فقط، فيفرّق بين مكالمة صوتية وتحميل ملف على المنفذ نفسه، ويضمّ عادة نظام منع تسلل يوقف الهجمات لحظة رصدها. اليوم لا يكاد جهاز أو سحابة تخلو من جدار: مجموعات أمان AWS، وقواعد iptables في لينكس، وجدار ويندوز المدمج — كلها الحارس نفسه بثياب مختلفة."
    ],
    "analogy": {
      "title": "بوّاب الأعراس ودفتر الضيوف",
      "text": "تخيلوا بوّاب قاعة أفراح يمسك قائمة الأسماء: كل داخل يُقابل بالقائمة، فمن وُجد اسمه دخل، ومن لم يوجد اعتُذر له مهما ألحّ. الجدار عديم الحالة هو البوّاب الذي يفحص الدعوة في كل مرة، حتى لو خرجتم لالتقاط أنفاسكم وعتم داخل دقيقتين. أما الجدار ذو الحالة فهو البوّاب الذكي الذي سجّلكم عند الدخول الأول: خرجتم؟ يدوّن ذلك فتعودون بإيماءة دون فحص جديد — لكن الغريب الذي لم يدخل قبلكم يُوقف عند الباب مهما ادّعى أنه ضيف عائد."
    },
    "keyTerms": [
      {
        "term": "Rule",
        "ar": "القاعدة",
        "definition": "تعليمة سماح أو منع تطابق الحزم وفق المصدر والوجهة والمنفذ والبروتوكول."
      },
      {
        "term": "Stateless",
        "ar": "عديم الحالة",
        "definition": "تصفية تحكم على كل حزمة بمعزل عما قبلها دون أي ذاكرة للاتصالات."
      },
      {
        "term": "Stateful",
        "ar": "ذو حالة",
        "definition": "تصفية تتعقب حالات الاتصالات فتسمح بعودة الردود على ما سمح بخروجه."
      },
      {
        "term": "Default Deny",
        "ar": "المنع الافتراضي",
        "definition": "سياسة حظر كل شيء إلا ما نصّت قاعدة صريحة على السماح به."
      },
      {
        "term": "Connection Table",
        "ar": "جدول الاتصالات",
        "definition": "سجل يحفظ فيه الجدار ذو الحالة كل اتصال جارٍ وحالته."
      },
      {
        "term": "Deep Packet Inspection",
        "ar": "الفحص العميق للحزم",
        "definition": "قراءة محتوى الحزمة لا ترويستها فقط، للتفريق بين التطبيقات وكشف الهجمات."
      }
    ],
    "realWorld": [
      "دودة Morris في نوفمبر 1988 أصابت نحو ستة آلاف حاسوب من أصل ستين ألفًا كانت هي شبكة الإنترنت كلها يومها، وصدمتها دفعت صناعة الجدران النارية قدمًا؛ وظهر أول جدار تجاري من DEC عام 1992.",
      "مجموعات الأمان في سحابة AWS جدران ذات حالة بالكامل: إذا سمحتم لحزمكم بالخروج إلى منفذ ما، عاد الرد تلقائيًا دون قاعدة إضافية.",
      "جدار حماية ويندوز مدمج في النظام منذ سنوات، لكنه لم يُفعَّل افتراضيًا إلا مع التحديث SP2 لنظام ويندوز XP عام 2004 بعد موجة فيروسات واسعة."
    ]
  },
  "en": {
    "title": "Firewall",
    "tagline": "Guardian of the crossing points",
    "overview": [
      "Between your internal network and the outside world stands a guard that never sleeps: the Firewall, and every packet wanting to cross must show it its card — source address, destination, port, and protocol — which it matches against the list of Rules line by line: allow, or deny. The power lies not in rejection alone but in fine selectivity: work traffic flows from your offices to websites, while strange connection attempts nobody asked for are stopped cold. This guard serves in two positions: a perimeter firewall at the network's edge, and a Host Firewall running inside each device individually.",
      "Firewalls come in two generations separated by a single question: does the guard remember what came before? A Stateless firewall judges every packet in isolation: the question 'from where, to where, on which port?' must find an explicit rule or it is denied — fast and simple, but blind to context. A Stateful firewall keeps a Connection Table: when your device sends requests to a site, it records them, so the reply alone is allowed back in, while any packet claiming to be a 'reply' absent from the ledger is stopped. That tiny memory is the difference between opening a door at random and opening it for someone who just stepped out.",
      "The professional philosophy is called Default Deny: everything is forbidden except what is explicitly permitted, keeping anomalies visible and the list short. Firewalls have since evolved into a generation that knows applications: Deep Packet Inspection looks inside the payload, not just the header, telling a voice call from a file download on the same port, and usually bundles an intrusion-prevention system that halts attacks the moment they are spotted. Today scarcely a device or cloud lacks a firewall: AWS security groups, Linux iptables rules, and the built-in Windows Firewall — the same guard in different uniforms."
    ],
    "analogy": {
      "title": "The wedding doorman and the guest ledger",
      "text": "Picture the doorman of a wedding hall holding the guest list: every arrival is matched against it — found, you enter; not found, you are politely turned away no matter how insistently you ask. A stateless firewall is the doorman who checks the invitation every single time, even if you only stepped out for air two minutes ago. A stateful firewall is the smart doorman who registered you at first entry: you stepped out? He notes it, and you return with a nod and no fresh inspection — while a stranger who never entered with you is stopped at the gate no matter how loudly he claims to be a returning guest."
    },
    "keyTerms": [
      {
        "term": "Rule",
        "ar": "Rule",
        "definition": "An allow or deny instruction matching packets by source, destination, port, and protocol."
      },
      {
        "term": "Stateless",
        "ar": "Stateless",
        "definition": "Filtering that judges each packet in isolation, with no memory of connections."
      },
      {
        "term": "Stateful",
        "ar": "Stateful",
        "definition": "Filtering that tracks connection states, permitting replies to what it allowed out."
      },
      {
        "term": "Default Deny",
        "ar": "Default deny",
        "definition": "The policy of blocking everything unless a rule explicitly allows it."
      },
      {
        "term": "Connection Table",
        "ar": "Connection table",
        "definition": "The state ledger in which a stateful firewall records every live connection and its state."
      },
      {
        "term": "Deep Packet Inspection",
        "ar": "Deep packet inspection",
        "definition": "Reading the packet's payload, not just its header, to distinguish applications and catch attacks."
      }
    ],
    "realWorld": [
      "The Morris worm of November 1988 infected roughly six thousand of the sixty thousand computers that made up the entire internet, and the shock pushed the firewall industry forward; DEC shipped the first commercial firewall in 1992.",
      "Security groups in the AWS cloud are fully stateful firewalls: if you allow your packets out to a port, the reply flows back automatically without an extra rule.",
      "Windows has shipped a built-in firewall for years, but it only became enabled by default with Windows XP's SP2 update in 2004, after a broad wave of worms."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "wall",
        "title": "الحارس عند البوابة",
        "narration": "الفكرة: الجدار حارس واحد عند المعبر الوحيد بين الشبكة الداخلية والإنترنت، فلا يحكم إلا على ما يمر من عنده: على المسرح ثلاثة أجهزة (حاسوب ولابتوب وهاتف) تتجمع أسلاكها الثلاثة عند بوابة واحدة تقود إلى الإنترنت. مثال بالأرقام: 3 أجهزة و3 أسلاك و1 بوابة، ومسار واحد فقط إلى الخارج — لو وُجد مسار ثانٍ لا يمر بالجدار لفقد الجدار قيمته. خطأ شائع: أن الجدار يحمي من كل خطر داخل الشبكة — لا؛ الحزمة بين جهازين داخليين لا تعبر البوابة أصلًا فلا يراها. في الواقع: موجِّه منزلكم يؤدي دور هذه البوابة، وفي لينكس يقوم بالعمل نفسه ⁦nftables⁩ أو ⁦iptables⁩.",
        "duration": 10
      },
      {
        "id": "rules",
        "title": "قائمة القواعد",
        "narration": "الفكرة: يفحص الجدار القواعد من الأعلى إلى الأسفل ويقف عند أول قاعدة تطابق: على المسرح حزمة على المنفذ 443 تُعرض على قائمة سطرها الأول يمنع المنفذ 23 وسطرها الثاني يسمح بالمنفذ 443، وسهم يهبط سطرًا بعد سطر. مثال بالأرقام: القاعدة 1 تسأل: هل المنفذ 23؟ الجواب لا، 443 ≠ 23 فلا تطابق؛ القاعدة 2 تسأل: هل هو 443؟ نعم، فتمر الحزمة بعد فحص قاعدتين فقط، ولا يُنظر إلى السطر الثالث. خطأ شائع: أن ترتيب القواعد لا يهم — لو وُضعت قاعدة «اسمح للجميع» في السطر 1 لمرّت حزمة المنفذ 23 أيضًا، لأن أول تطابق يحسم. في الواقع: المنفذ 23 للبروتوكول ⁦Telnet⁩ الذي يرسل كلماته بلا تشفير فيُمنع عادةً، والمنفذ 443 لـ ⁦HTTPS⁩.",
        "duration": 12
      },
      {
        "id": "stateless",
        "title": "الحارس الناسي",
        "narration": "الفكرة: الجدار عديم الحالة يحكم على كل حزمة وحدها دون ذاكرة، فلا يعرف أن هذا الرد جواب لطلب خرج قبل لحظات: على المسرح طلب أخضر ⁦192.168.1.20:52113 → 93.184.216.34:443⁩ يخرج من اللابتوب بسلام، ثم يعود الرد الأحمر المتقطع ⁦93.184.216.34:443 → 192.168.1.20:52113⁩ فيُوقف عند الجدار بعلامة ×. مثال بالأرقام: الرد يعود إلى منفذ مؤقت يختاره اللابتوب من المدى ⁦49152–65535⁩ الذي توصي به ⁦IANA⁩، وهو 16384 منفذًا؛ والجدار الناسي لا يعرف أيها فُتح، فلكي يمرر الردود يُضطر إلى فتح الـ 16384 كلها. خطأ شائع: أن إيقاف الرد خلل في الجدار — لا؛ هو يعمل كما صُمم، فالعيب في غياب الذاكرة لا في القاعدة. خطأ شائع آخر: أن العلاج فتح كل المنافذ الواردة — هذا يفتح الباب للمتسللين كما يفتحه للردود. في الواقع: كثير من قوائم التحكم بالوصول ⁦ACL⁩ على الموجِّهات عديمة الحالة، ولهذا تحتاج قاعدة عودة صريحة.",
        "duration": 12
      },
      {
        "id": "stateful",
        "title": "الحارس الذي يتذكّر",
        "narration": "الفكرة: الجدار ذو الحالة يدوّن كل طلب خارج في جدول اتصالات، فيعرف الرد الأصيل من الدخيل: على المسرح صف أخضر في الجدول يقول ⁦conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP⁩، والرد الذي يطابقه يعبر، أما الرد المزعوم ذو العلامة الكهرمانية فيُوقف عند العتبة. مثال بالأرقام: صف واحد في الجدول يكفي لإجازة رد واحد؛ وعلى المسرح يمر 1 ويُوقف 1 من أصل ردّين عائدين. خطأ شائع: أن الجدار ذا الحالة يثق بكل حزمة تدّعي أنها رد — لا؛ يطابقها مع صف في الجدول، وما لا صف له يُوقف. خطأ شائع آخر: أن الصف يبقى إلى الأبد — لا؛ ينتهي بمهلة ثم يُمحى. في الواقع: الجدول الحقيقي يحفظ خمسة حقول لكل اتصال: عنوان المصدر ومنفذه وعنوان الوجهة ومنفذها والبروتوكول، وفي لينكس يديره ⁦conntrack⁩.",
        "duration": 12
      },
      {
        "id": "default",
        "title": "المنع الافتراضي",
        "narration": "الفكرة: السياسة المحترفة هي المنع افتراضيًا: كل شيء ممنوع، وقائمة بيضاء قصيرة تفتح ما يحتاجه العمل فقط: على المسرح قائمة تضم ⁦:443⁩ و⁦:53⁩ فوق البوابة، وثلاث حزم تصل — واحدة تمر واثنتان تسقطان في سلة المنع. مثال بالأرقام: من أصل 65535 منفذًا تُفتح الاثنان 443 و53 فقط، فيبقى 65533 منفذًا مغلقًا؛ والحزم الثلاث :443 تمر و:80 و:23 تسقط، أي حزمة واحدة من ثلاث. خطأ شائع: أن حزمة :80 سقطت لأنها خطيرة — لا؛ سقطت لأنها ليست في القائمة، وكل ما لم يُسمح به صراحةً يُمنع دون سؤال عن نيته. خطأ شائع آخر: أن المنع الافتراضي يعطّل الشبكة — لا؛ القائمة تفتح ما يلزم، وكل جديد يُضاف بقاعدة مقصودة. في الواقع: الأمر ⁦ufw default deny incoming⁩ في لينكس يفعل هذا بسطر واحد. سؤال سريع: القائمة البيضاء فيها ⁦:443⁩ و⁦:53⁩ فقط، ووصلت حزمة على المنفذ 8080 — ما مصيرها؟ أ) تمر لأنها تشبه 80 ب) تسقط في سلة المنع ج) تمر لأنه لا قاعدة تمنعها. الجواب: ب — لا قاعدة تسمح بـ 8080 صراحةً، والأصل المنع.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "wall",
        "title": "The guard at the gate",
        "narration": "The idea: the firewall is one guard at the only crossing between the internal network and the internet, so it judges only what passes by it: on stage three devices (a PC, a laptop and a phone) whose three wires converge on one gate leading to the internet. Worked example: 3 devices, 3 wires, 1 gate, and a single route to the outside — if a second route existed that bypassed the firewall, the firewall would lose its value. Common mistake: that the firewall protects against every danger inside the network — no; a packet between two internal devices never crosses the gate, so the firewall never sees it. In real life: your home router plays the part of this gate, and on Linux nftables or iptables does the same job.",
        "duration": 10
      },
      {
        "id": "rules",
        "title": "The rules list",
        "narration": "The idea: the firewall checks rules from top to bottom and stops at the first one that matches: on stage a packet on port 443 meets a list whose first line denies port 23 and whose second line allows port 443, with an arrow descending line by line. Worked example: rule 1 asks: is the port 23? No, 443 ≠ 23, so no match; rule 2 asks: is it 443? Yes, so the packet passes after checking just 2 rules, and the third line is never looked at. Common mistake: that the order of rules does not matter — had an \"allow everyone\" rule sat on line 1, a port-23 packet would pass too, because the first match decides. In real life: port 23 belongs to Telnet, which sends its words unencrypted and is therefore usually blocked, and port 443 is for HTTPS.",
        "duration": 12
      },
      {
        "id": "stateless",
        "title": "The forgetful guard",
        "narration": "The idea: a stateless firewall judges every packet alone, with no memory, so it does not know this reply answers a request that left moments ago: on stage a green request 192.168.1.20:52113 → 93.184.216.34:443 leaves the laptop safely, then the dashed red reply returns and is stopped at the wall with a cross. Worked example: the reply comes back to an ephemeral port the laptop picked from the range 49152–65535 that IANA recommends, which is 16384 ports; the forgetful firewall cannot know which one was opened, so to let replies in it would have to open all 16384. Common mistake: that stopping the reply is a bug in the firewall — no; it works as designed, and the flaw is the missing memory, not the rule. Another common mistake: that the cure is to open every inbound port — that opens the door to intruders as much as to replies. In real life: many ACLs on routers are stateless, which is why they need an explicit return rule.",
        "duration": 12
      },
      {
        "id": "stateful",
        "title": "The guard who remembers",
        "narration": "The idea: a stateful firewall writes every outbound request into a connection table, so it can tell a genuine reply from an intruder: on stage a green row in the table reads conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP, the reply that matches it crosses, while the amber fake reply is stopped at the threshold. Worked example: one row in the table is enough to admit one reply; on stage 1 passes and 1 is stopped out of 2 returning replies. Common mistake: that a stateful firewall trusts any packet claiming to be a reply — no; it matches it against a row in the table, and what has no row is stopped. Another common mistake: that the row stays forever — no; it expires after a timeout and is erased. In real life: the real table keeps five fields per connection: source address and port, destination address and port, and the protocol, and on Linux conntrack manages it.",
        "duration": 12
      },
      {
        "id": "default",
        "title": "Deny by default",
        "narration": "The idea: the professional policy is deny by default: everything is forbidden, and a short whitelist opens only what work needs: on stage a list holding :443 and :53 above the gate, and three packets arrive — one passes and two fall into the deny bin. Worked example: of 65535 ports only the two, 443 and 53, are opened, leaving 65533 closed; of the three packets :443 passes and :80 and :23 fall, i.e. one packet out of three. Common mistake: that the :80 packet fell because it is dangerous — no; it fell because it is not on the list, and whatever is not explicitly allowed is denied without asking its intent. Another common mistake: that deny-by-default disables the network — no; the list opens what is needed, and each new need is added by a deliberate rule. In real life: the command ufw default deny incoming on Linux does this in one line. Quick check: the whitelist holds only :443 and :53, and a packet arrives on port 8080 — what happens to it? A) it passes because it resembles 80 B) it falls into the deny bin C) it passes because no rule blocks it. Answer: B — no rule explicitly allows 8080, and the default is deny.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "حزم تطرق بوابة جدار الحماية فتُفحص على القواعد، جدول الاتصالات يتوهج مع كل رد يعبر، والممنوع يتساقط في سلّة المنع.",
    "en": "Packets knock at the firewall gate and are checked against the rules, the connection table glows with each passing reply, and denied packets tumble into the block bin."
  }
};
