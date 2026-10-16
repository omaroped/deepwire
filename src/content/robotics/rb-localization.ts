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
        "الجواب الذكي الذي غيّر الميدان: لا تحمل جوابًا واحدًا، بل احمل اعتقادًا (Belief) — سحابة من فرضيات، كل جسيم فيها روبوت شبحي بموضع واتجاه محتملين. مع كل حركة تتبعثر السحابة وتتسع، ومع كل رصد — مسح ليدار يرى جدارًا أو معلمًا (Landmark) مميزًا — تُوزَن الجسيمات: المتوافق مع ما يراه الروبوت يثقل ويضيء، والمخالف يخفت حتى يُحذف، ثم تُجرى إعادة الاشتقاق (Resampling) فتتقلص السحابة حول الموضع الأرجح. هذا هو ترشيح الجسيمات (Particle Filter) بجملة واحدة: تكهّن واسعًا، ثم دَع العالم يصوّت.",
        "وهكذا يصبح التموضع إيقاعًا لا نتيجة نهائية: الحركة توسّع الاعتقاد، والقياس يضيّقه، فتنبض السحابة مع كل خطوة. حين يتوه الروبوت تتسع السحابة ويحتاج جسيمات أكثر، وحين يقينه يستقر تتقلص ويقلّص العدد معه. والروبوتات الحقيقية تعيش هذا الإيقاع كل يوم — إذ لا يُسأل «أين أنا؟» مرة واحدة في البداية، بل يُطارد الجواب لحظة بلحظة مع كل دورة عجلة وكل نبضة ليدار."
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
        "حزمة (AMCL) — التموضع التكيفي بأسلوب مونتي كارلو — هي مكون التموضع القياسي في حزمة التنقل بنظام (ROS): تعدّل عدد جسيماتها تلقائيًا حسب يقين الروبوت"
      ]
    },
    "en": {
      "title": "Localization",
      "tagline": "Where am I on the map? Probability answers",
      "overview": [
        "Fit a small robot with a step counter and send it on a tour: the wheels count every rotation and accumulate displacement from the starting point — that is odometry. The trouble is that every tiny slip on the floor steals a piece of the count, and the error is not forgotten but compounded: after a few turns the robot announces a position that has wandered from the truth — that is drift. And where the easy fix fails — satellite GPS signals — inside warehouses and buildings, the question stays open: so where am I, really?",
        "The clever answer that changed the field: do not carry one answer — carry a belief: a cloud of hypotheses, every particle a ghost robot with a possible position and heading. With every motion the cloud scatters and widens, and with every observation — a lidar sweep seeing a wall or a distinctive landmark — the particles are weighted: the one matching what the robot sees grows heavy and bright, the mismatched ones fade until they are dropped; then resampling runs and the cloud contracts around the likeliest pose. That is the particle filter in one sentence: guess broadly, then let the world vote.",
        "Localization thus becomes a rhythm rather than a final result: motion widens the belief, measurement narrows it, and the cloud pulses with every step. When the robot is lost the cloud swells and needs more particles; once its certainty settles it shrinks, and the count shrinks with it. Real robots live this rhythm every day — where am I? is never asked once at the start; the answer is chased moment by moment with every wheel turn and every lidar pulse."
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
        "The AMCL package — Adaptive Monte Carlo Localization — is the standard localization component of the ROS navigation stack: it resizes its particle count automatically with the robot's certainty"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "start",
          "title": "أين أنا؟",
          "narration": "الروبوت يقف عند نقطة البداية بعلم تام: نقطة واحدة على الخريطة. أول دورة عجلة قادمة ستغير ذلك — العدّ يبدأ الآن، ومعه قصة عدم اليقين.",
          "duration": 9
        },
        {
          "id": "drift",
          "title": "العدّ ينجح ثم ينجرف",
          "narration": "شاهدوا المسار المنقّط: العجلات تحصي الدورات وتحسب الموضع خطوة بخطوة، لكن كل انزلاقة تسرق شيئًا من العدّ. الفجوة بين المسار المحسوب والمسار الحقيقي تتسع مع كل منعطف — هذا هو الانجراف.",
          "duration": 12
        },
        {
          "id": "cloud",
          "title": "الاعتقاد سحابة",
          "narration": "بدل نقطة واحدة تتوزع على الخريطة مئات النقاط: كل جسيم فرضية كاملة عن الموضع والاتجاه. الروبوت لم يعد يقول «أنا هنا» بل «أنا في أيٍّ من هذه — على الأرجح».",
          "duration": 12
        },
        {
          "id": "correct",
          "title": "المعلم يصوّت",
          "narration": "مسح الليدار يرصد الجدار والمعلم: كل جسيم يُقاس بما يراه مقابل ما تعرفه الخريطة — المتوافق يضيء ويثقل، والمخالف يخفت. عند إعادة الاشتقاق تتقلص السحابة وتتطبع حول الموضع الحقيقي.",
          "duration": 13
        },
        {
          "id": "rhythm",
          "title": "إيقاع لا يتوقف",
          "narration": "ثم يتحرك الروبوت من جديد فتتبعثر السحابة قليلًا، ويأتي رصد آخر فيضيّقها. حركة توسّع وقياس يضيّق — هكذا يعيش الروبوت مع عدم اليقين: لا يقضي عليه، بل يديره.",
          "duration": 11
        }
      ],
      "en": [
        {
          "id": "start",
          "title": "Where am I?",
          "narration": "The robot stands at the start in full certainty: one point on the map. The very next wheel turn will change that — the counting begins now, and with it the story of uncertainty.",
          "duration": 9
        },
        {
          "id": "drift",
          "title": "The count works, then wanders",
          "narration": "Watch the dotted trail: the wheels count rotations and compute position step by step, but every slip steals a piece of the count. The gap between the computed path and the true path widens with every turn — that is drift.",
          "duration": 12
        },
        {
          "id": "cloud",
          "title": "Belief as a cloud",
          "narration": "Instead of one point, hundreds of dots spread over the map: every particle a full hypothesis about position and heading. The robot no longer says: I am here — it says: I am one of these, most likely.",
          "duration": 12
        },
        {
          "id": "correct",
          "title": "The landmark votes",
          "narration": "The lidar sweep observes the wall and the landmark: every particle is scored by what it would see against what the map knows — matches glow and grow heavy, mismatches fade. At resampling the cloud contracts onto the true pose.",
          "duration": 13
        },
        {
          "id": "rhythm",
          "title": "A rhythm that never stops",
          "narration": "Then the robot moves again and the cloud scatters a little, and the next observation narrows it once more. Motion widens, measurement narrows — the robot lives with uncertainty not by ending it, but by managing it.",
          "duration": 11
        }
      ]
    },
    "loop": {
      "ar": "سحابة جسيمات تتنفس فوق الخريطة: تتبعثر مع كل حركة للروبوت ثم تنكمش حول الموضع الحقيقي مع كل مسح ليدار جديد",
      "en": "A particle cloud breathes over the map: scattering with every motion of the robot, then contracting onto the true pose with every new lidar sweep"
    }
  };
