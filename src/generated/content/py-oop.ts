/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-oop — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyOop: BilingualConcept = {
  "meta": {
    "id": "py-oop",
    "module": "python",
    "phase": 4,
    "order": 1,
    "minutes": 10,
    "difficulty": 3
  },
  "ar": {
    "title": "الكائنات OOP",
    "tagline": "الأصناف والكائنات والوراثة",
    "overview": [
      "حين تتضخم البرامج تتوقف الصناديق المفردة عن الكفاية، ويبرز السؤال الأكبر: كيف نصوغ أشياء العالم الحقيقي — روبوتًا، طالبًا، حسابًا مصرفيًا — في شيفرة منظمة؟ الجواب هو الصنف (Class): قالب واحد يصف البيانات والسلوك معًا، ثم تُصبّ منه كائنات (Objects) كثيرة لكل منها حياته المستقلة. حين تكتبون class Robot: فأنتم تعلنون القالب، وحين تكتبون r1 = Robot() فأنتم تصبّون منه كائنًا حيًّا يمتلك بياناته الخاصة.",
      "داخل الصنف تتولى الدالة البادئة __init__ مهمة الميلاد: تُنفَّذ تلقائيًا عند كل إنشاء، وتستقبل self — الاسم الذي يرمز إلى الكائن الجديد نفسه — فتثبّت عليه خصائصه الأولى مثل الاسم والبطارية. والدوال المعرفة داخل الصنف تصير أساليب (Methods): سلوكًا يُستدعى بصيغة r1.move() ويقرأ بيانات كائنه عبر self. ويجري التغليف (Encapsulation) هنا بالعرف لا بالقانون: الخصيصة التي تبدأ بشرطة سفلية مثل _battery إشارة متفق عليها إلى «خاصة، لا تلمسوها من الخارج».",
      "أما الوراثة (Inheritance) فهي قوة النمذجة العظمى: صنف جديد يرث كل ما عند أبويه ثم يزيد عليه، فتكتبون class Drone(Robot) لتصلكم كل قدرات الروبوت وتضيفوا الطيران. وبالدالة المدمجة super() يستدعي الصنف الابن بادئة أبيه بدل إعادة كتابتها، فلا يتكرر سطر بلا حاجة. وبهذه الثلاثية — قالب وكائن ووراثة — بُنيت المكتبات الكبرى التي ستستخدمونها لاحقًا، لأن كل شيء في بايثون تقريبًا كائن."
    ],
    "analogy": {
      "title": "مخطط العمّار وبيوت الحي",
      "text": "العمّار لا يسكن مخططاته: يرسم مخططًا واحدًا لبيت من ثلاث غرف، ثم يبني به الحي كله — كل بيت كائن مستقل له ساكنه وأثاثه، والتصميم واحد لا يتغير. وإذا رغب أحد السكان في شرفة فلا يُمزق المخطط الأصلي، بل يُشتق منه مخطط وارث يحمل كل شيء ويزيد الشرفة. هكذا تمامًا: الصنف مخطط، والكائن بيت مسكون، والوراثة مخطط مشتق يضيف دون أن يهدم."
    },
    "keyTerms": [
      {
        "term": "Class",
        "ar": "الصنف",
        "definition": "قالب يصف البيانات والسلوك معًا وتُصبّ منه الكائنات."
      },
      {
        "term": "Object",
        "ar": "الكائن",
        "definition": "نسخة حية من الصنف لها بياناتها وسلوكها المستقل."
      },
      {
        "term": "__init__()",
        "ar": "الدالة البادئة",
        "definition": "الأسلوب الذي يُنفَّذ تلقائيًا عند إنشاء الكائن ويثبّت خصائصه الأولى."
      },
      {
        "term": "self",
        "ar": "الذات",
        "definition": "اسم يشير داخل الأساليب إلى الكائن الذي استُدعي الأسلوب عليه."
      },
      {
        "term": "Method",
        "ar": "الأسلوب",
        "definition": "دالة معرّفة داخل الصنف تُستدعى على كائن بصيغة obj.move()."
      },
      {
        "term": "Inheritance",
        "ar": "الوراثة",
        "definition": "اشتقاق صنف جديد يأخذ خصائص صنف قائم ويزيد عليها."
      }
    ],
    "realWorld": [
      "كل شيء في بايثون كائن حتى الأعداد: الصيغة (255).bit_length() ترجع 8 لأن int نفسه صنف كامل له أساليبه.",
      "منذ بايثون 3.7 يولّد المُزيّن @dataclass تلقائيًا الدالة البادئة __init__ وتمثيل النص، فيختصر صفوفًا من الأسطر المتكررة في مكتبات البيانات.",
      "في مكتبة requests الشهيرة يغلّف الصنف Session جلسة اتصال كاملة تحفظ الكوكيز وتعيد استخدامها بين الطلبات — نموذج OOP حي يستخدمه ملايين المطورين."
    ]
  },
  "en": {
    "title": "Objects & Classes",
    "tagline": "Classes, objects and inheritance",
    "overview": [
      "When programs swell, single boxes stop sufficing, and the big question surfaces: how do we shape real-world things — a robot, a student, a bank account — in organized code? The answer is the class: one template describing data and behavior together, from which many objects are cast, each with its independent life. Writing class Robot: declares the template; writing r1 = Robot() casts a living object that owns its own data.",
      "Inside the class, the initializer __init__ handles birth: it runs automatically at every creation and receives self — the name standing for the new object itself — on which it fastens its first attributes, like the robot's name and battery. Functions defined inside the class become methods: behavior invoked as r1.move() that reads its object's data through self. And encapsulation here governs by convention, not law: an attribute starting with an underscore like _battery is an agreed signal meaning \"private — don't touch from outside\".",
      "Inheritance is modeling's supreme power: a new class inherits everything its parent has and then adds more — you write class Drone(Robot) and every robot capability arrives, ready for you to add flight. With the built-in super(), the child class calls its parent's initializer instead of rewriting it, so not one line is duplicated needlessly. On this trinity — template, object, inheritance — the great libraries you will use later are built, because nearly everything in Python is an object."
    ],
    "analogy": {
      "title": "The architect's blueprint and the neighborhood",
      "text": "The architect doesn't live in blueprints: one blueprint for a three-room house is drawn, then the whole neighborhood is built from it — each house an independent object with its own residents and furniture, while the design stays one and unchanged. And when a resident wants a balcony, the original blueprint isn't torn up; a derived blueprint is made that carries everything and adds the balcony. Exactly so: the class is the blueprint, the object is a lived-in house, and inheritance is a derived blueprint that adds without demolishing."
    },
    "keyTerms": [
      {
        "term": "Class",
        "ar": "Class",
        "definition": "A template describing data and behavior together, from which objects are cast."
      },
      {
        "term": "Object",
        "ar": "Object",
        "definition": "A living instance of a class with its own independent data and behavior."
      },
      {
        "term": "__init__()",
        "ar": "Initializer",
        "definition": "The method that runs automatically when an object is created, fastening its first attributes."
      },
      {
        "term": "self",
        "ar": "self",
        "definition": "The name that, inside methods, refers to the object the method was called on."
      },
      {
        "term": "Method",
        "ar": "Method",
        "definition": "A function defined inside a class, invoked on an object as obj.move()."
      },
      {
        "term": "Inheritance",
        "ar": "Inheritance",
        "definition": "Deriving a new class that takes an existing class's attributes and adds more."
      }
    ],
    "realWorld": [
      "Everything in Python is an object, even numbers: the expression (255).bit_length() returns 8 because int itself is a full class with its own methods.",
      "Since Python 3.7, the @dataclass decorator auto-generates the __init__ initializer and the text representation, trimming rows of boilerplate in data libraries.",
      "In the famous requests library, the Session class wraps a whole connection that stores cookies and reuses them across requests — living OOP used by millions of developers."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "blueprint",
        "title": "الصنف مخطط",
        "narration": "الفكرة: الصنف ⁦class⁩ مخطط على الورق يصف الخصائص والأساليب، لكنه وحده لا ينفّذ شيئًا ولا يضم كائنات بعد. على المسرح إطار أزرق عنوانه ⁦class Robot:⁩ فيه خصائص ⁦name⁩ و⁦battery⁩ وأسلوبان ⁦move()⁩ و⁦charge()⁩ وخانة ⁦__init__(self)⁩ تنتظر، وتحته عبارة «لا كائنات بعد». مثال بالأرقام: في المخطط خاصيتان وأسلوبان، أي 4 عناصر مرسومة، وعدد الكائنات الحية 0. خطأ شائع: يظن مبتدئٌ أن كتابة ⁦class Robot:⁩ تصنع روبوتًا يعمل، والصحيح أنها تصف القالب فقط، ولا يولد الكائن إلا باستدعاء ⁦Robot(...)⁩. في الواقع: كل برنامج كبير يبدأ بتعريف أصنافه، تمامًا كما يرسم العمّار المخطط قبل أن يبني أي بيت.",
        "duration": 11
      },
      {
        "id": "birth",
        "title": "الميلاد عبر __init__",
        "narration": "الفكرة: الاستدعاء ⁦Robot(...)⁩ يصنع كائنًا جديدًا ويمرره إلى ⁦__init__⁩ باسم ⁦self⁩ فتثبَّت عليه خصائصه الأولى. على المسرح ينفّذ السطر ⁦r1 = Robot(\"رفيق\")⁩ فتطير شارة ⁦__init__⁩ إلى الخانة، ثم تُختم بطاقة ⁦r1⁩ من المخطط وتمتلئ بالحقلين. مثال بالأرقام: بعد الاستدعاء يحمل ⁦r1⁩ الحقل ⁦name = \"رفيق\"⁩ والحقل ⁦battery = 100⁩، أي حقلان في بطاقة واحدة. خطأ شائع: يظن مبتدئٌ أن ⁦self⁩ قيمة يمرّرها بنفسه بين القوسين، والصحيح أن ⁦Python⁩ تمرّرها تلقائيًا، فنكتب ⁦Robot(\"رفيق\")⁩ بوسيط واحد فقط. في الواقع: ⁦@dataclass⁩ منذ ⁦Python⁩ 3.7 يولّد ⁦__init__⁩ تلقائيًا ليختصر هذا التكرار.",
        "duration": 12
      },
      {
        "id": "members",
        "title": "خصائص وأساليب",
        "narration": "الفكرة: الخصائص بيانات محفوظة في الكائن، والأساليب أفعال تُستدعى عليه، والخصيصة التي تبدأ بشرطة سفلية علامة اتفاق على أنها خاصة. على المسرح تتوسط البطاقة ⁦r1⁩ جناحان: جناح الخصائص ⁦name = \"رفيق\"⁩ و⁦battery = 100⁩ و⁦_battery⁩ المقفلة، وجناح الأساليب ⁦charge()⁩ و⁦move()⁩. عند السطر ⁦r1.move()⁩ يتوهج الأسلوب ⁦move()⁩ ويرتجّ الروبوت وتظهر الشارة «تحرّك الروبوت». مثال بالأرقام: في البطاقة 3 خصائص وأسلوبان، وسطر استدعاء واحد حرّك الروبوت مرة واحدة. خطأ شائع: يظن مبتدئٌ أن الشرطة السفلية في ⁦_battery⁩ تمنع الوصول إليها بالقوة، والصحيح أنها اتفاق بين المبرمجين لا قفل حقيقي. في الواقع: حين تقرؤون كود غيركم فإن الشرطة السفلية تخبركم أي الأسماء للاستعمال الداخلي ولا يُنصح بلمسها من الخارج.",
        "duration": 12
      },
      {
        "id": "inherit",
        "title": "الوراثة تمدّ الجسور",
        "narration": "الفكرة: الوراثة تجعل الصنف الابن ⁦class Drone(Robot):⁩ يأخذ كل ما عند أبيه ثم يضيف إليه ما يخصه. على المسرح ثلاث شارات ⁦name⁩ و⁦battery⁩ و⁦move()⁩ تنتقل من إطار ⁦Robot⁩ إلى إطار ⁦Drone⁩ عبر سهم الوراثة، ثم تظهر شارة جديدة ⁦fly()⁩. مثال بالأرقام: ورث ⁦Drone⁩ 3 عناصر وأضاف عنصرًا واحدًا هو ⁦fly()⁩، فصار عنده 4 عناصر دون أن نعيد كتابة الثلاثة. خطأ شائع: يظن مبتدئٌ أن إضافة ⁦fly()⁩ إلى الابن تضيفها إلى الأب أيضًا، والصحيح أن الأب ⁦Robot⁩ يبقى بلا ⁦fly()⁩ والإضافة للابن وحده. في الواقع: كل شيء في ⁦Python⁩ تقريبًا كائن، حتى الأعداد: التعبير ⁦(255).bit_length()⁩ يعيد 8 لأن ⁦int⁩ صنف كامل له أساليبه.",
        "duration": 12
      },
      {
        "id": "super",
        "title": "super() ينادي الأب",
        "narration": "الفكرة: الدالة ⁦super()⁩ تنادي بادئة الأب من داخل بادئة الابن، فيؤسس الأب ثم يزيد الابن. على المسرح تنفَّذ ⁦def __init__(self, name):⁩ ثم السطر ⁦super().__init__(name)⁩ فتنزل نقطة إلى ⁦Robot.__init__⁩ التي تثبّت ⁦name⁩ و⁦battery = 100⁩، ثم تعود فيثبّت ⁦Drone.__init__⁩ الحقل ⁦altitude = 0⁩. مثال بالأرقام: النتيجة بعد إنشاء ⁦Drone(\"رفيق\")⁩ أن الاسم ⁦رفيق⁩ والبطارية 100 والارتفاع 0، أي 3 حقول، اثنان منها من الأب وواحد من الابن. خطأ شائع: يظن مبتدئٌ أن بادئة الابن تعمل وحدها فيُنسى استدعاء ⁦super().__init__(name)⁩، والصحيح أنه إن غاب لم تُثبَّت خصائص الأب ولا يوجد ⁦battery⁩ على الكائن. في الواقع: بهذا لا يتكرر سطر واحد من بادئة الأب في أي صنف يرثه. سؤال سريع: كم حقلًا يحمل ⁦Drone(\"رفيق\")⁩ بعد انتهاء بادئته؟ أ) 1 ب) 2 ج) 3. الجواب: ج — ⁦name⁩ و⁦battery⁩ من بادئة الأب و⁦altitude⁩ من بادئة الابن.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "blueprint",
        "title": "The class is a blueprint",
        "narration": "The idea: A class is a blueprint on paper describing attributes and methods, but by itself it runs nothing and holds no objects yet. On stage a blue frame titled class Robot: holds the attributes name and battery, the two methods move() and charge(), and a waiting __init__(self) slot, with the words \"no instances yet\" beneath. Worked example: the blueprint has two attributes and two methods, 4 items drawn, and the number of live objects is 0. Common mistake: Beginners think writing class Robot: builds a working robot — in truth it only describes the template, and an object is born only when Robot(...) is called. In real life: every large program starts by defining its classes, just as the architect draws the blueprint before building any house.",
        "duration": 11
      },
      {
        "id": "birth",
        "title": "Birth through __init__",
        "narration": "The idea: The call Robot(...) creates a new object and passes it to __init__ under the name self, which fastens its first attributes. On stage the line r1 = Robot(\"رفيق\") runs, the __init__ chip flies to the slot, then the card r1 is stamped out of the blueprint and fills with two fields. Worked example: after the call r1 holds the field name = \"رفيق\" and the field battery = 100, two fields in one card. Common mistake: Beginners think self is a value they pass between the brackets themselves — in truth Python passes it automatically, so we write Robot(\"رفيق\") with a single argument. In real life: @dataclass since Python 3.7 generates __init__ automatically to trim this repetition.",
        "duration": 12
      },
      {
        "id": "members",
        "title": "Attributes and methods",
        "narration": "The idea: Attributes are data kept in the object, methods are actions called on it, and an attribute that starts with an underscore is an agreed sign that it is private. On stage the card r1 sits between two wings: the attributes wing with name = \"رفيق\", battery = 100 and the locked _battery, and the methods wing with charge() and move(). At the line r1.move() the method move() glows, the robot shakes and the chip \"the robot moved\" appears. Worked example: the card has 3 attributes and 2 methods, and one call line moved the robot once. Common mistake: Beginners think the underscore in _battery forcibly blocks access — in truth it is an agreement between programmers, not a real lock. In real life: when you read someone else's code, the underscore tells you which names are for internal use and not advised to touch from outside.",
        "duration": 12
      },
      {
        "id": "inherit",
        "title": "Inheritance bridges across",
        "narration": "The idea: Inheritance lets the child class class Drone(Robot): take everything its parent has and then add what is its own. On stage three chips name, battery and move() travel from the Robot frame to the Drone frame along the inheritance arrow, then a new chip fly() appears. Worked example: Drone inherited 3 items and added one, fly(), so it has 4 items without rewriting the three. Common mistake: Beginners think adding fly() to the child adds it to the parent too — in truth the parent Robot stays without fly() and the addition belongs to the child alone. In real life: nearly everything in Python is an object, even numbers: the expression (255).bit_length() returns 8 because int is a full class with its own methods.",
        "duration": 12
      },
      {
        "id": "super",
        "title": "super() calls the parent",
        "narration": "The idea: The function super() calls the parent's initializer from inside the child's initializer, so the parent founds and the child extends. On stage def __init__(self, name): runs, then the line super().__init__(name) sends a dot down to Robot.__init__, which fastens name and battery = 100, then it returns and Drone.__init__ fastens the field altitude = 0. Worked example: after creating Drone(\"رفيق\") the name is رفيق, the battery is 100 and the altitude is 0, 3 fields, two from the parent and one from the child. Common mistake: Beginners think the child's initializer works alone and forget to call super().__init__(name) — in truth, if it is missing the parent's attributes are never set and the object has no battery. In real life: this way not a single line of the parent's initializer is repeated in any class that inherits it. Quick check: how many fields does Drone(\"رفيق\") hold once its initializer finishes? a) 1 b) 2 c) 3. Answer: c — name and battery from the parent's initializer and altitude from the child's.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قالب صنف ينبض، كائن يُصبّ منه بضوء، وسهم وراثة يمدّ من الأب إلى ابنٍ يضيف أسلوبًا جديدًا",
    "en": "A class template pulses, an object is cast from it in light, and an inheritance arrow reaches from parent to a child adding a new method"
  },
  "motionIdeas": [
    {
      "id": "class-stamp",
      "ar": "القالب يختم: إطار الصنف يهبط بالمكبس فيولد الكائن",
      "en": "the class frame dips and the press ram strikes — the template stamping an instance into being",
      "steps": [
        1,
        2
      ]
    },
    {
      "id": "card-birth",
      "ar": "بطاقة تولد: تقف تحت المكبس ثم تخرج كائنًا يحمل اسمه",
      "en": "a card stops under the press and rolls out as a labeled object — one instance born from one blueprint",
      "steps": [
        2
      ]
    },
    {
      "id": "attribute-stamp",
      "ar": "الخصائص تُختم بعد الارتطام: الاسم والبطارية يظهران على البطاقة",
      "en": "attributes stamp in after the impact — name and battery appear on the card (birth through __init__)",
      "steps": [
        3
      ]
    },
    {
      "id": "impact-flash",
      "ar": "وميض الولادة: شرارة كهرمانية عند لحظة الارتطام",
      "en": "the amber birth flash: a spark at the exact moment the press contacts the card",
      "steps": [
        2
      ]
    },
    {
      "id": "belt-flow",
      "ar": "السير يعمل بإيقاع واحد: بطاقات تمر واحدة بعد أخرى",
      "en": "the conveyor's steady rhythm — cards pass one after another on the same beat",
      "steps": []
    }
  ]
};
