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
          "narration": "الفكرة: الاعتقاد سحابة لا نقطة — غرفة 8 أمتار في 6 أمتار، وعند زواياها معلّمات مرقّمة 1 إلى 4، والروبوت الحقيقي مخفي خلف علامة استفهام، وفوق الخريطة 200 جسيم منتشرة بانتظام، كل جسيم سهم صغير بموضع واتجاه محتملين. على المسرح يعرف الخريطة ولا يعرف مكانه: الغرفة والمعالم المرقمة أمامكم، والروبوت خلف علامة استفهام. مثال بالأرقام: بلا أي دليل، أعلى دقة ممكنة هي «أنا في أيٍّ من هذه الـ200 على الأرجح» — الانتشار المنتظم هو الجهل المنظم. خطأ شائع: ظنّ أن الروبوت يحدد موقعه بدفعة واحدة — أول لحظة جهل أعمى: سحابة كاملة من الاحتمالات المتساوية قبل أي دليل. في الواقع: حزمة AMCL في nav2 بنظام ROS 2 لا تحمل موضعًا واحدًا، بل سحابة جسيمات بالضبط كما هنا.",
          "duration": 11
        },
        {
          "id": "move",
          "title": "الحركة تبعثر السحابة",
          "narration": "الفكرة: كل جسيم يطبّق الحركة نفسها مضافًا إليها ضجيج صغير — عجلات تنزلق، تروس تتشابك — فتتسع السحابة مع الحركة. على المسرح الخطوة الواحدة تُطبَّق على كل الفرضيات: السحابة كلها تنزاح مع الحركة وتبتلع ضجيج العجلات. مثال بالأرقام: الروبوت يتقدم 1.8 متر في قوس واحد، فتنتقل حقيقته من (1.35, 1.35) إلى (2.67, 2.58) مترًا، ويقفز خطأ السحابة من 1.38 إلى 1.50 متر — الحركة وسّعت الجهلة لا قلّصته. خطأ شائع: أن الحركة تصحّح التقدير — لا تفعل؛ الحركة تنشر الاعتقاد فقط، والتصحيح يأتي من الرصد لا من العجلات. في الواقع: مركبة المريخ برسبريّنس تقيس حركتها بمقارنة إطارات الكاميرا (قياس بصري) لأن انزلاق العجلات في الرمل يخدع عدّ الدورات.",
          "duration": 12
        },
        {
          "id": "sense",
          "title": "المعالم تصوّت بالمسافات",
          "narration": "الفكرة: الروبوت الحقيقي يقيس بعده عن المعلمات، وكل جسيم يُسأل: لو كنتَ أنت المكان، ماذا كنتَ سترى؟ من توقع المسافات نفسها يثقل ويضيء، ومن خالفها يخفت حتى يكاد يختفي. على المسرح أربعة أسنان قياس تمدّ من الروبوت إلى المعالم المرقمة، وكل جسيم يُوزن بحسب ما كان سيرى لو كان هو المكان. مثال بالأرقام: القياسات الأربع الصادقة هنا: المعلم 1 على بعد 2.95 متر، والمعلم 2 على 5.26، والمعلم 3 على 5.44، والمعلم 4 على 3.55 متر. وكيف يصير القياس وزنًا؟ جسيم قرب الحقيقة توقّع المعلم 1 على 2.93 متر فخطئه سنتيمتران فقط فصار من أثقل ما في السحابة، وجسيم بعيد توقّعه 4.51 متر فخطئه متر ونصف فوزنه عمليًا صفر — الوزن يهبط مع مجموع مربعات أخطاء المسافات الأربع، لا مع خطأ معلم واحد. خطأ شائع: أن الرصد يصوّت للموضع الأقرب إلى معلم واحد — التصويت من كل المسافات معًا؛ معلم واحد يوافق آلاف المواضع على دائرة. في الواقع: روبوتات المستودعات تقرأ رموزًا مرئية على الأرض كل بضعة أمتار — معالم هندسية تصوّت بالمسافة كما تفعل معلّماتنا المرقّمة.",
          "duration": 13
        },
        {
          "id": "resample",
          "title": "الثقيل يُنسخ والخفيف يُحذف",
          "narration": "الفكرة: إعادة الاشتقاق تنسخ الثقيل وتحذف الخفيف، فتنكمش السحابة حول الأرجح — انظروا إلى السحابة بعد التقليص. على المسرح الثقيل يُنسخ والخافت يزول: السحابة تنكمش حول الأرجح وتستقر قرب الحقيقة. مثال بالأرقام: الخطأ كان 1.50 متر بعد الحركة، وصار 0.12 متر أي 12 سم، و60% من الجسيمات داخل دائرة نصف قطرها 28 سم. وكم نسخة يأخذ الثقيل؟ أثقل جسيم يحمل وحده 57% من وزن السحابة كلها فيستولي على نحو 113 مقعدًا من مقاعد الـ200 — عدد النسخ المتوقع لجسيم هو وزنه مضروبًا في 200. خطأ شائع: أن التقليص يصنع معلومة جديدة — لا يصنع؛ إنه ينسخ الأرجح ويكرره، والمعرفة كلها جاءت من الرصد. في الواقع: AMCL يكيف عدد جسيماته مع اليقين — يقلّص السحابة حين يرتاح إلى الموضع ويوسّعها حين يشتك — علاجًا لنفس مشكلة تجوّع الجسيمات.",
          "duration": 14
        },
        {
          "id": "repeat",
          "title": "الإيقاع يتقارب دورة بعد دورة",
          "narration": "الفكرة: الدورة تُعاد — خطوة تمتد السحابة، رصد يضيّقها، تقليص يثبّتها — والمنحنى يهبط ثم يثبت. على المسرح الإيقاع يتابع: حركة توسّع، فرصد يضيّق، فتقليص يثبّت — وكل دورة رابعة يُخطف الروبوت فتبدأ السحابة من الصفر. مثال بالأرقام: الخطأ يهبط من 1.38 متر إلى 0.12 ثم يرفرف بين 0.07 و0.25 مع كل دورة، وفي الحلقة المتواصلة يُخطف الروبوت كل دورة رابعة فتعيد السحابة الانتشار من الصفر ثم تتقارب من جديد. خطأ شائع: انتظار أن يهدأ المنحنى إلى الصفر تمامًا — يرفرف دائمًا بين حدود صغيرة؛ ضجيج العالم لا ينضب والمعلومات تُدفع باستمرار. في الواقع: nav2 في ROS 2 يدير هذا الإيقاع حرفيًا — AMCL يعيد الوزن والتقليص مع كل قياس جديد طول عمل الروبوت. سؤال سريع: الخطأ بعد الحركة 1.50 م وبعد الرصد والتقليص 0.12 م — من أين جاءت المعلومة الجديدة؟ أ) من الحركة ب) من مسافات المعلمات ج) من إعادة الاشتقاق نفسها. الجواب: ب — التقليص ينسخ الأرجح فقط، والمعرفة كلها من الرصد.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "start",
          "title": "Where am I?",
          "narration": "The idea: the belief is a cloud, not a point — an 8 by 6 metre room with landmarks numbered 1 to 4 near its corners, the true robot hidden behind a question mark, and 200 particles spread uniformly across the map, each a small heading tick with a possible pose and direction. On stage it knows the map — not where it is: the room and its numbered landmarks in full view while the rover hides behind a question mark. Worked example: with no evidence at all, the finest claim available is I am one of these 200, most likely — the uniform spread is organized ignorance. Common mistake: expecting the robot to pin its position in one shot — the first moment is organised blindness: a full cloud of equally likely guesses before any evidence. In real life: the AMCL package in ROS 2's nav2 carries no single position — it carries a particle cloud exactly like this one.",
          "duration": 11
        },
        {
          "id": "move",
          "title": "Motion scatters the cloud",
          "narration": "The idea: every particle applies the same motion plus a pinch of noise — wheels slip, gears mesh — so the cloud spreads as the robot travels. On stage one step is applied to every hypothesis: the whole cloud shifts with the motion and swallows the wheel noise. Worked example: the robot drives a single 1.8 metre arc, its truth moving from (1.35, 1.35) to (2.67, 2.58) metres, and the cloud's error grows from 1.38 to 1.50 metres — motion widened the ignorance, it did not shrink it. Common mistake: motion corrects the estimate — it does not; motion only spreads the belief, and correction comes from sensing, not from the wheels. In real life: the Perseverance Mars rover measures its motion by comparing camera frames (visual odometry), because wheel slip in the sand fools the rotation count.",
          "duration": 12
        },
        {
          "id": "sense",
          "title": "Landmarks vote with ranges",
          "narration": "The idea: the true robot measures its distance to the landmarks, and every particle is asked: if you were the place, what would you see? Whoever predicts the same ranges grows heavy and bright; whoever contradicts them fades nearly away. On stage four ranging beams stretch from the rover to the numbered landmarks, and every particle is weighed by what it would have seen from its spot. Worked example: the four honest readings here: landmark 1 at 2.95 metres, landmark 2 at 5.26, landmark 3 at 5.44, landmark 4 at 3.55 metres. How does a range become a weight? A particle near the truth predicted landmark 1 at 2.93 metres against the measured 2.95 — a 2-centimetre error — and landed among the heaviest, while a far particle predicted 4.51 metres, 1.5 metres off, and its weight is effectively zero: the weight falls with the sum of squared range errors over all four landmarks, not with one landmark's error. Common mistake: thinking one landmark's range votes for the nearest position — the vote comes from all the distances together; a single landmark matches thousands of spots on a circle. In real life: warehouse robots read fiducial codes laid on the floor every few meters — engineered landmarks that vote by range exactly like our numbered beacons.",
          "duration": 13
        },
        {
          "id": "resample",
          "title": "Heavy copied, light dropped",
          "narration": "The idea: resampling copies the heavy and drops the light, contracting the cloud onto the likeliest — watch the cloud after the contraction. On stage the heavy are copied and the faint vanish: the cloud contracts around the likeliest and settles near the truth. Worked example: the error was 1.50 metres after the move, now 0.12 metres — 12 centimetres — with 60% of the particles inside a 28 centimetre circle. How many copies does the heaviest take? The top particle alone carries 57% of the whole cloud's weight, so it takes about 113 of the 200 slots — a particle's expected copies are its weight share times 200. Common mistake: resampling creates new information — it creates none; it copies and repeats the likeliest, and all the knowledge came from sensing. In real life: AMCL adapts its particle count to its certainty — shrinking the cloud when it trusts the pose, spreading it when it struggles — the same cure for particle starvation.",
          "duration": 14
        },
        {
          "id": "repeat",
          "title": "The rhythm converges, cycle by cycle",
          "narration": "The idea: the cycle repeats — a step spreads the cloud, a reading narrows it, a resample locks it — and the error plot falls, then holds. On stage the rhythm continues: motion widens, sensing narrows, resampling settles — and every fourth cycle the rover is kidnapped and the cloud restarts from zero. Worked example: the error falls from 1.38 metres to 0.12 and flutters between 0.07 and 0.25 with every cycle; in the endless loop the robot is kidnapped every fourth cycle and the cloud re-spreads from scratch before converging again. Common mistake: expecting the curve to fall to a perfect zero — it always flutters within small bounds; the world's noise never runs dry and the evidence keeps pouring in. In real life: nav2 in ROS 2 runs this rhythm literally — AMCL reweights and resamples with every new reading for the robot's whole shift. Quick check: the error was 1.50 m after the move and 0.12 m after sensing and resampling — where did the new information come from? a) From the motion. b) From the landmark ranges. c) From resampling itself. Answer: b — resampling only copies the likeliest; all the knowledge came from sensing.",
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
