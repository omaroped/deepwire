/* ============================================================
   rb-fsm — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbFsm: BilingualConcept = {
    "meta": {
      "id": "rb-fsm",
      "module": "robotics",
      "phase": 1,
      "order": 5,
      "minutes": 6,
      "difficulty": 2
    },
    "ar": {
      "title": "آلات الحالة والسلوك",
      "tagline": "عقل بسيط يقرر ماذا يفعل الآن",
      "overview": [
        "إلى الآن رأيتم أعضاء الروبوت: مشغّلات تحرّكه وحساسات تحسّه. لكن متى يتفادى ومتى يمضي؟ السلوك كله يمكن كتابته كآلة حالات: قائمة أوضاع مسمّاة — حالات — يعيش الروبوت واحدة منها فقط في كل لحظة، وأحداث تنقله بينها. المزاج حالة، والانتقال حدث: قراءة حساس، أو مؤقّت انتهى، أو أمر يصلكم. لا سكربت خطي يُقرأ من أول سطر إلى آخره، بل خريطة يقفز فيها الروبوت من جزيرة إلى جزيرة.",
        "خذوا روبوت دورية صغيرًا: يبدأ «خاملًا» ينتظر أمرًا، فحدث «بدء المهمة» ينقله إلى «دورية» يمضي في مساره ويفحص حساساته. إذا رصد حساس المسافة حاجزًا انتقل إلى «حاجز مرصود»، فقرار التفادي يحمله إلى «تفادي» ينحرف حتى يصفو الطريق، ثم إلى «استئناف» يلتقط مساره، فإلى «دورية» من جديد — وحين تكتمل المهمة يعود إلى «خامل». لاحظوا أن الروبوت لا يندم على الماضي ولا يتوقع المستقبل؛ يجيب دائمًا عن سؤال واحد: ماذا أفعل الآن؟",
        "لماذا نحب هذه الخريطة؟ لأنها صريحة ومنضبطة: كل حالة تعرف خروجها المسموح، ومن الحالة نفسها والحدث نفسه ينتج الانتقال نفسه دائمًا — سلوك حتمي يسهل قراءته وتصحيحه، بعكس شرطية عملاقة تختنق في أعشاشها. ولهذا بُنيت أول معمارية سلوك حقيقية — معمارية بروكس المتطفلة — من شبكات آلات حالة صغيرة. والصناعة الحديثة تتجه إلى أشجار السلوك لأنها أكثر تفاعلية ونمطية، لكن آلة الحالات تظل أول وأصدق إجابة عن سؤال «ماذا يفعل الآن؟»."
      ],
      "analogy": {
        "title": "أنتم آلة حالة أيضًا",
        "text": "أنتم الآن في حالة «تتعلّمون»؛ يرنّ جرس الباب فيحدث انتقال إلى حالة «تستقبلون ضيفًا»؛ ينصرف الضيف فتعودون إلى حالتكم الأولى. حالة واحدة في كل لحظة، وأحداث هي التي تقلبها — ولم يكن في عقولكم أي شرطية عملاقة"
      },
      "keyTerms": [
        {
          "term": "State",
          "ar": "الحالة",
          "definition": "وضع واحد مسمّى يعيشه الروبوت الآن، وله سلوكه الخاص وخروجه المسموح"
        },
        {
          "term": "Event",
          "ar": "الحدث",
          "definition": "ما يقلب الحالة: قراءة حساس، أو مؤقّت انتهى، أو أمر خارجي"
        },
        {
          "term": "Transition",
          "ar": "الانتقال",
          "definition": "القفزة من حالة إلى أخرى عند وقوع حدث — السهم المسموح على الخريطة"
        },
        {
          "term": "FSM",
          "ar": "آلة الحالات النهائية",
          "definition": "الخريطة الكاملة: حالات محدودة وانتقالات معروفة بينها، وواحدة نشطة في كل لحظة"
        },
        {
          "term": "Determinism",
          "ar": "الحتمية",
          "definition": "من الحالة نفسها والحدث نفسه ينتج الانتقال نفسه دائمًا — لذا السلوك قابل للتنبؤ والتصحيح"
        }
      ],
      "realWorld": [
        "المنظّف الروبوتي في بيتكم آلة حالة صريحة: ينظّف، فإذا نفد الشحن حدث انتقال إلى «العودة إلى القاعدة» ثم «الشحن» ثم استئناف",
        "أول معمارية سلوك حقيقية للروبوتات — معمارية بروكس المتطفلة — بُنيت من شبكات آلات حالة صغيرة يطفو بعضها على بعض",
        "الصناعة الحديثة تتجه إلى أشجار السلوك لأنها أكثر تفاعلية ونمطية — ومع ذلك تظل آلة الحالات حجر الأساس الذي تُشرح به السلوكيات"
      ]
    },
    "en": {
      "title": "State Machines & Behavior",
      "tagline": "A simple mind deciding what to do now",
      "overview": [
        "So far you have seen the robot's organs: actuators that move it and sensors that feel for it. But when does it dodge and when does it push on? All of behavior can be written as a state machine: a list of named modes — states — of which the robot occupies exactly one at any instant, and events that carry it between them. A mood is a state, a transition is an event: a sensor reading, an expired timer, or a command reaching you. Not a linear script read from first line to last, but a map the robot leaps across from island to island.",
        "Take a small patrol robot: it starts «idle», waiting for a command, and the mission-start event moves it to «patrol», advancing along its route while checking its sensors. When the distance sensor spots an obstacle it moves to «obstacle-detected»; the avoid decision carries it to «avoid», swerving until the path clears; then to «resume», picking its route back up; then to «patrol» again — and when the mission completes it returns to «idle». Notice the robot neither mourns the past nor predicts the future; it always answers one question: what do I do now?",
        "Why do we love this map? Because it is explicit and disciplined: every state knows its permitted exit, and from the same state with the same event the same transition always follows — deterministic behavior that is easy to read and debug, unlike a giant if/else nest that chokes on itself. That is why the first real behavior architecture — Brooks' subsumption architecture — was built from networks of small state machines. Modern industry is moving to behavior trees for their reactivity and modularity, yet the state machine remains the first and most honest answer to «what does it do now?»."
      ],
      "analogy": {
        "title": "You are a state machine too",
        "text": "You are right now in the «studying» state; the doorbell rings and a transition moves you to «greeting a guest»; the guest leaves and you return to your first state. Exactly one state at any moment, and events are what flip them — no giant if/else nested in your head"
      },
      "keyTerms": [
        {
          "term": "State",
          "ar": "الحالة",
          "definition": "One named mode the robot occupies now, with its own behavior and its permitted exits"
        },
        {
          "term": "Event",
          "ar": "الحدث",
          "definition": "What flips the state: a sensor reading, an expired timer, or an external command"
        },
        {
          "term": "Transition",
          "ar": "الانتقال",
          "definition": "The jump from one state to another when an event fires — the permitted arrow on the map"
        },
        {
          "term": "FSM",
          "ar": "آلة الحالات النهائية",
          "definition": "The complete map: finitely many states with known transitions, exactly one active at any moment"
        },
        {
          "term": "Determinism",
          "ar": "الحتمية",
          "definition": "The same state plus the same event always yields the same transition — hence predictable, debuggable behavior"
        }
      ],
      "realWorld": [
        "The robot vacuum in your home is an explicit state machine: cleaning, then when the battery runs low a transition to «return to dock», then «charging», then resume",
        "The first real robot behavior architecture — Brooks' subsumption architecture — was built from networks of small state machines layered over one another",
        "Modern industry is moving to behavior trees for their reactivity and modularity — yet the state machine remains the bedrock way behaviors are explained"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "moods",
          "title": "خمس حالات صريحة على الخريطة",
          "narration": "الفكرة: تمثل آلة الحالات (FSM) نموذجًا سلوكيًا حتميًا يشغل فيه الروبوت وضعًا واحدًا مسمّى فقط في أي لحظة، وتنقله الأحداث الخارجية بينها بوضوح.\n\nعلى المسرح خمس حالات على الخريطة والروبوت يشغل واحدة فقط في كل لحظة. مثال بالأرقام: تضم الخريطة 5 حالات منضبطة (خامل، دورية، حاجز مرصود، تفادي، استئناف) و6 انتقالات مسموحة تمتد على مسار دورية بطول 8.0 م وبارتفاع أمان 0.60 م.\n\nخطأ شائع: ظنّ أن آلة الحالات تعقيد يُستغنى عنه بسلسلة if — كل شرط جديد يضاعف التقاطعات، بينما الخريطة تجعل كل وضع مسارًا معلومًا لا يُنسى. في الواقع: تستخدم برمجيات الأنظمة المدمجة مثل FreeRTOS ومكتبات Boost.MSM آلات الحالات لضمان استجابة النظام دون غموض أو استهلاك معالج عشوائي.",
          "duration": 10
        },
        {
          "id": "mission",
          "title": "انتقال بدء المهمة وانطلاق الدورية",
          "narration": "الفكرة: ينقل حدث «بدء المهمة» الروبوت من وضع السكون إلى حالة الدورية النشطة ليبدأ قطع مساره المحدد وفحص حساساته بانتظام.\n\nعلى المسرح يصل الأمر فيحدث أول انتقال: من «خامل» إلى «دورية» على المسار. مثال بالأرقام: يتحرك الروبوت بأبعاد هيكل 0.40 × 0.30 م على طول ممر الدورية من الإحداثي x = 0.30 م إلى 6.50 م، مع تموّج تعليق طفيف بارتفاع 0.05 م (5 سم).\n\nخطأ شائع: الاعتماد على دوال تأخير زمنية جامدة (delay) داخل حالة العمل، مما يعطل استجابة الروبوت للأحداث الطارئة وقراءات الحساسات اللحظية.\n\nفي الواقع: تُنَفَّذ حالة الدورية في روبوتات المستودعات الذكية (AMR) كعقدة ROS 2 تنشر أوامر السرعة عبر /cmd_vel وتراقب إحداثيات الموضع /odom.",
          "duration": 10
        },
        {
          "id": "event",
          "title": "الحدث الحساس يوقف الحركة فجأة",
          "narration": "الفكرة: عندما ترصد الحساسات جسمًا يعترض الطريق، يطلق شرط الحراسة (Guard) حدثًا لحظيًا يقلب الحالة فورًا من «دورية» إلى «حاجز مرصود».\n\nعلى المسرح الحساس يرى حاجزًا فتنقلب الحالة فورًا إلى «حاجز مرصود». مثال بالأرقام: يرصد الحساس عائقًا مستطيلًا بطول 0.50 م (بين x = 4.0 م و4.5 م) وارتفاع 0.30 م، فيتجمد الروبوت عند x = 3.70 م تاركًا مسافة أمان أمامية قدرها 0.10 م بالضبط.\n\nخطأ شائع: الاعتقاد بأن الروبوت يحتاج لتذكر تاريخ مساره السابق؛ فآلة الحالات النقية تتخذ قرارها الحالي بناءً على الحالة النشطة والمدخل اللحظي فقط.\n\nفي الواقع: ترسل حساسات الأمان مثل SICK Safety Laser Scanners إشارة انقطاع فورية (Interrupt) عبر حوافل CAN-bus لتبديل حالة التحكم خلال أقل من 10 مللي ثانية.",
          "duration": 11
        },
        {
          "id": "react",
          "title": "مناورة التفادي ثم استئناف المسار",
          "narration": "الفكرة: تفتح حالة الخطر مخرجًا مدروسًا بنقل الروبوت إلى «تفادي» لتجاوز العائق، ثم إلى «استئناف» فور خلو المسار ليعود إلى خط سيره الأصلي.\n\nعلى المسرح أمر التفادي ثم «الطريق صار حرًا» فيلتقط مساره من جديد. مثال بالأرقام: ينعطف الروبوت عبر 4 نقاط مسار ليرتفع إلى y = 0.60 م مجتازًا العائق ذا الارتفاع 0.30 م بهامش خلوص رأسي 0.15 م خلال 3.2 ثانية، قبل العودة إلى خط y = 0.\n\nخطأ شائع: نسيان إضافة حالة وسيطة للاستئناف والعودة للمسار، مما يدفع الروبوت للدوران الدائري أو تجاوز الهدف النهائي بعد تفادي العقبة.\n\nفي الواقع: تستخدم مكتبات السلوك المتقدمة مثل BehaviorTree.CPP أو SMACH في ROS 2 آلات حالات هرمية (HFSM) للتعافي والتفادي التلقائي في البيئات الديناميكية.",
          "duration": 12
        },
        {
          "id": "loop",
          "title": "إغلاق دورة الحالات وانتهاء المهمة",
          "narration": "الفكرة: تتكامل خريطة الحالات في حلقة مغلقة دائمة؛ فعند وصول الروبوت لنهاية المسار، ينقله حدث «انتهاء المهمة» بسلاسة من «دورية» إلى «خامل».\n\nعلى المسرح الخريطة تدور وحدها: حالة فحدث فحالة — حتى تُغلق المهمة. مثال بالأرقام: تنفذ الآلة تسلسلًا حلقيًا كاملًا من 6 انتقالات تغطي الحالات الخمس بلا أي نهاية ميتة (Deadlock)، مع عودة كاملة إلى الإحداثي المرجعي بعد إتمام 8.0 م.\n\nخطأ شائع: ظنّ أن الحلقة تُغلق نفسها تلقائيًا — كل عودة إلى «خامل» انتقال مكتوب بالاسم على الخريطة؛ ما لا يُكتب لا يحدث. في الواقع: تعتمد مكانس iRobot Roomba الذكية وروبوتات التنظيف الصناعية حلقة FSM الدائرية للعودة إلى قاعدة الشحن والخمول فور تفريغ الحاوية أو اكتمال المهمة.\n\nسؤال سريع: لماذا توقفت العربة عند x = 3.70 م أمام العائق الذي يبدأ عند x = 4.0 م؟\nأ) لأن طول نصف الهيكل 0.20 م يترك مسافة أمان للمصد الأمامي قدرها 0.10 م\nب) لأن الحساس عاجز عن قياس المسافات الأقصر من متر واحد\nج) لأن محرك الروبوت انطفأ بسبب نفاد طاقة البطارية\nالجواب: أ.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "moods",
          "title": "Five explicit states on map",
          "narration": "The idea: A finite state machine (FSM) is a deterministic behavioral model where the robot occupies exactly one named state at any moment, with external events driving clear transitions between them.\n\nOn stage five states sit on the map and the robot runs exactly one at any instant. Worked example: The map defines 5 disciplined states (idle, patrol, obstacle, avoid, resume) and 6 permitted transitions across an 8.0 m patrol corridor with a 0.60 m safety clearance height.\n\nCommon mistake: calling the state machine overhead you can replace with a chain of ifs — every new condition multiplies the crossings, while the map makes each situation a known, un-forgettable path. In real life: Embedded systems software like FreeRTOS and Boost.MSM use state machines to guarantee unambiguous responsiveness without unbounded processor looping.",
          "duration": 10
        },
        {
          "id": "mission",
          "title": "Mission start and patrol rollout",
          "narration": "The idea: The «mission start» event transitions the robot from resting idle into active patrol, where it advances along its planned route while continuously sampling sensors.\n\nOn stage the command arrives and the first transition fires: from idle to patrol, onto the route. Worked example: The robot, sized at 0.40 × 0.30 m chassis dimensions, traverses the patrol corridor from x = 0.30 m to 6.50 m with a gentle 0.05 m (5 cm) suspension bob.\n\nCommon mistake: Using blocking delay functions inside the execution state, which blinds the robot to incoming emergency events and instantaneous sensor updates.\n\nIn real life: Autonomous mobile robots (AMRs) in smart warehouses execute patrol as a ROS 2 node publishing velocity commands over /cmd_vel while tracking /odom coordinates.",
          "duration": 10
        },
        {
          "id": "event",
          "title": "Sensor event stops motion instantly",
          "narration": "The idea: When sensors detect an obstruction, a guard condition fires an immediate event, flipping the active state from «patrol» to «obstacle detected» without hesitation.\n\nOn stage the sensor sees an obstacle and the state flips instantly to obstacle-detected. Worked example: The distance sensor spots a 0.50 m wide obstacle (spanning x = 4.0 m to 4.5 m) with height 0.30 m, freezing the robot at x = 3.70 m with an exact 0.10 m front bumper margin.\n\nCommon mistake: Assuming the robot needs to remember past path history; a pure state machine decides current action based solely on the active state and immediate input.\n\nIn real life: Safety sensors like SICK Safety Laser Scanners fire immediate hardware interrupts over CAN-bus to transition controller states in under 10 milliseconds.",
          "duration": 11
        },
        {
          "id": "react",
          "title": "Avoidance detour then route resumption",
          "narration": "The idea: Obstacle detection opens a dedicated exit to «avoid» for circumventing the blockage, transitioning to «resume» once clear to rejoin the nominal path.\n\nOn stage the avoid command, then path-clear — and it picks its route back up. Worked example: The robot maneuvers through 4 detour waypoints rising to y = 0.60 m, clearing the 0.30 m obstacle by a 0.15 m top margin over 3.2 seconds before returning to y = 0.\n\nCommon mistake: Omitting a dedicated resumption state after obstacle avoidance, causing the robot to orbit aimlessly or overshoot the goal when attempting to rejoin the path.\n\nIn real life: Advanced robotics frameworks like BehaviorTree.CPP or ROS 2 SMACH use hierarchical state machines (HFSM) for structured recovery and obstacle circumvention.",
          "duration": 12
        },
        {
          "id": "loop",
          "title": "Closing the loop upon completion",
          "narration": "The idea: The state map forms a continuous closed cycle; upon reaching the goal, a «mission complete» event smoothly transitions the robot from «patrol» back to «idle».\n\nOn stage the map turns by itself: state, event, state — until the mission closes. Worked example: The machine executes a complete 6-transition cycle across all 5 states with zero terminal deadlocks, returning to base coordinates after covering the full 8.0 m route.\n\nCommon mistake: expecting the cycle to close itself — every return to idle is a transition written by name on the map; what is not written never happens. In real life: Smart vacuums like iRobot Roomba rely on closed-cycle FSM loops to navigate back to charging docks and enter idle sleep once cleaning runs finish.\n\nQuick check: Why does the rover freeze at x = 3.70 m before the obstacle starting at x = 4.0 m?\na) Because the 0.20 m half-length leaves an exact 0.10 m front bumper clearance margin\nb) Because the range sensor cannot detect objects closer than one full metre\nc) Because the drive motors shut down due to complete battery exhaustion\nAnswer: a.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "ضوء نشط يقفز بين الحالات الخمس: خامل فدورية فحاجز مرصود فتفادي فاستئناف، وأحداث مسمّاة تحمل القفزات على الأسهم حتى تُغلق الدورة",
      "en": "A glowing active state hops across the five states: idle, patrol, obstacle-detected, avoid, resume — with named events carrying the jumps along the arrows until the cycle closes"
    }
  };
