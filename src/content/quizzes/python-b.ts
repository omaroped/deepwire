/* ============================================================
   Quiz banks — Python batch B (py-sets, py-tuples, py-oop,
   py-modules, py-files, py-exceptions, py-libraries).
   4–5 questions each: mcq + ordering + matching, bilingual,
   teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const PYTHON_B_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- py-sets ---------------- */
  "py-sets": [
    {
      id: "py-sets-q1",
      conceptId: "py-sets",
      type: "mcq",
      prompt: {
        ar: "ما ناتج إنشاء المجموعة {1, 2, 2, 3, 3, 3} في بايثون؟",
        en: "What does creating the set {1, 2, 2, 3, 3, 3} yield in Python?",
      },
      options: {
        ar: ["{1, 2, 3}", "{1, 2, 2, 3, 3, 3}", "خطأ لأن التكرار ممنوع", "{3}"],
        en: ["{1, 2, 3}", "{1, 2, 2, 3, 3, 3}", "An error, because duplicates are forbidden", "{3}"],
      },
      wrongWhy: {
        ar: [
        "",
        "استمرار التكرار في الناتج يناقض ذوبان التكرار لحظة الإنشاء: كل عنصر يُقبل مرة واحدة فقط.",
        "لا يُرفع أي خطأ: المجموعة تستقر بهدوء على {1, 2, 3} بدل رفض القيم المكرّرة.",
        "اختفاء 1 و 2 لا يحدث أصلًا: ما يُذاب هو التكرار، وكل عنصر مميز يبقى مرة واحدة في الناتج.",
        ],
        en: [
        "",
        "Keeping the duplicates in the result contradicts dissolving duplication at creation: each element is admitted exactly once.",
        "No error is raised: the set calmly settles on {1, 2, 3} instead of rejecting the duplicated values.",
        "Losing 1 and 2 never happens: what dissolves is duplication, and each distinct element stays once in the result.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المجموعة تُذيب التكرار لحظة الإنشاء: كل عنصر يُقبل مرة واحدة فقط، فتستقر المجموعة على {1, 2, 3} دون أي خطأ.",
        en: "A set dissolves duplication at creation: each element is admitted exactly once, so it settles on {1, 2, 3} with no error at all.",
      },
    },
    {
      id: "py-sets-q2",
      conceptId: "py-sets",
      type: "mcq",
      prompt: {
        ar: "أي أسلوب يحذف عنصرًا من المجموعة دون رفع خطأ إن كان العنصر غائبًا؟",
        en: "Which method removes an element from a set without raising an error if it's absent?",
      },
      options: {
        ar: ["discard()", "remove()", "pop()", "append()"],
        en: ["discard()", "remove()", "pop()", "append()"],
      },
      wrongWhy: {
        ar: [
        "",
        "remove() يحذف فعلًا لكنه يرفع KeyError عند غياب العنصر، فيسقط عن شرط عدم رفع خطأ.",
        "الحذف الصامت عند الغياب مُنح في الشرح لـ discard() وحدها، و pop() لا يُوصف بذلك السلوك.",
        "ليس append() أسلوب مجموعات أصلًا، فلا يمكن أن يكون أداة الحذف التي يطلبها السؤال.",
        ],
        en: [
        "",
        "remove() does delete, but it raises KeyError when the element is absent, failing the no-error condition.",
        "Silent removal on absence is granted in the explanation to discard() alone; pop() isn't described with that behavior.",
        "append() isn't a set method at all, so it can't be the removal tool the question asks for.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "discard() يحذف بهدوء إن وُجد العنصر ويصمت إن غاب، بينما remove() يرفع KeyError عند الغياب — و append() ليس أسلوب مجموعات أصلًا.",
        en: "discard() deletes calmly if present and stays silent if absent, while remove() raises KeyError on absence — and append() isn't a set method at all.",
      },
    },
    {
      id: "py-sets-q3",
      conceptId: "py-sets",
      type: "mcq",
      prompt: {
        ar: "ما التعقيد الزمني الوسطي لفحص العضوية in داخل مجموعة كبيرة؟",
        en: "What is the average time complexity of an in membership test on a large set?",
      },
      options: {
        ar: ["O(1) — زمن ثابت", "O(n) — مسح كامل", "O(log n) — بحث ثنائي", "O(n²) — مقارنات متكررة"],
        en: ["O(1) — constant time", "O(n) — a full scan", "O(log n) — binary search", "O(n²) — repeated comparisons"],
      },
      wrongWhy: {
        ar: [
        "",
        "المسح الكامل يليق بالقائمة التي تمسح عناصرها واحدًا واحدًا؛ جدول التجزئة في المجموعة يقفز إلى الموقع مباشرةً.",
        "خطوة بخطوة يظل البحث الثنائي بحثًا، بينما يحسب جدول التجزئة موقع العنصر مباشرةً ويقفز إليه.",
        "لا تجري أي مقارنات متكررة هنا؛ احتساب الموقع مباشرةً يجعل الوصول قفزة واحدة ثابتة لا يتغير مع حجم المجموعة.",
        ],
        en: [
        "",
        "A full scan is the list's habit of checking item by item; the set's hash table jumps straight to the element's slot.",
        "Step by step, binary search is still searching, while the hash table computes the element's slot directly and jumps to it.",
        "No repeated comparisons occur here: computing the slot directly makes access one constant jump that doesn't change with the set's size.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "جدول التجزئة يحسب موقع العنصر مباشرةً فيقفز إليه، فلا علاقة للزمن بحجم المجموعة — بينما تمسح القائمة عناصرها واحدًا واحدًا.",
        en: "The hash table computes the element's slot directly and jumps to it, so time doesn't depend on the set's size — while a list scans item by item.",
      },
    },
    {
      id: "py-sets-q4",
      conceptId: "py-sets",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات إيجاد الكلمات المشتركة بين نصين:",
        en: "Order the steps for finding the words shared by two texts:",
      },
      items: {
        ar: [
          "تقسيم النص الأول إلى كلمات بـ split()",
          "تحويل كلمات النص الأول إلى مجموعة set()",
          "تحويل كلمات النص الثاني إلى مجموعة set()",
          "حساب تقاطع المجموعتين بالعامل &",
          "إخراج الكلمات المشتركة الناتجة",
        ],
        en: [
          "Split the first text into words with split()",
          "Convert the first text's words to a set with set()",
          "Convert the second text's words to a set with set()",
          "Compute the two sets' intersection with the & operator",
          "Output the resulting shared words",
        ],
      },
      explanation: {
        ar: "المسار الصحيح: نصوص ← مجموعات (ليسقط التكرار) ← تقاطع بالعامل & ← الناتج جاهز. التحويل إلى مجموعة يسبق التقاطع دائمًا.",
        en: "The correct path: texts → sets (so duplicates drop) → intersection with & → output ready. Converting to sets always precedes intersecting.",
      },
    },
    {
      id: "py-sets-q5",
      conceptId: "py-sets",
      type: "matching",
      prompt: {
        ar: "طابقوا كل عملية بمقصدها:",
        en: "Match each operation to its meaning:",
      },
      pairs: {
        ar: [
          { term: "الاتحاد |", def: "جمع عناصر مجموعتين بلا تكرار" },
          { term: "التقاطع &", def: "إبقاء ما ينتمي للمجموعتين معًا" },
          { term: "الفرق -", def: "أخذ ما في الأولى دون الثانية" },
          { term: "discard()", def: "حذف آمن لا يغضب إن غاب العنصر" },
        ],
        en: [
          { term: "Union |", def: "Merging two sets' elements without duplication" },
          { term: "Intersection &", def: "Keeping what belongs to both sets at once" },
          { term: "Difference -", def: "Taking what's in the first set but not the second" },
          { term: "discard()", def: "Safe removal that never rages at a missing element" },
        ],
      },
      explanation: {
        ar: "الاتحاد يجمع، والتقاطع يُبقي المشترك، والفرق يقتطع جانبًا واحدًا، و discard() أداة الحذف الصبورة — أربع أدوات تغطي جبر المجموعات.",
        en: "Union gathers, intersection keeps the shared, difference cuts one side, and discard() is the patient removal tool — four instruments covering set algebra.",
      },
    },
  ],

  /* ---------------- py-tuples ---------------- */
  "py-tuples": [
    {
      id: "py-tuples-q1",
      conceptId: "py-tuples",
      type: "mcq",
      prompt: {
        ar: "أي صيغة تُنشئ صفًّا من عنصر واحد؟",
        en: "Which syntax creates a one-element tuple?",
      },
      options: {
        ar: ["(5,)", "(5)", "[5]", "{5}"],
        en: ["(5,)", "(5)", "[5]", "{5}"],
      },
      wrongWhy: {
        ar: [
        "",
        "بدون فاصلة يبقى مجرد رقم بين قوسين؛ الأقواس وحدها لا تصنع الصف، الفاصلة هي التي تصنعه.",
        "الأقواس المربعة هي صيغة القائمة، فالناتج قائمة لا صف؛ صف العنصر الواحد يُكتب بفاصلة بين قوسين عاديين.",
        "هذه صيغة مجموعة لا صف؛ لا فاصلة هنا، والفاصلة وحدها هي التي تصنع صفًّا من عنصر واحد.",
        ],
        en: [
        "",
        "Without a comma it stays just a number in parentheses; parentheses alone never make a tuple — the comma is what does.",
        "Square brackets are list syntax, so the result is a list, not a tuple; a one-element tuple takes a trailing comma in plain parentheses.",
        "This is set syntax, not a tuple; there's no comma here, and the comma alone is what creates a one-element tuple.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الفاصلة هي التي تصنع الصف: (5,) صف من عنصر واحد، أما (5) فرقم بين قوسين، و [5] قائمة، و {5} مجموعة.",
        en: "The comma makes the tuple: (5,) is a one-element tuple, while (5) is just a number in parentheses, [5] a list, and {5} a set.",
      },
    },
    {
      id: "py-tuples-q2",
      conceptId: "py-tuples",
      type: "mcq",
      prompt: {
        ar: "لماذا يُقبل الصف مفتاحًا في القاموس وتُرفض القائمة؟",
        en: "Why is a tuple accepted as a dictionary key while a list is rejected?",
      },
      options: {
        ar: [
          "لأن الصف ثابت فبصمة تجزئته ثابتة",
          "لأن الصفوف أسرع في الإنشاء",
          "لأن القوائم لا تُفهرس",
          "لأن القوائم تستهلك ذاكرة أكثر",
        ],
        en: [
          "Because a tuple is immutable, its hash fingerprint is stable",
          "Because tuples are faster to create",
          "Because lists can't be indexed",
          "Because lists consume more memory",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "لا ذكر للسرعة في الشرح؛ شرط المفتاح هو قابلية التجزئة ببصمة ثابتة، وهو ما يتحقق لأن الصف لا يتغير.",
        "الشرح يرفض القائمة لأنها متقلبة فتبدل بصمتها مع كل تعديل، ولا علاقة للفهرس بهذا الرفض.",
        "استهلاك الذاكرة لا يظهر في الشرح؛ المفتاح يُقبل ببصمة ثابتة يملكها الصف غير المتغير دون القائمة المتقلبة.",
        ],
        en: [
        "",
        "Speed is never mentioned in the explanation; the key requirement is hashability with a stable fingerprint, which holds because a tuple never changes.",
        "The explanation rejects the list because it mutates — its fingerprint changes with every edit — with no role for indexing.",
        "Memory use never enters the explanation; a key is accepted for a stable fingerprint, which the unchanging tuple has and the mutating list lacks.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المفتاح يجب أن يكون قابلًا للتجزئة ببصمة ثابتة: الصف لا يتغير فبصمته ثابتة، والقائمة متقلبة فبصمتها تتبدل مع كل تعديل.",
        en: "A key must be hashable with a stable fingerprint: a tuple never changes so its fingerprint is fixed, while a list's mutates with every edit.",
      },
    },
    {
      id: "py-tuples-q3",
      conceptId: "py-tuples",
      type: "ordering",
      prompt: {
        ar: "رتّبوا ما يحدث عند تنفيذ السطر a, b = b, a:",
        en: "Order what happens when the line a, b = b, a executes:",
      },
      items: {
        ar: [
          "تُقرأ قيمتا a و b الحاليتان",
          "تُعبَّأ القيمتان في صف مؤقت بترتيبهما الحالي",
          "يُفرَّغ الصف في الاسمين بترتيب معكوس",
          "تصبح a حاملة القيمة القديمة لـ b والعكس",
        ],
        en: [
          "The current values of a and b are read",
          "The two values are packed into a temporary tuple in current order",
          "The tuple is unpacked into the two names in reversed order",
          "a now carries b's old value and vice versa",
        ],
      },
      explanation: {
        ar: "التبادل تفريغ صف لا خدعة: الطرف الأيمن يُعبَّأ أولًا ثم يُفرَّغ معكوسًا — ولهذا يكتمل السطر دون متغير مؤقت.",
        en: "The swap is tuple unpacking, no trick: the right side is packed first, then unpacked reversed — which is why it needs no temporary variable.",
      },
    },
    {
      id: "py-tuples-q4",
      conceptId: "py-tuples",
      type: "matching",
      prompt: {
        ar: "طابقوا المصطلح بمعناه:",
        en: "Match the term to its meaning:",
      },
      pairs: {
        ar: [
          { term: "الصف", def: "تسلسل مرتب لا يتغير بعد إنشائه" },
          { term: "التعبئة", def: "جمع قيم متعددة في صف واحد" },
          { term: "التفريغ", def: "توزيع عناصر الصف على أسماء متعددة" },
          { term: "عدم القابلية للتغيير", def: "استحالة الكتابة فوق عنصر قائم" },
        ],
        en: [
          { term: "Tuple", def: "An ordered sequence that never changes after creation" },
          { term: "Packing", def: "Gathering several values into one tuple" },
          { term: "Unpacking", def: "Distributing a tuple's elements across multiple names" },
          { term: "Immutability", def: "The impossibility of writing over an existing element" },
        ],
      },
      explanation: {
        ar: "الصف وعاء جامد: يُعبَّأ عند إنشائه ويُفرَّغ عند استخدامه، وعدم قابليته للتغيير هي التي تمنحه ثقته كمفتاح.",
        en: "The tuple is a rigid vessel: packed on creation, unpacked on use — and its immutability is what earns it trust as a key.",
      },
    },
  ],

  /* ---------------- py-oop ---------------- */
  "py-oop": [
    {
      id: "py-oop-q1",
      conceptId: "py-oop",
      type: "mcq",
      prompt: {
        ar: "إلى ماذا يشير الاسم self داخل أساليب الصنف؟",
        en: "What does the name self refer to inside a class's methods?",
      },
      options: {
        ar: ["إلى الكائن الذي استُدعي الأسلوب عليه", "إلى الصنف نفسه", "إلى آخر كائن أُنشئ", "إلى الوحدة الحالية"],
        en: ["The object the method was called on", "The class itself", "The most recently created object", "The current module"],
      },
      wrongWhy: {
        ar: [
        "",
        "مثال الشرح يُمرِّر r1 نفسه إلى self عند r1.move()، أي كائنًا من الصنف لا الصنف ذاته.",
        "الربط يتبع الكائن الذي استُدعي عليه الأسلوب: r1.move() يجعل self هو r1، لا أحدث كائن أُنشئ.",
        "self ضمير يربط الأسلوب بكائنه، فلا معنى لربطه بوحدة أو بأي شيء خارج الكائن.",
        ],
        en: [
        "",
        "The explanation's example passes r1 itself as self at r1.move() — an object of the class, not the class.",
        "The binding follows the object the method is called on: r1.move() makes self be r1, not the newest object created.",
        "self is the pronoun binding a method to its object, so tying it to a module or anything outside the object makes no sense.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "self هو الضمير الذي يربط الأسلوب بكائنه: حين تكتبون r1.move() فإن self داخل move() يكون r1 نفسه.",
        en: "self is the pronoun binding a method to its object: when you write r1.move(), self inside move() is r1 itself.",
      },
    },
    {
      id: "py-oop-q2",
      conceptId: "py-oop",
      type: "mcq",
      prompt: {
        ar: "متى تُنفَّذ الدالة البادئة __init__؟",
        en: "When does the __init__ initializer run?",
      },
      options: {
        ar: ["تلقائيًا عند إنشاء الكائن", "عند أول استدعاء لأسلوب ما", "عند حذف الكائن", "بأمر يدوي بعد الإنشاء"],
        en: ["Automatically when the object is created", "On the first method call", "When the object is deleted", "By a manual command after creation"],
      },
      wrongWhy: {
        ar: [
        "",
        "لحظة الميلاد هي r1 = Robot() نفسها، قبل أي استدعاء لأسلوب — فالتشغيل تلقائي لحظة الإنشاء.",
        "الشرح يجعلها لحظة الميلاد لا الموت: تُنفَّذ فور r1 = Robot()، لا عند حذف الكائن.",
        "بايثون تنفّذها تلقائيًا وتُمرر الكائن الجديد إليها باسم self؛ لا حاجة لأمر يدوي بعد الإنشاء.",
        ],
        en: [
        "",
        "The birth moment is r1 = Robot() itself, before any method call — it runs automatically at creation.",
        "The explanation makes it the moment of birth, not death: it runs right at r1 = Robot(), not when the object is deleted.",
        "Python runs it automatically and passes the new object to it as self; no manual command after creation is needed.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "__init__ هي لحظة الميلاد: بايثون تنفّذها تلقائيًا فور r1 = Robot() وتمرر الكائن الجديد إليها باسم self.",
        en: "__init__ is the moment of birth: Python runs it automatically right at r1 = Robot(), passing the new object to it as self.",
      },
    },
    {
      id: "py-oop-q3",
      conceptId: "py-oop",
      type: "mcq",
      prompt: {
        ar: "ما الذي تتيحه الدالة super() في الصنف الابن؟",
        en: "What does super() enable in a child class?",
      },
      options: {
        ar: ["استدعاء بادئة الأب دون إعادة كتابتها", "إنشاء كائنات أسرع", "حذف خصائص الأب", "منع الوراثة عن أحفاد"],
        en: ["Calling the parent's initializer without rewriting it", "Creating objects faster", "Deleting the parent's attributes", "Blocking inheritance from grandchildren"],
      },
      wrongWhy: {
        ar: [
        "",
        "الهدف هو تنفيذ أسلوب الأب ثم إعادة التحكم للابن ليضيف ما عنده — بلا تكرار سطر واحد، لا تسريع لأي شيء.",
        "العكس تمامًا: super() يُنفّذ أسلوب الأب كما كُتب، والابن يضيف ما عنده فوقه دون حذف شيء.",
        "super() جسر يصل الابن بأسلوب الأب فقط، ولا يقطع الوراثة أو يمنعها عن الأحفاد.",
        ],
        en: [
        "",
        "The goal is running the parent's method then handing control back to the child to add its own — no duplicated line, no speedup of anything.",
        "The exact opposite: super() runs the parent's method as written, and the child adds its own on top — nothing gets deleted.",
        "super() is only a bridge linking the child to the parent's method; it neither cuts nor blocks inheritance from grandchildren.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "super() جسر الاحترام: يُنفّذ أسلوب الأب كما كُتب ثم يعيد التحكم للابن ليضيف ما عنده — بلا تكرار سطر واحد.",
        en: "super() is the bridge of respect: it runs the parent's method as written, then hands control back to the child to add its own — with no duplicated line.",
      },
    },
    {
      id: "py-oop-q4",
      conceptId: "py-oop",
      type: "ordering",
      prompt: {
        ar: "رتّبوا مراحل ميلاد كائن من صنف Robot:",
        en: "Order the stages of an object's birth from class Robot:",
      },
      items: {
        ar: [
          "كتابة class Robot: وتعريف __init__",
          "استدعاء r1 = Robot(\"نور\")",
          "إنشاء كائن فارغ وتمريره إلى __init__ باسم self",
          "تثبيت self.name و self.battery على الكائن",
          "إعادة الكائن الجاهز وتخزينه في الاسم r1",
        ],
        en: [
          "Write class Robot: and define __init__",
          "Call r1 = Robot(\"Noor\")",
          "Create an empty object and pass it to __init__ as self",
          "Fasten self.name and self.battery onto the object",
          "Return the finished object and store it under the name r1",
        ],
      },
      explanation: {
        ar: "الميلاد مسار واحد: القالب أولًا، ثم الاستدعاء، ثم self يستلم الكائن، ثم تثبيت الخصائص، وأخيرًا الكائن الجاهز تحت الاسم.",
        en: "Birth is a single path: template first, then the call, then self receiving the object, then fastening attributes, finally the finished object under its name.",
      },
    },
    {
      id: "py-oop-q5",
      conceptId: "py-oop",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "الصنف", def: "القالب الذي تُصبّ منه الكائنات" },
          { term: "الكائن", def: "نسخة حية لها بياناتها المستقلة" },
          { term: "الأسلوب", def: "دالة داخل الصنف تُستدعى على كائن" },
          { term: "الوراثة", def: "صنف جديد يأخذ صفات أبويه ويزيد" },
          { term: "التغليف", def: "إخفاء التفاصيل الداخلية بشرطة سفلية عرفًا" },
        ],
        en: [
          { term: "Class", def: "The template objects are cast from" },
          { term: "Object", def: "A living instance with its own data" },
          { term: "Method", def: "A function in a class invoked on an object" },
          { term: "Inheritance", def: "A new class taking its parent's traits and adding" },
          { term: "Encapsulation", def: "Hiding internals behind an underscore by convention" },
        ],
      },
      explanation: {
        ar: "الصنف وصف، والكائن تحقيق، والأسلوب سلوك، والوراثة امتداد، والتغليف أدب إخفاء — خمسة أعمدة يقوم عليها OOP.",
        en: "The class describes, the object realizes, the method behaves, inheritance extends, encapsulation hides — five pillars holding up OOP.",
      },
    },
  ],

  /* ---------------- py-modules ---------------- */
  "py-modules": [
    {
      id: "py-modules-q1",
      conceptId: "py-modules",
      type: "mcq",
      prompt: {
        ar: "أي صيغة تتيح استدعاء sqrt(2) مباشرة دون بادئة؟",
        en: "Which form lets you call sqrt(2) directly without a prefix?",
      },
      options: {
        ar: ["from math import sqrt", "import math", "import sqrt from math", "math as sqrt"],
        en: ["from math import sqrt", "import math", "import sqrt from math", "math as sqrt"],
      },
      wrongWhy: {
        ar: [
        "",
        "تستورد الوحدة نفسها فقط، فتبقى البادئة math.sqrt ملزِمة في كل نداء.",
        "يعكس ترتيب الكلمات؛ هكذا لا تُكتب صيغة from ... import فلن يستقر الاسم في الفضاء المحلي.",
        "ليست جملة استيراد كاملة بذاتها؛ لن يستقر اسم sqrt في الفضاء المحلي لتُستدعى مباشرة.",
        ],
        en: [
        "",
        "It imports the module itself only, so the math.sqrt prefix stays mandatory on every call.",
        "It reverses the keyword order — from ... import is not written this way, so no name settles into your local space.",
        "Not a complete import statement on its own; the sqrt name never settles into your local space for direct calls.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "from ... import تجلب الاسم وحده فيستقر في فضائكم المحلي، أما import math فتلزمكم البادئة math.sqrt في كل نداء.",
        en: "from ... import fetches the name alone so it settles into your local space, while import math obliges the math.sqrt prefix on every call.",
      },
    },
    {
      id: "py-modules-q2",
      conceptId: "py-modules",
      type: "mcq",
      prompt: {
        ar: "ما قيمة __name__ حين يُشغَّل الملف مباشرة من الطرفية؟",
        en: "What is __name__ when a file is run directly from the terminal?",
      },
      options: {
        ar: ["\"__main__\"", "اسم الملف بلا امتداد", "None", "\"__file__\""],
        en: ["\"__main__\"", "The file's name without extension", "None", "\"__file__\""],
      },
      wrongWhy: {
        ar: [
        "",
        "هذه حالة الاستيراد حيث تصير __name__ اسم الوحدة، لا نتيجة التشغيل المباشر.",
        "التشغيل المباشر يضبط __name__ إلى القيمة النصية \"__main__\"، فلا تظل None أبدًا.",
        "__file__ اسم مختلف تمامًا؛ الذي يضبطه التشغيل المباشر هو __name__ بقيمة \"__main__\".",
        ],
        en: [
        "",
        "That is the import case, where __name__ becomes the module's name — not what direct execution produces.",
        "Direct execution sets __name__ to the string \"__main__\", so it is never left as None.",
        "__file__ is an entirely different name; direct execution sets __name__ to \"__main__\".",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التشغيل المباشر يضبط __name__ على \"__main__\"؛ أما الاستيراد فيجعلها اسم الوحدة — وهذا الفرق هو أساس الحارس الشهير.",
        en: "Direct execution sets __name__ to \"__main__\"; importing makes it the module's name — and that difference is the basis of the famous guard.",
      },
    },
    {
      id: "py-modules-q3",
      conceptId: "py-modules",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات تقسيم سكربت متضخم إلى وحدات:",
        en: "Order the steps of splitting a bloated script into modules:",
      },
      items: {
        ar: [
          "نقل دوال الحساب إلى ملف calc.py",
          "نقل دوال التقارير إلى ملف report.py",
          "كتابة from calc import add في الملف الرئيسي",
          "إضافة حارس if __name__ == \"__main__\" لأسطر التشغيل",
          "تشغيل الملف الرئيسي فيعمل البرنامج كاملًا",
        ],
        en: [
          "Move the math functions into calc.py",
          "Move the report functions into report.py",
          "Write from calc import add in the main file",
          "Add the if __name__ == \"__main__\" guard for the launch lines",
          "Run the main file and the whole program works",
        ],
      },
      explanation: {
        ar: "التقسيم يبدأ بنقل الشيفرة إلى ملفات منطقية، ثم وصلها بالاستيراد، ثم حماية أسطر التشغيل بالحارس، ثم الإطلاق.",
        en: "Splitting starts by moving code into logical files, then wiring them with imports, then guarding the launch lines, then launching.",
      },
    },
    {
      id: "py-modules-q4",
      conceptId: "py-modules",
      type: "matching",
      prompt: {
        ar: "طابقوا كل صيغة بوظيفتها:",
        en: "Match each form to its job:",
      },
      pairs: {
        ar: [
          { term: "import math", def: "جلب الوحدة كاملة ببادئة" },
          { term: "from math import sqrt", def: "جلب اسم واحد دون بادئة" },
          { term: "as", def: "منح اسم محلي مختصر" },
          { term: "__name__", def: "كشف كيف شُغّل الملف" },
          { term: "الحزمة", def: "مجلد يجمع وحدات تحت اسم واحد" },
        ],
        en: [
          { term: "import math", def: "Fetching the whole module with a prefix" },
          { term: "from math import sqrt", def: "Fetching one name without a prefix" },
          { term: "as", def: "Granting a short local name" },
          { term: "__name__", def: "Revealing how the file was run" },
          { term: "Package", def: "A folder gathering modules under one name" },
        ],
      },
      explanation: {
        ar: "لكل صيغة دور: الوحدة كاملة للوضوح، والاسم المفرد للاختصار، و as للقب، و __name__ للحارس، والحزمة للتنظيم.",
        en: "Each form has its role: the whole module for clarity, a single name for brevity, as for the nickname, __name__ for the guard, packages for organization.",
      },
    },
  ],

  /* ---------------- py-files ---------------- */
  "py-files": [
    {
      id: "py-files-q1",
      conceptId: "py-files",
      type: "mcq",
      prompt: {
        ar: "أي وضع يفتح الملف للكتابة في نهايته دون مسح القديم؟",
        en: "Which mode opens a file for writing at its end without erasing the old content?",
      },
      options: {
        ar: ["\"a\"", "\"r\"", "\"w\"", "\"rw\""],
        en: ["\"a\"", "\"r\"", "\"w\"", "\"rw\""],
      },
      wrongWhy: {
        ar: [
        "",
        "الوضع \"r\" للقراءة فقط كما يقرر الشرح، فلا كتابة به أصلًا يُضيف شيئًا في نهاية الملف.",
        "\"w\" يمحو الملف كله ليبدأ من صفر قبل أن يكتب، فيضيع التاريخ الذي يطلب السؤال إبقاءه.",
        "شكل \"rw\" ليس وضع الإلحاق الذي يشرحه الشرح؛ الكتابة في النهاية دون مسح هي عمل \"a\" وحده.",
        ],
        en: [
        "",
        "Per the explanation, \"r\" is reading only — no writing happens at all, so nothing is ever added at the end of the file.",
        "\"w\" erases the whole file to start from zero before writing, so the history the question asks to keep is lost.",
        "The \"rw\" form is not the append mode the explanation describes; writing at the end without erasing is \"a\"'s job alone.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الإلحاق \"a\" يكتب بعد آخر سطر ويُبقي التاريخ، بينما \"w\" يمحو الملف كله ليبدأ من صفر — و \"r\" للقراءة فقط.",
        en: "Append \"a\" writes after the last line and keeps history, while \"w\" erases the whole file to start fresh — and \"r\" is reading only.",
      },
    },
    {
      id: "py-files-q2",
      conceptId: "py-files",
      type: "mcq",
      prompt: {
        ar: "ما الذي تضمنه عبارة with عند فتح الملف؟",
        en: "What does the with statement guarantee when opening a file?",
      },
      options: {
        ar: ["إغلاق الملف تلقائيًا عند الخروج مهما حدث", "قراءة أسرع للملفات الكبيرة", "تحويل الملف إلى ترميز utf-8", "منع الأخطاء داخل الكتلة"],
        en: ["The file closes automatically on exit, whatever happens", "Faster reading of large files", "Converting the file to utf-8", "Preventing errors inside the block"],
      },
      wrongWhy: {
        ar: [
        "",
        "ما يضمنه with هو الإغلاق عند الخروج لا السرعة؛ لا وعد في الشرح بقراءة أسرع للملفات الكبيرة.",
        "with يَعِد بشيء واحد: استدعاء الإغلاق عند مغادرة الكتلة، ولا ذكر في ذلك لتحويل الملف إلى utf-8.",
        "الشرح صريح: قد ينفجر استثناء داخل الكتلة، والأخطاء تُدار بـ try و except لا يمنعها with.",
        ],
        en: [
        "",
        "What with guarantees is the close on exit, not speed — the explanation promises no faster reading of large files.",
        "with promises one thing: the close call when leaving the block; converting the file to utf-8 has no part in it.",
        "The explanation is explicit: an exception may still explode inside the block, and errors are managed by try and except, not prevented by with.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "with تضمن استدعاء الإغلاق عند مغادرة الكتلة حتى لو انفجر استثناء — أما الأخطاء فتُدار بـ try و except لا بـ with.",
        en: "with guarantees the close call when leaving the block even if an exception explodes — errors are managed by try and except, not by with.",
      },
    },
    {
      id: "py-files-q3",
      conceptId: "py-files",
      type: "mcq",
      prompt: {
        ar: "لماذا نمرر encoding=\"utf-8\" عند فتح ملف نصي؟",
        en: "Why do we pass encoding=\"utf-8\" when opening a text file?",
      },
      options: {
        ar: [
          "ليُحفظ النص العربي وغيره بلا تشويه عبر الأجهزة",
          "ليصبح الملف أصغر حجمًا",
          "ليُقرأ الملف أسرع بعشر مرات",
          "لأن بايثون ترفض الفتح بدونه",
        ],
        en: [
          "So Arabic and other scripts persist uncorrupted across machines",
          "To make the file smaller",
          "To read the file ten times faster",
          "Because Python refuses to open without it",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "السبب المُدرَّس هو اتفاق النص والبايتات الذي يمنع الرموز المشوهة، ولا علاقة له بصغر حجم الملف.",
        "عمل utf-8 في الشرح أنه يحفظ كل اللغات ويمنع الرموز المشوهة، بلا أي وعد بسرعة قراءة مضاعفة.",
        "الشرح يبرر تحديد utf-8 بمنع الرموز المشوهة، ولا يقول إن بايثون ترفض الفتح بدونه.",
        ],
        en: [
        "",
        "The reason taught is the text–bytes agreement that prevents garbled symbols; shrinking the file's size has nothing to do with it.",
        "utf-8's job in the explanation is keeping all languages and preventing garbled symbols, with no promise of multiplied reading speed.",
        "The explanation justifies specifying utf-8 by preventing garbled symbols; it never says Python refuses to open the file without it.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الترميز اتفاق النص والبايتات: utf-8 يفهمه كل نظام حديث ويحفظ كل اللغات، فتحديده صراحةً يمنع ظهور الرموز المشوهة.",
        en: "Encoding is the text–bytes agreement: every modern system understands utf-8 and it keeps all languages, so specifying it prevents garbled symbols.",
      },
    },
    {
      id: "py-files-q4",
      conceptId: "py-files",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة كتابة ملف بأمان:",
        en: "Order the lifecycle of safely writing a file:",
      },
      items: {
        ar: [
          "فتح الملف بوضع \"w\" داخل with",
          "كتابة الأسطر بالأسلوب write()",
          "إضافة \\n حيث يلزم سطر جديد",
          "مغادرة الكتلة فيُغلق الملف تلقائيًا",
          "إعادة الفتح بوضع \"r\" للتحقق من المحتوى",
        ],
        en: [
          "Open the file in mode \"w\" inside a with",
          "Write lines with the write() method",
          "Add \\n wherever a new line is needed",
          "Leave the block so the file closes automatically",
          "Reopen in mode \"r\" to verify the content",
        ],
      },
      explanation: {
        ar: "المسار الآمن: with تفتح، و write يكتب، و \\n يفصل الأسطر، والخروج يُغلق، والتحقق يطمئن — خمس خطوات بلا ملف معلق.",
        en: "The safe path: with opens, write writes, \\n separates lines, exit closes, verification reassures — five steps with no dangling file.",
      },
    },
    {
      id: "py-files-q5",
      conceptId: "py-files",
      type: "matching",
      prompt: {
        ar: "طابقوا كل عنصر بدوره:",
        en: "Match each element to its role:",
      },
      pairs: {
        ar: [
          { term: "open()", def: "البوابة التي تُعيد كائن الملف" },
          { term: "وضع w", def: "كتابة من الصفر ويمحو القديم" },
          { term: "وضع a", def: "إلحاق في النهاية دون مسح" },
          { term: "read()", def: "إرجاع الملف كله نصًا واحدًا" },
          { term: "readline()", def: "إرجاع سطر واحد في كل نداء" },
        ],
        en: [
          { term: "open()", def: "The gateway returning the file object" },
          { term: "Mode w", def: "Writing from scratch, erasing the old" },
          { term: "Mode a", def: "Appending at the end without erasing" },
          { term: "read()", def: "Returning the whole file as one text" },
          { term: "readline()", def: "Returning one line per call" },
        ],
      },
      explanation: {
        ar: "open بوابة، والأوضاع الثلاثة نوايا مختلفة — قراءة أو استئناف أو بدء جديد — وأساليب القراءة تختلف بدرجة الابتلاع.",
        en: "open is the gateway, the three modes are different intents — read, resume, or restart — and the reading methods differ by how much they swallow.",
      },
    },
  ],

  /* ---------------- py-exceptions ---------------- */
  "py-exceptions": [
    {
      id: "py-exceptions-q1",
      conceptId: "py-exceptions",
      type: "mcq",
      prompt: {
        ar: "ما نوع الاستثناء الذي يرفعه السطر int(\"abc\")؟",
        en: "Which exception type does int(\"abc\") raise?",
      },
      options: {
        ar: ["ValueError", "KeyError", "TypeError", "FileNotFoundError"],
        en: ["ValueError", "KeyError", "TypeError", "FileNotFoundError"],
      },
      wrongWhy: {
        ar: [
        "",
        "المشكلة هنا أن المحتوى غير صالح للتحويل، لا أن مفتاحًا ما مفقودًا — نوع النص نفسه سليم.",
        "النوع سليم (نص)؛ TypeError تعني نوعًا خاطئًا، بينما الخلل هنا في محتوى غير صالح للتحويل.",
        "لا يوجد أي ملف يُفتح في هذا السطر؛ الخطأ من محتوى النص غير القابل للتحويل، لا من ملف مفقود.",
        ],
        en: [
        "",
        "The failure here is invalid content for conversion, not a missing key — the string's type itself is fine.",
        "The type is right (text); TypeError means a wrong type, while the defect here is content invalid for conversion.",
        "No file is opened in this line; the error comes from unconvertible string content, not from a missing file.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "النوع سليم (نص) لكن المحتوى غير صالح للتحويل — وهذا بالضبط تعريف ValueError، لا TypeError.",
        en: "The type is right (text) but the content is invalid for conversion — exactly the definition of ValueError, not TypeError.",
      },
    },
    {
      id: "py-exceptions-q2",
      conceptId: "py-exceptions",
      type: "mcq",
      prompt: {
        ar: "أي كتلة تُنفَّذ دائمًا مهما كان مصير المحاولة؟",
        en: "Which block always runs regardless of the attempt's fate?",
      },
      options: {
        ar: ["finally", "else", "except", "try"],
        en: ["finally", "else", "except", "try"],
      },
      wrongWhy: {
        ar: [
        "",
        "else لا تجري إلا عند النجاح — فإن فشلت المحاولة لم تُنفَّذ أبدًا، فهي ليست الكتلة التي تجري دائمًا.",
        "الفشل وحده هو موعد except — ومع السلامة وغياب الخطأ لا تُنفَّذ إطلاقًا.",
        "try هي المحاولة نفسها التي قد يكون مصيرها الخطأ — وهي ليست النهاية الحتمية التي تُنفَّذ في كل حال.",
        ],
        en: [
        "",
        "else runs only on success — if the attempt fails it never runs, so it is not the always-running block.",
        "Failure alone is except's trigger — with safety and no error it never executes at all.",
        "try is the attempt itself whose fate may be error — it is not the inevitable ending that runs in every case.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "finally هي النهاية الحتمية: تُنفَّذ مع الخطأ ومع السلامة — أما else فلا تجري إلا عند النجاح، و except عند الفشل.",
        en: "finally is the inevitable ending: it runs with error and with safety — while else runs only on success, and except on failure.",
      },
    },
    {
      id: "py-exceptions-q3",
      conceptId: "py-exceptions",
      type: "mcq",
      prompt: {
        ar: "ماذا تعني فلسفة EAFP في بايثون؟",
        en: "What does the EAFP philosophy mean in Python?",
      },
      options: {
        ar: ["جرّبوا العمل مباشرة وتلقّفوا الخطأ إن وقع", "افحصوا كل شرط قبل كل خطوة", "تجنّبوا الأخطاء بإبطاء البرنامج", "ارفعوا استثناء في كل دالة"],
        en: ["Attempt the action directly and catch the error if it happens", "Check every condition before every step", "Avoid errors by slowing the program", "Raise an exception in every function"],
      },
      wrongWhy: {
        ar: [
        "",
        "هذا هو فحص كل شرط مقدمًا — الأسلوب نفسه الذي يستبدله EAFP بمحاولة العمل وتلقّف الخطأ.",
        "لا وعد في EAFP بتجنّب الأخطاء؛ هي تحاول العمل وتتلقّف الخطأ إن وقع — ولا شيء فيها عن سرعة البرنامج.",
        "المقصود تلقّف الخطأ بعد محاولة العمل — لا رفع استثناء في كل دالة.",
        ],
        en: [
        "",
        "That is pre-checking every condition — the very style EAFP replaces with attempting the work and catching the error.",
        "EAFP promises no avoidance of errors; it attempts the work and catches the error if it happens — nothing about the program's speed.",
        "The point is catching the error after attempting the work — not raising an exception in every function.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "«من الأسهل طلب المغفرة من الإذن»: نحاول العمل ونتلقف الخطأ بدل فحص كل شرط مقدمًا — الأسلوب الذي تفضّله بايثون.",
        en: "\"Easier to ask forgiveness than permission\": attempt the work and catch the error instead of pre-checking every condition — Python's preferred style.",
      },
    },
    {
      id: "py-exceptions-q4",
      conceptId: "py-exceptions",
      type: "ordering",
      prompt: {
        ar: "رتّبوا مجرى التنفيذ حين ينفجر خطأ في منتصف try:",
        en: "Order the execution flow when an error explodes midway through try:",
      },
      items: {
        ar: [
          "تنفيذ أسطر try حتى سطر الخطأ",
          "رفع الاستثناء وترك بقية try",
          "مطابقة نوعه مع كتلة except المناسبة",
          "تنفيذ معالجة except",
          "تنفيذ finally ثم متابعة ما بعدها",
        ],
        en: [
          "Execute try's lines up to the failing line",
          "Raise the exception and abandon the rest of try",
          "Match its type against the fitting except block",
          "Run the except handler",
          "Run finally then continue past it",
        ],
      },
      explanation: {
        ar: "التدفق منظم: تنفيذ حتى الانفجار، ثم رفع، ثم مطابقة، ثم معالجة، ثم finally حتميًا — لهذا يليق به إغلاق الملفات.",
        en: "The flow is orderly: execute until the explosion, raise, match, handle, then finally inevitably — which is why it suits closing files.",
      },
    },
    {
      id: "py-exceptions-q5",
      conceptId: "py-exceptions",
      type: "matching",
      prompt: {
        ar: "طابقوا كل استثناء بسببه:",
        en: "Match each exception to its cause:",
      },
      pairs: {
        ar: [
          { term: "ValueError", def: "تحويل نص غير رقمي مثل int(\"abc\")" },
          { term: "KeyError", def: "طلب مفتاح غائب من قاموس" },
          { term: "FileNotFoundError", def: "فتح ملف غير موجود في مساره" },
          { term: "TypeError", def: "خلط أنواع متضاربة مثل 1 + \"a\"" },
          { term: "raise", def: "بث استثناء من صنعكم عند شرط مرفوض" },
        ],
        en: [
          { term: "ValueError", def: "Converting a non-numeric text like int(\"abc\")" },
          { term: "KeyError", def: "Requesting a key absent from a dictionary" },
          { term: "FileNotFoundError", def: "Opening a file missing from its path" },
          { term: "TypeError", def: "Mixing conflicting types like 1 + \"a\"" },
          { term: "raise", def: "Broadcasting your own exception on a rejected condition" },
        ],
      },
      explanation: {
        ar: "لكل استثناء بصمة: القيمة الفاسدة، المفتاح الغائب، الملف المفقود، النوع المتضارب — و raise صوتكم أنتم بينها.",
        en: "Each exception has a fingerprint: the corrupt value, the missing key, the lost file, the clashing type — and raise is your own voice among them.",
      },
    },
  ],

  /* ---------------- py-libraries ---------------- */
  "py-libraries": [
    {
      id: "py-libraries-q1",
      conceptId: "py-libraries",
      type: "mcq",
      prompt: {
        ar: "ما الأمر الذي يثبّت مكتبة خارجية مثل requests؟",
        en: "Which command installs a third-party library like requests?",
      },
      options: {
        ar: ["pip install requests", "import requests", "python requests", "install pip requests"],
        en: ["pip install requests", "import requests", "python requests", "install pip requests"],
      },
      wrongWhy: {
        ar: [
        "",
        "الاستيراد ليس تثبيتًا: import لا يعمل إلا بعد أن تكون الحزمة مثبتة، وهو لا ينزّل شيئًا من PyPI.",
        "ليس هذا أمر pip: لا ينزّل الحزمة وتبعياتها من PyPI، فالمثبّت في سطر الأوامر هو pip.",
        "ترتيب الأمر مقلوب: pip هو المثبّت فيأتي أولًا ثم install، لا العكس.",
        ],
        en: [
        "",
        "import isn't installing: it only works after the package is installed, and it downloads nothing from PyPI.",
        "That's not a pip command: it downloads no package or dependencies from PyPI — pip is the command-line installer.",
        "The command is reversed: pip the installer comes first, then install — not the other way round.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "pip هو المثبّت من سطر الأوامر: ينزّل الحزمة وتبعياتها من PyPI؛ أما import فيعمل فقط بعد أن تكون الحزمة مثبتة.",
        en: "pip is the command-line installer: it downloads the package and its dependencies from PyPI; import only works after the package is installed.",
      },
    },
    {
      id: "py-libraries-q2",
      conceptId: "py-libraries",
      type: "mcq",
      prompt: {
        ar: "أي مما يلي من المكتبة القياسية ويعمل بلا تثبيت؟",
        en: "Which of these belongs to the standard library and works with no installation?",
      },
      options: {
        ar: ["json", "requests", "numpy", "pandas"],
        en: ["json", "requests", "numpy", "pandas"],
      },
      wrongWhy: {
        ar: [
        "",
        "تُنزَّل requests من PyPI بـ pip، فهي لا تأتي مع بايثون نفسها ضمن «البطاريات المرفقة».",
        "numpy تحتاج تثبيتًا عبر pip من PyPI، فهي ليست من المكتبة القياسية التي تعمل بلا تثبيت.",
        "مثل requests و numpy، تحتاج pandas إلى التنزيل من PyPI بـ pip قبل استخدامها.",
        ],
        en: [
        "",
        "requests is downloaded from PyPI via pip; it doesn't come with Python itself as part of the \"batteries included\".",
        "numpy needs installing via pip from PyPI; it isn't part of the standard library that works with no installation.",
        "Like requests and numpy, pandas must be downloaded from PyPI via pip before you can use it.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "json يأتي مع بايثون نفسها ضمن «البطاريات المرفقة»، بينما requests و numpy و pandas تُنزَّل من PyPI بـ pip.",
        en: "json arrives with Python itself as part of the \"batteries included\", while requests, numpy and pandas are downloaded from PyPI via pip.",
      },
    },
    {
      id: "py-libraries-q3",
      conceptId: "py-libraries",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة اعتماد مكتبة في مشروع:",
        en: "Order the journey of adopting a library in a project:",
      },
      items: {
        ar: [
          "البحث عن المكتبة المناسبة في PyPI",
          "إنشاء بيئة افتراضية للمشروع",
          "تثبيت الحزمة بـ pip install",
          "استدعاؤها في الشيفرة بـ import",
          "تدوينها في requirements.txt لزملائكم",
        ],
        en: [
          "Search for the right library on PyPI",
          "Create a virtual environment for the project",
          "Install the package with pip install",
          "Call it in code with import",
          "Record it in requirements.txt for colleagues",
        ],
      },
      explanation: {
        ar: "الرحلة الكاملة: اختيار، عزل، تثبيت، استيراد، توثيق — كل خطوة تُبنى على ما قبلها لتصبح البيئة قابلة لإعادة البناء.",
        en: "The full journey: choose, isolate, install, import, document — each step builds on the previous so the environment stays rebuildable.",
      },
    },
    {
      id: "py-libraries-q4",
      conceptId: "py-libraries",
      type: "matching",
      prompt: {
        ar: "طابقوا كل عنصر بدوره في منظومة المكتبات:",
        en: "Match each element to its role in the library ecosystem:",
      },
      pairs: {
        ar: [
          { term: "pip", def: "أداة التثبيت من سطر الأوامر" },
          { term: "PyPI", def: "المستودع العالمي للحزم" },
          { term: "المكتبة القياسية", def: "وحدات تنزل مع اللغة بلا تثبيت" },
          { term: "البيئة الافتراضية", def: "عزل حزم كل مشروع عن غيره" },
          { term: "requirements.txt", def: "قائمة الحزم لإعادة بناء البيئة" },
        ],
        en: [
          { term: "pip", def: "The command-line installation tool" },
          { term: "PyPI", def: "The global package repository" },
          { term: "Standard library", def: "Modules shipping with the language, no install" },
          { term: "Virtual environment", def: "Isolating each project's packages" },
          { term: "requirements.txt", def: "The package list for rebuilding the environment" },
        ],
      },
      explanation: {
        ar: "المنظومة أربع قوى ومستند: pip الأداة، و PyPI المصدر، والمكتبة القياسية الأساس، والبيئة الافتراضية الحصن، والقائمة الوثيقة.",
        en: "The ecosystem is four forces and a document: pip the tool, PyPI the source, the standard library the base, the virtual environment the fortress, the list the record.",
      },
    },
  ],
};
