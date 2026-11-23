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
        "narration": "الفكرة: الشرط سؤال يُقيَّم إلى قيمة ⁦bool⁩ واحدة، صادقة أو كاذبة، والبرنامج يختار طريقه بناءً عليها. على المسرح مصباح السؤال ⁦score >= 90⁩ يومض أخضر ثم أحمر، ثم يتفرع المسار إلى ذراعين ⁦True⁩ و⁦False⁩ ويستقر على ⁦True⁩، مع عبارة «الجواب ⁦bool⁩ — لا ثالث له». مثال بالأرقام: إذا كانت ⁦score⁩ تساوي 95 فإن ⁦95 >= 90⁩ يعطي ⁦True⁩، وإذا كانت 85 فإن ⁦85 >= 90⁩ يعطي ⁦False⁩. خطأ شائع: يظن مبتدئٌ أن الشرط قد يعيد شيئًا ثالثًا غير الصدق والكذب، والصحيح أنه يُقيَّم إلى قيمة واحدة من اثنتين هي ⁦True⁩ أو ⁦False⁩، ولا ثالث لهما. في الواقع: كل شرط في بايثون، مهما طال، ينتهي إلى جواب واحد من اثنين يحدد الكتلة التي تُنفَّذ.",
        "duration": 10
      },
      {
        "id": "if-else",
        "title": "فرعان لا ثالث لهما",
        "narration": "الفكرة: ⁦if⁩ و⁦else⁩ فرعان لا ثالث لهما، ينفَّذ أحدهما فقط ويُقفز فوق الآخر. على المسرح السطر ⁦if score >= 90:⁩ وتحته ⁦grade = \"ممتاز\"⁩، ثم ⁦else:⁩ وتحته ⁦grade = \"جيد\"⁩، فتعبر نقطة التنفيذ فرع ⁦if⁩ وتستقر القيمة ⁦\"ممتاز\"⁩ في خانة ⁦grade⁩، بينما يخفت فرع ⁦else⁩ تحت شريط «قُفز فوقه». مثال بالأرقام: من فرعين يُنفَّذ 1 ويُقفز فوق 1، فمع ⁦score⁩ تساوي 95 تصير ⁦grade⁩ تساوي ⁦\"ممتاز\"⁩. خطأ شائع: يظن مبتدئٌ أن ⁦else⁩ تحتاج شرطًا مثل ⁦else score < 90:⁩، والصحيح أن ⁦else⁩ تُكتب وحدها بنقطتين لأنها تلتقط كل ما لم يصدق عليه ⁦if⁩. في الواقع: الإزاحة تحت ⁦if⁩ هي ما يحدد الأسطر التابعة للفرع، فنسيانها يرفع ⁦IndentationError⁩.",
        "duration": 11
      },
      {
        "id": "elif-chain",
        "title": "سلسلة الفحوص",
        "narration": "الفكرة: سلسلة ⁦if⁩ ثم ⁦elif⁩ ثم ⁦else⁩ تُفحص بالترتيب، وأول شرط يصدق وحده يُنفَّذ ثم تُترك بقية السلسلة. على المسرح البوابة ⁦if score >= 90:⁩ ترفض بعلامة خطأ، ثم ⁦elif score >= 80:⁩ تقبل بعلامة صح فيعمل السطر ⁦grade = \"جيد\"⁩، وبوابة ⁦else:⁩ باهتة مع عبارة «ما بعدها لا يُقرأ أصلًا». مثال بالأرقام: مع ⁦score⁩ تساوي 85 يفشل الفحص الأول لأن 85 أقل من 90، ويصدق الثاني لأن 85 لا تقل عن 80، فتصير ⁦grade⁩ تساوي ⁦\"جيد\"⁩ بعد فحصين من 3. خطأ شائع: يظن مبتدئٌ أن ترتيب الشروط لا يهم، والصحيح أن وضع ⁦score >= 80⁩ أولًا يجعل الدرجة 95 تأخذ ⁦\"جيد\"⁩ ولا تصل إلى ⁦\"ممتاز\"⁩ أبدًا. في الواقع: تحويل العلامة إلى تقدير في أنظمة المدارس يُكتب عادة سلسلةَ ⁦elif⁩ من الأعلى إلى الأدنى.",
        "duration": 12
      },
      {
        "id": "nesting",
        "title": "شرط داخل شرط",
        "narration": "الفكرة: يمكن وضع شرط داخل شرط، والإزاحة الأعمق تفتح كتلة أعمق لا يُدخل إليها إلا إذا صدق الشرط الخارجي أولًا. على المسرح ⁦if logged_in:⁩ وتحته بإزاحة أعمق ⁦if score >= 90:⁩ ثم ⁦badge = \"نجم\"⁩، وفي فرع ⁦else:⁩ السطر ⁦badge = \"لا شيء\"⁩، فتهبط النقطة مستوى مستوى وتستقر ⁦\"نجم\"⁩ في خانة ⁦badge⁩ ثم تصعد مع عبارة «عاد صعودًا: الكتلة أُغلقت». مثال بالأرقام: مستويان من الإزاحة، فإذا كانت ⁦logged_in⁩ تساوي ⁦True⁩ و⁦score⁩ تساوي 95 صدق الشرطان معًا وصارت ⁦badge⁩ تساوي ⁦\"نجم\"⁩. خطأ شائع: يظن مبتدئٌ أن الشرطين يُقيَّمان دفعة واحدة معًا، والصحيح أن الشرط الداخلي لا يُسأل إلا بعد صدق الشرط الخارجي أولًا. في الواقع: التطبيقات تتحقق أولًا من تسجيل الدخول ثم من الصلاحية، وهذا شرط داخل شرط بالضبط.",
        "duration": 12
      },
      {
        "id": "ternary",
        "title": "اختيار في سطر",
        "narration": "الفكرة: التعبير الثلاثي يختار بين قيمتين في سطر واحد: القيمة الأولى إن صدق الشرط، والثانية إن كذب. على المسرح السطر ⁦label = \"ناجح\" if score >= 60 else \"راسب\"⁩، فينقلب المرحّل إلى الفرع الصادق وتُختم ⁦\"ناجح\"⁩ في خانة ⁦label⁩. مثال بالأرقام: مع ⁦score⁩ تساوي 72 يعطي السطر ⁦\"ناجح\"⁩، ومع 40 يعطي ⁦\"راسب\"⁩. خطأ شائع: يظن مبتدئٌ أن الترتيب يشبه لغات أخرى فيكتب الشرط أولًا، والصحيح في بايثون أن القيمة الصادقة تأتي أولًا ثم ⁦if⁩ ثم الشرط ثم ⁦else⁩. في الواقع: هذا السطر يناسب الاختيارات البسيطة، أما المنطق الطويل فيبقى أوضح في كتلة ⁦if⁩ كاملة. سؤال سريع: ما قيمة ⁦label⁩ إذا كانت ⁦score⁩ تساوي 60؟ أ) ⁦\"راسب\"⁩ ب) ⁦\"ناجح\"⁩ ج) ⁦None⁩. الجواب: ب — الشرط ⁦60 >= 60⁩ صادق، فتُختار القيمة الأولى ⁦\"ناجح\"⁩.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "fork",
        "title": "The question fork",
        "narration": "The idea: A condition is a question that evaluates to a single bool, true or false, and the program picks its path from it. On stage the question lamp score >= 90 flashes green and then red, then the path forks into the arms True and False and settles on True, with the words \"the answer is bool — no third\". Worked example: if score is 95 then 95 >= 90 gives True, and if it is 85 then 85 >= 90 gives False. Common mistake: Beginners think a condition may yield something other than true or false — in truth it evaluates to exactly one of two values, True or False, with no third. In real life: every condition in Python, however long, ends in one answer out of two that decides which block runs.",
        "duration": 10
      },
      {
        "id": "if-else",
        "title": "Two branches, no third",
        "narration": "The idea: if and else are two branches with no third — exactly one runs and the other is skipped. On stage the line if score >= 90: with grade = \"ممتاز\" under it, then else: with grade = \"جيد\" under it; the execution dot crosses the if branch and the value \"ممتاز\" lands in the grade box, while the else branch dims under a \"skipped\" ribbon. Worked example: of 2 branches 1 runs and 1 is skipped, so with score equal to 95 grade becomes \"ممتاز\". Common mistake: Beginners think else needs a condition such as else score < 90: — in truth else stands alone with a colon, because it catches everything the if did not. In real life: the indentation under if is what decides which lines belong to the branch, and forgetting it raises IndentationError.",
        "duration": 11
      },
      {
        "id": "elif-chain",
        "title": "The chain of checks",
        "narration": "The idea: An if, then elif, then else chain is checked in order, and the first check that holds alone runs; the rest of the chain is left. On stage the gate if score >= 90: rejects with a cross, then elif score >= 80: accepts with a check and the line grade = \"جيد\" runs, while the else: gate stays dim with the words \"nothing past it is even read\". Worked example: with score equal to 85 the first check fails because 85 is below 90, and the second holds because 85 is not below 80, so grade becomes \"جيد\" after 2 checks out of 3. Common mistake: Beginners think the order of checks does not matter — in truth putting score >= 80 first makes a 95 get \"جيد\" and never reach \"ممتاز\". In real life: turning a mark into a grade in school systems is usually written as an elif chain from highest to lowest.",
        "duration": 12
      },
      {
        "id": "nesting",
        "title": "A condition within a condition",
        "narration": "The idea: A condition can sit inside a condition, and deeper indentation opens a deeper block that is entered only if the outer condition holds first. On stage if logged_in: has, one level deeper, if score >= 90: and then badge = \"نجم\", with badge = \"لا شيء\" in the else: branch; the dot descends level by level, \"نجم\" lands in the badge box, and the dot climbs back up with the words \"climbs back up: the block closed\". Worked example: 2 levels of indentation, so if logged_in is True and score is 95 both conditions hold and badge becomes \"نجم\". Common mistake: Beginners think both conditions are evaluated together at once — in truth the inner one is asked only after the outer one holds first. In real life: apps check the login first and the permission second, which is exactly a condition inside a condition.",
        "duration": 12
      },
      {
        "id": "ternary",
        "title": "Choosing in one line",
        "narration": "The idea: The ternary expression picks between two values in one line — the first if the condition holds, the second if it does not. On stage the line label = \"ناجح\" if score >= 60 else \"راسب\" runs, the relay flips to the true branch, and \"ناجح\" stamps into the label box. Worked example: with score equal to 72 the line gives \"ناجح\", and with 40 it gives \"راسب\". Common mistake: Beginners think the order follows other languages and write the condition first — in truth in Python the true value comes first, then if, then the condition, then else. In real life: this line suits simple choices, while long logic stays clearer in a full if block. Quick check: what is label when score equals 60? a) \"راسب\" b) \"ناجح\" c) None. Answer: b — the condition 60 >= 60 holds, so the first value \"ناجح\" is chosen.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مصباح الشرط يضيء فتُنفَّذ كتلة if المتزاحة، ثم ينطفئ فتتبادل معها كتلة else",
    "en": "The condition lamp lights and the indented if block runs, then it dims and the else block takes its turn"
  },
  "motionIdeas": [
    {
      "id": "failed-test-flash",
      "ar": "إطار شرط if يومض أحمر مرة واحدة حين يُقيَّم خطأ — البوابة تبقى مغلقة",
      "en": "the if test's frame flashes red once when it evaluates False — the gate stays shut",
      "steps": []
    }
  ]
};
