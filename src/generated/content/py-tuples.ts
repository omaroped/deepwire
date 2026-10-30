/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-tuples — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyTuples: BilingualConcept = {
  "meta": {
    "id": "py-tuples",
    "module": "python",
    "phase": 3,
    "order": 4,
    "minutes": 6,
    "difficulty": 2
  },
  "ar": {
    "title": "الصفوف",
    "tagline": "تسلسل ثابت لا يتغير",
    "overview": [
      "الصف (Tuple) قريب القائمة لكنه مصبور على قراره: تسلسل مرتب من العناصر يُكتب بين قوسين مثل (10, 20, 30)، تقرؤونه بالفهرس t[0] وتقطّعونه بالشرائح كما تشاؤون. أما تعديله بعد الإنشاء فمرفوض رفضًا قاطعًا: لا إضافة ولا حذف ولا إسناد لعنصر. هذا هو معنى عدم القابلية للتغيير (Immutability): الصف يُولد كاملًا ويبقى كذلك حتى نهاية البرنامج.",
      "أجمل ما في الصفوف لغة التعبئة (Packing) والتفريغ (Unpacking): حين تكتبون point = (3, 5) تُعبّئون قيمتين في كائن واحد، وحين تكتبون x, y = point تُفرّغانه في اسمين مباشرةً. والتفريغ هو سرّ التبادل الأنيق a, b = b, a الذي يُنجز في سطر واحد ما يحتاج متغيرًا مؤقتًا في لغات أخرى. وانتبهوا للفاصلة في عنصر الواحد: (5,) صفٌ لأن الفاصلة هي التي تصنعه، أما (5) فليس صفًا بل رقمًا بين قوسين.",
      "عدم القابلية للتغيير ليس قيدًا بل عقد ثقة: لأن الصف لا يتغير تستطيع بايثون حساب بصمة تجزئة ثابتة له، فيصبح مؤهلًا ليكون مفتاحًا في القاموس — وهو ما ترفضه القائمة المتقلبة صراحةً. والدوال تعتمد عليه ظرفًا رسميًا لإرجاع عدة قيم دفعة واحدة، فتُعبَّأ النتائج في صف واحد يُفرَّغ عند المستدعي. القاعدة الناصعة: اختاروا القائمة لما يحتاج أن يتغير، والصف لما يجب أن يبقى كما هو."
    ],
    "analogy": {
      "title": "إحداثيات الكعبة على الخريطة",
      "text": "افتحوا أي خريطة وابحثوا عن الكعبة المكرمة: إحداثياتها زوج مرتب (21.4225, 39.8262) — خط العرض أولًا ثم خط الطول، والترتيب جزء من المعنى. لو عكستم الرقمين لوصلتم إلى بقعة أخرى من الكرة الأرضية، ولو حاولتم «تعديل» الإحداثيات لما عدتم إلى الحرم أصلًا. هكذا يعيش الصف: قيم مرتبة لا تُستبدل ولا يُعاد ترتيبها بعد تسجيلها."
    },
    "keyTerms": [
      {
        "term": "Tuple",
        "ar": "الصف",
        "definition": "تسلسل مرتب غير قابل للتغيير يُكتب بين قوسين."
      },
      {
        "term": "Immutability",
        "ar": "عدم القابلية للتغيير",
        "definition": "استحالة تعديل الكائن أو إعادة تشكيله بعد إنشائه."
      },
      {
        "term": "Packing",
        "ar": "التعبئة",
        "definition": "جمع عدة قيم في صف واحد دون أسماء منفصلة."
      },
      {
        "term": "Unpacking",
        "ar": "التفريغ",
        "definition": "توزيع عناصر الصف على أسماء متعددة في سطر واحد."
      },
      {
        "term": "Hashable",
        "ar": "قابل للتجزئة",
        "definition": "صفة الكائن ذي البصمة الثابتة التي تسمح باستخدامه مفتاح قاموس."
      },
      {
        "term": "Indexing",
        "ar": "الفهرسة",
        "definition": "قراءة عنصر بموقعه مثل t[0] — القراءة جائزة والكتابة ممنوعة."
      }
    ],
    "realWorld": [
      "مفاتيح القواميس يجب أن تكون قابلة للتجزئة: مفتاحٌ مثل (1, 2) يُقبل في بايثون 3، بينما تُرفض القائمة [1, 2] بخطأ TypeError — قاعدة موثقة في مرجع اللغة الرسمي.",
      "التبادل الشهير a, b = b, a ليس خدعة بل تفريغ صف: الطرف الأيمن يُعبَّأ في صف مؤقت ثم يُفرَّغ في الاسمين بترتيب معكوس.",
      "دوال مدمجة كثيرة تُرجع صفوفًا من دون إعلان: divmod(17, 5) تُرجع الزوج (3, 2)، و enumerate() تسلّم في كل دورة صفًا من (فهرس، عنصر)."
    ]
  },
  "en": {
    "title": "Tuples",
    "tagline": "A sequence that never changes",
    "overview": [
      "The tuple is the list's close cousin, but cast in resolve: an ordered sequence written in parentheses like (10, 20, 30), readable by index with t[0] and sliceable at will. Modifying it after creation, however, is flatly refused: no inserting, no deleting, no assigning to an element. That is immutability: a tuple is born complete and stays that way until the program ends.",
      "The tuples' loveliest dialect is packing and unpacking: writing point = (3, 5) packs two values into one object, and writing x, y = point unpacks it into two names. Unpacking is the secret of the elegant swap a, b = b, a, which does in one line what other languages need a temporary variable for. And mind the comma in a single element: (5,) is a tuple because the comma makes it, while (5) is just a number in parentheses.",
      "Immutability is not a restriction but a trust contract: because a tuple never changes, Python can compute a stable hash fingerprint for it, qualifying it as a dictionary key — something the moody list is explicitly denied. Functions rely on it as the official envelope for returning several values at once: results are packed into one tuple and unpacked by the caller. The shining rule: choose a list for what must change, a tuple for what must stay as it is."
    ],
    "analogy": {
      "title": "The Kaaba's coordinates on the map",
      "text": "Open any map and search for the Kaaba: its coordinates are an ordered pair (21.4225, 39.8262) — latitude first, then longitude, and the order is part of the meaning. Swap the two numbers and you land somewhere else on Earth entirely; try to \"edit\" the coordinates and you'd never return to the Haram at all. That is the tuple's life: ordered values that are never replaced or reordered once recorded."
    },
    "keyTerms": [
      {
        "term": "Tuple",
        "ar": "Tuple",
        "definition": "An ordered, immutable sequence written in parentheses."
      },
      {
        "term": "Immutability",
        "ar": "Immutability",
        "definition": "The impossibility of altering or reshaping an object after its creation."
      },
      {
        "term": "Packing",
        "ar": "Packing",
        "definition": "Gathering several values into one tuple without separate names."
      },
      {
        "term": "Unpacking",
        "ar": "Unpacking",
        "definition": "Distributing a tuple's elements across multiple names in one line."
      },
      {
        "term": "Hashable",
        "ar": "Hashable",
        "definition": "The property of a stable fingerprint that permits use as a dict key."
      },
      {
        "term": "Indexing",
        "ar": "Indexing",
        "definition": "Reading an element by position like t[0] — reading allowed, writing forbidden."
      }
    ],
    "realWorld": [
      "Dictionary keys must be hashable: a key like (1, 2) is accepted in Python 3, while the list [1, 2] is rejected with a TypeError — a rule documented in the official language reference.",
      "The famous swap a, b = b, a is no trick but tuple unpacking: the right side is packed into a temporary tuple, then unpacked into the two names in reversed order.",
      "Many built-ins return tuples unannounced: divmod(17, 5) returns the pair (3, 2), and enumerate() hands your loop an (index, element) tuple each round."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "frozen",
        "title": "الصف يتجمّد",
        "narration": "الفكرة: الصف يُكتب بين قوسين ولا يقبل التعديل بعد إنشائه، فأي كتابة على أحد عناصره تُرفض. على المسرح السطر ⁦t = (10, 20, 30)⁩ تحيط به شريطة مختومة بقفل، ثم ترتد عنها المحاولة ⁦t[0] = 99⁩ وتظهر علامة ⁦TypeError⁩. مثال بالأرقام: في الصف 3 عناصر هي 10 و20 و30، ومحاولة واحدة لكتابة 99 مكان الأول فشلت، فبقي الصف ⁦(10, 20, 30)⁩ كما وُلد. خطأ شائع: يظن مبتدئٌ أن ⁦t[0] = 99⁩ تغيّر العنصر الأول كما تفعل مع القائمة، والصحيح أنها ترفع ⁦TypeError⁩ ويبقى الصف كما هو. في الواقع: رسالة بايثون الفعلية لهذه المحاولة هي ⁦'tuple' object does not support item assignment⁩.",
        "duration": 10
      },
      {
        "id": "read",
        "title": "القراءة بالفهرس",
        "narration": "الفكرة: القراءة بالفهرس مفتوحة للصف، والفهرس يبدأ من 0 لا من 1، أما الكتابة على عنصر قائم فممنوعة. على المسرح السطر ⁦t[0]⁩ يعطي ⁦10⁩ وتحت الخانات أرقام الفهارس 0 و1 و2، ثم تظهر المحاولة ⁦t[0] = 99⁩ فيهتز الشريط وتُرفض بعلامة ⁦TypeError!⁩. مثال بالأرقام: ⁦t[0]⁩ يعطي ⁦10⁩ و⁦t[1]⁩ يعطي ⁦20⁩ و⁦t[-1]⁩ يعطي ⁦30⁩ والشريحة ⁦t[0:2]⁩ تعطي ⁦(10, 20)⁩. خطأ شائع: يظن مبتدئٌ أن العنصر الأول هو ⁦t[1]⁩ فيقرأ ⁦20⁩ بدل ⁦10⁩، والصحيح أن العدّ يبدأ من الصفر. في الواقع: صيغة الفهرس نفسها تعمل في القوائم والنصوص في بايثون، والفرق أن الصف لا يقبل الكتابة بها.",
        "duration": 10
      },
      {
        "id": "unpack",
        "title": "التعبئة والتفريغ",
        "narration": "الفكرة: التعبئة تجمع عدة قيم في صف واحد، والتفريغ يوزّع عناصر الصف على أسماء في سطر واحد. على المسرح تنزلق القيم 10 و20 و30 إلى خلايا العمود في السطر ⁦point = (10, 20, 30)⁩، ثم تُسحب نسخ منها إلى الأسماء في السطر ⁦x, y, z = point⁩. مثال بالأرقام: بعد التفريغ يصير ⁦x⁩ يساوي ⁦10⁩ و⁦y⁩ يساوي ⁦20⁩ و⁦z⁩ يساوي ⁦30⁩، فكل عنصر من العناصر الثلاثة وجد اسمه. خطأ شائع: يظن مبتدئٌ أنه يستطيع كتابة ⁦x, y = point⁩ ليأخذ أول اسمين فقط، والصحيح أن عدد الأسماء يجب أن يساوي عدد العناصر وإلا ظهر ⁦ValueError: too many values to unpack (expected 2)⁩. في الواقع: الدالة ⁦divmod(17, 5)⁩ ترجع الصف ⁦(3, 2)⁩ فيُفرَّغ مباشرة في اسمين.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "التبادل بسطر واحد",
        "narration": "الفكرة: السطر ⁦a, b = b, a⁩ يبدّل قيمتي الاسمين دون متغير ثالث، لأن الطرف الأيمن يُحسب كاملًا في صف مؤقت قبل أي إسناد. على المسرح الصندوقان ⁦a⁩ و⁦b⁩ يتبادلان القيمتين: تنطلق قيمتان وتتقاطعان في الهواء ثم تستقر كل واحدة في الصندوق المقابل. مثال بالأرقام: قبل السطر ⁦a⁩ يساوي ⁦5⁩ و⁦b⁩ يساوي ⁦9⁩، وبعده ⁦a⁩ يساوي ⁦9⁩ و⁦b⁩ يساوي ⁦5⁩. خطأ شائع: يظن مبتدئٌ أن كتابة ⁦a = b⁩ ثم ⁦b = a⁩ تبدّل القيمتين، والصحيح أن النتيجة تصير ⁦9⁩ في الاثنين لأن القيمة ⁦5⁩ ضاعت عند أول إسناد. في الواقع: توثيق بايثون يقول إن الطرف الأيمن يُقيَّم أولًا قبل الإسناد، ولهذا يعمل التبادل بلا متغير مؤقت.",
        "duration": 11
      },
      {
        "id": "key",
        "title": "الصف مفتاحًا للقاموس",
        "narration": "الفكرة: الصف قابل للتجزئة لأنه لا يتغير، فيصلح مفتاحًا في القاموس، أما القائمة المتغيرة فلا تصلح. على المسرح القاموس ⁦distances = {(\"جدة\", \"مكة\"): 79}⁩ يمرّ مفتاحه الصف عبر بوابة ⁦hash()⁩ فيُقبل ويستقر في الدرج ومعه القيمة ⁦79 km⁩، بينما تُرفض القائمة بعلامة ⁦unhashable⁩. مثال بالأرقام: في القاموس مفتاح واحد من صف فيه عنصران، وقيمته ⁦79⁩، أما كتابة ⁦[\"جدة\", \"مكة\"]⁩ مفتاحًا فتعطي ⁦TypeError: unhashable type: 'list'⁩. خطأ شائع: يظن مبتدئٌ أن كل صف يصلح مفتاحًا، والصحيح أن الصف الذي يحوي قائمة مثل ⁦([1], 2)⁩ يُرفض أيضًا بالخطأ نفسه لأن تجزئته تشمل عناصره. في الواقع: الصفوف مفاتيح شائعة لإحداثيات الشبكات مثل ⁦(3, 4)⁩. سؤال سريع: ماذا يحدث عند تنفيذ ⁦{[1, 2]: \"x\"}⁩؟ أ) يعمل ويحفظ المفتاح ب) ⁦TypeError⁩ ج) يتحول المفتاح إلى صف. الجواب: ب — القائمة قابلة للتغيير فلا تُجزَّأ، فيرفض بايثون المفتاح.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "frozen",
        "title": "The tuple freezes",
        "narration": "The idea: A tuple is written in parentheses and cannot be modified after creation, so any write to one of its elements is rejected. On stage the line t = (10, 20, 30) sits inside a sealed band with a lock, then the attempt t[0] = 99 bounces off it and a TypeError mark appears. Worked example: the tuple holds 3 elements, 10, 20 and 30, and one attempt to write 99 over the first failed, so the tuple stays (10, 20, 30) as it was born. Common mistake: Beginners think t[0] = 99 changes the first element as it would in a list — in truth it raises a TypeError and the tuple stays as it is. In real life: the actual Python message for this attempt is 'tuple' object does not support item assignment.",
        "duration": 10
      },
      {
        "id": "read",
        "title": "Reading by index",
        "narration": "The idea: Reading a tuple by index is open, and the index starts at 0, not 1, while writing over an existing element is forbidden. On stage the line t[0] gives 10 and the index numbers 0, 1 and 2 sit under the cells, then the attempt t[0] = 99 appears, the strip shakes and it is rejected with a TypeError! mark. Worked example: t[0] gives 10, t[1] gives 20, t[-1] gives 30 and the slice t[0:2] gives (10, 20). Common mistake: Beginners think the first element is t[1] and read 20 instead of 10 — in truth counting starts at zero. In real life: the same index syntax works on lists and strings in Python, and the difference is that a tuple does not accept writing through it.",
        "duration": 10
      },
      {
        "id": "unpack",
        "title": "Packing and unpacking",
        "narration": "The idea: Packing gathers several values into one tuple, and unpacking spreads the tuple's elements over names in one line. On stage the values 10, 20 and 30 slide into the cells of the column in the line point = (10, 20, 30), then copies are pulled off to the names in the line x, y, z = point. Worked example: after unpacking x equals 10, y equals 20 and z equals 30, so each of the 3 elements found its name. Common mistake: Beginners think they can write x, y = point to take only the first two names — in truth the number of names must equal the number of elements, otherwise ValueError: too many values to unpack (expected 2) appears. In real life: the function divmod(17, 5) returns the tuple (3, 2), which unpacks straight into two names.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "Swapping in one line",
        "narration": "The idea: The line a, b = b, a swaps the values of two names without a third variable, because the whole right side is computed into a temporary tuple before any assignment. On stage the boxes a and b trade values: two values launch, cross in mid-air, then each settles in the opposite box. Worked example: before the line a equals 5 and b equals 9, and after it a equals 9 and b equals 5. Common mistake: Beginners think writing a = b and then b = a swaps the values — in truth both end up as 9 because the 5 was lost at the first assignment. In real life: the Python documentation says the right side is evaluated first, before the assignment, which is why the swap works with no temporary variable.",
        "duration": 11
      },
      {
        "id": "key",
        "title": "A tuple as dictionary key",
        "narration": "The idea: A tuple is hashable because it never changes, so it can serve as a dictionary key, while the changeable list cannot. On stage the dictionary distances = {(\"جدة\", \"مكة\"): 79} sends its tuple key through the hash() gate, where it is accepted and settles in the drawer with the value 79 km, while the list is rejected with an unhashable mark. Worked example: the dictionary holds 1 key, a tuple with 2 elements, whose value is 79, while writing [\"جدة\", \"مكة\"] as a key gives TypeError: unhashable type: 'list'. Common mistake: Beginners think every tuple works as a key — in truth a tuple containing a list such as ([1], 2) is rejected with the same error because its hash covers its elements. In real life: tuples are common keys for grid coordinates such as (3, 4). Quick check: what happens when you run {[1, 2]: \"x\"}? a) it works and stores the key b) a TypeError c) the key turns into a tuple. Answer: b — a list is changeable so it cannot be hashed, and Python rejects the key.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قيمتان تُعبَّآن في صف، يُفرَّغان في الاسمين x و y، ثم يقفز الصف مفتاحًا يفتح خانة في قاموس",
    "en": "Two values packed into a tuple, unpacked into the names x and y, then the tuple leaps as a key unlocking a dictionary slot"
  }
};
