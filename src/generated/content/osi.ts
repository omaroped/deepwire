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
        "narration": "أمامكم برج من سبع طبقات مضاءة، كل طابق يحمل لوحة باسمه. هذه خريطة OSI كاملة: من التطبيق في القمة إلى الفيزيائي في القاعدة — لكل طابق وظيفة واحدة لا يشاركه فيها أحد.",
        "duration": 10
      },
      {
        "id": "top",
        "title": "الطوابق العليا: عالم البرامج",
        "narration": "تتوهج الطوابق الثلاثة العليا الآن: التطبيق حيث يعمل متصفحكم، والعرض الذي يترجم الصيغ ويتولى التشفير، والجلسة التي تدير الحوار وتغلق. هنا يسكن كل ما تلمسه عيونكم كمستخدمين.",
        "duration": 11
      },
      {
        "id": "bottom",
        "title": "الطوابق السفلى: عالم الأسلاك",
        "narration": "النزول الآن إلى الطوابق الأربعة السفلى: النقل يرتب المقاطع ويضمن الكمال، والشبكة تكتب عنوان IP وتختار الطريق، وربط البيانات يسلم الإطار داخل الحي بعنوان MAC، والفيزيائي يحوّل البتات إلى نبضات في السلك.",
        "duration": 12
      },
      {
        "id": "down",
        "title": "النزول والتغليف",
        "narration": "رسالة كُتبت في الطابق السابع وبدأت النزول: عند كل طابق يضاف غلاف جديد بلون الطابق — راقبوا الحزمة تتسمك طبقةً بعد طبقة حتى تخرج من القاعدة بغلافها الكامل. هذا هو التغليف (Encapsulation).",
        "duration": 13
      },
      {
        "id": "up",
        "title": "الصعود والتعرية",
        "narration": "البرج المقابل يستقبل الحزمة بغلافها الكامل فتبدأ الصعود: كل طابق ينزع الغلاف الذي وضعه نظيره ويقرأ ما يخصه وحده. عند الطابق السابع تصل الرسالة عارية من كل غلاف — كما كُتبت تمامًا.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "tower",
        "title": "A tower of seven floors",
        "narration": "Before you stands a tower of seven lit floors, each carrying a nameplate. This is the complete OSI map: from Application at the summit to Physical at the base — every floor has one function shared with no one else.",
        "duration": 10
      },
      {
        "id": "top",
        "title": "The upper floors: the world of software",
        "narration": "The top three floors light up now: Application, where your browser lives; Presentation, translating formats and handling encryption; and Session, managing the dialogue and closing it. Everything your eyes touch as a user lives here.",
        "duration": 11
      },
      {
        "id": "bottom",
        "title": "The lower floors: the world of wires",
        "narration": "The descent now reaches the four lower floors: Transport orders segments and guarantees completeness; Network writes the IP address and chooses the route; Data Link delivers the frame around the neighborhood by MAC; and Physical turns bits into pulses on the wire.",
        "duration": 12
      },
      {
        "id": "down",
        "title": "Descending and wrapping",
        "narration": "A message written on the seventh floor begins its descent: at each floor a new wrapper is added in that floor's color — watch the packet thicken layer by layer until it exits the base fully wrapped. This is Encapsulation.",
        "duration": 13
      },
      {
        "id": "up",
        "title": "Ascending and unwrapping",
        "narration": "The opposite tower receives the fully wrapped packet and the climb begins: each floor strips the wrapper its counterpart added and reads only what concerns it. On the seventh floor the message arrives bare of every wrapper — exactly as it was written.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "رسالة تنزل برج OSI فيتغلف بطبقة جديدة عند كل طابق، تعبر الوصلة بين البرجين، ثم تصعد البرج المقابل فتُعرّى غلافًا بعد غلاف حتى القمة.",
    "en": "A message descends the OSI tower gaining a wrapper at every floor, crosses the link between the towers, then climbs the far tower shedding wrapper after wrapper to the summit."
  }
};
