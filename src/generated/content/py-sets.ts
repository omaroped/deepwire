/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-sets — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pySets: BilingualConcept = {
  "meta": {
    "id": "py-sets",
    "module": "python",
    "phase": 3,
    "order": 3,
    "minutes": 6,
    "difficulty": 2
  },
  "ar": {
    "title": "المجموعات",
    "tagline": "عناصر فريدة بلا ترتيب",
    "overview": [
      "المجموعة (Set) في بايثون وعاءٌ لا يقبل التكرار: كل عنصر فيها فريد، فإذا أضفتم العدد 3 ثم أضفتموه مرة ثانية بقيت المجموعة كما هي وكأن شيئًا لم يحدث. تُنشأ المجموعة بالأقواس المعقوفة مثل {1, 2, 3} أو بدالة set() عند الحاجة إلى مجموعة فارغة. وهي وعاء غير مرتب: لا فهارس فيه ولا مواضع مرقمة، لأن كل ما يهمه هو وجود العنصر أو غيابه.",
      "تُدار عضوية المجموعة بأمرين واضحين: add() يُدخل عنصرًا جديدًا، و discard() يُخرجه إن وُجد دون أي غضب — فحذف عنصر غائب لا يثير خطأً كما يفعل remove(). ثم تأتي عمليات الجبر الثلاث التي تعرفونها من حصص الرياضيات: الاتحاد (Union) بالعامل | يجمع عناصر المجموعتين بلا تكرار. والتقاطع (Intersection) بالعامل & يُبقي ما ينتمي إلى الطرفين معًا. والفرق (Difference) بالعامل - يأخذ ما في الأولى مما ليس في الثانية.",
      "السر الذي يجعل المجموعات خارقة السرعة هو جداول التجزئة (Hash Table): كل عنصر يُحوَّل حسابيًا إلى موقع تخزينه مباشرةً، فيصبح فحص العضوية بـ in شبه فوري مهما بلغ حجم المجموعة — بينما تفحص القائمة عنصرًا عنصرًا. لهذا تُستخدم المجموعات لإزالة التكرار من البيانات، وحصر الزوار الفريدين لموقع، وإيجاد الكلمات المشتركة بين نصين. القاعدة العملية: إن لم يكن الترتيب مهمًا ولا التكرار مطلوبًا، فالمجموعة هي الوعاء الأنسب والأسرع."
    ],
    "analogy": {
      "title": "قائمة المدعوين في ليلة العرس",
      "text": "في ليلة العرس يقف أهل العريس عند بابٍ وأهل العروس عند بابٍ آخر، ولكلٍّ قائمة بأسماء مدعويه. الضيف الذي يصل مرتين لا يحجز مقعدين: اسمه إما في القائمة أو ليس فيها، وهذا هو منطق العضوية الفريدة. وحين تُدمج القائمتان لحصر المدعوين تختفي الأسماء المكررة من تلقاء نفسها — تمامًا كما يجمع الاتحاد (Union) مجموعتين في واحدة بلا أي تكرار."
    },
    "keyTerms": [
      {
        "term": "Set",
        "ar": "المجموعة",
        "definition": "وعاء غير مرتب عناصره فريدة لا يتكرر فيها عنصر."
      },
      {
        "term": "add()",
        "ar": "الإضافة",
        "definition": "أسلوب يُدخل عنصرًا واحدًا إلى المجموعة إن لم يكن موجودًا."
      },
      {
        "term": "discard()",
        "ar": "الحذف الآمن",
        "definition": "أسلوب يحذف العنصر إن وُجد ولا يسبب أي خطأ إن كان غائبًا."
      },
      {
        "term": "Union",
        "ar": "الاتحاد",
        "definition": "عملية تجمع عناصر مجموعتين بلا تكرار بالعامل |."
      },
      {
        "term": "Intersection",
        "ar": "التقاطع",
        "definition": "عملية تُبقي العناصر المشتركة بين مجموعتين بالعامل &."
      },
      {
        "term": "Hash Table",
        "ar": "جدول التجزئة",
        "definition": "البنية الداخلية التي تقفز إلى موقع كل عنصر مباشرةً فتجعل البحث فوريًا."
      }
    ],
    "realWorld": [
      "حقيقة يتعلمها كل مبتدئ بالتجربة: الأقواس الفارغة {} تنشئ قاموسًا لا مجموعة، فالطريق الوحيد إلى مجموعة فارغة هو set() نفسها.",
      "بفضل جداول التجزئة، يستهلك فحص العضوية in على مجموعة زمنًا ثابتًا O(1) وسطيًا مقابل O(n) في القائمة — فرق يُحسب بالثواني حين تبلغ المجموعة ملايين العناصر.",
      "في تحليل النصوص تُقاس درجة تشابه الوثيقتين بمعامل جاكار (Jaccard): قسمة تقاطع مجموعتي كلماتهما على اتحادهما — تقنية قياسية في محركات البحث وتصنيف النصوص."
    ]
  },
  "en": {
    "title": "Sets",
    "tagline": "Unique items without order",
    "overview": [
      "A set in Python is a container that refuses duplication: every element in it is unique, so adding the number 3 a second time leaves the set exactly as it was. Sets are built with curly braces like {1, 2, 3}, or with the set() function when you need an empty one. And it is an unordered container: no indexes and no numbered positions, because all it cares about is whether an element is present or absent.",
      "Membership is managed by two plain commands: add() inserts a new element, and discard() removes one if present without any anger — deleting a missing element raises no error, unlike remove(). Then come the three algebra operations you met in math class: union with the | operator merges both sets' elements without duplication. Intersection with the & operator keeps only what belongs to both sides. And difference with the - operator takes what's in the first set but not in the second.",
      "The secret behind sets' astonishing speed is the hash table: every element is computationally mapped straight to its storage slot, so membership testing with in is nearly instant no matter how large the set grows — while a list must scan element by element. That is why sets are used to deduplicate data, count a site's unique visitors, and find the words two texts share. The practical rule: if order doesn't matter and repetition isn't wanted, the set is the fittest, fastest container."
    ],
    "analogy": {
      "title": "The guest list on wedding night",
      "text": "On wedding night the groom's family stands at one gate and the bride's at another, each holding a list of their invitees. A guest who arrives twice doesn't reserve two seats: their name is either on the list or it isn't — that is the logic of unique membership. And when the two lists merge to count all the guests, duplicated names vanish on their own — exactly how union merges two sets into one with no repetition."
    },
    "keyTerms": [
      {
        "term": "Set",
        "ar": "Set",
        "definition": "An unordered container whose elements are unique and never repeated."
      },
      {
        "term": "add()",
        "ar": "Adding",
        "definition": "A method that inserts one element into the set if it isn't already there."
      },
      {
        "term": "discard()",
        "ar": "Safe removal",
        "definition": "A method that deletes the element if present and raises no error if absent."
      },
      {
        "term": "Union",
        "ar": "Union",
        "definition": "An operation merging two sets' elements without duplication using the | operator."
      },
      {
        "term": "Intersection",
        "ar": "Intersection",
        "definition": "An operation keeping the elements shared by two sets using the & operator."
      },
      {
        "term": "Hash Table",
        "ar": "Hash table",
        "definition": "The internal structure that jumps straight to each element's slot, making lookup instant."
      }
    ],
    "realWorld": [
      "A fact every beginner learns by experiment: empty braces {} create a dictionary, not a set — the only road to an empty set is set() itself.",
      "Thanks to hash tables, membership testing with in on a set takes average constant time O(1) versus O(n) for lists — a difference measured in seconds once the set holds millions of elements.",
      "In text analysis, the similarity of two documents is measured by the Jaccard coefficient: the intersection of their word sets divided by their union — a standard technique in search engines and text classification."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "unique",
        "title": "التكرار يذوب",
        "narration": "المجموعة أمامكم تستقبل العناصر 3 و 7 و 3 و 9 — لكن انظروا: النسخة الثانية من العدد 3 تذوب لحظة دخولها، فتستقر المجموعة على ثلاثة عناصر فريدة. هذا هو القانون الأول: لا مقعد لعنصر مرتين.",
        "duration": 10
      },
      {
        "id": "membership",
        "title": "add() و discard()",
        "narration": "على يمين الشاشة أمر add(5) يُدخل عنصرًا جديدًا فتلألأ خانته، ثم أمر discard(7) يخرجه بهدوء. جرّبوا discard لعنصر غائب: لا شيء ينفجر — الحذف الآمن لا يغضب من أحد.",
        "duration": 11
      },
      {
        "id": "union",
        "title": "الاتحاد بالعامل |",
        "narration": "دائرتان تمثّلان مجموعتين تتقاربان الآن: العامل | يصبّ عناصر كلتيهما في دائرة واحدة كبيرة، والأسماء المتكررة تُدمج في موضع واحد. هذه هي عملية الاتحاد — جمعٌ بلا تكرار.",
        "duration": 11
      },
      {
        "id": "intersection",
        "title": "التقاطع بالعامل &",
        "narration": "الدائرتان تتقاطعان الآن، ولا يتوهج إلا الجزء المشترك بينهما: العامل & يُبقي ما ينتمي للمجموعتين معًا ويترك ما سواه باهتًا. هذا هو التقاطع — منطق الكلمات المشتركة بين نصين.",
        "duration": 11
      },
      {
        "id": "speed",
        "title": "سرّ السرعة: جدول التجزئة",
        "narration": "سباق أمامكم: فحص العضوية in داخل مجموعة يقفز مباشرةً إلى موقع العنصر في جدول التجزئة، بينما تفحص القائمة عنصرًا تلو الآخر. راقبوا المؤقت — الفارق يتضخم كلما كبرت البيانات، ولهذا تُزال التكرارات دائمًا بالمجموعات.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "unique",
        "title": "Duplicates dissolve",
        "narration": "The set before you receives the elements 3, 7, 3 and 9 — but watch: the second copy of 3 dissolves the moment it enters, and the set settles on three unique elements. That is the first law: no element gets a seat twice.",
        "duration": 10
      },
      {
        "id": "membership",
        "title": "add() and discard()",
        "narration": "On the right of the screen, add(5) inserts a new element and its slot glows; then discard(7) removes it calmly. Try discard on a missing element: nothing explodes — safe deletion gets angry at no one.",
        "duration": 11
      },
      {
        "id": "union",
        "title": "Union with |",
        "narration": "Two circles representing two sets now draw close: the | operator pours both sets' elements into one large circle, and repeated names merge into a single spot. This is union — gathering without duplication.",
        "duration": 11
      },
      {
        "id": "intersection",
        "title": "Intersection with &",
        "narration": "The two circles now overlap, and only the shared region glows: the & operator keeps what belongs to both sets and leaves the rest dimmed. This is intersection — the logic of words two texts share.",
        "duration": 11
      },
      {
        "id": "speed",
        "title": "The speed secret: hash table",
        "narration": "A race is on screen: membership testing with in inside a set jumps straight to the element's slot in the hash table, while the list scans one element after another. Watch the timer — the gap widens as data grows, which is why deduplication always happens with sets.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "عناصر تدخل مجموعة بـ add() وتخرج بـ discard()، ودائرتان تتقاطعان فيتوهّج جزؤهما المشترك",
    "en": "Elements join a set via add() and leave via discard(), while two circles overlap with their shared region glowing"
  }
};
