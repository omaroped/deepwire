/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-loops — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyLoops: BilingualConcept = {
  "meta": {
    "id": "py-loops",
    "module": "python",
    "phase": 2,
    "order": 2,
    "minutes": 7,
    "difficulty": 1
  },
  "ar": {
    "title": "الحلقات",
    "tagline": "for و while — التكرار بلا تعب",
    "overview": [
      "كل عمل يتكرر يستحق حلقة: بدل نسخ السطر نفسه مئة مرة، تكتبونه مرة وتقولون «كرِّروا». حلقة for تمرّ فوق أي عنصر قابل للتكرار (Iterable): كل عنصر من قائمة، وكل محرف من نص، وكل عدد من دالة range(). وهذه الأخيرة مصنع أرقام: range(5) تولّد 0 ثم 1 ثم 2 ثم 3 ثم 4 — خمسة أرقام تبدأ من الصفر وتتوقف قبل 5، فحد التوقف مستثنى دائمًا.",
      "أما while فحلقة الشرط: تعيد جسمها ما دام شرطها صادقًا، وتتوقف في اللحظة التي يكذب فيها. قاعدتها أن يغيّر شيء داخل الجسم حالة الشرط — عدّاد ينقص أو قائمة تُستنزف — وإلا دارت إلى ما لا نهاية. والاختيار بينهما ذوق ومنطق: for حين تعرفون العناصر التي ستمرون عليها، و while حين تعرفون الشرط الذي يوقفكم فقط. ولمراقبة السير مفتاحان: break يكسر الحلقة كلها فورًا، و continue يقفز فوق الدورة الحالية إلى التالية.",
      "وأخفى ميزات بايثون أن للحلقات فرع else خاصًا بها: يُنفَّذ فقط إذا اكتملت الحلقة حتى آخرها دون أن يكسرها break. النمط الكلاسيكي هو البحث: تمرّون على العناصر وتكسرون عند أول مطابقة؛ فإن لم يوجد شيء واكتملت الدورة، أعلن فرع else أن البحث فشل. هكذا تصبح الحلقة سؤالًا كاملًا: الجواب إما عنصر داخل الحلقة، أو إعلان الفشل في else."
    ],
    "analogy": {
      "title": "المسبحة بين الأصابع",
      "text": "خذوا مسبحة من 33 حبة: إصبعكم لا يقفز عشوائيًا بل يمشي حبةً حبة من الأولى إلى الأخيرة بالترتيب — هذه for مع range(33). فإن ناداكم أحدهم في منتصف التسبيح توقفتم في الحال — وهذا break. وأما while فهو حارس الليل الذي يطوف ما دام الباب مفتوحًا: لا يعرف عدد الأدوار سلفًا، بل شرطًا واحدًا يفحصه قبل كل دورة."
    },
    "keyTerms": [
      {
        "term": "Iterable",
        "ar": "القابل للتكرار",
        "definition": "كائن يسلّم عناصره واحدًا واحدًا: قائمة أو نص أو range."
      },
      {
        "term": "range()",
        "ar": "مصنع المدى",
        "definition": "دالة تولّد أعدادًا من 0 حتى ما قبل حد التوقف؛ الحد مستثنى."
      },
      {
        "term": "while",
        "ar": "حلقة الشرط",
        "definition": "تكرر جسمها ما دام شرطها صادقًا وتتوقف حين يكذب."
      },
      {
        "term": "break",
        "ar": "الكسر",
        "definition": "أمر ينهي الحلقة كلها فورًا مهما كان العدّاد."
      },
      {
        "term": "continue",
        "ar": "القفز",
        "definition": "يتخطى بقية الدورة الحالية وينتقل مباشرة إلى التالية."
      },
      {
        "term": "Loop else",
        "ar": "فرع اكتمال الحلقة",
        "definition": "كتلة تُنفَّذ فقط إذا اكتملت الحلقة دون break."
      }
    ],
    "realWorld": [
      "حلقة for في بايثون تمرّ على العناصر نفسها لا على الأرقام — تصميم موثق في PEP 234 باسم بروتوكول المكرِّر (Iterator Protocol)، وصار علامة الأسلوب البايثوني المميزة.",
      "range في بايثون 3 كسول: يولّد الأعداد عند الطلب، فمليون رقم لا يشغل إلا ذاكرة يسيرة — وقد كان xrange في بايثون 2 ثم صار هو range نفسه.",
      "لا توجد do-while في بايثون: اقتراح إضافتها رُفض رسميًا في PEP 315، بينما يبقى فرز else على الحلقات ميزة نادرة لا توجد في أكثر اللغات الشائعة."
    ]
  },
  "en": {
    "title": "Loops",
    "tagline": "for and while — repetition without fatigue",
    "overview": [
      "Any work that repeats deserves a loop: instead of copying one line a hundred times, you write it once and say \"repeat\". The for loop walks over anything iterable: each item of a list, each character of a string, each number from range(). That last one is a number factory: range(5) yields 0, 1, 2, 3, then 4 — five numbers starting from zero and stopping before 5, because the stop bound is always excluded.",
      "The while loop is the condition loop: it repeats its body as long as its condition stays true, halting the instant it turns false. Its law is that something inside the body must change the condition's state — a counter counting down, a list being drained — or it spins forever. Choosing between them is taste and logic at once: for when you know the items you'll walk, while when you know only the condition that stops you. And two keys control the ride: break smashes the whole loop at once, and continue leaps over the current iteration into the next.",
      "Python's quietest loop feature is that loops carry their own else branch: it runs only if the loop ran to its very end without break interrupting. The classic pattern is searching: you walk the items and break at the first match; if nothing matched and the loop completes, the else branch announces the search failed. The loop becomes a complete question: the answer is either an element inside the loop, or the failure declared in else."
    ],
    "analogy": {
      "title": "Prayer beads between the fingers",
      "text": "Take a misbaha of 33 beads: your finger doesn't hop randomly but walks bead by bead, in order, from first to last — that's for with range(33). If someone calls your name mid-count you stop instantly — that's break. And while is the night watchman who patrols as long as the gate stays open: he knows no number of rounds in advance, only one condition he checks before every round."
    },
    "keyTerms": [
      {
        "term": "Iterable",
        "ar": "Iterable",
        "definition": "An object that hands out its items one by one: a list, a string, or a range."
      },
      {
        "term": "range()",
        "ar": "range()",
        "definition": "A function generating numbers from 0 up to — but excluding — the stop bound."
      },
      {
        "term": "while",
        "ar": "while loop",
        "definition": "Repeats its body while its condition holds true, stopping the moment it turns false."
      },
      {
        "term": "break",
        "ar": "break",
        "definition": "A command ending the entire loop immediately, whatever the counter says."
      },
      {
        "term": "continue",
        "ar": "continue",
        "definition": "Skips the rest of the current iteration and jumps straight to the next one."
      },
      {
        "term": "Loop else",
        "ar": "Loop else",
        "definition": "A block that runs only when the loop completes without break."
      }
    ],
    "realWorld": [
      "Python's for iterates over the items themselves, not the numbers — a design documented in PEP 234 as the iterator protocol, now a hallmark of idiomatic Python.",
      "range in Python 3 is lazy: it produces numbers on demand, so a million numbers cost almost no memory — it was xrange in Python 2, then became range itself.",
      "There is no do-while in Python: the proposal to add one was formally rejected in PEP 315, while else-on-loops remains a rarity absent from most mainstream languages."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "walk",
        "title": "المسح حبةً حبة",
        "narration": "الفكرة: حلقة ⁦for⁩ تمرّ على عناصر المجموعة واحدًا واحدًا، والمتغير ⁦item⁩ يمسك عنصرًا جديدًا في كل دورة. على المسرح السطر ⁦for item in basket:⁩ ويد ⁦item⁩ تمسك الحبات ⁦تمر⁩ ثم ⁦قهوة⁩ ثم ⁦هيل⁩، فتظهر كل كلمة في بطاقة «الحالي» وتُطبع في الطرفية عند وصول اليد إليها. مثال بالأرقام: في السلة 3 عناصر، فيدور الجسم 3 مرات ويطبع 3 أسطر، وبعد الحلقة تبقى ⁦item⁩ تساوي ⁦هيل⁩. خطأ شائع: يظن مبتدئٌ أنه يحتاج عدّادًا وفهرسًا ليمر على القائمة، والصحيح أن ⁦for item in basket⁩ تعطيه العنصر نفسه مباشرة. في الواقع: المرور على قائمة طلبات أو أسماء وطباعة كل واحد منها يُكتب بحلقة ⁦for⁩ من سطرين.",
        "duration": 11
      },
      {
        "id": "range",
        "title": "مصنع الأرقام",
        "narration": "الفكرة: ⁦range(5)⁩ مصنع أرقام يولّد من 0 حتى ما قبل 5، فالحد الأعلى مستثنى. على المسرح يقطر الصنبور ⁦0⁩ ثم ⁦1⁩ ثم ⁦2⁩ ثم ⁦3⁩ ثم ⁦4⁩ على السكة، ويتدحرج ⁦5⁩ إلى البوابة فيرتد ويختفي، مع عبارتي «الحد مستثنى» و«⁦range(5)⁩ يولّد من 0 إلى 4 فقط — خمسة أرقام». مثال بالأرقام: ⁦list(range(5))⁩ يعطي ⁦[0, 1, 2, 3, 4]⁩، أي 5 أرقام آخرها 4. خطأ شائع: يظن مبتدئٌ أن ⁦range(5)⁩ ينتهي بالرقم 5، والصحيح أنه يتوقف عند 4، ولذلك يطابق عدد عناصره الرقم 5 نفسه. في الواقع: ⁦for i in range(5):⁩ هي الطريقة المعتادة لتكرار عمل ما 5 مرات بالضبط.",
        "duration": 10
      },
      {
        "id": "while",
        "title": "ما دام الشرط صادقًا",
        "narration": "الفكرة: حلقة ⁦while⁩ تعيد جسمها ما دام شرطها صادقًا، والشرط يُفحص قبل كل دورة. على المسرح السطر ⁦while count > 0:⁩ ومصباح «يُفحص أولًا» ينبض، ثم تدور النقطة من المصباح إلى الجسم ⁦print(count) · count -= 1⁩ ثلاث دورات والعدّاد ينزل 3 ثم 2 ثم 1 ثم 0، وعند الصفر يصير المصباح أحمر مع عبارة «عند الصفر: خروج من الحلقة». مثال بالأرقام: تبدأ ⁦count⁩ من 3، فيطبع الجسم 3 ثم 2 ثم 1، أي 3 دورات، وتنتهي ⁦count⁩ عند 0. خطأ شائع: يظن مبتدئٌ أن الحلقة تتوقف وحدها، والصحيح أن نسيان ⁦count -= 1⁩ يُبقي الشرط صادقًا فتدور الحلقة بلا نهاية. في الواقع: ⁦while⁩ تناسب التكرار الذي لا تعرف عدد دوراته مسبقًا، مثل إعادة السؤال حتى يكتب المستخدم إجابة صحيحة.",
        "duration": 12
      },
      {
        "id": "break-continue",
        "title": "مسرّيا التحكم",
        "narration": "الفكرة: ⁦continue⁩ تقفز فوق بقية الدورة الحالية وتنتقل إلى التالية، و⁦break⁩ توقف الحلقة كلها فورًا. على المسرح عدّاء يجري على المحطات ⁦a⁩ و⁦b⁩ و⁦c⁩ و⁦d⁩ و⁦e⁩، فيقفز فوق ⁦c⁩ بقوس ⁦continue⁩ ويرتطم بجدار ⁦break⁩ عند ⁦d⁩، وتحته الحالات: ⁦a⁩ «أُبقي»، و⁦c⁩ «قُفز فوقه»، و⁦d⁩ ⁦break⁩، و⁦e⁩ «لم يُصل إليه أبدًا». مثال بالأرقام: من 5 محطات يُبقى 2 هما ⁦a⁩ و⁦b⁩، ويُقفز فوق 1، وتتوقف الحلقة عند الرابعة فلا تصل إلى الخامسة. خطأ شائع: يظن مبتدئٌ أن ⁦continue⁩ تُنهي الحلقة مثل ⁦break⁩، والصحيح أنها تتخطى عنصرًا واحدًا فقط وتكمل الدوران. في الواقع: البحث عن أول عنصر مطلوب يستخدم ⁦break⁩ لتوفير بقية المرور بعد العثور عليه.",
        "duration": 12
      },
      {
        "id": "loop-else",
        "title": "فرع الفشل الآمن",
        "narration": "الفكرة: فرع ⁦else⁩ بعد الحلقة يعمل فقط إذا اكتملت الحلقة دون أن يُطلق ⁦break⁩. على المسرح السطر ⁦for item in box …⁩ ثم ⁦else: print(\"لا مفتاح\")⁩، والعدسة تفحص ⁦تمر⁩ و⁦قهوة⁩ و⁦هيل⁩ و⁦سكر⁩ وتُختم علامة خطأ على كل واحد، ثم تظهر عبارتا «لم يُطلق ⁦break⁩» و«⁦else⁩ يعمل». مثال بالأرقام: 4 عناصر فُحصت كلها و0 منها مفتاح، فلم يعمل ⁦break⁩ وطُبع ⁦لا مفتاح⁩ مرة واحدة. خطأ شائع: يظن مبتدئٌ أن ⁦else⁩ هنا تابعة لشرط داخل الجسم فتعمل مع كل عنصر لا يطابق، والصحيح أنها تابعة للحلقة نفسها وتعمل مرة واحدة بعد انتهائها بلا ⁦break⁩. في الواقع: هذا النمط يكتب رسالة «لم يُعثر عليه» دون متغير علم إضافي. سؤال سريع: لو كان في الصندوق عنصر يطابق فأُطلق ⁦break⁩، هل يُطبع ⁦لا مفتاح⁩؟ أ) نعم ب) لا ج) مرتين. الجواب: ب — ⁦break⁩ يقفز فوق فرع ⁦else⁩، فلا يعمل إلا إذا اكتملت الحلقة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "walk",
        "title": "Walking bead by bead",
        "narration": "The idea: A for loop passes over a collection's items one by one, and the variable item holds a new item on every pass. On stage the line for item in basket: runs, and the item hand grips the beads تمر, then قهوة, then هيل; each word shows in the \"current\" card and is printed to the console as the hand reaches it. Worked example: the basket holds 3 items, so the body runs 3 times and prints 3 lines, and after the loop item still equals هيل. Common mistake: Beginners think they need a counter and an index to walk a list — in truth for item in basket hands them the item itself directly. In real life: walking a list of orders or names and printing each one is a two-line for loop.",
        "duration": 11
      },
      {
        "id": "range",
        "title": "The number factory",
        "narration": "The idea: range(5) is a number factory that yields from 0 up to just before 5 — the upper bound is excluded. On stage the tap drips 0, then 1, 2, 3 and 4 onto the rail, and the 5 rolls to the gate, bounces back and fades, with the notes \"the bound is excluded\" and \"range(5) yields 0 through 4 only — five numbers\". Worked example: list(range(5)) gives [0, 1, 2, 3, 4] — 5 numbers, the last of which is 4. Common mistake: Beginners think range(5) ends with the number 5 — in truth it stops at 4, which is why its count of items matches 5 itself. In real life: for i in range(5): is the usual way to repeat a task exactly 5 times.",
        "duration": 10
      },
      {
        "id": "while",
        "title": "As long as the condition holds",
        "narration": "The idea: A while loop repeats its body as long as its condition holds, and the condition is checked before every pass. On stage the line while count > 0: runs and the \"checked first\" lamp pulses, then the dot runs from the lamp to the body print(count) · count -= 1 for three laps as the counter ticks 3, 2, 1, 0; at zero the lamp turns red with the words \"at zero: exit the loop\". Worked example: count starts at 3, so the body prints 3, then 2, then 1 — 3 passes — and count ends at 0. Common mistake: Beginners think the loop stops on its own — in truth forgetting count -= 1 keeps the condition true and the loop runs forever. In real life: while suits repetition whose number of passes you do not know in advance, such as asking again until the user types a valid answer.",
        "duration": 12
      },
      {
        "id": "break-continue",
        "title": "The two control levers",
        "narration": "The idea: continue skips the rest of the current pass and moves to the next, and break stops the whole loop at once. On stage a runner runs the stops a, b, c, d and e, leaps over c on the continue arc and slams into the break wall at d, with the statuses beneath: a \"kept\", c \"skipped\", d break, and e \"never reached\". Worked example: of 5 stops 2 are kept, a and b, 1 is skipped, and the loop stops at the fourth, so it never reaches the fifth. Common mistake: Beginners think continue ends the loop like break — in truth it skips one item only and keeps looping. In real life: searching for the first matching item uses break to save the rest of the walk once it is found.",
        "duration": 12
      },
      {
        "id": "loop-else",
        "title": "The safe-failure branch",
        "narration": "The idea: An else branch after a loop runs only if the loop finished without a break firing. On stage the line for item in box … then else: print(\"لا مفتاح\") runs; the magnifier checks تمر, قهوة, هيل and سكر and stamps a cross on each, then the notes \"no break fired\" and \"else runs\" appear. Worked example: 4 items all checked and 0 of them a key, so break never ran and لا مفتاح printed 1 time. Common mistake: Beginners think this else belongs to a condition inside the body and runs for every item that does not match — in truth it belongs to the loop itself and runs once, after the loop ends without break. In real life: this pattern writes a \"not found\" message without an extra flag variable. Quick check: if the box held a matching item so break fired, would لا مفتاح print? a) yes b) no c) twice. Answer: b — break jumps over the else branch, which runs only when the loop completes.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "العدّاد يمشي على أرقام range، يقفز فوق عنصر بـ continue ثم يكسر الحلقة بـ break فيتقدم فرز else",
    "en": "A counter walks the range numbers, skips one item via continue, then breaks the loop and the else branch steps forward"
  },
  "motionIdeas": [
    {
      "id": "bead-window",
      "ar": "الحلقة تجول بنودها واحدًا واحدًا: نافذة مضيئة تقف عند كل حبة فتضيئها وحدها",
      "en": "the loop walks its items one at a time — a glowing window stops at each bead and lights it alone",
      "steps": []
    },
    {
      "id": "pointer-holds",
      "ar": "المؤشر يمشي على السلسلة ويقف توقفًا محسومًا عند كل محطة — التكرار ليس قفزات بل محطات",
      "en": "the pointer rides the chain with discrete station holds — iteration is stops, not jumps",
      "steps": []
    },
    {
      "id": "readout-sync",
      "ar": "قراءة البند تتبدل لحظة توقف المؤشر — حالة الحلقة والعرض المتناسبان متزامنان",
      "en": "the item readout swaps the instant the pointer holds — the loop's state and its display stay in sync",
      "steps": []
    },
    {
      "id": "output-accumulate",
      "ar": "المخرجات تتراكم: سطر واحد يُطبع مع كل بند تكتمل دورته، ولا يُمسّ ما سبقه",
      "en": "output accumulates — one printed line per completed bead, earlier lines never touched",
      "steps": []
    },
    {
      "id": "search-miss",
      "ar": "علامة ✕ تُختم على كل بند لا يطابق البحث — لا كسر يحدث",
      "en": "an x stamps every item that fails the search — no break ever fires",
      "steps": []
    },
    {
      "id": "magnifier-scan",
      "ar": "العدسة تمسح البنود من اليسار إلى اليمين بحثًا عن مطابقة",
      "en": "the magnifier sweeps the items left to right hunting a match",
      "steps": []
    },
    {
      "id": "else-verdict",
      "ar": "علامة الصح تحط حين تنتهي الحلقة دون break — فيعمل else",
      "en": "the check lands when the loop ends without a break — so else runs",
      "steps": []
    }
  ]
};
