/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-scaling — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbScaling: BilingualConcept = {
  "meta": {
    "id": "rb-scaling",
    "module": "robotics",
    "phase": 3,
    "order": 4,
    "minutes": 7,
    "difficulty": 3
  },
  "ar": {
    "title": "قابلية التوسع",
    "tagline": "من روبوت واحد إلى أسراب",
    "overview": [
      "كل شيء يسلَم عند روبوت واحد ثم ينهار مع الأعداد: خطة التنقل التي أفادت فردًا واحدًا تتصادم عند عشرة على الممر نفسه، وحجم رسائل الشبكة يتضاعف مع كل فرد جديد حتى يُشبع عرض النطاق. قابلية التوسع (Scalability) هي مقياس قدرة المنظومة على الاحتفاظ بأدائها وموثوقيتها كلما زاد عدد الروبوتات — لا أن تعمل فحسب، بل أن تظل تعمل جيدًا. وهي ليست مفتاحًا يُضغط بل ميزة تُهندَس مبكرًا: قرار صغير في بنية الرسائل يفرّق بين منظومة تنهار عند الخمسين وأخرى تبتلع الألف بلا وجع.",
      "أول عنق زجاجة هو اكتشاف الموارد (Resource Discovery): كيف يعرف الوافد الجديد في الأسطيل من الموجود وما قدراته؟ الاكتشاف الفطري في الوسائط — كل عقدة تنادي وتسمع كل عقدة — ينمو تربيعيًا مع الأعداد حتى يبتلع الشبكة قبل أن تبدأ المهمة. والثاني هو حمل الشبكة (Network Load): كل ليدار يبثّ ملايين النقاط، وكل كاميرا أنهارًا من البكسلات؛ وعند مئة روبوت لا ينقذ النطاقَ إلا التقنين — نشر معدَّل أو ملخَّص بدل الخام. والثالث هو التنسيق (Orchestration): من يحجز الممرات ويوزّع المهام؟ المنسّق الواحد يصير هو العنق، فيُستبدل به تسلسل هرمي — مدير أسطيل يرى الكلّ، ووسطاء محليون يقودون كل مجموعة صغيرة.",
      "وفي الميدان تُروى القصة بأرقام صاعقة: أساطيل المستودعات بآلاف العربات المتزامنة، وأسراب طائرات (Zipline) الطبية التي تتوالى إقلاعًا وهبوطًا في سماء رواندا منذ عام 2016 ثم غانا دونما اختناق. وفي عالم المصادر المفتوحة استجاب (ROS 2) لمعضلة الاكتشاف بخادم اكتشاف مركزي صغير يُغني العقد عن المناداة الجماعية، فينمو الاكتشاف خطيًا لا تربيعيًا. والقاعدة التي يُختم بها واضحة: التوسع الناجح ليس شراء روبوتات أكثر، بل هندسة تحفظ للشبكة والأعصاب رباط جأشها مع كل وافد جديد."
    ],
    "analogy": {
      "title": "من دكّان الحارة إلى سلسلة الفروع",
      "text": "صاحب الدكّان الصغير في الحارة يعرف بضاعته ومورّديه وزبائنه عن ظهر قلب — هذا روبوت المختبر في منظومته الأولى. افتحوا مئة فرع في كل مدن البلد وسيهزمه الحفظ: يحتاج دليلًا مركزيًا يخبره أين كل سلعة (اكتشاف الموارد)، وطرقًا رئيسة وشاحنات تنقل البضائع دون اختناق (عرض النطاق)، ومديري مناطق يديرون كل مدينة نيابة عن المقر (التنسيق الهرمي). قابلية التوسع في الروبوتات هي تحويل الدكّان الواحد إلى سلسلة كبرى دون أن يفقد أي فرع دقته ولا رأسُ المقر أعصابَه."
    },
    "keyTerms": [
      {
        "term": "Scalability",
        "ar": "قابلية التوسع",
        "definition": "قدرة المنظومة على مضاعفة عدد أفرادها مع الحفاظ على الأداء والموثوقية ضمن حدود مقبولة."
      },
      {
        "term": "Resource Discovery",
        "ar": "اكتشاف الموارد",
        "definition": "معرفة المنظومة بما يوجد فيها من عقد وقدرات وأين تقيم — آليًا وبلا إدخال يدوي."
      },
      {
        "term": "Network Load",
        "ar": "حمل الشبكة",
        "definition": "مجموع ما تقطعه البيانات من عرض النطاق؛ يكبر مع الأعداد فيجب تقنينه بالتلخيص والتدرّج."
      },
      {
        "term": "Orchestration",
        "ar": "التنسيق",
        "definition": "إدارة أفراد الأسطيل: إسناد المهام وحجز الموارد المشتركة وفضّ التزاحم."
      },
      {
        "term": "Fleet Management",
        "ar": "إدارة الأسطيل",
        "definition": "الطبقة البرمجية التي تراقب صحة الأسطول وتحدّثه وتجدول مهامه من مكان واحد."
      },
      {
        "term": "Discovery Server",
        "ar": "خادم الاكتشاف",
        "definition": "عقدة مركزية صغيرة في (ROS 2) تختصر نداءات الاكتشاف الجماعية فيسير النمو خطيًا بدل تربيعي."
      }
    ],
    "realWorld": [
      "منذ أكتوبر 2016 وأسراب (Zipline) الطبية تتوالى إقلاعًا وهبوطًا في سماء رواندا ثم غانا، وقد تجاوزت مئات الآلاف من رحلات توصيل الدم والأدوية — جدولة إقلاع متزامنة تدار من مركز واحد.",
      "تعمل لدى (Amazon) اليوم أكثر من 750,000 روبوت متحرك تنسّقها طبقة إدارة أسطيل واحدة — برهان أن التنسيق الهرمي الصحيح ينمّي الأعداد دون انهيار الشبكة.",
      "قدّم (ROS 2) «خادم الاكتشاف» لكسر النمو التربيعي لرسائل التعارف: العقد تسلّم تعريفها للخادم مرة واحدة، فينجح اكتشاف مئات العقد حيث كان الاكتشاف الفطري يغرق الشبكة."
    ]
  },
  "en": {
    "title": "Scaling",
    "tagline": "From one robot to swarms",
    "overview": [
      "Everything runs sweetly at one robot and then collapses with numbers: the navigation plan that served a single agent collides when ten share the same aisle, and the volume of network traffic doubles with every newcomer until the bandwidth saturates. Scalability is the measure of a system's ability to keep its performance and reliability as robot count grows — not merely to run, but to keep running well. It is not a switch you press but a property engineered early: one small decision about message structure separates a system that dies at fifty robots from one that swallows a thousand without aches.",
      "The first bottleneck is resource discovery: how does a fleet newcomer learn who exists and what they can do? The middleware's naive discovery — every node shouting at and listening to every node — grows quadratically with numbers until it eats the network before the mission even starts. The second is network load: every lidar streams millions of points and every camera rivers of pixels; at a hundred robots only discipline saves the bandwidth — publishing a reduced or summarized feed instead of the raw one. The third is orchestration: who reserves the aisles and assigns the tasks? A single coordinator becomes the bottleneck itself, so it yields to a hierarchy — a fleet manager seeing the whole, with local brokers leading each small group.",
      "In the field the story is told in staggering numbers: warehouse fleets of thousands of synchronized platforms, and Zipline's medical aircraft streaming off runways over Rwanda since 2016 and then Ghana, without congestion. In the open-source world ROS 2 answered the discovery dilemma with a small centralized discovery server that spares nodes the collective shouting — discovery grows linearly, not quadratically. The closing rule is plain: successful scaling is not buying more robots but engineering that keeps the network and everyone's nerves steady with every new arrival."
    ],
    "analogy": {
      "title": "From the corner shop to the branch chain",
      "text": "The owner of the little corner shop knows his stock, his suppliers and his customers by heart — that is the lab robot in its first system. Open a hundred branches across the country's cities and memory fails: he needs a central directory telling him where every item is (resource discovery), trunk roads and trucks moving goods without gridlock (bandwidth), and regional managers running each city on the headquarters' behalf (hierarchical orchestration). Scalability in robotics is turning the single shop into a mighty chain without any branch losing its accuracy or the head office losing its nerve."
    },
    "keyTerms": [
      {
        "term": "Scalability",
        "ar": "Scalability",
        "definition": "A system's ability to multiply its members while keeping performance and reliability within acceptable bounds."
      },
      {
        "term": "Resource Discovery",
        "ar": "Resource discovery",
        "definition": "The system automatically knowing what nodes and capabilities exist within it, and where they live."
      },
      {
        "term": "Network Load",
        "ar": "Network load",
        "definition": "The total data drawn from the bandwidth; it grows with numbers and must be disciplined by summarizing and pacing."
      },
      {
        "term": "Orchestration",
        "ar": "Orchestration",
        "definition": "Managing the fleet's members: assigning tasks, reserving shared resources and resolving contention."
      },
      {
        "term": "Fleet Management",
        "ar": "Fleet management",
        "definition": "The software layer monitoring the fleet's health, updating it and scheduling its tasks from one place."
      },
      {
        "term": "Discovery Server",
        "ar": "Discovery server",
        "definition": "A small central node in ROS 2 that replaces collective discovery chatter, letting growth run linearly instead of quadratic."
      }
    ],
    "realWorld": [
      "Since October 2016, Zipline's medical aircraft have streamed off runways over Rwanda and then Ghana, exceeding hundreds of thousands of blood and medicine delivery flights — synchronized departures scheduled from one center.",
      "Amazon today runs more than 750,000 mobile robots coordinated by a single fleet-management layer — proof that proper hierarchical orchestration grows the count without collapsing the network.",
      "ROS 2 introduced the \"discovery server\" to break the quadratic growth of meet-and-greet traffic: nodes hand their identity to the server once, letting discovery succeed for hundreds of nodes where naive chatter drowned the network."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "one",
        "title": "روبوت واحد: كل شيء يسلَم",
        "narration": "هنا منظومة تجريبية أنيقة: روبوت واحد، وعقدتان على الحاسوب، ورسائل قليلة تسيل بينها براحة. لاحظوا عداد الرسائل وعداد النطاق المستهلك أسفل الشاشة — أرقام صغيرة مطمئنة. هذه نقطة البدء التي يغترّ بها كل مشروع قبل أول توسعة.",
        "duration": 10
      },
      {
        "id": "growth",
        "title": "ثم جاء الألف",
        "narration": "الآن يتسارع الزمن: روبوت ثانٍ، ثم عاشر، ثم خمسون — وكل وافد جديد يضيف رسائله إلى الموجود. راقبوا العدادات تقفز قفزات متسارعة: الضجيج يكبر أسرع من عدد الأفراد أنفسهم — هذا هو النمو التربيعي الذي يخنق المنظومات الساذجة.",
        "duration": 12
      },
      {
        "id": "discovery",
        "title": "عنق الزجاجة الأول: التعارف",
        "narration": "كل نقطة مضيئة تنثر نداءات تعارف تبحث عن أقرانها — انظروا كيف تمتلئ السماء بالمناداة المتبادلة قبل أن تبدأ أي مهمة. والحل أمامكم: خادم اكتشاف في المركز يستقبل التعريف مرة واحدة ويوزّعه على الجميع — تسقط المناداة الجماعية ويصعد خط واحد هادئ.",
        "duration": 12
      },
      {
        "id": "bandwidth",
        "title": "عنق الزجاجة الثاني: النطاق",
        "narration": "المشهد الآن لتيار البيانات: كل روبوت كان يبثّ سحابة ليداره الخام كاملة — لاحظوا الأعمدة الضخمة أمامكم. نشغّل التقنين: يبثّ كل فرد ملخصًا مخفّضًا ولا يُرفع الخام إلا عند الطلب — تنخفض الأعمدة إلى النصف ثم الربع والمهمة لم تتأثر.",
        "duration": 11
      },
      {
        "id": "orchestration",
        "title": "عنق الزجاجة الثالث: من يقود؟",
        "narration": "في الوسط يجلس منسّق واحد يحجز لكل روبوت ممره ومهمته — لاحظوا طابور الطلبات يطول أمامه كلما أضفنا أفرادًا. نفتح الآن طبقة الوسطاء المحليين: كل خمسة روبوتات بقيادة محلية، والمنسّق العام يرى الخلاصات فقط. الطابور يذوب والأسطيل كله يتنفس — هكذا يُهندَس التوسع.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "One robot: everything works",
        "narration": "Here is an elegant experimental setup: one robot, two nodes on the computer, a few messages flowing calmly between them. Watch the message counter and the bandwidth gauge at the bottom — small, reassuring numbers. This is the starting point every project falls in love with before its first scale-up.",
        "duration": 10
      },
      {
        "id": "growth",
        "title": "Then came the thousand",
        "narration": "Now time accelerates: a second robot, a tenth, fifty — and every newcomer adds its messages to the pile. Watch the counters leap faster and faster: the noise grows quicker than the headcount itself — the quadratic growth that strangles naive systems.",
        "duration": 12
      },
      {
        "id": "discovery",
        "title": "Bottleneck one: the meet-and-greet",
        "narration": "Every glowing dot scatters greeting calls hunting for its peers — watch the sky fill with mutual shouting before any task begins. The fix stands before you: a discovery server in the center receives each identity once and hands it to everyone — collective shouting falls silent and one calm line rises.",
        "duration": 12
      },
      {
        "id": "bandwidth",
        "title": "Bottleneck two: the bandwidth",
        "narration": "This scene shows the data streams: each robot used to broadcast its full raw lidar cloud — note the huge columns before you. Now we switch on discipline: each member publishes a reduced summary, raw data rising only on request — the columns drop by half, then three-quarters, and the task never notices.",
        "duration": 11
      },
      {
        "id": "orchestration",
        "title": "Bottleneck three: who leads?",
        "narration": "In the center sits a lone coordinator reserving each robot's aisle and task — watch the request queue lengthen as members arrive. Now we open the layer of local brokers: every five robots under local leadership, and the general coordinator sees only summaries. The queue dissolves and the whole fleet breathes — that is how scaling is engineered.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "روبوتات الأسطيل تتوالد فردًا فردًا فتتصاعد أعمدة حمل الشبكة ورسائل التعارف ثم تهدأ مع خادم الاكتشاف والتقنين",
    "en": "Fleet robots multiply one by one: bandwidth bars and discovery chatter surge, then settle as the discovery server and throttling kick in"
  }
};
