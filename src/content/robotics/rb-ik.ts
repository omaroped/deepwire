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
      "tagline": "أعطني الهدف — أحسب المفاصل",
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
          "title": "ما الزوايا التي تُوصل القابض إلى هنا؟",
          "narration": "الأمامية تعطيك الزوايا فتطلب الموضع؛ هنا العكس: الهدف بين يديك — اسحبه إلى أي نقطة بالأمتار، والذراع تحسب فورًا الزاويتين اللتين تضعان القابض عليه. هذا هو سؤال الحركة العكسية كله.",
          "duration": 12
        },
        {
          "id": "geometry",
          "title": "مثلث واحد وقانون جيوب التمام",
          "narration": "ارسموا المثلث: القاعدة إلى المرفق طول l1، والمرفق إلى الهدف طول l2، والضلع الثالث هو المسافة d إلى الهدف. قانون جيوب التمام يحل المثلث سطرًا سطرًا: جيب التمام، فالزاوية γ، فزوايا المفصلات — بأرقام هدفكم الحقيقي.",
          "duration": 14
        },
        {
          "id": "two",
          "title": "حلّان لهدف واحد",
          "narration": "المثلث نفسه يُحل مرتين: مرفق لأعلى أو مرفق لأسفل — وطرف الأداة على الهدف في الحالتين بالتمام. انقروا لتقليب الحل النشط؛ الحلّال الحقيقي يختار بقاعدة: حدود المفاصل، أو تصادم، أو أقصر حركة.",
          "duration": 12
        },
        {
          "id": "unreachable",
          "title": "حين يختفي الحل",
          "narration": "اسحبوا الهدف إلى ما وراء دائرة l1+l2: تعتام الحدود وتتبسط الذراع نحوه وتتوقف — لا تركيب زوايا يبلغ. والصدمة الثانية: ثقب داخلي قطره |l1−l2|، أقرب مما يظن المبتدئون، لا يُبلغ هو الآخر.",
          "duration": 13
        },
        {
          "id": "motion",
          "title": "الحلّال الحقيقي أثناء العمل",
          "narration": "الآن يركض الهدف على حرف الباء والذراع تلاحقه إطارًا بإطار: المحلّل الحقيقي نفسه الذي اختبرناه بوحداته. راقبوا المنحنيات الحية: زاوية الكتف، وزاوية المرفق، والمسافة d — هذه هي لغة الحلّال داخل الروبوت.",
          "duration": 13
        }
      ],
      "en": [
        {
          "id": "problem",
          "title": "Which angles put the gripper here?",
          "narration": "The forward problem takes angles and gives you a position; here it is reversed: the target is in your hands — drag it anywhere in metres, and the arm re-solves the two angles that put the gripper on it. That is the whole inverse-kinematics question.",
          "duration": 12
        },
        {
          "id": "geometry",
          "title": "One triangle, the law of cosines",
          "narration": "Draw the triangle: base to elbow is l1, elbow to target is l2, and the third side is the distance d to the target. The law of cosines solves it line by line: the cosine, then the angle γ, then the joint angles — with your actual target's numbers.",
          "duration": 14
        },
        {
          "id": "two",
          "title": "Two answers to one target",
          "narration": "The same triangle solves twice: elbow up or elbow down — the tool tip lands on the target in both. Click to toggle the active branch; a real solver picks by a rule: joint limits, a collision, or the shortest move.",
          "duration": 12
        },
        {
          "id": "unreachable",
          "title": "When the solution vanishes",
          "narration": "Drag the target beyond the l1+l2 circle: the boundary goes red, the arm stretches straight toward it and stops — no combination of angles reaches. The second shock: an inner hole of diameter |l1−l2|, closer than beginners think, just as unreachable.",
          "duration": 13
        },
        {
          "id": "motion",
          "title": "The real solver at work",
          "narration": "Now the target runs the ب stroke and the arm tracks it frame by frame: the same real solver we unit-tested with its units. Watch the three live plots — shoulder angle, elbow angle, and the distance d. That is the solver's language inside every robot.",
          "duration": 13
        }
      ]
    },
    "loop": {
      "ar": "ذراع بمفصلين تطارد نقطة هدف تتنقل على الشاشة: تنطبطب بين مرفق لأعلى ومرفق لأسفل، وتبسط مستقيمة عند حافة النطاق ثم تعود للمطاردة",
      "en": "A two-joint arm chases a target point roaming the screen: flipping between elbow-up and elbow-down, snapping straight at the workspace edge, then chasing again"
    }
  };
