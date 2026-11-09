/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept osi — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const osi: BilingualConcept = {
  "meta": {
    "id": "osi",
    "module": "networking",
    "phase": 2,
    "order": 3,
    "minutes": 9,
    "difficulty": 2
  },
  "ar": {
    "title": "نموذج OSI",
    "tagline": "طبقات الشبكة السبع",
    "overview": [
      "حين تفتحون صفحة ويب، تشترك في اللحظة نفسها قوى لا ترونها: تطبيق يفهم الطلب، ومشفِّر يحفظ السر، وناقل يضمن الكمال، وموجِّه يعبر القارات، وكابل يحمل النبض. كيف يتفق مهندسو العالم على تقسيم هذا التعقيد فيما بينهم؟ الجواب الذي صاغته المنظمة الدولية للتوحيد القياسي (ISO) عام 1984 هو النموذج المرجعي للوصل البيني للأنظمة المفتوحة (OSI): سبع طبقات فوق بعضها، لكل طبقة مهمة واحدة، تقدم خدمتها لمن فوقها وتستقبل خدمة ممن تحتها.",
      "تُعَدُّ الطبقات من الأسفل إلى الأعلى: الفيزيائية (Physical) تحوّل البتات إلى نبضات كهربائية أو ضوئية في السلك، وربط البيانات (Data Link) ينقل الإطارات داخل الشبكة المحلية بعناوين MAC. وفوقهما الشبكة (Network) وهي مسكن بروتوكول IP والتوجيه بين الشبكات، ثم النقل (Transport) حيث يعمل TCP و UDP على اكتمال الرسالة وترتيبها. وتعلوها الجلسة (Session) التي تفتح الحوار وتغلقه، والعرض (Presentation) الذي يترجم الصيغ ويتولى التشفير، وأخيرًا التطبيق (Application) وهو الطبقة التي تلامسها برامجكم مباشرة. وحين ترسلون رسالة، تنزل من السابعة إلى الأولى وتضيف كل طبقة ترويستها الخاصة حول المعطيات — وهذا هو التغليف (Encapsulation)، ولهذا يتغير اسم الحمولة من طبقة إلى أخرى: بيانات فمقاطع فحزم فإطارات فبتات.",
      "المفارقة أن الإنترنت لا يعمل بنموذج OSI أصلًا، بل بنموذج TCP/IP الأبسط ذي الطبقات الأربع الذي انتصر عمليًا في ثمانينيات القرن الماضي وتسعينياته. لكن OSI لم يمت قط: صار اللغة المشتركة التي يتهجى بها المهندسون المشكلات — «المشكلة في الطبقة الأولى» تعني كابلًا مفصولًا، و«في الطبقة الثالثة» تعني عنونةً وتوجيهًا، وهكذا يقفز التشخيص من طابق إلى طابق بدل الغرق في التفاصيل كلها معًا. وحين يعجز كل شيء، يمازح المهندسون بعضهم بأن العطل «في الطبقة الثامنة» — ويعنون بها المستخدم نفسه."
    ],
    "analogy": {
      "title": "بناية الطوابق السبعة",
      "text": "تخيَّلوا برج مراسلة من سبعة طوابق يقابله برج مماثل على الجهة الأخرى من الشارع. تُكتب الرسالة في الطابق السابع، ثم تنزل: السادس ينسقها بصيغة يفهمها الطرفان، والخامس يفتح جلسة الحوار، والرابع يقسمها ويرقمها، والثالث يكتب العنوان الكامل بالمدينة والحي، والثاني يحدد من يسلمها داخل الشارع، والأول يضعها فعليًا في سيارة البريد. وفي البرج المقابل تصعد الرسالة الطوابق نفسها بترتيب معاكس، وينزع كل طابق الغلاف الذي وضعه نظيره — حتى تصل إلى الطابق السابع نقيةً كما كُتبت. ولو تعطل طابق واحد توقفت الرسالة عنده بالضبط؛ ولهذا يبدأ الفنيون بفحص الطابق الأول قبل الصعود."
    },
    "keyTerms": [
      {
        "term": "OSI Model",
        "ar": "نموذج الوصل البيني المفتوح",
        "definition": "الإطار المرجعي الذي يقسم الاتصال الشبكي إلى سبع طبقات مستقلة المهام."
      },
      {
        "term": "Encapsulation",
        "ar": "التغليف",
        "definition": "إضافة كل طبقة ترويستها الخاصة حول معطيات الطبقة الأعلى أثناء نزولها من المرسل."
      },
      {
        "term": "Application Layer",
        "ar": "طبقة التطبيق",
        "definition": "الطبقة السابعة التي تتعامل معها البرامج مباشرة كالمتصفح والبريد."
      },
      {
        "term": "Transport Layer",
        "ar": "طبقة النقل",
        "definition": "الطبقة الرابعة التي يعمل فيها TCP و UDP لضمان اكتمال الرسالة وترتيبها."
      },
      {
        "term": "Network Layer",
        "ar": "طبقة الشبكة",
        "definition": "الطبقة الثالثة، مسكن بروتوكول IP والتوجيه بين الشبكات."
      },
      {
        "term": "PDU",
        "ar": "وحدة معطيات البروتوكول",
        "definition": "اسم الحمولة في كل طبقة: بيانات، فمقاطع، فحزم، فإطارات، فبتات."
      }
    ],
    "realWorld": [
      "اعتمدت ISO نموذج OSI في معيارها 7498 عام 1984، وما زالت كتب الشبكات حول العالم تدرّس ترتيبه نفسه بعد أربعة عقود.",
      "يحفظ طلاب الشبكات عبارة Please Do Not Throw Sausage Pizza Away لتذكر الطبقات السبع صعودًا من الفيزيائية إلى التطبيق.",
      "حين يمازح مهندسو الشبكات بأن العطل «في الطبقة الثامنة» فهم يعنون المستخدم نفسه — نكتة عالمية تحفظ مكان الطبقات السبع في ثقافة المهنة."
    ]
  },
  "en": {
    "title": "The OSI Model",
    "tagline": "The seven layers of networking",
    "overview": [
      "When you open a web page, unseen forces join in at the very same moment: an application that understands the request, an encryptor guarding the secret, a carrier guaranteeing completeness, a router crossing continents, and a cable carrying the pulse. How do the world's engineers agree on dividing that complexity among themselves? The answer, framed by the International Organization for Standardization (ISO) in 1984, is the Open Systems Interconnection model (OSI): seven layers stacked one atop another, each with a single job, offering its service to the layer above and consuming the service of the layer below.",
      "The layers are counted from the bottom: Physical turns bits into electrical or optical pulses on the wire, and Data Link moves frames around the local network using MAC addresses. Above them sits Network — the home of IP and routing between networks — and then Transport, where TCP and UDP work on the message's completeness and ordering. Higher still, Session opens and closes the dialogue, Presentation translates formats and handles encryption, and finally Application is the layer your programs touch directly. When you send a message, it descends from the seventh layer to the first, each layer adding its own header around the data — this is Encapsulation, and it's why the payload's name changes from layer to layer: data, then segments, then packets, then frames, then bits.",
      "The irony is that the internet doesn't actually run on OSI — it runs on the simpler four-layer TCP/IP model that won out in practice during the 1980s and 1990s. Yet OSI never died: it became the shared language engineers spell their problems in — \"it's a layer 1 issue\" means an unplugged cable, \"layer 3\" means addressing and routing, and so diagnosis hops floor by floor instead of drowning in every detail at once. And when everything else fails, engineers joke that the fault is \"at layer 8\" — by which they mean the user."
    ],
    "analogy": {
      "title": "The seven-story building",
      "text": "Imagine a mail tower of seven floors facing an identical tower across the street. The message is written on the seventh floor, then descends: the sixth formats it in a shape both sides understand, the fifth opens the dialogue, the fourth splits and numbers it, the third writes the full address with city and district, the second decides who delivers it along the street, and the first physically loads it into the mail van. In the opposite tower the message climbs the same floors in reverse, and each floor strips the wrapping its counterpart added — until it reaches the seventh floor as pure as it was written. If one floor breaks down, the message stops right there; which is why technicians check the first floor before climbing."
    },
    "keyTerms": [
      {
        "term": "OSI Model",
        "ar": "OSI model",
        "definition": "The reference framework dividing network communication into seven layers of independent responsibility."
      },
      {
        "term": "Encapsulation",
        "ar": "Encapsulation",
        "definition": "Each layer adding its own header around the layer above's data as it descends from the sender."
      },
      {
        "term": "Application Layer",
        "ar": "Application layer",
        "definition": "The seventh layer your programs deal with directly — browser, email, and friends."
      },
      {
        "term": "Transport Layer",
        "ar": "Transport layer",
        "definition": "The fourth layer where TCP and UDP work to guarantee the message's completeness and order."
      },
      {
        "term": "Network Layer",
        "ar": "Network layer",
        "definition": "The third layer — home of the IP protocol and routing between networks."
      },
      {
        "term": "PDU",
        "ar": "Protocol data unit",
        "definition": "The payload's name at each layer: data, segments, packets, frames, bits."
      }
    ],
    "realWorld": [
      "The ISO adopted the OSI model in its standard 7498 in 1984, and networking textbooks worldwide still teach the same layer order four decades later.",
      "Networking students memorize the sentence \"Please Do Not Throw Sausage Pizza Away\" to recall the seven layers upward from Physical to Application.",
      "When network engineers joke that a fault is \"at layer 8,\" they mean the user — a global joke that preserves the seven layers' place in the profession's culture."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "tower",
        "title": "برج من سبع طبقات",
        "narration": "الفكرة: النموذج يقسم عمل الشبكة إلى سبع طبقات، لكل طبقة وظيفة واحدة لا تشاركها فيها غيرها: على المسرح برج من سبعة طوابق مرقمة من 7 في القمة إلى 1 في القاعدة. مثال بالأرقام: من الأعلى 7 التطبيق، 6 العرض، 5 الجلسة، 4 النقل، 3 الشبكة، 2 ربط البيانات، 1 الفيزيائي — سبعة أرقام لسبع وظائف، وبها يقول المهندس «المشكلة في الطبقة 3». خطأ شائع: أن الإنترنت يعمل فعلًا بسبع طبقات OSI — لا؛ OSI نموذج مرجعي للفهم، أما الإنترنت فيعمل بحزمة ⁦TCP/IP⁩ التي تدمج الطبقات الثلاث العليا في طبقة تطبيق واحدة. في الواقع: صدر النموذج عن منظمة ⁦ISO⁩ بالمعيار ⁦ISO 7498⁩ عام 1984، ولا يزال أسرع طريقة لتحديد موضع العطل.",
        "duration": 10
      },
      {
        "id": "top",
        "title": "الطوابق العليا: عالم البرامج",
        "narration": "الفكرة: الطوابق الثلاثة العليا هي عالم البرامج: على المسرح تتوهج الطوابق 7 و6 و5، ولكل منها لوحة بوظيفتها — متصفحكم، ثم ترجمة الصيغ والتشفير، ثم إدارة الحوار وإغلاقه. مثال بالأرقام: 3 طوابق من 7 تعمل داخل البرنامج نفسه، ولا تكتب فيها أي عنوان شبكة؛ العنوان يُكتب أسفل البرج في الطبقة 3. خطأ شائع: أن المتصفح نفسه هو الطبقة 7 — لا؛ المتصفح برنامج، والطبقة 7 هي البروتوكول الذي يتكلمه مثل ⁦HTTP⁩، وبرنامج البريد يتكلم بروتوكولًا آخر في الطبقة نفسها. في الواقع: حين تفتحون صفحة آمنة يعمل ⁦HTTP⁩ في الطبقة 7 فوق تشفير ⁦TLS⁩، ويُنسب هذا التشفير عادةً إلى الطبقة 6 في النموذج.",
        "duration": 11
      },
      {
        "id": "bottom",
        "title": "الطوابق السفلى: عالم الأسلاك",
        "narration": "الفكرة: الطوابق الأربعة السفلى هي عالم الأسلاك: على المسرح تتوهج الطوابق 4 و3 و2 و1 وبجانب كل منها وظيفتها — ترتيب المقاطع، ثم عنوان ⁦IP⁩ واختيار الطريق، ثم الإطار وعنوان ⁦MAC⁩ داخل الحي، ثم البتات نبضات في السلك. مثال بالأرقام: عنوان ⁦IPv4⁩ في الطبقة 3 طوله 32 بتًا، وعنوان ⁦MAC⁩ في الطبقة 2 طوله 48 بتًا أي 6 بايت، والوحدة تسمى مقطعًا في الطبقة 4 وحزمة في 3 وإطارًا في 2 وبتات في 1. خطأ شائع: أن عنوان ⁦MAC⁩ يرافق الرسالة من المرسل إلى المستلم الأخير — لا؛ يتبدل عند كل قفزة بين جهازين متجاورين، أما عنوان ⁦IP⁩ فيبقى كما هو. في الواقع: إطار ⁦Ethernet⁩ الواحد يحمل حتى 1500 بايت من البيانات، وهذا حد الوحدة ⁦MTU⁩ المعتاد.",
        "duration": 12
      },
      {
        "id": "down",
        "title": "النزول والتغليف",
        "narration": "الفكرة: في النزول يلتف كل طابق حول الرسالة بغلاف خاص به فتتسمك الحزمة طبقةً بعد طبقة: على المسرح نواة «الرسالة» من الطبقة 7 وحولها ست حلقات ملونة موسومة L6 إلى L1، حلقة لكل طابق تحتها. مثال بالأرقام: رسالة من 100 بايت — ⁦TCP⁩ يضيف ترويسة 20 بايت فتصير 120، و⁦IP⁩ يضيف 20 فتصير 140، و⁦Ethernet⁩ يضيف 14 في المقدمة و4 في الذيل (حقل ⁦FCS⁩) فيخرج إطار من 158 بايتًا (أحجام ترويسات حقيقية بلا خيارات؛ المسرح يوسم كل حلقة بما أضافته من بايتات وبحجمها الجاري). خطأ شائع: أن الطبقات الست كلها تضيف ترويسة — لا؛ في الحزمة الفعلية تضيفها الطبقات 4 و3 و2 فقط، والمسرح يرسم حلقة لكل طابق للتعليم، أما الطبقة 1 فتحوّل الإطار إلى إشارات. في الواقع: يعرض ⁦Wireshark⁩ هذه الأغلفة بهذا الترتيب بالضبط: Ethernet ثم IPv4 ثم TCP ثم البيانات.",
        "duration": 13
      },
      {
        "id": "up",
        "title": "الصعود والتعرية",
        "narration": "الفكرة: الجهاز المستقبِل يصعد برجه فينزع كل طابق غلاف نظيره ويقرأ ما يخصه وحده: على المسرح تذوب الحلقات من الخارج إلى الداخل حتى تبقى الرسالة عارية وعليها علامة صح. مثال بالأرقام: الإطار 158 بايتًا — الطبقة 2 تنزع 14 و4 فيبقى 140، والطبقة 3 تنزع 20 فيبقى 120، والطبقة 4 تنزع 20 فيبقى 100، وهي الرسالة كما كُتبت تمامًا. خطأ شائع: أن طبقة الشبكة تقرأ محتوى الرسالة — لا؛ كل طبقة تقرأ غلافها فقط وتمرر الباقي حمولةً لا تفتحها. في الواقع: الموجِّه يفتح حتى الطبقة 3 ليقرأ عنوان ⁦IP⁩، والمحوّل ⁦Switch⁩ يقف عند الطبقة 2 ويقرأ عنوان ⁦MAC⁩. سؤال سريع: وصل إطار حجمه 158 بايتًا فيه ترويسة ⁦Ethernet⁩ 14 وذيل 4 وترويسة ⁦IP⁩ 20 وترويسة ⁦TCP⁩ 20 — كم بايتًا تبلغ الرسالة؟ أ) 100 ب) 120 ج) 140. الجواب: أ — 158 − 14 − 4 − 20 − 20 = 100 بايت.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "tower",
        "title": "A tower of seven floors",
        "narration": "The idea: the model splits the network's work into seven layers, each with one function nobody else shares: on stage a tower of seven floors numbered from 7 at the summit down to 1 at the base. Worked example: from the top, 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical — seven numbers for seven functions, which is how an engineer says \"the problem is at layer 3\". Common mistake: that the internet really runs on seven OSI layers — no; OSI is a reference model for understanding, while the internet runs on the TCP/IP suite, which folds the top three layers into one application layer. In real life: the model was published by ISO as standard ISO 7498 in 1984, and it is still the fastest way to say where a fault sits.",
        "duration": 10
      },
      {
        "id": "top",
        "title": "The upper floors: the world of software",
        "narration": "The idea: the top three floors are the world of software: on stage floors 7, 6 and 5 glow, each with a plate naming its job — your browser, then format translation and encryption, then managing the dialogue and closing it. Worked example: 3 floors out of 7 work inside the program itself, and none of them writes a network address; the address is written lower in the tower, at layer 3. Common mistake: that the browser itself is layer 7 — no; the browser is a program, and layer 7 is the protocol it speaks, such as HTTP, while a mail program speaks another protocol on the same layer. In real life: when you open a secure page, HTTP runs at layer 7 on top of TLS encryption, and that encryption is usually assigned to layer 6 of the model.",
        "duration": 11
      },
      {
        "id": "bottom",
        "title": "The lower floors: the world of wires",
        "narration": "The idea: the four lower floors are the world of wires: on stage floors 4, 3, 2 and 1 glow, each with its job beside it — ordering segments, then the IP address and the route, then the frame and the MAC around the neighborhood, then bits as pulses on the wire. Worked example: an IPv4 address at layer 3 is 32 bits long, a MAC address at layer 2 is 48 bits, i.e. 6 bytes, and the unit is called a segment at layer 4, a packet at 3, a frame at 2 and bits at 1. Common mistake: that the MAC address travels with the message from sender to final receiver — no; it changes at every hop between two neighbors, while the IP address stays the same. In real life: one Ethernet frame carries up to 1500 bytes of data, which is the usual MTU limit.",
        "duration": 12
      },
      {
        "id": "down",
        "title": "Descending and wrapping",
        "narration": "The idea: on the way down each floor wraps the message in a wrapper of its own, so the packet thickens layer by layer: on stage the \"message\" core from layer 7 with six colored rings around it tagged L6 to L1, one ring per floor below it. Worked example: a 100-byte message — TCP adds a 20-byte header to make 120, IP adds 20 to make 140, and Ethernet adds 14 in front and 4 behind (the FCS field), so a 158-byte frame leaves (real header sizes without options; the stage tags each ring with its added bytes and running size). Common mistake: that all six lower layers add a header — no; in a real packet only layers 4, 3 and 2 do, and the stage draws one ring per floor for teaching, while layer 1 turns the frame into signals. In real life: Wireshark shows these wrappers in exactly this order: Ethernet, then IPv4, then TCP, then the data.",
        "duration": 13
      },
      {
        "id": "up",
        "title": "Ascending and unwrapping",
        "narration": "The idea: the receiving machine climbs its own tower and each floor strips its counterpart's wrapper and reads only what concerns it: on stage the rings dissolve from the outside in until the bare message is left with a check mark. Worked example: the 158-byte frame — layer 2 removes 14 and 4 leaving 140, layer 3 removes 20 leaving 120, layer 4 removes 20 leaving 100, which is the message exactly as it was written. Common mistake: that the network layer reads the message's content — no; each layer reads only its own wrapper and passes the rest on as a payload it does not open. In real life: a router opens the packet up to layer 3 to read the IP address, while a switch stops at layer 2 and reads the MAC address. Quick check: a 158-byte frame arrives with a 14-byte Ethernet header, a 4-byte trailer, a 20-byte IP header and a 20-byte TCP header — how many bytes is the message? A) 100 B) 120 C) 140. Answer: A — 158 − 14 − 4 − 20 − 20 = 100 bytes.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "رسالة تنزل برج OSI فيتغلف بطبقة جديدة عند كل طابق، تعبر الوصلة بين البرجين، ثم تصعد البرج المقابل فتُعرّى غلافًا بعد غلاف حتى القمة.",
    "en": "A message descends the OSI tower gaining a wrapper at every floor, crosses the link between the towers, then climbs the far tower shedding wrapper after wrapper to the summit."
  }
};
