/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dns — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const dns: BilingualConcept = {
  "meta": {
    "id": "dns",
    "module": "networking",
    "phase": 1,
    "order": 2,
    "minutes": 7,
    "difficulty": 1
  },
  "ar": {
    "title": "نظام أسماء النطاقات DNS",
    "tagline": "دفتر عناوين الإنترنت",
    "overview": [
      "حين تكتبون example.com في المتصفح وتضغطون Enter، تبدأ خلف الكواليس واحدة من أكثر الرحلات إثارة في الإنترنت: لا يعرف جهازكم — ولا أي موجِّه في الطريق — ما الذي يقصده هذا الاسم أصلًا. الشبكة تفهم العناوين الرقمية فقط، فلابد من مترجم فوري يحوِّل الأسماء التي يحفظها البشر إلى عناوين IP التي تفهمها الأجهزة. هذا المترجم هو نظام أسماء النطاقات (DNS)، وهو يُنجز المهمة كاملةً في أجزاء من الثانية قبل أن يظهر أول بكسل من الصفحة.",
      "يعمل DNS كسلسلة من الأسئلة المتتالية: يسأل محلِّلكم المحلي (Resolver) — وغالبًا هو موجِّه المنزل أو مزود الخدمة — خادمًا جذريًا (Root Server) لا يعرف العنوان النهائي لكنه يعرف من يسأل دائمًا، فيحيله إلى خادم النطاق الأعلى (.com)، الذي يحيله بدوره إلى الخادم المرجعي (Authoritative Server) المالك الفعلي للسجل. هناك يجد السؤال جوابه النهائي: سجل من نوع A يربط example.com بعنوانه 93.184.216.34، فتتسلق الإجابة السلسلة كلها عائدةً إلى المتصفح.",
      "لكل رحلة بهذا الحجم ثمن، ولذلك يعتمد DNS على الذاكرة المؤقتة (Cache): يحتفظ المحلِّل — بل والمتصفح نفسه — بالإجابات لمدة يحددها سجل TTL، فأي زيارة ثانية للاسم نفسه خلال هذه المدة تُجاب فورًا من الذاكرة دون قرب السلسلة. هذا التوازن بين الدقة والسرعة هو ما يجعل الإنترنت قابلًا للاستخدام: مليارات الاستعلامات يوميًا، أغلبها لا يغادر أبدًا أقرب ذاكرة مؤقتة."
    ],
    "analogy": {
      "title": "الاستعلام عن رقم هاتف",
      "text": "تذكَّروا الوقت الذي كنتم تسألون فيه دليل الهاتف عن رقم صديق: لا تحفظون الأرقام بل الأسماء، والدليل هو من يترجم. DNS هو دليل الإنترنت الضخم والموزَّع: لا يوجد مجلد واحد يحوي كل الأسماء — بل شبكة من الخوادم كلٌّ منها يعرف جزءه، ويحيل السائل إلى من يعرف أكثر."
    },
    "keyTerms": [
      {
        "term": "Resolver",
        "ar": "المحلِّل",
        "definition": "الخدمة التي تتلقى سؤال المتصفح وتتولى السلسلة كاملة حتى تجيب."
      },
      {
        "term": "Root Server",
        "ar": "الخادم الجذري",
        "definition": "قمة الهرم: لا يعرف العناوين النهائية لكنه يعرف خوادم كل النطاقات العليا."
      },
      {
        "term": "TLD Server",
        "ar": "خادم النطاق الأعلى",
        "definition": "خادم يدير امتدادًا كاملًا مثل .com أو .org ويحيل إلى الخوادم المرجعية."
      },
      {
        "term": "Authoritative Server",
        "ar": "الخادم المرجعي",
        "definition": "المالك الرسمي لسجلات النطاق؛ إجابته هي الحقيقة النهائية."
      },
      {
        "term": "TTL",
        "ar": "مدة البقاء",
        "definition": "المدة التي تُحفظ فيها الإجابة في الذاكرة المؤقتة قبل إعادة الاستعلام."
      },
      {
        "term": "A Record",
        "ar": "سجل العنوان",
        "definition": "أشهر أنواع سجلات DNS: يربط اسم النطاق بعنوان IPv4 مباشرة."
      }
    ],
    "realWorld": [
      "يدير العالم 13 مجموعة من الخوادم الجذرية (A حتى M) موزَّعة عبر مئات النسخ الفعلية بتقنية Anycast، فأي قارة قريبة دائمًا من جذر.",
      "أشهر أعطال الإنترنت في التاريخ كانت أعطال DNS: انقطاع خدمة Dyn عام 2016 أسقط لساعاتٍ مواقع من حجم Twitter وNetflix وReddit دفعة واحدة.",
      "الرقم 8.8.8.8 هو أشهر محلِّل عام في العالم — خدمة Google المجانية التي يعتمد عليها ملايين المستخدمين لتسريع التصفح وتجاوز الرقابة المحلية للاستعلامات."
    ]
  },
  "en": {
    "title": "The Domain Name System (DNS)",
    "tagline": "The internet's address book",
    "overview": [
      "When you type example.com and press Enter, one of the internet's most remarkable journeys begins behind the scenes: neither your device nor any router along the way knows what that name means. The network speaks only numeric addresses, so an instant translator must convert human-memorable names into machine-readable IP addresses. That translator is the Domain Name System (DNS), and it completes the entire job in milliseconds before the first pixel of the page appears.",
      "DNS works as a chain of questions: your resolver — usually your home router or ISP — asks a root server that never knows final addresses but always knows who to ask, which refers it to the top-level-domain (.com) server, which refers it to the authoritative server that actually owns the record. There the question finds its final answer: an A-type record binding example.com to 93.184.216.34, and the answer climbs the whole chain back to your browser.",
      "A journey this big needs shortcuts, which is why DNS leans on caching: the resolver — and the browser itself — keeps answers for a TTL-defined duration, so any second visit to the same name within that window is answered instantly from memory without touching the chain. This balance of accuracy and speed is what keeps the internet usable: billions of queries a day, most of which never leave the nearest cache."
    ],
    "analogy": {
      "title": "Looking up a phone number",
      "text": "Remember asking directory assistance for a friend's number: you memorized names, never numbers, and the directory did the translation. DNS is the internet's massive, distributed directory — no single book holds every name; instead a network of servers each knows its slice and refers the asker onward to whoever knows more."
    },
    "keyTerms": [
      {
        "term": "Resolver",
        "ar": "Resolver",
        "definition": "The service that takes the browser's question and owns the whole chain until it answers."
      },
      {
        "term": "Root Server",
        "ar": "Root server",
        "definition": "The pyramid's peak: it never knows final addresses but knows every top-level domain's servers."
      },
      {
        "term": "TLD Server",
        "ar": "TLD server",
        "definition": "A server managing an entire extension like .com or .org, referring onward to authoritative servers."
      },
      {
        "term": "Authoritative Server",
        "ar": "Authoritative server",
        "definition": "The official owner of a domain's records; its answer is the final truth."
      },
      {
        "term": "TTL",
        "ar": "Time to live",
        "definition": "How long an answer may live in a cache before the query must be repeated."
      },
      {
        "term": "A Record",
        "ar": "A record",
        "definition": "The most famous DNS record type: binds a domain name directly to an IPv4 address."
      }
    ],
    "realWorld": [
      "The world runs 13 root-server identities (A through M) replicated across hundreds of physical machines via Anycast, so every continent sits near a root.",
      "The internet's most famous outages have been DNS outages: the 2016 Dyn incident took down Twitter, Netflix and Reddit simultaneously for hours.",
      "8.8.8.8 is the world's most famous public resolver — Google's free service millions rely on for faster browsing."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "name",
        "title": "من الاسم إلى العنوان",
        "narration": "المتصفح يعرف الاسم example.com، والخادم يعرف عنوانه 93.184.216.34 — لكن لا لقاء بينهما دون مترجم. لاحظوا علامة الاستفهام: هذه هي الفجوة التي يسدها DNS.",
        "duration": 10
      },
      {
        "id": "chain",
        "title": "سلسلة الاستعلام",
        "narration": "المحلِّل (Resolver) — غالبًا موجِّه منزلكم — يتلقى السؤال ثم يطرح ثلاثة أسئلة متتالية: من يعرف .com؟ من يعرف example.com؟ وما عنوانه؟ كل سؤال يقود إلى السؤال الذي بعده.",
        "duration": 11
      },
      {
        "id": "root",
        "title": "الجذر يُحيل ولا يجيب",
        "narration": "الخادم الجذري لا يحفظ عناوين المواقع — يكفيه أن يعرف خوادم كل امتداد. حين يصله استعلام عن example.com يرد بإحالة: «اسألوا خادم .com». الإحالة هنا جواب من نوع مختلف: هي اتجاه لا عنوان.",
        "duration": 11
      },
      {
        "id": "auth",
        "title": "الجواب المرجعي",
        "narration": "خادم .com يحيل بدوره إلى الخادم المرجعي المالك للنطاق، وهناك يستقر السؤال: سجل نوع A يربط example.com بـ 93.184.216.34. الإجابة الخضراء تتسلق السلسلة عائدةً إلى المتصفح — وهذه المرة إجابة نهائية لا إحالة.",
        "duration": 12
      },
      {
        "id": "cache",
        "title": "الذاكرة المؤقتة",
        "narration": "لو كررتم الزيارة خلال الساعة القادمة فلن تُجرى السلسلة أصلًا: الإجابة محفوظة في الذاكرة المؤقتة مع عدّاد TTL ينقص حتى تنتهي صلاحيتها. أغلب استعلامات العالم تُجاب من أقرب ذاكرة، لا من الخوادم المرجعية.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "name",
        "title": "From name to address",
        "narration": "The browser knows example.com; the server knows 93.184.216.34 — but they can never meet without a translator. Note the question mark: that is the gap DNS fills.",
        "duration": 10
      },
      {
        "id": "chain",
        "title": "The query chain",
        "narration": "The resolver — usually your home router — receives the question and asks three in sequence: who knows .com? Who knows example.com? And what is its address? Each question leads to the next.",
        "duration": 11
      },
      {
        "id": "root",
        "title": "The root refers, never answers",
        "narration": "The root server memorizes no website addresses — knowing every extension's servers is enough. Asked about example.com it replies with a referral: ask the .com server. A referral is a different kind of answer: a direction, not an address.",
        "duration": 11
      },
      {
        "id": "auth",
        "title": "The authoritative answer",
        "narration": "The .com server refers onward to the domain's authoritative owner, and there the question settles: an A record binding example.com to 93.184.216.34. The green answer climbs the chain back to your browser — this time final, not a referral.",
        "duration": 12
      },
      {
        "id": "cache",
        "title": "The cache",
        "narration": "Revisit within the next hour and the chain never runs at all: the answer sits in cache with a TTL countdown until it expires. Most of the world's queries are answered from the nearest cache, not from authoritative servers.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "حزمة الاستعلام تصعد سلسلة الخوادم ثم تعود الإجابة الخضراء إلى المتصفح",
    "en": "The query packet climbs the server chain and the green answer returns to the browser"
  }
};
