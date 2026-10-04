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
        "narration": "أمامكم صف (10, 20, 30) داخل قوسين، وتحته محاولة تعديل t[0] = 99. الضوء الأحمر يشتعل فورًا: TypeError — الصف لا يقبل الكتابة بعد ولادته. القيمة تبقى كما وُلدت مهما ألححتم.",
        "duration": 10
      },
      {
        "id": "read",
        "title": "القراءة بالفهرس",
        "narration": "لا حزن على القيود: t[0] يقرأ العنصر الأول و t[-1] الأخير، والشريحة t[0:2] تُخرج صفًا فرعيًا. القراءة كلها مفتوحة — الممنوع الوحيد هو الكتابة فوق عنصر قائم.",
        "duration": 10
      },
      {
        "id": "unpack",
        "title": "التعبئة والتفريغ",
        "narration": "القيمتان 3 و 5 تُعبَّآن الآن في صف واحد اسمه point، ثم يُفرَّغ الصف في الاسمين x و y بسهمين متزامنين. هكذا تُرجع الدوال عدة نتائج دفعة واحدة: ظرفٌ واحد يُفتح عند المستلم.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "التبادل بسطر واحد",
        "narration": "لدينا a = 1 و b = 2، والسطر a, b = b, a يعمل الآن: الطرف الأيمن يُعبَّأ صفًا مؤقتًا ثم يُفرَّغ معكوسًا. راقبوا القيمتين وهما تتبادلان المقعدَين — دون أي متغير مؤقت.",
        "duration": 11
      },
      {
        "id": "key",
        "title": "الصف مفتاحًا للقاموس",
        "narration": "قاموس الإحداثيات يكبر أمامكم: المفتاح (21.4225, 39.8262) يُقبل بضوء أخضر ويفتح قيمة «الكعبة»، بينما يُرفض مفتاح القائمة بخطأ أحمر. بصمة الصف الثابتة هي التي تمنحه هذا الامتياز.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "frozen",
        "title": "The tuple freezes",
        "narration": "Before you is the tuple (10, 20, 30) inside parentheses, with an attempt below to write t[0] = 99. The red light flares instantly: TypeError — the tuple accepts no writing after its birth. The value stays as it was born, however you insist.",
        "duration": 10
      },
      {
        "id": "read",
        "title": "Reading by index",
        "narration": "No grief over the restrictions: t[0] reads the first element and t[-1] the last, while the slice t[0:2] pulls out a sub-tuple. All reading is open — the only forbidden act is writing over an existing element.",
        "duration": 10
      },
      {
        "id": "unpack",
        "title": "Packing and unpacking",
        "narration": "The two values 3 and 5 are now packed into one tuple named point, then the tuple is unpacked into the names x and y by two synchronized arrows. That is how functions return several results at once: one envelope, opened by the receiver.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "Swapping in one line",
        "narration": "We hold a = 1 and b = 2, and the line a, b = b, a is at work: the right side is packed into a temporary tuple, then unpacked reversed. Watch the two values trade seats — with no temporary variable.",
        "duration": 11
      },
      {
        "id": "key",
        "title": "A tuple as dictionary key",
        "narration": "The coordinates dictionary grows before you: the key (21.4225, 39.8262) is accepted with a green light and unlocks the value \"Kaaba\", while a list key is rejected in red. The tuple's stable fingerprint grants it that privilege.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قيمتان تُعبَّآن في صف، يُفرَّغان في الاسمين x و y، ثم يقفز الصف مفتاحًا يفتح خانة في قاموس",
    "en": "Two values packed into a tuple, unpacked into the names x and y, then the tuple leaps as a key unlocking a dictionary slot"
  }
};
