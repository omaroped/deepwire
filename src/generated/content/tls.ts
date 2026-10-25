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
    "tagline": "القفل الأخضر في متصفحك",
    "overview": [
      "حين تتصلون بموقعكم البنكي عبر واي فاي مقهى مزدحم، تمر بياناتكم تحت أنظار عشرات الأجهزة — ومع ذلك لا يفهم أحد منها شيئًا، وسبب ذلك طبقة تحمي الحوار كله هي أمان طبقة النقل (TLS). هذه الطبقة تحقق ثلاثة وعود دفعة واحدة: السرية فلا يقرأ أحد المحتوى، والسلامة فلا يعدّله أحد في الطريق، والموثوقية فتتأكدون أنكم تحدّثون الخادم الصحيح لا مقلّدًا محترفًا. وهي خليفة بروتوكول SSL الشهير بعد أن تقادم وانكشفت ثغراته، حتى إن إصداراته الأولى حُظرت من الإنترنت الحديث حظرًا كاملًا.",
      "تبدأ الحكاية بالمصافحة (Handshake): يفتتح العميل برسالة ClientHello تسرد أطقم التشفير (Cipher Suites) التي يفهمها مع مفتاح مؤقت، فيجيب الخادم بـServerHello واختيار الطقم الأنسب. ثم يقدّم الخادم شهادته الرقمية (Certificate): وثيقة موقَّعة تربط اسم النطاق بمفتاحه العام، منبثقة من سلسلة ثقة تنتهي عند جهة إصدار جذر يثق بها متصفحكم سلفًا. وبعدها يحدث السحر الحسابي: عبر تبادل المفاتيح الإيمائي (ECDHE) يستنتج الطرفان المفتاح السري المشترك نفسه دون أن يعبر أي منهما الأسلاك. تنتهي المصافحة برسالتي Finished، وتبدأ جلسة التشفير المتماثل (Symmetric) السريع — فالمتماثل أسرع من اللامتماثل بمئات المرات.",
      "الجيل الحالي TLS 1.3 صدر عام 2018 ومعه اختصر زمن المصافحة إلى جولة واحدة ذهابًا وإيابًا بدل جولتين، وحذف الخوارزميات العجوزة الهشة من القائمة، وأضاف وضع الاستئناف الفوري 0-RTT لمن يعود إلى موقع زاره قريبًا. ومع كل اتصال يستخدم مفاتيح إيمائية قصيرة العمر، تتحقق ميزة عزيزة اسمها السرية الأمامية (Forward Secrecy): من سرق مفتاح الخادم اليوم فلن يستطيع فك تسجيلات الأمس، لأن مفاتيح تلك الجلسات تبادلت وماتت. هكذا صار TLS العمود الفقري ليس للويب وحده، بل للبريد والمكالمات وتحديثات التطبيقات أيضًا."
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
      "أصدرت هيئة IETF بروتوكول TLS 1.3 عام 2018 في الوثيقة RFC 8446، فاختصرت المصافحة إلى جولة واحدة وحذفت الخوارزميات المتقادمة كلها تقريبًا.",
      "أُجبر SSL 3.0 على التقاعد بعد هجوم POODLE عام 2014 الذي أثبت إمكانية فك أجزاء من الجلسة، ومنذ 2020 عطّلت المتصفحات الرئيسية بروتوكولي TLS 1.0 و1.1 كليًا.",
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
        "narration": "العميل يفتتح الآن المصافحة: رسالة ClientHello تحمل قائمة أطقم التشفير التي يفهمها ومفتاحه المؤقت، وتنجرف نحو الخادم. الخادم يقرؤها ويجهّز اختياره.",
        "duration": 10
      },
      {
        "id": "cert",
        "title": "الشهادة وهوية الخادم",
        "narration": "الخادم يجيب بـServerHello مع الطقم المختار، ثم يعرض شهادته. شاهدوا المتصفح يتتبع سلسلة الثقة: شهادة الموقع موقَّعة من وسيط، والوسيط موقَّع من جهة جذر موجودة في مخزن الثقة — مُرَرَّت الفحوص كلها، فالهوية مؤكدة.",
        "duration": 13
      },
      {
        "id": "keys",
        "title": "المفتاح الذي لم يسافر",
        "narration": "الآن التبادل الإيمائي: كل طرف يخلط مفتاحه المؤقت بمفتاحه الخاص ويرسل الناتج فقط. انظروا إلى اللوحة: المفتاح المشترك يتكوّن عند الطرفين معًا، وخط التنصت في المنتصف لا يظهر له أي شيء — المفتاح لم يعبر الأسلاك قط.",
        "duration": 13
      },
      {
        "id": "session",
        "title": "جلسة مشفَّرة",
        "narration": "انتهت المصافحة وبدأت الجلسة: كل بايت يسافر الآن بتشفير متماثل سريع. لاحظوا الحزمة في منتصف الطريق — محتواها مبهم تمامًا لكل من عداهما، وتصل إلى الطرف الآخر فتُفك فورًا.",
        "duration": 11
      },
      {
        "id": "finished",
        "title": "الختام والقفل",
        "narration": "رسالتا Finished تعبران في الاتجاهين، وتأكيد السلامة يختم كل شيء. القفل يظهر الآن في شريط المتصفح بجواره https — وكل هذا تم في جولة واحدة بفضل TLS 1.3.",
        "duration": 10
      }
    ],
    "en": [
      {
        "id": "hello",
        "title": "The first greeting",
        "narration": "The client now opens the handshake: a ClientHello carrying the list of cipher suites it understands and its ephemeral key drifts toward the server. The server reads it and prepares its choice.",
        "duration": 10
      },
      {
        "id": "cert",
        "title": "The certificate and the server's identity",
        "narration": "The server answers with ServerHello and the chosen suite, then presents its certificate. Watch the browser trace the chain of trust: the site's certificate is signed by an intermediate, and the intermediate by a root sitting in the trust store — every check passed, identity confirmed.",
        "duration": 13
      },
      {
        "id": "keys",
        "title": "The key that never traveled",
        "narration": "Now the ephemeral exchange: each side blends its ephemeral key with its private key and sends only the result. Look at the panel: the shared key forms at both ends together, while the tap in the middle shows nothing at all — the key never crossed the wire.",
        "duration": 13
      },
      {
        "id": "session",
        "title": "The encrypted session",
        "narration": "The handshake is over and the session begins: every byte now travels with fast symmetric encryption. Watch the packet mid-flight — its contents are fully scrambled to anyone but the two ends, and it unlocks instantly on arrival.",
        "duration": 11
      },
      {
        "id": "finished",
        "title": "Finished and the padlock",
        "narration": "Two Finished messages cross in both directions, and the integrity check seals everything. The padlock now appears in the browser bar beside https — and all of it happened in a single round trip thanks to TLS 1.3.",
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
