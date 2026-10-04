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
        "narration": "أمامكم قيمتان: الرقم 5 يحمل شارة int، والنص «مرحبا» يحمل شارة str. الشارة جزء من القيمة نفسها لا ملصق خارجي — وهذا ما تفحصونه الآن بدالة type().",
        "duration": 10
      },
      {
        "id": "int",
        "title": "عدد صحيح بلا سقف",
        "narration": "الآن نضاعف الرقم أمامكم: 2 ثم 4 ثم 8 ثم مئات الخانات تتصاعد — ولا يظهر أي تحذير فيض. هذا هو int في بايثون 3: عدد صحيح ينمو بلا سقف، لا يحتاج نوعًا خاصًا للأرقام الضخمة.",
        "duration": 11
      },
      {
        "id": "float",
        "title": "عشري بدقة 64 بت",
        "narration": "قرصان صغيران يحملان 0.1 و 0.2 يدخلان آلة الجمع، والناتج يظهر بذيل عشري غير متوقع. float يخزَّن في 64 بت وفق معيار IEEE 754 — دقة عالية لكنها تقريبية، فالكسور العشرية لا تُمثَّل تمثيلًا تامًّا.",
        "duration": 12
      },
      {
        "id": "str",
        "title": "نص يونيكود محكم",
        "narration": "النص العربي «مرحبا» يظهر محرفًا محرفًا، ومحاولة تبديل حرف فيه تُصدّ فورًا: str غير قابل للتعديل — الأصل يبقى سليمًا، وأي تغيير يعيد نصًّا جديدًا. لاحظوا الختم على الصندوق: مُغلَق بإحكام.",
        "duration": 12
      },
      {
        "id": "dynamic",
        "title": "الاسم يتحول والقيمة تصفّ",
        "narration": "الاسم x يتحول الآن من رقم إلى نص أمامكم: الكتابة ديناميكية، فالنوع صفة القيمة لا الاسم. وبينما تُجمع True مع 3 لتعطي 4، يُصدّ جمع 3 مع نص بخطأ TypeError — القواعد صريحة منذ اللحظة الأولى.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "badge",
        "title": "The type badge",
        "narration": "Two values stand before you: the number 5 wearing an int badge and the text \"hello\" wearing a str badge. The badge belongs to the value itself, not some external sticker — and this is exactly what you are inspecting now with type().",
        "duration": 10
      },
      {
        "id": "int",
        "title": "An integer with no ceiling",
        "narration": "Now the number doubles before your eyes: 2, then 4, then 8, then hundreds of digits climbing — and no overflow warning appears anywhere. This is int in Python 3: an integer that grows without a ceiling and needs no special type for huge numbers.",
        "duration": 11
      },
      {
        "id": "float",
        "title": "A 64-bit decimal",
        "narration": "Two small discs carrying 0.1 and 0.2 enter the adding machine, and the output shows an unexpected trailing tail. float lives in 64 bits under IEEE 754 — high precision yet approximate, for decimal fractions are never represented perfectly.",
        "duration": 12
      },
      {
        "id": "str",
        "title": "A sealed Unicode text",
        "narration": "The Arabic text \"مرحبا\" appears character by character, and an attempt to swap one letter is rejected on the spot: str is immutable — the original stays intact and any change returns a new string. Notice the seal on the box: locked tight.",
        "duration": 12
      },
      {
        "id": "dynamic",
        "title": "The name flips; the value declares",
        "narration": "The name x is flipping from number to text before your eyes: typing is dynamic — type belongs to the value, not the name. And while True joins 3 to give 4, adding 3 to text is rejected with a TypeError — the rules are explicit from the very first moment.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "شارة النوع تومض فوق القيمة، ثم يتحول الاسم x من int إلى str بينما تُصدّ آلة الجمع الرقم مع النص بخطأ",
    "en": "A type badge glows over a value, then the name x flips from int to str while the adder rejects number-plus-string with an error"
  }
};
