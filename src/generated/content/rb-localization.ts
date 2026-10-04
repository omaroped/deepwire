/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-localization — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbLocalization: BilingualConcept = {
  "meta": {
    "id": "rb-localization",
    "module": "robotics",
    "phase": 2,
    "order": 4,
    "minutes": 9,
    "difficulty": 3
  },
  "ar": {
    "title": "تحديد الموقع",
    "tagline": "أين أنا على الخريطة؟",
    "overview": [
      "«أين أنا؟» أول أسئلة الروبوت الثلاثة، وبه تُفتتح هذه الحلقة: قبل أن يخطط الروبوت مسارًا أو يتفادى عائقًا، عليه أن يعرف موضعه واتجاهه على الخريطة — ما يسميه المختصون «الوضعية» (Pose). أول أداة يمدّ الروبوت يده إليها هي قياس المسافة (Odometry): مقاييس على العجلات تحصي الدورات فتحسب الإزاحة من نقطة البداية خطوة خطوة. لكن العجلات تنزلق قليلًا في كل منعطف، والخطأ الصغير يتراكم مع كل حساب حتى يتوه التقدير المحسوب عن الموضع الحقيقي بعد دقائق من السير. أما نظام تحديد المواقع العالمي (GPS) فيبدو المنقذ في الهواء الطلب، غير أن إشارات الأقمار تخبو وتنعكس داخل المستودعات والأنفاق والمصانع، فيغدو عديم الجدوى حيث تعيش معظم الروبوتات.",
      "الحل الذي غيّر الميدان هو التفكير الاحتمالي: بدل جواب واحد قاطع، يحمل الروبوت «اعتقادًا» (Belief) هو توزيع احتمالي فوق كل المواضع الممكنة على الخريطة. وفي ترشيح الجسيمات (Particle Filter) — قلب التموضع بأسلوب مونتي كارلو (Monte Carlo Localization) — يُمثَّل هذا الاعتقاد بسحابة من مئات الفرضيات، لكل جسيم موضع واتجاه ووزن يعكس مدى مطابقة ما «يراه» لما تعرفه الخريطة. كل حركة تُحرّك الجسيمات وتبعثرها، وكل رصد — جدار أو زاوية أو معلم مميز (Landmark) — يرفع أوزان الجسيمات المتوافقة ويخفض سواها، ثم يعاد الاشتقاق فتتركز السحابة تدريجيًا حول الموضع الحقيقي. وهكذا لا يُسأل «أين أنا؟» مرة واحدة في البداية، بل يُطارد الجواب لحظة بلحظة مع كل دورة عجلة وكل نبضة ليدار.",
      "في عالم المصادر المفتوحة تسكن هذه الفكرة حزمة (AMCL) — التموضع التكيفي بأسلوب مونتي كارلو — وهي المكوّن القياسي في حزمة التنقل بنظام (ROS): تستقبل خريطة المكان وقياسات الليزر وتُصدر تقدير الموضع الذي تُبنى عليه خطط الحركة. وكلمة «التكيفي» تعني قدرة الحزمة على تعديل عدد جسيماتها أثناء العمل: سحابة واسعة حين يكون الروبوت تائهًا، وسحابة رشيقة حين يستقر يقينه. وبهذا الصندوق الواحد انتقلت فكرة من أوراق التسعينيات إلى خطوط تشغيل يومية في مستودعات ومصانع حول العالم — برهان أن إجابة «أين أنا» الاحتمالية صارت بضاعة هندسية جاهزة."
    ],
    "analogy": {
      "title": "تائه في سوق المدينة القديمة",
      "text": "تخيَّلوا أنكم دخلتم سوقًا قديمة مسقوفة الأزقة فانقطعت عنكم إشارة (GPS): تبدأون عدّ خطواتكم من البوابة المعروفة — هذا هو قياس المسافة (Odometry) — لكن زاوية ملتوية واحدة تجعل العدّ ينحرف عن الحقيقة. ثم تلمحون واجهة عطّار شهيرة أو مئذنة تطل من فوق السقف — هذا معلم (Landmark) يصحّح مساركم فجأة. وطوال الرحلة لا تقولون «أنا هنا بالضبط» بل «الأرجح أنني قرب زقاق التوابل» — اعتقاد احتمالي يضيق ويتمركز كلما وضح دليل جديد، وهذا بالضبط ما تفعله سحابة الجسيمات داخل الروبوت."
    },
    "keyTerms": [
      {
        "term": "Odometry",
        "ar": "قياس المسافة",
        "definition": "حساب الموضع من عدّ دورات العجلات وتراكم الإزاحات من نقطة بداية معروفة."
      },
      {
        "term": "GPS",
        "ar": "نظام تحديد المواقع العالمي",
        "definition": "شبكة أقمار تحدد الموضع في الهواء الطلب؛ تضعف إشارتها داخل المباني فلا يُعتمد عليها وحدها."
      },
      {
        "term": "Particle Filter",
        "ar": "ترشيح الجسيمات",
        "definition": "تمثيل الاعتقاد بسحابة فرضيات موزونة تتحرك مع الحركة وتُصفّى مع كل رصد مستشعر."
      },
      {
        "term": "Landmark",
        "ar": "المعلم",
        "definition": "ميزة ثابتة معروفة على الخريطة — عمود أو زاوية أو لافتة — يعتمدها الروبوت لتصحيح انحرافه."
      },
      {
        "term": "AMCL",
        "ar": "التموضع التكيفي بأسلوب مونتي كارلو",
        "definition": "حزمة التموضع القياسية في نظام (ROS) التي تعدّل عدد جسيماتها تلقائيًا حسب يقين الروبوت."
      },
      {
        "term": "Belief",
        "ar": "الاعتقاد",
        "definition": "توزيع احتمالي فوق كل المواضع الممكنة يمثّل ما «يعتقده» الروبوت عن موقعه الحالي."
      }
    ],
    "realWorld": [
      "على سطح المريخ لا يصل (GPS) ولا أحد يصحّح المسار؛ لهذا يستخدم مسبار (Perseverance) قياس مسافة بصريًا يقارن صور الكاميرا إطارًا بإطار كي لا تنخدع عجلاته المنزلقة في الرمال.",
      "روبوتات المستودعات لدى (Amazon Robotics) تقرأ رموزًا مرصوفة على الأرض كل بضعة أمتار — معالم مجهّزة تحوّل التموضع من تخمين احتمالي صرف إلى تصحيح شبه مستمر.",
      "خوارزميات ترشيح الجسيمات التي بناها سيباستيان ثرون (Sebastian Thrun) وفريقه لروبوت «ستانلي» الفائز بتحدي (DARPA) عام 2005 هي الجدّ المباشر لمنظومات تحديد الموضع في سيارات القيادة الذاتية اليوم."
    ]
  },
  "en": {
    "title": "Localization",
    "tagline": "Where am I on the map?",
    "overview": [
      "\"Where am I?\" is the first of a robot's three questions, and it opens this lesson: before planning any path or dodging any obstacle, a robot must know its position and heading on the map — what specialists call its pose. The first tool it reaches for is odometry: wheel encoders count rotations and accumulate displacement from the starting point step by step. But wheels slip a little at every turn, and the small error compounds with every calculation until the estimate drifts far from the true position after minutes of driving. As for GPS, it looks like the savior outdoors, yet satellite signals fade and reflect inside warehouses, tunnels and factories — useless precisely where most robots live.",
      "The breakthrough that changed the field was probabilistic thinking: instead of one categorical answer, the robot carries a belief — a probability distribution over every possible pose on the map. In the particle filter — the heart of Monte Carlo Localization — this belief is represented by a cloud of hundreds of hypotheses, each particle carrying a position, a heading, and a weight reflecting how well what it \"sees\" matches the map. Every motion moves and scatters the particles, and every observation — a wall, a corner, a distinctive landmark — raises the weights of the matching ones and lowers the rest; resampling then gradually concentrates the cloud around the true pose. Thus \"where am I?\" is never answered once at the start — the answer is chased moment by moment with every wheel tick and every lidar sweep.",
      "In the open-source world the idea lives inside the AMCL package — Adaptive Monte Carlo Localization — the standard component of the ROS navigation stack: it receives the map and laser scans and publishes the pose estimate that motion plans are built on. The word \"adaptive\" names the package's knack for resizing its cloud on the fly: wide when the robot is lost, lean once its estimate settles. With that single box, an idea from the 1990s papers moved onto daily operation on warehouse and factory floors worldwide — proof that a probabilistic answer to \"where am I\" has become off-the-shelf engineering."
    ],
    "analogy": {
      "title": "Lost in the old covered souq",
      "text": "Imagine stepping into an old souq whose alleys are roofed over, cutting off your GPS signal: you start counting your steps from the known gate — that is odometry — yet one crooked turn skews the count away from truth. Then you glimpse a famous spice shop or a minaret rising above the roofs — a landmark that suddenly corrects your course. All along you never say \"I am exactly here\" but \"I am most likely near the spice alley\" — a probabilistic belief that narrows and sharpens with every new clue, which is precisely what the particle cloud does inside the robot."
    },
    "keyTerms": [
      {
        "term": "Odometry",
        "ar": "Odometry",
        "definition": "Computing pose by counting wheel rotations and accumulating displacement from a known start."
      },
      {
        "term": "GPS",
        "ar": "GPS",
        "definition": "A satellite network that fixes position outdoors; its signal weakens indoors so robots cannot rely on it alone."
      },
      {
        "term": "Particle Filter",
        "ar": "Particle filter",
        "definition": "Representing belief as a cloud of weighted hypotheses that move with motion and are filtered by each sensor reading."
      },
      {
        "term": "Landmark",
        "ar": "Landmark",
        "definition": "A fixed, known feature on the map — a pillar, corner or sign — the robot uses to correct its drift."
      },
      {
        "term": "AMCL",
        "ar": "AMCL",
        "definition": "The standard ROS localization package, adaptively resizing its particle count to the robot's certainty."
      },
      {
        "term": "Belief",
        "ar": "Belief",
        "definition": "A probability distribution over all possible poses representing what the robot \"thinks\" about its location."
      }
    ],
    "realWorld": [
      "On Mars there is no GPS and no one to correct the route; that is why NASA's Perseverance rover uses visual odometry, comparing camera frames one after another so its slipping wheels cannot fool it in the sand.",
      "Warehouse robots at Amazon Robotics read fiducial markers laid across the floor every few meters — engineered landmarks that turn localization from pure guesswork into near-continuous correction.",
      "The particle-filter localization built by Sebastian Thrun's team for \"Stanley\", winner of the 2005 DARPA Grand Challenge, is the direct ancestor of the localization stacks in today's self-driving cars."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "question",
        "title": "السؤال الأول: أين أنا؟",
        "narration": "أمامكم روبوت صغير يقف في ممر مجهول، وفوقه خريطة المبنى نفسه. أول أسئلته الثلاثة يضيء الآن على الشاشة: أين أنا على هذه الخريطة؟ بلا جواب لهذا السؤال لا معنى لأي خطة حركة — كل ما سيأتي مبنيّ على إجابته.",
        "duration": 10
      },
      {
        "id": "odometry",
        "title": "العدّ يبدأ من البوابة",
        "narration": "شاهدوا العجلات: مقاييس الدوران تحصي كل دورة وتحسب الإزاحة من نقطة البداية. الخط المنقّط خلف الروبوت هو المسار المحسوب بالعدّ، ولاحظوا كيف يتسع الفارق الأحمر بينه وبين المسار الحقيقي مع كل انزلاقة صغيرة — الخطأ يتراكم ولا يغفر.",
        "duration": 12
      },
      {
        "id": "gps",
        "title": "لماذا يخذلنا GPS داخل المباني؟",
        "narration": "في الهواء الطلب تصل إشارات الأقمار فيحدد (GPS) الموضع ضمن أمتار قليلة. لكن انظروا ماذا يحدث عند دخول المبنى: أعمدة الإشارة تنهار وتتشتت فوق الخريطة — الإشارة تنعكس على الجدران وتخبو. هنا يبدأ الميدان الحقيقي للتموضع.",
        "duration": 11
      },
      {
        "id": "particles",
        "title": "سحابة الجسيمات",
        "narration": "هذه سحابة الجسيمات: كل نقطة فرضية عن موضع الروبوت واتجاهه. مع كل حركة تتبعثر السحابة، ومع كل مسح ليدار توزن الجسيمات حسب مطابقتها للجدران المرئية — المتوافقة تتوهج وتثقل، والمخالفة تخفت. لاحظوا كيف تتركز السحابة تدريجيًا حول الموضع الحقيقي.",
        "duration": 14
      },
      {
        "id": "amcl",
        "title": "AMCL في حزمة التنقل",
        "narration": "هذه اللوحة هي حزمة (AMCL) في نظام (ROS): تستقبل الخريطة وقياسات الليزر وتخرج تقدير الموضع. راقبوا الرقم المتغير: عدد الجسيمات يتكيف — يرتفع حين يضل الروبوت طريقه وينخفض حين يستقر اليقين، فتُصرف طاقة الحساب حيث تلزم فقط.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "question",
        "title": "The first question: where am I?",
        "narration": "Before you a small robot stands in an unknown corridor with the building's map above it. The first of its three questions now lights the screen: where am I on this map? Without an answer, no motion plan means anything — everything that follows is built on this one.",
        "duration": 10
      },
      {
        "id": "odometry",
        "title": "Counting from the gate",
        "narration": "Watch the wheels: encoders count every rotation and accumulate displacement from the start. The dotted trail behind the robot is the odometry-computed path — note how the red gap to the true path widens with every tiny slip. The error compounds without mercy.",
        "duration": 12
      },
      {
        "id": "gps",
        "title": "Why GPS fails indoors",
        "narration": "Outdoors, satellite signals arrive and GPS fixes the position within a few meters. But watch what happens as the robot enters the building: signal columns collapse and scatter across the map — the signal reflects off walls and fades. Here begins the real arena of localization.",
        "duration": 11
      },
      {
        "id": "particles",
        "title": "The particle cloud",
        "narration": "This is the particle cloud: every dot is a hypothesis about the robot's pose. Each motion scatters the cloud, and each lidar sweep re-weights the particles by how well they match the visible walls — matches glow and grow heavy, mismatches fade. Watch the cloud gradually converge on the true pose.",
        "duration": 14
      },
      {
        "id": "amcl",
        "title": "AMCL in the navigation stack",
        "narration": "This panel is the AMCL package in ROS: it takes the map and laser scans and publishes the pose estimate. Watch the changing number: the particle count adapts — rising when the robot is lost, falling once certainty settles — so compute is spent only where it is needed.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "سحابة جسيمات تتلألأ فوق الخريطة: تتبعثر مع حركة الروبوت ثم تتركز حول الموضع الحقيقي مع كل مسح ليدار جديد",
    "en": "A particle cloud shimmers over the map: scattering with the robot's motion, then re-concentrating on the true pose with every new lidar sweep"
  }
};
