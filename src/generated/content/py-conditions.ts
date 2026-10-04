/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-conditions — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyConditions: BilingualConcept = {
  "meta": {
    "id": "py-conditions",
    "module": "python",
    "phase": 2,
    "order": 1,
    "minutes": 7,
    "difficulty": 1
  },
  "ar": {
    "title": "الشروط",
    "tagline": "if و elif و else — مفترق الطرق",
    "overview": [
      "البرامج لا تسير في خط مستقيم؛ إنها تقف عند مفترقات وتسأل ثم تختار. جملة الشرط if تُقيِّم تعبيرًا: إن كان صادقًا نفّذت الكتلة التي تحتها، وإن كان كاذبًا قفزتها. والبديل else يلتقط ما لم يلتقطه الشرط، بينما elif تفتح فحوصًا إضافية بينهما: تُفحص السلسلة من الأعلى إلى الأسفل، وأول شرط يصدق يُنفَّذ وحده وتُهمل البقية كلها — فرع واحد لا أكثر في كل مرة.",
      "وأغرب ما يفاجئ القادمين من لغات أخرى أن المسافة البادئة ليست زينة بل قانون: النقطتان الرأسيتان تفتتحان الكتلة، وما ينزاح يمينًا تحتهما ينتمي إليها، وما يعود إلى العمود السابق يغلقها. لا أقواس معقوفة ولا كلمة end — الشكل هو المعنى. ولهذا يأتي التداخل بحرية: شرط داخل شرط بمستوى إزاحة أعمق، يفحص بايثون الفرع الخارجي أولًا ثم لا يدخل الداخلي إلا إذا فُتح بابه.",
      "وللحالات الخفيفة صيغة من سطر واحد: التعبير الشرطي (Ternary Expression) يكتب القيمة الأولى إن صدق الشرط والثانية إن كذب. هذه الصيغة ليست جملة بل تعبير ينتج قيمة، فتصلح حيث لا تصلح الجمل: داخل الإسناد، وداخل الطباعة، بل داخل f-string. الشرط هنا أداة اختيار بين قيمتين، لا مسار كامل للبرنامج."
    ],
    "analogy": {
      "title": "إشارة المرور عند المفترق",
      "text": "تقفون بالإشارة فتُفحص الألوان بالترتيب: أخضر؟ انطلقوا. أصفر؟ تريثوا. لا هذا ولا ذاك؟ إذًا أحمر والوقوف — هذا هو if ثم elif ثم else. ولا يمكن أن يضيء لونان معًا: فرع واحد فقط يُنفَّذ مهما تعددت الفحوص. وأما المسافة البادئة فمثل خطوط المسار: كل ما يخص الضوء الأخضر يبقى داخل حدوده، ومن تجاوز الخط خرج من الكتلة."
    },
    "keyTerms": [
      {
        "term": "if",
        "ar": "جملة الشرط",
        "definition": "تُقيِّم تعبيرًا وتنفّذ كتلته إن كان صادقًا."
      },
      {
        "term": "elif",
        "ar": "الفرع الإضافي",
        "definition": "فحص إضافي بعد if يُقرأ فقط إن فشل كل ما قبله."
      },
      {
        "term": "else",
        "ar": "البديل",
        "definition": "الفرع الأخير الذي يلتقط كل الحالات التي فشلت قبلها."
      },
      {
        "term": "Indentation",
        "ar": "المسافة البادئة",
        "definition": "الإزاحة إلى الداخل التي تحدد حدود الكتلة؛ قانون نحوي لا تنسيق."
      },
      {
        "term": "Block",
        "ar": "الكتلة",
        "definition": "الأسطر المتزاحة تحت الشرط نفسه وتُنفَّذ معًا عند صدقه."
      },
      {
        "term": "Ternary Expression",
        "ar": "التعبير الشرطي",
        "definition": "صيغة سطر واحد تختار بين قيمتين: الأولى إن صدق الشرط والثانية إن كذب."
      }
    ],
    "realWorld": [
      "دليل بايثون الرسمي PEP 8 يفرض 4 مسافات للمستوى الواحد ويحظر خلط الجدولة بالمسافات — والمفسِّر نفسه يرمي TabError عند هذا الخلط.",
      "لم يعرف بايثون صيغة التعبير الشرطي إلا في الإصدار 2.5 عام 2005 عبر PEP 308؛ وقبل ذلك كان المطورون يلجؤون إلى حيل and/or لاختيار قيمة في سطر واحد.",
      "الكلمة elif من ابتكار بايثون وحده؛ اللغات الأخرى تكتب else if أو elseif كلمتين منفصلتين — ومصمم اللغة جيدو فان روسوم آثر الاختصار منذ الإصدار الأول."
    ]
  },
  "en": {
    "title": "Conditions",
    "tagline": "if, elif, else — the crossroads",
    "overview": [
      "Programs never walk a straight line; they stop at forks, ask a question, then choose. The if statement evaluates an expression: if it's true, the block beneath it runs; if false, it's skipped over. The else alternative catches whatever if didn't, while elif opens extra checks in between: the chain is examined top to bottom, and the first condition that proves true runs — alone — while all the rest are ignored. One branch, never more, each time through.",
      "What startles arrivals from other languages is that indentation isn't decoration but law: the colon opens the block, whatever shifts right beneath it belongs to it, and the first line returning to the previous column closes it. No braces, no end keyword — shape is meaning. Which is why nesting comes free: a condition inside a condition at one deeper indent level, with Python checking the outer branch first and entering the inner one only if its door opens.",
      "For lightweight cases there's a one-line form: the conditional expression (ternary) writes the first value when the condition is true and the second when false. This form isn't a statement but an expression producing a value, so it fits where statements can't: inside assignment, inside printing, even inside an f-string. Here the condition is a chooser between two values, not a whole program path."
    ],
    "analogy": {
      "title": "The traffic light at the crossing",
      "text": "You pull up to the signal and the colors are checked in order: green? Go. Yellow? Hold back. Neither? Then red, and stop — that's if, then elif, then else. And two lights can never glow at once: exactly one branch runs no matter how many checks exist. As for indentation, think of lane markings: everything belonging to the green light stays inside its boundary, and whoever crosses the line has left the block."
    },
    "keyTerms": [
      {
        "term": "if",
        "ar": "if statement",
        "definition": "Evaluates an expression and runs its block when the expression is true."
      },
      {
        "term": "elif",
        "ar": "elif",
        "definition": "An extra check after if, read only when everything before it failed."
      },
      {
        "term": "else",
        "ar": "else",
        "definition": "The final branch catching every case the prior checks missed."
      },
      {
        "term": "Indentation",
        "ar": "Indentation",
        "definition": "The inward shift marking a block's boundaries — syntax, not formatting."
      },
      {
        "term": "Block",
        "ar": "Block",
        "definition": "The indented lines under one condition, executed together when it holds."
      },
      {
        "term": "Ternary Expression",
        "ar": "Conditional expression",
        "definition": "A one-line form choosing between two values: the first if true, the second if false."
      }
    ],
    "realWorld": [
      "Python's official style guide PEP 8 mandates 4 spaces per level and forbids mixing tabs with spaces — and the interpreter itself raises TabError on such mixing.",
      "Python had no conditional expression until version 2.5 in 2005 via PEP 308; before then developers resorted to and/or tricks for one-line value choosing.",
      "The keyword elif is a Python invention; other languages write else if or elseif as two words — designer Guido van Rossum chose the abbreviation from the very first release."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "fork",
        "title": "مفترق السؤال",
        "narration": "أمامكم مفترق: شرط score >= 90 معلَّق فوقه كمصباح. المصباح يُقيَّم الآن: صادق أم كاذب؟ الجواب bool لا ثالث له — وعليه وحده يتقرر الطريق.",
        "duration": 10
      },
      {
        "id": "if-else",
        "title": "فرعان لا ثالث لهما",
        "narration": "المصباح أضاء: الكتلة المتزاحة تحت if تُنفَّذ الآن سطرًا سطرًا، ثم يقفز البرنامج فوق else كأنها غير موجودة. ولو بقي المصباح مطفأً لانعكس المشهد: قفزة فوق كتلة if وهبوط داخل كتلة else.",
        "duration": 11
      },
      {
        "id": "elif-chain",
        "title": "سلسلة الفحوص",
        "narration": "ثلاث لافتات معلقة بالترتيب: if ثم elif ثم else. يُفحص الأول فيفشل، فالثاني فيصدق — فتُنفَّذ كتلته وحدها. ما بعد اللافتة الصادقة لا يُقرأ أصلًا، و else لا تدخل إلا إن أخفقت اللافتات كلها.",
        "duration": 12
      },
      {
        "id": "nesting",
        "title": "شرط داخل شرط",
        "narration": "الكتلة الخارجية مفتوحة الآن، وفي عمقها شرط داخلي بمستوى إزاحة أعمق. لاحظوا المسطرة على الحافة: ما بقي داخل المسافة بقي داخل الكتلة — الإزاحة هي التي تحدد الانتماء، لا الأقواس ولا الكلمات.",
        "duration": 12
      },
      {
        "id": "ternary",
        "title": "اختيار في سطر",
        "narration": "سطر واحد يتقلب أمامكم: label = \"ممتاز\" if grade >= 90 else \"جيد\" — كلمتا if و else داخل التعبير نفسه. المصباح يتبدل بين صادق وكاذب، والقيمة المكتوبة في الصندوق تتبدل معه.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "fork",
        "title": "The question fork",
        "narration": "A fork stands before you: the condition score >= 90 hangs above it like a lamp. The lamp is being evaluated right now: true or false? The answer is a bool, nothing else — and on it alone the path is decided.",
        "duration": 10
      },
      {
        "id": "if-else",
        "title": "Two branches, no third",
        "narration": "The lamp lit: the indented block under if is executing line by line, then the program leaps over else as if it weren't there. Had the lamp stayed dark, the scene would mirror itself: a jump over if's block and a descent into else's.",
        "duration": 11
      },
      {
        "id": "elif-chain",
        "title": "The chain of checks",
        "narration": "Three signs hang in order: if, then elif, then else. The first is tested and fails; the second proves true — and its block alone runs. Nothing past the winning sign is even read, and else enters only when every sign has failed.",
        "duration": 12
      },
      {
        "id": "nesting",
        "title": "A condition within a condition",
        "narration": "The outer block is open now, and deep inside it sits an inner condition at one deeper indent level. Watch the ruler on the edge: what stays within the indent stays within the block — membership is decided by alignment, not braces or keywords.",
        "duration": 12
      },
      {
        "id": "ternary",
        "title": "Choosing in one line",
        "narration": "One line is flipping before you: label = \"excellent\" if grade >= 90 else \"good\" — the words if and else live inside the expression itself. The lamp toggles between true and false, and the value written into the box toggles with it.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مصباح الشرط يضيء فتُنفَّذ كتلة if المتزاحة، ثم ينطفئ فتتبادل معها كتلة else",
    "en": "The condition lamp lights and the indented if block runs, then it dims and the else block takes its turn"
  }
};
