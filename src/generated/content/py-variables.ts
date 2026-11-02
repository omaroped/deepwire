/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-variables — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyVariables: BilingualConcept = {
  "meta": {
    "id": "py-variables",
    "module": "python",
    "phase": 1,
    "order": 1,
    "minutes": 5,
    "difficulty": 1
  },
  "ar": {
    "title": "المتغيرات",
    "tagline": "صناديق تحمل أسماء",
    "overview": [
      "لا يستطيع برنامج أن يعمل دون أن يتذكر شيئًا: نتيجة حسابية، اسم مستخدم، موضع لاعب في لعبة. المتغير (Variable) هو آلية التذكر الأساسية في بايثون: اسمٌ تختارونه، وقيمةٌ يربطها البرنامج بذلك الاسم، فتصبح كل إشارة لاحقة إلى الاسم إشارةً إلى القيمة. حين تكتبون x = 5 فإنكم تقولون للغة: «احفظوا لي الرقم 5 تحت الاسم x» — ومن تلك اللحظة يصبح x عنوانًا رسميًا لذلك الرقم داخل البرنامج.",
      "علامة الإسناد = في بايثون ليست مساواة رياضية بل أمر تنفيذ: خذوا ما على اليمين وضعوه في الاسم الذي على اليسار. لهذا يصح ما يبدو غريبًا للمبتدئين: كتابة x = x + 1 ليست معادلة بل ترقية — احسبوا القيمة الجديدة من القديمة ثم استبدلوها. ولهذا أيضًا ترتيب الأسطر ترتيبًا زمنيًا مهمًا: كل إسناد يغيّر حالة البرنامج، وإعادة الإسناد لا تجمع ولا تعدِّل بل تستبدل — القيمة القديمة تُنسى وتذهب ليحل غيرها محلها.",
      "أدق ما يميز بايثون عن لغات كثيرة أن متغيراتها ليست «صناديق» حقيقية بل «ملصقات» تُلصق على كائنات (Objects) تعيش في الذاكرة: حين تكتبون b = a لا تُنسخ القيمة إلى صندوق جديد، بل يُلصق اسم ثانٍ على الكائن نفسه الذي يشير إليه الاسم الأول. هذا الفرق الدقيق سيصبح مهمًا لاحقًا مع القوائم والقواميس حيث يشارك اسمان التعديلات على الكائن الواحد — لكنه من اليوم أساس نموذج بايثون الذهني: الأسماء تُربط، والكائنات تبقى."
    ],
    "analogy": {
      "title": "ملصق على خانة مستودع",
      "text": "تخيَّلوا مستودعًا بلا أبواب مرقمة، فقررتم لصق ملصقات بأسماء من اختياركم على الخانات: «الشنطة»، «الكتب»، «الهدايا». طلب «أحضروا الكتب» يذهب إلى الخانة الملصوق عليها الاسم لا إلى موضع ثابت. وإذا نقلتم محتويات «الكتب» إلى خانة أخرى وأعدتم لصق الملصق، صار الاسم يشير إلى الموضع الجديد — تمامًا كما يعيد الإسناد توجيه الاسم إلى قيمة جديدة."
    },
    "keyTerms": [
      {
        "term": "Variable",
        "ar": "المتغير",
        "definition": "اسم يرتبط بقيمة داخل البرنامج ويصير عنوانًا للوصول إليها."
      },
      {
        "term": "Assignment",
        "ar": "الإسناد",
        "definition": "عملية ربط القيمة بالاسم بعلامة = — أمر تنفيذ لا معادلة رياضية."
      },
      {
        "term": "Reassignment",
        "ar": "إعادة الإسناد",
        "definition": "إسناد جديد للاسم نفسه يستبدل القيمة القديمة وينسيها."
      },
      {
        "term": "Object",
        "ar": "الكائن",
        "definition": "القيمة الفعلية في الذاكرة — رقم أو نص أو قائمة — التي تشير إليها الأسماء."
      },
      {
        "term": "Name Binding",
        "ar": "ربط الاسم",
        "definition": "ربط اسم بكائن قائم؛ يمكن لعدة أسماء أن ترتبط بالكائن نفسه."
      },
      {
        "term": "Identifier",
        "ar": "المعرِّف",
        "definition": "قواعد تسمية الأسماء: أحرف وأرقام وشرطة سفلية، ولا يبدأ برقم."
      }
    ],
    "realWorld": [
      "قاعدة تسمية المتغيرات في بايثون مكتوبة في وثائق رسمية باسم snake_case — كلمات صغيرة مفصولة بشرطة سفلية — وهي المعيار في كل المشاريع الكبرى بما فيها بايثون نفسه.",
      "حين تكتبون import this تظهر «زِن بايثون» التي تنصح بأسماء صريحة: «الصراحة تُقابل بالوضوح» — وتذم الأسماء الغامضة مثل data2 و temp_x.",
      "تسريب القيم القديمة ليس دائمًا ميزة سلبية: آلية عدّ المراجع (Reference Counting) في بايثون تحرر الكائنات غير المُشار إليها تلقائيًا — لهذا لا تحتاجون تحرير الذاكرة يدويًا كما في C."
    ]
  },
  "en": {
    "title": "Variables",
    "tagline": "Boxes that carry names",
    "overview": [
      "No program can run without remembering something: a calculation's result, a username, a player's position. The variable is Python's fundamental memory mechanism: a name you choose and a value the program binds to that name, so every later mention of the name mentions the value. When you write x = 5 you tell the language: \"keep the number 5 under the name x\" — and from that moment x becomes that number's official address inside the program.",
      "The = sign in Python is not mathematical equality but an executable command: take what's on the right and put it under the name on the left. That's why what looks strange to beginners is perfectly valid: x = x + 1 is not an equation but an upgrade — compute the new value from the old, then replace it. It's also why line order matters temporally: each assignment changes the program's state, and reassignment never adds or modifies — it replaces, forgetting the old value.",
      "Python's sharpest distinction from many languages is that its variables aren't true \"boxes\" but tags stuck onto objects living in memory: writing b = a doesn't copy the value into a new box — it sticks a second name onto the very same object the first name points at. This subtle difference will matter greatly with lists and dictionaries, where two names share mutations on one object — but from today it's the foundation of Python's mental model: names bind; objects persist."
    ],
    "analogy": {
      "title": "A tag on a warehouse slot",
      "text": "Picture a warehouse with no numbered doors, so you stick your own named tags on slots: \"bags\", \"books\", \"gifts\". The request \"fetch the books\" goes to the slot bearing the tag, not a fixed location. Move the books to another slot and re-stick the tag, and the name now points to the new spot — exactly how reassignment re-points a name to a new value."
    },
    "keyTerms": [
      {
        "term": "Variable",
        "ar": "Variable",
        "definition": "A name bound to a value in the program, becoming the address used to reach it."
      },
      {
        "term": "Assignment",
        "ar": "Assignment",
        "definition": "Binding a value to a name with = — an executable command, not an equation."
      },
      {
        "term": "Reassignment",
        "ar": "Reassignment",
        "definition": "A new assignment to the same name that replaces and forgets the old value."
      },
      {
        "term": "Object",
        "ar": "Object",
        "definition": "The actual value in memory — number, text or list — that names point to."
      },
      {
        "term": "Name Binding",
        "ar": "Name binding",
        "definition": "Attaching a name to an existing object; several names may bind to the same one."
      },
      {
        "term": "Identifier",
        "ar": "Identifier",
        "definition": "The naming rules: letters, digits and underscores — never starting with a digit."
      }
    ],
    "realWorld": [
      "Python's official style guide prescribes snake_case — lowercase words joined by underscores — the standard across major projects including Python itself.",
      "Typing import this reveals the Zen of Python, which recommends obvious names: \"explicit is better than implicit\" — and shuns vague ones like data2 and temp_x.",
      "Old values fading away isn't a flaw: Python's reference counting automatically frees objects with no names left on them — which is why you never free memory manually as in C."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "box",
        "title": "صندوق يحمل اسمًا",
        "narration": "الفكرة: المتغير مثل صندوق يحمل ملصقًا مكتوبًا عليه اسم؛ على المسرح تشاهدون الوسم ⁦x⁩ فوق الصندوق، والاسم ثابت لا يتحرك وإن تغيّرت القيمة بداخله. الاسم هو العنوان الذي تنادون به كلما أردتم الوصول إلى القيمة. مثال بالأرقام: الصندوق يعدّ أمامكم 2 ثم 3 ثم 4 ثم 5 ويستقر على 5، بينما يبقى الوسم ⁦x⁩ ثابتًا فوقه طوال الوقت — القيمة هي التي تغيّرت والعنوان لم يتبدّل. خطأ شائع: يظن مبتدئٌ أن الاسم يلتصق بالقيمة فينتقل معها عندما تتغير، والصحيح أن الوسم ⁦x⁩ ثابت على الصندوق والقيمة هي التي تتبدّل داخله من 2 إلى 5. في الواقع: مشاريع ⁦Python⁩ الحقيقية تتبع اصطلاح تسمية باسم ⁦snake_case⁩ في دليل ⁦PEP 8⁩: أسماء صغيرة صريحة مثل ⁦user_name⁩ بدل أسماء غامضة مثل ⁦data2⁩، لأن الاسم الواضح يجعل الكود مقروءًا لكل الفريق.",
        "duration": 10
      },
      {
        "id": "assign",
        "title": "الإسناد بعلامة =",
        "narration": "الفكرة: علامة ⁦=⁩ هنا ليست «يساوي» الرياضية بل أمرٌ تنفيذي: يأخذ ما على اليمين ويضعه تحت الاسم الذي على اليسار. على المسرح تطير كل قيمة رقاقةً متوهجة من سطر الكود إلى صندوقها. مثال بالأرقام: في السطر ⁦x = 5⁩ تنطلق رقاقةٌ تحمل القيمة 5 من موضعها في سطر الكود نحو صندوق ⁦x⁩ — نص السطر يبقى مكانه والرقاقة هي التي تسافر — فيستقر الرقم 5 داخل الصندوق ويومض إطاره بالأخضر ويُختم الصح فوقه، وبعد أربعة أعشار الثانية تسافر رقاقة ⁦\"DeepWire\"⁩ بالطريقة نفسها إلى صندوق ⁦name⁩ فيستقر النص داخله. خطأ شائع: من يقرأ ⁦=⁩ كـ«يساوي» يظن أن ⁦x = x + 1⁩ معادلةٌ متناقضة لا حلَّ لها، لكنها أمرٌ سليم تمامًا: احسبوا ⁦x + 1⁩ ثم خزّنوا الناتج في ⁦x⁩ من جديد. في الواقع: الإسناد أكثر جملةٍ تُنفَّذ في أي برنامج ⁦Python⁩، ولهذا يقرأ المحترفون السطر «⁦x⁩ يستلم 5» لا «⁦x⁩ يساوي 5».",
        "duration": 10
      },
      {
        "id": "reassign",
        "title": "إعادة الإسناد تستبدل",
        "narration": "الفكرة: إعادة الإسناد لا تُضيف ولا تُعدِّل، بل تستبدل: القيمة القديمة تُمحى تمامًا وتحلّ محلها الجديدة. على المسرح غرقى الرقم 5 القديم واختفى، وختم 7 مكانه، ووسم ⁦x⁩ لم يتحرك من موضعه. مثال بالأرقام: سطر الكود انتقل من ⁦x = 5⁩ إلى ⁦x = 7⁩؛ بعد السطر الجديد لم يبقَ للقيمة 5 أي وجود، والقيمة الفعّالة الوحيدة صارت 7. خطأ شائع: يتخيّل مبتدئٌ أن السطر الثاني يضيف على القديم فيظن ⁦x⁩ صارت 12 (5 مع 7)، والصحيح أن لا جمعَ يحدث هنا: الرقم 5 نُسي كليًا وحلّت محلها القيمة 7 وحدها. في الواقع: حالة البرنامج خطٌّ زمني يعيد كل سطر إسناد كتابته، ولهذا ينفّذ مُنقّح ⁦Python⁩ البرنامج سطرًا سطرًا لتشاهدوا القيم تتغير لحظةً بلحظة.",
        "duration": 11
      },
      {
        "id": "bind",
        "title": "الأسماء ملصقات لا صناديق",
        "narration": "الفكرة: على المسرح في المنتصف بطاقة كائنٍ واحدة تحمل 100 وتشير إليها سهمان، واحدٌ من الوسم ⁦a⁩ وواحدٌ من الوسم ⁦b⁩. الأسماء ملصقات تُعلَّق على الكائنات لا صناديق تحفظها. مثال بالأرقام: السطر ⁦a = 100⁩ صنع الكائن 100 وعلّق عليه ⁦a⁩، ثم انطلقت بطاقة السطر ⁦b = a⁩ فوق السهم الثاني لتعلّق وسمًا ثانيًا على الكائن نفسه — فيصير الكائن الواحد 100 يحمل الوسمين ⁦a⁩ و⁦b⁩ معًا: اسمان يشيران إلى كائنٍ واحد، لا كائنين. خطأ شائع: يظن مبتدئٌ أن ⁦b = a⁩ ينسخ القيمة إلى صندوق ثانٍ مستقل، والصحيح أنه لا يُنسخ شيء: كائن واحد 100 عليه ملصقان، وهذا مهم لاحقًا مع القوائم والقواميس حيث يشترك اسمان في كائن واحد قابل للتغيير. في الواقع: هذا التشارك سببٌ شهير للعلل في ⁦Python⁩ الحقيقية، ولهذا يحتاج نسخ القائمة إلى أمرٍ صريحٍ مثل ⁦list.copy()⁩ أو التقطيع.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "جرِّبوا بأنفسكم",
        "narration": "الفكرة: هنا تجرّبون بأيديكم: صندوقان على المسرح، ⁦x⁩ بداخله 3 و⁦y⁩ بداخله 100، وتحت كل صندوق زِرَّا زيادةٍ وطرحٍ — خطوة 1 لـ⁦x⁩ وخطوة 5 لـ⁦y⁩ — وتحت الجميع لوحة حيّة تحسب ⁦x + y⁩ وتعرض الناتج. مثال بالأرقام: في البداية 3 مع 100 تعطي 103 فترونها في اللوحة، وكل ضغطة زر تُعيد الحساب فورًا أمام عيونكم. خطأ شائع: يظن مبتدئٌ أن الزر يغيّر اللوحة مباشرة، والصحيح أنه يغيّر قيمة المتغير أولًا ثم تُعاد الحسبة — ضغطة واحدة على ⁦+5⁩ نقلت ⁦y⁩ من 100 إلى 105 فصار الناتج 108. في الواقع: القشرة التفاعلية للغة ⁦Python⁩ ودفاتر الملاحظات التي يعمل بها المحترفون تحسب هكذا بالضبط: اكتبوا السطر، نفّذوه، وشاهدوا الناتج في الحال. سؤال سريع: اضغطوا مرةً واحدة زر ⁦+5⁩ الخاص بـ⁦y⁩ — ماذا ستعرض اللوحة؟ أ) 105 ب) 108 ج) 103. الجواب: ب — ⁦y⁩ صارت 105 بعد أن كانت 100، و⁦x⁩ ما زال 3، فتعرض اللوحة المجموع الجديد: 108.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "box",
        "title": "A box with a name",
        "narration": "The idea: A variable is like a box carrying a name tag; on stage you see the tag x above the box, and the name stays put even when the value inside changes. The name is the address you call whenever you want to reach the value. Worked example: The box counts up 2, then 3, then 4, then 5 and settles at 5, while the tag x stays fixed above it the whole time — the value is what changed, the address did not. Common mistake: Beginners think the name sticks to the value and moves with it when the value changes — in truth the tag x stays fixed on the box, and the value is what changes inside it from 2 to 5. In real life: Real Python projects follow a naming convention called snake_case from PEP 8: small, explicit names like user_name instead of vague ones like data2, because a clear name keeps the code readable for the whole team.",
        "duration": 10
      },
      {
        "id": "assign",
        "title": "Assignment with =",
        "narration": "The idea: The = sign here is not math equality; it is an executable command: it takes what is on the right and puts it under the name on the left. On stage, every value flies as a glowing chip from the code line into its box. Worked example: In the line x = 5 a chip carrying the value 5 departs from its spot on the code line toward box x — the line keeps its text; the chip is what travels — so the 5 settles inside the box, the border flashes green and a check mark stamps above it; four tenths of a second later the \"DeepWire\" chip travels the same way into box name and the text settles inside. Common mistake: If you read = as \"equals\", then x = x + 1 looks like a contradictory equation with no solution — but it is a perfectly valid command: compute x + 1, then store the result back in x. In real life: Assignment is the most executed statement in any Python program, which is why professionals read the line as \"x gets 5\", not \"x equals 5\".",
        "duration": 10
      },
      {
        "id": "reassign",
        "title": "Reassignment replaces",
        "narration": "The idea: Reassignment does not add and does not modify — it replaces: the old value is wiped out completely and the new one takes its place. On stage the old 5 sinks away and disappears, the new 7 stamps in, and the tag x never moves from its spot. Worked example: The code line moves from x = 5 to x = 7; after the new line the value 5 has no existence left, and the only live value is now 7. Common mistake: Beginners imagine the second line adds onto the old value, so x becomes 12 (5 plus 7) — in truth no addition happens here: the 5 is wholly forgotten and is replaced by 7 alone. In real life: Program state is a timeline that every assignment line rewrites, which is why the Python debugger executes the program line by line so you can watch the values change moment by moment.",
        "duration": 11
      },
      {
        "id": "bind",
        "title": "Names are tags, not boxes",
        "narration": "The idea: On stage, in the middle: one object card holding 100 with two arrows pointing at it — one from tag a and one from tag b. Names are tags hung on objects, not boxes that store them. Worked example: The line a = 100 created the object 100 and hung a on it; then the chip of the line b = a travels along the second arrow to hang a second tag on that very object — so the one object 100 ends up carrying both tags a and b: two names pointing at one object, not two objects. Common mistake: Beginners think b = a copies the value into a second independent box — nothing is copied: one object 100 carries two tags, and this matters later with lists and dictionaries, where two names share one changeable object. In real life: This sharing is a famous source of real Python bugs, which is why copying a list for real needs an explicit command like list.copy() or slicing.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "Try it yourself",
        "narration": "The idea: Here you try with your own hands: two boxes on stage, x holding 3 and y holding 100, with an increase and a decrease button under each — step 1 for x, step 5 for y — and below them all a live panel that computes x + y and shows the result. Worked example: At the start 3 plus 100 gives 103, so that is what you see in the panel, and every button press recomputes it instantly before your eyes. Common mistake: Beginners think the button changes the panel directly — in truth it changes the variable's value first and the sum is recomputed: one press of +5 moved y from 100 to 105, so the panel shows 108. In real life: Python's interactive shell and the notebooks professionals work with compute exactly this way: write the line, run it, see the result at once. Quick check: Press the +5 button under y once — what will the panel show? a) 105 b) 108 c) 103. Answer: b — y becomes 105 (from 100), x stays 3, so the panel shows the new sum: 108.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قيمة تُسند إلى x ثم تُستبدل بـ 7، ثم يرتبط الاسم y بالكائن نفسه بسهم الربط",
    "en": "A value assigned to x, replaced by 7, then the name y bound to the same object"
  }
};
