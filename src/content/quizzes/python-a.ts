/* ============================================================
   CONTENT-PY-A — Quiz banks for the 7 Python concepts of
   batch A (py-types, py-operators, py-conditions, py-loops,
   py-functions, py-lists, py-dicts). Keyed by concept id.
   4–5 questions each: mcq + ordering + matching, bilingual,
   teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const PYTHON_A_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- py-types ---------------- */
  "py-types": [
    {
      id: "py-types-q1",
      conceptId: "py-types",
      type: "mcq",
      prompt: {
        ar: "أي عبارة صحيحة عن العدد الصحيح int في بايثون 3؟",
        en: "Which statement about Python 3's int is true?",
      },
      options: {
        ar: [
          "يمثل أعدادًا صحيحة بلا حد أعلى للحجم",
          "يُخزَّن دائمًا في 32 بت",
          "لا يمكن أن يكون سالبًا",
          "يتحوّل تلقائيًا إلى float في كل عملية",
        ],
        en: [
          "It represents integers with no upper size limit",
          "It is always stored in 32 bits",
          "It can never be negative",
          "It automatically becomes a float in every operation",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "التخزين الثابت في 32 بت يناقض أن العدد الصحيح غير محدود؛ 2 ** 1000 يعمل مباشرة بلا مكتبة، والفيضان بعد 64 بت شأن لغات أخرى ذات عرض ثابت.",
        "الشرح عن الحجم لا عن الإشارة: العدد الصحيح يشمل كل الأعداد، والسالبة منها أعداد صحيحة أيضًا.",
        "2 ** 1000 يعمل مباشرة ويبقى عددًا صحيحًا كما في الشرح، فالعمليات لا تحوّل int تلقائيًا إلى float.",
        ],
        en: [
        "",
        "A fixed 32-bit store contradicts the unbounded int: 2 ** 1000 works directly with no library, while fixed-width languages overflow past 64 bits.",
        "The teaching is about size, not sign — int represents all integers, and negative values are integers too.",
        "As the explanation shows, 2 ** 1000 works directly and stays an integer — operations don't turn int into float.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "أعداد بايثون الصحيحة غير محدودة: 2 ** 1000 يعمل مباشرة بلا أي مكتبة، بينما تفيض لغات كثيرة بعد 64 بت.",
        en: "Python's integers are unbounded: 2 ** 1000 works directly with no library, while many languages overflow past 64 bits.",
      },
    },
    {
      id: "py-types-q2",
      conceptId: "py-types",
      type: "mcq",
      prompt: {
        ar: "ما نتيجة التعبير 2 + \"3\"؟",
        en: "What does the expression 2 + \"3\" produce?",
      },
      options: {
        ar: ["5", "\"23\"", "TypeError", "23"],
        en: ["5", "\"23\"", "TypeError", "23"],
      },
      wrongWhy: {
        ar: [
        "الحصول على 5 يتطلب تحويل \"3\" إلى رقم بصمت، لكن الشرح ينفي ذلك: بايثون لا تجمع رقمًا مع نص دون تحويل صريح بـ int(\"3\").",
        "الدمج يحتاج طرفين نصين كما في \"2\" + \"3\"، لكن 2 هنا رقم لا نص، فلا يتكوّن \"23\".",
        "",
        "ضم القيمتين إلى 23 يحدث فقط في \"2\" + \"3\" لأن الطرفين نصان؛ أما رقم مع نص فمرفوض من البداية.",
        ],
        en: [
        "Reaching 5 would require silently converting \"3\" to a number; the explanation rules that out — Python won't add a number to text without explicit int(\"3\").",
        "That result needs both sides to be text, like \"2\" + \"3\"; here 2 is a number, so no \"23\" is ever built.",
        "",
        "Joining the digits into 23 happens only for \"2\" + \"3\" where both sides are strings; a number plus text is refused outright.",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "بايثون لا يجمع رقمًا مع نص: عليكم تحويلًا صريحًا بـ int(\"3\") أو str(2). أما \"2\" + \"3\" فتعطي \"23\" لأن الطرفين نصان.",
        en: "Python won't add a number to text: convert explicitly with int(\"3\") or str(2). But \"2\" + \"3\" gives \"23\" because both sides are strings.",
      },
    },
    {
      id: "py-types-q3",
      conceptId: "py-types",
      type: "mcq",
      prompt: {
        ar: "ما قيمة التعبير True + 3؟",
        en: "What is the value of True + 3?",
      },
      options: {
        ar: ["TypeError", "4", "True3", "1"],
        en: ["TypeError", "4", "True3", "1"],
      },
      wrongWhy: {
        ar: [
        "لا رفض هنا: bool من عائلة الأعداد، فتُحسب True بقيمة 1 ويُقبل الجمع.",
        "",
        "True هنا تساوي العدد 1، فيكون الجمع حسابيًا ويعيد قيمة int هي 4، فلا يلتصق True بـ 3.",
        "الرقم 1 هو قيمة True وحدها، والشرح يجمعها مع 3 فيكون الناتج 4 لا قيمة True فقط.",
        ],
        en: [
        "No rejection happens: bool belongs to the number family, so True counts as 1 and the addition is accepted.",
        "",
        "True counts as the number 1, so the addition is arithmetic and returns the int 4 — nothing glues True and 3 together.",
        "1 is just True's own value; the sum still adds 3, so the result lands on 4 rather than on True alone.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "bool من عائلة الأعداد: True يساوي 1 و False يساوي 0، فيقبل الجمع ويعيد قيمة int هي 4.",
        en: "bool belongs to the number family: True counts as 1 and False as 0, so addition works and returns the int 4.",
      },
    },
    {
      id: "py-types-q4",
      conceptId: "py-types",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا خطوات بايثون عند تنفيذ True + 3:",
        en: "Order Python's steps when executing True + 3:",
      },
      items: {
        ar: ["قراءة True كقيمة منطقية", "اعتبارها العدد 1 في سياق الحساب", "جمع 1 مع 3", "إرجاع النتيجة 4 من النوع int"],
        en: [
          "Read True as a boolean",
          "Treat it as the number 1 in arithmetic",
          "Add 1 to 3",
          "Return the result 4 as an int",
        ],
      },
      explanation: {
        ar: "التحويل الضمني محسوب: bool يشارك في الحساب كعدد، فيجري الجمع ثم تعاد النتيجة int — لكن هذا الباب لا يُفتح بين النص والرقم.",
        en: "Implicit conversion is deliberate: bool joins arithmetic as a number, the addition runs, and an int returns — but that door never opens between text and numbers.",
      },
    },
    {
      id: "py-types-q5",
      conceptId: "py-types",
      type: "matching",
      prompt: {
        ar: "طابقوا كل قيمة بنوعها:",
        en: "Match each value to its type:",
      },
      pairs: {
        ar: [
          { term: "42", def: "int" },
          { term: "3.14", def: "float" },
          { term: "\"مرحبا\"", def: "str" },
          { term: "True", def: "bool" },
        ],
        en: [
          { term: "42", def: "int" },
          { term: "3.14", def: "float" },
          { term: "\"hello\"", def: "str" },
          { term: "True", def: "bool" },
        ],
      },
      explanation: {
        ar: "كل قيمة تحمل نوعها: الصحيح بلا فاصلة int، وما فيه نقطة عشرية float، وما بين علامتي اقتباس str، وقيمتا الصواب والخطأ bool.",
        en: "Every value carries its type: whole numbers are int, values with a decimal point are float, quoted text is str, and true/false are bool.",
      },
    },
  ],

  /* ---------------- py-operators ---------------- */
  "py-operators": [
    {
      id: "py-operators-q1",
      conceptId: "py-operators",
      type: "mcq",
      prompt: {
        ar: "ما ناتج 7 // 2؟",
        en: "What is 7 // 2?",
      },
      options: {
        ar: ["3", "3.5", "4", "1"],
        en: ["3", "3.5", "4", "1"],
      },
      wrongWhy: {
        ar: [
        "",
        "هذا ناتج 7 / 2 وليس ناتج //؛ فالقسمة الصحيحة تُنزل الناتج إلى أقرب عدد صحيح بالأسفل بدل إبقاء 3.5 كما هي.",
        "الصعود إلى 4 يخالف القسمة الصحيحة //: فهي تُنزل الناتج إلى أقرب عدد صحيح بالأسفل، والعدد الصحيح أسفل 3.5 هو 3.",
        "العدد 1 يتجاوز أقرب عدد صحيح بالأسفل؛ فالقسمة الصحيحة // تتوقف عند 3 لا أبعد من ذلك.",
        ],
        en: [
        "",
        "That's the result of 7 / 2, not of // — floor division drops the result to the nearest whole number below instead of keeping 3.5 as is.",
        "Going up to 4 contradicts //: it drops the result to the nearest whole number below, and the whole below 3.5 is 3.",
        "1 skips past the nearest whole below; floor division // stops at 3, not further down.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "القسمة الصحيحة // تُنزل الناتج إلى أقرب عدد صحيح بالأسفل؛ النازل من 3.5 هو 3 — أما 7 / 2 فتعطي 3.5.",
        en: "Floor division // drops the result to the nearest whole number below; 3.5 drops to 3 — whereas 7 / 2 gives 3.5.",
      },
    },
    {
      id: "py-operators-q2",
      conceptId: "py-operators",
      type: "mcq",
      prompt: {
        ar: "ما ناتج 2 + 3 * 4؟",
        en: "What is 2 + 3 * 4?",
      },
      options: {
        ar: ["20", "24", "14", "10"],
        en: ["20", "24", "14", "10"],
      },
      wrongWhy: {
        ar: [
        "لا يتحقق 20 إلا بإحاطة 2 + 3 بين قوسين؛ والتعبير كما هو يحسب 3 * 4 = 12 أولًا.",
        "هنا ضُربت 2 في الناتج (2 * 12) بدل جمعها؛ والخطوات الحقيقية: 3 * 4 = 12 ثم 2 + 12 = 14.",
        "",
        "الزوج المضروب هنا خطأ (2 * 3 + 4)؛ الضرب أسبق من الجمع فيُحسب 3 * 4 = 12 أولًا ثم 2 + 12 = 14.",
        ],
        en: [
        "20 materializes only when 2 + 3 is wrapped in parentheses; the expression as written computes 3 * 4 = 12 first.",
        "Here the 2 was multiplied into the product (2 * 12) instead of added; the real steps are 3 * 4 = 12 then 2 + 12 = 14.",
        "",
        "The wrong pair got multiplied (2 * 3 + 4); multiplication outranks addition, so 3 * 4 = 12 runs first, then 2 + 12 = 14.",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "الضرب أسبق من الجمع: 3 * 4 = 12 أولًا ثم 2 + 12 = 14؛ وبإحاطة 2 + 3 بين قوسين تنقلب النتيجة إلى 20.",
        en: "Multiplication outranks addition: 3 * 4 = 12 first, then 2 + 12 = 14; wrap 2 + 3 in parentheses and the result flips to 20.",
      },
    },
    {
      id: "py-operators-q3",
      conceptId: "py-operators",
      type: "mcq",
      prompt: {
        ar: "ما ناتج 2 ** 10؟",
        en: "What is 2 ** 10?",
      },
      options: {
        ar: ["100", "512", "1024", "20"],
        en: ["100", "512", "1024", "20"],
      },
      wrongWhy: {
        ar: [
        "تبادلت القاعدة والأس مكانيهما: صار 10 هي القاعدة، لكن القاعدة هنا هي 2 تُضرب في نفسها عشر مرات لتصل إلى 1024.",
        "العدد 512 ينقصه ضربٌ واحد: عامل الأس ** يضرب القاعدة في نفسها المرات العشر كاملة لينتهي عند 1024.",
        "",
        "هذا يضرب العددين مباشرةً في بعضهما (2 ضرب 10)، لكن ** هو عامل الأس: القاعدة تُضرب في نفسها عشر مرات.",
        ],
        en: [
        "Base and exponent swapped places: 10 became the base, but the base here is 2, multiplied by itself ten times to reach 1024.",
        "512 falls one multiplication short: ** multiplies the base by itself the full ten times, ending at 1024.",
        "",
        "This multiplies the two numbers straight across (2 times 10), but ** is the power operator: the base multiplies itself ten times.",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "عامل الأس ** يضرب القاعدة في نفسها عشر مرات: 1024 — العدد نفسه الذي تُبنى عليه تسميات الذاكرة مثل الكيلوبايت.",
        en: "The power operator ** multiplies the base by itself ten times: 1024 — the same number behind memory names like the kilobyte.",
      },
    },
    {
      id: "py-operators-q4",
      conceptId: "py-operators",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا العوامل من الأعلى أسبقية إلى الأدنى:",
        en: "Order these operators from highest precedence to lowest:",
      },
      items: {
        ar: ["**", "*", "+", "or"],
        en: ["**", "*", "+", "or"],
      },
      explanation: {
        ar: "الأسبقية سلّم ثابت: الأس ثم الضرب والقسمة ثم الجمع والطرح، و or في القاع منطقيًا — والأقواس تتجاوز السلّم كله.",
        en: "Precedence is a fixed ladder: power, then multiply/divide, then add/subtract, with logical or at the bottom — and parentheses bypass the whole ladder.",
      },
    },
    {
      id: "py-operators-q5",
      conceptId: "py-operators",
      type: "matching",
      prompt: {
        ar: "طابقوا كل عامل بوصفه:",
        en: "Match each operator to its description:",
      },
      pairs: {
        ar: [
          { term: "/", def: "قسمة حقيقية تعيد float دائمًا" },
          { term: "//", def: "قسمة تنزل الناتج إلى الصحيح بالأسفل" },
          { term: "%", def: "يعيد باقي القسمة" },
          { term: "**", def: "يرفع القاعدة إلى أس" },
        ],
        en: [
          { term: "/", def: "True division, always returning a float" },
          { term: "//", def: "Division dropping the result to the whole below" },
          { term: "%", def: "Returns the remainder of division" },
          { term: "**", def: "Raises the base to a power" },
        ],
      },
      explanation: {
        ar: "عائلة القسمة رباعية: / حقيقية، و // نازلة، و % الباقي، و ** الأس — والخلط بينها أشهر أخطاء المبتدئين.",
        en: "The division family has four members: / true, // floor, % remainder, ** power — mixing them up is the classic beginner slip.",
      },
    },
  ],

  /* ---------------- py-conditions ---------------- */
  "py-conditions": [
    {
      id: "py-conditions-q1",
      conceptId: "py-conditions",
      type: "mcq",
      prompt: {
        ar: "ما الذي يحدد نهاية كتلة if في بايثون؟",
        en: "What marks the end of an if block in Python?",
      },
      options: {
        ar: ["عودة الأسطر إلى عمود الإزاحة الأقل", "قوس إغلاق }", "كلمة end", "سطر فارغ واحد"],
        en: [
          "Lines returning to the lesser indentation column",
          "A closing brace }",
          "The word end",
          "A single blank line",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "بايثون لا تستخدم الأقواس إطلاقًا؛ الإزاحة هي النحو، والكتلة تُغلق بعودة السطر إلى العمود السابق لا برمز.",
        "لا توجد كلمة end في بايثون؛ أول سطر يعود إلى العمود السابق هو ما يغلق الكتلة.",
        "السطر الفارغ لا يغيّر عمود الإزاحة، فالكتلة تبقى مفتوحة بعده.",
        ],
        en: [
        "",
        "Python uses no braces at all; indentation is the grammar, and the block closes when a line returns to the previous column.",
        "There is no end keyword — the first line back at the previous column is what closes the block.",
        "A blank line changes no indentation column, so the block stays open after it.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الإزاحة هي النحو: ما يتزحزح يمينًا تحت if ينتمي إليه، وأول سطر يعود إلى العمود السابق يغلق الكتلة — بلا أقواس ولا end.",
        en: "Indentation is the grammar: lines shifted right under if belong to it, and the first line back at the previous column closes the block — no braces, no end.",
      },
    },
    {
      id: "py-conditions-q2",
      conceptId: "py-conditions",
      type: "mcq",
      prompt: {
        ar: "عند score = 85 مع الفروع: if score >= 90 «ممتاز»، و elif score >= 80 «جيد جدًا»، و else «جيد» — ماذا يظهر؟",
        en: "With score = 85 and branches if score >= 90: \"excellent\", elif score >= 80: \"very good\", else: \"good\" — what prints?",
      },
      options: {
        ar: ["ممتاز", "جيد جدًا", "جيد", "لا شيء"],
        en: ["excellent", "very good", "good", "nothing"],
      },
      wrongWhy: {
        ar: [
        "الفحص الأول 85 >= 90 فاشل، فيُقفز فوق فرع «ممتاز» مباشرة.",
        "",
        "«جيد» نصّ فرع else، وهو لا يعمل إلا إذا فشل الفحص 85 >= 80 — وقد صادق.",
        "يُنفَّذ فرع واحد فقط في كل مرة، و85 >= 80 صادق فسيُطبع «جيد جدًا» حتمًا.",
        ],
        en: [
        "The first check 85 >= 90 fails, so the \"excellent\" branch is skipped right away.",
        "",
        "\"good\" is the else branch, which runs only if the check 85 >= 80 fails — and it holds.",
        "Exactly one branch runs each time, and 85 >= 80 holds, so \"very good\" is guaranteed to print.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الفحص من الأعلى: 85 >= 90 فاشل، ثم 85 >= 80 صادق فيُنفَّذ فرعه ويُقفز فوق البقية — فرع واحد فقط في كل مرة.",
        en: "Checking runs top-down: 85 >= 90 fails, then 85 >= 80 holds so its branch runs and the rest is skipped — exactly one branch each time.",
      },
    },
    {
      id: "py-conditions-q3",
      conceptId: "py-conditions",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا ما يفعله بايثون عند فحص سلسلة الشروط:",
        en: "Order what Python does when checking a condition chain:",
      },
      items: {
        ar: ["تقييم شرط if أولًا", "إن فشل انتقل إلى فحص elif التالي", "تنفيذ كتلة أول فرع صادق فقط", "ما بعد الفرع الصادق لا يُقرأ إطلاقًا"],
        en: [
          "Evaluate the if condition first",
          "If it fails, move to the next elif check",
          "Execute only the first true branch's block",
          "Anything after the winning branch is never read",
        ],
      },
      explanation: {
        ar: "السلسلة تُفحص من الأعلى إلى الأسفل: أول True يفوز ويُنفَّذ وحده، وما بعده لا يُقرأ أصلًا — و else بيت من لم يجد بيتًا.",
        en: "The chain is checked top to bottom: the first True wins and runs alone, nothing after it is even read — and else is home for the homeless.",
      },
    },
    {
      id: "py-conditions-q4",
      conceptId: "py-conditions",
      type: "matching",
      prompt: {
        ar: "طابقوا كل جزء بدوره:",
        en: "Match each part to its role:",
      },
      pairs: {
        ar: [
          { term: "if", def: "الفحص الأول في السلسلة" },
          { term: "elif", def: "فحص إضافي يُقرأ إن فشل ما قبله" },
          { term: "else", def: "البديل حين تفشل الفحوص كلها" },
          { term: "Indentation", def: "ما يحدد حدود كل كتلة — قانون نحوي" },
        ],
        en: [
          { term: "if", def: "The chain's first check" },
          { term: "elif", def: "An extra check read only if all before failed" },
          { term: "else", def: "The fallback when every check fails" },
          { term: "Indentation", def: "What defines each block's boundary — grammar, not style" },
        ],
      },
      explanation: {
        ar: "الأدوار متكاملة: if يفتتح، و elif يوسّع الفحوص، و else يلتقط البقية، والإزاحة تفصل الكتل — أربعة أركان لمفترق الطرق.",
        en: "The roles complete each other: if opens, elif extends the checks, else catches the rest, and indentation separates the blocks — four pillars of the crossroads.",
      },
    },
  ],

  /* ---------------- py-loops ---------------- */
  "py-loops": [
    {
      id: "py-loops-q1",
      conceptId: "py-loops",
      type: "mcq",
      prompt: {
        ar: "ما الأرقام التي يولّدها range(4)؟",
        en: "Which numbers does range(4) generate?",
      },
      options: {
        ar: ["0 و 1 و 2 و 3", "1 و 2 و 3 و 4", "0 و 1 و 2 و 3 و 4", "1 و 2 و 3"],
        en: ["0, 1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3, 4", "1, 2, 3"],
      },
      wrongWhy: {
        ar: [
        "",
        "هذا يُبقي حد التوقف 4 ويؤجّل البداية إلى 1، بينما range تبدأ من الصفر وتتوقف قبل الحد.",
        "خمس قيم تعني أن الحد 4 نفسه تسلّل، لكن حد التوقف مستثنى دائمًا كما في التقطيع تمامًا — أربع قيم فقط.",
        "البداية من 1 تُسقط الصفر فتترك ثلاث قيم، لكن range تبدأ من الصفر — وأول قيمها الأربع هو 0.",
        ],
        en: [
        "",
        "This keeps the stop bound 4 and delays the start to 1, while range starts at zero and stops before the bound.",
        "Five values means the bound 4 itself got in, but the stop bound is always excluded, exactly as in slicing — four values only.",
        "Starting at 1 drops zero and leaves three values, but range starts at zero — the first of its four values is 0.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "range تبدأ من الصفر وتتوقف قبل الحد: أربع قيم — حد التوقف مستثنى دائمًا، كما في التقطيع تمامًا.",
        en: "range starts at zero and stops before the bound: four values — the stop bound is always excluded, exactly as in slicing.",
      },
    },
    {
      id: "py-loops-q2",
      conceptId: "py-loops",
      type: "mcq",
      prompt: {
        ar: "ما الفرق بين break و continue؟",
        en: "What's the difference between break and continue?",
      },
      options: {
        ar: [
          "break ينهي الحلقة كلها، و continue يتخطى الدورة الحالية فقط",
          "العكس تمامًا",
          "كلاهما يوقف الحلقة نهائيًا",
          "لا فرق سوى الاسم",
        ],
        en: [
          "break ends the whole loop; continue skips only the current iteration",
          "Exactly the opposite",
          "Both end the loop for good",
          "No difference beyond the name",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "قلب الأدوار يجعل continue مُنهيًا للحلقة و break متخطيًا للدورة فقط — نقيض الخروج النهائي مقابل القفزة إلى الدورة التالية.",
        "الخروج النهائي خاص بـ break وحده؛ أما continue فلا ينهي شيئًا — إنه يقفز فوق الدورة الحالية إلى التالية.",
        "الفرق حقيقي: أحدهما يُنهي الحلقة كاملة، والآخر يرشّح فقط بتخطي دورة واحدة.",
        ],
        en: [
        "",
        "Swapping the roles would make continue terminate the loop and break merely skip — the reverse of a final exit versus a leap to the next iteration.",
        "Only break is a final exit; continue never ends anything — it leaps over the current iteration into the next one.",
        "The difference is real: one terminates the entire loop, the other just filters by skipping a single iteration.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "break خروج نهائي من الحلقة كاملة؛ و continue قفزة فوق الدورة الحالية إلى التالية — الأولى تُنهي والثانية تُرشّح.",
        en: "break is a final exit from the entire loop; continue leaps over the current iteration into the next — one terminates, the other filters.",
      },
    },
    {
      id: "py-loops-q3",
      conceptId: "py-loops",
      type: "mcq",
      prompt: {
        ar: "متى تُنفَّذ كتلة else الملحقة بحلقة؟",
        en: "When does a loop's else block run?",
      },
      options: {
        ar: ["إذا اكتملت الحلقة حتى آخرها دون break", "إذا انطلق break", "في كل دورة من دوراتها", "إذا كانت الحلقة فارغة أصلًا"],
        en: [
          "If the loop completes fully without break",
          "If break fires",
          "On every iteration",
          "If the loop is empty to begin with",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "break هو بالضبط ما يُلغي else: انطلاقه يعني أن الحلقة لم تكتمل دون كسر، فلا تُنفَّذ else.",
        "else ليست جزءًا من تكرارات الحلقة — إنها للنهاية، وتعمل فقط حين تكتمل الحلقة دون break.",
        "الفراغ ليس هو المُشغِّل — else مرتبطة بالاكتمال: يجب أن تنتهي الحلقة طبيعيًا دون break.",
        ],
        en: [
        "",
        "break is exactly what cancels else: firing it means the loop did not finish unbroken, so else is skipped.",
        "else is not part of the loop's repetitions — it belongs to the end, running only when the loop completes without break.",
        "Emptiness is not the trigger — else is tied to completion: the loop must end naturally without break.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "else مرتبطة بالاكتمال: تعمل فقط حين تنتهي الحلقة طبيعيًا دون كسر — نمط البحث: وجدنا بـ break أو أعلنّا الفشل بـ else.",
        en: "else is tied to completion: it runs only when the loop ends naturally unbroken — the search pattern: found via break, or failure declared via else.",
      },
    },
    {
      id: "py-loops-q4",
      conceptId: "py-loops",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا دورة حياة حلقة while:",
        en: "Order the lifecycle of a while loop:",
      },
      items: {
        ar: [
          "فحص الشرط قبل الدخول",
          "تنفيذ جسم الحلقة",
          "تغيير الحالة التي يعتمد عليها الشرط",
          "إعادة الفحص ثم الخروج حين يصبح الشرط كاذبًا",
        ],
        en: [
          "Check the condition before entering",
          "Run the loop body",
          "Change the state the condition depends on",
          "Re-check, then exit when the condition turns false",
        ],
      },
      explanation: {
        ar: "while تعيش على الدورة: افحص ثم نفّذ ثم غيّر ثم افحص — وإن لم تتغير الحالة أصلًا دارت الحلقة بلا نهاية.",
        en: "while lives on the cycle: check, run, change, check again — and if the state never changes, the loop spins forever.",
      },
    },
    {
      id: "py-loops-q5",
      conceptId: "py-loops",
      type: "matching",
      prompt: {
        ar: "طابقوا كل كلمة بوظيفتها:",
        en: "Match each keyword to its job:",
      },
      pairs: {
        ar: [
          { term: "for", def: "المرور على عناصر قابل للتكرار واحدًا واحدًا" },
          { term: "while", def: "التكرار ما دام الشرط صادقًا" },
          { term: "break", def: "إنهاء الحلقة فورًا مهما كان العدّاد" },
          { term: "range()", def: "توليد أعداد من 0 حتى ما قبل الحد" },
        ],
        en: [
          { term: "for", def: "Walking an iterable's items one by one" },
          { term: "while", def: "Repeating as long as the condition is true" },
          { term: "break", def: "Ending the loop instantly whatever the counter" },
          { term: "range()", def: "Generating numbers from 0 up to before the bound" },
        ],
      },
      explanation: {
        ar: "for لما يُعَدّ، و while لما يُشترط، و break للمخرج الطارئ، و range لمصنع الأرقام — أربع كلمات تصنع التكرار كله في بايثون.",
        en: "for for the countable, while for the conditional, break for the emergency exit, range for the number factory — four words power all repetition in Python.",
      },
    },
  ],

  /* ---------------- py-functions ---------------- */
  "py-functions": [
    {
      id: "py-functions-q1",
      conceptId: "py-functions",
      type: "mcq",
      prompt: {
        ar: "في def greet(name): — ما هو name؟",
        en: "In def greet(name): — what is name?",
      },
      options: {
        ar: ["معامل (Parameter) في التعريف", "وسيطة (Argument) مُمرَّرة", "متغير شامل (Global)", "قيمة إرجاع"],
        en: ["A parameter in the definition", "A passed argument", "A global variable", "A return value"],
      },
      wrongWhy: {
        ar: [
        "",
        "الوسيطة هي القيمة التي تملأ الخانة وقت الاستدعاء؛ أما name فهو على سطر التعريف، فهو الخانة نفسها لا القيمة المُمرَّرة.",
        "الخانة المؤقتة التي تُملأ عند النداء ليست متغيرًا شاملًا؛ فهي مؤقتة ولا تعيش خارج النداء.",
        "قيمة الإرجاع هي ما تعيده الدالة بعد النداء؛ أما name فمكتوب في سطر التعريف قبل أي استدعاء.",
        ],
        en: [
        "",
        "The argument is the value that fills the slot at call time; name sits on the definition line, so it is the slot itself, not the value passed in.",
        "A temporary slot filled at call time is not a global variable; it is temporary and does not outlive the call.",
        "A return value is what the function gives back after the call; name is written on the definition line before any call happens.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الاسم في سطر التعريف معامل: خانة مؤقتة تُملأ عند النداء؛ والوسيطة هي القيمة التي تملؤها فعلًا — تعريف مقابل استدعاء.",
        en: "The name on the definition line is a parameter: a temporary slot filled at call time; the argument is the value that actually fills it — definition versus call.",
      },
    },
    {
      id: "py-functions-q2",
      conceptId: "py-functions",
      type: "mcq",
      prompt: {
        ar: "ماذا تعيد دالة لا تحتوي على return؟",
        en: "What does a function without return give back?",
      },
      options: {
        ar: ["None", "0", "النص الفارغ \"\"", "خطأ SyntaxError"],
        en: ["None", "0", "The empty string \"\"", "A SyntaxError"],
      },
      wrongWhy: {
        ar: [
        "",
        "الصفر رقم لا يُنتَج هنا؛ فما يعود بصمت هو None وليس 0.",
        "النص الفارغ قيمة نصية، لكن غياب return يعيد None — لا يُنتج أي نص إطلاقًا.",
        "حذف return أمر صحيح: تعمل الدالة وتعيد None بصمت، فلا يظهر SyntaxError.",
        ],
        en: [
        "",
        "Zero is a number nothing here produces; what comes back silently is None, not 0.",
        "The empty string is a text value, but a missing return gives back None — no text is produced at all.",
        "Omitting return is valid: the function runs and silently returns None, so no SyntaxError is raised.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "كل دالة تعيد قيمة؛ وغياب return يعني إرجاع None بصمت — لهذا يظهر None أحيانًا حين تستدعون دالة داخل print.",
        en: "Every function returns something; a missing return means None comes back silently — which is why None sometimes appears when you call a function inside print.",
      },
    },
    {
      id: "py-functions-q3",
      conceptId: "py-functions",
      type: "mcq",
      prompt: {
        ar: "عند def tea(cups=3) — ماذا يحدث في النداء tea()؟",
        en: "Given def tea(cups=3) — what happens on the call tea()?",
      },
      options: {
        ar: ["يأخذ cups القيمة الافتراضية 3", "خطأ لعدم تمرير الوسيطة", "يأخذ cups القيمة None", "يأخذ cups القيمة 0"],
        en: [
          "cups takes the default value 3",
          "An error for the missing argument",
          "cups takes the value None",
          "cups takes the value 0",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "القيمة الافتراضية تسدّ غياب الوسيطة، فيعمل tea() بالقيمة 3 — فغياب الوسيطة لا يسبب خطأ.",
        "التعريف نفسه ينصّ على cups=3، فيملأها الاستدعاء tea() بالقيمة 3 — وليست None ما تمنحه القيمة الافتراضية.",
        "الرقم المكتوب في التعريف هو 3، فتعمل tea() و cups تساوي 3، لا 0.",
        ],
        en: [
        "",
        "The default fills the gap, so tea() works with 3 — a missing argument is not an error.",
        "The definition itself says cups=3, so the call tea() fills it with exactly 3 — None is not what the default gives.",
        "The number written in the definition is 3, so tea() runs with cups equal to 3, not 0.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "القيمة الافتراضية تسدّ غياب الوسيطة: tea() يعمل بـ 3، و tea(5) يستبدلها بـ 5 — مرونة تُغني عن تعريفين متشابهين.",
        en: "The default fills the gap: tea() works with 3, and tea(5) replaces it with 5 — flexibility that spares you two near-identical definitions.",
      },
    },
    {
      id: "py-functions-q4",
      conceptId: "py-functions",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا ما يحدث عند استدعاء دالة:",
        en: "Order what happens when a function is called:",
      },
      items: {
        ar: [
          "النداء بالاسم وتمرير الوسائط",
          "ربط كل وسيطة بمعاملها",
          "تنفيذ جسم الدالة بالقيم الجديدة",
          "تنفيذ return وعودة النتيجة إلى مكان النداء",
        ],
        en: [
          "Call by name, passing the arguments",
          "Bind each argument to its parameter",
          "Run the body with the new values",
          "Execute return, sending the result back to the call site",
        ],
      },
      explanation: {
        ar: "الاستدعاء رحلة كاملة: تُمرَّر القيم فترتبط بالمعاملات، يدور الجسم، ثم يقذف return النتيجة إلى مكان النداء.",
        en: "A call is a full journey: values pass in and bind to parameters, the body spins, then return launches the result back to the call site.",
      },
    },
    {
      id: "py-functions-q5",
      conceptId: "py-functions",
      type: "matching",
      prompt: {
        ar: "طابقوا كل ركن بمعناه:",
        en: "Match each pillar to its meaning:",
      },
      pairs: {
        ar: [
          { term: "def", def: "يفتتح تعريف الدالة" },
          { term: "Parameter", def: "اسم المدخل في سطر التعريف" },
          { term: "Argument", def: "القيمة الفعلية عند الاستدعاء" },
          { term: "Docstring", def: "أول نص في الجسم يوثّق الدالة وتقرؤه help()" },
        ],
        en: [
          { term: "def", def: "Opens the function definition" },
          { term: "Parameter", def: "The input name on the definition line" },
          { term: "Argument", def: "The actual value at call time" },
          { term: "Docstring", def: "The body's first text documenting it, read by help()" },
        ],
      },
      explanation: {
        ar: "أركان الدالة: def يبني، والمعامل يستقبل، والوسيطة تُرسل، و docstring يوثّق — و return يبقى صاحب الكلمة الأخيرة.",
        en: "The function's pillars: def builds, the parameter receives, the argument is sent, and the docstring documents — while return keeps the final word.",
      },
    },
  ],

  /* ---------------- py-lists ---------------- */
  "py-lists": [
    {
      id: "py-lists-q1",
      conceptId: "py-lists",
      type: "mcq",
      prompt: {
        ar: "nums = [10, 20, 30] — ما قيمة nums[-1]؟",
        en: "nums = [10, 20, 30] — what is nums[-1]?",
      },
      options: {
        ar: ["30", "10", "20", "IndexError"],
        en: ["30", "10", "20", "IndexError"],
      },
      wrongWhy: {
        ar: [
        "",
        "10 أول عنصر في القائمة، والفهرس السالب يعدّ من النهاية، فيقع على آخر عنصر وهو 30.",
        "20 هو العنصر الأوسط: العدّ من النهاية يعطيه عبر [-2]، بينما [-1] دائمًا آخر عنصر.",
        "لا خطأ: الفهرسة السالبة صحيحة هنا، فهي اختصار عن كتابة nums[len(nums) - 1] التي تعطي 30.",
        ],
        en: [
        "",
        "10 sits at the head of the list, but a negative index counts from the end, landing on the last element, 30.",
        "20 is the middle element: end-counting hands it over via [-2], while [-1] is always the last element.",
        "No error: negative indexing is valid here — it's just a shortcut for nums[len(nums) - 1], which gives 30.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الفهرس السالب يعدّ من النهاية: [-1] آخر عنصر و [-2] ما قبله — اختصار عن كتابة nums[len(nums) - 1].",
        en: "A negative index counts from the end: [-1] is the last element and [-2] the one before — a shortcut for nums[len(nums) - 1].",
      },
    },
    {
      id: "py-lists-q2",
      conceptId: "py-lists",
      type: "mcq",
      prompt: {
        ar: "ماذا يفعل append() بالقائمة؟",
        en: "What does append() do to a list?",
      },
      options: {
        ar: ["يضيف عنصرًا واحدًا إلى نهايتها", "يضيف عنصرًا إلى بدايتها", "يحذف العنصر الأخير", "يرتّب القائمة تصاعديًا"],
        en: [
          "Adds exactly one element at its end",
          "Adds an element at its start",
          "Removes the last element",
          "Sorts the list ascending",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "القائمة تنمو من النهاية لا من المقدمة — وضع عنصر في المقدمة عمل insert(0, عنصر) لا append.",
        "append يضيف ولا يحذف شيئًا — الإلحاق دائمًا في الذيل، فالقائمة تنمو لا تنقص.",
        "الترتيب عملية أخرى تمامًا — append يلامس الذيل فقط، فيضع العنصر الجديد بعد الموجودين دون أي إعادة ترتيب.",
        ],
        en: [
        "",
        "The list grows from the end, never the start — placing an element at the front is insert(0, item)'s job, not append().",
        "append adds, never deletes — appending always lands at the tail, so the list grows rather than shrinks.",
        "Sorting is a separate operation — append touches only the tail, placing the new element after the existing ones without any rearranging.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "append إلحاق في الذيل دائمًا: القائمة تنمو من النهاية؛ ولو أردتم المقدمة فذلك insert(0, عنصر).",
        en: "append always lands at the tail: the list grows from the end; want the front instead? That's insert(0, item).",
      },
    },
    {
      id: "py-lists-q3",
      conceptId: "py-lists",
      type: "mcq",
      prompt: {
        ar: "ما ناتج [x * x for x in range(3)]؟",
        en: "What does [x * x for x in range(3)] produce?",
      },
      options: {
        ar: ["[0, 1, 4]", "[1, 2, 3]", "[1, 4, 9]", "[0, 1, 2]"],
        en: ["[0, 1, 4]", "[1, 2, 3]", "[1, 4, 9]", "[0, 1, 2]"],
      },
      wrongWhy: {
        ar: [
        "",
        "أعداد متتالية بلا تربيع — التعبير x * x يُطبَّق على كل عنصر من المصدر 0 و 1 و 2، فينتج 0 و 1 و 4.",
        "تلك مربعات 1 و 2 و 3 — لكن المصدر هو 0 و 1 و 2، فتصير الخانة الأولى 0 لا 1.",
        "هذه المصدر دون تمريره على التعبير، لكن يُربَّع كل عنصر قبل أن يشغل خانته، فيصير 2 هو 4.",
        ],
        en: [
        "",
        "A plain run of numbers skips the squaring — the expression x * x applies to every element of the source 0, 1, 2, producing 0, 1, 4.",
        "Those are squares of 1, 2, 3 — but the source is 0, 1, 2, so the first slot becomes 0, not 1.",
        "That's the source taken as-is, untouched by the expression — but each element is squared before filling its slot, so 2 ends up as 4.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المصدر 0 و 1 و 2، والتربيع يصنع 0 و 1 و 4 — الصيغة: تعبير ثم for، فيتحول كل عنصر إلى خانة جديدة.",
        en: "The source is 0, 1, 2 and squaring makes 0, 1, 4 — the form: expression then for, each element becoming a new slot.",
      },
    },
    {
      id: "py-lists-q4",
      conceptId: "py-lists",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا أسطر البرنامج بالترتيب الصحيح:",
        en: "Order the program's lines correctly:",
      },
      items: {
        ar: [
          "fruits = [\"تمر\"]",
          "fruits.append(\"قهوة\")",
          "fruits.insert(0, \"هيل\")",
          "الوصول إلى fruits[0] فيعطي \"هيل\"",
        ],
        en: [
          "fruits = [\"dates\"]",
          "fruits.append(\"coffee\")",
          "fruits.insert(0, \"cardamom\")",
          "Access fruits[0], which yields \"cardamom\"",
        ],
      },
      explanation: {
        ar: "الترتيب يحكم النتيجة: بعد الإلحاق تصير القائمة [\"تمر\", \"قهوة\"]، ثم insert يزيح كل عنصر للخلف فيحتل \"هيل\" الفهرس 0.",
        en: "Order rules the outcome: after the append the list is [\"dates\", \"coffee\"], then insert shifts everything back and \"cardamom\" claims index 0.",
      },
    },
    {
      id: "py-lists-q5",
      conceptId: "py-lists",
      type: "matching",
      prompt: {
        ar: "على القائمة [10, 20, 30] — طابقوا كل طلب بنتيجته:",
        en: "On the list [10, 20, 30] — match each request to its result:",
      },
      pairs: {
        ar: [
          { term: "nums[0]", def: "10" },
          { term: "nums[-1]", def: "30" },
          { term: "nums[1:3]", def: "[20, 30]" },
          { term: "len(nums)", def: "3" },
        ],
        en: [
          { term: "nums[0]", def: "10" },
          { term: "nums[-1]", def: "30" },
          { term: "nums[1:3]", def: "[20, 30]" },
          { term: "len(nums)", def: "3" },
        ],
      },
      explanation: {
        ar: "الفهرسة من الصفر، والسالب من النهاية، والشريحة [1:3] عنصران لأن حد النهاية مستثنى، و len يعدّ الخانات الثلاث.",
        en: "Indexing starts at zero, negatives count from the end, the slice [1:3] holds two elements because the stop is excluded, and len counts all three slots.",
      },
    },
  ],

  /* ---------------- py-dicts ---------------- */
  "py-dicts": [
    {
      id: "py-dicts-q1",
      conceptId: "py-dicts",
      type: "mcq",
      prompt: {
        ar: "user = {\"name\": \"سارة\"} — ماذا يعيد user.get(\"email\", \"غير متوفر\")؟",
        en: "user = {\"name\": \"Sara\"} — what does user.get(\"email\", \"N/A\") return?",
      },
      options: {
        ar: ["غير متوفر", "KeyError", "None", "سارة"],
        en: ["N/A", "KeyError", "None", "Sara"],
      },
      wrongWhy: {
        ar: [
        "",
        "حين يغيب المفتاح يعيد get الافتراضي بدل رفع KeyError — القاموس هنا هادئ.",
        "الافتراضي الذي مررتموه هو \"N/A\"، و get يعيد ما حددتموه لا None.",
        "سارة قيمة المفتاح name، أما email فمفتاح غاب فجاء الافتراضي.",
        ],
        en: [
        "",
        "When the key is absent, get returns your default instead of raising KeyError — the dictionary stays calm.",
        "The default you passed is \"N/A\" — get returns exactly the default you specified, not None.",
        "Sara is the value of key \"name\"; \"email\" is absent, so the default comes back.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "get يفحص المفتاح: إن وُجد أعاد قيمته، وإن غاب أعاد الافتراضي الذي حددتموه بدل رفع KeyError — هدوء القواميس.",
        en: "get checks the key: present, it returns its value; absent, it returns your default instead of raising KeyError — the dictionary's calm.",
      },
    },
    {
      id: "py-dicts-q2",
      conceptId: "py-dicts",
      type: "mcq",
      prompt: {
        ar: "أي هذه القيم يصلح مفتاحًا في قاموس؟",
        en: "Which of these values works as a dictionary key?",
      },
      options: {
        ar: ["(1, 2)", "[1, 2]", "{1, 2}", "{\"a\": 1}"],
        en: ["(1, 2)", "[1, 2]", "{1, 2}", "{\"a\": 1}"],
      },
      wrongWhy: {
        ar: [
        "",
        "المفتاح يجب أن يكون قابلًا للتجزئة، والقائمة قابلة للتغيير فتُرفض.",
        "المجموعة مثل القائمة قابلة للتغيير، فلا تجتاز شرط المفتاح.",
        "حتى القاموس نفسه قابل للتغيير، فيُحرم من أن يكون مفتاحًا.",
        ],
        en: [
        "",
        "A key must be hashable, and a list is mutable, so it gets rejected.",
        "A set is mutable just like a list, failing the key requirement.",
        "The dict itself is mutable, which disqualifies it as a key.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المفتاح يجب أن يكون قابلًا للتجزئة: الصف (Tuple) ثابت فيصلح، أما القائمة والمجموعة والقاموس فقابلة للتغيير وتُرفض.",
        en: "A key must be hashable: the tuple is immutable so it qualifies, while lists, sets and dicts are mutable and get rejected.",
      },
    },
    {
      id: "py-dicts-q3",
      conceptId: "py-dicts",
      type: "mcq",
      prompt: {
        ar: "منذ أي إصدار يضمن بايثون حفظ ترتيب الإدراج في القواميس؟",
        en: "Since which version does Python guarantee insertion order in dictionaries?",
      },
      options: {
        ar: ["3.7", "2.7", "3.0", "4.0"],
        en: ["3.7", "2.7", "3.0", "4.0"],
      },
      wrongWhy: {
        ar: [
        "",
        "2.7 تسبق الضمان: لم يصبح الترتيب جزءًا من تعريف اللغة إلا في 3.7.",
        "في 3.0 لم يكن هناك ضمان للترتيب — تعريف اللغة وعد به اعتبارًا من 3.7.",
        "متأخر جدًا: الضمان قائم منذ 3.7، و4.0 ليس الإصدار الذي قدمه.",
        ],
        en: [
        "",
        "2.7 predates the guarantee: insertion order only became part of the language definition in 3.7.",
        "At 3.0 the ordering guarantee did not exist — the language definition promised it starting with 3.7.",
        "Too late: the guarantee has held since 3.7, and 4.0 is not the version that introduced it.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "كان الترتيب تفصيلة تنفيذ في 3.6 ثم أصبح جزءًا من تعريف اللغة في 3.7: أول مفتاح دخل أول مفتاح يُستقبل عند المرور.",
        en: "Order was an implementation detail in 3.6, then became part of the language definition in 3.7: first key in, first key out.",
      },
    },
    {
      id: "py-dicts-q4",
      conceptId: "py-dicts",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا مراحل العمل مع قاموس:",
        en: "Order the stages of working with a dictionary:",
      },
      items: {
        ar: [
          "إنشاء القاموس بأزواج {مفتاح: قيمة}",
          "إسناد قيمة لمفتاح جديد d[k] = v",
          "الجلب الآمن بـ get() مع قيمة افتراضية",
          "المرور على items() بترتيب الإدراج",
        ],
        en: [
          "Create the dictionary with {key: value} pairs",
          "Assign a value to a new key with d[k] = v",
          "Fetch safely via get() with a default",
          "Walk items() in insertion order",
        ],
      },
      explanation: {
        ar: "دورة الحياة: إنشاء فإسناد — والإسناد لمفتاح موجود يستبدل لا يكرر — ثم get للقراءة الآمنة، و items للجولة الكاملة.",
        en: "The lifecycle: create, then assign — assigning to an existing key replaces rather than duplicates — then get for safe reads and items for the full tour.",
      },
    },
    {
      id: "py-dicts-q5",
      conceptId: "py-dicts",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مفهوم بمعناه:",
        en: "Match each concept to its meaning:",
      },
      pairs: {
        ar: [
          { term: "المفتاح (Key)", def: "التسمية الفريدة التي تقود إلى قيمة" },
          { term: "قابل للتجزئة (Hashable)", def: "شرط المفتاح: مستقر يمكن حساب تجزئته" },
          { term: "get()", def: "جلب بقيمة افتراضية بدل الخطأ" },
          { term: "items()", def: "أزواج المفتاح والقيمة بترتيب الإدراج" },
        ],
        en: [
          { term: "Key", def: "The unique label leading to a value" },
          { term: "Hashable", def: "The key's requirement: stable with a computable hash" },
          { term: "get()", def: "Fetch with a default instead of an error" },
          { term: "items()", def: "Key-value pairs in insertion order" },
        ],
      },
      explanation: {
        ar: "مفردات القاموس: المفتاح العنوان، والتجزئة شرط العنوان، و get بوابته الآمنة، و items جولته الكاملة.",
        en: "The dictionary's vocabulary: the key is the address, hashability is the address's requirement, get is its safe gate, items its full tour.",
      },
    },
  ],
};
