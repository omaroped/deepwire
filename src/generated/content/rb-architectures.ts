/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-architectures — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbArchitectures: BilingualConcept = {
  "meta": {
    "id": "rb-architectures",
    "module": "robotics",
    "phase": 3,
    "order": 5,
    "minutes": 8,
    "difficulty": 3
  },
  "ar": {
    "title": "DOS/NOS والعميل–الخادم",
    "tagline": "معماريات برمجيات الروبوتات",
    "overview": [
      "حين يوزَّع عقل الروبوت على حواسيب متعددة يقفز السؤال المعماري الأول: كيف تُنظَّم العلاقة بين نظام التشغيل والشبكة؟ في نمط نظام التشغيل الشبكي (NOS) يحتفظ كل جهاز بنظامه الكامل واستقلاله، ويقتصر دور الشبكة على ربط الأجهزة بطلبات صريحة: تطلبون ملفًا من جهاز آخر أو تستدعون خدمته وأنتم واعون بمكانه. أما نظام التشغيل اللامركزي (DOS) فيقلب المعادلة: نظام تشغيل واحد منطقيًا تتوزع خدماته — الجدولة والذاكرة والاتصال — على العقد كلها، فتُنفَّذ العملية أينما وُجد المورد وكأن الجميع جهاز واحد. وبين النمطين يقع طيف كامل من الحلول، ولكل اختيار ثمنه: استقلالية قوية في الأول، وشفافية أعمق في الثاني، وتعقيد بناء مضاعف في الثاني كذلك.",
      "وفي تطبيقات الروبوتات يجسّد نمط العميل–الخادم (Client–Server) النموذج الأول عمليًا: الروبوت خادم يعرض خدماته — قراءة حسّاس، تحريك مفصل، التقاط صورة — والعملاء من حوله يرسلون الطلبات ويتلقون الأجوبة، سواء كان العميل لوحة تحكم مشغّل أم عقدة تخطيط على حاسوب بعيد. وهذا جوهر ما يفعله وسيط مثل (ROS) بالخدمات: منظومة عقد مستقلة الحواسيب تتبادل طلبًا وجوابًا — شبكة تشغيل على طراز (NOS) تُنجزها طبقة برمجية لا نظام تشغيل. أما داخل الروبوت الواحد فتظهر المعمارية الطبقية: مستويات فوق مستويات من القرار، وأشهرها معمارية الإخضاع (Subsumption) التي بناها رودني بروكس عام 1986: سلوكيات بسيطة في القاع — تجنّب العوائق — تُخضَع تدريجيًا لسلوكيات أعلى — تجوّل ثم استكشاف — فتُكتم الأدنى حين يستولي الأعلى على الجسد.",
      "ولماذا تهم هذه التصنيفات اليوم؟ لأن كل منظومة روبوتات حديثة تجلس في نقطة ما من هذا الطيف وتدفع ثمن جلوسها: منظومات التشغيل اللامركزية الحقيقية — مثل (Amoeba) التجريبية التي بناها فريق تانينباوم في الثمانينيات — أثبتت أن الشفافية الكاملة ممكنة لكنها باهظة، فمال الميدان إلى أنماط (NOS) مع وسائط قوية. والمعمارية الطبقية بدورها لم تمت: سلوكيات الإخضاع نزلت من الأوراق إلى المكانس المنزلية، والطبقية الهجينة — انفعال في القاع وسيط في الوسط وتأمل في القمة — صارت القالب شبه الموحّد للروبوتات المستقلة. فالمعمارية ليست تفصيلًا أكاديميًا؛ إنها التي تحدد مسبقًا ما سيسهل على منظومتكم وما سيؤلمها عند أول توسعة."
    ],
    "analogy": {
      "title": "إدارة سوق كبير",
      "text": "تخيَّلوا سوقًا كبيرًا بعدة فروع: إن احتفظ كل فرع بمديره وصندوقه الكامل ولم يتصلوا إلا برسائل رسمية بين المدراء — فهذا (NOS): أجهزة مستقلة تتفاهم بطلبات صريحة. ولو أدِير السوق كله كمنشأة واحدة يتنقل فيها الباعة والصناديق بين الفروع بلا حدود محسوسة — فهذا (DOS): نظام واحد منطقي منتشر على أجساد عدة. وحين يطلب الزبون سلعةً من البائع فذاك «عميل وخادم»: طلب وجواب. وفي زحمة الذروة يتكفل كل بائع بانعكاساته الصغيرة — أفسحوا الطريق لمن يحمل صندوقًا — بينما يخطط كبير الباعة للنهار كله: طبقات فوق طبقات، هي الإخضاع نفسه."
    },
    "keyTerms": [
      {
        "term": "NOS",
        "ar": "نظام التشغيل الشبكي",
        "definition": "نمط يحتفظ فيه كل جهاز بنظام تشغيله المستقل وتُطلب موارده البعيدة صراحة عبر الشبكة."
      },
      {
        "term": "DOS",
        "ar": "نظام التشغيل اللامركزي",
        "definition": "نظام تشغيل واحد منطقيًا تتوزع خدماته على العقد كلها فيبدو الحشد جهازًا واحدًا."
      },
      {
        "term": "Client–Server",
        "ar": "العميل–الخادم",
        "definition": "نمط يعرض فيه الخادم خدمات يطلبها العملاء طلبًا فيجيبهم جوابًا."
      },
      {
        "term": "Subsumption",
        "ar": "معمارية الإخضاع",
        "definition": "معمارية طبقية لبروكس تتراكب فيها سلوكيات من الأسفل إلى الأعلى وتُخضِع العليا السفلى عند التنفيذ."
      },
      {
        "term": "Layered Architecture",
        "ar": "المعمارية الطبقية",
        "definition": "تنظيم برمجيات الروبوت في مستويات قرار متراكبة، من الانفعال السريع إلى التأمل البطيء."
      },
      {
        "term": "Amoeba",
        "ar": "أميبا",
        "definition": "نظام تشغيل موزّع تجريبي من الثمانينيات قدّم أنموذج (DOS) الكامل بمعالجة وذاكرة موحّدتين."
      }
    ],
    "realWorld": [
      "معمارية الإخضاع التي نشرها رودني بروكس عام 1986 لم تبقَ في المختبر: شركته (iRobot) بنت بها سلوك المكنسة (Roomba) — انعكاس «اصطدم فانعطف» يعمل من القاع منذ 2002 حتى اليوم.",
      "بنى أندرو تانينباوم وفريقه في جامعة فريّي أمستردام نظام (Amoeba) الموزّع في الثمانينيات: معالج واحد منطقي أمام المستخدم رغم معالجات فعلية كثيرة — أقوى برهان تاريخي على جدوى (DOS) وصعوبته معًا.",
      "تدار عمليات مسابر المريخ على نمط العميل–الخادم: الأرض عميل يرسل حزمة أوامر لكل يوم مريخي، والمسبار خادم يفكّ الحزمة وينفّذها باستقلال ثم يعيد التقرير."
    ]
  },
  "en": {
    "title": "DOS/NOS & Client–Server",
    "tagline": "Robot software architectures",
    "overview": [
      "Once a robot's mind spreads across several computers, the first architectural question leaps out: how are the operating system and the network related? In the Network Operating System (NOS) style, every machine keeps its own full OS and autonomy, and the network merely links machines through explicit requests: you fetch a file from another machine or invoke its service, well aware of its location. The Decentralized Operating System (DOS) flips the equation: one logical operating system whose services — scheduling, memory, communication — are distributed across all the nodes, so a process runs wherever the resource lives as if everyone were a single machine. Between the two styles stretches a whole spectrum of solutions, and each choice has its price: strong independence in the first, deeper transparency in the second — and a doubled construction complexity in the second as well.",
      "In robotics practice, the client–server pattern embodies the first model concretely: the robot is a server offering its services — read a sensor, move a joint, take a picture — while clients around it send requests and receive answers, whether the client is an operator's console or a planning node on a distant computer. And that is the essence of what a middleware like ROS does with services: a system of nodes on independent computers exchanging request and reply — an NOS-style network of operation delivered by a software layer rather than an operating system. Inside a single robot, meanwhile, appears the layered architecture: levels of decision stacked upon levels, most famously the Subsumption architecture Rodney Brooks built in 1986: simple behaviors at the bottom — avoid obstacles — gradually subsumed by higher ones — wander, then explore — the lower being silenced whenever a higher layer seizes the body.",
      "Why do these classifications still matter? Because every modern robot system sits somewhere on this spectrum and pays for its seat: true decentralized operating systems — like the experimental Amoeba built by Tanenbaum's team in the 1980s — proved full transparency possible but expensive, so the field drifted toward NOS-style systems with powerful middleware. The layered architecture, for its part, never died: subsumption behaviors descended from the papers into home vacuum robots, and the hybrid layering — reaction at the bottom, sequencing in the middle, deliberation at the top — became the near-uniform template for autonomous robots. Architecture is no academic detail; it is what determines in advance what will come easily to your system and what will hurt at the first scale-up."
    ],
    "analogy": {
      "title": "Running a big market",
      "text": "Picture a large market with several branches: if every branch keeps its own manager and full cash register and they communicate only by formal memos between managers — that is NOS: independent machines agreeing through explicit requests. If instead the whole market runs as one establishment where vendors and tills drift between branches with no perceptible borders — that is DOS: one logical system spread over many bodies. And when a customer asks a vendor for goods, that is client and server: a request and an answer. In the rush hour each vendor handles his own small reflexes — make way for the man carrying a crate — while the head vendor plans the whole day: layers upon layers, which is subsumption itself."
    },
    "keyTerms": [
      {
        "term": "NOS",
        "ar": "NOS",
        "definition": "A style where every machine keeps its own independent OS and remote resources are requested explicitly over the network."
      },
      {
        "term": "DOS",
        "ar": "DOS",
        "definition": "One logical operating system whose services are spread across all nodes, making the crowd appear as a single machine."
      },
      {
        "term": "Client–Server",
        "ar": "Client–server",
        "definition": "A pattern where the server offers services that clients request and are answered for."
      },
      {
        "term": "Subsumption",
        "ar": "Subsumption",
        "definition": "Brooks's layered architecture stacking behaviors from bottom to top, the upper subsuming the lower during execution."
      },
      {
        "term": "Layered Architecture",
        "ar": "Layered architecture",
        "definition": "Organizing robot software into stacked decision levels, from fast reaction to slow deliberation."
      },
      {
        "term": "Amoeba",
        "ar": "Amoeba",
        "definition": "An experimental distributed operating system from the 1980s offering the full DOS model with unified processing and memory."
      }
    ],
    "realWorld": [
      "The subsumption architecture Rodney Brooks published in 1986 never stayed in the lab: his company iRobot built the Roomba's behavior on it — the \"bump then turn\" reflex has been running at the bottom layer since 2002.",
      "Andrew Tanenbaum's team at Vrije Universiteit Amsterdam built the distributed Amoeba OS in the 1980s: one logical processor before the user despite many physical ones — history's strongest proof of both DOS's feasibility and its difficulty.",
      "Mars rover operations run client–server style: Earth is the client sending a command bundle for each Martian day, and the rover is the server unpacking the bundle, executing it autonomously, then reporting back."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "question",
        "title": "أين يقيم العقل؟",
        "narration": "أمامكم منظومة روبوت كاملة: جسد الروبوت، وحاسوب المختبر، وغرفة التحكم — ثلاثة أماكن يمكن أن يقيم فيها «العقل». السؤال المعماري الأول يضيء فوق الشاشة: من يدير من؟ وإلى أين ننقل الخدمات؟ ثلاث إجابات كلاسيكية سنتجوّل بينها الآن.",
        "duration": 10
      },
      {
        "id": "nos",
        "title": "النمط الشبكي NOS",
        "narration": "في هذا الترتيب يحتفظ كل جهاز بنظامه المستقل — لاحظوا الأنظمة الثلاثة المضيئة، لكل منها حدود واضحة. حين يحتاج حاسوب المختبر قراءة الليدار يرسل طلبًا صريحًا يعبر الشبكة إلى الروبوت — نعم، هو يعلم بوجوده وبمكانه. استقلالية تامة، وشفافية قليلة.",
        "duration": 12
      },
      {
        "id": "dos",
        "title": "النمط اللامركزي DOS",
        "narration": "وهنا يذوب الحاجز: نظام تشغيل واحد منطقيًا يمتد فوق الأجهزة الثلاثة، وتسبح «العمليات» من جهاز إلى آخر حيث يتوفر المورد. راقبوا العملية المضيئة تنتقل بلا جواز سفر — المستخدم لا يرى ثلاثة أجهزة بل جهازًا واحدًا عريضًا. أعمق شفافية، وأغلى بناء.",
        "duration": 12
      },
      {
        "id": "client-server",
        "title": "العميل والخادم يتصافحان",
        "narration": "المشهد الآن لأشهر نمط عملي: الروبوت خادم يعرض لوحة خدماته — اقرأ الحسّاس، حرّك المفصل، التقط صورة — والمشغّل في غرفة التحكم عميل يختار ويطلب. الطلب يعبر فيصله الجواب خلال لحظات: طلبٌ وجوابٌ عشرات المرات في الدقيقة — هذا هو الدم النابض للعميل–الخادم.",
        "duration": 11
      },
      {
        "id": "subsumption",
        "title": "طبقات الإخضاع",
        "narration": "داخل الروبوت الواحد تتراكب الطبقات أمامكم: في القاع «تجنّب العوائق» يعمل بلا كلل، وفوقه «التجوّل»، وفي القمة «الاستكشاف». لاحظوا الآن: المهمة العليا تستولي على الأطراف فتُخضِع الطبقة السفلى وتكتمها، ثم تُخلي السبيل فتستيقظ القاعية فورًا — التراكب الحيّ الذي ورثته المكانس المنزلية.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "question",
        "title": "Where does the mind live?",
        "narration": "Before you a complete robot system: the robot's body, the lab computer, the control room — three places where the \"mind\" could live. The first architectural question glows above the screen: who manages whom? And where do we place the services? Three classic answers await our tour.",
        "duration": 10
      },
      {
        "id": "nos",
        "title": "The network style: NOS",
        "narration": "In this arrangement every machine keeps its own OS — note the three glowing systems, each with clear borders. When the lab computer needs a lidar reading, it sends an explicit request across the network to the robot — yes, it knows the robot exists, and where. Full independence, little transparency.",
        "duration": 12
      },
      {
        "id": "dos",
        "title": "The decentralized style: DOS",
        "narration": "Here the barrier dissolves: one logical operating system stretches across all three machines, and processes swim from device to device wherever a resource is free. Watch the glowing process migrate without a passport — the user no longer sees three machines but one wide machine. Deepest transparency, dearest construction.",
        "duration": 12
      },
      {
        "id": "client-server",
        "title": "Client and server shake hands",
        "narration": "Now the most practical pattern: the robot is a server offering its service board — read the sensor, move the joint, take a picture — and the operator in the control room is a client choosing and requesting. The request crosses and the answer arrives within moments: request and reply dozens of times a minute — the pumping blood of client–server.",
        "duration": 11
      },
      {
        "id": "subsumption",
        "title": "Layers of subsumption",
        "narration": "Inside the single robot, layers stack before you: at the bottom \"avoid obstacles\" works tirelessly, above it \"wander\", and at the top \"explore\". Watch now: the upper mission seizes the limbs, subduing and silencing the lower layer — then releases them and the bottom wakes instantly — the living overlay that home vacuum robots inherited.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "الطبقات الثلاث تتناوب الإخضاع: العليا تكتم السفلى ثم تُخلي السبيل فتستيقظ القاعية في دورة سيطرة متجددة",
    "en": "Three behavior layers trade subsumption: the upper silences the lower, then releases it and the base layer wakes, cycle after cycle"
  }
};
