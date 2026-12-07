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
      "tagline": "يبني الخريطة ويعرف مكانه فيها في الوقت نفسه",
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
          "narration": "الفكرة: الروبوت يسأل سؤالين متلازمين — أين أنا؟ وما شكل هذا المكان؟ — ولا جواب لأحدهما دون الآخر، والخوارزمية تحلّهما معًا خطوة بخطوة. على المسرح سؤالان يتشابكان على الخريطة الفارغة: أين الموضع؟ وأين الجدران؟ — ولا يُفتح أحدهما بلا الآخر. مثال بالأرقام: غرفة على شكل شقة أبعادها 5.2 × 3.2 م مقسومة شبكة خلايا من 10 سم: 52 × 32 أي 1664 خلية، كلها مجهولة عند لحظة الانطلاق. خطأ شائع: انتظار خريطة جاهزة قبل الحركة — SLAM يبدأ من لا شيء: كل مسحة ليدار تخدم السؤالين معًا. في الواقع: مكنسة الروبوت ترسم خريطة شقتكم خلية خلية في أول تشغيل — بلا خريطة مسلّمة إليه وبلا إشارة مواقع داخل الجدران.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "24 شعاعًا تبني الشبكة",
          "narration": "الفكرة: الخلايا على طول كل شعاع تُختم حرة، وخلية الاصطدام تُختم مشغولة، فتنمو الشبكة محطة بعد محطة. على المسرح مروحة الليدار تفتح الخلايا الحرة على طول كل شعاع وتتحبر عند جدار الاصطدام، والمحطة تلو المحطة. مثال بالأرقام: في كل محطة يبثّ الليدار 24 شعاعًا مروحةً باتساع 270° تصل إلى 2.2 م — المحطة الأولى وحدها تعرف 19% من 1664 خلية، وعشر محطات على درب 15 م ترفع التغطية إلى 81%. خطأ شائع: ظنّ أن الشعاع يعرف الجدار من لمسته وحدها — الخلايا الحرة على الطريق معلومة بذاتها؛ الشعاع يرسم الفراغ قبل أن يرسم الحائط. في الواقع: حزم SLAM المفتوحة مثل GMapping وCartographer تختم شبكة الإشغال بالطريقة نفسها: الشعاع الحرّ يفرّغ الخلية، والاصطدام يمتلئها.",
          "duration": 12
        },
        {
          "id": "drift",
          "title": "أثر العدّادات ينحني",
          "narration": "الفكرة: كل خطأ صغير في عدّادات العجلات يتراكم ولا يُنسى، فتنحني الخريطة المرسومة عن الوضعيات المعتقدة مع صاحبتها. على المسرح العودة في الممر نفسه تفضح الكذبة: الأثر المعتقد ينحني عن الأثر الحقيقي والإزاحة تُقرأ على المقياس. مثال بالأرقام: الأثر المعتقد ينحني عن الأثر الحقيقي حتى تبلغ الإزاحة 0.34 م في نهاية جولة 15 م — ثلث مترٍ تقريبًا، أي نحو 2 سم انحرافًا لكل متر جولة، على خريطة طولها 5.2 م. خطأ شائع: الانحراف ليس عطلًا في الليدار — عدّادات العجلات نفسها هي من تنحرف. في الواقع: روبوتات المستودعات تعود إلى رصيف الشحن فتتعرف عليه فيُصحَّح انجراف عدّاداتها قبل أن يكبر — لذلك تظل خرائطها صالحة طوال اليوم.",
          "duration": 12
        },
        {
          "id": "closure",
          "title": "مخطط الوضعيات يُشدّ فتستقيم",
          "narration": "الفكرة: مطابقة المسح في ممر العودة تُثبّت العُقد المتقابلة بقيود قوية، ثم يجذب الاسترخاءُ العُقدَ كلها معًا فتتوزع الأخطاء وتستقيم الخريطة. على المسرح ضلع الحلقة يتصل عند نقطة البداية ويشدّ الرسم كله: العُقد تتوزع والأخطاء تستقيم. مثال بالأرقام: عشر عُقد مرقّمة تعتلي الأثر المنحني، وضلع الحلقة المتقطع يصل العقدة 9 بالعقدة 0 حاملًا تناقضًا قدره 0.32 م — وبعد الجذب لا تبقى بقايا قصوى إلا 7 سم. خطأ شائع: إغلاق الحلقة لا يرقّع الخريطة يدويًا بل يوزّع الخطأ على كل العُقد. في الواقع: أدوات مثل Google Cartographer تحل مخطط الوضعيات بتحسين رسم بياني — والاسترخاء الذي رأيتموه هو نبضتها الأساسية.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "ثلاث مشكلات في جدول واحد",
          "narration": "الفكرة: ثلاث مشكلات في جدول واحد — خريطة معلومة والمطلوب الموقع: تحديد الموقع؛ وضعية معلومة والمطلوب الرسم: رسم الخريطة؛ لا خريطة ولا موقع: SLAM يعملهما معًا. على المسرح الحصاد: خريطة نظيفة بجدران مستقيمة وموضع صحيح عليها — غاية كل روبوت يعمل داخل مبنى. مثال بالأرقام: الشبكة تستقر على تغطية 81% بجدران مستقيمة بعد جولة 15 م. خطأ شائع: الاعتقاد بأن SLAM مهمة تُنجز مرة واحدة — الجولات الجديدة والبيئات المتغيرة تعيد فتح القيود، والخريطة كائن حي. في الواقع: nav2 في ROS يحدد الموقع بخريطة جاهزة عبر AMCL — والخريطة نفسها بنها SLAM في أول جولة استكشافية. سؤال سريع: ضلع الحلقة يحمل تناقضًا قدره 0.32 م — ماذا يفعل الاسترخاء به؟ أ) يرقّع خريطة العقدة 9 وحدها ب) يوزّعه على كل العُقد فتستقيم الخريطة ج) يحذف آخر مسحة ليدار. الجواب: ب — البقايا القصوى بعد الجذب 7 سم فقط.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "puzzle",
          "title": "The chicken-and-egg puzzle",
          "narration": "The idea: the rover asks two inseparable questions — where am I, and what does this place look like? — and neither answer exists without the other; the algorithm unties them together, step by step. On stage two questions tangle over the empty grid: where am I? where are the walls? — neither opens without the other. Worked example: an apartment-shaped room 5.2 × 3.2 m diced into a grid of 10 cm cells: 52 × 32 — 1664 cells, every one unknown at the moment of departure. Common mistake: waiting for a ready map before moving — SLAM starts from nothing: every lidar sweep serves both questions at once. In real life: your robot vacuum draws an occupancy map of your apartment cell by cell on its first run — with no map handed over and no positioning signal indoors.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "24 beams build the grid",
          "narration": "The idea: cells along each beam are stamped free, the hit cell is stamped occupied, and the grid grows station by station. On stage the lidar fan opens the free cells along each ray and inks the wall at the hit, station after station. Worked example: at every station the lidar casts 24 beams in a 270° fan reaching 2.2 m — the first station alone knows 19% of the 1664 cells, and ten stations over a 15 m patrol lift the coverage to 81%. Common mistake: thinking a ray only knows the wall it hits — the free cells along the way are knowledge in themselves; the ray draws the emptiness before it draws the wall. In real life: open-source SLAM stacks like GMapping and Cartographer stamp the occupancy grid the same way — a free ray clears the cell, a hit fills it.",
          "duration": 12
        },
        {
          "id": "drift",
          "title": "The counted trail bends",
          "narration": "The idea: every small error in the wheel counters compounds, never forgotten, and the map drawn from believed poses bends with its owner. On stage the return through the same corridor exposes the lie: the believed trail bends away from the true one, the offset readable on the scale. Worked example: the believed trail bends away from the true one until the offset reaches 0.34 m by the end of the 15 m patrol — about a third of a metre, roughly 2 cm of drift per metre ridden, on a map 5.2 m long. Common mistake: drift is not a lidar fault — the wheel counters themselves are what stray. In real life: warehouse robots return to the charging dock, recognize it, and correct their wheel-counter drift before it grows — that is why their maps stay valid all day.",
          "duration": 12
        },
        {
          "id": "closure",
          "title": "The pose graph snaps tight",
          "narration": "The idea: scan matching on the retrace corridor pins the facing node pairs with strong constraints, then relaxation tugs every node together — the errors distribute and the map straightens. On stage the loop edge connects at the start and pulls the whole graph: the nodes redistribute and the map straightens. Worked example: ten numbered nodes ride the curved trail, and the dashed loop edge joins node 9 to node 0 carrying a 0.32 m contradiction — after the pull the worst leftover is just 7 cm. Common mistake: loop closure does not patch the map by hand — it distributes the error across every node. In real life: tools like Google Cartographer solve the pose graph as a graph optimization — the relaxation you just watched is its heartbeat.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "Three problems, one table",
          "narration": "The idea: three problems in one table — map given, pose wanted: localization; pose given, map wanted: mapping; neither given: SLAM, doing both at once. On stage the harvest: a clean map with straight walls and a correct pose on it — the goal of every indoor robot. Worked example: the grid settles at 81% coverage with straight walls after a 15 m patrol. Common mistake: treating SLAM as a one-time job — new rounds and changing environments reopen the constraints; the map is a living thing. In real life: nav2 in ROS localizes against a ready map through AMCL — and that map itself is what SLAM builds on its first exploratory run. Quick check: the loop edge carries a 0.32 m contradiction — what does relaxation do with it? a) Patches the map of node 9 alone. b) Distributes it over every node and the map straightens. c) Deletes the last lidar scan. Answer: b — the worst leftover after the pull is just 7 cm.",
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
