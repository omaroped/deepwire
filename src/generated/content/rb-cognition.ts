/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-cognition — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbCognition: BilingualConcept = {
  "meta": {
    "id": "rb-cognition",
    "module": "robotics",
    "phase": 2,
    "order": 5,
    "minutes": 9,
    "difficulty": 3
  },
  "ar": {
    "title": "الإدراك العالي والتخطيط",
    "tagline": "من الإحساس إلى القرار",
    "overview": [
      "بعد أن يُبصر الروبوت محيطه ويحدد موقعه، يبقى السؤال الأصعب: ماذا أفعل الآن؟ هذا هو الإدراك العالي (Cognition) — الطبقة التي تحوّل «أعرف ما حولي» إلى «قرّرت ما سأفعل». وقد انقسمت الإجابة تاريخيًا إلى مدرستين: التخطيط التأمّلي (Deliberative) يبني نموذجًا للعالم ويبحث في المسارات الممكنة بحثًا شاملًا قبل أن يخطو خطوة، فهو بطيء لكنه يرى الصورة كاملة ويجد الحل الأمثل. أما النمط الانفعالي (Reactive) فيربط المثير بالاستجابة مباشرة — قاعدة بسيطة: إن ظهر عائق فانحرف — سريع كالمنعكس، لكنه أعمى عما وراء اللحظة.",
      "وفي ميدان تخطيط المسار (Path Planning) يتسابق اسمان كلاسيكيان: خوارزمية (Dijkstra) تمشي من نقطة البداية في كل الاتجاهات بالتساوي فتضمن أقصر مسار، وخوارزمية (A*) تضيف دالة تقديرية (Heuristic) تدفع البحث نحو الهدف فتصل إلى الحل الأمثل نفسه بجهد أقل بكثير. وفوق المسار يقف تخطيط المهام (Task Planning): تحويل هدف كبير — «التقط القطعة وسلّمها للمخزن» — إلى سلسلة أفعال مرتبة يُنجز بعضها قبل بعض. وقد صارت شجرة السلوك (Behavior Tree) اللغة المهيمنة لتنظيم هذا كله: وحدات صغيرة قابلة لإعادة الاستخدام — شروط وأفعال ومبدّلات احتياط — تتراكب في تفرّع واحد يُقيَّم من الجذر إلى الأوراق كل دورة تحكم.",
      "الروبوتات الحديثة لا تختار مدرسة واحدة بل تُركّب الطبقات: انعكاسات سلامة سريعة في القاع، وتخطيط مسار في الوسط، وتخطيط مهام تأمّلي في القمة — معمارية هجينة يُنفَّذ فيها كل مستوى بإيقاعه الزمني الخاص. وفي نظام (ROS 2) تنظّم حزمة التنقل (Nav2) سير العمل بشجرة سلوك كاملة: راجع الخريطة، احسب مسارًا، نفّذ، وعند الفشل جرّب استراتيجية بديلة. وبهذا يكتمل الطريق من الإحساس إلى القرار: ترى، ثم تعرف أين أنت، ثم تفكر في الكل، ثم تتحرك في أمان."
    ],
    "analogy": {
      "title": "رحلة العائلة الكبيرة",
      "text": "تخيَّلوا رحلة عائلية بالسيارة إلى مدينة بعيدة: الوالد الجالس إلى الطاولة قبل أسبوعين يفاضل بين الطرق على الخريطة ويحجز الفنادق — هذا التخطيط التأمّلي (Deliberative) الذي يرى الرحلة كاملة. وفي الطريق نفسه يقود السائق فتنقضّ ماعزة أمام السيارة فيكبح فورًا بلا تفكير — هذا النمط الانفعالي (Reactive) الذي ينقذ اللحظة ولا يعرف الوجهة. والرحلة الناجحة تحتاج الاثنين معًا: عقلًا خطّط من قبل، ومنعكسات تحرس الطريق — وهذا بالضبط ما تركّبه شجرة السلوك داخل الروبوت."
    },
    "keyTerms": [
      {
        "term": "Path Planning",
        "ar": "تخطيط المسار",
        "definition": "إيجاد مسار آمن وفعّال من الموضع الحالي إلى الهدف فوق خريطة أو شبكة عقد."
      },
      {
        "term": "A*",
        "ar": "خوارزمية أي-ستار",
        "definition": "بحث إرشادي يجمع كلفة المسار المقطوع مع تقدير الباقي فيركّز البحث نحو الهدف دون التضحية بالأمثلية."
      },
      {
        "term": "Dijkstra",
        "ar": "خوارزمية دايكسترا",
        "definition": "بحث موحّد يتمدد من البداية في كل الاتجاهات ويضمن إيجاد أقصر مسار في الرسم البياني."
      },
      {
        "term": "Task Planning",
        "ar": "تخطيط المهام",
        "definition": "تفكيك هدف كبير إلى سلسلة أفعال مرتبة بقيود تسبق وتتبع."
      },
      {
        "term": "Behavior Tree",
        "ar": "شجرة السلوك",
        "definition": "تنظيم هرمي لسلوك الروبوت من عقد تسلسل واختيار وشروط وأفعال قابلة لإعادة الاستخدام."
      },
      {
        "term": "Reactive",
        "ar": "الانفعالي",
        "definition": "معمارية تربط المثير بالاستجابة مباشرة دون نموذج عالمي — سرعة المنعكس بلا رؤية بعيدة."
      }
    ],
    "realWorld": [
      "وُلدت خوارزمية (A*) عام 1968 في معهد ستانفورد للأبحاث من أجل الروبوت المتنقل «شيكي» (Shakey) — أول روبوت يخطط مساره بنفسه، وما زالت الخوارزمية تحرّك شخصيات ألعاب الفيديو حتى اليوم.",
      "صاغ إدسخر دايكسترا خوارزميته عام 1956 في عشرين دقيقة على مقهى بأمستردام ليبين قوة الحاسوب الجديد، ونُشرت عام 1959 لتصبح حجر الأساس في شبكات الطرق والاتصالات كلها.",
      "تُدار حزمة التنقل (Nav2) في نظام (ROS 2) بشجرة سلوك كاملة عبر مكتبة (BehaviorTree.CPP): كل شيء من حساب المسار إلى التعافي من الانغلاق عقدة تُعدَّل دون لمس بقية الشجرة."
    ]
  },
  "en": {
    "title": "Cognition & Planning",
    "tagline": "From sensing to deciding",
    "overview": [
      "After the robot perceives its surroundings and localizes itself, the hardest question remains: what do I do now? This is high-level cognition — the layer that turns \"I know what is around me\" into \"I have decided what I will do\". Historically the answer split into two schools: deliberative planning builds a model of the world and searches the possible paths exhaustively before taking a single step — slow, but it sees the whole picture and finds the optimal solution. The reactive style, by contrast, binds stimulus to response directly — one simple rule: if an obstacle appears, swerve — fast as a reflex yet blind to anything beyond the moment.",
      "In the arena of path planning two classics compete: Dijkstra's algorithm walks from the start in all directions uniformly, guaranteeing the shortest path, while A* adds a heuristic that pulls the search toward the goal and reaches the same optimum at a fraction of the effort. Above the path stands task planning: turning a large goal — \"pick up the part and deliver it to the store\" — into an ordered chain of actions where some must precede others. And the behavior tree has become the dominant language for organizing all of it: small reusable units — conditions, actions and fallback switches — layered in one branching structure evaluated from root to leaves every control cycle.",
      "Modern robots pick no single school but compose layers: fast safety reflexes at the bottom, path planning in the middle, and deliberative task planning at the top — a hybrid architecture where each level runs at its own rhythm. In ROS 2, the Nav2 navigation stack orchestrates its whole workflow as one behavior tree: check the map, compute a path, execute, and on failure try a recovery strategy. With that, the road from sensing to deciding is complete: see, then know where you are, then think about the whole, then move in safety."
    ],
    "analogy": {
      "title": "The big family road trip",
      "text": "Picture a family road trip to a distant city: the father sitting at the table two weeks earlier weighs routes on the map and books the hotels — that is deliberative planning, seeing the whole journey. On the road itself, the driver brakes instantly when a goat leaps in front of the car, no thinking required — that is the reactive style, saving the moment while knowing nothing of the destination. A successful trip needs both: a mind that planned ahead, and reflexes that guard the road — exactly what a behavior tree composes inside the robot."
    },
    "keyTerms": [
      {
        "term": "Path Planning",
        "ar": "Path planning",
        "definition": "Finding a safe, efficient route from the current pose to the goal over a map or graph."
      },
      {
        "term": "A*",
        "ar": "A-star",
        "definition": "A heuristic search combining the cost already traveled with an estimate of the rest, focusing the search toward the goal without sacrificing optimality."
      },
      {
        "term": "Dijkstra",
        "ar": "Dijkstra",
        "definition": "A uniform search expanding from the start in all directions, guaranteeing the shortest path in a graph."
      },
      {
        "term": "Task Planning",
        "ar": "Task planning",
        "definition": "Decomposing a large goal into an ordered chain of actions with precedence constraints."
      },
      {
        "term": "Behavior Tree",
        "ar": "Behavior tree",
        "definition": "A hierarchical organization of robot behavior from sequence, selector, condition and action nodes that are reusable."
      },
      {
        "term": "Reactive",
        "ar": "Reactive",
        "definition": "An architecture binding stimulus directly to response with no world model — reflex speed without far sight."
      }
    ],
    "realWorld": [
      "A* was born in 1968 at the Stanford Research Institute for the mobile robot Shakey — the first robot to plan its own path — and the algorithm still moves video-game characters today.",
      "Edsger Dijkstra devised his algorithm in twenty minutes at an Amsterdam café in 1956 to show off a new computer; published in 1959, it became the cornerstone of every road and communication network.",
      "The Nav2 stack in ROS 2 is driven by a full behavior tree through the BehaviorTree.CPP library: everything from path computation to stuck-recovery is a node you can edit without touching the rest of the tree."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "decide",
        "title": "ماذا أفعل الآن؟",
        "narration": "أمامكم روبوت يعرف موقعه على الخريطة — النقطة الزرقاء ثابتة ومستقرة — وتتقدّم أمامه ثلاثة أهداف ممكنة. السؤال الثالث يدقّ جرسه الآن: ماذا أفعل؟ بين الإحساس والحركة تجلس طبقة التفكير التي سنشرحها في هذا المشهد.",
        "duration": 10
      },
      {
        "id": "deliberative",
        "title": "العقل التأمّلي",
        "narration": "هذا هو المخطّط التأمّلي: يبني نسخة كاملة من العالم ثم يفتّش المسارات الممكنة من نقطة البدء إلى الهدف. لاحظوا موجة البحث تتقدم بالتساوي في كل الاتجاهات — دقة كاملة لكن ثمنها الزمن: كلما كبرت الخريطة أبطأ الجواب.",
        "duration": 12
      },
      {
        "id": "astar",
        "title": "A* يوجّه البحث",
        "narration": "الآن تُضاء دالة التقدير (Heuristic): الخط اللامع يسحب البحث نحو الهدف فلا تُستكشف إلا المنطقة الواعدة. قارنوا مساحة الموجة بين هذا المشهد وسابقه — الجواب الأمثل نفسه يصل هنا بجزء من الجهد، وهذه هي هبة (A*).",
        "duration": 13
      },
      {
        "id": "reactive",
        "title": "منعكسات السلامة",
        "narration": "في هذا الممر يفاجئ الروبوتَ صندوقٌ ساقط: الطبقة الانفعالية تنكفئ فورًا — لا خريطة ولا تخطيط، قاعدة واحدة: عائق قريب فانحرف. القرار يصدر خلال أجزاء من الثانية بينما المخطّط الكبير في الأعلى يواصل عمله غير عابئ.",
        "duration": 11
      },
      {
        "id": "behavior-tree",
        "title": "شجرة السلوك تجمع كل شيء",
        "narration": "أمامكم الشجرة: من الجذر تتفرع عقد التسلسل والاختيار — «هل الطريق خالٍ؟» ثم «احسب المسار» ثم «نفّذ» — وعند فشل أي عقدة ينتقل التنفيذ إلى الفرع البديل. كل ورقة فعل صغير قابل لإعادة الاستخدام، وبهذا التركيب يجمع الروبوت تأمّل المخطّط وسرعة المنعكس معًا.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "decide",
        "title": "What do I do now?",
        "narration": "Before you a robot that already knows its pose — the blue dot sits stable — while three candidate goals glow ahead. The third question now rings its bell: what do I do? Between sensing and motion sits the thinking layer this scene will unpack.",
        "duration": 10
      },
      {
        "id": "deliberative",
        "title": "The deliberative mind",
        "narration": "This is the deliberative planner: it builds a full copy of the world, then searches the possible paths from start to goal. Watch the search wave advance uniformly in every direction — complete rigor at the price of time: the bigger the map, the slower the answer.",
        "duration": 12
      },
      {
        "id": "astar",
        "title": "A* aims the search",
        "narration": "Now the heuristic lights up: the glowing line pulls the search toward the goal, leaving the unpromising regions unexplored. Compare this wave's footprint with the previous scene — the same optimal answer arrives at a fraction of the effort. That is A*'s gift.",
        "duration": 13
      },
      {
        "id": "reactive",
        "title": "Safety reflexes",
        "narration": "In this corridor a fallen crate surprises the robot: the reactive layer fires instantly — no map, no planning, a single rule: obstacle near, swerve. The decision issues within milliseconds while the grand planner above keeps working, undisturbed.",
        "duration": 11
      },
      {
        "id": "behavior-tree",
        "title": "The behavior tree ties it together",
        "narration": "Here is the tree: from the root branch sequence and selector nodes — \"is the way clear?\" then \"compute the path\" then \"execute\" — and when any node fails, execution jumps to the fallback branch. Every leaf is a small reusable action, and in this composition the robot gains the planner's foresight together with the reflex's speed.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "موجة بحث تكتسح الشبكة نحو الهدف بينما تتناوب فروع شجرة السلوك التقييم من الجذر إلى الأوراق",
    "en": "A search wave sweeps the grid toward the goal while behavior-tree branches trade evaluation from root to leaves"
  }
};
