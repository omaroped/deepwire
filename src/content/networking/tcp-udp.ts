/* ============================================================
   TCP مقابل UDP — content record (EMITTED from
   courses/networking via assemble+recordFromPackage — do not
   hand-edit; re-emit after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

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
          "narration": "الفكرة: على المسرح بروتوكولان يسلّمان الحزم نفسها بطريقتين مختلفتين تمامًا: TCP يبني قناة مرتّبة مضمونة الوصول، وUDP يقذف نقاطًا مستقلة كل نقطة على حدة. مثال بالأرقام: بطاقة TCP تحمل سلسلة من 4 مربعات متصلة بثلاث وصلات — كل مربع يعتمد على ما قبله، وبطاقة UDP تحمل 5 نقاط مستقلة بلا وصلة واحدة بينها؛ وتسمّي كل بطاقة أصغر ترويسة لها: ترويسة TCP من 20 بايت مقابل ترويسة UDP من 8 بايت. خطأ شائع: أن UDP مجرد TCP «أسرع وأرخص» — لا؛ هما فلسفتان مختلفتان: TCP يدفع ثمن الترتيب والضمان بانتظار وتأكيدات، وUDP يتخلّى عن الضمان كله مقابل الإطلاق الفوري. في الواقع: كل صفحة ويب تفتحونها تصل عبر TCP، وكل مكالمة صوت تحمل حمولتها عبر UDP — والاختيار بينهما قرار هندسي تتخذه كل خدمة على الإنترنت صراحة.",
          "duration": 10
        },
        {
          "id": "handshake",
          "title": "المصافحة الثلاثية",
          "narration": "الفكرة: قبل أي بيانات يتبادل الطرفان ثلاث رسائل تحكم يفتح بعضها بعضًا: العميل يعرض تسلسله، والخادم يرد مؤكدًا استلامه فور وصوله، ثم يختم العميل — وبعد الثالثة يصبح الاتصال ⁦ESTABLISHED⁩. مثال بالأرقام: على المسرح ثلاث بطاقات بالترتيب: ⁦SYN seq=1000⁩ ثم ⁦SYN-ACK seq=2000 ack=1001⁩ ثم ⁦ACK ack=2001⁩ — والرقم 1001 يعني «وصلني كل شيء حتى 1000»، وكل رد ينطلق لحظة وصول سابقه بالضبط. خطأ شائع: أن هذه الرسائل الثلاث تحمل بيانات المستخدم — لا؛ هي علامات تحكم فقط، وأول بايت بيانات يسافر بعد اكتمال المصافحة. في الواقع: كل اتصال HTTPS يبدأ بهذه الرسائل الثلاث بالضبط، وأداة مثل ⁦Wireshark⁩ تريها في أول ثلاثة أسطر من أي التقاط.",
          "duration": 13
        },
        {
          "id": "reliability",
          "title": "ثمن الموثوقية",
          "narration": "الفكرة: موثوقية TCP تُشترى بصمت: حين تضيع حزمة لا يُعاد الإرسال فورًا بل بعد مهلة محسوبة، لئلا يُغرق التكرارُ الشبكةَ بحزم لا أحد يحتاجها. على المسرح مسار الحزم بين الطرفين وعلامة ✗ عند الحزمة الضائعة، وبعد شريط المهلة يخرج سهم الإعادة ⟳ حاملًا الحزمة نفسها. مثال بالأرقام: ⁦seq=1000⁩ وصلت وأُكدت فورًا، و⁦seq=2000⁩ ضاعت (علامة ✗) — وبعد انتهاء المهلة تُعاد الحزمة نفسها برقمها نفسه ⁦seq=2000⁩ مع علامة الإعادة ⟳ وتُؤكد. خطأ شائع: أن الضياع يظهر للمستخدم خطأً أو صفحة مكسورة — لا؛ TCP يعيد الإرسال خلف الكواليس والمتصفح لا يشعر بشيء. في الواقع: شبكة منزلكم تفقد حزمًا كل يوم، وصفحة تفتح «بشكل طبيعي» خلفها إعادات إرسال لم تروها.",
          "duration": 12
        },
        {
          "id": "speed",
          "title": "سرعة UDP",
          "narration": "الفكرة: UDP لا يصافح ولا ينتظر إشعارًا: كل مخطط بيانات ينطلق فور تشكيله، وما ضاع لا يُعاد — التيار أهم من القطعة. مثال بالأرقام: على المسرح 5 حزم تنطلق تباعًا، والثالثة تضيع (علامة ✗) ولا تُعاد أبدًا، فالحزمة الرابعة والخامسة تكملان فورًا دون أي انتظار، وكل مخطط بيانات يحمل ترويسة UDP من 8 بايت فقط. خطأ شائع: أن UDP «معطوب» لأنه لا يعيد الإرسال — لا؛ هذا تصميم مقصود: في البث الحي الحزمةُ المتأخرة لا قيمة لها أصلًا، فالإعادة تزيد التأخير ولا ترجع اللحظة الضائعة. في الواقع: الصوت والفيديو الحي يُحملان عادة عبر ⁦RTP⁩ فوق UDP — «التقطيع» الذي تسمعونه أثمن من صمت طويل.",
          "duration": 11
        },
        {
          "id": "uses",
          "title": "متى تستخدمون كلاً منهما؟",
          "narration": "الفكرة: لا بروتوكول «أفضل» مطلقًا: لكل خدمة قرارها — ما يجب أن يصل كاملًا ومرتبًا يسلك TCP، وما يجب أن يصل الآن يسلك UDP. مثال بالأرقام: على المسرح 6 خدمات: 3 منها تسلك TCP (الويب و⁦SSH⁩ والبريد) و3 تسلك UDP (البث والمكالمات والألعاب)؛ والمنافذ على الشارات: 443 و22 و25 لـTCP، و5004 و5060 و27015 لـUDP. خطأ شائع: أن الخدمة تختار بروتوكولها عشوائيًا — لا؛ القرار صريح ومقصود: خادم الويب يتكلم TCP على المنفذ 443، ولعبة سحابية ترسل حالتها عبر UDP لأن تأخيرها أعدى من فقد حزمة. في الواقع: خادم واحد حقيقي يخدم البروتوكولين معًا في الوقت نفسه على منافذ مختلفة، والاختيار مكتوب صراحة في إعدادات كل خدمة. سؤال سريع: تطبيق مكالمات صوتية يفقد أحيانًا مقطعًا من الكلام لكنه يستمر فورًا — أي بروتوكول يحمل هذا الصوت ولماذا؟ أ) TCP لأنه يضمن الوصول ب) UDP لأن اللحظية أثمن من إعادة الإرسال ج) كلاهما معًا لكل حزمة. الجواب: ب — الصوت الحي لا يحتمل انتظار الإعادة، فالحزمة المتأخرة لا قيمة لها.",
          "duration": 11
        }
      ],
      "en": [
        {
          "id": "two",
          "title": "Two protocols, two philosophies",
          "narration": "The idea: two protocols deliver the same packets in two opposite ways: TCP builds an ordered, guaranteed channel, while UDP fires independent datagrams, each on its own. On stage two cards side by side: a TCP card whose squares hang in a linked chain and a UDP card whose dots scatter free with no link. Worked example: the TCP card carries a chain of 4 linked squares joined by 3 connectors — each square depends on the one before it; the UDP card carries 5 independent dots with not a single link between them; each card also names its smallest header: a 20-byte TCP header against an 8-byte UDP header. Common mistake: that UDP is just a \"faster, cheaper TCP\" — no; these are two philosophies: TCP pays for ordering and guarantees with waiting and acknowledgments, while UDP trades every guarantee for instant launch. In real life: every web page you open arrives over TCP and every voice call carries its payload over UDP — and choosing between them is an engineering decision every internet service makes explicitly.",
          "duration": 10
        },
        {
          "id": "handshake",
          "title": "The three-way handshake",
          "narration": "The idea: before any data, the two ends exchange three control messages that open one another: the client offers its sequence, the server acknowledges it the moment it lands, the client seals it — and after the third message the connection is ⁦ESTABLISHED⁩. Worked example: three chips on stage in order: ⁦SYN seq=1000⁩, then ⁦SYN-ACK seq=2000 ack=1001⁩, then ⁦ACK ack=2001⁩ — the number 1001 means \"everything up to 1000 arrived\", and every reply departs exactly when its predecessor lands. Common mistake: that these three messages carry user data — no; they are control markers only, and the first data byte travels after the handshake completes. In real life: every HTTPS connection begins with exactly these three messages, and a tool like ⁦Wireshark⁩ shows them in the first three lines of any capture.",
          "duration": 13
        },
        {
          "id": "reliability",
          "title": "The price of reliability",
          "narration": "The idea: TCP buys reliability in silence: when a packet is lost it is not resent immediately but after a calculated timeout, so retransmit floods don't drown the network in duplicates nobody needs. On stage the packet lane between the two ends with the ✗ mark at the lost packet, and after the timeout bar the ⟳ resend arrow leaves carrying the very same packet. Worked example: ⁦seq=1000⁩ arrived and was acknowledged at once, while ⁦seq=2000⁩ was lost (the ✗ mark) — after the timeout the very same packet is resent under its same number ⁦seq=2000⁩ with the ⟳ mark, and is acknowledged. Common mistake: that the loss reaches the user as an error or a broken page — no; TCP resends behind the curtain and the browser notices nothing. In real life: your home network loses packets every day, and a page that opens \"normally\" has invisible retransmissions behind it.",
          "duration": 12
        },
        {
          "id": "speed",
          "title": "UDP speed",
          "narration": "The idea: UDP never handshakes and never waits for an acknowledgment: every datagram leaves the moment it is formed, and what is lost is not resent — the stream matters more than the piece. Worked example: 5 datagrams launch in order on stage; the third is lost (the ✗ mark) and never retried, so the fourth and fifth continue instantly without any waiting, and each datagram carries only the 8-byte UDP header. Common mistake: that UDP is \"broken\" because it doesn't retry — no; that is deliberate design: in live streaming a late packet is worthless to begin with, and retransmission adds delay without bringing the moment back. In real life: live voice and video usually ride ⁦RTP⁩ over UDP — the \"glitch\" you hear is cheaper than a long silence.",
          "duration": 11
        },
        {
          "id": "uses",
          "title": "When to use which?",
          "narration": "The idea: there is no universally \"better\" protocol: every service decides — what must arrive complete and ordered rides TCP, what must arrive now rides UDP. Worked example: 6 services on stage: 3 of them ride TCP (the web, ⁦SSH⁩ and email) and 3 ride UDP (streaming, calls and games); the ports on the chips are 443, 22 and 25 for TCP, and 5004, 5060 and 27015 for UDP. Common mistake: that a single service picks its protocol at random — no; the choice is explicit and deliberate: a web server speaks TCP on port 443, while a cloud game sends its state over UDP because delay is the deadlier enemy. In real life: one real server serves both protocols at the same time on different ports, and the decision is written plainly in every service's settings. Quick check: a voice-call app sometimes drops a fragment of speech but keeps going instantly — which protocol carries that audio, and why? a) TCP, because it guarantees arrival b) UDP, because being instant matters more than retransmitting c) both, for every packet. Answer: b — live audio cannot wait for a retry; a late packet is worthless.",
          "duration": 11
        }
      ]
    },
    "loop": {
      "ar": "المصافحة الثلاثية بحقيبتها السببية ثم تيار UDP المتدفق مع حزمة تضيع بلا التفات",
      "en": "The causal handshake followed by the flowing UDP stream with one un-mourned loss"
    }
  };
