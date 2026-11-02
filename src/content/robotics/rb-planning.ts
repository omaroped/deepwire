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
          "narration": "الفكرة: المخطِّط يرى الأرضية كلها شبكة خلايا، كل خلية حرّة أو محجورة منذ البداية، فيبحث عن طريقه قبل أن تتحرك أي عجلة — وهذا عكس SLAM الذي يرسم الخريطة وهو يسير. الخط المتقطع بين A وB يبدو أقصر الطرق، وسنرى لماذا يخدعنا. على المسرح تظهر الشبكة كاملة من أول إطار: بادجة A للبداية أسفل اليسار وبادجة B للهدف أعلى اليمين، وجداران محجوران بينها، والخط المتقطع يوهم بالطريق المستقيم تحت سؤال لماذا لا نمشي مستقيمًا. مثال بالأرقام: 12 عمودًا × 8 صفوف = 96 خلية، كل خلية 0.5 م، فالغرفة 6 × 4 م؛ منها 10 خلايا محجورة في جدارين و86 حرّة، والبداية A أسفل اليسار والهدف B أعلى اليمين. خطأ شائع: ظنّ أن حجم الخلية تفصيل يمكن إهماله — خلية خشنة عرضها 1 م تخفي فتحات ضيقة يمر بها الروبوت، وخلية أدق تضاعف عدد الخلايا وزمن البحث، واختيار 0.5 متر هنا قرار هندسي موزون. خطأ شائع: ظنّ أن حجم الخلية تفصيل يمكن إهماله — خلية خشنة عرضها 1 م تخفي فتحات ضيقة يمر بها الروبوت، وخلية أدق تضاعف عدد الخلايا وزمن البحث، واختيار 0.5 متر هنا قرار هندسي موزون. في الواقع: خريطة التكلفة costmap في nav2 هي هذه الشبكة نفسها، تحمل كل خلية فيها تكلفة عبور لا مجرد حرّ أو محجور.",
          "duration": 14
        },
        {
          "id": "frontier",
          "title": "الحدود المفتوحة والمغلقة",
          "narration": "الفكرة: A* توسّع بحثها طبقةً بعد طبقة: الخلية المغلقة حُسم أمرها والمفتوحة هي حدود البحث، وفي كل مرة تُغلق المفتوحة ذات أصغر f حيث f = g + h، أي ما مشيناه g زائد تقدير ما بقي h. على المسرح الحدّ الأمامي يغمر الشبكة طبقةً بعد طبقة، والمقياس يعدّ أمامكم مغلقة ومفتوحة، وفوق الخلية المختارة تُقرأ قيمتا g وh. مثال بالأرقام: بعد خطوة واحدة من A تحمل الخلية g = 1 وh = 17 فf = 18، وخلية بعيدة عند g = 10 وh = 10 فf = 20؛ وفي نهاية العرض يعدّ المقياس 24 مغلقة و9 مفتوحة، وهي أول 24 إغلاقًا من 53 يحتاجها البحث كله. خطأ شائع: ظنّ أن A* تختار أكبر f — بل أصغرها دائمًا، وعند التعادل تختار الأصغر h أي الأقرب إلى الهدف. في الواقع: nav2 تقدّم Dijkstra وA* مخطِّطين عامّين، وDijkstra هي A* حين h = 0.",
          "duration": 14
        },
        {
          "id": "path",
          "title": "المسار يضيق بين الفتحتين",
          "narration": "الفكرة: حين تُغلق خلية الهدف نقرأ الطريق عكسيًّا من الهدف إلى البداية بمؤشرات «من أين جئت»، فيظهر المسار البنفسجي الذي يعبر الفتحتين الوحيدتين: فتحة أعلى الجدار الأول في العمود الرابع، ثم فتحة أسفل الجدار الثاني في العمود السابع. على المسرح المسار البنفسجي يضيء ملتويًا عبر الفتحتين الوحيدتين، وشريحتان تقارنان تكلفة المسار بالمستقيم الخيالي. مثال بالأرقام: تكلفة المسار 24 خطوة، بينما المستقيم الخيالي 11 + 7 = 18 خطوة؛ والفرق 6 خطوات = 3 م هو ثمن الجدارين. خطأ شائع: ظنّ أن الـ 18 خطوة ممكنة لو حاولنا أكثر — إنها حدّ أدنى نظري لا يُبلغ لأن الجدارين يعترضان، وأقل طريق ممكن 24. في الواقع: مصفوفة came_from في كل تنفيذ لـ A* تُقرأ من الهدف إلى البداية بالطريقة نفسها.",
          "duration": 14
        },
        {
          "id": "drive",
          "title": "الروبوت يسير الجواب",
          "narration": "الفكرة: المخطِّط أعطى الجواب والتنفيذ شيء آخر: الروبوت الصغير يسير فوق المسار المضاء خلية بعد خلية، والعدّاد يقيس ما قطعه بالأمتار. على المسرح الروبوت يجري على المسار المضاء خطوةً خطوة، وشريط الرحلة يرفع قيمة «مضى» بالأمتار حتى يستقر عند 12. مثال بالأرقام: 24 خطوة × 0.5 م = 12 م في النهاية، داخل غرفة طولها 6 م، أي ضعف طولها. خطأ شائع: ظنّ أن أقل عدد خطوات يعني أقل زمن أو طاقة دائمًا — هنا تتساوى الخلايا في 0.5 م فقط، أما في خريطة تكلفة حقيقية فخلية قرب الجدار قد تكون أغلى من خلية في الوسط. في الواقع: معمارية nav2 تفصل مخطِّطًا عامًّا يحسب المسار عن متحكم محلي ينفذه قطعة بعد قطعة.",
          "duration": 14
        },
        {
          "id": "greedy",
          "title": "الجشع يصطدم بالجدار",
          "narration": "الفكرة: الخط المستقيم الجشع يمشي نحو الهدف بلا نظرة حوله، فيصطدم بالجدار الأول ويفشل، بينما A* قرأت الفتحة قبل أن تعبر. على المسرح شريحا الحكم واضحان: «الجشع: فشل» عند الجدار، و«A*: 24 خطوة» عند الهدف. مثال بالأرقام: يمشي الجشع 4 خطوات من البداية ثم تصطدم الخامسة بخلية محجورة فلا يبلغ B أبدًا، وتبلغه A* في 24 خطوة. خطأ شائع: ظنّ أن الجشع «يخطط» أقصر طريق — هو لا يخطط، يتبع الخط ولا يرى إلا الهدف. في الواقع: مخطِّط nav2 العام يشغّل A* أو Dijkstra على costmap قبل أن تدور أي عجلة. سؤال سريع: لماذا فشل الخط المستقيم عند الخطوة الخامسة؟ أ) لأن h كانت خاطئة ب) لأنه لا ينظر إلا إلى الهدف فلا يرى الجدار ج) لأن الخريطة كانت خاطئة. الجواب: ب، فالجشع بلا ذاكرة للحدود، أما A* فتحمل f وتقرأ الفتحة قبل العبور.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "map",
          "title": "The floor becomes a grid",
          "narration": "The idea: the planner sees the whole floor as a grid of cells, each free or blocked from the start, so it searches for its route before any wheel turns — the opposite of SLAM, which draws the map while moving. The dashed line between A and B looks like the shortest route, and we will see why it deceives. On stage the grid is shown in full from the first frame: the A badge for start at the bottom-left, the B badge for goal at the top-right, two blocked walls between them, and the dashed line tempting the straight route. Worked example: 12 columns × 8 rows = 96 cells, each cell 0.5 m, so the room is 6 × 4 m; 10 cells are blocked in two walls and 86 are free, with the start A at the bottom-left and the goal B at the top-right. Common mistake: treating the cell size as a forgettable detail — a coarse 1 m cell hides narrow gaps the robot could pass through, while a finer cell multiplies the cell count and the search time; the 0.5 m choice here is a weighed engineering decision. In real life: the nav2 costmap is this same grid, and each cell carries a traversal cost, not just free or blocked.",
          "duration": 14
        },
        {
          "id": "frontier",
          "title": "Open and closed cells",
          "narration": "The idea: A* expands its search layer by layer: a closed cell is settled and an open cell is the search frontier, and each time it closes the open cell with the smallest f, where f = g + h, that is what we walked g plus an estimate of what is left h. On stage the frontier floods the grid layer by layer, the legend counts closed and open in front of you, and the selected cell reads out its g and h. Worked example: one step from A a cell carries g = 1 and h = 17 so f = 18, and a far cell at g = 10 and h = 10 has f = 20; at the end of the playback the legend counts 24 closed and 9 open, the first 24 closings of the 53 the whole search needs. Common mistake: thinking A* picks the largest f — it always picks the smallest, and on a tie the smaller h, the one nearer the goal. In real life: nav2 offers Dijkstra and A* as global planners, and Dijkstra is A* when h = 0.",
          "duration": 14
        },
        {
          "id": "path",
          "title": "The S path through both gaps",
          "narration": "The idea: when the goal cell closes we read the route backwards, from the goal to the start, along the «where did I come from» pointers, and the violet path appears crossing the only two gaps: the gap at the top of the first wall in the fourth column, then the gap at the bottom of the second wall in the seventh column. On stage the violet path lights bent through the only two gaps, with two chips comparing the path cost against the imaginary straight line. Worked example: the path costs 24 steps, while the imaginary straight line is 11 + 7 = 18 steps; the difference of 6 steps = 3 m is the price of the two walls. Common mistake: thinking the 18 steps are possible if we try harder — it is a theoretical minimum that cannot be reached because the walls block it, and the shortest possible route is 24. In real life: the came_from array in every A* implementation is read from the goal back to the start in the same way.",
          "duration": 14
        },
        {
          "id": "drive",
          "title": "The robot drives the answer",
          "narration": "The idea: the planner has given the answer and executing it is a separate job: the little robot drives along the lit path cell by cell, and the counter measures what it has covered in metres. On stage the robot drives the lit path one step at a time, and the trip strip raises the travelled metres until they settle at 12. Worked example: 24 steps × 0.5 m = 12 m at the end, inside a room 6 m long, that is twice its length. Common mistake: thinking the fewest steps always means the least time or energy — here the cells are equal at 0.5 m only; in a real costmap a cell beside a wall may cost more than one in the middle. In real life: the nav2 architecture separates a global planner that computes the route from a local controller that executes it piece by piece.",
          "duration": 14
        },
        {
          "id": "greedy",
          "title": "Greedy slams into the wall",
          "narration": "The idea: the greedy straight line walks toward the goal without a look around, so it slams into the first wall and fails, while A* read the gap before crossing. On stage the two verdict chips are clear: greedy: failed at the wall, and A*: 24 steps at the goal. Worked example: greedy walks 4 steps from the start and the fifth hits a blocked cell, so it never reaches B, while A* reaches it in 24 steps. Common mistake: thinking greedy plans the shortest route — it does not plan, it follows the line and sees only the goal. In real life: the nav2 global planner runs A* or Dijkstra over the costmap before any wheel turns. Quick check: why did the straight line fail at the fifth step? a) Because h was wrong. b) Because it looks only at the goal and never sees the wall. c) Because the map was wrong. Answer: b — greedy keeps no frontier memory, while A* carries f and reads the gap before crossing.",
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
