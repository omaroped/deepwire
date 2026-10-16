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
          "title": "خمس حالات على الخريطة",
          "narration": "أمامكم الخريطة: خامل، دورية، حاجز مرصود، تفادي، استئناف. الروبوت يشغل حالة واحدة فقط في كل لحظة — والبقية تنتظر أحداثها في صمت.",
          "duration": 10
        },
        {
          "id": "mission",
          "title": "بدء المهمة",
          "narration": "يصل الأمر فيحدث أول انتقال: من «خامل» إلى «دورية». الروبوت ينطلق في مساره الافتراضي وفحص الحساسات يعمل — هذه هي حالته الطبيعية أثناء العمل.",
          "duration": 10
        },
        {
          "id": "event",
          "title": "الحدث يقلب كل شيء",
          "narration": "ثم يقع الحدث: حساس المسافة يرى حاجزًا. الحالة تتبدل فورًا إلى «حاجز مرصود» — الروبوت لا يحزن على المسار الجميل الذي كان يمضيه؛ يستجيب لما الآن فقط.",
          "duration": 11
        },
        {
          "id": "react",
          "title": "التفادي ثم الاستئناف",
          "narration": "حالة «حاجز مرصود» تفتح مخرجًا واحدًا: أمر التفادي إلى حالة «تفادي»، حيث ينحرف الروبوت حتى يصفو الطريق، ثم حدث «الطريق صار حرًا» يحمله إلى «استئناف» يعود فيه بلطف إلى مساره.",
          "duration": 12
        },
        {
          "id": "loop",
          "title": "الخريطة تدور وتُغلق",
          "narration": "من «استئناف» يعود إلى «دورية»، ومن «دورية» يغلقه حدث «انتهاء المهمة» إلى «خامل». انظروا: لا سطر واحد يدير كل شيء — خريطة حالات صغيرة صريحة أسهل قراءةً وتصحيحًا من شرطية عملاقة.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "moods",
          "title": "Five states on the map",
          "narration": "Before you lies the map: idle, patrol, obstacle-detected, avoid, resume. The robot runs exactly one state at any instant — the rest wait silently for their events.",
          "duration": 10
        },
        {
          "id": "mission",
          "title": "Mission start",
          "narration": "A command arrives and the first transition fires: from «idle» to «patrol». The robot advances along its planned route with its sensors scanning — this is its normal working state.",
          "duration": 10
        },
        {
          "id": "event",
          "title": "An event flips everything",
          "narration": "Then the event lands: the distance sensor sees an obstacle. The state flips instantly to «obstacle-detected» — the robot does not mourn the fine path it was following; it responds to now, and only now.",
          "duration": 11
        },
        {
          "id": "react",
          "title": "Avoid, then resume",
          "narration": "«Obstacle-detected» has one exit: the avoid command into «avoid», where the robot swerves until the path clears; then the path-clear event carries it to «resume», easing back onto its route.",
          "duration": 12
        },
        {
          "id": "loop",
          "title": "The map turns and closes",
          "narration": "From «resume» back to «patrol», and from «patrol» the mission-complete event closes the day into «idle». Look: no single line runs everything — a small explicit state map is far easier to read and debug than a giant nested conditional.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "ضوء نشط يقفز بين الحالات الخمس: خامل فدورية فحاجز مرصود فتفادي فاستئناف، وأحداث مسمّاة تحمل القفزات على الأسهم حتى تُغلق الدورة",
      "en": "A glowing active state hops across the five states: idle, patrol, obstacle-detected, avoid, resume — with named events carrying the jumps along the arrows until the cycle closes"
    }
  };
