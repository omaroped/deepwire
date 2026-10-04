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
        "narration": "خزانة من ثلاثة أدراج أمامكم، على كل درج ملصق فوق قيمته: «الاسم»، و«المدينة»، و«العمر». كل درج زوج مكتمل: مفتاح يقود إلى قيمة — هذا هو القاموس {key: value}.",
        "duration": 11
      },
      {
        "id": "lookup",
        "title": "القفزة المباشرة",
        "narration": "نطلب user[\"الاسم\"]: لا تفتيش متسلسل ولا عدّ — اليد تقفز إلى الدراج مباشرة. هذه سرعة القاموس: حساب التجزئة يقود إلى الموضع. وإن طلبتم مفتاحًا لا وجود له أومض إنذار KeyError فورًا.",
        "duration": 12
      },
      {
        "id": "get",
        "title": "جلب بلا انهيار",
        "narration": "الطلب نفسه بأداة أخرى: get(\"البريد\") يمرّ الآن — المفتاح غير موجود، فتعود القيمة الافتراضية بهدوء بدل الإنذار. هكذا تكتب الخدمات الحقيقية كودًا لا ينكسر عند نقص بيانات.",
        "duration": 11
      },
      {
        "id": "items",
        "title": "الأزواج بترتيب الإدراج",
        "narration": "حلقة for مع items() تمرّ الآن على الأدراج الثلاثة: أول درج دخل أول درج يُستقبل، ثم الثاني ثم الثالث — منذ بايثون 3.7 هذا الترتيب مكفول بالتعريف لا بالحظ. كل دورة تسلّم متغيرين معًا: مفتاحًا وقيمته.",
        "duration": 12
      },
      {
        "id": "comprehension",
        "title": "قاموس يولد في سطر",
        "narration": "سطر واحد يشتغل أمامكم: {name: len(name) for name in names} — كل اسم يمرّ عبر المصنع فيخرج مفتاحًا مع قيمة طوله. أدراج جديدة تُثبَّت بترتيب المرور: قاموس كامل وُلد من مصدر مسحته for واحدة.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "cabinet",
        "title": "A label on every drawer",
        "narration": "A cabinet of three drawers stands before you, a label over its value on each: \"name\", \"city\", \"age\". Each drawer is a complete pair: a key leading to a value — this is the dictionary {key: value}.",
        "duration": 11
      },
      {
        "id": "lookup",
        "title": "The direct jump",
        "narration": "We request user[\"name\"]: no rummaging, no counting — the hand jumps straight to the drawer. That's the dictionary's speed: the hash computation leads to the slot. Ask for a key that doesn't exist and a KeyError alarm flashes at once.",
        "duration": 12
      },
      {
        "id": "get",
        "title": "Fetching without crashing",
        "narration": "Same request, different tool: get(\"email\") passes through now — the key is missing, so the default value returns calmly instead of an alarm. This is how real services write code that doesn't shatter when data is incomplete.",
        "duration": 11
      },
      {
        "id": "items",
        "title": "Pairs in insertion order",
        "narration": "A for loop with items() is walking the three drawers now: the first drawer to enter is the first received, then the second, then the third — since Python 3.7 this order is guaranteed by definition, not luck. Each turn delivers two variables together: the key and its value.",
        "duration": 12
      },
      {
        "id": "comprehension",
        "title": "A dictionary born in one line",
        "narration": "One line is at work before you: {name: len(name) for name in names} — each name passes through the factory and emerges as a key paired with its length. New drawers mount in pass order: an entire dictionary born from one source swept by a single for.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "مفتاح يقفز إلى درجه مباشرة، و get يعيد القيمة الافتراضية بهدوء بينما تمرّ أزواج items بترتيب إدراجها",
    "en": "A key jumps straight to its drawer, get() calmly returns the default, and items() pairs stream past in insertion order"
  }
};
