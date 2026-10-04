/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-types — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drTypes: BilingualConcept = {
  "meta": {
    "id": "dr-types",
    "module": "drones",
    "phase": 1,
    "order": 2,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "عائلات الطائرات المسيرة",
    "tagline": "متعددة المراوح، جناح ثابت، وإقلاع عمودي",
    "overview": [
      "الطائرة المسيرة طائرة لا طيّار على متنها: تُدار عن بُعد من محطة أرضية أو تطير ذاتيًا وفق خطة مبرمجة. ما إن نتفق على هذا التعريف حتى يفتح السؤال الباب الأهم: أي شكل نختار لجسدها؟ الإجابة تنتظم في ثلاث عائلات كبيرة، ولكل عائلة فلسفتها في الإقلاع والطيران والهبوط. اختيار العائلة ليس مسألة ذوق بل نتيجة حساب دقيق للمهمة: أين تقلع، وكم تحمل، وكم تبقى في الجو.",
      "العائلة الأولى متعددة المراوح (Multirotor): أربع أو ست أو ثماني محركات ترافقها مراوح، ترفع الطائرة من مكانها رفعًا عموديًا وتثبتها في الهواء تحويمًا دقيقًا فوق نقطة واحدة. هذه العائلة بطل المناورة والمهام القريبة، لكنها تدفع ثمن مرونتها من طاقتها: مراوحها تعمل بلا توقف لتبقى في الجو. أما الجناح الثابت (Fixed-Wing) فيقلع بحركة أمامية — من مضمار أو بذراع قذف — لأن الرفع فيه لا يأتي من المراوح بل من الجناح نفسه، وهذا هو سرّ زمن طيرانه الأطول بكثير.",
      "العائلة الثالثة أذكى من الاثنتين: الإقلاع والهبوط العمودي (VTOL) يبدأ رحلته عموديًا مثل متعددة المراوح، ثم يمدّ جناحيه وينتقل إلى الطيران الأمامي فيجمع بين ميزة الإقلاع من مكان ضيق وميزة المدى الطويل. بهذه العائلات الثلاث تغطي الاستخدامات كل المجالات: التصوير الجوي وتغطية المناسبات، وتوصيل الطرود والأدوية، ورشّ المزارع، ومسح الأراضي ومراقبتها. كل مهمة من هذه المهام تقودكم مباشرة إلى عائلتها المناسبة."
    ],
    "analogy": {
      "title": "إسطبْل الجدّ",
      "text": "كان لجدّكم في القرية إسطبْل من ثلاث: حمار صغير رشيق يصعد الأزقة الضيقة ويقف أمام أي باب تريدونه — هذا متعدد المراوح، يقلع من مكانه وينتظر فوق نقطة واحدة. وفرس عربي أصيل يعدو على المضمار عدوًا ثابتًا سريعًا يقطع المسافات البعيدة، لكنه لا ينطلق من وقوفه دون مضمار — هذا الجناح الثابت، رفعه من جناحه فيزداد مداه. وبينهما بغل جمع قوة الفرس وصبر الحمار — هذا VTOL: يقلع من مكانه الضيق ثم يطير طيران الأمام بعيدًا. من يفهم إسطبْل جده يعرف أي دابة يستدعي لأي مهمة."
    },
    "keyTerms": [
      {
        "term": "UAV",
        "ar": "الطائرة المسيرة",
        "definition": "الطائرة التي لا طيّار على متنها وتُدار عن بُعد أو تطير ذاتيًا وفق خطة مبرمجة."
      },
      {
        "term": "Multirotor",
        "ar": "متعدد المراوح",
        "definition": "عائلة بأربع أو ست أو ثماني مراوح تقلع عموديًا وتحلّق بدقة فوق نقطة واحدة."
      },
      {
        "term": "Fixed-Wing",
        "ar": "الجناح الثابت",
        "definition": "عائلة يأتي رفعها من الجناح نفسه فتطير أزمنةً أطول بكثير من متعدد المراوح."
      },
      {
        "term": "VTOL",
        "ar": "الإقلاع العمودي",
        "definition": "عائلة هجينة تقلع وتهبط عموديًا ثم تتحول إلى الطيران الأمامي بجناح ثابت."
      },
      {
        "term": "Hover",
        "ar": "التحويم",
        "definition": "ثبات الطائرة فوق نقطة واحدة في الهواء، وهو تخصّص متعدد المراوح الأول."
      },
      {
        "term": "Payload",
        "ar": "الحمولة",
        "definition": "كل ما تحمله الطائرة فوق وزنها الأساسي من كاميرا أو أدوية أو طرود أو مواد رشّ."
      }
    ],
    "realWorld": [
      "طائرات مسيرة من نوع الجناح الثابت ببطاريات Tattu بسعة 22000mAh وست خلايا تبقى في الجو ساعات طويلة متواصلة — الجناح يمنح زمن طيران ممتدًا.",
      "الطائرة الأمريكية MQ-9 Reaper من عائلة الجناح الثابت وذيلها على شكل V، وهي من أشهر الطائرات المسيرة في العالم وأفضلها بحسب المدرّب.",
      "موقع GrabCAD يستضيف مكتبة تضم نحو 14 مليون تصميم هندسي، ومنها آلاف تصاميم الطائرات المسيرة الجاهزة للاطلاع والاستفادة."
    ]
  },
  "en": {
    "title": "Drone Families",
    "tagline": "Multirotor, fixed-wing, and VTOL",
    "overview": [
      "A drone is an aircraft with no pilot on board: it is flown remotely from a ground station or autonomously along a programmed plan. Once that definition settles, the bigger question opens: which airframe do we choose? The answers fall into three great families, each with its own philosophy of taking off, flying and landing. Choosing the family is not a matter of taste but the outcome of a careful mission calculation: where it takes off, how much it carries, and how long it stays aloft.",
      "The first family is the multirotor: four, six or eight motors with propellers lift the aircraft straight up from its spot and hold it in precise hover over a single point. This family is the champion of agility and close-range missions, but it pays for its flexibility in energy: its props work nonstop just to stay in the air. The fixed-wing, by contrast, needs forward motion to take off — from a runway or a launch arm — because its lift comes not from propellers but from the wing itself, and that is the secret of its far longer flight times.",
      "The third family is the cleverest of the three: VTOL begins its flight vertically like a multirotor, then spreads its wings and transitions to forward flight, combining takeoff from a tight spot with long range. With these three families the uses cover every field: aerial photography and event coverage, parcel and medicine delivery, crop spraying, and land survey and monitoring. Each of those missions leads you directly to its proper family."
    ],
    "analogy": {
      "title": "Grandfather's stable",
      "text": "Your grandfather in the village kept a stable of three: a nimble little donkey that climbed the narrow alleys and stood at whichever door you wanted — the multirotor, lifting off from its spot and waiting over one point. And a purebred Arabian horse that galloped a steady fast gallop over long distances yet could not launch from a standstill without a track — the fixed-wing, its lift from its wings stretching its range. Between them a mule that combined the horse's strength with the donkey's patience — the VTOL: rising from a tight spot, then flying far like a forward flyer. Whoever understands his grandfather's stable knows which animal to call for which errand."
    },
    "keyTerms": [
      {
        "term": "UAV",
        "ar": "UAV",
        "definition": "An aircraft with no pilot aboard, flown remotely or autonomously along a programmed plan."
      },
      {
        "term": "Multirotor",
        "ar": "Multirotor",
        "definition": "The family with four, six or eight props that takes off vertically and hovers precisely over one point."
      },
      {
        "term": "Fixed-Wing",
        "ar": "Fixed-wing",
        "definition": "The family whose lift comes from the wing itself, granting far longer flight times than multirotors."
      },
      {
        "term": "VTOL",
        "ar": "VTOL",
        "definition": "The hybrid family that takes off and lands vertically, then transitions into fixed-wing forward flight."
      },
      {
        "term": "Hover",
        "ar": "Hover",
        "definition": "Holding the aircraft steady over a single point in the air — the multirotor's core specialty."
      },
      {
        "term": "Payload",
        "ar": "Payload",
        "definition": "Everything the aircraft carries beyond its own base weight: camera, medicine, parcels or spray."
      }
    ],
    "realWorld": [
      "Fixed-wing drones running Tattu batteries of 22000mAh across six cells stay airborne for many continuous hours — a wing grants extended flight time.",
      "The American MQ-9 Reaper belongs to the fixed-wing family with a V-shaped tail, and it ranks among the world's most famous drones — the best, in the instructor's judgment.",
      "GrabCAD hosts a library of roughly 14 million engineering designs, among them thousands of ready drone designs to study and reuse."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "definition",
        "title": "ما الطائرة المسيرة",
        "narration": "على الشاشة الآن طائرة تقف على المدرج وطيّار يجلس على الأرض بعيدًا عنها: التحكم يصل إليها عبر موجات الراديو لا عبر قمرة قيادة. هذه هي الطائرة المسيرة — طائرة بلا طيّار على متنها، تُدار عن بُعد أو تطير ذاتيًا.",
        "duration": 11
      },
      {
        "id": "multirotor",
        "title": "متعدد المراوح",
        "narration": "الطائرة الأولى أمامنا الآن ترتفع من مكانها عموديًا وتثبت فوق النقطة الحمراء: أربعة ثم ستة ثم ثمانية محركات نرى عددها يتبدل بينما يبقى القانون واحدًا. لاحظوا التحويم الدقيق — هذه علامة عائلة متعدد المراوح.",
        "duration": 12
      },
      {
        "id": "fixed-wing",
        "title": "الجناح الثابت",
        "narration": "الآن أمامنا طائرة جناح ثابت تنطلق من مضمار أمامي، وخطوط الهواء تمرّ فوق جناحها فتولّد الرفع من الشكل نفسه. لاحظوا عدّاد زمن الطيران أمامكم وهو يطول بوضوح: الجناح يرفع دون عمل مراوح مستمر.",
        "duration": 12
      },
      {
        "id": "vtol",
        "title": "الإقلاع العمودي VTOL",
        "narration": "الطائرة الثالثة تقلع عموديًا من مكان ضيق ثم تميل وتنتقل إلى الطيران الأمامي بجناح ممدود: المرحلتان تتعاقبان أمام أعينكم في مشهد واحد. هذه هي عائلة VTOL — تجمع ميزة الإقلاع الضيق ومدى الجناح الطويل.",
        "duration": 12
      },
      {
        "id": "uses",
        "title": "لكل مهمة عائلتها",
        "narration": "الشاشة تعرض الآن شبكة الاستخدامات: كاميرا تصوير تحوم فوق مناسبة، وطرد دواء يُسلَّم في قرية، ومزرعة تُرشّ صفًا صفًا، وأرض تُمسح وتُراقَب بالخريطة. لاحظوا كيف يختار كل استخدامٍ عائلته بلا تردد.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "definition",
        "title": "What a drone is",
        "narration": "On screen an aircraft stands on the runway while a pilot sits on the ground far away: control reaches it over radio waves, not through a cockpit. This is the drone — an aircraft with no pilot aboard, flown remotely or autonomously.",
        "duration": 11
      },
      {
        "id": "multirotor",
        "title": "The multirotor",
        "narration": "The first aircraft now rises straight up from its spot and holds above the red point: four, then six, then eight motors — the count changes while the law stays one. Notice the precise hover — the signature of the multirotor family.",
        "duration": 12
      },
      {
        "id": "fixed-wing",
        "title": "The fixed-wing",
        "narration": "Now a fixed-wing aircraft launches from a forward runway, and streamlines of air pass over its wing, generating lift from shape alone. Watch the flight-time counter stretch visibly: the wing lifts without continuous prop work.",
        "duration": 12
      },
      {
        "id": "vtol",
        "title": "VTOL",
        "narration": "The third aircraft lifts off vertically from a tight spot, then tilts and transitions into forward flight on spread wings: the two phases trade places before your eyes in a single shot. This is the VTOL family — tight-spot takeoff plus long wing range.",
        "duration": 12
      },
      {
        "id": "uses",
        "title": "A family for every mission",
        "narration": "The screen now shows the use grid: a camera hovering over an event, a medicine parcel delivered to a village, a farm sprayed row by row, land surveyed and monitored on a map. Notice how each use picks its family without hesitation.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "ثلاث طائرات تجاور بعضها: مراوح متعددة تحوّم فوق نقطة، وجناح ثابت يعبر الأفق، وVTOL ينتقل بين الحالتين",
    "en": "Three aircraft side by side: multirotors hovering over a point, a fixed-wing crossing the horizon, and a VTOL transitioning between both"
  }
};
