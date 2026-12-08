/* ============================================================
   rb-ik — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbIk: BilingualConcept = {
    "meta": {
      "id": "rb-ik",
      "module": "robotics",
      "phase": 2,
      "order": 3,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "الحركة العكسية",
      "tagline": "أعطني الهدف، وأنا أحسب زوايا المفاصل",
      "overview": [
        "قلبوا السؤال رأسًا على عقب: في الحركة الأمامية كنتم تعرفون الزوايا وتبحثون عن موضع الطرف؛ هنا الهدف أمامكم على الطاولة — نقطة بوضع معلوم — والزوايا هي المجهول. هذه هي الحركة العكسية (IK): «أريد اليد هنا، فما الزوايا التي توصلها؟». كل التقاط صندوق في مستودع، وكل تمرير كوب، وكل وضع قلم في يد تابعة يبدأ بهذا السؤال.",
        "لماذا هي أصعب من الأمامية؟ لأن الأمامية حسابٌ بجواب واحد حتمي، أما العكسية فمعادلات غير خطية قد تمنح جوابين أو جوابًا واحدًا أو لا جواب إطلاقًا. أرسلوا اليد إلى الهدف مرة: ينحني المرفق لأعلى. أعدوا المحاولة: ينحني لأسفل — والحلّان صحيحان بالتمام، وكل منهما مرآة الآخر. ثم ابتعدوا بالهدف إلى ما وراء أقصى امتداد الذراع فيختفي الحل معه: لا زوايا في الوجود توصل اليد إلى هناك.",
        "وهناك فخ ثالث اسمه نقطة التفرد: حين تبسط الذراع كامل الامتداد يفقد المفصلان استقلالهما فجأة — حركتان تنكمشان في واحدة، وحركة صغيرة في الهدف تطلب تأرجحًا هائلًا في الزوايا. لهذا ينظم الحلّال عمله: يفحص النطاق أولًا، ثم يجمع الحلول المتاحة، ثم يختار الأبعد عن التفرد والعوائق. المقارنة الخالصة: الأمامية تضرب فتصيب دائمًا، والعكسية تحلّ لغزًا قد يكون لغزين أو بلا مفتاح."
      ],
      "analogy": {
        "title": "مفتاح خلف السبورة",
        "text": "يقع مفتاحكم خلف سبورة عالية: مدّوا يدكم من فوق الرأس أو من تحت الإبط — الطريقتان تلمسان المفتاح نفسه. لكن لو كان المفتاح على الحائط خلفكم فلا طريقة إطلاقًا مهما مددتم أصابعكم. الفرق بين «حلّان» و«لا حلّ» هو كل صعوبة الحركة العكسية"
      },
      "keyTerms": [
        {
          "term": "Inverse kinematics",
          "ar": "الحركة العكسية",
          "definition": "من موضع الهدف إلى زوايا المفاصل — عكس الحركة الأمامية تمامًا"
        },
        {
          "term": "Elbow-up / elbow-down",
          "ar": "المرفق للأعلى/للأسفل",
          "definition": "الحلّان المتكافئان لهدف واحد في ذراع بمفصلين: انحناء لأعلى أو مرآته لأسفل"
        },
        {
          "term": "Singularity",
          "ar": "نقطة التفرد",
          "definition": "وضع تبسط فيه الذراع حتى تفقد المفاصل استقلالها ويصبح التحكم هشًا"
        },
        {
          "term": "Unreachable target",
          "ar": "هدف خارج النطاق",
          "definition": "نقطة أبعد من أقصى امتداد الذراع؛ لا يوجد لها أي تركيب زوايا"
        },
        {
          "term": "Solver",
          "ar": "الحلّال",
          "definition": "الخوارزمية التي تجيب عن سؤال IK: تفحص النطاق، تجمع الحلول، وتختار الأنسب"
        }
      ],
      "realWorld": [
        "كل دورة «التقط وضع» في المصانع تمرّ بالحركة العكسية: الهدف معلوم من الحساس، والزوايا تُحسب عنده ثم تُنفَّذ",
        "في الألعاب الرقمية والحركة الافتراضية تمشي الشخصيات بأذرعها وأرجلها بحلّالَي حركة عكسية يعملان خلف الكواليس — ذراع بمفصلين هو أداة العمل القياسية هناك",
        "الأذرع الفائضة درجات الحرية — سبعة مفاصل وأكثر — تمنح هدفًا واحدًا حلولًا كثيرة، فيختار الحلّال ما يبتعد عن العوائق ونقاط التفرد"
      ]
    },
    "en": {
      "title": "Inverse Kinematics",
      "tagline": "Give me the target — I compute the joints",
      "overview": [
        "Flip the question upside down: in forward kinematics you knew the angles and hunted for the tip's position; here the target sits on the table before you — a point with a known pose — and the angles are the unknown. This is inverse kinematics (IK): I want the hand here, so which angles get it there? Every box pick in a warehouse, every cup hand-off, every pen placed in a waiting hand starts with this question.",
        "Why is it harder than the forward kind? Because the forward problem is a calculation with one certain answer, while the inverse poses non-linear equations that may grant two answers, one, or none at all. Send the hand to the target once: the elbow bends up. Try again: it bends down — and both answers are exactly correct, each the mirror of the other. Then push the target beyond the arm's maximum reach and the solution vanishes with it: no angles in existence bring the hand there.",
        "And there is a third trap called a singularity: when the arm straightens to full extension the two joints suddenly lose their independence — two motions collapse into one, and a tiny move of the target demands a wild swing of the angles. So the solver organizes its work: check the workspace first, then gather the available solutions, then pick the one farthest from singularities and obstacles. The bare comparison: the forward problem multiplies and always hits; the inverse solves a riddle that may hold two keys or none."
      ],
      "analogy": {
        "title": "The key behind the whiteboard",
        "text": "Your key drops behind a tall whiteboard: reach over your head or under your armpit — both paths touch the same key. But if the key lies on the wall behind your back, no path exists however far you stretch. The gap between two solutions and no solution is the entire difficulty of IK"
      },
      "keyTerms": [
        {
          "term": "Inverse kinematics",
          "ar": "الحركة العكسية",
          "definition": "From the target's position to the joint angles — the exact reverse of forward kinematics"
        },
        {
          "term": "Elbow-up / elbow-down",
          "ar": "المرفق للأعلى/للأسفل",
          "definition": "The two equal answers to one target on a two-joint arm: bending up, or its mirror bending down"
        },
        {
          "term": "Singularity",
          "ar": "نقطة التفرد",
          "definition": "A pose where the arm straightens, the joints lose their independence, and control turns fragile"
        },
        {
          "term": "Unreachable target",
          "ar": "هدف خارج النطاق",
          "definition": "A point beyond the arm's maximum reach; no combination of angles exists for it"
        },
        {
          "term": "Solver",
          "ar": "الحلّال",
          "definition": "The algorithm that answers IK: checks the workspace, gathers solutions, picks the fittest"
        }
      ],
      "realWorld": [
        "Every pick-and-place cycle in a factory passes through inverse kinematics: the target is known from the sensor, the angles are computed for it, then executed",
        "In video games and virtual reality characters walk on their arms and legs through IK solvers working backstage — the two-bone arm is the standard workhorse there",
        "Arms with redundant degrees of freedom — seven joints and beyond — grant one target many solutions, so the solver picks the one that keeps clear of obstacles and singularities"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "problem",
          "title": "اسأل بالعكس: ما الزوايا؟",
          "narration": "الفكرة: الأمامية تأخذ الزوايا وتعطيك الموضع، وهنا العكس — الهدف بين يديك: اسحبه إلى أي نقطة، والذراع تحسب فورًا الزاويتين اللتين تضعان القابض عليه. على المسرح قبضة «اسحبني» في يديك: حرّك الهدف فتُقرأ d وθ1 وθ2 لحظيًا فوق المسرح. مثال بالأرقام: اسحبوا الهدف إلى ٠٫٣٨ م يمينًا و٠٫٢٨ م لأعلى، فتصير المسافة d ≈ ٠٫٤٧ م. خطأ شائع: ظنّ أن الذراع تعرف الهدف وحدها — الحل العكسي سؤال تطرحونه أنتم: بلا هدف محدد بلا إجابة، والسحب هو طرح السؤال. في الواقع: كل دورة «التقط وضع» في المصانع تبدأ بهذا السؤال بالضبط.",
          "duration": 12
        },
        {
          "id": "geometry",
          "title": "مثلثٌ وقانون جيوب التمام",
          "narration": "الفكرة: المثلث بين القاعدة والمرفق والهدف يُحل بالقانون نفسه في كل مرة، أيًّا كان هدفكم. على المسرح المثلث يُحل أمامكم خطوة بخطوة: d على اللوحة ثم γ ثم زاويتا المفصلين. مثال بالأرقام: الذراع l1 = ٠٫٥٠ م وl2 = ٠٫٤٠ م، والهدف مثبّت عند ٠٫٣٦ م يمينًا و٠٫٢٠ م لأعلى فتصير d ≈ ٠٫٤١ م، وتُظهر اللوحة cos γ ≈ ٠٫٦٠ ومنه γ ≈ ٥٢٫٨°، وزاوية المرفق θ2 متممة γ: ١٨٠° ناقص ٥٢٫٨° أي ١٢٧٫٢°، وزاوية الكتف θ1 ≈ ٢٩° + ٥١° أي ٨٠° واللوحة تعرض ٨٠٫٢° — ٢٩° ميل الهدف عن الأفق و٥١° زاوية القاعدة من قانون جيوب التمام الثاني. خطأ شائع: ظنُّ أن أي هدف على الشاشة يُبلغ — لا حلَّ يُحسب إلا داخل نطاق الذراع. في الواقع: حزم التخطيط مثل MoveIt تستدعي حلّال KDL الذي يمرّ بهذا المثلث نفسه.",
          "duration": 14
        },
        {
          "id": "two",
          "title": "حلّان لهدف واحد",
          "narration": "الفكرة: المثلث نفسه يُحل مرتين — مرفق لأعلى أو مرفق لأسفل — والقابض على الهدف في الحالتين بالتمام؛ انقروا لتقليب الحل النشط. على المسرح نقرة واحدة تقلب المرفق من أعلى إلى أسفل والقابض يبقى على الهدف في الحالتين. مثال بالأرقام: هدف المسرح مثبّت عند ٠٫٣٦ م يمينًا و٠٫٢٢ م لأعلى فتصير d ≈ ٠٫٤٢ م في الحلّين معًا — d لا تتغير — بينما تتبدل قراءتا θ1 وθ2 على اللوحة: الهدف نفسه والزاويتان تتبادلان. خطأ شائع: اعتبار أحد الحلين «صحيحًا» والآخر خطأ — كلاهما جواب تام، والاختيار تشغيلي: حدود المفاصل، أو تصادم، أو أقصر حركة. في الواقع: في الأذرع الفائضة درجات الحرية يختار الحلّال الحل الأبعد عن العوائق قبل أن يتحرك أي مفصل.",
          "duration": 12
        },
        {
          "id": "unreachable",
          "title": "حين يختفي الحل",
          "narration": "الفكرة: اسحبوا الهدف إلى ما وراء دائرة l1+l2 فيتبسط الذراع نحوه وتتوقف — لا تركيب زوايا يبلغه. على المسرح دائرة الوصول ٠٫٩٠ م وثقب داخلي نصف قطره ٠٫١٠ م حول القاعدة: اسحب الهدف خارجها فيتبسط الذراع بلا حل. مثال بالأرقام: أقصى امتداد هنا ٠٫٩٠ م؛ ضعوا الهدف عند ٠٫٩٥ م فلا حل، وثقبٌ داخلي نصف قطره ٠٫١٠ م حول القاعدة لا يُبلغ هو الآخر. خطأ شائع: حصر «المستحيل» خارج الذراع فقط — الثقب الداخلي |l1−l2| أقرب مما يظن المبتدئون. في الواقع: مخططات المسار ترفض الأهداف خارج النطاق قبل أن يتحرك أي محرك.",
          "duration": 13
        },
        {
          "id": "motion",
          "title": "الحلّال الحقيقي أثناء العمل",
          "narration": "الفكرة: الهدف يركض على حرف الباء والذراع تلاحقه إطارًا بإطار — المحلّل نفسه الذي اختبرناه بوحداته؛ راقبوا المنحنيات الحية: θ1 وθ2 وd. على المسرح الهدف يركض على حرف الباء ١٣ ثانية والذراع تلاحقه، وثلاثة منحنيات حية تتحدث إطارًا بإطار. مثال بالأرقام: المثلث يُعاد حلّه عند كل إطار من مسار الباء الممتد ١٣ ثانية، و٣ منحنيات حية (θ1 وθ2 وd) تتحدّث معه إطارًا بإطار — عشرات الحلول المتتالية عبر مسارٍ واحد. خطأ شائع: احتساب الحل مرة واحدة لكل مسار — المثلث يُعاد حلّه عند كل إطار، لأن الهدف يتحرك والإجابة تتبعه. في الواقع: ذراع التعامل مع الصناديق يحسب هذا المسار عشرات المرات في الثانية. سؤال سريع: هدفٌ على بعد ٠٫٨٠ م من القاعدة، وذراع l1 = ٠٫٥٠ م وl2 = ٠٫٤٠ م — هل يوجد حل؟ أ) نعم، فـ٠٫٨٠ بين ٠٫١٠ و٠٫٩٠ ب) لا، لأنه فوق ٠٫٤٧ ج) لا، لأنه فوق ٠٫٩٠. الجواب: أ.",
          "duration": 13
        }
      ],
      "en": [
        {
          "id": "problem",
          "title": "Ask it backwards: which angles?",
          "narration": "The idea: forward kinematics takes angles and gives you a position; here it is reversed — the target is in your hands: drag it anywhere and the arm instantly solves the two angles that put the gripper on it. On stage the drag-me handle is in your hand: move the target and d, θ1 and θ2 read out instantly. Worked example: drag the target to 0.38 m right and 0.28 m up, and the distance becomes d ≈ 0.47 m. Common mistake: expecting the arm to know the target on its own — IK is a question you ask: no target, no answer; the drag is you asking it. In real life: every pick-and-place cycle in a factory starts with exactly this question.",
          "duration": 12
        },
        {
          "id": "geometry",
          "title": "One triangle, the law of cosines",
          "narration": "The idea: the triangle between base, elbow and target solves by the same law every time, whatever your target. On stage the triangle solves in front of you step by step: d on the panel, then γ, then the two joint angles. Worked example: the arm has l1 = 0.50 m and l2 = 0.40 m, and the target is pinned at 0.36 m right and 0.20 m up, so d ≈ 0.41 m; the law panel shows cos γ ≈ 0.60, hence γ ≈ 52.8°; the elbow angle θ2 is the supplement of γ — 180° minus 52.8°, that is 127.2° — and the shoulder angle θ1 ≈ 29° + 51° ≈ 80° while the panel shows 80.2°, where 29° is the target's tilt above the horizon and 51° the base angle from the second law-of-cosines form. Common mistake: assuming any target on screen is reachable — no solution is computed outside the arm's reach. In real life: planning stacks like MoveIt call the KDL solver, which walks through this same triangle.",
          "duration": 14
        },
        {
          "id": "two",
          "title": "Two answers to one target",
          "narration": "The idea: the same triangle solves twice — elbow up or elbow down — with the gripper exactly on the target in both; click to toggle the active branch. On stage one click flips the elbow from up to down while the gripper stays on the target in both solutions. Worked example: the stage target is pinned at 0.36 m right and 0.22 m up, so d ≈ 0.42 m in both solutions at once — d does not change — while the θ1 and θ2 readouts swap: the same target, the angles trade places. Common mistake: calling one solution correct and the other wrong — both are complete answers, and the choice is operational: joint limits, collision, or the shortest move. In real life: on redundant arms the solver picks the solution farthest from obstacles before any joint moves.",
          "duration": 12
        },
        {
          "id": "unreachable",
          "title": "When the solution vanishes",
          "narration": "The idea: drag the target beyond the l1+l2 circle and the arm stretches straight toward it and stops — no combination of angles reaches it. On stage the 0.90 m reach circle and an inner hole of radius 0.10 m around the base: drag the target outside and the arm stretches out with no solution. Worked example: maximum reach here is 0.90 m; put the target at 0.95 m and there is no solution, and an inner hole of radius 0.10 m around the base is just as unreachable. Common mistake: placing the impossible only outside the arm — the inner hole |l1−l2| is closer than beginners think. In real life: path planners reject out-of-reach targets before any motor moves.",
          "duration": 13
        },
        {
          "id": "motion",
          "title": "The real solver at work",
          "narration": "The idea: the target runs the B stroke and the arm tracks it frame by frame — the same solver we unit-tested with its units; watch the three live plots: θ1, θ2 and d. On stage the target runs the 13-second B stroke while the arm chases it, and three live plots refresh frame by frame. Worked example: the triangle is re-solved at every frame of the 13-second B stroke, and the 3 live plots (θ1, θ2 and d) refresh with it — dozens of consecutive solutions along one path. Common mistake: solving once per path — the triangle is re-solved at every frame, because the target moves and the answer follows it. In real life: a box-handling arm computes this path tens of times per second. Quick check: a target 0.80 m from the base on an arm with l1 = 0.50 m and l2 = 0.40 m — does a solution exist? a) Yes, 0.80 lies between 0.10 and 0.90. b) No, it is above 0.47. c) No, it is above 0.90. Answer: a.",
          "duration": 13
        }
      ]
    },
    "loop": {
      "ar": "ذراع بمفصلين تطارد نقطة هدف تتنقل على الشاشة: تنطبطب بين مرفق لأعلى ومرفق لأسفل، وتبسط مستقيمة عند حافة النطاق ثم تعود للمطاردة",
      "en": "A two-joint arm chases a target point roaming the screen: flipping between elbow-up and elbow-down, snapping straight at the workspace edge, then chasing again"
    }
  };
