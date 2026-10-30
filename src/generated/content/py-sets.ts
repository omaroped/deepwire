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
        "narration": "الفكرة: المجموعة تُعطي كل عنصر مقعدًا واحدًا فقط، فإذا جاء عنصر موجود أصلًا ذاب ولم يُضَف. على المسرح تدخل الأعداد ⁦3⁩ و⁦7⁩ و⁦3⁩ و⁦9⁩ إلى بوابة المجموعة، فتذوب النسخة الثانية من ⁦3⁩ عند البوابة. مثال بالأرقام: دخل 4 أعداد وبقي 3 عناصر فريدة، فيستقر السطر على ⁦my_set = {3, 7, 9}⁩، وطول المجموعة 3 لا 4. خطأ شائع: يظن مبتدئٌ أن المجموعة تحفظ عناصرها بترتيب الإدخال، والصحيح أنها بلا ترتيب مضمون؛ وعند طباعة هذه المجموعة بالذات في ⁦Python⁩ ظهرت ⁦{9, 3, 7}⁩ لا ⁦{3, 7, 9}⁩. في الواقع: حذف التكرار من قائمة أسماء أو أرقام يتم عادةً بتمريرها إلى ⁦set⁩ لأن المجموعة ترفض المكرر بطبيعتها.",
        "duration": 10
      },
      {
        "id": "membership",
        "title": "add() و discard()",
        "narration": "الفكرة: ⁦add⁩ تُدخل عنصرًا جديدًا في مقعد فارغ، و⁦discard⁩ تُخرج عنصرًا وتُفرغ مقعده بهدوء. على المسرح تتوهج الخانة الفارغة ثم يستقر فيها ⁦5⁩، ثم يخبو مقعد ⁦7⁩. مثال بالأرقام: مع ⁦add(5)⁩ يرتفع طول المجموعة من 3 إلى 4، ومع ⁦discard(7)⁩ ينزل من 4 إلى 3، فيصير الفحص ⁦5 in my_set⁩ صحيحًا ⁦True⁩ والفحص ⁦7 in my_set⁩ خاطئًا ⁦False⁩. خطأ شائع: يظن مبتدئٌ أن ⁦discard⁩ لعنصر غير موجود تُسبب خطأً، والصحيح أنها تمرّ بصمت؛ أما ⁦remove⁩ فهي التي ترفع ⁦KeyError⁩ إذا غاب العنصر. في الواقع: يستعمل المبرمجون المجموعات لتتبّع ما زاروه من عناصر، فيُضيفون ما زاروه ويحذفون ما انتهوا منه دون الحاجة إلى فهرس.",
        "duration": 11
      },
      {
        "id": "union",
        "title": "الاتحاد بالعامل |",
        "narration": "الفكرة: الاتحاد يجمع عناصر المجموعتين في مجموعة واحدة، والمكرر يُدمج في مقعد واحد. على المسرح تتقارب دائرتان ويصبّ العامل ⁦|⁩ عناصرهما في دائرة كبيرة. مثال بالأرقام: السطر ⁦s1 | s2 = {1, 2, 3, 4, 5}⁩ يجمع 3 عناصر من الأولى و3 من الثانية، لكن العنصر ⁦3⁩ مشترك فيظهر مرة واحدة، فالناتج 5 عناصر لا 6. خطأ شائع: يظن مبتدئٌ أن الاتحاد يجمع الأعداد كلها فيحصل على 6، والصحيح أن العنصر المشترك يُحسب مرة واحدة فقط. في الواقع: كلمة ⁦UNION⁩ في لغة ⁦SQL⁩ تعمل الفكرة نفسها: دمج نتيجتي استعلامين مع إسقاط الصفوف المتطابقة.",
        "duration": 11
      },
      {
        "id": "intersection",
        "title": "التقاطع بالعامل &",
        "narration": "الفكرة: التقاطع يُبقي ما ينتمي إلى المجموعتين معًا ويترك ما سواه. على المسرح لا يتوهج إلا الجزء المشترك بين الدائرتين، وتخفت بقية العناصر. مثال بالأرقام: السطر ⁦s1 & s2 = {3}⁩ يُبقي عنصرًا واحدًا هو ⁦3⁩ من أصل 5 عناصر في الاتحاد، ويُسقط ⁦1⁩ و⁦2⁩ و⁦4⁩ و⁦5⁩ لأن كلًا منها في مجموعة واحدة فقط. خطأ شائع: يظن مبتدئٌ أن ⁦&⁩ تعطي نتيجة ⁦|⁩ نفسها، والصحيح أن ⁦|⁩ تعطي 5 عناصر و⁦&⁩ تعطي عنصرًا واحدًا. في الواقع: كلمة ⁦INTERSECT⁩ في ⁦SQL⁩ هي الفكرة نفسها، وهي طريقة إيجاد الكلمات المشتركة بين نصين.",
        "duration": 11
      },
      {
        "id": "speed",
        "title": "سرّ السرعة: جدول التجزئة",
        "narration": "الفكرة: فحص العضوية ⁦in⁩ في المجموعة يقفز مباشرة إلى موقع العنصر عبر جدول التجزئة، أما القائمة فتفحص عنصرًا بعد عنصر. على المسرح سباق بين مسارين لإيجاد العدد نفسه. مثال بالأرقام: السطر ⁦5 in my_set⁩ يقفز قفزة واحدة ويعيد ⁦True⁩، بينما ⁦5 in my_list⁩ على القائمة ⁦[12, 9, 3, 7, 5]⁩ تفحص 5 خانات متتالية حتى تصل إلى ⁦5⁩ في الخانة الخامسة. خطأ شائع: يظن مبتدئٌ أن النتيجة ⁦True⁩ نفسها تعني السرعة نفسها، والصحيح أن الجواب واحد لكن التكلفة تختلف، والفرق يكبر كلما كبرت القائمة. في الواقع: تُبنى مجموعات ⁦Python⁩ على جدول تجزئة، ولهذا تُستعمل عندما يكثر السؤال «هل هذا العنصر موجود؟». سؤال سريع: كم عنصرًا يفحصه ⁦5 in my_list⁩ قبل أن يجد ⁦5⁩ في ⁦[12, 9, 3, 7, 5]⁩؟ أ) 1 ب) 3 ج) 5. الجواب: ج — يفحص ⁦12⁩ ثم ⁦9⁩ ثم ⁦3⁩ ثم ⁦7⁩ ثم ⁦5⁩، أي 5 عناصر.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "unique",
        "title": "Duplicates dissolve",
        "narration": "The idea: A set gives each element only one seat, so an element that is already present dissolves and is not added. On stage the numbers 3, 7, 3 and 9 walk to the set's gate, and the second 3 dissolves at the gate. Worked example: 4 numbers went in and 3 unique elements remain, so the line settles on my_set = {3, 7, 9} and the length of the set is 3, not 4. Common mistake: Beginners think a set keeps its elements in the order they went in — in truth it has no guaranteed order; when this very set was printed in Python it showed {9, 3, 7}, not {3, 7, 9}. In real life: removing duplicates from a list of names or numbers is usually done by passing it to set, because a set refuses repeats by its nature.",
        "duration": 10
      },
      {
        "id": "membership",
        "title": "add() and discard()",
        "narration": "The idea: add puts a new element into an empty seat, and discard takes an element out and empties its seat quietly. On stage the empty slot glows and 5 settles in it, then the seat of 7 fades. Worked example: with add(5) the length of the set rises from 3 to 4, and with discard(7) it drops from 4 to 3, so the check 5 in my_set is True and the check 7 in my_set is False. Common mistake: Beginners think discard on a missing element causes an error — in truth it passes silently; remove is the one that raises KeyError if the element is absent. In real life: programmers use sets to track which items they have visited, adding what they visit and dropping what they are done with, without needing an index.",
        "duration": 11
      },
      {
        "id": "union",
        "title": "Union with |",
        "narration": "The idea: Union gathers the elements of both sets into one set, and a repeat merges into a single seat. On stage two circles draw close and the | operator pours their elements into one big circle. Worked example: the line s1 | s2 = {1, 2, 3, 4, 5} gathers 3 elements from the first and 3 from the second, but the element 3 is shared so it appears once, which makes the result 5 elements, not 6. Common mistake: Beginners think union adds all the numbers up and gets 6 — in truth a shared element is counted only once. In real life: the word UNION in SQL applies the same idea: merging the results of two queries while dropping identical rows.",
        "duration": 11
      },
      {
        "id": "intersection",
        "title": "Intersection with &",
        "narration": "The idea: Intersection keeps what belongs to both sets and leaves the rest. On stage only the region shared by the two circles glows, and the other elements dim. Worked example: the line s1 & s2 = {3} keeps one element, 3, out of the 5 elements in the union, and drops 1, 2, 4 and 5 because each belongs to only one set. Common mistake: Beginners think & gives the same result as | — in truth | gives 5 elements and & gives one element. In real life: the word INTERSECT in SQL is the same idea, and it is a way of finding the words two texts share.",
        "duration": 11
      },
      {
        "id": "speed",
        "title": "The speed secret: hash table",
        "narration": "The idea: The membership test in on a set jumps straight to the element's place through a hash table, while a list checks one element after another. On stage two lanes race to find the same number. Worked example: the line 5 in my_set makes a single jump and returns True, while 5 in my_list on the list [12, 9, 3, 7, 5] checks 5 cells in a row until it reaches 5 in the fifth cell. Common mistake: Beginners think the same True means the same speed — in truth the answer is the same but the cost differs, and the gap grows as the list grows. In real life: Python sets are built on a hash table, which is why they are used when the question \"is this item present?\" is asked over and over. Quick check: how many elements does 5 in my_list check before it finds 5 in [12, 9, 3, 7, 5]? a) 1 b) 3 c) 5. Answer: c — it checks 12, then 9, then 3, then 7, then 5, which is 5 elements.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "عناصر تدخل مجموعة بـ add() وتخرج بـ discard()، ودائرتان تتقاطعان فيتوهّج جزؤهما المشترك",
    "en": "Elements join a set via add() and leave via discard(), while two circles overlap with their shared region glowing"
  }
};
