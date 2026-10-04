/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-lists — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyLists: BilingualConcept = {
  "meta": {
    "id": "py-lists",
    "module": "python",
    "phase": 3,
    "order": 1,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "القوائم",
    "tagline": "تسلسل مرتب قابل للتغيير",
    "overview": [
      "حين تجتمع قيم متعددة تحت اسم واحد مرتبةً كما دخلت، تكون القائمة (List): أقواس مربعة تفصلها فواصل. القائمة تحفظ الترتيب أمانة: العنصر الذي دخل أولًا يبقى أولًا مهما طال عمر البرنامج. وكل عنصر فيه عنوان رقمي يسمى الفهرس (Index) يبدأ من الصفر لا من الواحد، ويقبل العد التنازلي بالسالب: [-1] هو الأخير دائمًا. وهي أيضًا قابلة للتغيير (Mutable): تعدّلونها في مكانها دون نسخ ولا استبدال.",
      "وتنمو القائمة وتنكمش بأوامر مباشرة: append يُلحق عنصرًا جديدًا في النهاية حيث يهبط دائمًا، و insert يدخل عنصرًا في الموضع الذي تختارونه فيزحف ما بعده خطوة، و remove يحذف أول ظهور للقيمة التي تسمّونها. ولقراءة جزء متصل من القائمة هناك التقطيع (Slicing): الصيغة [1:3] تعيد العنصرين من الفهرس 1 حتى ما قبل الفهرس 3 — فحد النهاية مستثنى هنا أيضًا كما في range(). بهذه الأدوات وحدها تُدار جداول كاملة في البرامج اليومية.",
      "ثم تأتي الصيغة التي يعرف بها أهل بايثون: بناء القائمة بسطر واحد (List Comprehension). بين قوسين مربعين تكتبون التعبير، ثم for تمسح المصدر، وربما if يصفّي ما لا تريدون. ما كان يعني حلقة فارغة و append متكررًا يصبح سطرًا واحدًا يُقرأ كالجملة — وهذا الأسلوب هو الفارق بين كود يعمل وكود يُقرأ."
    ],
    "analogy": {
      "title": "قائمة ضيوف العزيمة",
      "text": "تكتب ربة البيت أسماء المدعوين بالترتيب الذي دعتهم به، وترقم في الهامش من الصفر: الضيف الأول فهرسه 0. تأتي اعتذارات فتُشطب الأسماء (remove)، ويُضاف متأخرون في آخر السطر (append)، وربما يُقدَّم ضيف مهم في أول القائمة فيزحف البقية (insert). والترتيب في ورقتها محفوظ دائمًا كما كُتب، وآخر اسم في الورقة تصلون إليه مباشرة من الأسفل — تمامًا كما يقرأ [-1] آخر القائمة بلا عدّ."
    },
    "keyTerms": [
      {
        "term": "List",
        "ar": "القائمة",
        "definition": "تسلسل مرتب قابل للتغيير يُكتب بين قوسين مربعين مفصولًا بفواصل."
      },
      {
        "term": "Index",
        "ar": "الفهرس",
        "definition": "موضع العنصر ويبدأ من 0؛ والسالب يعدّ من النهاية."
      },
      {
        "term": "Slice",
        "ar": "الشريحة",
        "definition": "استخراج جزء متصل بالصيغة [بداية:نهاية] مع استثناء حد النهاية."
      },
      {
        "term": "append()",
        "ar": "الإلحاق",
        "definition": "دالة تضيف عنصرًا واحدًا في نهاية القائمة مباشرة."
      },
      {
        "term": "Mutable",
        "ar": "قابل للتغيير",
        "definition": "تعديل المحتوى في مكانه دون إنشاء كائن جديد."
      },
      {
        "term": "List Comprehension",
        "ar": "بناء القائمة بسطر",
        "definition": "صيغة واحدة تبني قائمة كاملة: تعبير ثم for ثم تصفية اختيارية بـ if."
      }
    ],
    "realWorld": [
      "قوائم بايثون مصفوفات ديناميكية: تنمو بالحجز الزائد، فيبقى الإلحاق append رخيصًا في المتوسط — تفصيلة تنفيذية في CPython تُدرَّس في مقررات هياكل البيانات.",
      "وحدة csv القياسية تعيد كل سطر من ملفكم الجدولي قائمةً من القيم النصية: صفوف إكسل وسجلات العملاء تتحول إلى قوائم قبل أي معالجة.",
      "صيغة بناء القائمة وصلت بايثون في الإصدار 2.0 عام 2000 مستوحاة من مفهوم الـ Comprehension في لغة SETL، وصارت علامة الأسلوب البايثوني الأشهر."
    ]
  },
  "en": {
    "title": "Lists",
    "tagline": "An ordered, mutable sequence",
    "overview": [
      "When several values gather under one name, kept in the order they arrived, you have a list: square brackets with commas between items. A list guards order as a trust: the element that entered first stays first for the life of the program. Every element carries a numeric address called the index, starting from zero, not one — and accepting negative countdown: [-1] is always the last. And it's mutable: you edit it in place, no copying or replacement required.",
      "Lists grow and shrink on direct command: append attaches a new element at the very end where it always lands, insert slides an element into a position you choose and pushes the rest back a step, and remove deletes the first occurrence of a value you name. To read a contiguous stretch there's slicing: the form [1:3] returns the elements from index 1 up to but excluding index 3 — the stop bound is excluded here too, exactly as in range(). Whole everyday tables are managed with these tools alone.",
      "Then arrives the form Python programmers are known by: the list comprehension. Inside one pair of square brackets you write an expression, then a for sweeping the source, and perhaps an if filtering what you don't want. What once meant an empty loop and repeated append becomes a single line that reads like a sentence — and that style is the difference between code that runs and code that gets read."
    ],
    "analogy": {
      "title": "The invitation list for the feast",
      "text": "The hostess writes the guests' names in the order she invited them, numbering from zero in the margin: the first guest has index 0. Regrets arrive and names get struck through (remove); latecomers are appended at the last line (append); and a VIP might be pushed to the top of the list, everyone else shifting down (insert). The order on her sheet is preserved exactly as written — and the last name on the sheet can be reached straight from the bottom, just as [-1] reads the list's end without counting."
    },
    "keyTerms": [
      {
        "term": "List",
        "ar": "List",
        "definition": "An ordered, mutable sequence written between square brackets, separated by commas."
      },
      {
        "term": "Index",
        "ar": "Index",
        "definition": "An element's position, starting at 0; negatives count back from the end."
      },
      {
        "term": "Slice",
        "ar": "Slice",
        "definition": "Extracting a contiguous part as [start:stop], with the stop bound excluded."
      },
      {
        "term": "append()",
        "ar": "append()",
        "definition": "A method adding exactly one element directly at the list's end."
      },
      {
        "term": "Mutable",
        "ar": "Mutable",
        "definition": "Editable in place without creating a new object."
      },
      {
        "term": "List Comprehension",
        "ar": "List comprehension",
        "definition": "A one-line form building a whole list: expression, then for, then optional if filtering."
      }
    ],
    "realWorld": [
      "Python lists are dynamic arrays: they grow by over-allocating, keeping append cheap on average — an implementation detail of CPython taught in data-structure courses.",
      "The standard csv module returns each row of your spreadsheet file as a list of string values: Excel rows and customer records turn into lists before any processing.",
      "List comprehensions arrived in Python 2.0 in the year 2000, inspired by the comprehension concept in the SETL language — and became the most famous hallmark of Pythonic style."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "shelf",
        "title": "رف يرقم من الصفر",
        "narration": "أمامكم قائمة من ثلاثة عناصر: «تمر» في الفهرس 0، و«قهوة» في 1، و«هيل» في 2. الترتيب الذي ترونه هو ترتيب الإدخال نفسه — القائمة لا تعيد ترتيب نفسها أبدًا. ورقم الفهرس يبدأ من الصفر لا من الواحد.",
        "duration": 11
      },
      {
        "id": "index",
        "title": "العنوان المباشر والسالب",
        "narration": "الآن نطلب fruits[0]: المؤشر يقفز إلى «تمر» مباشرة. وبضغطة سالبة ينعكس الاتجاه: fruits[-1] يقفز إلى «هيل» — آخر عنصر — دون المرور بالبقية. ولو طلبتم فهرسًا خارج الحدود أومض إنذار IndexError.",
        "duration": 12
      },
      {
        "id": "mutate",
        "title": "تنمو وتنكمش في مكانها",
        "narration": "append يلحق «زعفران» في نهاية الرف: أربع خانات الآن. ثم remove يحذف «قهوة» فتنزاح الخانات إلى الأمام: «هيل» صار فهرسه 1. القائمة نفسها تتغير في مكانها — لا نسخ ولا استبدال.",
        "duration": 12
      },
      {
        "id": "slice",
        "title": "شريحة بحد مستثنى",
        "narration": "المقصّ يهبط الآن: [1:3] يقتطع من الفهرس 1 حتى ما قبل 3 — عنصران فقط: «هيل» و«زعفران». حد البداية داخل، وحد النهاية خارج دائمًا. والقائمة الأصلية بقيت كاملة في مكانها؛ ما في يدكم نسخة مقصوصة.",
        "duration": 11
      },
      {
        "id": "comprehension",
        "title": "قائمة تولد في سطر",
        "narration": "سطر واحد يتوهج: [x * x for x in range(5)] — المصدر يمرر 0 ثم 1 ثم 2، والتعبير يربّع كل رقم فتولد خانة جديدة: 0، 1، 4، 9، 16. خمس خانات وُلدت بلا حلقة تقليدية ولا append — هذه هي الصيغة التي يُعرف بها كود بايثون.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "shelf",
        "title": "A shelf numbered from zero",
        "narration": "A list of three items faces you: \"dates\" at index 0, \"coffee\" at 1, \"cardamom\" at 2. The order you see is exactly the order of entry — a list never reorders itself. And the index numbering starts from zero, not one.",
        "duration": 11
      },
      {
        "id": "index",
        "title": "Direct and negative addressing",
        "narration": "Now we request fruits[0]: the pointer jumps straight to \"dates\". One negative press flips the direction: fruits[-1] leaps to \"cardamom\" — the last element — without walking the rest. Ask for an index out of bounds and an IndexError alarm flashes.",
        "duration": 12
      },
      {
        "id": "mutate",
        "title": "Growing and shrinking in place",
        "narration": "append attaches \"saffron\" at the shelf's end: four slots now. Then remove deletes \"coffee\" and the slots shift forward: \"cardamom\" now holds index 1. The very same list is changing in place — no copy, no replacement.",
        "duration": 12
      },
      {
        "id": "slice",
        "title": "A slice with an excluded bound",
        "narration": "The scissors come down now: [1:3] cuts from index 1 up to before 3 — two elements only: \"cardamom\" and \"saffron\". The start bound is in, the stop bound always out. The original list stays whole in its place; what you hold is a cut copy.",
        "duration": 11
      },
      {
        "id": "comprehension",
        "title": "A list born in one line",
        "narration": "One line glows: [x * x for x in range(5)] — the source passes 0, then 1, then 2, and the expression squares each number as a new slot is born: 0, 1, 4, 9, 16. Five slots born with no classic loop and no append — this is the form Python code is known by.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "عنصر يهبط بـ append في نهاية الرف، ثم يقصّ [1:3] شريحة تنبثق أمام القائمة الأصلية",
    "en": "An item lands via append at the shelf's end, then a [1:3] slice peels off in front of the original list"
  }
};
