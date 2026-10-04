/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-sky-conditions — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drSkyConditions: BilingualConcept = {
  "meta": {
    "id": "dr-sky-conditions",
    "module": "drones",
    "phase": 2,
    "order": 3,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "الهواء الذي نطير فيه",
    "tagline": "الكثافة والرياح والجو في حسابات التصميم",
    "overview": [
      "نتحدث عن الطيران كأن الهواء خلفية ثابتة للمشهد، والحقيقة أنه مادة متغيّرة تشارك في كل حساب. أول خصائصها وأهمها الكثافة: كلما قلّت كثافة الهواء قلّت قوة الرفع وقوة الدفع اللتان تستطيع الطائرة توليدهما، لأن الجنيحات والمراوح تجد جزيئات أقل تعمل عليها. والحرارة تدخل المعادلة من هذا الباب نفسه، فهي تؤثر على كثافة الهواء، وبالتالي على أداء الطائرة قبل أن تلمس الطائرةُ شيئًا.",
      "ثم يأتي الطقس ليغيّر قواعد اللعبة بالكامل: الأمطار والضباب والثلوج تضرّ بالرؤية فتنقص سلامة المهمة، وتزيد في الوقت نفسه مقاومة الهواء للطائرة. أما الرياح فهي اللاعب الأنشط في السماء: تغيّر اتجاه الطائرة وسرعتها الفعلية، ولذلك تتطلب تعديلًا مستمرًا في قوة الدفع وفي أوامر التحكم لمواجهتها. سماء اليوم ليست سماء الأمس، وطيّارٌ لا يقرأ جوّه طيّارٌ ناقص.",
      "ولأن الجو بهذا التقلب، يعتمد المهندس على ما لا يتقلب: التصميم والمحاكاة. شكل الجناح وزاويته أساسيان في إنتاج الرفع اللازم، ومواد الهيكل مثل PLA وكربون فايبر وABS تحدد وزن الطائرة ومقاومتها. وقبل بناء أي نموذج حقيقي تُجرى المحاكاة في برامج متخصصة أشهرها ANSYS، وهو يقدّم محاكاة قريبة من الواقع بدقة تتجاوز 80 في المئة. هكذا يختبر المهندس طائرته في عشرات الأجواء افتراضيًا قبل أن يدفع ثمن أول إقلاع حقيقي."
    ],
    "analogy": {
      "title": "ركلة حرة في يومين مختلفين",
      "text": "شاهدوا ركلة حرة واحدة تُنفَّذ في يومين: في يوم الصيف الحارّ يصير الهواء أخفّ فتجد الكرة مقاومةً أقل وتسافر أبعد مما تعوّدتم، وفي يوم المطر والضباب يثقل الماءُ العشبَ وتضيع الرؤية نحو المرمى، وفي يوم الرياح الجانبية تنحرف الكرة في منتصف مسارها. اللاعب الكبير لا يبدّل قانون التسديد أبدًا — بل يقرأ الجو أولًا ثم يعدّل قوة ركلته وزاويتها. الطيّار مع طائرته المسيرة هو هذا اللاعب بالضبط: يقرأ الكثافة والحرارة والرياح، ثم يعدّل الدفع والتحكم قبل أن يلمس عصا الإقلاع."
    },
    "keyTerms": [
      {
        "term": "Air Density",
        "ar": "كثافة الهواء",
        "definition": "كمية جزيئات الهواء في حجم معيّن؛ كلما قلّت قلّ الرفع والدفع المولَّدان."
      },
      {
        "term": "Angle of Attack",
        "ar": "زاوية ميل الجناح",
        "definition": "زاوية التقاء الجناح مع مجرى الهواء، وهي أساسية في إنتاج قوة الرفع."
      },
      {
        "term": "Visibility",
        "ar": "الرؤية",
        "definition": "وضوح الجو أمام الكاميرا والطيّار، وتضرّها الأمطار والضباب والثلوج."
      },
      {
        "term": "ANSYS",
        "ar": "برنامج المحاكاة",
        "definition": "أشهر برامج النمذجة والمحاكاة الهندسية، ويعطي نتائج بدقة تتجاوز 80 في المئة."
      },
      {
        "term": "PLA",
        "ar": "بلاستيك الطباعة",
        "definition": "مادة شائعة لطباعة هياكل الطائرات ثلاثية الأبعاد: رخيصة وسهلة التشكيل."
      },
      {
        "term": "Carbon Fiber",
        "ar": "كربون فايبر",
        "definition": "مادة هيكل خفيفة وقوية تُستخدم حين يطلب التصميم أداءً أعلى."
      }
    ],
    "realWorld": [
      "برنامج ANSYS يحاكي الطائرات والمسائل الميكانيكية بنتائج قريبة من الواقع بدقة تتجاوز 80 في المئة، ولذلك يُستخدم قبل بناء أي نموذج حقيقي.",
      "هياكل الطائرات المسيرة الشائعة تصنع من PLA أو كربون فايبر، ويضاف إليهما ABS في الطباعة ثلاثية الأبعاد: كل مادة تلعب دورها في وزن الطائرة ومقاومتها.",
      "رابط الراديو الذي يحمل أوامر التحكم يعمل في نطاق 2.4 و5.8 غيغاهرتز، وهو نطاق مزدحم يواجه تشويشًا مستمرًا — جزء آخر من بيئة الجو يجب على المهندس حسابه."
    ]
  },
  "en": {
    "title": "The Sky We Fly In",
    "tagline": "Density, wind and weather in the design math",
    "overview": [
      "We speak of flight as if the air were a fixed backdrop, when in truth it is a shifting material involved in every calculation. Its first and most important property is density: the thinner the air, the weaker the lift and thrust an aircraft can generate, because wings and props find fewer molecules to work on. Temperature enters the equation through that same door — it changes the air's density, and thereby the aircraft's performance before the aircraft touches anything at all.",
      "Then weather arrives to rewrite the rules entirely: rain, fog and snow harm visibility and cut into mission safety, while at the same time raising the air's resistance against the aircraft. Wind is the sky's most active player: it changes the aircraft's true direction and speed, and so demands continuous adjustments in thrust and control commands to face it. Today's sky is not yesterday's sky, and a pilot who does not read the weather is an incomplete pilot.",
      "Because the weather swings this way, engineers lean on what does not swing: design and simulation. Wing shape and angle are fundamental to producing the needed lift, and frame materials such as PLA, carbon fiber and ABS set the aircraft's weight and strength. Before any real model is built, simulations run in specialized software — most famously ANSYS — delivering results close to reality with accuracy above 80 percent. That is how an engineer tests an aircraft through dozens of virtual skies before paying for the first real takeoff."
    ],
    "analogy": {
      "title": "A free kick on two different days",
      "text": "Watch one free kick taken on two days: on a hot summer day the air is lighter, the ball meets less resistance and travels farther than you expect; on a rainy foggy day water soaks the grass and the goal vanishes from view; on a crosswind day the ball drifts mid-flight. The great player never changes the law of striking — he reads the weather first, then adjusts his power and angle. The drone pilot is exactly that player: he reads density, temperature and wind, then adjusts thrust and control before touching the launch stick."
    },
    "keyTerms": [
      {
        "term": "Air Density",
        "ar": "Air density",
        "definition": "The count of air molecules in a given volume; the thinner it gets, the weaker the lift and thrust produced."
      },
      {
        "term": "Angle of Attack",
        "ar": "Angle of attack",
        "definition": "The angle at which the wing meets the airstream — fundamental to producing lift."
      },
      {
        "term": "Visibility",
        "ar": "Visibility",
        "definition": "How clear the air is for camera and pilot; rain, fog and snow all degrade it."
      },
      {
        "term": "ANSYS",
        "ar": "ANSYS",
        "definition": "The most famous engineering simulation software, returning results above 80 percent accurate."
      },
      {
        "term": "PLA",
        "ar": "PLA",
        "definition": "A common 3D-printing plastic for drone frames: cheap and easy to shape."
      },
      {
        "term": "Carbon Fiber",
        "ar": "Carbon fiber",
        "definition": "A light strong frame material used whenever the design demands higher performance."
      }
    ],
    "realWorld": [
      "ANSYS simulates aircraft and mechanical problems with accuracy above 80 percent of reality, which is why it runs before any physical model is built.",
      "Common drone frames are made of PLA or carbon fiber, with ABS joining them in 3D printing: each material plays its role in the aircraft's weight and strength.",
      "The radio link carrying control commands works in the 2.4 and 5.8 GHz bands — crowded spectrum facing constant interference, another piece of the environment engineers must budget for."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "density",
        "title": "الكثافة",
        "narration": "أمامكم مكعّب من الهواء تسبح داخله جزيئات مضيئة: في المشهد الأول تزدحم الجزيئات، ثم تتباعد تباعًا مع تناقص مؤشر الكثافة. لاحظوا سهمي الرفع والدفع يقصران كلما خلا المكعّب — هواء أقل يعني قوة أقل.",
        "duration": 12
      },
      {
        "id": "temperature",
        "title": "الحرارة",
        "narration": "الآن تضيء ميزانية حرارة عند 20 ثم ترتفع، وتتمدد الجزيئات أمامكم فتتباعد في السماء. الحرارة تؤثر على كثافة الهواء مباشرة — لاحظوا سلسلة الأثر تتوالى على الشاشة: حرارة ثم كثافة ثم رفع ودفع.",
        "duration": 11
      },
      {
        "id": "weather",
        "title": "الأمطار والضباب والثلوج",
        "narration": "الشاشة تمطر الآن: قطرات تتكاثف على هيكل الطائرة الصغيرة وتزيد مقاومة الهواء عليها، وطبقة ضباب تبتلع المعالم أمام الكاميرا. لاحظوا مؤشر الرؤية يهبط نحو الصفر بينما يصعد مؤشر المقاومة.",
        "duration": 12
      },
      {
        "id": "wind",
        "title": "الرياح",
        "narration": "سهام الرياح الآن تعبر الشاشة من الجانب، وخط مسار الطائرة ينحني معها عن هدفه. تكبر سهام الدفع وآمر التحكم لتصحيح المسار — لاحظوا كيف يصبح تعديل الدفع والتحكم لعبة مستمرة في سماء عاصفة.",
        "duration": 12
      },
      {
        "id": "design",
        "title": "التصميم والمحاكاة",
        "narration": "أمامكم الآن نموذج جناح يتغيّر شكله وزاويته على الشاشة، وبجانبه مادة الهيكل تبدّل ألوانها بين PLA وكربون فايبر. وفي الأسفل يفتح ANSYS تقريره: دقة محاكاة تتجاوز 80 في المئة قبل بناء أي نموذج حقيقي.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "density",
        "title": "Density",
        "narration": "Before you a cube of air with glowing molecules drifting inside: in the first scene they crowd together, then spread apart as the density dial falls. Watch the lift and thrust arrows shorten as the cube empties — thinner air means weaker force.",
        "duration": 12
      },
      {
        "id": "temperature",
        "title": "Temperature",
        "narration": "Now a temperature gauge lights at 20 and climbs, and the molecules before you expand and drift apart across the sky. Temperature changes air density directly — watch the chain of consequences run across the screen: heat, then density, then lift and thrust.",
        "duration": 11
      },
      {
        "id": "weather",
        "title": "Rain, fog and snow",
        "narration": "The screen rains now: drops gather on the small airframe and raise the air's resistance against it, while a fog layer swallows the landmarks in front of the camera. Watch the visibility gauge sink toward zero as the resistance gauge climbs.",
        "duration": 12
      },
      {
        "id": "wind",
        "title": "Wind",
        "narration": "Wind arrows now sweep the screen from the side, and the aircraft's path line bends away from its target. Thrust arrows grow and control commands fire to correct the course — notice how thrust and control adjustment becomes a continuous game in a windy sky.",
        "duration": 12
      },
      {
        "id": "design",
        "title": "Design and simulation",
        "narration": "Before you now a wing model reshapes itself and changes angle on screen, while beside it the frame material cycles between PLA and carbon fiber. Below, ANSYS opens its report: simulation accuracy above 80 percent before any real model is built.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "مكعّب هواء تتباعد جزيئاته مع ارتفاع مؤشر الحرارة، ورياح جانبية تنحني بخط مسار طائرة صغيرة",
    "en": "An air cube whose molecules drift apart as the temperature gauge climbs, while a crosswind bends the path line of a small aircraft"
  }
};
