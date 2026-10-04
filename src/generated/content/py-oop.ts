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
        "narration": "أمامكم إطار مخطط أزرق اسمه class Robot: — دوال وخصائص مرسومة على الورق، لا أحد يسكنها بعد. المخطط وحده لا يحرك شيئًا؛ إنه الوصف الذي ستُصبّ منه الكائنات بعد قليل.",
        "duration": 11
      },
      {
        "id": "birth",
        "title": "الميلاد عبر __init__",
        "narration": "السطر r1 = Robot(\"نور\") يُنفَّذ الآن: بايثون تصنع كائنًا فارغًا وتمرره إلى __init__ باسم self. داخل البادئة تُثبَّت الخصائص: self.name يصبح \"نور\" و self.battery يبدأ من 100 — الكائن يولد كامل الهوية.",
        "duration": 12
      },
      {
        "id": "members",
        "title": "خصائص وأساليب",
        "narration": "الكائن r1 ظاهر الآن ببطاقته: الخصائص name و battery بياناتٌ محفوظة فيه، والأسلوب move() سلوكٌ يُستدعى فيتحرك ضوؤه. لاحظوا الخصيصة _battery بشرطتها السفلية — علامة العرف التي تعني: خاصة، تعاملوا معها من داخل الصنف.",
        "duration": 12
      },
      {
        "id": "inherit",
        "title": "الوراثة تمدّ الجسور",
        "narration": "إطار جديد يظهر: class Drone(Robot) — سهم وراثة ينسج من الروبوت إلى الطائرة، فتنتقل كل خصائصه وأساليبه فورًا. ثم يضيف الصنف الابن أسلوبه الخاص fly() الذي لم يكن عند الأب — زيادةٌ دون هدم.",
        "duration": 12
      },
      {
        "id": "super",
        "title": "super() ينادي الأب",
        "narration": "بادئة الصنف Drone تعمل الآن: السطر super().__init__(name) ينفّذ بادئة الأب أولًا فتثبّت name و battery، ثم يضيف الابن خاصيته altitude بعدها. لا تكرار ولا نسخ — الأب يؤسس والابن يزيد.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "blueprint",
        "title": "The class is a blueprint",
        "narration": "Before you is a blue blueprint frame named class Robot: — functions and attributes drawn on paper, still uninhabited. The blueprint alone moves nothing; it is the description from which objects will shortly be cast.",
        "duration": 11
      },
      {
        "id": "birth",
        "title": "Birth through __init__",
        "narration": "The line r1 = Robot(\"Noor\") is executing now: Python creates an empty object and passes it to __init__ under the name self. Inside the initializer the attributes are fastened: self.name becomes \"Noor\" and self.battery starts at 100 — the object is born with a complete identity.",
        "duration": 12
      },
      {
        "id": "members",
        "title": "Attributes and methods",
        "narration": "The object r1 is showing its card: the attributes name and battery are data stored inside it, and the method move() is behavior that lights it up when invoked. Note the attribute _battery with its underscore — the conventional sign meaning: private, handle it from inside the class.",
        "duration": 12
      },
      {
        "id": "inherit",
        "title": "Inheritance bridges across",
        "narration": "A new frame appears: class Drone(Robot) — an inheritance arrow stretches from robot to drone, and every attribute and method transfers instantly. Then the child class adds its own method fly(), which the parent never had — addition without demolition.",
        "duration": 12
      },
      {
        "id": "super",
        "title": "super() calls the parent",
        "narration": "The Drone initializer is at work now: the line super().__init__(name) runs the parent's initializer first, fastening name and battery; then the child adds its own attribute altitude afterwards. No duplication, no copying — the parent founds, the child extends.",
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
