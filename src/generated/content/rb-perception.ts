/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-perception — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbPerception: BilingualConcept = {
  "meta": {
    "id": "rb-perception",
    "module": "robotics",
    "phase": 2,
    "order": 3,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "الإدراك",
    "tagline": "كيف يرى الروبوت عالمه",
    "overview": [
      "لا يرى الروبوت العالم كما نراه؛ بل يقرؤه عبر عائلة من الأعضاء المتخصصة، لكل عضو عالمه الخاص. الكاميرا (Camera) تمنح الألوان والملمس والتفاصيل الغنية لكنها تتيه في العمق وفي العتمة، والليدار (Lidar) يقيس المسافات بنبضات ليزر بدقة السنتيمتر لكنه أعمى عن الألوان، والسونار (Sonar) رخيص عريض الكشف لكنه خشن التقدير. وداخل الجسد نفسه تعمل حواس النفس: مقاييس الدوران (Encoders) تحسب حركة العجلات والمفاصل، ووحدة القياس العطالية (IMU) تزن التسارع والدوران. الإدراك الحسّي (Perception) هو فن تحويل هذا الخليط من الأرقام المتدفقة إلى صورة واحدة صالحة للقرار.",
      "لكل قياس من هذه القياسات سمّ خفي: الضجيج (Noise). قيسوا الجدار نفسه بليدار مرتين تحصلوا على سحابتين مختلفتين قليلًا، والسونار قد يقرأ كأسًا مرميًّا عمودًا، والكاميرا تنخدع بظل باب مفتوح. لهذا لا يثق مهندسو الروبوتات بقياس واحد، بل يمزجون عدة مستشعرات في دمج المستشعرات (Sensor Fusion): الليدار يحدد الشكل، والكاميرا تسمّي الشيء، والرادار يثبت في الغبار والمطر. القلب الحسابي الكلاسيكي لهذا الدمج هو مرشّح كالمان (Kalman Filter)، الخوارزمية التي طُوّرت لحاسوب مركّبات برنامج أبولو لتقدير المسار من قياسات مضطربة. الناتج ليس «الحقيقة» بل أفضل تقدير مصحوبًا بهالة عدم اليقين — والروبوت الجيد يعمل وهو يعرف حدود يقينه.",
      "وحتى بعد الدمج يبقى المحيط طوفان أرقام: ملايين النقاط والإطارات في الثانية لا يستطيع أي مخطط أن يهضمها. هنا يأتي دور استخلاص السمات (Feature Extraction): من سحابة النقاط تُنتزع الخطوط والزوايا والأسطح المستوية، ومن الصورة تُنتزع الحواف والعناصر المميزة، فيتقلص العالم الطافي إلى حفنة معالم (Landmarks) قابلة للتعقب والتمييز. هذه السمات هي مفردات الخريطة وعلامات تحديد الموقع، وهي ما يجعل التموضع وبناء الخريطة ممكنين أصلًا. هكذا يصعد الإدراك سلّمًا من ثلاث درجات — بيانات خام، ثم سمات، ثم معنى — وكل درجة ترفع الروبوت أقرب إلى الفهم."
    ],
    "analogy": {
      "title": "بائع التمر في سوق الصباح",
      "text": "تخيّلوا بائع تمر خبيرًا يفحص صنفًا وصل للتو: عينه تميّز اللون واللمعان (كاميرا)، وأصابعه تزن القوام والطراوة (حسّ لمسي)، وأنفه يلتقط رائحة التخمّر (حسّ كيميائي)، وكل حاسة وحدها تخطئ — العين تنخدع بالتلميع، والأنف بدخان المحمّص المجاور — فيمزج دماغه الشهادات كلها في حكم واحد: «تمر خلاص درجة أولى». وحين يسأله الزبون عن الصنف المميز لا يصف ملايين الحبات، بل يشير إلى سمتين: «الطبق ذو الحافة الذهبية على الرف الأيمن» — استخلاص للسمات من عالم مزدحم. هكذا يعمل الإدراك الحسّي عند الروبوت بالضبط."
    },
    "keyTerms": [
      {
        "term": "Lidar",
        "ar": "الليدار",
        "definition": "مستشعر يقيس المسافات بنبضات ليزر ويرسم المحيط سحابة نقاط ثلاثية الأبعاد دقيقة."
      },
      {
        "term": "Sonar",
        "ar": "السونار",
        "definition": "مستشعر موجات فوق صوتية زهيد الثمن يكشف المدى عريضًا وإن كان خشن التقدير."
      },
      {
        "term": "Encoder",
        "ar": "مقاييس الدوران",
        "definition": "حسّاس يعدّ دورات العجلة أو المفصل فيمنح الروبوت إحساسًا بحركة جسده."
      },
      {
        "term": "IMU",
        "ar": "وحدة القياس العطالية",
        "definition": "مقاييس تسارع وجيروسكوبات تخبر الروبوت بتسارعه ودورانه حتى من دون رؤية."
      },
      {
        "term": "Sensor Fusion",
        "ar": "دمج المستشعرات",
        "definition": "مزج قياسات عدة مستشعرات في تقدير واحد أدق وأمتن من كل قياس منفرد."
      },
      {
        "term": "Feature Extraction",
        "ar": "استخلاص السمات",
        "definition": "انتزاع الخطوط والزوايا والمعالم المميزة من البيانات الخام ليبقى العالم قابلًا للفهم."
      }
    ],
    "realWorld": [
      "مرشّح كالمان الذي يقوم عليه دمج المستشعرات استُخدم أول مرة في حواسيب التوجيه لبرنامج أبولو في ستينيات القرن الماضي لتقدير مسار المركبة من قياسات مضطربة.",
      "الجيل الخامس من ليدار (Waymo) يرسم المحيط ثلاثي الأبعاد حول السيارة حتى مدى 300 متر، بينما اختارت تسلا الاكتفاء بالكاميرات — أشهر انقسام مدرسي في إدراك القيادة الذاتية.",
      "مكنسة (Neato XV-11) عام 2010 كانت أول مكنسة منزلية تحمل ليدارًا حقيقيًا بسعر أقل من أربعمئة دولار، فسبقت كثيرًا من سيارات اليوم إلى هذا المستشعر."
    ]
  },
  "en": {
    "title": "Perception",
    "tagline": "How a robot sees its world",
    "overview": [
      "A robot does not see the world as we do; it reads it through a family of specialized organs, each with its own private world. The camera grants colors, textures and rich detail but loses its way in depth and darkness; lidar measures distances in laser pulses with centimeter accuracy but is blind to color; sonar is cheap and wide-reaching yet coarse in its estimates. And inside the body itself work the senses of self: encoders counting wheel and joint motion, and the inertial measurement unit (IMU) weighing acceleration and rotation. Perception is the art of turning this flood of mixed numbers into a single picture fit for decision-making.",
      "Every one of those measurements hides a poison: noise. Measure the same wall twice with lidar and you will get two slightly different clouds; sonar may read a tossed cup as a pillar, and a camera can be fooled by the shadow of an open door. That is why robot engineers trust no single reading, and instead blend several sensors together in sensor fusion: lidar fixes the shape, the camera names the thing, radar holds steady through dust and rain. The classic computational heart of this fusion is the Kalman filter, the algorithm developed for the Apollo program's guidance computers to estimate trajectories from noisy measurements. The output is not \"the truth\" but a best estimate wrapped in a halo of uncertainty — and a good robot works while knowing the limits of its certainty.",
      "Even after fusion, the world remains a flood of numbers: millions of points and frames per second that no planner could digest. Here comes feature extraction: from the point cloud are culled lines, corners and flat planes, and from the image are culled edges and distinctive elements — the floating world shrinks to a handful of trackable landmarks. These features are the vocabulary of the map and the signposts of localization, and they are what make SLAM possible in the first place. Perception thus climbs a three-step ladder — raw data, then features, then meaning — and every step raises the robot one rung closer to understanding."
    ],
    "analogy": {
      "title": "The date merchant at the morning market",
      "text": "Imagine an expert date merchant inspecting a newly arrived batch: his eye distinguishes color and sheen (a camera), his fingers weigh texture and softness (touch), his nose catches the scent of fermentation (a chemical sense) — and each sense alone can be fooled: the eye by polishing, the nose by the neighboring roaster's smoke — so his brain blends all the testimonies into one verdict: \"first-grade Khalas dates\". And when a customer asks for the special batch, he does not describe millions of fruits; he points to two features: \"the tray with the golden rim, right shelf\" — feature extraction from a crowded world. That is exactly how a robot's perception works."
    },
    "keyTerms": [
      {
        "term": "Lidar",
        "ar": "Lidar",
        "definition": "A sensor measuring distance with laser pulses, drawing the surroundings as a precise 3D point cloud."
      },
      {
        "term": "Sonar",
        "ar": "Sonar",
        "definition": "An inexpensive ultrasonic sensor that detects range broadly, though coarsely."
      },
      {
        "term": "Encoder",
        "ar": "Encoder",
        "definition": "A sensor counting wheel or joint rotations, giving the robot a feel for its own motion."
      },
      {
        "term": "IMU",
        "ar": "IMU",
        "definition": "Accelerometers and gyroscopes telling the robot its acceleration and rotation even without vision."
      },
      {
        "term": "Sensor Fusion",
        "ar": "Sensor fusion",
        "definition": "Blending several sensors' readings into a single estimate more accurate and robust than any alone."
      },
      {
        "term": "Feature Extraction",
        "ar": "Feature extraction",
        "definition": "Culling lines, corners and distinctive landmarks from raw data so the world stays understandable."
      }
    ],
    "realWorld": [
      "The Kalman filter behind sensor fusion was first used in the Apollo program's guidance computers in the 1960s to estimate spacecraft trajectories from noisy measurements.",
      "Waymo's fifth-generation lidar maps the world in three dimensions around the car out to 300 meters, while Tesla chose cameras alone — the most famous school split in autonomous-driving perception.",
      "The Neato XV-11 vacuum of 2010 was the first home robot to carry a real lidar for under four hundred dollars, beating many of today's cars to the sensor."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "gallery",
        "title": "خمس عيون على عالم واحد",
        "narration": "أمامكم خمس لوحات تعرض العالم نفسه بخمس عيون: صورة كاميرا ملونة، وسحابة نقاط ليدار، وهلال سونار رمادي، ونبضات مقاييس دوران، ومنحنيات وحدة القياس العطالية. لاحظوا أن لا لوحة وحدها تحكي القصة كاملة — كل عين ترى عالمًا ناقصًا مختلفًا.",
        "duration": 12
      },
      {
        "id": "complement",
        "title": "قوة كل عين وعمىها",
        "narration": "الآن تتناوب اللوحات أمامكم: الكاميرا تلتقط لافتة ملونة لكنها تتيه في قياس البعد، والليدار يرسم البعد بدقة السنتيمتر لكنه لا يفرق بين أحمر وأزرق، والسونار يلتقط فتحة باب بخط رخيص واحد. الإدراك يبدأ من اعتراف بسيط: كل مستشعر أعمى عن شيء — والنجاح في المزاوجة.",
        "duration": 13
      },
      {
        "id": "noise",
        "title": "سمّ كل قياس",
        "narration": "قيسوا معي الجدار ذاته مرتين: سحابتا النقاط تتطابقان تقريبًا لا تمامًا، والفرق يرقص في كل اتجاه. هذا هو الضجيج (Noise): كل قياس في العالم الحقيقي يحمل اضطرابًا عشوائيًا، ولذلك يتعامل الإدراك مع الأرقام بوصفها تقديرات محتملة لا حقائق مقفلة.",
        "duration": 12
      },
      {
        "id": "fusion",
        "title": "الدمج: شهادات تُمزج",
        "narration": "الآن تلتئم اللوحات في واحدة: نقاط الليدار تتطعّم بألوان الكاميرا، ومنحنيات القياس العطالية تسند المقاييس، ومرشّح كالمان يمزج الشهادات في تقدير واحد تلتصق به هالة عدم اليقين. لاحظوا كيف يستقر الجدار المدمج ثابتًا رغم رقص كل مصدر على حدة.",
        "duration": 13
      },
      {
        "id": "features",
        "title": "من النقاط إلى المعالم",
        "narration": "من السحابة المدمجة تُنتزع الآن خيوط ذهبية: خط الجدار، وزاوية الغرفة، وحافة الباب — حفنة سمات تحلّ محل ملايين النقاط. الشاشة تُظهر الخريطة تتكوّن من هذه السمات وحدها: عالم خفيف يُحمل في الذاكرة، ومفردات جاهزة لتحديد الموقع وبناء الخريطة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "gallery",
        "title": "Five eyes on one world",
        "narration": "Before you five panels show the same world through five eyes: a colored camera image, a lidar point cloud, a gray sonar arc, encoder ticks, and inertial-unit curves. Notice that no single panel tells the whole story — every eye sees a different, incomplete world.",
        "duration": 12
      },
      {
        "id": "complement",
        "title": "Each eye's power and blindness",
        "narration": "Now the panels alternate before you: the camera captures a colorful sign but loses its way in depth; the lidar draws distance to centimeter accuracy yet cannot tell red from blue; the sonar catches a doorway with one cheap line. Perception begins with a simple admission: every sensor is blind to something — success lies in pairing them.",
        "duration": 13
      },
      {
        "id": "noise",
        "title": "Every measurement's poison",
        "narration": "Measure the same wall with me twice: the two point clouds almost — but not quite — coincide, and the difference dances in every direction. This is noise: every real-world measurement carries random disturbance, which is why perception treats numbers as probable estimates, never sealed truths.",
        "duration": 12
      },
      {
        "id": "fusion",
        "title": "Fusion: testimonies blended",
        "narration": "Now the panels merge into one: lidar points grafted with the camera's colors, inertial curves supporting the measurements, and a Kalman filter blending the testimonies into a single estimate wrapped in its halo of uncertainty. Watch the fused wall hold steady even as each source dances on its own.",
        "duration": 13
      },
      {
        "id": "features",
        "title": "From points to landmarks",
        "narration": "From the fused cloud, golden threads are now culled: the wall's line, the room's corner, the door's edge — a handful of features replacing millions of points. The screen shows a map built from these features alone: a world light enough for memory, and a vocabulary ready for localization and mapping.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "سحابة نقاط تتلألأ ثم تتعانق مع ألوان الكاميرا في جدار واحد ثابت، بينما تُنتزع منه خيوط سمات ذهبية: خط وزاوية وحافة باب",
    "en": "A point cloud shimmers, then embraces the camera's colors into one steady wall, while golden feature threads — a line, a corner, a door edge — are culled from it"
  }
};
