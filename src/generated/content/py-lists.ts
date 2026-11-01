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
        "narration": "الفكرة: القائمة رف مرتب يحفظ عناصره بترتيبها، ولكل عنصر فهرس يبدأ من الصفر. على المسرح السطر ⁦fruits = [\"تمر\", \"قهوة\", \"هيل\"]⁩ ويُبنى الرف خانة خانة، وتُختم تحته بطاقات الفهارس 0 و1 و2 مع عبارة «الترقيم من الصفر». مثال بالأرقام: في الرف 3 عناصر، فهارسها 0 و1 و2، و⁦len(fruits)⁩ يعطي 3. خطأ شائع: يظن مبتدئٌ أن أول عنصر فهرسه 1، والصحيح أنه 0، وأن آخر فهرس يساوي الطول ناقص 1. في الواقع: قائمة المهام أو سلة المشتريات في أي برنامج تُحفظ عادة قائمةً مرتبة بهذا الشكل.",
        "duration": 11
      },
      {
        "id": "index",
        "title": "العنوان المباشر والسالب",
        "narration": "الفكرة: الفهرس الموجب يعدّ من بداية الرف، والفهرس السالب يعدّ من نهايته. على المسرح نقطة ⁦fruits[0]⁩ تطير مباشرة إلى الخانة الأولى فتقرأ ⁦\"تمر\"⁩، ونقطة ⁦fruits[-1]⁩ تقفز إلى الخلف خانة خانة حتى تقرأ ⁦\"هيل\"⁩، مع عبارتي «قفزة مباشرة» و«قفزة معكوسة». مثال بالأرقام: ⁦fruits[0]⁩ يعطي ⁦\"تمر\"⁩، و⁦fruits[-1]⁩ يعطي ⁦\"هيل\"⁩ وهو نفسه ⁦fruits[2]⁩ في رف من 3 عناصر. خطأ شائع: يظن مبتدئٌ أن ⁦fruits[3]⁩ يعطي آخر عنصر، والصحيح أنه يرفع ⁦IndexError: list index out of range⁩ لأن آخر فهرس هو 2. في الواقع: ⁦[-1]⁩ هي الطريقة المعتادة لقراءة آخر رسالة أو آخر قراءة في سجل دون معرفة طوله.",
        "duration": 12
      },
      {
        "id": "mutate",
        "title": "تنمو وتنكمش في مكانها",
        "narration": "الفكرة: القائمة تنمو وتنكمش في مكانها: ⁦append⁩ تضيف عنصرًا إلى النهاية، و⁦pop⁩ تنزع آخر عنصر وتعيده. على المسرح الرف يبدأ ⁦len 3⁩، فتلتحق خانة ⁦append(\"سكر\")⁩ ويصير ⁦len 4⁩، ثم ترتفع الخانة نفسها مع ⁦pop()⁩ ← ⁦\"سكر\"⁩ ويعود ⁦len 3⁩، مع عبارة «تتغير في مكانها: لا نسخ ولا استبدال». مثال بالأرقام: الطول ينتقل من 3 إلى 4 ثم يعود إلى 3، و⁦pop()⁩ يعيد ⁦\"سكر\"⁩. خطأ شائع: يظن مبتدئٌ أن ⁦append⁩ تعيد قائمة جديدة فيكتب ⁦fruits = fruits.append(\"سكر\")⁩، والصحيح أنها تعدّل القائمة في مكانها وتعيد ⁦None⁩، فيضيع الرف من الاسم. في الواقع: الطوابير ومكدسات «تراجع» في المحررات تُبنى على إضافة عنصر إلى النهاية ونزعه منها.",
        "duration": 12
      },
      {
        "id": "slice",
        "title": "شريحة بحد مستثنى",
        "narration": "الفكرة: الشريحة ⁦[1:3]⁩ تنسخ جزءًا من القائمة من الفهرس الأول حتى ما قبل الثاني، فالحد الأيمن مستثنى. على المسرح نافذة تنزلق فوق الرف ⁦تمر⁩ و⁦قهوة⁩ و⁦هيل⁩ و⁦سكر⁩ وتستقر بين البوابة اليسرى ⁦1 · ضمن⁩ واليمنى ⁦3 · خارج⁩ المعلّمة «مستثنى»، فترتفع نسختان إلى رف جديد ويظهر السطر ⁦fruits[1:3] = [\"قهوة\", \"هيل\"]⁩. مثال بالأرقام: من رف فيه 4 عناصر تأخذ الشريحة الفهرسين 1 و2، أي عنصرين اثنين، وهو 3 ناقص 1، ويبقى الأصل بعناصره الأربعة. خطأ شائع: يظن مبتدئٌ أن ⁦[1:3]⁩ تشمل الفهرس 3، والصحيح أنها تتوقف قبله فلا يدخل ⁦\"سكر\"⁩. في الواقع: الشريحة ⁦[:2]⁩ تأخذ أول عنصرين من أي قائمة، مثل أول نتيجتين في ترتيب.",
        "duration": 11
      },
      {
        "id": "comprehension",
        "title": "قائمة تولد في سطر",
        "narration": "الفكرة: الفهم بالقوائم يبني قائمة كاملة في سطر واحد: تعبير يُطبَّق على كل عنصر من مصدر. على المسرح السطر ⁦squares = [n**2 for n in (1, 2, 3)]⁩، والنقاط 1 و2 و3 تركب السير إلى آلة ⁦n**2⁩ فتخرج 1 و4 و9 على رف النتائج، مع عبارة «تولد في سطر». مثال بالأرقام: 3 عناصر تدخل و3 تخرج، و⁦squares⁩ تساوي ⁦[1, 4, 9]⁩ ومجموعها 14. خطأ شائع: يظن مبتدئٌ أن الفهم بالقوائم يغيّر المصدر نفسه، والصحيح أنه يبني قائمة جديدة ويترك ⁦(1, 2, 3)⁩ كما هو. في الواقع: تحويل قائمة أسعار أو أسماء دفعة واحدة يُكتب غالبًا بهذا السطر بدل حلقة ⁦for⁩ من ثلاثة أسطر. سؤال سريع: ما قيمة ⁦squares[-1]⁩ على المسرح؟ أ) 3 ب) 9 ج) 1. الجواب: ب — آخر عنصر في ⁦[1, 4, 9]⁩ هو 9، أي ⁦3**2⁩.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "shelf",
        "title": "A shelf numbered from zero",
        "narration": "The idea: A list is an ordered shelf that keeps its items in order, and each item has an index that starts at zero. On stage the line fruits = [\"تمر\", \"قهوة\", \"هيل\"] runs and the shelf assembles cell by cell, with the index tags 0, 1 and 2 stamping beneath it and the words \"numbered from zero\". Worked example: the shelf holds 3 items, their indexes are 0, 1 and 2, and len(fruits) gives 3. Common mistake: Beginners think the first item's index is 1 — in truth it is 0, and the last index equals the length minus 1. In real life: a to-do list or a shopping cart in any program is usually kept as an ordered list like this.",
        "duration": 11
      },
      {
        "id": "index",
        "title": "Direct and negative addressing",
        "narration": "The idea: A positive index counts from the start of the shelf, and a negative index counts from its end. On stage the fruits[0] dot flies straight into the first cell and reads \"تمر\", while the fruits[-1] dot hops backward cell by cell until it reads \"هيل\", with the words \"direct jump\" and \"reverse jump\". Worked example: fruits[0] gives \"تمر\", and fruits[-1] gives \"هيل\", which is the same as fruits[2] on a shelf of 3 items. Common mistake: Beginners think fruits[3] gives the last item — in truth it raises IndexError: list index out of range, because the last index is 2. In real life: [-1] is the usual way to read the latest message or the latest reading in a log without knowing its length.",
        "duration": 12
      },
      {
        "id": "mutate",
        "title": "Growing and shrinking in place",
        "narration": "The idea: A list grows and shrinks in place — append adds an item at the end, and pop removes the last item and returns it. On stage the shelf starts at len 3, the append(\"سكر\") cell docks and it becomes len 4, then that same cell lifts out with pop() → \"سكر\" and it is len 3 again, with the words \"changes in place: no copy, no replacement\". Worked example: the length goes from 3 to 4 and back to 3, and pop() returns \"سكر\". Common mistake: Beginners think append returns a new list and write fruits = fruits.append(\"سكر\") — in truth it changes the list in place and returns None, so the name loses the shelf. In real life: queues and the \"undo\" stacks in editors are built on adding an item at the end and removing it from there.",
        "duration": 12
      },
      {
        "id": "slice",
        "title": "A slice with an excluded bound",
        "narration": "The idea: The slice [1:3] copies part of the list from the first index up to just before the second — the right bound is excluded. On stage a window glides over the shelf تمر, قهوة, هيل and سكر and settles between the left gate 1 · ضمن and the right gate 3 · خارج, marked \"excluded\"; two copies rise to a new shelf and the line fruits[1:3] = [\"قهوة\", \"هيل\"] appears. Worked example: from a shelf of 4 items the slice takes indexes 1 and 2 — 2 items, which is 3 minus 1 — and the original keeps all four. Common mistake: Beginners think [1:3] includes index 3 — in truth it stops before it, so \"سكر\" does not get in. In real life: the slice [:2] takes the first two items of any list, such as the top two results of a ranking.",
        "duration": 11
      },
      {
        "id": "comprehension",
        "title": "A list born in one line",
        "narration": "The idea: A list comprehension builds a whole list in one line — an expression applied to every item of a source. On stage the line squares = [n**2 for n in (1, 2, 3)] runs; the dots 1, 2 and 3 ride the conveyor into the n**2 machine and 1, 4 and 9 come out onto the result shelf, with the words \"born in one line\". Worked example: 3 items go in and 3 come out, squares equals [1, 4, 9], and their sum is 14. Common mistake: Beginners think a comprehension changes the source itself — in truth it builds a new list and leaves (1, 2, 3) as it was. In real life: transforming a list of prices or names in one go is often written as this line instead of a three-line for loop. Quick check: what is squares[-1] on stage? a) 3 b) 9 c) 1. Answer: b — the last item of [1, 4, 9] is 9, which is 3**2.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "عنصر يهبط بـ append في نهاية الرف، ثم يقصّ [1:3] شريحة تنبثق أمام القائمة الأصلية",
    "en": "An item lands via append at the shelf's end, then a [1:3] slice peels off in front of the original list"
  }
};
