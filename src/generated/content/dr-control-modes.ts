/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-control-modes — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drControlModes: BilingualConcept = {
  "meta": {
    "id": "dr-control-modes",
    "module": "drones",
    "phase": 5,
    "order": 3,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "يدوي، ذاتي، مبرمج",
    "tagline": "ثلاث طرق لقيادة الطائرة نفسها",
    "overview": [
      "الطائرة المسيرة نفسها يمكن قيادتها بثلاث طرق مختلفة دون أن نبدل هيكلها ولا محركاتها. النمط الأول هو التحكم اليدوي manual: عصا الريموت في يد الطيار، وكل حركة تجيبها الطائرة فورًا بمهارة فورية. والنمط الثاني هو التحكم الذاتي autonomous: تديره محطة التحكم الأرضية عبر رابط التليترية، فتُرسل الخطة وتعود البيانات من بعيد. والنمط الثالث هو التحكم المبرمج programmed: أكواد مكتوبة مسبقًا محملة على كرت مدمج مع كرت الطيران تنفذ الأوامر تلقائيًا.",
      "لكل نمط موقعه الصحيح. اليدوي هو مدرسة الطيار ومهارته الفورية، وأساس التعلم قبل أي أتمتة. والذاتي هو أداة المهمات البعيدة التي تتجاوز مدى الريموت: مهمات تصل إلى نحو مئة كيلومتر تعتمد على أجهزة تليترية يبلغ مدى أجهزتها التجارية للهواة نحو أربعين كيلومترًا. والمبرمج هو ذروة الاستقلالية: الطائرة تنفذ منطقها المحمل سلفًا حتى لو انقطع كل اتصال بالخارج.",
      "تلتقي الأنماط الثلاثة عند حقيقة واحدة: هي مصادر للأوامر وليست طائرات مختلفة، وFC في الحالات كلها هو من يترجم الأمر إلى حركة. والذكاء الاصطناعي ليس نمطًا رابعًا منفصلًا بل امتداد طبيعي للنمط المبرمج: كود يتخذ قرارات أذكى في اللحظة نفسها. لذلك تتدرج الرحلة المهنية من اليدوي إلى الذاتي ثم المبرمج. ومن يتقن الثلاثة يقود الطائرة نفسها بثلاثة عقول مختلفة."
    ],
    "analogy": {
      "title": "ابنكم والمدرسة والوصية",
      "text": "توجيه ابنكم يشبه الأنماط الثلاثة: أن تمسكوا يده وتقودوه خطوة خطوة هو التحكم اليدوي، وأن تتابعوه من بعيد بالهاتف وتصححوا مساره هو الذاتي عبر التليترية، وأن تكتبوا له وصية مدروسة ينفذها حين تغيب أنتم والهاتف معًا هو المبرمج. والوصية الأذكى التي تتصرف بحسب الموقف هي امتداد الذكاء الاصطناعي للنمط الثالث. والفرق ليس في الابن أبدًا — بل في مصدر التوجيه."
    },
    "keyTerms": [
      {
        "term": "Manual",
        "ar": "التحكم اليدوي",
        "definition": "قيادة الطائرة بعصا الريموت باستجابة فورية تعتمد على مهارة الطيار."
      },
      {
        "term": "Autonomous",
        "ar": "التحكم الذاتي",
        "definition": "إدارة الطائرة من محطة التحكم الأرضية عبر رابط التليترية في المهمات البعيدة."
      },
      {
        "term": "Programmed",
        "ar": "التحكم المبرمج",
        "definition": "أكواد مسبقة على كرت مدمج مع كرت الطيران تنفذ الأوامر تلقائيًا دون تدخل لحظي."
      },
      {
        "term": "Telemetry",
        "ar": "التليترية",
        "definition": "الرابط الذي يعيد بيانات الطائرة إلى الأرض ويصعد بالأوامر والخطط إليها."
      },
      {
        "term": "GCS",
        "ar": "محطة التحكم الأرضية",
        "definition": "برنامج وحاسوب يخططان المهمة ويوجّهان الطائرة في النمط الذاتي."
      },
      {
        "term": "Companion Computer",
        "ar": "الكرت المدمج",
        "definition": "لوحة إضافية تُحمل عليها الأكواد المسبقة وتوجه كرت الطيران بأوامر جاهزة."
      }
    ],
    "realWorld": [
      "المهمات البعيدة في الدورة تصل إلى نحو 100 كم، وهي تتجاوز مدى الريموت فتعتمد التليترية ومحطة التحكم الأرضية.",
      "أجهزة التليترية التجارية الموجهة للهواة تُباع بمدى يصل إلى 40 كم، وفعليًا يهبط إلى نحو 10 كم في المناطق المقيدة.",
      "مسيرات المهام الحديثة تجمع الأنماط الثلاثة في رحلة واحدة: إقلاع يدوي بيد الطيار، ومهمة ذاتية عبر المحطة، وRTL مبرمج يعيد الطائرة إلى نقطة الإقلاع."
    ]
  },
  "en": {
    "title": "Manual, Autonomous, Programmed",
    "tagline": "Three ways to fly the same aircraft",
    "overview": [
      "The very same drone can be flown three different ways without changing its frame or its motors. The first mode is manual control: the remote's sticks in the pilot's hands, and every motion answered by the aircraft instantly with immediate skill. The second is autonomous control: driven by the ground control station over the telemetry link, sending the plan while data returns from afar. The third is programmed control: code written in advance and loaded onto a companion board beside the flight board, executing commands automatically.",
      "Each mode has its proper place. Manual is the pilot's school and immediate skill, the foundation of learning before any automation. Autonomous is the tool of far missions beyond the remote's reach: missions of up to about a hundred kilometers relying on telemetry devices whose commercial hobbyist range reaches about forty kilometers. Programmed is the summit of independence: the aircraft executes its preloaded logic even if every outside link goes silent.",
      "The three modes meet at one truth: they are sources of commands, not different aircraft, and FC in every case is what translates the command into motion. Artificial intelligence is not a separate fourth mode but a natural extension of the programmed one: code that makes smarter decisions in the same instant. So the professional journey climbs from manual to autonomous to programmed. Whoever masters all three flies the same aircraft with three different minds."
    ],
    "analogy": {
      "title": "Your son, the school run, and the letter",
      "text": "Guiding your son mirrors the three modes: holding his hand and steering him step by step is manual control; watching him from afar by phone and correcting his course is autonomous over telemetry; writing him a well-studied letter he follows when you and the phone are both gone is programmed control. The smarter letter that adapts to the situation is artificial intelligence extending the third mode. The difference is never in the son — it is in the source of guidance."
    },
    "keyTerms": [
      {
        "term": "Manual",
        "ar": "Manual",
        "definition": "Flying the aircraft with the remote's sticks through immediate response built on pilot skill."
      },
      {
        "term": "Autonomous",
        "ar": "Autonomous",
        "definition": "Managing the aircraft from the ground control station over the telemetry link on far missions."
      },
      {
        "term": "Programmed",
        "ar": "Programmed",
        "definition": "Pre-written code on a companion board beside the flight board, executing commands without moment-to-moment input."
      },
      {
        "term": "Telemetry",
        "ar": "Telemetry",
        "definition": "The link returning the aircraft's data to the ground while commands and plans climb up."
      },
      {
        "term": "GCS",
        "ar": "Ground control station",
        "definition": "The software and computer that plan the mission and steer the aircraft in autonomous mode."
      },
      {
        "term": "Companion Computer",
        "ar": "Companion board",
        "definition": "The add-on board carrying the pre-written code and steering the flight board with ready commands."
      }
    ],
    "realWorld": [
      "The course's far missions reach about 100 km, beyond the remote's reach, relying on telemetry and the ground control station.",
      "Commercial telemetry devices aimed at hobbyists sell with a range up to 40 km, effectively dropping to about 10 km in restricted regions.",
      "Modern mission drones combine all three modes in one flight: manual takeoff by the pilot's hand, an autonomous mission via the station, and a programmed RTL returning the aircraft to its launch point."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "sources",
        "title": "ثلاثة مصادر للأوامر",
        "narration": "الطائرة نفسها تظهر في وسط الشاشة، وحولها ثلاثة أسهم تدخل إليها من جهات مختلفة: ريموت في اليد، ومحطة أرضية، وكرت أكواد مدمج. الوجهة واحدة — والمصادر ثلاثة.",
        "duration": 10
      },
      {
        "id": "manual",
        "title": "اليدوي: العصي والاستجابة الفورية",
        "narration": "يد الطيار تحرك العصوين، ويظهر الأمر يصعد فورًا إلى الطائرة فتميل في اللحظة نفسها. لا خطة ولا انتظار: المهارة الفورية هي كل شيء في النمط اليدوي.",
        "duration": 10
      },
      {
        "id": "autonomous",
        "title": "الذاتي: خطة من المحطة والتليترية",
        "narration": "الحاسوب الأرضي يرسم مسارًا على الخريطة، ويصعد المسار عبر التليترية إلى الطائرة، بينما تنزل القراءات في الاتجاه المعاكس. النمط الذاتي يليق بالمهمات البعيدة التي يبلغ مداها عشرات الكيلومترات.",
        "duration": 12
      },
      {
        "id": "programmed",
        "title": "المبرمج: كود مسبق على كرت مدمج",
        "narration": "يتصل الكود بالكرت المدمج بجانب كرت الطيران، ثم تنفذ الطائرة الأوامر خطوة خطوة بلا أي اتصال خارجي. لاحظوا خط الاتصال يختفي والطائرة تكمل الرحلة — هذا هو الاستقلال الكامل.",
        "duration": 12
      },
      {
        "id": "compare",
        "title": "مقارنة الأنماط على الطائرة نفسها",
        "narration": "المشهد يجمع الأنماط الثلاثة على طائرة واحدة: اليدوي يضيء عند الطوارئ، والذاتي عند المهمات البعيدة، والمبرمج عند الرحلات المستقلة، وفرع الذكاء الاصطناعي يتفرع من سهم المبرمج. والمترجم في الحالات كلها واحد: FC.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "sources",
        "title": "Three sources of commands",
        "narration": "The same aircraft sits at the screen's center with three arrows entering from different directions: a remote in the hand, a ground station, and an onboard code board. One destination — three sources.",
        "duration": 10
      },
      {
        "id": "manual",
        "title": "Manual: sticks and instant response",
        "narration": "The pilot's hands move both sticks and the command climbs to the aircraft instantly, tilting it in the same moment. No plan and no waiting: immediate skill is everything in manual mode.",
        "duration": 10
      },
      {
        "id": "autonomous",
        "title": "Autonomous: a plan from station and telemetry",
        "narration": "The ground computer draws a route on the map, and the route climbs over telemetry to the aircraft while readings descend the opposite way. Autonomous mode suits far missions reaching tens of kilometers.",
        "duration": 12
      },
      {
        "id": "programmed",
        "title": "Programmed: pre-written code on a companion board",
        "narration": "The code attaches to the companion board beside the flight board, then the aircraft executes the commands step by step with no outside link. Watch the communication line vanish while the aircraft completes the route — total independence.",
        "duration": 12
      },
      {
        "id": "compare",
        "title": "Comparing modes on the same aircraft",
        "narration": "The scene gathers all three modes on one aircraft: manual glowing at emergencies, autonomous at far missions, programmed at independent routes, and the artificial-intelligence branch splitting from the programmed arrow. The translator in every case is one: FC.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "ثلاثة أسهم أوامر من الريموت والمحطة والكرت المدمج تلتقي في متحكم الطيران بينما تدور الطائرة بين الأنماط",
    "en": "Three command arrows from remote, station and companion board converge on the flight controller as the aircraft cycles between modes"
  }
};
