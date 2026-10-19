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
        "narration": "قائمة من ثلاث كلمات معلقة أمامكم: «تمر»، «قهوة»، «هيل». المتغير item يمسك الآن كلمة «تمر» — أول عنصر في المسار. مع كل دورة يترك كلمة ويمسك التالية، حتى ينفد آخر عنصر فتنتهي الحلقة.",
        "duration": 11
      },
      {
        "id": "range",
        "title": "مصنع الأرقام",
        "narration": "range(5) يفتح صنبور الأرقام الآن: 0، 1، 2، 3، 4 — ثم يُغلق. خمسة أرقام لا ستة: حد التوقف مستثنى، والبدء من الصفر دائمًا. والعدّاد i يمسك الرقم الحالي في كل دورة.",
        "duration": 10
      },
      {
        "id": "while",
        "title": "ما دام الشرط صادقًا",
        "narration": "مصباح الشرط مضاء، فالجسم يعمل: الطباعة تظهر، والعدّاد يرتفع خطوة. المصباح يُفحص قبل كل دورة — وقد صار الشرط الآن كاذبًا فانطفأ، وتوقفت الحلقة من تلقاء نفسها. لو لم يتغير العدّاد لظل المصباح مضاءً إلى الأبد.",
        "duration": 12
      },
      {
        "id": "break-continue",
        "title": "مسرّيا التحكم",
        "narration": "على المسار عائقان: لوحة continue تقفز فوق العنصر الحالي إلى التالي دون تنفيذ بقية الجسم، وحائط break يكسر الحلقة كلها فورًا. لاحظوا العنصر الموسوم بلوحة continue: لم يُطبع أبدًا، وما بعده واصل السير.",
        "duration": 12
      },
      {
        "id": "loop-else",
        "title": "فرع الفشل الآمن",
        "narration": "الحلقة تمرّ على العناصر تبحث عن «مفتاح»؛ لم يوجد شيء بعد، و break لم يُطلق. اكتمل المسار، فالآن يتقدم فرز else ويطبع إعلان الفشل: لم يُوجد. لو انطلق break لقُفز فوق else كما يُقفز فوق كتلة شرط كاذب.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "walk",
        "title": "Walking bead by bead",
        "narration": "A list of three words hangs before you: \"dates\", \"coffee\", \"cardamom\". The variable item is holding \"dates\" right now — the first element on the path. Each turn it releases one word and grips the next, until the last element is spent and the loop ends.",
        "duration": 11
      },
      {
        "id": "range",
        "title": "The number factory",
        "narration": "range(5) opens its number faucet now: 0, 1, 2, 3, 4 — then shuts. Five numbers, not six: the stop bound is excluded and counting starts at zero. The counter i holds the current number on every turn.",
        "duration": 10
      },
      {
        "id": "while",
        "title": "As long as the condition holds",
        "narration": "The condition lamp is lit, so the body works: output appears, the counter climbs a step. The lamp is checked before every round — and now, with the condition turned false, it has gone dark and the loop stopped on its own. Had the counter never changed, the lamp would have burned forever.",
        "duration": 12
      },
      {
        "id": "break-continue",
        "title": "The two control levers",
        "narration": "Two obstacles sit on the track: a continue sign that leaps over the current item to the next without running the rest of the body, and a break wall that smashes the whole loop at once. Watch the item tagged with the continue sign: it never got printed, while everything after it carried on.",
        "duration": 12
      },
      {
        "id": "loop-else",
        "title": "The safe-failure branch",
        "narration": "The loop is walking the items hunting for a \"key\"; none has been found, so break never fired. The walk is complete, and now the else branch steps forward and prints the failure notice: not found. Had break fired, else would have been leapt over exactly like a false condition's block.",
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
    }
  ]
};
