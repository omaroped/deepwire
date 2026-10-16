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
        "الروبوت الآن يعرف أين هو وأين يريد أن يذهب — لكن بينهما جدار ورفّ وصندوق. تخطيط المسار هو فن إيجاد الطريق: نحوّل الأرضية إلى شبكة خلايا، نعلّم الخلايا التي فيها معوّقات، ثم نبحث في الشبكة عن سلسلة خلايا توصل البداية إلى الهدف من دون أن تلمس خلية واحدة محرّمة.",
        "الطريقة الأشهر تبدأ بموجة: تنطلق موجة التكلفة من خلية البداية وتغمر الشبكة خلية خلية، فتقفز من كل خلية إلى جيرانها وتحمل معها عدّادًا: كم خطوة تحتاج كي تصل إلى هنا؟ الجدران لا توقف الموجة إلى الأبد بل تلتفّ حولها، ولما تبلغ الموجة الهدف نقرأ المسار عكس التيار ثم نصقله: بدل الخربشة المتعرجة بين مراكز الخلايا نرسم منحنى انسيابيًا يليق بروبوت له عجلات.",
        "لكن الشبكة ليست الحل الوحيد: في المساحات الفسيحة تنبت شجرة البحث العشوائية (RRT) فروعًا نحو نقاط عشوائية كاللبلاب حتى تلمس الهدف. ولكل فلسفة ذوقها: الموجة تجيب مؤكدًا عن سؤال «أيّها أقصر؟» لكنها تغمر كل شيء، والشجرة أسرع في الفضاء الواسع لكن طريقها متعرج يحتاج صقلًا. والقاعدة الذهبية التي تفتح عيونكم: أقصر طريق ليس دائمًا أفضل طريق — أحيانًا نريد الأقل دورانًا، أو الأبعد عن المعوّقات، أو الأسلم للأشخاص القريبين."
      ],
      "analogy": {
        "title": "متاهة تُملأ بالماء",
        "text": "تخيلوا أنكم تملؤون متاهة بالماء من فتحة البداية: الماء يتسلق كل ممر ويحيط بكل جدار، وأول قطرة تصل الهدف ترسم بأثرها أقصر سلك ممكن — يبقى فقط أن تصقلوها لتصير طريقًا يُمشى عليه"
      },
      "keyTerms": [
        {
          "term": "Grid",
          "ar": "الشبكة",
          "definition": "تقسيم الفضاء إلى خلايا صغيرة نعرف فيها السالك من المحجور"
        },
        {
          "term": "Wavefront",
          "ar": "موجة التكلفة",
          "definition": "انتشار تكلفة الوصول من خلية إلى جيرانها حتى يُغمر كل الطريق"
        },
        {
          "term": "Obstacle",
          "ar": "المعوّق",
          "definition": "خلية محرّمة توقف الموجة وتجبرها على الالتفاف حولها"
        },
        {
          "term": "Smoothing",
          "ar": "الصقل",
          "definition": "تحويل المسار المتعرج بين الخلايا إلى منحنى انسيابي قابل للسير"
        },
        {
          "term": "RRT",
          "ar": "شجرة البحث العشوائية",
          "definition": "فروع تنبت نحو نقاط عشوائية في الفضاء الواسع حتى تلمس الهدف"
        }
      ],
      "realWorld": [
        "مكنسة الروبوت تخطط جولتها على شبكة الغرفة وتلتف حول الكراسي والطاولات — الخريطة التي رسمتها تتحول إلى موجة بحث",
        "روبوتات المستودعات تعيد حساب طريقها بين الرفوف كلما تغيّر مكان صندوق — بلا شبكة بحث تبقى في مكانها",
        "الألعاب الإلكترونية تستخدم البحث عن المسار نفسه كي تسير شخصياتها حول الجدران — الموجة والشجرة تعملان خلف الشاشة"
      ]
    },
    "en": {
      "title": "Path Planning",
      "tagline": "From here to there without hitting anything",
      "overview": [
        "The robot now knows where it is and where it wants to go — but between the two stand a wall, a shelf and a box. Path planning is the craft of finding the way: turn the floor into a grid of cells, mark the cells that hold obstacles, then search the grid for a chain of cells that carries the start to the goal without touching a single forbidden one.",
        "The most famous method begins with a wave: a cost wavefront bursts out of the start cell and floods the grid cell by cell, hopping to each cell's neighbors while carrying a counter — how many steps does it take to reach here? Walls never stop the wave for good, they only bend it around; and when the wave reaches the goal we read the path against the current and then smooth it: instead of the jagged scribble between cell centers we draw a flowing curve worthy of a wheeled robot.",
        "But the grid is not the only answer: in wide-open spaces a randomly-exploring random tree (RRT) sprouts branches toward random samples like ivy until one touches the goal. Each philosophy has its taste: the wave answers \"which is shortest?\" with certainty but floods everything, while the tree is fast in large spaces but its path is crooked and needs smoothing. And the golden rule that opens your eyes: the shortest path is not always the best path — sometimes you want the fewest turns, the most clearance from obstacles, or the safest for the people nearby."
      ],
      "analogy": {
        "title": "A maze filled with water",
        "text": "Imagine filling a maze with water from the start opening: the water climbs every corridor and wraps around every wall, and the first drop to reach the goal traces the shortest wire possible — you only need to smooth it into a walkable path"
      },
      "keyTerms": [
        {
          "term": "Grid",
          "ar": "الشبكة",
          "definition": "Splitting space into small cells so we know walkable from forbidden"
        },
        {
          "term": "Wavefront",
          "ar": "موجة التكلفة",
          "definition": "The reach-cost spreading from cell to neighbors until the whole route is covered"
        },
        {
          "term": "Obstacle",
          "ar": "المعوّق",
          "definition": "A forbidden cell that stops the wave and forces it to bend around"
        },
        {
          "term": "Smoothing",
          "ar": "الصقل",
          "definition": "Turning the zigzag between cells into a flowing, drivable curve"
        },
        {
          "term": "RRT",
          "ar": "شجرة البحث العشوائية",
          "definition": "Branches sprouting toward random samples in wide space until one touches the goal"
        }
      ],
      "realWorld": [
        "Your robot vacuum plans its tour on a grid of the room and curls around chairs and tables — the map it drew becomes a search wave",
        "Warehouse robots recompute their route between shelves whenever a box moves — without the search grid they would stand still",
        "Video games use the very same path search to walk their characters around walls — the wave and the tree work behind the screen"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "setup",
          "title": "الشبكة والهدف",
          "narration": "نحوّل الأرضية إلى خلايا: بيضاء سالكة وسوداء معوّقات — والسؤال: كيف نعبر من البداية إلى الهدف؟",
          "duration": 10
        },
        {
          "id": "wave",
          "title": "الموجة تغمر",
          "narration": "من خلية البداية تقفز التكلفة إلى الجيران وتغمر الشبكة، والجدران تحرفها ولا توقفها إلى الأبد.",
          "duration": 12
        },
        {
          "id": "trace",
          "title": "قراءة المسار",
          "narration": "لما تبلغ الموجة الهدف نقرأ الطريق عكس التيار: سلسلة خلايا من هنا إلى هناك.",
          "duration": 10
        },
        {
          "id": "smooth",
          "title": "الصقل",
          "narration": "المتعرج يصير منحنى انسيابيًا يليق بعجلات، لا بخطوات متقطعة من مركز خلية إلى مركز خلية.",
          "duration": 10
        },
        {
          "id": "alternatives",
          "title": "متى الشجرة؟",
          "narration": "في الفضاءات الواسعة تنبت RRT أسرع من غمر الشبكة كلها — لكن فرعيها المتعرج يحتاج صقلًا أيضًا.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "setup",
          "title": "The grid and the goal",
          "narration": "We turn the floor into cells: white walkable, black blocked — and the question: how do we cross from start to goal?",
          "duration": 10
        },
        {
          "id": "wave",
          "title": "The wave floods",
          "narration": "From the start cell the cost hops to neighbors and floods the grid; walls deflect it but never stop it for good.",
          "duration": 12
        },
        {
          "id": "trace",
          "title": "Reading the path",
          "narration": "When the wave touches the goal we read the route against the current: a chain of cells from here to there.",
          "duration": 10
        },
        {
          "id": "smooth",
          "title": "The smoothing",
          "narration": "The zigzag becomes a flowing curve that suits wheels — not choppy hops from cell center to cell center.",
          "duration": 10
        },
        {
          "id": "alternatives",
          "title": "When the tree?",
          "narration": "In wide spaces RRT sprouts faster than flooding the whole grid — but its crooked branches need smoothing too.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "موجة التكلفة تغمر الشبكة من البداية حول المعوّقات حتى الهدف، ثم يُقرأ المسار عكس التيار ويُصقل منحنى انسيابيًا يسير عليه الروبوت",
      "en": "A cost wave floods the grid from the start, bending around obstacles until the goal, then the path is read against the current and smoothed into the flowing curve the robot drives on"
    }
  };
