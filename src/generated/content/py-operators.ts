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
        "narration": "الفكرة: عمليات الحساب الأربع آلات صغيرة بقوانين دقيقة، والقسمة ⁦/⁩ وحدها تُخرج عددًا عشريًا دائمًا. على المسرح أربع بطاقات تحسب بالتتابع: ⁦7 + 2⁩ و⁦7 - 2⁩ و⁦7 * 2⁩ و⁦7 / 2⁩، وتُختم كل نتيجة في «خانة النتيجة»، وبجانب الأخيرة شارة ⁦float⁩. مثال بالأرقام: النتائج 9 و5 و14 و3.5، والأخيرة من نوع ⁦float⁩. خطأ شائع: يظن مبتدئٌ أن ⁦6 / 2⁩ يعطي العدد الصحيح 3، والصحيح أنه يعطي ⁦3.0⁩ لأن ⁦/⁩ تُخرج ⁦float⁩ دائمًا في بايثون 3. في الواقع: حساب متوسط الدرجات بالقسمة ⁦/⁩ يحفظ الكسر العشري ولا يقتطعه.",
        "duration": 11
      },
      {
        "id": "floor-mod",
        "title": "القسمة الصحيحة والباقي",
        "narration": "الفكرة: القسمة الصحيحة ⁦//⁩ تعطي عدد المجموعات الكاملة، والباقي ⁦%⁩ يعطي ما يتبقى بعدها. على المسرح سبع نقاط تسقط مثنى مثنى على ثلاثة أطباق، والسابعة تهبط وحدها في ممر «الباقي» المتوهج، ثم تظهر الشارتان ⁦7 // 2 = 3⁩ و⁦7 % 2 = 1⁩. مثال بالأرقام: 7 نقاط في أزواج تعني 3 أطباق كاملة ونقطة واحدة باقية، و3 × 2 + 1 = 7. خطأ شائع: يظن مبتدئٌ أن ⁦//⁩ تقرّب إلى الأقرب، والصحيح أنها تنزل إلى الأرضية دائمًا، فـ⁦-7 // 2⁩ يعطي ⁦-4⁩ لا ⁦-3⁩. في الواقع: ⁦n % 2⁩ هو الاختبار المعتاد للعدد الزوجي، فالناتج 0 يعني زوجيًا و1 يعني فرديًا.",
        "duration": 12
      },
      {
        "id": "power-compare",
        "title": "الأس والمقارنة",
        "narration": "الفكرة: الأس ⁦**⁩ يرفع العدد إلى قوة، ومقارنات مثل ⁦==⁩ و⁦<⁩ و⁦>=⁩ تعيد ⁦True⁩ أو ⁦False⁩. على المسرح سلّم ⁦2 ** 10 = 1024⁩ يُرسم عتبةً عتبةً من 2 إلى 1024، ومتسلق يقفز ثلاث عتبات ويستريح عند 16، وبجانبه بوابات ⁦7 == 7⁩ و⁦7 < 3⁩ و⁦7 >= 7⁩ تعطي ⁦True⁩ ثم ⁦False⁩ ثم ⁦True⁩. مثال بالأرقام: كل عتبة تضاعف السابقة، فالعتبة العاشرة 1024، وعتبة المتسلق ⁦2 ** 4⁩ تساوي 16. خطأ شائع: يظن مبتدئٌ أن ⁦=⁩ تقارن، والصحيح أن ⁦=⁩ إسناد وأن المقارنة بالمساواة هي ⁦==⁩. في الواقع: 1024 بايت تساوي كيلوبايت واحدًا في حساب الذاكرة، وهي ⁦2 ** 10⁩ بالضبط.",
        "duration": 12
      },
      {
        "id": "logic",
        "title": "المنطق والصدقية",
        "narration": "الفكرة: ⁦and⁩ تصدق إذا صدق الطرفان، و⁦or⁩ تصدق إذا صدق أحدهما، و⁦not⁩ تقلب القيمة. على المسرح نقاط الصدق تمر عبر البوابات: ⁦True and False⁩ تخرج ⁦False⁩، و⁦True or False⁩ تخرج ⁦True⁩، و⁦not True⁩ تخرج ⁦False⁩، وتحتها السطر ⁦False ← 0 · \"\" · [] · True ← \"hi\" · 1⁩. مثال بالأرقام: من 3 بوابات تخرج بوابة واحدة فقط ⁦True⁩، و⁦bool(0)⁩ يعطي ⁦False⁩ و⁦bool(1)⁩ يعطي ⁦True⁩. خطأ شائع: يظن مبتدئٌ أن القائمة الفارغة ⁦[]⁩ أو النص الفارغ ⁦\"\"⁩ صادقان لأنهما موجودان، والصحيح أن كل قيمة فارغة أو صفرية تُعامَل كـ⁦False⁩. في الواقع: الشرط ⁦if items:⁩ يكفي لفحص أن القائمة ليست فارغة.",
        "duration": 12
      },
      {
        "id": "precedence",
        "title": "الأقواس تحسم",
        "narration": "الفكرة: للعمليات أسبقية ثابتة، فالضرب قبل الجمع، والأقواس تحسم الترتيب. على المسرح شجرتا تقييم: ⁦2 + 3 * 4⁩ تحسب ⁦3*4=12⁩ ثم ⁦2+12=14⁩ فتُختم 14، و⁦(2 + 3) * 4⁩ تحسب ⁦2+3=5⁩ ثم ⁦5*4=20⁩ فتُختم 20، مع عبارة «الأقواس تغلب». مثال بالأرقام: الأرقام نفسها 2 و3 و4 تعطي 14 بلا أقواس و20 بالأقواس، والفرق 6. خطأ شائع: يظن مبتدئٌ أن بايثون يحسب من اليسار إلى اليمين دائمًا، والصحيح أنه يتبع الأسبقية، فـ⁦2 + 3 * 4⁩ لا تعطي 20. في الواقع: كتابة الأقواس حتى حين لا تلزم تجعل الصيغة أوضح لمن يقرأ الكود بعدك. سؤال سريع: ما ناتج ⁦(2 + 3) * 4⁩ على المسرح؟ أ) 14 ب) 20 ج) 24. الجواب: ب — الأقواس تُحسب أولًا فتعطي 5، ثم ⁦5 * 4⁩ تساوي 20.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "arith",
        "title": "The arithmetic family",
        "narration": "The idea: The four arithmetic operators are small machines with exact laws, and division / alone always gives back a decimal number. On stage four tiles compute in turn: 7 + 2, 7 - 2, 7 * 2 and 7 / 2, each result stamping into \"the result slot\", with a float badge beside the last. Worked example: the results are 9, 5, 14 and 3.5, and the last is of type float. Common mistake: Beginners think 6 / 2 gives the integer 3 — in truth it gives 3.0, because / always produces a float in Python 3. In real life: averaging grades with / keeps the decimal fraction instead of chopping it off.",
        "duration": 11
      },
      {
        "id": "floor-mod",
        "title": "Floor and remainder",
        "narration": "The idea: Floor division // gives the number of whole groups, and the remainder % gives what is left over. On stage seven dots drop two by two onto three plates, and the seventh lands alone in the glowing \"left over\" lane, then the chips 7 // 2 = 3 and 7 % 2 = 1 appear. Worked example: 7 dots in pairs means 3 full plates and 1 dot left, and 3 × 2 + 1 = 7. Common mistake: Beginners think // rounds to the nearest whole number — in truth it always goes down to the floor, so -7 // 2 gives -4, not -3. In real life: n % 2 is the usual even-number test — a result of 0 means even and 1 means odd.",
        "duration": 12
      },
      {
        "id": "power-compare",
        "title": "Power and comparison",
        "narration": "The idea: The power operator ** raises a number to a power, and comparisons such as ==, < and >= return True or False. On stage the ladder 2 ** 10 = 1024 draws rung by rung from 2 to 1024, a climber hops 3 rungs and rests at 16, and beside it the gates 7 == 7, 7 < 3 and 7 >= 7 give True, then False, then True. Worked example: each rung doubles the one before, so the tenth rung is 1024, and the climber's rung 2 ** 4 equals 16. Common mistake: Beginners think = compares — in truth = is assignment and the equality comparison is ==. In real life: 1024 bytes make one kilobyte in memory arithmetic, which is exactly 2 ** 10.",
        "duration": 12
      },
      {
        "id": "logic",
        "title": "Logic and truthiness",
        "narration": "The idea: and is true when both sides are true, or is true when either side is, and not flips the value. On stage truth dots flow through the gates: True and False comes out False, True or False comes out True, and not True comes out False, with the line 0 · \"\" · [] → False · \"hi\" · 1 → True beneath. Worked example: of the 3 gates only 1 outputs True, and bool(0) gives False while bool(1) gives True. Common mistake: Beginners think an empty list [] or an empty string \"\" is true because it exists — in truth every empty or zero value counts as False. In real life: the condition if items: is enough to check that a list is not empty.",
        "duration": 12
      },
      {
        "id": "precedence",
        "title": "Parentheses settle it",
        "narration": "The idea: Operators have a fixed precedence — multiplication before addition — and parentheses settle the order. On stage two evaluation trees draw: 2 + 3 * 4 computes 3*4=12, then 2+12=14 and stamps 14, while (2 + 3) * 4 computes 2+3=5, then 5*4=20 and stamps 20, with the words \"parentheses win\". Worked example: the same numbers 2, 3 and 4 give 14 without parentheses and 20 with them, a difference of 6. Common mistake: Beginners think Python always computes left to right — in truth it follows precedence, so 2 + 3 * 4 does not give 20. In real life: writing parentheses even when they are not needed makes a formula clearer to whoever reads the code after you. Quick check: what is (2 + 3) * 4 on stage? a) 14 b) 20 c) 24. Answer: b — the parentheses are computed first to give 5, then 5 * 4 equals 20.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "2 + 3 * 4 يُحسب إلى 14، ثم يُحاط الجمع بقوسين فتنقلب النتيجة إلى 20",
    "en": "2 + 3 * 4 resolves to 14, then parentheses wrap the addition and the result flips to 20"
  }
};
