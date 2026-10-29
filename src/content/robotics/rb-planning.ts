/* ============================================================
   rb-planning — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbPlanning: BilingualConcept = {
    "meta": {
      "id": "rb-planning",
      "module": "robotics",
      "phase": 2,
      "order": 6,
      "minutes": 7,
      "difficulty": 3
    },
    "ar": {
      "title": "تخطيط المسار",
      "tagline": "من هنا إلى هناك دون اصطدام",
      "overview": [
        "الروبوت الآن يعرف أين هو وأين يريد أن يذهب — لكن بينهما جداران متعاكسان في وسط الغرفة. تخطيط المسار هو فن إيجاد الطريق: نحوّل الأرضية إلى شبكة خلايا، نعلّم الخلايا التي فيها معوّقات، ثم نبحث في الشبكة عن سلسلة خلايا توصل البداية إلى الهدف من دون أن تلمس خلية واحدة محرّمة.",
        "الطريقة الأشهر هي بحث A*: توسّع الحدود خليةً خلية، وكل خلية مفتوحة تحمل ثلاثة أعداد — g ما مشيت من البداية، وh تقدير ما بقي إلى الهدف، وf مجموعهما — وتسحب البحث دائمًا أصغر f. الجدران لا توقف التوسّع بل تعيد توجيهه نحو الفتحات، ولما تُغلق خلية الهدف يُقرأ المسار عكس مؤشر «من أين أتيت». في غرفتنا المدرّبة بلغ A* الهدف بـ 24 خطوة بينما الخط المستقيم يحتاج 18 — الفرق هو ثمن الجدران، وقد أغلقت خلال ذلك 53 خلية وفتحت 87.",
        "لكن الشبكة ليست الحل الوحيد: في المساحات الفسيحة تنبت شجرة البحث العشوائية (RRT) فروعًا نحو نقاط عشوائية كاللبلاب حتى تلمس الهدف. ولكل فلسفة ذوقها: A* تجيب مؤكدًا عن سؤال «أيّها أقصر؟» لكنها تغمر جزءًا من الشبكة، والشجرة أسرع في الفضاء الواسع لكن طريقها متعرج يحتاج صقلًا. والقاعدة الذهبية التي تفتح عيونكم: أقصر طريق ليس دائمًا أفضل طريق — أحيانًا نريد الأقل دورانًا، أو الأبعد عن المعوّقات، أو الأسلم للأشخاص القريبين."
      ],
      "analogy": {
        "title": "متاهة تُملأ بالماء",
        "text": "تخيلوا أنكم تملؤون متاهة بالماء من فتحة البداية: الماء يتسلل في كل ممر ويحيط بكل جدار، وكل موجة تحمل فاتورة ما قطعته، وأول قطرة تصل الهدف تحمل أرخص فاتورة — أثرها هو أقصر سلك ممكن. هذا هو بحث A* وأصغر f بالضبط"
      },
      "keyTerms": [
        {
          "term": "Occupancy grid",
          "ar": "شبكة الإشغال",
          "definition": "خريطة الخلايا التي نعلّم فيها المحجور من السالك — غرفتنا 12 عمودًا في 8 صفوف بواقع 0.5 متر للخلية"
        },
        {
          "term": "A*",
          "ar": "البحث الإرشادي",
          "definition": "خوارزمية توسّع الحدود من الخلية ذات أصغر f=g+h حتى تبلغ الهدف بأقصر طريق ممكن"
        },
        {
          "term": "g",
          "ar": "التكلفة المقطوعة",
          "definition": "عدد الخطوات الممشاة فعليًا من خلية البداية حتى هذه الخلية"
        },
        {
          "term": "h",
          "ar": "التقدير المتبقي",
          "definition": "مسافة مانهاتن من الخلية إلى الهدف — تقدير لا يضخّم المتبقي فلا يضلّ البحث"
        },
        {
          "term": "Obstacle",
          "ar": "المعوّق",
          "definition": "خلية محجورة ترفع f أي طريق يمرّ بها وتجبر الحدود على الالتفاف عبر الفتحات"
        },
        {
          "term": "RRT",
          "ar": "شجرة البحث العشوائية",
          "definition": "فروع تنبت نحو نقاط عشوائية في الفضاء الواسع حتى تلمس الهدف"
        }
      ],
      "realWorld": [
        "حزمة التنقل (nav2) بنظام (ROS 2) يشغّل مخططها العام A* أو Dijkstra فوق خريطة التكلفة قبل أن تتحرك عجلات الروبوت ولو خطوة",
        "مكنسة الروبوت تخطط جولتها على شبكة الغرفة وتلتف حول الكراسي والطاولات — الخريطة التي رسمتها تتحول إلى حدود بحث تتوسع",
        "الألعاب الإلكترونية تستخدم A* نفسها كي تسير شخصياتها حول الجدران — الفتحات التي قرأها بحثنا هي التي تقرؤها الخصوم خلف الشاشة"
      ]
    },
    "en": {
      "title": "Path Planning",
      "tagline": "From here to there without hitting anything",
      "overview": [
        "The robot now knows where it is and where it wants to go — but between the two stand two opposing walls across the room. Path planning is the craft of finding the way: turn the floor into a grid of cells, mark the cells that hold obstacles, then search the grid for a chain of cells that carries the start to the goal without touching a single forbidden one.",
        "The most famous method is the A* search: it expands its frontier cell by cell, every open cell carrying three numbers — g walked so far from the start, h the estimate of what remains to the goal, f their sum — and the search always pops the smallest f. Walls never stop the expansion, they only redirect it toward the gaps; and when the goal cell closes, the path is read backwards along the «where did I come from» pointers. In our training room A* reached the goal in 24 steps while the straight line needs 18 — the difference is the price of the walls, and along the way it closed 53 cells and opened 87.",
        "But the grid is not the only answer: in wide-open spaces a randomly-exploring random tree (RRT) sprouts branches toward random samples like ivy until one touches the goal. Each philosophy has its taste: A* answers \"which is shortest?\" with certainty but floods part of the grid, while the tree is fast in large spaces but its path is crooked and needs smoothing. And the golden rule that opens your eyes: the shortest path is not always the best path — sometimes you want the fewest turns, the most clearance from obstacles, or the safest for the people nearby."
      ],
      "analogy": {
        "title": "A maze filled with water",
        "text": "Imagine filling a maze with water from the start opening: the water seeps into every corridor and wraps around every wall, each wave carrying the receipt of what it has travelled, and the first drop to reach the goal holds the cheapest receipt — its trace is the shortest wire possible. That is the A* search and its smallest f, exactly"
      },
      "keyTerms": [
        {
          "term": "Occupancy grid",
          "ar": "شبكة الإشغال",
          "definition": "The cell map where we mark blocked from walkable — our room is 12 columns by 8 rows of 0.5-metre cells"
        },
        {
          "term": "A*",
          "ar": "البحث الإرشادي",
          "definition": "An algorithm that expands the frontier from the smallest f=g+h cell until it reaches the goal by the shortest possible path"
        },
        {
          "term": "g",
          "ar": "التكلفة المقطوعة",
          "definition": "The number of steps actually walked from the start cell to this one"
        },
        {
          "term": "h",
          "ar": "التقدير المتبقي",
          "definition": "The Manhattan distance from the cell to the goal — an estimate that never overstates, so the search never strays"
        },
        {
          "term": "Obstacle",
          "ar": "المعوّق",
          "definition": "A blocked cell that raises the f of any route through it and forces the frontier around through the gaps"
        },
        {
          "term": "RRT",
          "ar": "شجرة البحث العشوائية",
          "definition": "Branches sprouting toward random samples in wide space until one touches the goal"
        }
      ],
      "realWorld": [
        "The nav2 navigation stack in ROS 2 runs its global planner — A* or Dijkstra — over the costmap before the robot's wheels move a single step",
        "Your robot vacuum plans its tour on a grid of the room and curls around chairs and tables — the map it drew becomes an expanding search frontier",
        "Video games use the very same A* to walk their characters around walls — the gaps our search read are the ones the on-screen enemies read too"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "map",
          "title": "الأرضية تصير شبكة",
          "narration": "نحوّل الأرضية إلى شبكة خلايا: 12 عمودًا في 8 صفوف، كل خلية 0.5 متر فتصير الغرفة 6 في 4 أمتار. الخريطة هنا معروفة سلفًا — عمل (SLAM) هو من يرسمها حين تُجهل — نعلّم فيها جدارين محجورين، ونضع البداية أسفل اليسار والهدف أعلى اليمين. الخط المتقطع المستقيم بينهما مغرٍ جدًا — وسنرى قريبًا لماذا خادع. في الواقع: خريطة التكلفة (costmap) في nav2 هي الشبكة نفسها بمفهوم أغنى — كل خلية تحمل تكلفة عبور، لا مجرد محجوز أو حر.",
          "duration": 12
        },
        {
          "id": "frontier",
          "title": "الحدود المفتوحة والمغلقة",
          "narration": "A* توسّع حدودها طبقةً طبقة: الخلايا المغلقة حُسمت أمورها، والمفتوحة هي الحدود. الخلية المفتوحة تحمل ثلاثة أعداد: g ما مشيت، h ما بقي، f مجموعهما — خلية عند g:5 وh:15 فf:20. خطأ شائع: أن أكبر f هو الأفضل — العكس؛ A* تسحب أصغر f دائمًا، فأغلقت 53 خلية وفتحت 87 قبل أن تلمس الهدف. في الواقع: هذا النبض نفسه يدير Dijkstra وA* في كل مكتبة تخطيط — من حزم الروبوتات إلى ألعاب الفيديو.",
          "duration": 14
        },
        {
          "id": "path",
          "title": "المسار يضيق بين الفتحتين",
          "narration": "حين تُغلق خلية الهدف نقرأ الطريق عكس مؤشر «من أين أتيت»: يضيق المسار عبر فتحة جدار B العلوية عند (3,3)، ثم يلتف إلى فتحة جدار A السفلية عند (6,6) — حرف S كامل. والثمن بالأرقام: 24 خطوة بدل 18 على خط مستقيم — الالتفاف ليس هدرًا بل ثمن الجدران. في الواقع: الاسترجاع العكسي عبر مؤشرات «من أين أتيت» هو نفسه في كل تنفيذ لـ A*: مصفوفة came_from تُقرأ من الهدف إلى البداية.",
          "duration": 13
        },
        {
          "id": "drive",
          "title": "الروبوت يسير الجواب",
          "narration": "المخطط أعطى الجواب والروبوت ينفذه: يسير الروبوت الصغير فوق المسار المضاء خليةً خلية من البداية إلى الهدف. بالأرقام: 24 خطوة بواقع 0.5 متر للخلية تعني 12 مترًا سيرًا داخل غرفة طولها 6 أمتار. والتخطيط منفصل عن التنفيذ: المخطط يعيد الحساب حين تتغير الخريطة، والعجلات تنفذ الجواب بلا جدال. في الواقع: هذا الفصل هو معمارية nav2 — مخطط عالمي يحسب المسار، ومتتبع محلي ينفذ أجزاءه لحظة بلحظة.",
          "duration": 12
        },
        {
          "id": "greedy",
          "title": "الجشع يصطدم بالجدار",
          "narration": "الخط المستقيم الجشع يمشي نحو الهدف بلا نظرة حوله، فيصطدم بجدار B عند الخلية (3,5) فاشلًا. خطأ شائع: أن الجشع يخطط — لا يخطط، إنه يمشي ولا يرى إلا الهدف. أما A* فتسحب أصغر f فتقرأ الفتحة قبل العبور. وفي الواقع: مخطط (nav2) العام يشغّل A* وDijkstra فوق خريطة التكلفة قبل أن تتحرك عجلة. سؤال سريع: لماذا فشل الجشع عند الخلية (3,5)؟ أ) لأن قيمة h كانت خاطئة ب) لأنه لا ينظر إلا إلى الهدف فلا يرى الجدار ج) لأن الخريطة كانت خاطئة. الجواب: ب — الجشع بلا ذاكرة حدود؛ A* تحمل f في قرأت الفتحة قبل العبور.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "map",
          "title": "The floor becomes a grid",
          "narration": "We turn the floor into a grid: 12 columns by 8 rows, each cell 0.5 metres, so the room is 6 by 4 metres. The map here is known in advance — drawing it is SLAM's job when it is unknown — with two walls marked blocked, the start at the bottom-left and the goal at the top-right. The dashed straight line between them is very tempting — and we will soon see why it deceives. In real life: the nav2 costmap is this same grid with a richer idea — every cell carries a traversal cost, not just blocked or free.",
          "duration": 12
        },
        {
          "id": "frontier",
          "title": "Open and closed cells",
          "narration": "A* expands its frontier layer by layer: closed cells are settled, open ones are the frontier still under review. An open cell carries three numbers: g walked so far, h still to go, f their sum — a cell at g:5 and h:15 gives f:20. Common mistake: the largest f is the best — the opposite; A* always pops the smallest f, closing 53 cells and opening 87 before it touches the goal. In real life: this same pulse drives Dijkstra and A* in every planning library — from robot stacks to video games.",
          "duration": 14
        },
        {
          "id": "path",
          "title": "The S path through both gaps",
          "narration": "When the goal cell closes we read the route backwards along the «where did I come from» pointers: the path squeezes through wall B's top gap at (3,3), then curls to wall A's bottom gap at (6,6) — a full S. And the price in numbers: 24 steps instead of 18 on a straight line — the detour is not waste but the price of the walls. In real life: the backward walk through the came-from pointers is the same in every A* implementation: the came_from array is read from goal to start.",
          "duration": 13
        },
        {
          "id": "drive",
          "title": "The robot drives the answer",
          "narration": "The planner has given its answer and the robot executes it: the little robot walks the lit path cell by cell from start to goal. In numbers: 24 steps at 0.5 metres per cell mean 12 metres of driving inside a 6-metre room. Planning and execution stay separate: the planner recomputes when the map changes, and the wheels carry the answer out without argument. In real life: this separation is the nav2 architecture — a global planner computes the route, and a local controller executes it piece by piece.",
          "duration": 12
        },
        {
          "id": "greedy",
          "title": "Greedy slams into the wall",
          "narration": "The greedy straight line walks toward the goal without a single look around, so it slams into wall B at cell (3,5) and stops, failed. Common mistake: greedy plans — it does not; it only walks and sees nothing but the goal. A* pops the smallest f and so reads the gap before crossing it. In real life: the nav2 global planner runs A* and Dijkstra over the costmap before any wheel turns. Quick check: why did greedy fail at cell (3,5)? a) Because h was wrong. b) Because it looks only at the goal and never sees the wall. c) Because the map was wrong. Answer: b — greedy keeps no frontier memory; A* carries f and so read the gap before crossing.",
          "duration": 14
        }
      ]
    },
    "loop": {
      "ar": "A* تغمر الشبكة من خلية البداية وتوسّع حدودها حتى الهدف، فيضيء المسار على شكل S عبر الفتحتين، ويسيره الروبوت خليةً خلية، ثم تُصفّر الخريطة وتعيش الدورة من جديد إلى الأبد",
      "en": "A* floods the grid from the start cell and expands its frontier until the goal, the S path lights through the two gaps, the robot traces it cell by cell, then the grid resets and the cycle lives again"
    },
    "motionIdeas": [
      {
        "id": "astar-cycle",
        "ar": "الحدود الخضراء تغمر الشبكة من البداية والمفتوحة كهرمانية حتى تُغلق خلية الهدف، فيضيء مسار S بنفسجي ويسيره الروبوت خليةً خلية بينما يصطدم الخط الجشع بجدار B، ثم تُصفّر الشبكة وتعيش الدورة",
        "en": "the green frontier floods the grid from the start with amber open cells until the goal closes, the S path lights violet and the robot drives it cell by cell while the greedy line slams wall B, then the grid resets and the cycle lives again",
        "steps": []
      }
    ]
  };
