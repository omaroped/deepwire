/* ============================================================
   rb-slam — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbSlam: BilingualConcept = {
    "meta": {
      "id": "rb-slam",
      "module": "robotics",
      "phase": 2,
      "order": 5,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "الرسم مع التحديد SLAM",
      "tagline": "يبنى الخريطة ويعرّف مكانه فيها معًا",
      "overview": [
        "روبوت صغير يقف عند باب شقة صغيرة من ثلاث غرف، ومهمته أن يجوبها ويرسم خريطتها — لكن شبكة الإشغال أمامه، 1664 خلية مربعة، كلها مجهولة في لحظة الانطلاق. ليرسم الخريطة يحتاج أن يعرف أين يقف في كل لحظة، ولمعرفة موقعه يحتاج خريطة يقيس عليها ما يراه. الرسم مع التحديد (SLAM) هو فكّ هذه العقدة الدائرية: يملأ الشبكة ويصحّح الوضعية في الخطوة نفسها، بلا خريطة مسلّمة إليه سلفًا وبلا إشارة مواقع خارجية.",
        "الآلة بسيطة ومخدعة في آنٍ واحد: في كل محطة يبثّ الليدار مروحة من 24 شعاعًا فتُختم الخلايا التي تمر بها الأشعة حرة، وتُختم خلية الاصطدام مشغولة، وتنمو الشبكة محطة بعد محطة. المشكلة أن الروبوت يجيب عن «أين أنا» من عدّادات عجلاته، وكل عدّاد يكذب قليلًا: الخطأ لا يُنسى بل يتراكم حتى ينحني الأثر المعتقد عن الأثر الحقيقي. وعن وضعيات منحرفة تُختم خلايا منحرفة، فتنحني الخريطة مع صاحبتها.",
        "النجاة تأتي من العودة: الروبوت يعيد المسير في الممر نفسه فيتعرّف مطابقةُ المسح على الأماكن التي رآها من قبل، فتتحول كل تعرفة إلى قيد قوي في مخطط الوضعيات — شبكة عُقد وأضلاع تحمل القياسات كلها. وحين يعود إلى نقطة البداية ويقيس الفرق الحقيقي بينها وبين تقديره المتراكم، يجذب الاسترخاءُ العُقدَ كلها معًا فتتوزع الأخطاء وتستقيم الخريطة. من يفهم هذا يفهم لماذا ترسم مكنسة الروبوت خريطة بيتكم في أول جولة، ولماذا تجوب روبوتات المستودعات ممراتها طوال اليوم على خرائط بنتها بنفسها."
      ],
      "analogy": {
        "title": "ورقة مربعات وخيط العودة",
        "text": "مطلوب منكم رسم مخطط شقة كاملة على ورقة مربعات وعيونكم مغمضة: كل خطوة تملأ خلية مررتم بها، وكل لمسة حائط تعلّم الخلية أمامها مشغولة. عدّاد خطواتكم يكذب قليلًا فينحني المخطط كله، حتى تعودون إلى باب الدخول فتتعرف عليه أقدامكم — اسحبوا خيطًا من الباب إلى آخر نقطة وتخيلوا الخطوات تنجذب كلها نحوه قليلًا: الزلات تتوزع والمخطط يستقيم"
      },
      "keyTerms": [
        {
          "term": "SLAM",
          "ar": "الرسم مع التحديد",
          "definition": "بناء خريطة المكان وتحديد موقع الروبوت فيها في آنٍ واحد، دون خريطة سابقة ودون إشارة مواقع"
        },
        {
          "term": "Occupancy grid",
          "ar": "شبكة الإشغال",
          "definition": "الخريطة مربعات صغيرة — 10 سم هنا: كل خلية مجهولة أو حرة (مرّ بها شعاع) أو مشغولة (جدار)"
        },
        {
          "term": "Pose graph",
          "ar": "مخطط الوضعيات",
          "definition": "عُقد لمواقف الروبوت تتصل بأضلاع قياسات؛ الاسترخاء يجذبها كلها معًا حتى تتوافق"
        },
        {
          "term": "Scan matching",
          "ar": "مطابقة المسح",
          "definition": "مقارنة المسحة الجديدة بما رُئي من قبل؛ التعرف يمنح قيدًا قويًا يثبّت العُقد"
        },
        {
          "term": "Drift",
          "ar": "الانحراف",
          "definition": "خطأ عدّادات العجلات يتراكم مع كل خطوة حتى ينحني الأثر المعتقد عن الحقيقة"
        },
        {
          "term": "Loop closure",
          "ar": "إغلاق الحلقة",
          "definition": "التعرف على مكان سبق زيارته عند العودة فيضاف قيد يشدّ المخطط كلّه فتتوزع الأخطاء"
        }
      ],
      "realWorld": [
        "مكنسة الروبوت ترسم خريطة إشغال لشقتكم خلية خلية في أول تشغيل وتحفظها للزيارات التالية — بلا خريطة جاهزة وبلا إشارة مواقع داخل الجدران",
        "روبوتات المستودعات (AMR) تجوب الممرات وتنقل الصناديق طوال اليوم، وحين تعود إلى رصيف الشحن تتعرف عليه فيُقفل الحلقة ويُصحَّح انجراف عدّاداتها قبل أن يكبر",
        "حزمة الملاحة مفتوحة المصدر nav2 في روس (ROS) تحدد الموقع بمطابقة مسح الليدار على خريطة إشغال جاهزة (AMCL) — والخريطة نفسها يبنيها SLAM في أول جولة استكشافية"
      ]
    },
    "en": {
      "title": "Mapping & SLAM",
      "tagline": "Building the map while finding itself in it",
      "overview": [
        "A small rover stands at the door of a three-room apartment, and its job is to patrol it and draw its map — but the occupancy grid before it, 1664 square cells, is entirely unknown at the moment of departure. To draw the map it must know where it stands at every instant, and to know its position it needs a map to measure what it sees against. SLAM unties this circular knot: it fills the grid and corrects the pose in the very same step, with no map handed over and no external positioning signal.",
        "The machine is simple and treacherous at once: at every station the lidar casts a fan of 24 beams — cells along each beam are stamped free, the hit cell is stamped occupied, and the grid grows station by station. The trouble is that the robot answers «where am I» from its wheel counters, and every counter lies a little: the error is never forgotten, only accumulated, until the believed trail bends away from the true one. Poses drawn from a bent trail stamp bent cells — the map leans with its owner.",
        "Salvation comes from the return trip: the rover re-drives the same corridor, scan matching recognizes the places it saw before, and every recognition becomes a strong constraint in the pose graph — a web of nodes and edges carrying all the measurements. When it returns to the start and measures the true gap between that place and its accumulated belief, relaxation tugs all the nodes together, the errors distribute, and the map straightens. Understand this and you understand why a robot vacuum maps your home on its first run, and why warehouse robots patrol their aisles all day on maps they built themselves."
      ],
      "analogy": {
        "title": "Graph paper and a return thread",
        "text": "You are asked to draw an apartment's floor plan on graph paper with your eyes closed: every step fills a cell you crossed, every wall touch marks the cell in front of it occupied. Your step counter lies a little and the whole plan bends — until you return to the entrance door and your feet recognize it: pull a thread from the door to the farthest point and imagine every step tugging slightly toward it — the stumbles distribute and the plan straightens"
      },
      "keyTerms": [
        {
          "term": "SLAM",
          "ar": "الرسم مع التحديد",
          "definition": "Building the map and locating the robot in it simultaneously, with no prior map and no positioning signal"
        },
        {
          "term": "Occupancy grid",
          "ar": "شبكة الإشغال",
          "definition": "A map of tiny squares — 10 cm here: every cell unknown, free (a beam crossed it), or occupied (a wall)"
        },
        {
          "term": "Pose graph",
          "ar": "مخطط الوضعيات",
          "definition": "Nodes for the robot's poses joined by measurement edges; relaxation tugs them all together until they agree"
        },
        {
          "term": "Scan matching",
          "ar": "مطابقة المسح",
          "definition": "Comparing the new scan with what was seen before; a recognition grants a strong constraint that pins the nodes"
        },
        {
          "term": "Drift",
          "ar": "الانحراف",
          "definition": "Wheel-counter error compounding with every step until the believed trail bends away from the truth"
        },
        {
          "term": "Loop closure",
          "ar": "إغلاق الحلقة",
          "definition": "Recognizing a previously visited place on the return, adding a constraint that tightens the whole graph and spreads the error"
        }
      ],
      "realWorld": [
        "Your robot vacuum draws an occupancy map of your apartment cell by cell on its first run and keeps it for later visits — with no map given and no positioning signal indoors",
        "Warehouse AMRs roam aisles and haul bins all day; returning to the charging dock they recognize it, the loop closes, and their wheel-counter drift is corrected before it grows",
        "The open-source nav2 stack in ROS localizes by scan-matching the lidar against a ready occupancy map (AMCL) — and that map itself is what SLAM builds on its first exploratory run"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "puzzle",
          "title": "لغز الدجاجة والبيضة",
          "narration": "غرفة على شكل شقة أبعادها 5.2 × 3.2 م مقسومة شبكة خلايا من 10 سم: 52 × 32 أي 1664 خلية، كلها مجهولة عند لحظة الانطلاق. الروبوت عند محطة البداية يسأل سؤالين متلازمين: أين أنا؟ وما شكل هذا المكان؟ — لا جواب لأحدهما دون الآخر، والخوارزمية تحلّهما معًا خطوة بخطوة.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "24 شعاعًا تبني الشبكة",
          "narration": "في كل محطة يبثّ الليدار 24 شعاعًا مروحةً باتساع 270° تصل إلى 2.2 م: الخلايا على طول كل شعاع تُختم حرة، وخلية الاصطدام تُختم مشغولة. المحطة الأولى وحدها تعرف 19% من 1664 خلية، وعشر محطات على درب 15 م ترفع التغطية إلى 81%.",
          "duration": 12
        },
        {
          "id": "drift",
          "title": "أثر العدّادات ينحني",
          "narration": "الروبوت يصدّق عدّادات عجلاته، وكل خطأ صغير فيها يتراكم ولا يُنسى: الأثر المعتقد ينحني عن الأثر الحقيقي حتى تبلغ الإزاحة 0.34 م في نهاية الجولة، فتنحني الخريطة المرسومة عن الوضعيات المعتقدة معها. خطأ شائع: الانحراف ليس عطلًا في الليدار — عدّادات العجلات نفسها هي من تنحرف.",
          "duration": 12
        },
        {
          "id": "closure",
          "title": "مخطط الوضعيات يُشدّ فتستقيم",
          "narration": "عشر عُقد مرقّمة تعتلي الأثر المنحني، ومطابقة المسح في ممر العودة تُثبّت العُقد المتقابلة بثلاثة قيود قوية، ثم يأتي قيد الحلقة: ضلع متقطع يصل العقدة 9 بالعقدة 0 ويحمل تناقضًا قدره 0.32 م. الاسترخاء يوزّع الخطأ على العُقد كلها فتستقيم — والبقايا القصوى بعد الجذب 7 سم فقط. خطأ شائع: إغلاق الحلقة لا يرقّع الخريطة يدويًا بل يوزّع الخطأ على كل العُقد.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "ثلاث مشكلات في جدول واحد",
          "narration": "تستقر الشبكة على تغطية 81% بجدران مستقيمة، ويجيء الجدول المصغر بثلاثة أسطر: خريطة معلومة والمطلوب الموقع — هذا تحديد الموقع؛ وضعية معلومة والمطلوب الرسم — هذا رسم الخريطة؛ لا خريطة ولا موقع — وهذا SLAM يعملهما معًا. مكنسة بيتكم وروبوتات المستودعات تعيش هذا الجدول كل يوم.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "puzzle",
          "title": "The chicken-and-egg puzzle",
          "narration": "An apartment-shaped room 5.2 × 3.2 m diced into a grid of 10 cm cells: 52 × 32 — 1664 cells, every one unknown at the moment of departure. The rover stands at the start station asking two inseparable questions: where am I, and what does this place look like? Neither answer exists without the other, and the algorithm unties them together, step by step.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "24 beams build the grid",
          "narration": "At every station the lidar casts 24 beams in a 270° fan reaching 2.2 m: cells along each beam are stamped free, and the hit cell is stamped occupied. The first station alone knows 19% of the 1664 cells; ten stations over a 15 m patrol lift the coverage to 81%.",
          "duration": 12
        },
        {
          "id": "drift",
          "title": "The counted trail bends",
          "narration": "The rover believes its wheel counters, and every small error compounds, never forgotten: the believed trail bends away from the true one until the offset reaches 0.34 m by the end of the ride — and the map drawn from believed poses bends with it. Common mistake: drift is not a lidar fault — the wheel counters themselves are what stray.",
          "duration": 12
        },
        {
          "id": "closure",
          "title": "The pose graph snaps tight",
          "narration": "Ten numbered nodes ride the curved trail; scan matching on the retrace corridor pins the facing pairs with three strong constraints, then comes the loop edge: a dashed stroke joining node 9 to node 0, carrying a 0.32 m contradiction. Relaxation spreads the error over all the nodes and they straighten — the worst leftover after the pull is just 7 cm. Common mistake: loop closure does not patch the map by hand — it distributes the error across every node.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "Three problems, one table",
          "narration": "The grid settles at 81% coverage with its walls drawn straight, and the mini table reads in three lines: map given, pose wanted — that is localization; pose given, map wanted — that is mapping; neither given — that is SLAM, doing both at once. Your vacuum and the warehouse robots live this table every day.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "روبوت يجوب شقة صغيرة: شبكة الإشغال تتملى خلية خلية مع كل مسحة، أثر العدّادات ينحني عن الحقيقة، ثم يُقفل الحلقة عند نقطة البداية فيُشدّ مخطط الوضعيات العُقدَ كلها فتستقيم الخريطة — وتُمسح الشبكة لتبدأ جولة جديدة",
      "en": "A rover patrols a small apartment: the occupancy grid fills cell by cell with every scan, the counted trail bends away from the truth, then the loop closes at the start — the pose graph tugs every node straight, the map snaps into place, and the grid clears for a fresh patrol"
    },
    "motionIdeas": [
      {
        "id": "patrol-drive",
        "ar": "يجوب الروبوت الشقة محطةً محطة بسرعة خطية ثابتة ويدور في مكانه عند كل منعطف",
        "en": "the rover drives the patrol station by station at constant linear speed, turning in place at each waypoint",
        "steps": [
          1
        ]
      },
      {
        "id": "drift-bend",
        "ar": "الأضلاع المعتقدة تنحني بعيدًا عن الحقيقة محطةً بعد محطة حتى يأتي الإغلاق",
        "en": "the believed chords bend away from the truth station by station until closure comes",
        "steps": [
          2
        ]
      },
      {
        "id": "loop-snap",
        "ar": "عُقد المخطط وأطراف أضلاعها تنجذب من الوضعية المنحرفة إلى المستقيمة خلال 1.2 ثانية",
        "en": "the graph's nodes and chord endpoints pull from the drifted pose to the straight one over 1.2 s",
        "steps": [
          3
        ]
      }
    ]
  };
