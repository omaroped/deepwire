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
        "narration": "هذا متغير بالمعنى البسيط: ملصق يحمل الاسم x فوق صندوق يحمل القيمة 5. الاسم هو العنوان الذي تخاطبون به القيمة في كل البرنامج — اختاروه واضحًا قصيرًا معبّرًا.",
        "duration": 10
      },
      {
        "id": "assign",
        "title": "الإسناد بعلامة =",
        "narration": "السطر x = 5 أمر تنفيذ: خذوا 5 وضعوها تحت الاسم x. والسطر name = \"DeepWire\" يفعل الشيء نفسه لنصٍّ لا رقم. لاحظوا أن الاسم على اليسار دائمًا، والقيمة على اليمين دائمًا.",
        "duration": 10
      },
      {
        "id": "reassign",
        "title": "إعادة الإسناد تستبدل",
        "narration": "الآن x = 7: القيمة الجديدة تحل محل القديمة، والقيمة 5 تتلاشى وتُنسى — الإسناد لا يجمع ولا يعدِّل بل يستبدل. هذا هو ترتيب الزمن في البرنامج: كل سطر يعيد رسم الحالة.",
        "duration": 11
      },
      {
        "id": "bind",
        "title": "الأسماء ملصقات لا صناديق",
        "narration": "في بايثون حين تكتبون b = a لا تُنسخ القيمة — يُلصق اسم ثانٍ على الكائن نفسه. الاسمان a و b يشيران الآن إلى كائن واحد، وأي تغيير عبر أحدهما يظهر عبر الآخر. هذا جوهر النموذج: الأسماء تُربط والكائنات تبقى.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "جرِّبوا بأنفسكم",
        "narration": "انقروا أزرار الزيادة والنقصان حول الصندوقين x و y وراقبوا وحدة المخرجات الحية: المجموع x + y يُحسب من الحالة الحالية فورًا مع كل نقرة. أنتم الآن تكتبون أول برنامج تفاعلي لكم.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "box",
        "title": "A box with a name",
        "narration": "Here is a variable in its simplest sense: a tag bearing the name x above a box holding the value 5. The name is the address you use to reach the value everywhere in the program — choose it clear, short and expressive.",
        "duration": 10
      },
      {
        "id": "assign",
        "title": "Assignment with =",
        "narration": "The line x = 5 is a command: take 5 and store it under the name x. The line name = \"DeepWire\" does the same for text instead of a number. Note: the name always sits on the left, the value always on the right.",
        "duration": 10
      },
      {
        "id": "reassign",
        "title": "Reassignment replaces",
        "narration": "Now x = 7: the new value takes the old one's place, and the 5 fades and is forgotten — assignment never adds or modifies, it replaces. This is the program's timeline: every line repaints the state.",
        "duration": 11
      },
      {
        "id": "bind",
        "title": "Names are tags, not boxes",
        "narration": "In Python, writing b = a copies nothing — a second tag is stuck on the same object. The names a and b now point at one object, and any change through either is visible through both. This is the model's essence: names bind; objects persist.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "Try it yourself",
        "narration": "Click the stepper buttons around the boxes x and y and watch the live output unit: the sum x + y is computed from the current state with every click. You are now writing your first interactive program.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قيمة تُسند إلى x ثم تُستبدل بـ 7، ثم يرتبط الاسم y بالكائن نفسه بسهم الربط",
    "en": "A value assigned to x, replaced by 7, then the name y bound to the same object"
  }
};
