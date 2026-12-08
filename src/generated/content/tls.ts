/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept tls — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const tls: BilingualConcept = {
  "meta": {
    "id": "tls",
    "module": "networking",
    "phase": 3,
    "order": 3,
    "minutes": 9,
    "difficulty": 3
  },
  "ar": {
    "title": "أمان طبقة النقل TLS",
    "tagline": "سرّ القفل في شريط العنوان",
    "overview": [
      "حين تتصلون بموقعكم البنكي عبر واي فاي مقهى مزدحم، تمر بياناتكم تحت أنظار عشرات الأجهزة — ومع ذلك لا يفهم أحد منها شيئًا، وسبب ذلك طبقة تحمي الحوار كله هي أمان طبقة النقل (TLS). هذه الطبقة تحقق ثلاثة وعود دفعة واحدة: السرية فلا يقرأ أحد المحتوى، والسلامة فلا يعدّله أحد في الطريق، والموثوقية فتتأكدون أنكم تحدّثون الخادم الصحيح لا مقلّدًا محترفًا. وهي خليفة بروتوكول طبقة المقابس الآمنة الشهير بعد أن تقادم وانكشفت ثغراته، حتى إن إصداراته الأولى حُظرت من الإنترنت الحديث حظرًا كاملًا.",
      "تبدأ الحكاية بالمصافحة: يفتتح العميل برسالة ClientHello تسرد أطقم التشفير التي يفهمها مع مفتاح مؤقت، فيجيب الخادم بـServerHello واختيار الطقم الأنسب. ثم يقدّم الخادم شهادته الرقمية (Certificate): وثيقة موقَّعة تربط اسم النطاق بمفتاحه العام، منبثقة من سلسلة ثقة تنتهي عند جهة إصدار جذر يثق بها متصفحكم سلفًا. وبعدها يحدث السحر الحسابي: عبر تبادل المفاتيح الإيمائي (ECDHE) يستنتج الطرفان المفتاح السري المشترك نفسه دون أن يعبر أي منهما الأسلاك. تنتهي المصافحة برسالتي Finished، وتبدأ جلسة التشفير المتماثل السريع — فالمتماثل أسرع من اللامتماثل بمئات المرات.",
      "الجيل الحالي TLS 1.3 صدر عام 2018 ومعه اختصر زمن المصافحة إلى جولة واحدة ذهابًا وإيابًا بدل جولتين، وحذف الخوارزميات العجوزة الهشة من القائمة، وأضاف وضع الاستئناف الفوري 0-RTT لمن يعود إلى موقع زاره قريبًا. ومع كل اتصال يستخدم مفاتيح إيمائية قصيرة العمر، تتحقق ميزة عزيزة اسمها السرية الأمامية: من سرق مفتاح الخادم اليوم فلن يستطيع فك تسجيلات الأمس، لأن مفاتيح تلك الجلسات تبادلت وماتت. هكذا صار TLS العمود الفقري ليس للويب وحده، بل للبريد والمكالمات وتحديثات التطبيقات أيضًا."
    ],
    "analogy": {
      "title": "صبّاغ السوق وختم الدائرة",
      "text": "اتفاق المفتاح عند صبّاغ السوق: يضع الطرفان أمام الجميع لونًا أصفر مشتركًا، ثم يضيف كل طرف سرًّا لونه الخاص ويمزج ويعرض المزيج على الطاولة؛ المتفرجون يرون المزيجين ولا يستطيع أحدهم فصل الألوان ليستخرج السرّ، بينما يعرف كل طرف أن يخلط لونه الخاص بمزيج الآخر فيخرج عندهما اللون النهائي نفسه. أما الشهادة فختم الدائرة الرسمية على الأوراق: لا تصدّقون وثيقة إلا بختمها الرسمي، وتقبلون كل وثيقة يحملها حاملها بختم سليم — حتى لو لم تروا موظف الدائرة في حياتكم."
    },
    "keyTerms": [
      {
        "term": "Handshake",
        "ar": "المصافحة",
        "definition": "تبادل الرسائل الافتتاحي الذي يتفق فيه الطرفان على الخوارزميات والمفاتيح قبل أي بيانات."
      },
      {
        "term": "Certificate",
        "ar": "الشهادة",
        "definition": "وثيقة موقَّعة من جهة إصدار تربط اسم النطاق بمفتاحه العام فيثبت هوية الخادم."
      },
      {
        "term": "Cipher Suite",
        "ar": "طقم التشفير",
        "definition": "الحزمة المتفق عليها من خوارزميات تبادل المفاتيح والتشفير والتحقق."
      },
      {
        "term": "ECDHE",
        "ar": "تبادل المفاتيح الإيمائي",
        "definition": "خوارزمية تستنتج مفتاحًا مشتركًا دون إرساله عبر الأسلاك، فتحقق السرية الأمامية."
      },
      {
        "term": "Symmetric Encryption",
        "ar": "التشفير المتماثل",
        "definition": "تشفير الجلسة بمفتاح واحد سريع، يُستخدم بعد المصافحة لنقل البيانات."
      },
      {
        "term": "Forward Secrecy",
        "ar": "السرية الأمامية",
        "definition": "ضمان بقاء الجلسات القديمة مشفَّرة حتى لو سُرق مفتاح الخادم الخاص لاحقًا."
      }
    ],
    "realWorld": [
      "أصدرت هيئة هندسة الإنترنت بروتوكول TLS 1.3 عام 2018 في الوثيقة RFC 8446، فاختصرت المصافحة إلى جولة واحدة وحذفت الخوارزميات المتقادمة كلها تقريبًا.",
      "أُجبر الإصدار 3.0 من بروتوكول طبقة المقابس الآمنة على التقاعد بعد هجوم «بودل» عام 2014 الذي أثبت إمكانية فك أجزاء من الجلسة، ومنذ 2020 عطّلت المتصفحات الرئيسية بروتوكولي TLS 1.0 و1.1 كليًا.",
      "يحمل متصفحكم مسبقًا قائمة بجهات إصدار جذر موثوقة تضم نحو 150 جهة من حول العالم، وكل شهادة تعرضها المواقع تتسلسل إحداها حتى أحد هذه الجذور."
    ]
  },
  "en": {
    "title": "Transport Layer Security",
    "tagline": "The padlock in your browser",
    "overview": [
      "When you connect to your bank's site through a crowded Wi-Fi café, your data passes under the eyes of dozens of devices — and yet none of them understands a thing, thanks to a layer guarding the entire dialogue: Transport Layer Security (TLS). This layer delivers three promises at once: confidentiality, so no one reads the content; integrity, so no one alters it along the way; and authenticity, so you are certain you are speaking with the right server and not a professional impostor. It is the successor of the famous SSL protocol, which grew old and revealed cracks, its early versions banned outright from the modern internet.",
      "The story begins with the Handshake: the client opens with a ClientHello listing the Cipher Suites it understands along with an ephemeral key, and the server replies with ServerHello and its chosen best suite. Then the server presents its Certificate: a signed document binding the domain name to its public key, descending from a chain of trust that ends at a root authority your browser already trusts. After that comes the arithmetic magic: through ephemeral key exchange (ECDHE) both sides derive the same shared secret without either of them ever sending it across the wire. The handshake closes with two Finished messages, and the fast symmetric encryption session begins — symmetric is hundreds of times faster than asymmetric.",
      "The current generation, TLS 1.3, arrived in 2018 and cut the handshake to a single round trip instead of two, deleted virtually every frail legacy algorithm from the menu, and added instant 0-RTT resumption for clients returning to a recently visited site. Because every connection uses short-lived ephemeral keys, a precious property called Forward Secrecy holds: whoever steals the server's key today cannot decrypt yesterday's recordings, because those sessions' keys were exchanged and then died. That is how TLS became the backbone not only of the web but of email, calls, and app updates alike."
    ],
    "analogy": {
      "title": "The souq dyer and the government seal",
      "text": "Key agreement at the souq dyer's stall: both parties place a shared yellow color in front of everyone, then each adds a secret color of their own, mixes, and displays the mixture on the table; onlookers see both mixtures but none can unmix the colors to extract the secret, while each party knows to blend their own color with the other's mixture — arriving at the very same final color. As for the certificate, it is the government office's seal on documents: you trust no paper without its official stamp, and you accept any paper whose bearer carries an intact seal — even if you have never met the office clerk in your life."
    },
    "keyTerms": [
      {
        "term": "Handshake",
        "ar": "Handshake",
        "definition": "The opening exchange of messages where both sides agree on algorithms and keys before any data."
      },
      {
        "term": "Certificate",
        "ar": "Certificate",
        "definition": "A signed document from a certificate authority binding a domain name to its public key, proving the server's identity."
      },
      {
        "term": "Cipher Suite",
        "ar": "Cipher suite",
        "definition": "The agreed bundle of algorithms for key exchange, encryption, and verification."
      },
      {
        "term": "ECDHE",
        "ar": "Ephemeral key exchange",
        "definition": "An algorithm deriving a shared key without ever sending it on the wire, enabling forward secrecy."
      },
      {
        "term": "Symmetric Encryption",
        "ar": "Symmetric encryption",
        "definition": "Fast single-key session encryption used for data transfer after the handshake."
      },
      {
        "term": "Forward Secrecy",
        "ar": "Forward secrecy",
        "definition": "The guarantee that old sessions stay encrypted even if the server's private key is stolen later."
      }
    ],
    "realWorld": [
      "The IETF published TLS 1.3 in 2018 as RFC 8446, cutting the handshake to a single round trip and deleting nearly all outdated algorithms.",
      "SSL 3.0 was forced into retirement after the POODLE attack of 2014 proved parts of a session could be decrypted, and since 2020 the major browsers have disabled TLS 1.0 and 1.1 entirely.",
      "Your browser ships with a preloaded list of trusted root authorities — roughly 150 of them worldwide — and every certificate sites present chains up to one of these roots."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "hello",
        "title": "التحية الأولى",
        "narration": "الفكرة: العميل يفتتح المصافحة برسالة ⁦ClientHello⁩ يعرض فيها ما يفهمه ويرسل معها نصف مفتاحه المؤقت: على المسرح قائمة أطقم تشفير أولها ⁦TLS_AES_128_GCM_SHA256⁩ وشريط بنفسجي هو المفتاح المؤقت ⁦ECDHE⁩. مثال بالأرقام: رمز هذا الطقم في الرسالة ⁦0x1301⁩، وفي الرسالة رقم عشوائي من 32 بايتًا، ومفتاح مؤقت من نوع ⁦X25519⁩ حجمه 32 بايتًا؛ وفي ⁦TLS 1.3⁩ خمسة أطقم لا غير. خطأ شائع: أن ⁦ClientHello⁩ مشفَّرة — لا؛ هي نص مكشوف لأن التشفير لم يبدأ بعد، فيرى المتنصت قائمة الأطقم، ويرى عادةً اسم الموقع في حقل ⁦server_name⁩. في الواقع: افتحوا ⁦Wireshark⁩ أثناء تصفح موقع آمن تروا هذه الرسالة كما هي، وهي أولى رسائل المصافحة السبع.",
        "duration": 10
      },
      {
        "id": "cert",
        "title": "الشهادة وهوية الخادم",
        "narration": "الفكرة: الخادم يختار طقمًا ثم يثبت هويته بشهادة، والمتصفح لا يصدّق الشهادة بل يتتبع من وقّعها حتى يصل إلى جهة يثق بها مسبقًا: على المسرح ⁦ServerHello⁩ ومعه الطقم المختار ثم ⁦Certificate⁩، وثلاث بطاقات متسلسلة هي شهادة الموقع ثم الوسيط ثم الجذر داخل مخزن الثقة. مثال بالأرقام: 3 شهادات وتوقيعان يتحقق منهما المتصفح: توقيع الوسيط على شهادة الموقع، وتوقيع الجذر على شهادة الوسيط؛ والجذر مخزَّن عنده سلفًا فلا يحتاج توقيعًا ثالثًا. خطأ شائع: أن الشهادة تحمل مفتاح الموقع الخاص — لا؛ تحمل مفتاحه العام فقط، والمفتاح الخاص لا يغادر الخادم أبدًا. في الواقع: شهادات المواقع بصيغة ⁦X.509⁩ ويمكنكم رؤية سلسلتها من أيقونة القفل في المتصفح، وفي ⁦TLS 1.3⁩ تُرسَل الشهادة نفسها مشفَّرة.",
        "duration": 13
      },
      {
        "id": "keys",
        "title": "المفتاح الذي لم يسافر",
        "narration": "الفكرة: الطرفان يتفقان على مفتاح سري دون أن يرسلاه، فيرسل كل منهما ناتجًا من مفتاحه الخاص ثم يخلط ما وصله بسره: على المسرح مفتاح خاص a عند العميل وb عند الخادم، يعبر الأسلاك ⁦A = g^a⁩ و⁦B = g^b⁩ فقط، والمفتاح المشترك ⁦g^ab⁩ يتكوّن عند الطرفين معًا بينما المتنصت لا يرى سوى رموز. مثال بالأرقام: بأعداد لعبة فيها g = 5 والمقياس 23 وa = 6 وb = 15: يرسل العميل A = 8 ويرسل الخادم B = 19، ثم يحسب العميل 19 أس 6 باقي 23 = 2 ويحسب الخادم 8 أس 15 باقي 23 = 2 — المفتاح 2 عند الطرفين ولم يسافر. (في الحقيقة تكون الأعداد بحجم 256 بتًا وعلى منحنيات إهليلجية، فلا يخمّنها أحد.) خطأ شائع: أن المفتاح يُرسَل مشفَّرًا بالمفتاح العام للخادم — لا؛ هذه طريقة ⁦RSA⁩ القديمة التي حُذفت من ⁦TLS 1.3⁩، أما الآن فيتكوّن المفتاح عند الطرفين ولا يُرسل. في الواقع: لأن المفاتيح المؤقتة تتجدد في كل جلسة، فسرقة مفتاح الخادم لاحقًا لا تفك الجلسات المسجَّلة، وهذه هي السرية الأمامية.",
        "duration": 13
      },
      {
        "id": "session",
        "title": "جلسة مشفَّرة",
        "narration": "الفكرة: بعد المصافحة صار عند الطرفين المفتاح نفسه، فتُشفَّر كل بيانات الجلسة بتشفير متماثل سريع يستعمل مفتاحًا واحدًا للإقفال والفتح: على المسرح حزمة مبهمة في منتصف السلك وشارة ⁦AES-GCM⁩ عند كل طرف، وعلامة صح عند الوصول تعني أنها فُكّت. مثال بالأرقام: رسالة تطبيق من 100 بايت تصبح سجلًّا من 122 بايتًا: ترويسة 5 + البيانات 100 + بايت واحد لنوع المحتوى + وسم سلامة 16 = 122 (حسب ⁦RFC 8446⁩ وبلا حشو). خطأ شائع: أن التشفير يخفي كل شيء عن المتنصت — لا؛ يخفي المحتوى فقط، أما أن هناك 122 بايتًا عبرت بين عنوانين وفي أي لحظة فيراه كل من على الطريق. في الواقع: مفتاح ⁦AES-128⁩ طوله 128 بتًا، ومعالجات الحواسيب تسرّع ⁦AES⁩ بتعليمات في العتاد نفسه، ولهذا لا نلاحظ كلفته.",
        "duration": 11
      },
      {
        "id": "finished",
        "title": "الختام والقفل",
        "narration": "الفكرة: تنتهي المصافحة بأن يثبت كل طرف أنه رأى المحادثة نفسها دون تعديل: على المسرح رسالتا ⁦Finished⁩ تعبران، من الخادم أولًا ثم من العميل، ثم ختم السلامة والقفل مع https وشارة جولة واحدة. مثال بالأرقام: كل ⁦Finished⁩ تحمل بصمة ⁦HMAC⁩ لكل ما جرى في المصافحة طولها 32 بايتًا مع ⁦SHA-256⁩، ورسالتان فقط تعبران؛ وبذلك تتم المصافحة في 1 جولة ذهاب وإياب بعد أن كان ⁦TLS 1.2⁩ يحتاج 2. خطأ شائع: أن القفل يعني أن الموقع صادق أو آمن — لا؛ يعني أن القناة مشفَّرة وأن الاسم موثَّق، أما موقع احتيال فيستطيع الحصول على شهادة لاسمه هو. في الواقع: صدر ⁦TLS 1.3⁩ في ⁦RFC 8446⁩ عام 2018، وهو ما يعمل خلف القفل في متصفحكم اليوم. سؤال سريع: كم جولة ذهاب وإياب تحتاجها مصافحة ⁦TLS 1.3⁩ الكاملة قبل أن يرسل العميل أول بيانات تطبيق؟ أ) 1 ب) 2 ج) 3. الجواب: أ — العميل يرسل ⁦ClientHello⁩، فيصله رد الخادم، ثم يرسل ⁦Finished⁩ ومعها بياناته، أي جولة واحدة.",
        "duration": 10
      }
    ],
    "en": [
      {
        "id": "hello",
        "title": "The first greeting",
        "narration": "The idea: the client opens the handshake with a ClientHello message saying what it understands and carrying half of its ephemeral key: on stage a list of cipher suites headed by TLS_AES_128_GCM_SHA256 and a violet bar that is the ephemeral ECDHE key. Worked example: this suite's code in the message is 0x1301, the message holds a 32-byte random number, and an X25519 ephemeral key is 32 bytes; TLS 1.3 has only five suites. Common mistake: that the ClientHello is encrypted — no; it is plain text because encryption has not started yet, so a tapper sees the suite list and usually the site name in the server_name field. In real life: open Wireshark while browsing a secure site and you see this message as is, the first of the seven handshake messages.",
        "duration": 10
      },
      {
        "id": "cert",
        "title": "The certificate and the server's identity",
        "narration": "The idea: the server picks a suite and then proves its identity with a certificate, and the browser does not simply believe the certificate but traces who signed it until it reaches an authority it already trusts: on stage ServerHello with the chosen suite, then Certificate, and three chained cards — the site certificate, then the intermediate, then the root inside the trust store. Worked example: 3 certificates and 2 signatures the browser checks: the intermediate's signature on the site certificate, and the root's signature on the intermediate; the root is already stored, so it needs no third signature. Common mistake: that the certificate carries the site's private key — no; it carries only the public key, and the private key never leaves the server. In real life: site certificates use the X.509 format and you can view their chain from the padlock icon in the browser, and in TLS 1.3 the certificate itself is sent encrypted.",
        "duration": 13
      },
      {
        "id": "keys",
        "title": "The key that never traveled",
        "narration": "The idea: the two sides agree on a secret key without sending it: each sends a result derived from its private key, then mixes what arrived with its own secret: on stage a private key a at the client and b at the server, only A = g^a and B = g^b cross the wire, and the shared key g^ab forms at both ends together while the tap sees only question marks. Worked example: with toy numbers where g = 5, the modulus is 23, a = 6 and b = 15: the client sends A = 8 and the server sends B = 19, then the client computes 19 to the power 6 mod 23 = 2 and the server computes 8 to the power 15 mod 23 = 2 — the key 2 sits at both ends and never traveled. (Real numbers are 256 bits and on elliptic curves, so nobody can guess them.) Common mistake: that the key is sent encrypted under the server's public key — no; that is the old RSA method, which TLS 1.3 removed; now the key forms at both ends and is not sent. In real life: because the ephemeral keys are new every session, stealing the server's key later does not unlock recorded sessions, which is forward secrecy.",
        "duration": 13
      },
      {
        "id": "session",
        "title": "The encrypted session",
        "narration": "The idea: after the handshake both sides hold the same key, so all session data is encrypted with fast symmetric encryption that uses one key to lock and unlock: on stage a scrambled packet mid-wire and an AES-GCM badge at each end, and a check mark on arrival meaning it was unlocked. Worked example: a 100-byte application message becomes a 122-byte record: 5-byte header + 100 bytes of data + 1 byte for the content type + a 16-byte integrity tag = 122 (per RFC 8446, with no padding). Common mistake: that encryption hides everything from the tapper — no; it hides the content only, while the fact that 122 bytes crossed between two addresses at a given moment is visible to everyone on the path. In real life: an AES-128 key is 128 bits long, and computer processors accelerate AES with instructions in the hardware itself, which is why we do not notice its cost.",
        "duration": 11
      },
      {
        "id": "finished",
        "title": "Finished and the padlock",
        "narration": "The idea: the handshake ends with each side proving it saw the same conversation, unaltered: on stage two Finished messages cross, the server's first and then the client's, then the integrity seal and the padlock with https and a one-round-trip badge. Worked example: each Finished carries an HMAC fingerprint of everything in the handshake, 32 bytes long with SHA-256, and just 2 messages cross; so the handshake completes in 1 round trip, where TLS 1.2 needed 2. Common mistake: that the padlock means the site is honest or safe — no; it means the channel is encrypted and the name is authenticated, while a fraud site can obtain a certificate for its own name. In real life: TLS 1.3 was published as RFC 8446 in 2018 and is what runs behind the padlock in your browser today. Quick check: how many round trips does a full TLS 1.3 handshake need before the client sends its first application data? A) 1 B) 2 C) 3. Answer: A — the client sends ClientHello, receives the server's reply, then sends Finished together with its data: one round trip.",
        "duration": 10
      }
    ]
  },
  "loop": {
    "ar": "رسائل المصافحة تعبر بين عميل وخادم، وسلسلة الشهادة تتوهج حلقة حلقة، ثم يتشكل المفتاح المشترك عند الطرفين ويستقر القفل في الأعلى.",
    "en": "Handshake messages cross between client and server, the certificate chain glows link by link, then the shared key forms at both ends and the padlock settles overhead."
  },
  "motionIdeas": [
    {
      "id": "cipher-transit",
      "ar": "بيانات التطبيق المشفّرة تعبر باتجاهين ككتلٍ مبهمة لا تُرى خارج نافذة عبورها",
      "en": "the encrypted application data crosses both ways as scrambled blocks, visible only inside its ride window",
      "steps": []
    },
    {
      "id": "lock-settles",
      "ar": "بعد اكتمال المصافحة يستقر القفل طوال الجلسة المختومة",
      "en": "once the handshake completes, the padlock settles for the whole sealed session",
      "steps": []
    }
  ]
};
