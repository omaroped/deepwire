/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-operators — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyOperators: BilingualConcept = {
  "meta": {
    "id": "py-operators",
    "module": "python",
    "phase": 1,
    "order": 3,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "العمليات",
    "tagline": "الجمع والطرح... وما وراءهما",
    "overview": [
      "إذا كانت المتغيرات أسماء الأشياء، فإن العوامل (Operators) أفعال اللغة: رموز صغيرة تنفّذ أفعالًا على القيم. عائلة الحساب تبدأ بما تعرفون: + للجمع، و - للطرح، و * للضرب، ثم يضيف بايثون ما يتجاوز الآلة الحاسبة: القسمة الحقيقية / تعيد دائمًا عددًا عشريًا (float)، فحتى 4 / 2 تعطي 2.0 لا 2. هذا قرار صميمي في بايثون 3 جعل ناتج القسمة صادقًا دائمًا.",
      "بعدها تأتي العاملان الأثيران لمن يكتب البرامج الفعلية: القسمة الصحيحة // تُنزل الناتج إلى أقرب عدد صحيح بالأسفل، وباقي القسمة % يعيد ما تبقى بعد القسمة، وهو الاختبار الشهير للتفرقة بين الزوجي والفردي: n % 2 تساوي 0 يعني أن n زوجي. وعامل الأس ** يرفع القوة في ضغطة واحدة. وللمقارنة رموزها: == يسأل «هل متساويان؟» ويعيد True أو False — احذروا الخلط بينه وبين = الذي يعني الإسناد لا المساواة.",
      "ثم ترتفع السلّم درجة: عوامل المقارنة تنتج bool، والعوامل المنطقية and و or و not تجمع هذه القيم في قرارات مركبة. وهنا يظهر مفهوم الصدقية (Truthiness): بايثون يقيّم كل قيمة في سياق الشرط — الأصفار والنصوص الفارغة والقوائم الفارغة تُعدّ كاذبة، وما عداها صادق. وأخيرًا الأسبقية (Precedence): حين تختلط العوامل يحلّ بايثون التعارض بترتيب ثابت — الأس أقوى من الضرب، والضرب أقوى من الجمع، والمقارنات أضعف من الحساب، و or من أضعفها — والأقواس تحسم الجدل كله: ما بين قوسين يُحسب أولًا."
    ],
    "analogy": {
      "title": "حساب فاتورة البقالة",
      "text": "تذكَّروا صاحب البقالة حين يحسب فاتورتكم: يضرب سعر كل صنف في عدده أولًا، ثم يجمع النواتج بعضها إلى بعض — ولو جمع السعر مع العدد قبل الضرب لخرجت الفاتورة فوضى. هذا هو ترتيب الأسبقية الذي يعرفه كل بائع بالسليقة: الضرب قبل الجمع. وحين تريدون خرق الترتيب تضعون ما تريدونه أولًا بين قوسين — كأن تكتبوا على ورقة صغيرة «احسبوا هذا قبلهما» وتسلّموها للبقال."
    },
    "keyTerms": [
      {
        "term": "Operator",
        "ar": "العامل",
        "definition": "رمز ينفّذ فعلًا على قيمة أو قيمتين وينتج نتيجة."
      },
      {
        "term": "Floor Division",
        "ar": "القسمة الصحيحة",
        "definition": "العامل // يقسم وينزل بالنتيجة إلى أقرب عدد صحيح بالأسفل."
      },
      {
        "term": "Modulo",
        "ar": "باقي القسمة",
        "definition": "العامل % يعيد ما تبقى بعد القسمة؛ أساس اختبار الزوجي والفردي."
      },
      {
        "term": "Comparison Operators",
        "ar": "عوامل المقارنة",
        "definition": "رموز مثل == و < تقارن قيمتين وتعيد True أو False."
      },
      {
        "term": "Truthiness",
        "ar": "الصدقية",
        "definition": "تقييم أي قيمة في سياق الشرط: الصفر والفراغ كاذبان وما عداهما صادق."
      },
      {
        "term": "Precedence",
        "ar": "الأسبقية",
        "definition": "ترتيب ثابت يحسم أي العوامل يُحسب أولًا حين تختلط؛ والأقواس تتجاوزه."
      }
    ],
    "realWorld": [
      "باقي القسمة % يعمل خلف كثير مما تستخدمون: قاعدة السنوات الكبيسة تفحص % 4 و % 100 و % 400 معًا، وقواعد البيانات تستخدمه لتوزيع السجلات على أقسام متوازنة (Hash Partitioning).",
      "في مكتبة pandas تكتبون df[\"price\"] * 1.15 فيُطبَّق الضرب على ملايين الصفوف دفعة واحدة — العوامل نفسها التي تعرفونها، لكن فوق جداول كاملة.",
      "القسمة الحقيقية كانت تغييرًا مقصودًا في بايثون 3 موثقًا في PEP 238: في بايثون 2 كان 7 / 2 يعيد 3، فاضطر المطورون إلى 7 // 2.0 أو إلى from __future__ import division."
    ]
  },
  "en": {
    "title": "Operators",
    "tagline": "Plus, minus… and beyond",
    "overview": [
      "If variables are the language's nouns, operators are its verbs: tiny symbols that perform actions on values. The arithmetic family opens with the familiar + for adding, - for subtracting, * for multiplying — then Python goes beyond the calculator: true division / always returns a float, so even 4 / 2 gives 2.0, not 2. That was a deliberate Python 3 design decision, keeping division's answer honest at all times.",
      "Then come the two operators real programs adore: floor division // drops the quotient down to the nearest whole number, and modulo % returns what remains after division — the famous even/odd test: n % 2 equals 0 means n is even. The power operator ** raises in a single stroke. Comparison has its own symbols: == asks \"are these equal?\" and returns True or False — beware confusing it with =, which means assignment, never equality.",
      "One rung higher, comparison operators produce bools, and the logical operators and, or and not combine those bools into compound decisions. Here truthiness appears: Python evaluates any value in a condition's context — zeros, empty strings and empty lists count as false, nearly everything else as true. Finally precedence: when operators mix, Python resolves the contest by a fixed ranking — power beats multiplication, multiplication beats addition, comparisons sit below arithmetic, and or sits near the bottom — while parentheses settle every argument: whatever sits inside them is computed first."
    ],
    "analogy": {
      "title": "Settling the grocery bill",
      "text": "Recall the grocer totting up your bill: he multiplies each item's price by its quantity first, then adds the products together — if he added price to quantity before multiplying, the bill would be chaos. That's precedence as every shopkeeper knows it in the flesh: multiplication before addition. And when you want to break the order, you put the urgent part in parentheses — like handing the grocer a note that says \"total this first, please\"."
    },
    "keyTerms": [
      {
        "term": "Operator",
        "ar": "Operator",
        "definition": "A symbol that performs an action on one or two values and produces a result."
      },
      {
        "term": "Floor Division",
        "ar": "Floor division",
        "definition": "The // operator divides and drops the result to the nearest whole number below."
      },
      {
        "term": "Modulo",
        "ar": "Modulo",
        "definition": "The % operator returns the remainder after division; the heart of even/odd tests."
      },
      {
        "term": "Comparison Operators",
        "ar": "Comparison operators",
        "definition": "Symbols like == and < that compare two values and return True or False."
      },
      {
        "term": "Truthiness",
        "ar": "Truthiness",
        "definition": "How any value is judged in a condition: zero and emptiness are false, nearly all else is true."
      },
      {
        "term": "Precedence",
        "ar": "Precedence",
        "definition": "A fixed ranking deciding which operator computes first when they mix; parentheses override it."
      }
    ],
    "realWorld": [
      "Modulo % works unseen everywhere: leap-year logic tests % 4, % 100 and % 400 together, and databases use it to spread records evenly across partitions (hash partitioning).",
      "In pandas you write df[\"price\"] * 1.15 and the multiplication sweeps millions of rows at once — the same operators you know, applied to entire tables.",
      "True division was a deliberate Python 3 change documented in PEP 238: in Python 2, 7 / 2 returned 3, forcing developers into 7 // 2.0 or from __future__ import division."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "arith",
        "title": "عائلة الحساب",
        "narration": "على السبورة أربع خانات تتحرك: 7 + 2 تعطي 9، و 7 - 2 تعطي 5، و 7 * 2 تعطي 14. أما 7 / 2 فتعطي 3.5 — القسمة الحقيقية تعيد float دائمًا في بايثون 3، حتى لو كانت النتيجة عددًا صحيحًا ظهرت بلاحقة .0.",
        "duration": 11
      },
      {
        "id": "floor-mod",
        "title": "القسمة الصحيحة والباقي",
        "narration": "الآن يظهر العاملان الأثيران: 7 // 2 تعطي 3 — النزول إلى الصحيح بالأسفل — و 7 % 2 تعطي 1، ما تبقى بعد القسمة. لاحظوا مصباح الزوجية: n % 2 يساوي 0 يضيء أخضر مع الأعداد الزوجية.",
        "duration": 12
      },
      {
        "id": "power-compare",
        "title": "الأس والمقارنة",
        "narration": "عامل الأس ** يرفع 2 إلى 10 فيظهر 1024 في خانة النتيجة. وبجانبه عوامل المقارنة: 3 < 5 تضيء True، و 5 == 5 تضيء True — لاحظوا علامتين للمساواة، وعلامة واحدة تعني الإسناد فقط.",
        "duration": 12
      },
      {
        "id": "logic",
        "title": "المنطق والصدقية",
        "narration": "لوحة المنطق أمامكم: True and False تضيء False، و True or False تضيء True، و not True تنطفئ إلى False. وفي خانة الصدقية: 0 والنص الفارغ \"\" يقعان في الجهة الكاذبة، وأي قيمة ممتلئة تقف في الجهة الصادقة.",
        "duration": 12
      },
      {
        "id": "precedence",
        "title": "الأقواس تحسم",
        "narration": "السطر 2 + 3 * 4 يُحسب الآن أمامكم: الضرب أسبق فيصير 2 + 12 ثم 14. وبمجرد إحاطة 2 + 3 بين قوسين ينعكس الأمر: (2 + 3) * 4 تعطي 20 — قاعدة واحدة تختصر كل جدل الأسبقية.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "arith",
        "title": "The arithmetic family",
        "narration": "Four tiles move on the board: 7 + 2 gives 9, 7 - 2 gives 5, and 7 * 2 gives 14. And 7 / 2 gives 3.5 — true division always returns a float in Python 3, so even a whole result shows a .0 tail.",
        "duration": 11
      },
      {
        "id": "floor-mod",
        "title": "Floor and remainder",
        "narration": "Now the two workhorses appear: 7 // 2 gives 3 — dropping to the whole below — and 7 % 2 gives 1, what's left over after division. Watch the parity lamp: n % 2 equal to 0 glows green for even numbers.",
        "duration": 12
      },
      {
        "id": "power-compare",
        "title": "Power and comparison",
        "narration": "The power operator ** lifts 2 to the 10th and 1024 fills the result slot. Beside it, the comparisons: 3 < 5 lights True, and 5 == 5 lights True — note two equals signs for equality, a single one means assignment only.",
        "duration": 12
      },
      {
        "id": "logic",
        "title": "Logic and truthiness",
        "narration": "The logic board is live: True and False lights False, True or False lights True, and not True dims to False. In the truthiness bin, 0 and the empty string \"\" fall on the false side, while any filled value stands on the true side.",
        "duration": 12
      },
      {
        "id": "precedence",
        "title": "Parentheses settle it",
        "narration": "The line 2 + 3 * 4 is being computed before you: multiplication first, so 2 + 12, then 14. The moment 2 + 3 gets wrapped in parentheses the story flips: (2 + 3) * 4 gives 20 — one rule that settles every precedence debate.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "2 + 3 * 4 يُحسب إلى 14، ثم يُحاط الجمع بقوسين فتنقلب النتيجة إلى 20",
    "en": "2 + 3 * 4 resolves to 14, then parentheses wrap the addition and the result flips to 20"
  }
};
