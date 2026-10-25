/* ============================================================
   rb-localization — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbLocalization: BilingualConcept = {
    "meta": {
      "id": "rb-localization",
      "module": "robotics",
      "phase": 2,
      "order": 4,
      "minutes": 7,
      "difficulty": 3
    },
    "ar": {
      "title": "تحديد الموقع",
      "tagline": "أين أنا على الخريطة؟ الاحتمال يجيب",
      "overview": [
        "ركّبوا على روبوت صغير عدّاد خطوات ثم أرسلوه في جولة: تحصي العجلات كل دورة وتجمع الإزاحات من نقطة البداية — هذا هو قياس المسافة (Odometry). المشكلة أن كل انزلاقة صغيرة على الأرض تسرق جزءًا من العدّ، والخطأ لا يُنسى بل يُراكم: بعد عدة منعطفات يعلن الروبوت موضعًا ابتعد عن الحقيقة — هذا هو الانجراف (Drift). وحيث يتعطل الحل السهل — إشارات الأقمار (GPS) — داخل المستودعات والمباني، يبقى السؤال معلقًا: فأين أنا حقًا؟",
        "الجواب الذكي الذي غيّر الميدان: لا تحمل جوابًا واحدًا، بل احمل اعتقادًا (Belief) — سحابة من فرضيات، كل جسيم فيها روبوت شبحي بموضع واتجاه محتملين. في غرفتنا المدرّبة، 8 أمتار في 6 أمتار بأربع معلّمات مرقّمة قرب الزوايا، تتبعثر السحابة مع كل حركة، وعند كل رصد تُوزَن الجسيمات: من توقّع مسافات المعلم (Landmark) نفسها التي قاسها الروبوت يثقل ويضيء، ومن خالفها يخفت، ثم تُجرى إعادة الاشتقاق (Resampling) فتتقلص السحابة حول الموضع الأرجح. هذا هو ترشيح الجسيمات (Particle Filter) بجملة واحدة: تكهّن واسعًا، ثم دَع العالم يصوّت.",
        "وهكذا يصبح التموضع إيقاعًا لا نتيجة نهائية: الحركة توسّع الاعتقاد، والقياس يضيّقه، فتنبض السحابة مع كل خطوة. في جولتنا الموجهة يهبط الخطأ من 1.5 متر إلى 0.12 متر بعد أول تصحيح، وفي الحلقة المتواصلة يُخطف الروبوت كل دورة رابعة فتعيد السحابة الانتشار من الصفر ثم تتقارب من جديد. والروبوتات الحقيقية تعيش هذا الإيقاع كل يوم — إذ لا يُسأل «أين أنا؟» مرة واحدة في البداية، بل يُطارد الجواب لحظة بلحظة مع كل دورة عجلة وكل قياس جديد."
      ],
      "analogy": {
        "title": "مطبخ العتمة",
        "text": "دخلتم المطبخ ليلًا والأضواء مطفأة: تعدّون خطواتكم من الباب — عدّ ينجح حتى تخدعكم خطة أرضية واحدة. ثم تلمسون يدكم مقبض الثلاجة — معلم معروف يعيدكم إلى الصواب فجأة. وطوال الوقت لا تقولون «أنا هنا بالضبط» بل «أنا في هذه المنطقة تقريبًا» — منطقة تتقلص كلما لمستم دليلًا جديدًا. هذه المنطقة هي سحابة الجسيمات"
      },
      "keyTerms": [
        {
          "term": "Odometry",
          "ar": "قياس المسافة",
          "definition": "حساب الموضع من عدّ دورات العجلات وتراكم الإزاحات من نقطة بداية معروفة"
        },
        {
          "term": "Drift",
          "ar": "الانجراف",
          "definition": "تراكم أخطاء العدّ الصغيرة حتى يبتعد التقدير المحسوب عن الموضع الحقيقي"
        },
        {
          "term": "Belief",
          "ar": "الاعتقاد",
          "definition": "توزيع احتمالي فوق كل المواضع الممكنة — جواب مشكوك فيه بدل جواب قاطع"
        },
        {
          "term": "Particle filter",
          "ar": "ترشيح الجسيمات",
          "definition": "تمثيل الاعتقاد بسحابة جسيمات موزونة: الحركة تبعثرها والرصد يصفّيها"
        },
        {
          "term": "Landmark",
          "ar": "المعلم",
          "definition": "ميزة ثابتة معروفة على الخريطة — زاوية أو عمود — تصحح التقدير حين تُرصد"
        },
        {
          "term": "Resampling",
          "ar": "إعادة الاشتقاق",
          "definition": "حذف الجسيمات الخافتة وتكثير الثقيلة فتتقلص السحابة نحو الأرجح"
        }
      ],
      "realWorld": [
        "روبوتات المستودعات تقرأ رموزًا مرصوفة على الأرض كل بضعة أمتار — معالم هندسية تُدخل تصحيحًا شبه مستمر بدل تخمين يتراكم",
        "على سطح المريخ لا يصل (GPS)؛ يستخدم مسبار (Perseverance) قياس مسافة بصريًا يقارن صور الكاميرا إطارًا بإطار حتى لا تخدعه عجلاته المنزلقة في الرمال",
        "حزمة (AMCL) — التموضع التكيفي بأسلوب مونتي كارلو — هي مكوّن التموضع القياسي في حزمة التنقل (nav2) بنظام (ROS 2): تدير سحابة الجسيمات بنفس الدورة التي تعلمتوها وتعدّل عدد جسيماتها تلقائيًا حسب يقين الروبوت"
      ]
    },
    "en": {
      "title": "Localization",
      "tagline": "Where am I on the map? Probability answers",
      "overview": [
        "Fit a small robot with a step counter and send it on a tour: the wheels count every rotation and accumulate displacement from the starting point — that is odometry. The trouble is that every tiny slip on the floor steals a piece of the count, and the error is not forgotten but compounded: after a few turns the robot announces a position that has wandered from the truth — that is drift. And where the easy fix fails — satellite GPS signals — inside warehouses and buildings, the question stays open: so where am I, really?",
        "The clever answer that changed the field: do not carry one answer — carry a belief: a cloud of hypotheses, every particle a ghost robot with a possible position and heading. In our training room, 8 by 6 metres with four numbered landmarks near the corners, the cloud scatters with every motion, and at every observation the particles are weighted: whoever predicts the same landmark ranges the robot just measured grows heavy and bright, whoever contradicts them fades; then resampling runs and the cloud contracts around the likeliest pose. That is the particle filter in one sentence: guess broadly, then let the world vote.",
        "Localization thus becomes a rhythm rather than a final result: motion widens the belief, measurement narrows it, and the cloud pulses with every step. In our guided run the error falls from 1.5 metres to 0.12 metres after the first fix, and in the endless loop the robot is kidnapped every fourth cycle so the cloud re-spreads from scratch and converges again. Real robots live this rhythm every day — where am I? is never asked once at the start; the answer is chased moment by moment with every wheel turn and every new measurement."
      ],
      "analogy": {
        "title": "The dark kitchen",
        "text": "You step into the kitchen at night with the lights off: you count your steps from the door — a count that works until one misjudged floor tile fools you. Then your hand brushes the fridge handle — a known landmark that snaps you back to truth. All along you never say: I am exactly here — you say: I am roughly in this zone — a zone that shrinks with every new clue. That zone is the particle cloud"
      },
      "keyTerms": [
        {
          "term": "Odometry",
          "ar": "قياس المسافة",
          "definition": "Computing position by counting wheel rotations and accumulating displacement from a known start"
        },
        {
          "term": "Drift",
          "ar": "الانجراف",
          "definition": "The compounding of small counting errors until the estimate wanders from the true pose"
        },
        {
          "term": "Belief",
          "ar": "الاعتقاد",
          "definition": "A probability distribution over every possible position — a doubted answer instead of a categorical one"
        },
        {
          "term": "Particle filter",
          "ar": "ترشيح الجسيمات",
          "definition": "Representing belief as a cloud of weighted particles: motion scatters it, observation filters it"
        },
        {
          "term": "Landmark",
          "ar": "المعلم",
          "definition": "A fixed, known feature on the map — a corner or pillar — that corrects the estimate when observed"
        },
        {
          "term": "Resampling",
          "ar": "إعادة الاشتقاق",
          "definition": "Dropping the faint particles and multiplying the heavy ones, contracting the cloud toward the likeliest"
        }
      ],
      "realWorld": [
        "Warehouse robots read fiducial codes laid on the floor every few meters — engineered landmarks that feed near-continuous correction instead of compounding guesswork",
        "On Mars no GPS signal arrives; the Perseverance rover uses visual odometry, comparing camera frames one against another so its slipping wheels cannot fool it in the sand",
        "The AMCL package — Adaptive Monte Carlo Localization — is the standard localization component of the nav2 navigation stack in ROS 2: it runs the very cycle you just learned and resizes its particle count automatically with the robot's certainty"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "start",
          "title": "أين أنا؟",
          "narration": "غرفة 8 أمتار في 6 أمتار، وعند زواياها معلّمات مرقّمة 1 إلى 4، والروبوت واقف في مكانه الحقيقي مخفيًا خلف علامة استفهام. فوق الخريطة 200 جسيم منتشرة بانتظام، كل جسيم سهم صغير بموضع واتجاه محتملين — الاعتقاد سحابة لا نقطة: «أنا في أيٍّ من هذه، على الأرجح».",
          "duration": 11
        },
        {
          "id": "move",
          "title": "الحركة تبعثر السحابة",
          "narration": "يتقدم الروبوت 1.8 متر في قوس واحد، وكل جسيم يطبّق الحركة نفسها مضافًا إليها ضجيج صغير: عجلات تنزلق، تروس تتشابك. فتتسع السحابة وتتبعثر أكثر. خطأ شائع: أن الحركة تصحّح التقدير — لا تفعل؛ الحركة تنشر الاعتقاد فقط، والتصحيح يأتي من الرصد لا من العجلات.",
          "duration": 12
        },
        {
          "id": "sense",
          "title": "المعالم تصوّت بالمسافات",
          "narration": "يقيس الروبوت الحقيقي بعده عن المعلمات الأربع: المعلم 1 على بعد 2.95 متر، والمعلم 3 على بعد 5.44 متر — أربع مسافات صادقة. كل جسيم يُسأل: لو كنتَ أنت المكان، ماذا كنتَ سترى؟ من توقع هذه المسافات يثقل ويضيء، ومن خالفها يخفت حتى يكاد يختفي.",
          "duration": 13
        },
        {
          "id": "resample",
          "title": "الثقيل يُنسخ والخفيف يُحذف",
          "narration": "إعادة الاشتقاق تنسخ الثقيل وتحذف الخفيف، فتنكمش السحابة حول الأرجح. الرقم الصادق: الخطأ كان 1.5 متر بعد الحركة، وصار 0.12 متر أي 12 سم، و60% من الجسيمات داخل دائرة نصف قطرها 28 سم. خطأ شائع: أن التقليص يصنع معلومة جديدة — لا يصنع؛ إنه ينسخ الأرجح ويكرره، والمعرفة كلها جاءت من الرصد.",
          "duration": 14
        },
        {
          "id": "repeat",
          "title": "الإيقاع يتقارب دورة بعد دورة",
          "narration": "وتُعاد الدورة دورةً بعد دورة: خطوة تمتد السحابة، رصد يضيّقها، تقليص يثبّتها — منحنى الخطأ يهبط من 1.38 متر إلى 0.12 ثم يرفرف بين 0.07 و0.25، والقطع الناقص يتقلص. وفي الحلقة المتواصلة يُخطف الروبوت كل دورة رابعة فتعيد السحابة الانتشار من الصفر. حزمة (AMCL) في (nav2) بنظام (ROS 2) تدير هذا الإيقاع حرفيًا.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "start",
          "title": "Where am I?",
          "narration": "An 8 by 6 metre room with landmarks numbered 1 to 4 near its corners, and the robot stands at its true pose hidden behind a question mark. Across the map 200 particles spread uniformly, each a small heading tick with a possible pose and direction — the belief is a cloud, not a point: I am one of these, most likely.",
          "duration": 11
        },
        {
          "id": "move",
          "title": "Motion scatters the cloud",
          "narration": "The robot drives a single 1.8 metre arc, and every particle applies the same motion plus a pinch of noise: wheels slip, gears mesh. The cloud spreads wider. Common mistake: motion corrects the estimate — it does not; motion only spreads the belief, and correction comes from sensing, not from the wheels.",
          "duration": 12
        },
        {
          "id": "sense",
          "title": "Landmarks vote with ranges",
          "narration": "The true robot measures its distance to the four landmarks: landmark 1 at 2.95 metres, landmark 3 at 5.44 metres — four honest ranges. Every particle is asked: if you were the place, what would you see? Whoever predicts these ranges grows heavy and bright; whoever contradicts them fades nearly away.",
          "duration": 13
        },
        {
          "id": "resample",
          "title": "Heavy copied, light dropped",
          "narration": "Resampling copies the heavy and drops the light, contracting the cloud onto the likeliest. The honest count: the error was 1.5 metres after the move, now 0.12 metres — 12 centimetres — with 60% of the particles inside a 28 centimetre circle. Common mistake: resampling creates new information — it creates none; it copies and repeats the likeliest, and all the knowledge came from sensing.",
          "duration": 14
        },
        {
          "id": "repeat",
          "title": "The rhythm converges, cycle by cycle",
          "narration": "The cycle repeats over and over: a step spreads the cloud, a reading narrows it, a resample locks it — the error plot falls from 1.38 metres to 0.12, then flutters between 0.07 and 0.25 while the ellipse shrinks. And in the endless loop the robot is kidnapped every fourth cycle, so the cloud re-spreads from scratch. The AMCL package in nav2, ROS 2, runs this rhythm literally.",
          "duration": 14
        }
      ]
    },
    "loop": {
      "ar": "سحابة الجسيمات تعيش الدورة كاملة إلى الأبد: كل دورة تتحرك فتتبعثر، ومسافات المعلمات تزنها فتتقارب حول الروبوت، وكل دورة رابعة يُخطف الروبوت فتعيد السحابة الانتشار من الصفر",
      "en": "The particle cloud lives the full cycle forever: each cycle motion scatters it, the landmark ranges weigh it until it converges on the robot, and every fourth cycle the robot is kidnapped and the cloud re-spreads from scratch"
    },
    "motionIdeas": [
      {
        "id": "filter-cycle",
        "ar": "السحابة تتبعثر بالحركة، يزنها الرصد فتتقارب عند إعادة الاشتقاق — دورة ترشيح كاملة كل ثماني ثوانٍ، ويُختطف الروبوت في الرابعة فتعيد السحابة الانتشار",
        "en": "the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads",
        "steps": []
      },
      {
        "id": "cloud-morph",
        "ar": "كل جسيم يطبّق الحركة نفسها مع ضجيجها الخاص، فعلامات الاعتقاد تنتقل إطارًا بإطار من الانتشار إلى التقارب",
        "en": "every particle applies the same motion with its own noise; the belief ticks travel from spread to convergence frame by frame",
        "steps": [
          2,
          3,
          4
        ]
      }
    ]
  };
