/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-gcs — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drGcs: BilingualConcept = {
  "meta": {
    "id": "dr-gcs",
    "module": "drones",
    "phase": 6,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "محطة التحكم الأرضية",
    "tagline": "خريطة ومسار ومكتب تلمترية",
    "overview": [
      "محطة التحكم الأرضية GCS هي غرفة قيادة الطائرة المسيرة وقد ضُغطت في حاسوب واحد. تتكون من ثلاثة عناصر: برنامج يعرض كل شيء، وتليترية أرضية تتصل بالتليترية الجوية على متن الطائرة، وحاسوب أو تابلت يجلس بينهما. عبر هذه المنظومة تنزل بيانات الطائرة إلى الشاشة وتصعد الأوامر والخطط إليها، فيصبح التحكم من حاسوب بدل ريموت اليد. هكذا تُدار المهمات البعيدة من مكتبكم مباشرة.",
      "واجهة البرنامج لوحة قيادة حقيقية. تعرض أمامكم زاوية الميلان pitch وroll، وسرعة الأرض ground speed، والسرعة العمودية vertical speed، ومستوى البطارية، وكلها فوق خريطة حقيقية لمسرح المهمة. وعلى الخريطة نفسها يجري تخطيط المسار path planning: نقاط مسار ترسمونها واحدة واحدة، ومناطق ممنوعة تتجنبها الطائرة، وأمر RTL يعيدها إلى نقطة الإقلاع. والأجمل أن المسار قابل للتعديل أثناء الرحلة نفسها إن تغير الرأي أو الظرف.",
      "أما البرمجيات نفسها فمفتوحة المصدر بدرجة كبيرة، وأشهرها ثلاثة: Mission Planner التابع لعائلة ArduPilot، وQGroundControl التابع لعائلة PX4، وBetaFlight ولكل منها واجهتها ومزاياها. توصَل التليترية الأرضية بالحاسوب عبر USB، وقبل أول طيران يتعرّف البرنامج على المحركات والحساسات وكل شيء في الطائرة. ثم تبقى قاعدة ذهبية: لا غنى عن الريموت اليدوي، فهو صمام الأمان في الحالات الطارئة. الطيران الآلي قوة، واليد اليقظة ضمانته."
    ],
    "analogy": {
      "title": "غرفة عمليات الحج",
      "text": "في غرف عمليات الحج يجلس المشرفون أمام شاشة كبيرة تعرض المواقع والحشود والمسارات، فيعدلون الخطة ويوجهون الفرق دون أن يغادروا مقاعدهم. محطة التحكم الأرضية هي غرفة العمليات هذه مصغرة لطائرة واحدة: خريطة حية، وقراءات تتحدث كل لحظة، وقدرة على تعديل المسار بضغطة واحدة. والمشرف الماهر لا يلغي الهواتف المباشرة أبدًا — والطيار الماهر لا يفارق ريموته."
    },
    "keyTerms": [
      {
        "term": "GCS",
        "ar": "محطة التحكم الأرضية",
        "definition": "برنامج وتليترية أرضية وحاسوب تدير الطائرة من الأرض بدل ريموت اليد."
      },
      {
        "term": "Path Planning",
        "ar": "تخطيط المسار",
        "definition": "رسم نقاط مسار الرحلة ومناطق المنع على الخريطة قبل المهمة وأثناءها."
      },
      {
        "term": "RTL",
        "ar": "العودة إلى المنزل",
        "definition": "أمر يعيد الطائرة تلقائيًا إلى نقطة إقلاعها عند طلبه أو عند الطوارئ."
      },
      {
        "term": "Mission Planner",
        "ar": "برنامج التخطيط",
        "definition": "برنامج محطة التحكم التابع لعائلة ArduPilot، الأشهر في تخطيط المهمات."
      },
      {
        "term": "QGroundControl",
        "ar": "واجهة التحكم",
        "definition": "برنامج مفتوح المصدر تابع لعائلة PX4، من أرقى واجهات التحكم الأرضية."
      },
      {
        "term": "BetaFlight",
        "ar": "برنامج الضبط",
        "definition": "البرنامج الشهير الثالث مفتوح المصدر، يقترن بضبط المحركات ومراقبة الأداء اللحظي."
      }
    ],
    "realWorld": [
      "Mission Planner تابع لمنظومة ArduPilot وQGroundControl تابع لمنظومة PX4، وكلاهما مع BetaFlight مفتوح المصدر ومجاني التنزيل.",
      "واجهة GCS تعرض زاوية الميلان pitch وroll وسرعة الأرض والسرعة العمودية ومستوى البطارية فوق خريطة حقيقية تتحدث لحظيًا.",
      "يبدأ التوصيل بمنفذ USB بين الحاسوب والتليترية الأرضية، ثم يتعرّف البرنامج على المحركات والحساسات كافة قبل أول طيران."
    ]
  },
  "en": {
    "title": "The Ground Control Station",
    "tagline": "A map, a plan and a telemetry desk",
    "overview": [
      "The ground control station GCS is a drone's command room compressed into a single computer. It has three elements: software that displays everything, a ground telemetry unit talking to the airborne telemetry aboard the aircraft, and a computer or tablet sitting between them. Through this system the aircraft's data descends to the screen while commands and plans climb up, turning control from a hand remote into a computer. This is how far missions are run straight from your desk.",
      "The software's interface is a true cockpit panel. It shows you the tilt angles pitch and roll, the ground speed, the vertical speed, and the battery level — all laid over a real map of the mission's theater. On that same map runs path planning: waypoints you draw one by one, no-fly areas the aircraft avoids, and an RTL command bringing it back to the launch point. Best of all, the route can be edited mid-flight whenever the plan or the circumstances change.",
      "The software itself is largely open source, and three names lead it: Mission Planner of the ArduPilot family, QGroundControl of the PX4 family, and BetaFlight — each with its own interface and strengths. The ground telemetry unit connects to the computer over USB, and before the first flight the software recognizes the motors, the sensors, everything aboard. Then one golden rule stays: the manual remote is indispensable, the safety valve in emergencies. Autonomous flight is the power; the watchful hand is its guarantee."
    ],
    "analogy": {
      "title": "The Hajj operations room",
      "text": "In the Hajj operations rooms supervisors sit before a giant screen showing positions, crowds and routes, adjusting the plan and directing teams without ever leaving their seats. The ground control station is that operations room miniaturized for one aircraft: a live map, readings refreshing every moment, and the power to reroute with a single click. And the skilled supervisor never cancels the direct phone lines — just as the skilled pilot never parts with the remote."
    },
    "keyTerms": [
      {
        "term": "GCS",
        "ar": "Ground control station",
        "definition": "Software, ground telemetry and a computer managing the aircraft from the ground instead of a hand remote."
      },
      {
        "term": "Path Planning",
        "ar": "Path planning",
        "definition": "Drawing the mission's waypoints and no-go areas on the map before and during the task."
      },
      {
        "term": "RTL",
        "ar": "Return to launch",
        "definition": "The command returning the aircraft automatically to its launch point on request or in emergencies."
      },
      {
        "term": "Mission Planner",
        "ar": "Planning software",
        "definition": "The ground-station program of the ArduPilot family, the most famous for mission planning."
      },
      {
        "term": "QGroundControl",
        "ar": "Control interface",
        "definition": "The open-source program of the PX4 family, among the finest ground-control interfaces."
      },
      {
        "term": "BetaFlight",
        "ar": "Tuning software",
        "definition": "The famous third open-source program, tied to motor tuning and live performance monitoring."
      }
    ],
    "realWorld": [
      "Mission Planner belongs to the ArduPilot ecosystem and QGroundControl to the PX4 ecosystem — both, along with BetaFlight, are open source and free to download.",
      "The GCS interface shows pitch and roll tilt, ground speed, vertical speed and battery level over a real map updating in real time.",
      "The hookup begins with a USB port between the computer and the ground telemetry, then the software recognizes every motor and sensor before the first flight."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "components",
        "title": "مكونات المحطة",
        "narration": "على المنضدة تتجمع ثلاث قطع أمامكم: حاسوب يحمل البرنامج، وتليترية أرضية موصولة بمنفذ USB، وعلى الطرف المقابل من الشاشة تظهر التليترية الجوية داخل الطائرة. ثلاث قطع تصنع غرفة قيادة كاملة.",
        "duration": 11
      },
      {
        "id": "readings",
        "title": "قراءات الواجهة",
        "narration": "أرقام الواجهة تحدث الآن: زاوية الميلان pitch وroll تميل مع صورة الطائرة، وسرعة الأرض ground speed والسرعة العمودية vertical speed تتغيران رقمًا رقمًا، وشريط البطارية يهبط ببطء، والخريطة الحقيقية تجري تحت رمز الطائرة.",
        "duration": 13
      },
      {
        "id": "planning",
        "title": "تخطيط المسار على الخريطة",
        "narration": "على الخريطة نضيف نقاط المسار نقطة نقطة فتتصل خطًا واحدًا، ثم نرسم حول منطقة حساسة دائرة حمراء ممنوعة. أثناء تقدم الرحلة نسحب إحدى النقاط فتتغير الخطة في الحال، وزر RTL يرسم خط عودة مستقيمًا إلى نقطة الإقلاع.",
        "duration": 13
      },
      {
        "id": "software",
        "title": "البرمجيات مفتوحة المصدر",
        "narration": "ثلاث شارات تظهر فوق الحاسوب: Mission Planner من عائلة ArduPilot، وQGroundControl من عائلة PX4، وBetaFlight — وكلها تحمل ختم مفتوح المصدر. حريتكم فيها واسعة: تنزيل وتعديل بل وبناء منتجات فوقها.",
        "duration": 12
      },
      {
        "id": "manual",
        "title": "اليدوي صمام الأمان",
        "narration": "تخفت شاشة الحاسوب لحظة ويسطع الريموت في اليد الأخرى. البرنامج يتعرّف على المحركات والحساسات عبر USB قبل الطيران، لكن عند الطارئ يعود القرار الأول إلى عصوي الطيار — لا غنى عن اليدوي.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "components",
        "title": "The station's components",
        "narration": "Three pieces gather on the desk before you: a computer carrying the software, a ground telemetry unit plugged into USB, and on the screen's far side the airborne telemetry inside the aircraft. Three pieces building a full command room.",
        "duration": 11
      },
      {
        "id": "readings",
        "title": "The interface readings",
        "narration": "The interface numbers update now: pitch and roll tilt with the aircraft's picture, ground speed and vertical speed change digit by digit, the battery bar sinks slowly, and the real map scrolls beneath the drone icon.",
        "duration": 13
      },
      {
        "id": "planning",
        "title": "Planning the route on the map",
        "narration": "On the map we add waypoints one by one until they connect into a single line, then draw a red no-fly circle around a sensitive zone. Mid-flight we drag one point and the plan changes on the spot, while the RTL button draws a straight return line to the launch point.",
        "duration": 13
      },
      {
        "id": "software",
        "title": "The open-source software",
        "narration": "Three badges appear over the computer: Mission Planner from the ArduPilot family, QGroundControl from the PX4 family, and BetaFlight — all stamped open source. Your freedom is wide: download, modify, even build products on top.",
        "duration": 12
      },
      {
        "id": "manual",
        "title": "Manual, the safety valve",
        "narration": "The computer screen dims for a moment and the remote glows in the other hand. The software meets motors and sensors over USB before flight, but in an emergency the first decision returns to the pilot's sticks — manual is indispensable.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "خريطة حية تجري تحت رمز الطائرة وقراءات الميلان والسرعة ومستوى البطارية تتحدث على جانبها",
    "en": "A live map scrolls beneath the drone icon as attitude, speed and battery readings update alongside"
  }
};
