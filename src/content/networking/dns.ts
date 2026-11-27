/* ============================================================
   نظام أسماء النطاقات DNS — content record
   ============================================================ */

import type { BilingualConcept } from "../types";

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
        "حين تكتبون example.com في المتصفح وتضغطون زر الإدخال، تبدأ خلف الكواليس واحدة من أكثر الرحلات إثارة في الإنترنت: لا يعرف جهازكم — ولا أي موجِّه في الطريق — ما الذي يقصده هذا الاسم أصلًا. الشبكة تفهم العناوين الرقمية فقط، فلابد من مترجم فوري يحوِّل الأسماء التي يحفظها البشر إلى عناوين IP التي تفهمها الأجهزة. هذا المترجم هو نظام أسماء النطاقات (DNS)، وهو يُنجز المهمة كاملةً في أجزاء من الثانية قبل أن يظهر أول بكسل من الصفحة.",
        "يعمل DNS كسلسلة من الأسئلة المتتالية: يسأل محلِّلكم المحلي — وغالبًا هو موجِّه المنزل أو مزود الخدمة — خادمًا جذريًا لا يعرف العنوان النهائي لكنه يعرف من يسأل دائمًا، فيحيله إلى خادم النطاق الأعلى (.com)، الذي يحيله بدوره إلى الخادم المرجعي المالك الفعلي للسجل. هناك يجد السؤال جوابه النهائي: سجل من نوع A يربط example.com بعنوانه 93.184.216.34، فتتسلق الإجابة السلسلة كلها عائدةً إلى المتصفح.",
        "لكل رحلة بهذا الحجم ثمن، ولذلك يعتمد DNS على الذاكرة المؤقتة: يحتفظ المحلِّل — بل والمتصفح نفسه — بالإجابات لمدة يحددها سجل TTL، فأي زيارة ثانية للاسم نفسه خلال هذه المدة تُجاب فورًا من الذاكرة دون قرب السلسلة. هذا التوازن بين الدقة والسرعة هو ما يجعل الإنترنت قابلًا للاستخدام: مليارات الاستعلامات يوميًا، أغلبها لا يغادر أبدًا أقرب ذاكرة مؤقتة."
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
        "يدير العالم 13 مجموعة من الخوادم الجذرية موزَّعة عبر مئات النسخ الفعلية بتقنية Anycast، فأي قارة قريبة دائمًا من جذر.",
        "أشهر أعطال الإنترنت في التاريخ كانت أعطال DNS: انقطاع أحد كبار مزودي الأسماء عام 2016 أسقط لساعاتٍ مواقع من حجم تويتر ونتفليكس وريديت دفعة واحدة.",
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
          "narration": "الفكرة: المتصفح يعرف الاسم والخادم يعرف الرقم، والشبكة لا تفهم إلا الأرقام: على المسرح بطاقة ⁦example.com⁩ عند جهازكم وبطاقة ⁦93.184.216.34⁩ عند الخادم، وبينهما علامة استفهام هي الفجوة التي يسدها DNS. مثال بالأرقام: الوجهة هي ⁦93.184.216.34⁩ — عنوان من أربعة أرقام مفصولة بنقاط — بينما ⁦example.com⁩ مجرد كلمة يسهل حفظها. خطأ شائع: أن المتصفح يعرف العنوان مسبقًا ويحفظه — لا؛ كل ما معه الاسم، والعنوان نتيجة استعلام كامل يبدأ بعد ضغطة الزر. في الواقع: ملف ⁦/etc/resolv.conf⁩ على لينكس هو الذي يدل جهازكم على محلِّل الأسئلة، و⁦8.8.8.8⁩ أشهر محلِّل عام في العالم.",
          "duration": 10
        },
        {
          "id": "chain",
          "title": "سلسلة الاستعلام",
          "narration": "الفكرة: المحلِّل يتلقى سؤال المتصفح ويتعهد بالسلسلة كاملة: على المسرح ثلاث بطاقات مرقمة 1 و2 و3، وفوقها سهم متقطع يحمل شارة الاستعلام التكراري — هو الذي يسأل بالنيابة عنكم. مثال بالأرقام: الأسئلة الثلاثة بالترتيب: من يعرف نطاق ⁦.com⁩؟ ثم من يعرف ⁦example.com⁩؟ ثم ما عنوانه؟ — وبجانب كل سؤال نوع سجله: سجل «خادم النطاق» للأولين، وسجل «العنوان» للثالث، أي ⁦.com⁩ ثم ⁦example.com⁩ ثم ⁦example.com⁩ بسجل ⁦A⁩ — والصف السفلي يلخصها بثلاثة أرقام: 1 ثم 2 ثم 3. خطأ شائع: أن المتصفح يطرح هذه الأسئلة الثلاثة بنفسه على الخوادم — لا؛ المتصفح يسأل المحلِّل سؤالًا واحدًا، والمحلِّل وحده يجري السلسلة ويعود بجواب واحد. في الواقع: موجِّه منزلكم غالبًا هو المحلِّل الأول، فاستعلام واحد يغادر جهازكم ويصلكم جواب واحد مهما طالت السلسلة خلفه.",
          "duration": 11
        },
        {
          "id": "root",
          "title": "الجذر يُحيل ولا يجيب",
          "narration": "الفكرة: الخادم الجذري لا يحفظ عناوين المواقع إطلاقًا: حين يصله سؤال ⁦example.com⁩ يرد بإحالة — على المسرح بطاقة عند الجذر تسأل عن ⁦.com⁩، وسهم متقطع مكتوب عليه: إحالة إلى خادم ⁦.com⁩. مثال بالأرقام: هذا هو السؤال رقم 1 من الثلاثة — «من يعرف نطاق ⁦.com⁩؟» — والسهم المتقطع بين الجذر ومحطته التالية يعلن الإحالة: اتجاه لا العنوان النهائي: سجل «خادم النطاق» يسمّي خادم ⁦.com⁩ ويحمل عنوانه ⁦192.5.6.30⁩. خطأ شائع: أن الجذر يملك كل العناوين ويجيب بها مباشرة — لا؛ الجذر يعرف امتدادات النطاقات فقط، والجواب النهائي لا يصدر عنه أبدًا. في الواقع: العالم يدير 13 مجموعة من الخوادم الجذرية موزعة عبر مئات النسخ بتقنية Anycast، فالجذر قريب من كل قارة.",
          "duration": 11
        },
        {
          "id": "auth",
          "title": "الجواب المرجعي",
          "narration": "الفكرة: خادم ⁦.com⁩ يحيل بدوره إلى الخادم المرجعي المالك للسجل، وهناك يستقر السؤال على بطاقة خضراء واحدة: سجل نوع A يربط الاسم بالعنوان نهائيًا لا إحالة. مثال بالأرقام: البطاقة على المسرح مكتوبة حرفيًا: ⁦93.184.216.34 ← example.com⁩، ثم تتسلق بطاقة العنوان السلسلة عائدة إلى المتصفح. خطأ شائع: أن المتصفح يطلب من الخادم المرجعي مباشرة — لا؛ السلسلة تمر بالمحلِّل ثم الجذر ثم خادم النطاق الأعلى، والمتصفح لا يخاطب سوى المحلِّل. في الواقع: سجل A ليس الوحيد: CNAME يحيل اسمًا إلى اسم آخر، وMX يوجه البريد — والجواب الذي يصلكم دائمًا نتيجة سلسلة كاملة.",
          "duration": 12
        },
        {
          "id": "cache",
          "title": "الذاكرة المؤقتة",
          "narration": "الفكرة: كرروا الزيارة خلال المدة نفسها فلن تعبر السلسلة أصلًا: المحلِّل يرد فورًا من بطاقة الذاكرة المؤقتة، وعدّاد TTL ينقص حتى تنتهي الصلاحية. على المسرح بطاقة الذاكرة المؤقتة وحدُها، وعليها الزوج المحفوظ وشارة العدّاد تنقص، ولا أثر لأي سلسلة أمامها. مثال بالأرقام: البطاقة تحفظ ⁦example.com⁩ مع ⁦93.184.216.34⁩، وشارة المؤقت تعرض ⁦TTL 3600s⁩ — صالحة ساعة كاملة. خطأ شائع: أن هذه الذاكرة خلل ضد الخصوصية — لا؛ الاحتفاظ مقصود ومحدود بمدة TTL، وهو ما يحمي الخوادم من التكرار. في الواقع: المتصفح نفسه يبقي ذاكرة مؤقتة قبل أن يبلغ السؤال المحلِّل، وضبط محلِّل مثل ⁦8.8.8.8⁩ لا يفرغ الذاكرة المحفوظة. سؤال سريع: زرتم ⁦example.com⁩ قبل دقائق ثم طلبتموه مجددًا — من أين يأتي الجواب؟ أ) من الخادم الجذري ب) من الخادم المرجعي ج) من الذاكرة المؤقتة دون سلسلة. الجواب: ج — الإجابة محفوظة وعدّادها لم ينته، فلا سلسلة.",
          "duration": 11
        }
      ],
      "en": [
        {
          "id": "name",
          "title": "From name to address",
          "narration": "The idea: the browser knows the name, the server knows the number, and the network understands only numbers: on stage an example.com card sits at your device and a 93.184.216.34 card at the server, with a question mark between them — the gap DNS fills. Worked example: the destination is 93.184.216.34 — four dot-separated numbers — while example.com is merely a word easy to remember. Common mistake: that the browser already knows the address and keeps it — no; all it holds is the name, and the address is the result of a full query that starts after you press Enter. In real life: the /etc/resolv.conf file on Linux is what points your device at its resolver, and 8.8.8.8 is the world's most famous public resolver.",
          "duration": 10
        },
        {
          "id": "chain",
          "title": "The query chain",
          "narration": "The idea: the resolver takes the browser's question and owns the whole chain: three cards numbered 1, 2 and 3 on stage, with a dashed arrow above wearing the recursive-query badge — it asks on your behalf. Worked example: the three questions in order: who knows the .com domain? then who knows example.com? then what is its address? — each question tagged with its record type: NS for the first two and A for the third, that is com. NS, then example.com. NS, and last example.com. A — and the bottom row condenses them into three numbers: 1, then 2, then 3. Common mistake: that the browser itself asks these three questions across the servers — no; the browser asks the resolver one question, and the resolver alone walks the chain and returns one answer. In real life: your home router is usually the first resolver, so one query leaves your device and one answer comes back no matter how long the chain behind it.",
          "duration": 11
        },
        {
          "id": "root",
          "title": "The root refers, never answers",
          "narration": "The idea: the root server memorizes no website addresses at all: asked about example.com it answers with a referral — on stage a card at the root asking about .com, and a dashed arrow labelled: referral to the .com server. Worked example: this is question 1 of 3 — who knows the .com domain? — and the dashed arrow between root and its next stop announces a referral: a direction, not the final address: an NS record naming the server a.gtld-servers.net and carrying its address 192.5.6.30. Common mistake: that the root owns every address and answers with them directly — no; the root knows domain extensions only, and the final answer never comes from it. In real life: the world runs 13 groups of root servers replicated across hundreds of machines via Anycast, so a root is always near every continent. The .com referral above points to servers such as a.gtld-servers.net, which keep the .com list.",
          "duration": 11
        },
        {
          "id": "auth",
          "title": "The authoritative answer",
          "narration": "The idea: the .com server refers onward to the authoritative server that owns the record, and there the question settles on one green card: an A record binding the name to the address, final — not a referral. Worked example: the card on stage reads literally: example.com → 93.184.216.34, then the address card climbs the chain back to your browser. Common mistake: that the browser asks the authoritative server directly — no; the chain passes through the resolver, then the root, then the TLD server, and the browser speaks to the resolver alone. In real life: the A record is not alone: CNAME points a name to another name, MX routes mail — and the answer you get is always the product of a full chain.",
          "duration": 12
        },
        {
          "id": "cache",
          "title": "The cache",
          "narration": "The idea: revisit within the same window and the chain never runs at all: the resolver answers instantly from its cache card while the TTL counter ticks down until the answer expires. On stage the cache card stands alone, holding the saved pair with its timer chip counting down, and no chain anywhere before it. Worked example: the card keeps example.com with 93.184.216.34, and the timer chip reads TTL 3600s — the answer stays valid for a full hour. Common mistake: that this memory is a flaw against privacy — no; the retention is deliberate and bounded by TTL, and it is what protects the servers from repetition. In real life: the browser itself keeps a cache before the question ever reaches the resolver, and switching your resolver — say to 8.8.8.8 — does not empty the memory already stored on your machine. Quick check: you visited example.com minutes ago and ask again — where does the answer come from? a) the root server b) the authoritative server c) the cache, with no chain at all. Answer: c — the answer is stored and its TTL has not expired, so no chain is needed.",
          "duration": 11
        }
      ]
    },
    "loop": {
      "ar": "حزمة الاستعلام تصعد سلسلة الخوادم ثم تعود الإجابة الخضراء إلى المتصفح",
      "en": "The query packet climbs the server chain and the green answer returns to the browser"
    }
  };
