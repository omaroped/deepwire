/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-flight-controller — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drFlightController: BilingualConcept = {
  "meta": {
    "id": "dr-flight-controller",
    "module": "drones",
    "phase": 5,
    "order": 1,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "عقل الطائرة",
    "tagline": "حساسات وبرمجيات تحفظ التوازن",
    "overview": [
      "كل طائرة مسيرة تحمل على متنها عقلًا يقرر في كل لحظة كيف تبقى متوازنة ومستقرة: متحكم الطيران FC. FC في جوهره مايكرو كنترولر مثل Arduino الشهير، لكنه يختلف عنه في أمرين جوهريين: حساسات طيران مدمجة، وبرمجيات جاهزة تنزلها الشركة المصنعة على الكرت قبل بيعه. لذلك نستلمه جاهزًا للعمل لا لوحةً فارغة: جسم واحد يجمع المعالج والحساسات والأكواد. وأشهر هذه العقول وأكثرها توصية هو Pixhawk.",
      "تتوزع وظائفه على أربع مهام رئيسة: تحويل أوامر التحكم القادمة من الأرض إلى حركات فعلية، وتحديد موضع الطائرة عبر GPS، والتحكم في الارتفاع وتثبيته، وتنفيذ أوامر الطيران الآلي حين نكل إليه المهمة. لإنجاز هذه المهام يستعين FC بطاقم حساسات يعمل بلا انقطاع. فالجيروسكوب يقيس معدل الدوران حول المحاور الثلاثة، ومقياس التسارع يرصد التسارع والاتجاه والحركة النسبية على المحاور نفسها.",
      "وفوق هذين يراقب الباروميتر الضغط الجوي ليستخرج الارتفاع النسبي عن سطح البحر ويساعد على تثبيته أثناء التحليق. ويقرأ المغنيتومتر المجال المغناطيسي الأرضي ليمنح الطائرة اتجاهها، بينما يثبت GPS موقعها على الكرة الأرضية، ويضاف حساس سرعة الهواء اختياريًا في الجناح الثابت. تتوافر المتحكمات بهيئتين: مربعة تناسب المروحيات، ومستطيلة تصلح للنوعين معًا. وعند الشراء يتصدر Pixhawk الترشيحات بسعر يقارب 150 إلى 200 دولار، ويليه BetaFlight ثم DJI NAZA، وأهم مواصفات الاختيار عدد الحساسات والمعالجات."
    ],
    "analogy": {
      "title": "سائق التاكسي المخضرم",
      "text": "سائق التاكسي المخضرم في مدينتكم يقود بثلاث منظومات في شخص واحد: عيناه ومراياه هما الحساسات التي لا تكف عن الرصد، وخبرته المتراكمة عبر السنين هي البرمجيات الجاهزة التي نزلها الزمن في عقله، ويداه على المقود هما المخرجات. هو لا يفكر في خطوات التوازن والانعطاف خطوة خطوة بل ينفذها فورًا بلا وعي. متحكم الطيران هو هذا السائق مصغرًا بحجم الكف، يرد آلاف المرات في الثانية الواحدة."
    },
    "keyTerms": [
      {
        "term": "FC",
        "ar": "متحكم الطيران",
        "definition": "المايكرو كنترولر الذي يجمع المعالج وحساسات الطيران والبرمجيات الجاهزة، ويقود الطائرة لحظيًا."
      },
      {
        "term": "Firmware",
        "ar": "البرمجيات الثابتة",
        "definition": "الأكواد الجاهزة التي تنزلها الشركة المصنعة على الكرت قبل بيعه، وPixhawk نموذجًا."
      },
      {
        "term": "Gyroscope",
        "ar": "الجيروسكوب",
        "definition": "حساس يقيس معدل الدوران حول المحاور الثلاثة، وهو أهم حساسات FC على الإطلاق."
      },
      {
        "term": "Accelerometer",
        "ar": "مقياس التسارع",
        "definition": "حساس يرصد التسارع والاتجاه والحركة النسبية على المحاور الثلاثة."
      },
      {
        "term": "Barometer",
        "ar": "مقياس الضغط الجوي",
        "definition": "حساس يستخرج الارتفاع النسبي عن سطح البحر من قياس الضغط، ويساعد على تثبيت الارتفاع."
      },
      {
        "term": "Magnetometer",
        "ar": "المقياس المغناطيسي",
        "definition": "حساس يقرأ المجال المغناطيسي الأرضي على المحاور الثلاثة لتحديد الاتجاه."
      }
    ],
    "realWorld": [
      "متحكم Pixhawk يتصدر الترشيحات بأسعار تقارب 150 إلى 200 دولار، ولا يُستبدل بغيره إلا حين تضيق الميزانية.",
      "برنامج BetaFlight من أشهر برمجيات الطيران مفتوحة المصدر، وDJI NAZA خيار تجاري مغلق من علامة DJI الشهيرة.",
      "منصة Arduino التي شُبه بها FC انطلقت في إيطاليا عام 2005، ومايكرو كنترولر مفتوح المصدر يدرَّس في الجامعات حول العالم."
    ]
  },
  "en": {
    "title": "The Drone's Brain",
    "tagline": "Sensors and firmware that keep the balance",
    "overview": [
      "Every drone carries a brain that decides each instant how to stay balanced and stable: the flight controller FC. At its core FC is a microcontroller like the famous Arduino, yet it differs in two essential ways: built-in flight sensors, and ready firmware the manufacturer flashes onto the board before selling it. So we receive it ready for work, not a blank board: one body gathering processor, sensors and code. The most famous and most recommended of these brains is Pixhawk.",
      "Its duties spread across four main tasks: converting control commands arriving from the ground into actual motion, fixing the aircraft's position via GPS, controlling and holding altitude, and executing autonomous flight commands when we entrust it with the mission. To deliver these, FC leans on a crew of sensors working without pause. The gyroscope measures rotation rate around the three axes, and the accelerometer tracks acceleration, direction and relative motion on those same axes.",
      "Above these two, the barometer watches air pressure to derive relative altitude above sea level and help hold it steady. The magnetometer reads Earth's magnetic field to give the aircraft its heading, while GPS fixes its position on the globe, and an airspeed sensor joins optionally on fixed-wing builds. Controllers come in two shapes: square ones suiting multirotors, and rectangular ones fitting both families. At purchase Pixhawk tops the recommendations at roughly 150 to 200 dollars, followed by BetaFlight then DJI NAZA — and the key specs to weigh are sensor count and processors."
    ],
    "analogy": {
      "title": "The veteran taxi driver",
      "text": "The veteran taxi driver in your city drives with three systems in one person: his eyes and mirrors are the sensors that never stop watching, his years of accumulated experience are the ready firmware time flashed into his mind, and his hands on the wheel are the outputs. He never thinks through the steps of balance and turning one by one — he simply executes them instantly. The flight controller is that driver shrunk to palm size, responding thousands of times per second."
    },
    "keyTerms": [
      {
        "term": "FC",
        "ar": "Flight controller",
        "definition": "The microcontroller combining processor, flight sensors and ready firmware, flying the aircraft moment by moment."
      },
      {
        "term": "Firmware",
        "ar": "Firmware",
        "definition": "The ready code the manufacturer flashes onto the board before sale — Pixhawk being the model example."
      },
      {
        "term": "Gyroscope",
        "ar": "Gyroscope",
        "definition": "The sensor measuring rotation rate around the three axes — FC's single most important sensor."
      },
      {
        "term": "Accelerometer",
        "ar": "Accelerometer",
        "definition": "The sensor tracking acceleration, direction and relative motion along the three axes."
      },
      {
        "term": "Barometer",
        "ar": "Barometer",
        "definition": "The sensor deriving relative altitude above sea level from pressure, helping hold altitude steady."
      },
      {
        "term": "Magnetometer",
        "ar": "Magnetometer",
        "definition": "The sensor reading Earth's magnetic field across three axes to determine heading."
      }
    ],
    "realWorld": [
      "Pixhawk tops the recommendations at prices around 150 to 200 dollars, replaced by alternatives only when the budget is tight.",
      "BetaFlight is among the most famous open-source flight firmware packages, while DJI NAZA is a closed commercial option from the famous DJI brand.",
      "Arduino, the platform FC is compared to, launched in Italy in 2005 and is an open-source microcontroller taught at universities worldwide."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "brain",
        "title": "العقل: مايكرو كنترولر وطبقات فوقه",
        "narration": "نفتح غطاء FC فنرى مايكرو كنترولرًا يشبه Arduino في قلب اللوحة، وحوله حلقات الحساسات، وعلى شريحة الذاكرة برمجيات الشركة الجاهزة. ثلاث طبقات فوق بعضها: معالج، وحساسات، وأكواد جاهزة للطيران.",
        "duration": 12
      },
      {
        "id": "functions",
        "title": "الوظائف الأربع",
        "narration": "تظهر أربع أيقونات حول FC وتضيء تباعًا: تحويل الأوامر، وتحديد الموضع عبر GPS، والتحكم بالارتفاع، وتنفيذ الطيران الآلي. أربع مهام تجري معًا في كل ثانية من ثواني الطيران.",
        "duration": 11
      },
      {
        "id": "motion",
        "title": "حساسات الحركة",
        "narration": "الطائرة المرسومة تميل يمينًا ويسارًا، ونبض الجيروسكوب يتبع معدل الدوران حول المحاور الثلاثة بينما يقيس مقياس التسارع التسارع على المحاور نفسها. لاحظوا سرعة التحديث: التصحيح يجري قبل أن تكملوا ملاحظتكم.",
        "duration": 12
      },
      {
        "id": "position",
        "title": "حساسات الارتفاع والموقع",
        "narration": "الباروميتر يقرأ الضغط فيستخرج الارتفاع النسبي، والمغنيتومتر يرسم سهم الاتجاه من المجال المغناطيسي الأرضي، وGPS يثبت نقطة الموقع على الكرة الأرضية. وحساس سرعة الهواء يظهر باهتًا: اختياري للجناح الثابت.",
        "duration": 12
      },
      {
        "id": "models",
        "title": "الأنواع والاختيار",
        "narration": "على الرف تتراص متحكمان: مربع مخصص للمروحيات، ومستطيل يصلح للمروحيات والجناح الثابت معًا. لافتة السعر تستقر بجوار Pixhawk بين 150 و200 دولار، وخلفه BetaFlight وDJI NAZA، وميزان القرار الأخير: عدد الحساسات والمعالجات.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "brain",
        "title": "The brain: a microcontroller with layers",
        "narration": "We lift FC's cover and see a microcontroller like Arduino at the board's heart, sensor rings around it, and the manufacturer's ready firmware on the memory chip. Three layers stacked: a processor, sensors, and code ready to fly.",
        "duration": 12
      },
      {
        "id": "functions",
        "title": "The four functions",
        "narration": "Four icons appear around FC and light in turn: converting commands, fixing position via GPS, controlling altitude, and executing autonomous flight. Four tasks running together in every second of flight.",
        "duration": 11
      },
      {
        "id": "motion",
        "title": "The motion sensors",
        "narration": "The drawn aircraft tilts left and right while the gyroscope's pulse tracks rotation rate around three axes and the accelerometer measures acceleration on those same axes. Note the update speed: correction happens before you finish observing.",
        "duration": 12
      },
      {
        "id": "position",
        "title": "Altitude and position sensors",
        "narration": "The barometer reads pressure to derive relative altitude, the magnetometer draws a heading arrow from Earth's magnetic field, and GPS pins the position point on the globe. The airspeed sensor appears faded: optional for fixed-wing.",
        "duration": 12
      },
      {
        "id": "models",
        "title": "The shapes and the choice",
        "narration": "Two controllers sit on the shelf: a square one dedicated to multirotors, and a rectangular one fitting multirotors and fixed-wing alike. The price label settles beside Pixhawk between 150 and 200 dollars, with BetaFlight and DJI NAZA behind it — and the final decision scale: sensor count and processors.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "متحكم الطيران المركزي ينبض بين حلقات الحساسات الست دائرةً حوله وصورة الطائرة تظل أفقية فوقه",
    "en": "The central flight controller pulses as six sensor rings circle it and the aircraft silhouette stays level overhead"
  }
};
