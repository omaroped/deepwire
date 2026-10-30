/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-dicts — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyDicts: BilingualConcept = {
  "meta": {
    "id": "py-dicts",
    "module": "python",
    "phase": 3,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "القواميس",
    "tagline": "مفتاح يقود إلى قيمة",
    "overview": [
      "القائمة تخاطب مواضعها بالأرقام، أما القاموس (Dictionary) فيخاطب محتواه بالأسماء: أزواج مفتاح وقيمة بين قوسين معقوصين، لكل مفتاح قيمة يقود إليها. والطلب مباشر دائمًا: تكتبون المفتاح بين قوسين مربعين فتصل القيمة فورًا بلا بحث متسلسل — بايثون يحسب للمفتاح رقم تجزئة (Hash) يقوده إلى موقعه. والمفاتيح فريدة: إسناد قيمة لمفتاح موجود يستبدل القديمة ولا يضيف ثانيًا.",
      "ولكل مفتاح شرط واحد صارم: أن يكون قابلًا للتجزئة (Hashable) — أي مستقرًا لا يتغير. النصوص والأرقام والصفوف (Tuples) تصلح مفاتيح، أما القائمة فلا: قابلة للتغيير، ولو تغيّرت لتضلّلت التجزئة طريقها. وللقراءة الآمنة دالة get(): تطلبون المفتاح فتعيد قيمته، وإن لم يوجد أعادت القيمة الافتراضية التي حددتموها بدل أن ينهار البرنامج بخطأ KeyError. وللمرور الشامل items() تسلّمكم كل زوج مفتاح وقيمة معًا، بينما تمرّ حلقة for على القاموس نفسه بالمفاتيح وحدها افتراضيًا.",
      "ومنذ بايثون 3.7 يضمن تعريف اللغة أن القاموس يحفظ ترتيب الإدراج: أول مفتاح دخل هو أول مفتاح يُستقبل عند المرور — وقد كان هذا الترتيب تفصيلة تنفيذ في 3.6 قبل أن يصبح قانونًا. ولبناء القواميس صيغة السطر الواحد أيضًا: بناء القاموس (Dict Comprehension) يولّد الأزواج دفعة واحدة من مصدر تمسحه for. والقواميس في بايثون أعمق من كونها نوعًا من الأنواع: أسماء الوحدات وخصائص الكائنات وبيانات JSON القادمة من الويب تعيش كلها في قواميس."
    ],
    "analogy": {
      "title": "خزانة أدراج معنونة",
      "text": "في مكتب موظف الجمارك خزانة أدراج، على كل درج ملصق باسم الملف الذي بداخله: «جوازات»، و«تأشيرات»، و«رسوم». لا يفتش الموظف درجًا درجًا؛ يقرأ الملصق فيمدّ يده إلى الدراج مباشرة — هذا هو المفتاح يقود إلى القيمة. والملصقات لا تتكرر: درج واحد لكل اسم، وكل محتوى جديد تحت الملصق نفسه يستبدل القديم. والأدراج الجديدة تُثبَّت بجانب بعضها بترتيب الإضافة — لا بترتيب أبجدي ولا غيره."
    },
    "keyTerms": [
      {
        "term": "Dictionary",
        "ar": "القاموس",
        "definition": "بنية تخزن أزواج مفتاح وقيمة وتصل إلى القيمة عبر مفتاحها."
      },
      {
        "term": "Key",
        "ar": "المفتاح",
        "definition": "التسمية الفريدة التي تقود إلى قيمتها داخل القاموس."
      },
      {
        "term": "Hashable",
        "ar": "قابل للتجزئة",
        "definition": "شرط المفتاح: قيمة مستقرة يمكن حساب رقم تجزئة لها؛ القوائم مستبعدة."
      },
      {
        "term": "get()",
        "ar": "الجلب الآمن",
        "definition": "يعيد قيمة المفتاح أو قيمة افتراضية بدل رفع KeyError."
      },
      {
        "term": "items()",
        "ar": "الأزواج",
        "definition": "يسلّم أزواج المفتاح والقيمة واحدًا واحدًا بترتيب الإدراج."
      },
      {
        "term": "Dict Comprehension",
        "ar": "بناء القاموس بسطر",
        "definition": "صيغة {k: v for ...} تبني قاموسًا كاملًا من مصدر واحد."
      }
    ],
    "realWorld": [
      "بيانات JSON القادمة من أي واجهة ويب تتحول في بايثون إلى قواميس مباشرة عبر مكتبة json القياسية: مفاتيح نصية وقيم من كل الأنواع — هكذا يتكلم الويب مع بايثون.",
      "ترتيب الإدراج صار مكفولًا في بايثون 3.7 بفضل القواميس المدمجة التي قدّمها ريموند هتينغر عام 2016، وقد وفّرت نحو ربع ذاكرة القواميس التي قبلها.",
      "النمط os.environ.get(\"PORT\", \"8000\") يقرأ إعدادات النشر في خوادم حقيقية: جلب بقيمة افتراضية بدل انهيار الخدمة عند غياب المتغير."
    ]
  },
  "en": {
    "title": "Dictionaries",
    "tagline": "A key that leads to a value",
    "overview": [
      "A list addresses its contents by number; a dictionary addresses them by name: key-value pairs between curly braces, each key leading to its value. The request is always direct: you write the key in square brackets and the value arrives instantly with no sequential search — Python computes a hash for the key that leads it to its slot. And keys are unique: assigning to an existing key replaces the old value rather than adding a second.",
      "Every key faces one strict requirement: it must be hashable — stable, unchanging. Strings, numbers and tuples qualify; a list does not: it's mutable, and if it changed, its hash would lead astray. For safe reading there's get(): you ask for a key and get its value, or — if it's absent — the default you specified, instead of the program crashing with a KeyError. For a full walkthrough, items() hands you every key-value pair together, while a for loop over the dictionary itself passes over the keys alone by default.",
      "Since Python 3.7 the language definition guarantees a dictionary preserves insertion order: the first key to enter is the first received when walking through — an implementation detail in 3.6 before it became law. Dictionaries get a one-line builder too: the dict comprehension yields the pairs in a single pass from a source swept by a for. And dictionaries run deeper than being one type among many: module names, object attributes and JSON data arriving from the web all live inside dictionaries."
    ],
    "analogy": {
      "title": "The customs officer's labeled drawers",
      "text": "In the customs clerk's office stands a drawer cabinet, each drawer labeled with the file it holds: \"passports\", \"visas\", \"fees\". The clerk never rummages drawer by drawer; he reads the label and reaches straight for the drawer — that's a key leading to its value. Labels never repeat: one drawer per name, and any new content filed under an existing label replaces the old. New drawers are mounted beside the others in the order they were added — not alphabetically, not by any other scheme."
    },
    "keyTerms": [
      {
        "term": "Dictionary",
        "ar": "Dictionary",
        "definition": "A structure storing key-value pairs, reaching each value through its key."
      },
      {
        "term": "Key",
        "ar": "Key",
        "definition": "The unique label that leads to its value inside the dictionary."
      },
      {
        "term": "Hashable",
        "ar": "Hashable",
        "definition": "The key's requirement: a stable value whose hash can be computed; lists are excluded."
      },
      {
        "term": "get()",
        "ar": "get()",
        "definition": "Returns the key's value or a default instead of raising KeyError."
      },
      {
        "term": "items()",
        "ar": "items()",
        "definition": "Hands over key-value pairs one by one in insertion order."
      },
      {
        "term": "Dict Comprehension",
        "ar": "Dict comprehension",
        "definition": "The {k: v for ...} form building a whole dictionary from one source."
      }
    ],
    "realWorld": [
      "JSON arriving from any web API turns directly into dictionaries via Python's standard json library: string keys and values of every type — that's how the web speaks to Python.",
      "Insertion order became guaranteed in Python 3.7 thanks to the compact dictionaries Raymond Hettinger presented in 2016, which also saved roughly a quarter of the memory.",
      "The pattern os.environ.get(\"PORT\", \"8000\") reads deployment settings on real servers: a fetch with a default instead of the service crashing on a missing variable."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "cabinet",
        "title": "درج بكل ملصق",
        "narration": "الفكرة: القاموس يخزّن أزواجًا، كل مفتاح يقود إلى قيمته، ويُكتب بين أقواس معقوفة. على المسرح السطر ⁦user = {\"الاسم\": \"سارة\", …}⁩ وخزانة فيها 3 أدراج، على كل درج ملصق المفتاح فوق قيمته. مثال بالأرقام: في ⁦user⁩ ثلاثة أزواج هي الاسم والمدينة والعمر، وقيمة العمر ⁦27⁩، فيعطي ⁦len(user)⁩ الناتج ⁦3⁩. خطأ شائع: يظن مبتدئٌ أن القيمة تُقرأ بموقع رقمي مثل ⁦user[0]⁩، والصحيح أن المفتاح هو العنوان، فيظهر ⁦KeyError: 0⁩. في الواقع: القواميس هي الشكل الذي تصل به بيانات JSON إلى بايثون، وكل كائن فيها يصير قاموسًا.",
        "duration": 11
      },
      {
        "id": "lookup",
        "title": "القفزة المباشرة",
        "narration": "الفكرة: القاموس يقفز إلى القيمة مباشرة من مفتاحها دون مسح الأدراج واحدًا واحدًا، أما القائمة فتفحص خانة بعد خانة. على المسرح السطر ⁦user[\"المدينة\"]⁩ يطلق شارة المفتاح فتهبط على الدرج مباشرة، بينما يمسح الإطار القائمة الموازية في ⁦4 scans⁩. مثال بالأرقام: القائمة احتاجت 4 فحوص لتصل إلى «المدينة»، والقاموس احتاج قفزة واحدة وأعطى ⁦\"الرياض\"⁩. خطأ شائع: يظن مبتدئٌ أن القاموس يبحث عن القيمة بمسح كل المفاتيح فيبطؤ كلما كبر، والصحيح أن التجزئة تقوده إلى الموضع مباشرة. في الواقع: طلب مفتاح غير موجود مثل ⁦user[\"الهاتف\"]⁩ يرفع ⁦KeyError: 'الهاتف'⁩.",
        "duration": 12
      },
      {
        "id": "get",
        "title": "جلب بلا انهيار",
        "narration": "الفكرة: الدالة ⁦get⁩ تجلب القيمة وتعيد بديلًا تحدده أنت إن غاب المفتاح، فلا ينهار البرنامج. على المسرح السطر ⁦user.get(\"الهاتف\", \"—\")⁩ يبحث عن مفتاح ليس بين الأدراج الثلاثة، فتظهر علامة الغياب ثم تعود الشارة ⁦\"—\"⁩ إلى الجيب بدل الإنذار. مثال بالأرقام: النتيجة ⁦\"—\"⁩، وعدد الأزواج بعد الاستدعاء يبقى ⁦3⁩ كما كان. خطأ شائع: يظن مبتدئٌ أن ⁦get⁩ تضيف المفتاح المفقود إلى القاموس، والصحيح أنها تقرأ فقط، فيبقى ⁦len(user)⁩ يساوي ⁦3⁩. في الواقع: الكود الذي يقرأ إعدادات أو ردود خوادم ناقصة يستعمل ⁦get⁩ كي لا ينكسر عند فقد حقل.",
        "duration": 11
      },
      {
        "id": "items",
        "title": "الأزواج بترتيب الإدراج",
        "narration": "الفكرة: ⁦for k, v in user.items()⁩ تمرّ على الأزواج وتسلّم في كل دورة مفتاحًا وقيمته معًا، وبترتيب الإدراج الذي كُتبت به. على المسرح الأدراج الثلاثة تُعرض بالترتيب: الاسم ثم المدينة ثم العمر، والسطر ⁦print(user)⁩ تحته نتيجته مرتبة كذلك. مثال بالأرقام: الدورات 3، وفي الثالثة يكون المفتاح ⁦\"العمر\"⁩ وقيمته ⁦27⁩، ويطبع ⁦print(user)⁩ القاموس كله بالترتيب نفسه. خطأ شائع: يظن مبتدئٌ أن ترتيب القاموس عشوائي أو أبجدي، والصحيح أنه ترتيب الإضافة نفسه ولا يتغير بتغيير الحروف. في الواقع: توثيق بايثون يكفل منذ الإصدار 3.7 أن القاموس يحفظ ترتيب الإدراج.",
        "duration": 12
      },
      {
        "id": "comprehension",
        "title": "قاموس يولد في سطر",
        "narration": "الفكرة: فهم القاموس يبني قاموسًا جديدًا في سطر واحد من مصدر تمرّ عليه ⁦for⁩، فيتحول كل عنصر إلى مفتاح وقيمة. على المسرح السطر ⁦squares = {n: n**2 for n in (1, 2, 3)}⁩ يعمل فتُثبَّت الأدراج بترتيب المرور، وتحته الناتج ⁦{ 1: 1, 2: 4, 3: 9 }⁩. مثال بالأرقام: العناصر 3 فنتج 3 أزواج، وقيمة المفتاح ⁦3⁩ هي ⁦9⁩ لأن ⁦3**2⁩ تساوي ⁦9⁩. خطأ شائع: يظن مبتدئٌ أن الفهم يعدّل قاموسًا قديمًا، والصحيح أنه يبني قاموسًا جديدًا في كل مرة ولا يمسّ المصدر. في الواقع: يستعمل المبرمجون هذه الصيغة لقلب جدول بيانات إلى قاموس قابل للبحث بسطر واحد. سؤال سريع: كم يساوي ⁦squares[3]⁩ بعد هذا السطر؟ أ) ⁦6⁩ ب) ⁦9⁩ ج) ⁦KeyError⁩. الجواب: ب — المفتاح ⁦3⁩ موجود وقيمته ⁦3**2⁩ أي ⁦9⁩.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "cabinet",
        "title": "A label on every drawer",
        "narration": "The idea: A dictionary stores pairs, each key leading to its value, and is written in curly braces. On stage the line user = {\"الاسم\": \"سارة\", …} and a cabinet with 3 drawers, each with the key label above its value. Worked example: user holds three pairs, name, city and age, the age value is 27, so len(user) gives 3. Common mistake: Beginners think a value is read by numeric position like user[0] — in truth the key is the address, so KeyError: 0 appears. In real life: dictionaries are the shape in which JSON data arrives in Python, where every object becomes a dictionary.",
        "duration": 11
      },
      {
        "id": "lookup",
        "title": "The direct jump",
        "narration": "The idea: A dictionary jumps straight to the value from its key without scanning the drawers one by one, while a list inspects cell after cell. On stage the line user[\"المدينة\"] launches the key chip which lands on its drawer directly, while the frame scans the parallel list in 4 scans. Worked example: the list needed 4 checks to reach \"city\", the dictionary needed one jump and gave \"الرياض\". Common mistake: Beginners think a dictionary looks for a value by scanning every key, so it slows as it grows — in truth hashing leads it straight to the slot. In real life: asking for a missing key such as user[\"الهاتف\"] raises KeyError: 'الهاتف'.",
        "duration": 12
      },
      {
        "id": "get",
        "title": "Fetching without crashing",
        "narration": "The idea: The function get fetches the value and returns a fallback you choose if the key is missing, so the program does not crash. On stage the line user.get(\"الهاتف\", \"—\") looks for a key that is not among the three drawers, the missing mark appears, then the chip \"—\" returns to the pocket instead of an alarm. Worked example: the result is \"—\", and the number of pairs after the call stays 3 as it was. Common mistake: Beginners think get adds the missing key to the dictionary — in truth it only reads, so len(user) stays 3. In real life: code that reads settings or incomplete server replies uses get so it does not break when a field is missing.",
        "duration": 11
      },
      {
        "id": "items",
        "title": "Pairs in insertion order",
        "narration": "The idea: for k, v in user.items() walks the pairs and hands over a key and its value together each turn, in the insertion order they were written in. On stage the three drawers show in order: name, then city, then age, and the line print(user) beneath carries its result in the same order. Worked example: there are 3 turns, in the third the key is \"العمر\" and its value 27, and print(user) prints the whole dictionary in the same order. Common mistake: Beginners think a dictionary's order is random or alphabetical — in truth it is the order of insertion and does not change with the letters. In real life: the Python documentation guarantees since version 3.7 that a dictionary keeps insertion order.",
        "duration": 12
      },
      {
        "id": "comprehension",
        "title": "A dictionary born in one line",
        "narration": "The idea: A dictionary comprehension builds a new dictionary in one line from a source that a for walks over, turning each item into a key and a value. On stage the line squares = {n: n**2 for n in (1, 2, 3)} runs and the drawers mount in pass order, with the result { 1: 1, 2: 4, 3: 9 } beneath. Worked example: there are 3 items so 3 pairs came out, and the value of key 3 is 9 because 3**2 equals 9. Common mistake: Beginners think the comprehension edits an old dictionary — in truth it builds a new dictionary each time and does not touch the source. In real life: programmers use this form to turn a table of data into a searchable dictionary in one line. Quick check: what does squares[3] equal after this line? a) 6 b) 9 c) KeyError. Answer: b — the key 3 exists and its value is 3**2, that is 9.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "مفتاح يقفز إلى درجه مباشرة، و get يعيد القيمة الافتراضية بهدوء بينما تمرّ أزواج items بترتيب إدراجها",
    "en": "A key jumps straight to its drawer, get() calmly returns the default, and items() pairs stream past in insertion order"
  }
};
