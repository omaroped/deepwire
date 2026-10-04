/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-build-to-fly — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drBuildToFly: BilingualConcept = {
  "meta": {
    "id": "dr-build-to-fly",
    "module": "drones",
    "phase": 6,
    "order": 3,
    "minutes": 10,
    "difficulty": 3
  },
  "ar": {
    "title": "من الهيكل إلى الإقلاع",
    "tagline": "طرق التصنيع والمعمارية الكاملة",
    "overview": [
      "قبل أن تطير الطائرة يجب أن تُبنى، ولجناح ثابت صغير أو متوسط ثلاث طرق تصنيع مشهورة. الطريقة الأولى الطباعة ثلاثية الأبعاد، وموادها الأساسية ABS وPLA وأشهرها للطائرات LW-PLA الخفيف، وأفضل ما فيها سهولة التنفيذ وقلة الحاجة إلى مختصين. والطريقة الثانية الفلين بالمكائن الحرارية أو الليزر، وهو خفيف وقوي نسبيًا ويتحمل حمولة. والطريقة الثالثة الخشب مع فايبر جلاس وسيخان كربون وطلاء، وهي الأقوى على الإطلاق وتصلح حتى لمحركات الوقود.",
      "وليس شرطًا أن نصمم من الصفر: مكتبة GrabCAD المتخصصة تضم نحو أربعة عشر مليون تصميم جاهز بينها آلاف تصاميم الطائرات المسيرة. من داخلها تختارون هيكلًا مدروسًا ثم تطبعونه أو تنفذونه بحسب طريقته الموصوفة. ومع الهيكل تُركَّب بقية الأنظمة التي عرفناها في الدورة واحدًا واحدًا: منظومة الدفع والطاقة والتحكم والاتصالات. هذه هي المعمارية الكاملة التي نراها أخيرًا سلكًا ولاسلكيًا.",
      "في المخطط النهائي نرى البطارية تغذي لوح PDB الذي يوزع الطاقة على وحدات ESC فتدير المحركات. ويمر خط البطارية عبر PM إلى متحكم الطيران FC، ويستقبل FC أوامره من المستقبِل RC اللاسلكي المتقارن مع المرسال في يد الطيار. أما التليترية الجوية فتتحدث لاسلكيًا مع التليترية الأرضية المتصلة بالحاسوب، وكاميرا FPV تبث فيديوها إلى مستقبِل أرضي خاص بها. حين تتصل هذه الأسلاك والموجات جميعًا، يحين زمن أول إقلاع."
    ],
    "analogy": {
      "title": "بناء البيت وافتتاحه",
      "text": "الطائرة تُبنى كما يُبنى البيت: هيكل يحتاج مادة مناسبة وميزانية مدروسة، وكهرباء توزَّع من العداد على كل الغرف، وهاتف يصل أهل البيت بالخارج، ثم يوم الافتتاح حين تكتمل الأسلاك والأبواب. الطباعة والفلين والخشب هي مواد البناء، والبطارية وPDB وPM هي الكهرباء، والمرسال والتليترية هما الهاتف، والإقلاع هو الافتتاح. ومن يتقن كل ورشة من ورش البيت يقف يوم الافتتاح واثقًا."
    },
    "keyTerms": [
      {
        "term": "LW-PLA",
        "ar": "بلاستيك الطباعة الخفيف",
        "definition": "أشهر مواد الطباعة ثلاثية الأبعاد لهياكل الطائرات: خفيف الوزن وسهل التنفيذ."
      },
      {
        "term": "ABS",
        "ar": "مادة طباعة متينة",
        "definition": "مادة طباعة بأنواع متعددة تُستخدم مع PLA في هياكل الجناح الثابت."
      },
      {
        "term": "GrabCAD",
        "ar": "مكتبة التصاميم",
        "definition": "موقع يضم نحو 14 مليون تصميم هندسي جاهز بينها آلاف تصاميم المسيرات."
      },
      {
        "term": "Fiberglass",
        "ar": "الفايبر جلاس",
        "definition": "طبقة ليفية تُكسى بها هياكل الخشب فتمنحها قوة عالية جدًا مع الطلاء."
      },
      {
        "term": "Carbon Rod",
        "ar": "سيخ الكربون",
        "definition": "قضيب كربوني يربط الخشبات بعضها ببعض في الجناح فيمنحه صلابة شديدة."
      },
      {
        "term": "FPV Camera",
        "ar": "كاميرا المنظور الأول",
        "definition": "كاميرا على الطائرة تبث الفيديو مباشرة إلى مستقبِل أرضي على رابط مستقل."
      }
    ],
    "realWorld": [
      "مكتبة GrabCAD تضم نحو 14 مليون تصميم هندسي جاهز، وفيها آلاف تصاميم الطائرات المسيرة بين مجاني ومشروط.",
      "LW-PLA هو أشهر خيارات الطباعة ثلاثية الأبعاد لهياكل الجناح الثابت بفضل خفته وسهولة تنفيذه.",
      "هياكل الخشب وفايبر جلاس وسيخان الكربون هي الأقوى على الإطلاق، وتتحمل حتى محركات الوقود."
    ]
  },
  "en": {
    "title": "From Frame to First Flight",
    "tagline": "Build methods and the full architecture",
    "overview": [
      "Before an aircraft flies it must be built, and for a small or medium fixed-wing there are three famous construction methods. The first is 3D printing, whose core materials are ABS and PLA with LW-PLA the most popular for aircraft — and its best feature is ease of execution with little need for specialists. The second is foam cut by hot-wire or laser machines: light, relatively strong, and tolerant of payload. The third is wood with fiberglass and carbon rods and coating — the strongest of all, fit even for fuel engines.",
      "And we need not design from scratch: the specialized GrabCAD library holds about fourteen million ready designs, among them thousands of drone designs. From inside it you pick a studied airframe, then print it or build it according to its described method. Onto the frame mount the remaining systems we met one by one in this course: propulsion, power, control and communications. This is the full architecture we finally see as wires and waves together.",
      "In the final diagram we watch the battery feed the PDB board, which distributes power to the ESC units that drive the motors. The battery line also passes through the PM to the flight controller FC, and FC receives its commands from the RC receiver wirelessly paired with the transmitter in the pilot's hand. The airborne telemetry talks wirelessly to the ground telemetry connected to the computer, while an FPV camera streams video to its own ground receiver. When all these wires and waves connect, the moment of first takeoff arrives."
    ],
    "analogy": {
      "title": "Building the house, then opening it",
      "text": "An aircraft is built the way a house is: a frame needing the right material and a studied budget, electricity distributed from the meter to every room, a phone linking the household to the outside world, and finally opening day when the wiring and the doors are complete. Printing, foam and wood are the building materials; the battery, PDB and PM are the electricity; the transmitter and telemetry are the phone; takeoff is the opening. Whoever masters every workshop of the house stands confident on opening day."
    },
    "keyTerms": [
      {
        "term": "LW-PLA",
        "ar": "Lightweight PLA",
        "definition": "The most famous 3D-printing material for aircraft frames: light and easy to work with."
      },
      {
        "term": "ABS",
        "ar": "ABS",
        "definition": "A printing material in many grades, used alongside PLA for fixed-wing frames."
      },
      {
        "term": "GrabCAD",
        "ar": "Design library",
        "definition": "A site holding about 14 million ready engineering designs, thousands of them drones."
      },
      {
        "term": "Fiberglass",
        "ar": "Fiberglass",
        "definition": "A fibrous layer sheathing wooden frames to grant them very high strength with coating."
      },
      {
        "term": "Carbon Rod",
        "ar": "Carbon rod",
        "definition": "A carbon spar tying the wooden ribs together in the wing, granting it great stiffness."
      },
      {
        "term": "FPV Camera",
        "ar": "FPV camera",
        "definition": "A camera on the aircraft streaming video straight to a ground receiver on its own link."
      }
    ],
    "realWorld": [
      "The GrabCAD library holds about 14 million ready engineering designs, among them thousands of drone designs.",
      "LW-PLA is the most popular 3D-printing choice for fixed-wing frames thanks to its lightness and easy execution.",
      "Wood, fiberglass and carbon-rod frames are the strongest of all, tolerating even fuel engines."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "printing",
        "title": "الطباعة ثلاثية الأبعاد وموادها",
        "narration": "رأس الطابعة يتحرك أمامنا شريطًا شريطًا ويبني الجناح طبقة فوق طبقة. على الرف تظهر ثلاث علب مواد: ABS وPLA وفي المقدمة LW-PLA الخفيف. أفضل ما في هذه الطريقة: سهولة التنفيذ بلا فريق كبير.",
        "duration": 12
      },
      {
        "id": "foam-wood",
        "title": "الفلين والخشب فايبر جلاس",
        "narration": "جانبًا، المكينة الحرارية تقطع الفلين بدقة متناهية فتخرج أضلاع جناح خفيفة تتحمل حمولة. ثم نرى الهيكل الخشبي: خشبات خفيفة تربطها سيخان كربون، وتُكسى بالفايبر جلاس والطلاء — أقوى التركيبات جميعًا وتليق بمحركات الوقود.",
        "duration": 13
      },
      {
        "id": "library",
        "title": "مكتبة التصاميم",
        "narration": "شاشة الحاسوب تفتح GrabCAD: عداد المكتبة يعرض نحو 14 مليون تصميم، وبحث واحد عن UAV يخرج صفوف طائرات جاهزة. نختار هيكلًا واحدًا فتظهر رسوماته وأبعاده — نقطة انطلاق بلا تصميم من الصفر.",
        "duration": 12
      },
      {
        "id": "architecture",
        "title": "المعمارية الكاملة سلكًا ولاسلكيًا",
        "narration": "المخطط الكامل يتراكب أمامنا: البطارية إلى PDB فإلى وحدات ESC الأربع فالمحركات، وخط البطارية يمر عبر PM إلى FC، والمستقبِل يستقبل من المرسال، والتليترية الجوية تحدّث الأرضية المتصلة بالحاسوب، وكاميرا FPV تبث إلى مستقبِلها. كل سلك وكل موجة في مكانه.",
        "duration": 14
      },
      {
        "id": "takeoff",
        "title": "لحظة الإقلاع",
        "narration": "تدور المحركات فتشتغل الأنظمة معًا: العصي في يد الطيار، والخطة على شاشة المحطة، والبيانات تتنزل، والفيديو يبث. ترفع الطائرة نفسها عن الأرض — لحظة يجتمع فيها كل ما بنيناه سلكًا ولاسلكيًا.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "printing",
        "title": "3D printing and its materials",
        "narration": "The printer's head sweeps back and forth before us, building the wing layer over layer. On the shelf three material boxes appear: ABS and PLA, with lightweight LW-PLA up front. The method's best feature: easy execution without a large team.",
        "duration": 12
      },
      {
        "id": "foam-wood",
        "title": "Foam, and wood with fiberglass",
        "narration": "To the side, the hot-wire machine cuts foam with extreme precision, producing light wing ribs that tolerate payload. Then we see the wooden frame: light ribs tied by carbon rods and sheathed in fiberglass with coating — the strongest build of all, fit for fuel engines.",
        "duration": 13
      },
      {
        "id": "library",
        "title": "The design library",
        "narration": "The computer screen opens GrabCAD: the library's counter shows about 14 million designs, and a single UAV search returns rows of ready aircraft. We pick one frame and its drawings and dimensions appear — a starting point with no design from scratch.",
        "duration": 12
      },
      {
        "id": "architecture",
        "title": "The full architecture, wired and wireless",
        "narration": "The complete diagram stacks before us: battery to PDB to the four ESC units to the motors, the battery line passing through PM to FC, the receiver listening to the transmitter, the airborne telemetry talking to the ground unit wired to the computer, and the FPV camera streaming to its receiver. Every wire and every wave in its place.",
        "duration": 14
      },
      {
        "id": "takeoff",
        "title": "The takeoff moment",
        "narration": "The motors spin and every system runs together: sticks in the pilot's hands, the plan on the station's screen, data descending, video streaming. The aircraft lifts itself off the ground — the moment everything we built, wired and wireless, comes together.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "المعمارية الكاملة تنبض: خط الطاقة يتدفق من البطارية إلى المحركات وموجات المرسال والتليترية وFPV تتقاطع فوقه",
    "en": "The full architecture pulses as the power line flows from battery to motors and transmitter, telemetry and FPV waves cross above it"
  }
};
