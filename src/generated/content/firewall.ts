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
        "narration": "أمامكم الشبكة الداخلية يسارًا والإنترنت يمينًا، وبينهما بوابة واحدة عليها جدار الحماية. لاحظوا: كل الطرق بين النصفين تمر من هنا — لا طريق آخر، وهذا شرط عمل الجدار.",
        "duration": 10
      },
      {
        "id": "rules",
        "title": "قائمة القواعد",
        "narration": "حزمة تصل الآن إلى البوابة فتُعرَض على القواعد من الأعلى: السطر الأول يمنع المنفذ 23، والسطر الثاني يسمح بالمنفذ 443 — حزمتنا على المنفذ 443، فالقاعدة الثانية تطابقها أولًا وتَمُر. القواعد تُفحص بالترتيب، وأول تطابق يحسم.",
        "duration": 12
      },
      {
        "id": "stateless",
        "title": "الحارس الناسي",
        "narration": "هذا جدار عديم الحالة: طلب خرج من الشبكة، ثم عاد رده — لكن الجدار لا يتذكر الطلب، فالرد غريب في نظره ويُوقف. لاحظوا المشكلة أمامكم: كل حزمة تُحكم عليها وحدها بلا سياق، والرد المشروع يعامَل كمتسلل.",
        "duration": 12
      },
      {
        "id": "stateful",
        "title": "الحارس الذي يتذكّر",
        "narration": "الآن جدول الاتصالات يظهر فوق البوابة: الطلب الخارج سُجّل فيه برقم تعريفه. حين يعود الرد يطابق الجدار رقمه مع الدفتر فيعبر فورًا — أما حزمة غريبة تدّعي أنها رد وليست في الدفتر، فتُوقف عند العتبة.",
        "duration": 12
      },
      {
        "id": "default",
        "title": "المنع الافتراضي",
        "narration": "المشهد الأخير يعرض الفلسفة الاحترافية: كل شيء ممنوع افتراضيًا، والقائمة البيضاء القصيرة تفتح ما يحتاجه العمل فقط. راقبوا اللوحة — كل حزمة بلا قاعدة صريحة تسقط في سلّة المنع، والاستثناءات وحدها تمر.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "wall",
        "title": "The guard at the gate",
        "narration": "Before you lies the internal network on the left and the internet on the right, with a single gate between them where the firewall stands. Notice: every route between the two halves passes through here — there is no other path, and that is the firewall's working condition.",
        "duration": 10
      },
      {
        "id": "rules",
        "title": "The rules list",
        "narration": "A packet reaches the gate now and is matched against the rules from the top: line one blocks port 23, line two allows port 443 — this packet is on port 443, so the second rule matches first and it passes. Rules are examined in order, and the first match decides.",
        "duration": 12
      },
      {
        "id": "stateless",
        "title": "The forgetful guard",
        "narration": "This is a stateless firewall: a request left the network, its reply returned — but the firewall doesn't remember the request, so the reply looks like a stranger and is stopped. Watch the problem unfold: every packet is judged alone without context, and a legitimate reply is treated as an intruder.",
        "duration": 12
      },
      {
        "id": "stateful",
        "title": "The guard who remembers",
        "narration": "Now a connection table appears above the gate: the outbound request was recorded in it with its identifier. When the reply returns, the firewall matches its number against the ledger and it passes instantly — while a strange packet claiming to be a reply, absent from the ledger, is stopped at the threshold.",
        "duration": 12
      },
      {
        "id": "default",
        "title": "Deny by default",
        "narration": "The final scene shows the professional philosophy: everything is denied by default, and only a short whitelist opens exactly what work needs. Watch the panel — every packet without an explicit rule falls into the deny bin, and exceptions alone pass.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "حزم تطرق بوابة جدار الحماية فتُفحص على القواعد، جدول الاتصالات يتوهج مع كل رد يعبر، والممنوع يتساقط في سلّة المنع.",
    "en": "Packets knock at the firewall gate and are checked against the rules, the connection table glows with each passing reply, and denied packets tumble into the block bin."
  }
};
