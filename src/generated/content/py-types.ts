/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-types — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyTypes: BilingualConcept = {
  "meta": {
    "id": "py-types",
    "module": "python",
    "phase": 1,
    "order": 2,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "الأنواع",
    "tagline": "int و str و bool — لكل شيء نوع",
    "overview": [
      "في بايثون لا توجد قيمة بلا هوية: كل قيمة تحمل نوعًا (Type) يرافقها أينما ذهبت. الرقم 5 من نوع int، والنص «مرحبا» من نوع str، والقيمة True من نوع bool. النوع هو الذي يقرر ما يجوز فعله بالقيمة: الجمع منطقي على الأرقام، والوصل منطقي على النصوص، ولا يجوز خلطهما كيفما اتفق. والدالة type() هي عدستكم لقراءة هذه الهوية: مرروا إليها أي قيمة يعد إليكم اسم صنفها فورًا.",
      "لكل نوع شخصيته: العدد الصحيح (int) في بايثون 3 بلا سقف إطلاقًا — ضاعفوا رقمًا كبيرًا مرارًا فلن «يفيض» كما يحدث في لغات تحبسه في 64 بت. والعدد العشري (float) يخزَّن في 64 بت وفق معيار IEEE 754، دقيقًا جدًا لكنه تقريبي بطبيعته، ولذلك تحمل نتائج بعض جمع الكسور العشرية ذيولًا غير متوقعة. والنص (str) سلسلة محارف يونيكود غير قابلة للتعديل (Immutable): كل «تغيير» عليها يصنع نصًّا جديدًا ويترك الأصل كما هو. أما bool فصنف مستقل قيمتاه True و False فقط، وهو في الحساب يتقمص 1 و 0.",
      "وأدق ما في الأمر أن النوع صفة للقيمة لا للاسم: في بايثون الكتابة ديناميكية (Dynamic Typing)، فالاسم نفسه قد يشير الآن إلى رقم وبعد سطرين إلى نص، ولا يسأل أحد عن «نوع المتغير» بل عن نوع القيمة التي يحملها الآن. وعند خلط الأنواع تطبّق اللغة قواعد صارمة: بايثون يحوّل تلقائيًا ما كان آمنًا — مثل bool مع int في الجمع، أو int مع float فتصبح النتيجة float — لكنه يرفض الجمع بين رقم ونص ويرمي خطأ TypeError. هذه الصرامة نعمة لا عقاب: الخطأ يظهر مبكرًا في مكان واضح بدل أن يزحف بصمت إلى النتائج."
    ],
    "analogy": {
      "title": "ملصقات الأصناف في سوق العطار",
      "text": "تخيَّلوا دكان عطار قديمًا: أمامكم رفوف مُصنَّفة بدقة — «أوزان» تُباع بالكيلو، و«سوائل» تُقاس بالملِّيتر، و«عُلب مختومة» لا تُفتح إلا لتُستبدل بأخرى. لا يدرس العطار كل زبون من الصفر؛ يقرأ ملصق الصنف فيعرف فورًا كيف يتعامل مع البضاعة. كذلك بايثون: يقرأ نوع القيمة فيعرف أي العمليات تليق بها، والقيم «المختومة» مثل str لا تُفتح للتعديل بل تُستبدل بنسخة جديدة."
    },
    "keyTerms": [
      {
        "term": "int",
        "ar": "العدد الصحيح",
        "definition": "صنف الأعداد الصحيحة في بايثون 3، بلا حد أعلى لحجم الرقم إطلاقًا."
      },
      {
        "term": "float",
        "ar": "العدد العشري",
        "definition": "صنف الأعداد الحقيقية المخزونة في 64 بت وفق معيار IEEE 754."
      },
      {
        "term": "str",
        "ar": "النص",
        "definition": "سلسلة محارف يونيكود غير قابلة للتعديل؛ كل تغيير ينتج نصًّا جديدًا."
      },
      {
        "term": "bool",
        "ar": "القيمة المنطقية",
        "definition": "صنف له قيمتان فقط هما True و False، ويتصرف في الحساب كـ 1 و 0."
      },
      {
        "term": "type()",
        "ar": "دالة النوع",
        "definition": "دالة مدمجة تُمرَّر إليها قيمة فتعيد اسم صنفها."
      },
      {
        "term": "Dynamic Typing",
        "ar": "الكتابة الديناميكية",
        "definition": "النوع صفة القيمة لا الاسم؛ فيستطيع الاسم الواحد أن يشير لأنواع مختلفة تباعًا."
      }
    ],
    "realWorld": [
      "الأعداد الصحيحة في بايثون غير محدودة الحجم: يمكنكم حساب 2 ** 1000 مباشرة والحصول على نتيجة من 302 خانة رقمية دون أي مكتبة، بينما تفيض الأعداد في لغات مثل C و Java بعد حدّ يقارب 9.2 × 10^18.",
      "نصوص بايثون 3 يونيكود من الأساس، ولهذا يعمل «مرحبا» وسطر عربي كامل بلا أي إعداد — بينما كان بايثون 2 يميّز النص العادي من اليونيكودي بالبادئة u.",
      "الجمع 0.1 + 0.2 يعطي 0.30000000000000004 لا 0.3 — لهذا توجّه وثائق بايثون الحسابات المالية إلى وحدة decimal القياسية للدقة العشرية التامة."
    ]
  },
  "en": {
    "title": "Types",
    "tagline": "int, str, bool — everything has a type",
    "overview": [
      "In Python no value travels alone: every value carries a type with it wherever it goes. The number 5 is of type int, the text \"hello\" is a str, and the value True is a bool. The type decides what may lawfully be done to a value: addition makes sense on numbers, concatenation on text — and never mix them uninvited. The type() function is your lens for reading this identity: pass it any value and it hands back the class name instantly.",
      "Each type has a personality: the integer int in Python 3 has no ceiling at all — double a big number again and again and it never overflows the way size-limited languages do. The float lives in 64 bits under the IEEE 754 standard: extremely precise yet inherently approximate, which is why adding simple decimal fractions can sprout unexpected trailing digits. The str is an immutable Unicode character chain: every \"change\" builds a brand-new string and leaves the original untouched. And bool is its own class with exactly two citizens, True and False — which behave as 1 and 0 when arithmetic comes calling.",
      "The subtlest point is that type belongs to the value, not the name: Python is dynamically typed, so the very same name may point to a number now and to text two lines later — nobody asks about a variable's type, only about the type of the value it currently holds. When types mix, the language applies strict rules: it converts implicitly only what is safe — bool joining int in addition, or int meeting float to produce float — but flatly refuses number-plus-text and raises a TypeError. This strictness is a blessing, not a punishment: the error surfaces early, in an obvious place, instead of creeping silently into your results."
    ],
    "analogy": {
      "title": "The spice merchant's labeled shelves",
      "text": "Picture an old spice merchant's shop with meticulously sorted shelves: \"weights\" sold by the kilo, \"liquids\" measured by the milliliter, and \"sealed jars\" that are never opened, only swapped whole. The merchant doesn't re-learn every customer from scratch; he reads the shelf label and instantly knows how to handle the goods. Python does the same: it reads a value's type and knows which operations befit it — and \"sealed\" values like str are never pried open for modification, only replaced with a fresh copy."
    },
    "keyTerms": [
      {
        "term": "int",
        "ar": "Integer",
        "definition": "Python 3's integer class, with no upper limit on number size whatsoever."
      },
      {
        "term": "float",
        "ar": "Floating-point",
        "definition": "The real-number class stored in 64 bits under the IEEE 754 standard."
      },
      {
        "term": "str",
        "ar": "String",
        "definition": "An immutable Unicode character sequence; every change produces a new string."
      },
      {
        "term": "bool",
        "ar": "Boolean",
        "definition": "The class with exactly two values, True and False, behaving as 1 and 0 in arithmetic."
      },
      {
        "term": "type()",
        "ar": "Type function",
        "definition": "A built-in you pass a value to and get its class name back."
      },
      {
        "term": "Dynamic Typing",
        "ar": "Dynamic typing",
        "definition": "Type is a property of the value, not the name; one name may point to different types in turn."
      }
    ],
    "realWorld": [
      "Python's integers are unbounded: you can compute 2 ** 1000 directly and keep its 302-digit result without any library, while C and Java overflow past roughly 9.2 × 10^18.",
      "Python 3 strings are Unicode from the ground up — which is why Arabic text or a full Arabic sentence just works with zero setup, unlike Python 2's u-prefixed strings.",
      "Adding 0.1 + 0.2 yields 0.30000000000000004, not 0.3 — the reason Python's own documentation points financial code to the standard decimal module for exact decimal arithmetic."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "badge",
        "title": "بطاقة النوع",
        "narration": "الفكرة: كل قيمة في بايثون تحمل نوعها معها، والنوع يقرر ما يجوز فعله بها. على المسرح بطاقتا الاسمين ⁦n⁩ و⁦s⁩ تشيران إلى القيمتين ⁦5⁩ و⁦\"مرحبا\"⁩، فتُختم على الأولى شارة ⁦int⁩ وعلى الثانية شارة ⁦str⁩، وتحتهما عبارة «الشارة على القيمة». مثال بالأرقام: ⁦type(5)⁩ يعطي ⁦<class 'int'>⁩ و⁦type(\"مرحبا\")⁩ يعطي ⁦<class 'str'>⁩، أي قيمتان ونوعان مختلفان. خطأ شائع: يظن مبتدئٌ أن النوع مكتوب على الاسم ⁦n⁩ نفسه، والصحيح أن الشارة جزء من القيمة، والاسم مجرد بطاقة تشير إليها. في الواقع: الدالة ⁦type()⁩ هي أسرع طريقة لمعرفة نوع قيمة لا تعرف مصدرها أثناء تتبّع خطأ.",
        "duration": 10
      },
      {
        "id": "int",
        "title": "عدد صحيح بلا سقف",
        "narration": "الفكرة: العدد الصحيح ⁦int⁩ في بايثون 3 لا سقف له، فيكبر مهما ضاعفته دون فيض. على المسرح شريحة متوهجة تقفز بين الخانات فتصير قيمتها ⁦1⁩ ثم ⁦2⁩ ثم ⁦4⁩ ثم ⁦8⁩ ثم ⁦16⁩، وعدّاد «عدد الأرقام» تحتها يقرأ 1 ثم 1 ثم 1 ثم 1 ثم 2، وتظهر عبارتا «لا تحذير فيض» و«بلا سقف». مثال بالأرقام: أربع مضاعفات تحوّل ⁦1⁩ إلى ⁦16⁩، ومواصلة المضاعفة حتى ⁦2 ** 1000⁩ تعطي عددًا من 302 رقمًا. خطأ شائع: يظن مبتدئٌ أن العدد الكبير يحتاج نوعًا خاصًا أو يفيض كما في بعض اللغات، والصحيح أن ⁦int⁩ نفسه يتسع لأي حجم. في الواقع: حساب ⁦2 ** 1000⁩ يعمل مباشرة في سطر واحد بلا أي مكتبة.",
        "duration": 11
      },
      {
        "id": "float",
        "title": "عشري بدقة 64 بت",
        "narration": "الفكرة: العدد العشري ⁦float⁩ يُخزَّن في 64 بت وفق معيار ⁦IEEE 754⁩، فهو دقيق جدًا لكنه تقريبي. على المسرح القرصان ⁦0.1⁩ و⁦0.2⁩ يتدحرجان إلى «آلة الجمع العشرية» فتظهر النتيجة ⁦0.30000000000000004⁩ رقمًا رقمًا، ويُعلَّم ذيلها بعبارة «ذيل غير متوقع». مثال بالأرقام: ⁦0.1 + 0.2⁩ يعطي ⁦0.30000000000000004⁩، والمقارنة ⁦0.1 + 0.2 == 0.3⁩ تعطي ⁦False⁩. خطأ شائع: يظن مبتدئٌ أن ⁦0.1 + 0.2⁩ يساوي ⁦0.3⁩ تمامًا، والصحيح أن القيمة المخزنة تقريبية، فالمقارنة ⁦0.1 + 0.2 == 0.3⁩ تعطي ⁦False⁩. في الواقع: لهذا تنصح وثائق بايثون بوحدة ⁦decimal⁩ في الحسابات المالية التي تحتاج دقة عشرية تامة.",
        "duration": 12
      },
      {
        "id": "str",
        "title": "نص يونيكود محكم",
        "narration": "الفكرة: النص ⁦str⁩ سلسلة محارف يونيكود غير قابلة للتعديل، فكل «تغيير» يصنع نصًّا جديدًا. على المسرح الشريط المختوم ⁦\"مرحبا\"⁩ وتحته رموز محارفه من ⁦U+0645⁩ إلى ⁦U+0627⁩، ثم يطير الحرف ⁦z⁩ نحوه فيرتد، ويظهر السطر ⁦s[0] = \"z\"⁩ مع ⁦TypeError!⁩ وعبارة «غير قابل للتغيير». مثال بالأرقام: ⁦len(\"مرحبا\")⁩ يعطي 5 محارف، ومحاولة ⁦s[0] = \"z\"⁩ ترفع ⁦TypeError: 'str' object does not support item assignment⁩. خطأ شائع: يظن مبتدئٌ أنه يستطيع تبديل حرف داخل النص بالفهرس، والصحيح أن يبني نصًّا جديدًا ويعيد ربط الاسم به. في الواقع: بايثون 3 يعامل النص العربي يونيكود من الأساس، فيعمل ⁦\"مرحبا\"⁩ بلا أي إعداد.",
        "duration": 12
      },
      {
        "id": "dynamic",
        "title": "الاسم يتحول والقيمة تصفّ",
        "narration": "الفكرة: الكتابة في بايثون ديناميكية، فالنوع صفة القيمة لا الاسم، والاسم الواحد قد يشير إلى أنواع مختلفة تباعًا. على المسرح السطر ⁦x = 5 … x = \"خمسة\"⁩، وبطاقة الاسم ⁦x⁩ ثابتة لا تتحرك بينما تخرج القيمة ⁦5⁩ وتدخل ⁦\"خمسة\"⁩ وتُختم عليها شارة ⁦str⁩، مع عبارة «النوع يتبع القيمة». مثال بالأرقام: بعد ⁦x = 5⁩ يعطي ⁦type(x)⁩ النوع ⁦int⁩، وبعد ⁦x = \"خمسة\"⁩ يعطي ⁦str⁩؛ و⁦True + 3⁩ يعطي 4، أما ⁦3 + \"خمسة\"⁩ فيرفع ⁦TypeError⁩. خطأ شائع: يظن مبتدئٌ أن بايثون يحوّل الرقم إلى نص تلقائيًا عند الجمع، والصحيح أنه يرفض ذلك ويطلب تحويلًا صريحًا مثل ⁦str(3)⁩. في الواقع: القيمة المقروءة من ⁦input()⁩ نص دائمًا، فتحتاج ⁦int()⁩ قبل الحساب بها. سؤال سريع: ما ناتج ⁦type(x)⁩ بعد السطر الظاهر على المسرح؟ أ) ⁦int⁩ ب) ⁦str⁩ ج) ⁦TypeError⁩. الجواب: ب — آخر قيمة رُبط بها ⁦x⁩ هي النص ⁦\"خمسة\"⁩، والنوع يتبع القيمة.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "badge",
        "title": "The type badge",
        "narration": "The idea: Every value in Python carries its own type, and the type decides what may be done with it. On stage the name tags n and s point to the values 5 and \"مرحبا\"; an int badge stamps onto the first and a str badge onto the second, with the words \"the badge rides the value\" beneath. Worked example: type(5) gives <class 'int'> and type(\"مرحبا\") gives <class 'str'> — 2 values, 2 different types. Common mistake: Beginners think the type is written on the name n itself — in truth the badge is part of the value, and the name is only a tag pointing at it. In real life: type() is the quickest way to learn the type of a value of unknown origin while tracking down a bug.",
        "duration": 10
      },
      {
        "id": "int",
        "title": "An integer with no ceiling",
        "narration": "The idea: The int in Python 3 has no ceiling, so it grows however much you double it, with no overflow. On stage a glowing chip hops across the pads, its value becoming 1, then 2, 4, 8 and 16, while the \"digit count\" readout beneath reads 1, 1, 1, 1, then 2, and the notes \"no overflow warning\" and \"no ceiling\" appear. Worked example: 4 doublings turn 1 into 16, and doubling on up to 2 ** 1000 gives a number of 302 digits. Common mistake: Beginners think a big number needs a special type or overflows as in some languages — in truth int itself holds any size. In real life: computing 2 ** 1000 works directly in one line, without any library.",
        "duration": 11
      },
      {
        "id": "float",
        "title": "A 64-bit decimal",
        "narration": "The idea: The float is stored in 64 bits under the IEEE 754 standard, so it is very precise yet approximate. On stage the discs 0.1 and 0.2 roll into \"the decimal adding machine\" and the result 0.30000000000000004 types out digit by digit, its tail marked \"an unexpected tail\". Worked example: 0.1 + 0.2 gives 0.30000000000000004, and the comparison 0.1 + 0.2 == 0.3 gives False. Common mistake: Beginners assume 0.1 + 0.2 equals 0.3 exactly — in truth the stored value is approximate, so the comparison 0.1 + 0.2 == 0.3 gives False. In real life: this is why Python's documentation points financial code that needs exact decimal arithmetic to the decimal module.",
        "duration": 12
      },
      {
        "id": "str",
        "title": "A sealed Unicode text",
        "narration": "The idea: A str is an immutable sequence of Unicode characters, so every \"change\" builds a new string. On stage the sealed strip \"مرحبا\" shows its code points from U+0645 to U+0627 beneath it, then the letter z flies at it and bounces off, and the line s[0] = \"z\" appears with TypeError! and the word \"immutable\". Worked example: len(\"مرحبا\") gives 5 characters, and the attempt s[0] = \"z\" raises TypeError: 'str' object does not support item assignment. Common mistake: Beginners think they can swap a letter inside a string by index — in truth they build a new string and rebind the name to it. In real life: Python 3 treats Arabic text as Unicode from the ground up, so \"مرحبا\" works with no setup.",
        "duration": 12
      },
      {
        "id": "dynamic",
        "title": "The name flips; the value declares",
        "narration": "The idea: Typing in Python is dynamic — type belongs to the value, not the name, and one name may point to different types in turn. On stage the line x = 5 … x = \"خمسة\" runs; the name tag x stays fixed while the value 5 exits and \"خمسة\" enters and gets a str badge, with the words \"type follows the value\". Worked example: after x = 5, type(x) gives int, and after x = \"خمسة\" it gives str; True + 3 gives 4, while 3 + \"خمسة\" raises TypeError. Common mistake: Beginners think Python turns the number into text automatically when adding — in truth it refuses and asks for an explicit conversion such as str(3). In real life: the value read from input() is always text, so it needs int() before you calculate with it. Quick check: what is type(x) after the line shown on stage? a) int b) str c) TypeError. Answer: b — the last value bound to x is the text \"خمسة\", and the type follows the value.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "شارة النوع تومض فوق القيمة، ثم يتحول الاسم x من int إلى str بينما تُصدّ آلة الجمع الرقم مع النص بخطأ",
    "en": "A type badge glows over a value, then the name x flips from int to str while the adder rejects number-plus-string with an error"
  },
  "motionIdeas": [
    {
      "id": "type-follows-value",
      "ar": "شارة الخاتمة تصعد لتعلن القاعدة: النوع يتبع القيمة لا الاسم",
      "en": "the closing chip rises to state the rule: the type follows the value, not the name",
      "steps": []
    }
  ]
};
