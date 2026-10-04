/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-industrial — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbIndustrial: BilingualConcept = {
  "meta": {
    "id": "rb-industrial",
    "module": "robotics",
    "phase": 1,
    "order": 3,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "الروبوت الصناعي (Unimate)",
    "tagline": "ذراع غيّرت خطوط الإنتاج عام 1961",
    "overview": [
      "في فجر الستينيات كانت مهمة «السباكة تحت الضغط» (Die Casting) من أخطر وظائف مصانع السيارات: عامل يقف بجوار ماكينة تقذف معدنًا مصهورًا ليلتقط القطعة الساخنة بملقط وينقلها لتبريدها — حروق وأبخرة وإصابات يومية لا تنتهي. هناك بالضبط وُلدت فكرة جورج ديفول (George Devol) وجوزيف إنجلبرغر (Joseph Engelberger): ذراع مبرمجة تتولى المهمة كاملة. سمّياها Unimate — «الرفيق الشامل» — وفي عام 1961 بدأت العمل فعليًا في مصنع Ternstedt التابع لجنرال موتورز في نيوجيرسي.",
      "ميكانيكيًا كانت Unimate ذراعًا مفصلية من ثلاث درجات دوران رئيسية: كتف يلف الذراع كلها، ومرفق يمدّ الوصول، ورسغ يوجّه القابض نحو القطعة — سلسلة حركة أمامية (Forward Kinematics) تعمل بمحركات هيدروليكية تعصر كل مفصل. تُبرمَج الذراع بتعليمها المواضع يدويًا مرة واحدة، ثم تعيد إنتاج المسار بدقة تكرار تقارب نصف عُشر البوصة، ساعة بعد ساعة، دون تعب ولا خوف من المعدن المصهور. أول مهمة كلفت بها في التاريخ: رفع قطع سباكة ساخنة وإدخالها في براد — العمل الذي رفضه البشر بحق.",
      "أثر Unimate تجاوز بكثير ماكينة واحدة أنيقة: ذراع واحدة عملت بدل ثلاث ورديات بشرية كاملة، فاسترد المصنع ثمنها خلال عامين، ثم انتشرت نسخها في مصانع فورد وغيره حتى صارت «الذراع الصناعية» هي الصورة النمطية للروبوت لعقود قادمة. كما رسّخت درسًا هندسيًا لا يزال يحكم الصناعة: الروبوت الناجح لا يحاكي الإنسان شكلًا، بل يحل مشكلة اقتصادية واضحة — دقة متكررة وخطر مزال وتكلفة محسوبة."
    ],
    "analogy": {
      "title": "السبّاك الماهر في المطبخ",
      "text": "تخيَّلوا سبّاكًا ماهرًا يعرف كل زاوية في المطبخ: لا يحتاج أن يفكر كل مرة في مكان الصنبور — يده تمتد إلى الموضع نفسه بدقة مرة بعد مرة. لكن السبّاك البشري يتعب في اليوم المئة، والذراع الصناعية لا تتعب في اليوم العاشر ألف. هذا هو جوهر Unimate: حركة مُتقنة، مُعادة بلا نهاية، في الموضع نفسه بالمليمتر."
    },
    "keyTerms": [
      {
        "term": "Die Casting",
        "ar": "السباكة تحت الضغط",
        "definition": "صب المعدن المصهور في قوالب تحت ضغط عالٍ — المهمة الخطيرة الأولى للذراع."
      },
      {
        "term": "Forward Kinematics",
        "ar": "الحركة الأمامية",
        "definition": "حساب موضع القابض من زوايا المفاصل: كل مفصل يدور في إطار المفصل الذي قبله."
      },
      {
        "term": "Repeatability",
        "ar": "دقة التكرار",
        "definition": "قدرة الذراع على العودة إلى الموضع ذاته مرة بعد مرة — مقياسها البوصة أو المليمتر."
      },
      {
        "term": "End Effector",
        "ar": "القابض",
        "definition": "الأداة في طرف الذراع: ملقط، ممتص، لحّام أو بخاخ — «يد» الروبوت."
      },
      {
        "term": "Teach Mode",
        "ar": "وضع التعليم",
        "definition": "برمجة الذراع بتحريكها يدويًا عبر المواضع المطلوبة مرة واحدة لتحفظها."
      },
      {
        "term": "Shift",
        "ar": "الوردية",
        "definition": "دوام عمل كامل؛ ذراع واحدة عملت بدل ثلاث ورديات — الحساب الاقتصادي الأول."
      }
    ],
    "realWorld": [
      "زر «التوقف الطارئ» الأحمر الذي تتوقعه على كل ماكينة صناعية اليوم دخل الثقافة المصنعية مع جيل Unimate الأول — سلامةُ العامل شرطٌ لا رجعة فيه.",
      "إنجلبرغر — «أبو الروبوتات الصناعية» — رأى في الذراع مستقبلًا فأسس شركة Unimation عام 1962، أول شركة روبوتات في التاريخ، وباع أول ذراع بأقل من كلفة سيارة واحدة.",
      "اليوم يتجاوز عدد الروبوتات الصناعية العاملة في مصانع العالم أربعة ملايين ذراع، وما زالت المهام الثلاث الأولى — اللحام والرش والنقل — هي الأشهر منذ عهد Unimate."
    ]
  },
  "en": {
    "title": "The Industrial Robot (Unimate)",
    "tagline": "The arm that changed production lines in 1961",
    "overview": [
      "In the early 1960s, die casting ranked among car manufacturing's most dangerous jobs: a worker stood beside a machine hurling molten metal, picking the hot casting with tongs and ferrying it to cooling — daily burns, fumes and injuries without end. There precisely was born the idea of George Devol and Joseph Engelberger: a programmed arm to take over the whole task. They named it Unimate — the universal companion — and in 1961 it started real work at GM's Ternstedt plant in New Jersey.",
      "Mechanically, Unimate was an articulated arm with three principal revolute joints: a shoulder rotating the whole arm, an elbow extending reach, and a wrist aiming the gripper at the part — a forward-kinematics chain driven by hydraulic muscles squeezing every joint. The arm was programmed once by physically teaching it positions, then reproduced the path with repeatability within a tenth of an inch, hour after hour, never tiring and never fearing molten metal. Its first assignment in history: lifting hot die castings and dipping them in a quench tank — work humans had every right to refuse.",
      "Unimate's impact far exceeded one elegant machine: a single arm replaced three full human shifts, the plant recouped its cost within two years, and copies spread through Ford and beyond until the industrial arm became the very stereotype of a robot for decades. It also cemented an engineering lesson that still governs the industry: the successful robot doesn't mimic the human shape — it solves a clear economic problem with repeatable precision, removed danger and calculated cost."
    ],
    "analogy": {
      "title": "The master plumber in the kitchen",
      "text": "Picture a master plumber who knows every corner of the kitchen: he needn't think where the faucet is — his hand reaches the same spot precisely, time after time. But a human plumber tires on the hundredth day, while the industrial arm doesn't tire on the ten-thousandth. That is Unimate's essence: a mastered motion, repeated endlessly, in the same position to the millimeter."
    },
    "keyTerms": [
      {
        "term": "Die Casting",
        "ar": "Die casting",
        "definition": "Injecting molten metal into molds under high pressure — the arm's first hazardous task."
      },
      {
        "term": "Forward Kinematics",
        "ar": "Forward kinematics",
        "definition": "Computing the gripper's pose from joint angles: each joint rotates in its parent's frame."
      },
      {
        "term": "Repeatability",
        "ar": "Repeatability",
        "definition": "The arm's ability to return to the same position time after time — measured in inches or millimeters."
      },
      {
        "term": "End Effector",
        "ar": "End effector",
        "definition": "The tool at the arm's tip: gripper, suction cup, welder or sprayer — the robot's \"hand\"."
      },
      {
        "term": "Teach Mode",
        "ar": "Teach mode",
        "definition": "Programming the arm by manually guiding it through desired positions once, which it then memorizes."
      },
      {
        "term": "Shift",
        "ar": "Shift",
        "definition": "A full work rotation; one arm replaced three shifts — the first economic calculation."
      }
    ],
    "realWorld": [
      "The red emergency-stop button you expect on every industrial machine today entered factory culture with the first Unimate generation — worker safety became non-negotiable.",
      "Engelberger — the father of industrial robotics — saw the arm's future and founded Unimation in 1962, history's first robotics company, selling the first arm for less than a car's cost.",
      "Industrial robots in the world's factories now exceed four million arms, and the three original tasks — welding, spraying, transfer — remain the most common since Unimate's era."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "context",
        "title": "خط الإنتاج، 1961",
        "narration": "هنا مصنع Ternstedt التابع لجنرال موتورز: على اليسار ماكينة السباكة التي تقذف القطع المعدنية الساخنة، وعلى اليمين حزام الإخراج. بينهما تقف الذراع التي غيرت التاريخ — Unimate.",
        "duration": 11
      },
      {
        "id": "anatomy",
        "title": "تشريح الذراع",
        "narration": "الذراع سلسلة مفاصل مترابطة: الكتف رقم 1 يلف الذراع كلها، المرفق رقم 2 يمدّ الوصول ويقرّبه، الرسغ رقم 3 يوجّه القابض بدقة. لاحظوا المحاور الدوّارة الثابتة فوق المفاصل — كل دوران يحدث حول مركزها الحقيقي.",
        "duration": 12
      },
      {
        "id": "cycle",
        "title": "دورة الالتقاط والوضع",
        "narration": "اسحبوا شريط التقدم وشاهدوا الدورة كاملة: استعداد ← الوصول إلى القطعة على الماكينة ← إغلاق القابض ← الرفع والنقل عبر القوس ← الفتح فوق الحزام ← العودة. القطعة تسافر مع القابض — «الحمولة تركب السلسلة» — حتى لحظة الإفلات.",
        "duration": 14
      },
      {
        "id": "why",
        "title": "لماذا نجحت؟",
        "narration": "ثلاثة أرقام تروي القصة: تكرار موضع بنصف عُشر البوصة مهما تكررت الحركة، وتشغيل متواصل لا يعرف الورديات ولا العطل، وصفر إصابات في أخطر مهمة بالمصنع. دقة لا تتعب ولا تخاف.",
        "duration": 11
      },
      {
        "id": "impact",
        "title": "الأثر الاقتصادي",
        "narration": "ذراع واحدة عملت بدل ثلاث ورديات كاملة، فاسترد المصنع ثمنها في عامين فقط. ثم انتشرت النسخ في كل مصنع تقريبًا — الأعمدة أمامكم تمثل منحنى الانتشار — حتى صارت الذراع الصناعية أيقونة الروبوت لعقود.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "context",
        "title": "The production line, 1961",
        "narration": "Here is GM's Ternstedt plant: on the left, the die-cast machine hurling hot metal castings; on the right, the output belt. Between them stands the arm that changed history — Unimate.",
        "duration": 11
      },
      {
        "id": "anatomy",
        "title": "Anatomy of the arm",
        "narration": "The arm is a chain of linked joints: shoulder number 1 rotates the whole arm, elbow number 2 extends and folds the reach, wrist number 3 aims the gripper precisely. Note the numbered bearings fixed above each joint — every rotation happens about its true pivot.",
        "duration": 12
      },
      {
        "id": "cycle",
        "title": "The pick-and-place cycle",
        "narration": "Drag the progress bar and watch the full cycle: home → reach the part on the machine → close the gripper → lift and swing across the arc → open above the belt → return. The part travels with the gripper — the payload rides the chain — until the moment of release.",
        "duration": 14
      },
      {
        "id": "why",
        "title": "Why it worked",
        "narration": "Three numbers tell the story: positional repeatability within a tenth of an inch no matter how often it repeats; continuous operation that knows no shifts and no fatigue; zero injuries in the plant's most dangerous task. Precision that never tires and never fears.",
        "duration": 11
      },
      {
        "id": "impact",
        "title": "Economic impact",
        "narration": "One arm replaced three full shifts, and the plant recouped its cost in barely two years. Copies then spread to virtually every factory — the bars before you sketch the adoption curve — until the industrial arm became the icon of robotics for decades.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "الذراع ثلاثية المفاصل تنفذ دورة الالتقاط والنقل والإفلات والعودة إلى الاستعداد",
    "en": "The three-joint arm running pick, swing, release and return endlessly"
  }
};
