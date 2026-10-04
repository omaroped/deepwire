/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept tcp-udp — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const tcpUdp: BilingualConcept = {
  "meta": {
    "id": "tcp-udp",
    "module": "networking",
    "phase": 3,
    "order": 1,
    "minutes": 9,
    "difficulty": 2
  },
  "ar": {
    "title": "TCP مقابل UDP",
    "tagline": "موثوقية مقابل سرعة",
    "overview": [
      "حين تُرسل البيانات عبر الإنترنت فهي تسافر على متن بروتوكول نقل، وأشهر بروتوكولين هما TCP (بروتوكول التحكم بالنقل) وUDP (بروتوكول بيانات المستخدم). كلاهما يسلِّم الحزم من جهاز إلى جهاز، لكنهما يختلفان اختلافًا فلسفيًا عميقًا: TCP يعدكم بوصول كل شيء مرتَّبًا كاملًا مهما كلَّف الأمر، بينما UDP يعدكم بسرعة آنية فقط — وما ضاع فقد ضاع. اختيار البروتوكول المناسب هو أحد أهم القرارات التي يتخذها مهندس الشبكات أو مطوِّر التطبيقات.",
      "يبني TCP موثوقيته على ثلاث ركائز: المصافحة الثلاثية (Three-way Handshake) التي تفتح الاتصال بتبادل SYN ثم SYN-ACK ثم ACK بأرقام تسلسل (Sequence Numbers) تُقرأ بدقة، وأرقام الإشعار بالاستلام (Acknowledgments) التي تؤكد كل حزمة تصل، وإعادة الإرسال (Retransmission) التي تنتظر انتهاء مهلة صامتة قبل إعادة إرسال ما لم يُؤكَّد. النتيجة اتصال يمكن الاعتماد عليه لصفحة ويب كاملة أو بريد إلكتروني — بثمنٍ هو البطء النسبي والحجم الإضافي.",
      "أما UDP فيرفض هذه الآليات كلها: لا مصافحة، ولا أرقام تسلسل، ولا انتظار إشعارات — مجرد «بيانات مستخدم» تُقذف نحو الوجهة فورًا. هذا ما يجعله بروتوكول البث المباشر والمكالمات الصوتية والألعاب السحابية: في هذه التطبيقات، حزمة وصلت متأخرة أسوأ من حزمة ضاعت أصلًا، فالصورة القديمة لا قيمة لها بعد فواتها. حتى DNS نفسه يستعلم غالبًا عبر UDP لأن سؤالًا واحدًا صغيرًا لا يستحق بناء اتصال كامل."
    ],
    "analogy": {
      "title": "البريد المسجَّل مقابل الرسائل الصوتية",
      "text": "TCP كالبريد المسجَّل: كل رسالة موقَّعة بالاستلام، وما لم يصل يُعاد إرساله حتى تطمئنوا. UDP كرسالة صوتية على مجموعة العائلة: ترسلونها مرة واحدة وتكملون حديثكم — من سمع سمع، ومن فاتته الجملة يسأل عنها إن أراد."
    },
    "keyTerms": [
      {
        "term": "Three-way Handshake",
        "ar": "المصافحة الثلاثية",
        "definition": "تبادل SYN و SYN-ACK و ACK الذي يفتح اتصال TCP قبل أي بيانات."
      },
      {
        "term": "Sequence Number",
        "ar": "رقم التسلسل",
        "definition": "رقم يميز كل بايت يرسله TCP فيمكن ترتيب الحزم وكشف الفاقد."
      },
      {
        "term": "ACK",
        "ar": "الإشعار بالاستلام",
        "definition": "رد يؤكد وصول البيانات حتى رقم محدد؛ غيابه يُشعل المؤقت."
      },
      {
        "term": "Retransmission",
        "ar": "إعادة الإرسال",
        "definition": "إعادة إرسال الحزم غير المُؤكَّدة بعد انتهاء مهلة الانتظار."
      },
      {
        "term": "Datagram",
        "ar": "بيانات المستخدم",
        "definition": "وحدة إرسال UDP المستقلة: لا ترتيب ولا ضمان، فقط عنوان وجهة."
      },
      {
        "term": "Timeout",
        "ar": "المهلة",
        "definition": "مدة الصمت التي ينتظرها TCP قبل افتراض الضياع والإعادة."
      }
    ],
    "realWorld": [
      "كل متصفح ويب على الأرض يفتح اتصالات TCP لكل صفحة HTTPS — المصافحة الثلاثية تحدث مليارات المرات في الدقيقة على مستوى العالم.",
      "مكالمات WhatsApp الصوتية تستخدم UDP عبر تقنية RTP: لهذا يظهر أحيانًا «تقطيع» في الصوت بدلًا من توقف المكالمة كاملة عند ازدحام الشبكة.",
      "بروتوكول QUIC الحديث (الذي يشغِّل HTTP/3) يبني موثوقية TCP فوق سرعة UDP — أفضل ما في العالمين في بروتوكول واحد."
    ]
  },
  "en": {
    "title": "TCP vs UDP",
    "tagline": "Reliability versus speed",
    "overview": [
      "When data crosses the internet it rides a transport protocol, and the two most famous are TCP (Transmission Control Protocol) and UDP (User Datagram Protocol). Both deliver packets from device to device, but they differ in deep philosophy: TCP promises everything arrives ordered and complete whatever the cost, while UDP promises instant speed only — what's lost is lost. Choosing the right protocol is one of the most consequential decisions a network engineer or application developer makes.",
      "TCP builds reliability on three pillars: the Three-way Handshake that opens every connection by exchanging SYN, then SYN-ACK, then ACK with carefully tracked Sequence Numbers; the Acknowledgments that confirm every delivered packet; and Retransmission that waits out a silent timeout before resending whatever went unconfirmed. The result is a connection you can trust with an entire web page or email — at the price of relative slowness and overhead.",
      "UDP refuses all of that machinery: no handshake, no sequence numbers, no acknowledgment waits — just datagrams hurled at the destination immediately. That is exactly why it powers live streaming, voice calls and cloud gaming: in those applications a late packet is worse than a lost one, because a stale video frame has no value. Even DNS itself usually queries over UDP, because one small question isn't worth building a whole connection."
    ],
    "analogy": {
      "title": "Registered mail vs voice notes",
      "text": "TCP is registered mail: every letter is signed for on delivery, and anything missing is resent until you're satisfied. UDP is a voice note on the family group chat: you send it once and move on — whoever heard, heard, and whoever missed a sentence can ask."
    },
    "keyTerms": [
      {
        "term": "Three-way Handshake",
        "ar": "Three-way handshake",
        "definition": "The SYN, SYN-ACK, ACK exchange that opens a TCP connection before any data."
      },
      {
        "term": "Sequence Number",
        "ar": "Sequence number",
        "definition": "A number identifying every byte TCP sends, enabling ordering and loss detection."
      },
      {
        "term": "ACK",
        "ar": "Acknowledgment",
        "definition": "A reply confirming receipt up to a given number; its absence starts the timer."
      },
      {
        "term": "Retransmission",
        "ar": "Retransmission",
        "definition": "Resending unacknowledged packets after the timeout expires."
      },
      {
        "term": "Datagram",
        "ar": "Datagram",
        "definition": "UDP's independent unit of delivery: no ordering, no guarantee, just a destination."
      },
      {
        "term": "Timeout",
        "ar": "Timeout",
        "definition": "The silence TCP waits out before assuming loss and resending."
      }
    ],
    "realWorld": [
      "Every web browser on Earth opens TCP connections for each HTTPS page — the three-way handshake happens billions of times per minute worldwide.",
      "WhatsApp voice calls run UDP via RTP: that's why congestion sounds like brief chop instead of a total call drop.",
      "The modern QUIC protocol (powering HTTP/3) builds TCP's reliability on top of UDP's speed — the best of both worlds in one protocol."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "two",
        "title": "بروتوكولان، فلسفتان",
        "narration": "على اليسار TCP: قنوات متصلة مرتَّبة تصل مضمونة. وعلى اليمين UDP: نقاط مستقلة تنطلق فورًا بلا وعد. طوال هذا المفهوم سنقارن بينهما وجهًا لوجه.",
        "duration": 10
      },
      {
        "id": "handshake",
        "title": "المصافحة الثلاثية",
        "narration": "قبل أي بيانات، يتبادل العميل والخادم ثلاث رسائل: SYN برقم تسلسل 1000، فيرد الخادم فور وصولها بـ SYN-ACK يحمل رقمه 2000 ويؤكد استلامه برقم 1001، ثم يختم العميل بـ ACK برقم 2001. الآن الاتصال ESTABLISHED — لاحظوا أن كل رد ينطلق لحظة وصول سابقه بالضبط.",
        "duration": 13
      },
      {
        "id": "reliability",
        "title": "ثمن الموثوقية",
        "narration": "حزمة seq=1000 وصلت وأُكِّدت، لكن seq=2000 ضاعت في الطريق. ماذا يفعل TCP؟ لا شيء — في البداية. المهلة صمت مقصود: انتظار محسوب قبل إعادة الإرسال، لئلا تُغرق الشبكة بالتكرار. بعد انتهاء المهلة تُعاد الحزمة وتُؤكَّد.",
        "duration": 12
      },
      {
        "id": "speed",
        "title": "سرعة UDP",
        "narration": "UDP لا يصافح ولا ينتظر: الحزم تنطلق تباعًا دون توقف، وحتى حين تضيع واحدة — كما ترون في السطر الرابع — يستمر التيار دون أن يلتفت إليها. في البث المباشر هذه ليست عيبًا بل ميزة: التأخير أعدو الضياع.",
        "duration": 11
      },
      {
        "id": "uses",
        "title": "متى تستخدمون كلاً منهما؟",
        "narration": "القاعدة العملية: ما يجب أن يصل كاملًا يسلك TCP — المواقع والبريد ونقل الملفات. وما يجب أن يصل آينًا يسلك UDP — البث والمكالمات والألعاب. لاحظوا أن كل خدمة في الشبكة اليوم تتخذ هذا القرار صراحةً.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "two",
        "title": "Two protocols, two philosophies",
        "narration": "On the left, TCP: ordered, connected lanes guaranteed to arrive. On the right, UDP: independent dots launched instantly with no promises. Throughout this concept we compare them face to face.",
        "duration": 10
      },
      {
        "id": "handshake",
        "title": "The three-way handshake",
        "narration": "Before any data, client and server exchange three messages: SYN with sequence 1000; the server — the moment it arrives — replies SYN-ACK carrying its own 2000 and acknowledging 1001; the client seals it with ACK 2001. The connection is now ESTABLISHED — note every reply departs exactly when its predecessor arrives.",
        "duration": 13
      },
      {
        "id": "reliability",
        "title": "The price of reliability",
        "narration": "seq=1000 arrived and was acknowledged, but seq=2000 was lost mid-flight. What does TCP do? Nothing — at first. The timeout is deliberate silence: calculated waiting before retransmission, so the network isn't flooded with duplicates. After the timeout the packet is resent and acknowledged.",
        "duration": 12
      },
      {
        "id": "speed",
        "title": "UDP speed",
        "narration": "UDP never handshakes and never waits: datagrams stream one after another without pause, and even when one is lost — watch the fourth row — the stream flows on without a glance. In live streaming that's not a flaw but a feature: latency, not loss, is the enemy.",
        "duration": 11
      },
      {
        "id": "uses",
        "title": "When to use which?",
        "narration": "The practical rule: what must arrive complete rides TCP — websites, email, file transfer. What must arrive now rides UDP — streaming, calls, games. Every service on the internet today makes this choice explicitly.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "المصافحة الثلاثية بحقيبتها السببية ثم تيار UDP المتدفق مع حزمة تضيع بلا التفات",
    "en": "The causal handshake followed by the flowing UDP stream with one un-mourned loss"
  }
};
