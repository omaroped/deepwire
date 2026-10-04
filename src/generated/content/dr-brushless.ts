/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-brushless — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drBrushless: BilingualConcept = {
  "meta": {
    "id": "dr-brushless",
    "module": "drones",
    "phase": 3,
    "order": 1,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "المحرك عديم الفرش",
    "tagline": "ثلاثة أطوار تدور بلا تلامس",
    "overview": [
      "المحرك الكلاسيكي الذي نعرفه من الأجهزة القديمة يخفي في داخله نقطة ضعف قاتلة: الفرش والفحمات، قطع تلامسية تنزلق على أسطوانة دوّارة لتنقل التيار إلى ملفات الجزء الدوار. هذا التلامس المباشر يولّد احتكاكًا وشرارات وتآكلًا لا يتحمل دورانًا سريعًا، والمحرك ينتهي إلى فقدان كفاءته ثم حياته. لكن الطائرات المسيرة تحتاج إلى عدد لفات في الثانية عالٍ جدًا — أعلى بكثير مما يتحمله أي تلامس ميكانيكي — وهنا يبدأ دور المحرك عديم الفرش (Brushless).",
      "داخل هذا المحرك ينقلب الترتيب المألوف رأسًا على عقب: الستاتور (Stator) هو الجزء الثابت، وفيه ملفات نحاس تتوهج بالطاقة، والروتور (Rotor) هو الجزء الدائر، وفيه مغناطيسات تدور حول الستاتور دون أن يلمسه أبدًا. لا فحمات ولا احتكاك ولا شرارات: المجال المغناطيسي للملفات يجذب مغناطيسات الروتور ويدفعها في دوران ناعم بلا أي تلامس. ومن المحرك تخرج ثلاثة أسلاك تعرف بالأطوار (Phases)، وهي البوابة الوحيدة التي يدخل منها التيار إلى هذا العالم اللاتماسي.",
      "يبقى سؤال الاختيار، وجوابه حرفان: KV. معامل KV يعني عدد الدورات التي يقدمها المحرك عن كل فولت واحد يصله. كلما قلّ KV زاد الرفع والعزم — طائرة تحمل كاميرا أو حمولة — وكلما زاد KV زادت السرعة الخام. وهناك البعد الثالث: الحجم؛ فالمحركان بالـ KV نفسه يختلفان إن اختلف حجمهما، والأكبر يمنح رفعًا أكثر. الداتا-شيت هو الحكم: أوراق مواصفات مثل محرك بمعامل 520KV تدرّج أمامكم الرفع وسحب الأمبير مع أحجام المراوح المختلفة، فتختاروا رقمكم قبل أن تشتروا."
    ],
    "analogy": {
      "title": "المغناطيس تحت المائدة",
      "text": "تذكّروا لعبة الجدّ السحرية مع الحفيد: مغناطيس في قبضته تحت سطح المائدة، ومسمار صغير فوق السطح يجري خلفه أينما دار الجدّ — دون أن يلمس أحدُهما الآخر أبدًا. ملفات النحاس الثابتة في المحرك هي مغناطيسكم تحت المائدة، ومغناطيسات الروتور هي المسمار فوقها: جذب ودفع بلا تلامس، فلا احتكاك يُتلف ولا شرارات تُلهب. أما محرك الفرش الكلاسيكي فهو كالرحى اليدوية القديمة التي تُدار بيدٍ لاصقة على الحجر: تُسلَخ اليد في كل دورة، والسرعة العالية مستحيلة عمرًا."
    },
    "keyTerms": [
      {
        "term": "Brushless Motor",
        "ar": "المحرك عديم الفرش",
        "definition": "محرك يدور روتوره بالمجال المغناطيسي وحده دون أي فرش أو فحمات تلامسية."
      },
      {
        "term": "Stator",
        "ar": "الستاتور",
        "definition": "الجزء الثابت من المحرك، يحمل ملفات النحاس التي تتولّد فيها المجالات."
      },
      {
        "term": "Rotor",
        "ar": "الروتور",
        "definition": "الجزء الدائر من المحرك، يحمل المغناطيسات ويدور حول الستاتور بلا تلامس."
      },
      {
        "term": "Phase",
        "ar": "الطور",
        "definition": "أحد الأسلاك الثلاثة الخارجة من المحرك، ومن خلالها يتناوب تغذية الملفات."
      },
      {
        "term": "KV",
        "ar": "معامل الدورات",
        "definition": "عدد دورات المحرك عن كل فولت واحد: القليل عزمٌ ورفع، والكثير سرعة."
      },
      {
        "term": "Thrust",
        "ar": "الرفع",
        "definition": "القوة التي يولّدها المحرك مع مروحته، وترتفع مع كبر حجم المحرك عند KV الواحد."
      }
    ],
    "realWorld": [
      "داتا-شيت محرك حقيقي بمعامل 520KV يعرض أمامكم جداول الرفع وسحب الأمبير مع مراوح مختلفة الأحجام — هذه الورقة هي مرجع الاختيار الأول.",
      "المحركان بمعامل KV نفسه لا يتساويان أبدًا إن اختلف حجمهما: الأكبر حجمًا يمنح رفعًا أعلى — قاعدة يثبتها الداتا-شيت قبل الشراء.",
      "كفاءة المحركات عديمة الفرش جزء من سرّ بقاء الطائرات الكهربائية ذات الجناح الثابت في الجو ساعات طويلة ببطاريات Tattu بسعة 22000mAh وست خلايا."
    ]
  },
  "en": {
    "title": "The Brushless Motor",
    "tagline": "Three phases spinning without contact",
    "overview": [
      "The classic motor we know from old devices hides a fatal weakness inside: the brushes and carbon pads, contact pieces sliding on a rotating cylinder to carry current into the spinning coils. That direct contact breeds friction, sparks and wear that no fast rotation tolerates, and the motor ends by losing its efficiency and then its life. But drones need a very high number of revolutions per second — far beyond anything mechanical contact can bear — and that is where the brushless motor takes the stage.",
      "Inside this motor the familiar order flips upside down: the stator is the stationary part, its copper coils energizing with current, while the rotor is the spinning part, its magnets orbiting the stator without ever touching it. No brushes, no friction, no sparks: the coils' magnetic field pulls the rotor's magnets and pushes them along in a smooth contactless spin. Out of the motor run three wires known as the phases — the only gateway through which current enters this untouched world.",
      "The choosing question remains, and its answer is two letters: KV. The KV constant counts the revolutions the motor delivers for every single volt it receives. The lower the KV, the greater the thrust and torque — an aircraft carrying a camera or a payload — and the higher the KV, the greater the raw speed. A third dimension remains: size; two motors with the same KV still differ when their sizes differ, and the bigger one gives more thrust. The datasheet is the judge: spec sheets like a 520KV motor tabulate thrust and current draw across prop sizes, so you pick your number before you buy."
    ],
    "analogy": {
      "title": "The magnet under the table",
      "text": "Remember grandfather's magic trick with the grandchild: a magnet in his fist beneath the tabletop, and a small nail on top chasing wherever he moved — neither ever touching the other. The stationary copper coils are your magnet under the table; the rotor's magnets are the nail on top: pull and push with no contact, no friction to wear, no sparks to ignite. The classic brushed motor, by contrast, is the old hand mill turned by a hand glued to the stone: the palm scrapes away with every turn, and high speed is impossible for life."
    },
    "keyTerms": [
      {
        "term": "Brushless Motor",
        "ar": "Brushless motor",
        "definition": "A motor whose rotor spins on magnetic fields alone, with no contacting brushes or carbon pads."
      },
      {
        "term": "Stator",
        "ar": "Stator",
        "definition": "The motor's stationary part, carrying the copper coils where the fields are generated."
      },
      {
        "term": "Rotor",
        "ar": "Rotor",
        "definition": "The motor's spinning part, carrying the magnets that orbit the stator without contact."
      },
      {
        "term": "Phase",
        "ar": "Phase",
        "definition": "One of the three wires leaving the motor, through which coil energizing alternates."
      },
      {
        "term": "KV",
        "ar": "KV",
        "definition": "The motor's revolutions per volt: low means torque and thrust, high means speed."
      },
      {
        "term": "Thrust",
        "ar": "Thrust",
        "definition": "The force a motor with its propeller generates, rising with motor size at a given KV."
      }
    ],
    "realWorld": [
      "A real 520KV motor's datasheet lays out thrust and amp-draw tables across different prop sizes — that sheet is the first reference of every choice.",
      "Two motors with the same KV are never equal when their sizes differ: the bigger one delivers more thrust — a rule the datasheet proves before you pay.",
      "The efficiency of brushless motors is part of why electric fixed-wing drones on Tattu 22000 mAh six-cell batteries stay aloft for many hours."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "brushes",
        "title": "مشكلة الفرش",
        "narration": "أمامكم محرك كلاسيكي مقطوع نصفين: فحمات صغيرة تنزلق على أسطوانة دوّارة، وشرارات تتطاير عند كل دوران. لاحظوا مؤشر السرعة: كلما ارتفع ازداد التآكل على الفحمات — هذا التلامس هو المشكلة لا الحل.",
        "duration": 12
      },
      {
        "id": "anatomy",
        "title": "تشريح البراشلس",
        "narration": "الآن ينفتح محرك عديم الفرش أمامكم: في المركز ستاتور ثابت بملفات نحاس تتوهج، وحوله روتور بمغناطيسات يدور دون أن يلمس الملفات أبدًا. لاحظوا الفراغ الصغير بينهما — هذا الفراغ هو سرّ العمر الطويل.",
        "duration": 12
      },
      {
        "id": "phases",
        "title": "الأطوار الثلاثة",
        "narration": "من جسم المحرك تخرج الآن ثلاثة أسلاك تتوهج بالتناوب: طور يشتعل ثم يهدأ ويتلو به الآخران. هذا التتابع الثلاثي هو الذي يقلب المجال المغناطيسي فيسحب مغناطيسات الروتور دورةً بعد دورة.",
        "duration": 12
      },
      {
        "id": "why",
        "title": "لماذا تحتاجه الطائرة",
        "narration": "على الشاشة الآن عدّاد لفات محرك الطائرة يصعد إلى أرقام عالية جدًا في الثانية، وبجانبه محرك الفرش ينهار عند أول ثلث من الطريق. الطائرات المسيرة لا تقبل إلا قمة هذا المدى — ولذلك لا تجدون فيها إلا البراشلس.",
        "duration": 12
      },
      {
        "id": "kv",
        "title": "KV والحجم",
        "narration": "أمامكم الآن صفّان من المحركات: KV صغير يرفع حمولة ثقيلة ببطء، وKV كبير يلهث خلف السرعة، ونفس KV بحجم أكبر يتفوّج رفعًا أعلى. وفي الأسفل يفتح داتا-شيت محرك 520KV جدوله — رقمكم في هذه الجداول.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "brushes",
        "title": "The brush problem",
        "narration": "Before you a classic motor sliced in half: small carbon pads sliding on a rotating cylinder, sparks scattering at every turn. Watch the speed dial: the higher it climbs, the faster the pads wear — this contact is the problem, not the answer.",
        "duration": 12
      },
      {
        "id": "anatomy",
        "title": "Brushless anatomy",
        "narration": "Now a brushless motor opens before you: at the center a stationary stator with copper coils glowing, and around it a rotor of magnets spinning without ever touching the coils. Notice the small gap between them — that gap is the secret of the long life.",
        "duration": 12
      },
      {
        "id": "phases",
        "title": "The three phases",
        "narration": "Three wires now leave the motor body, glowing in turn: one phase flares then fades, and the other two follow. This three-way sequence is what flips the magnetic field, pulling the rotor's magnets around turn after turn.",
        "duration": 12
      },
      {
        "id": "why",
        "title": "Why aircraft need it",
        "narration": "On screen now an RPM counter climbs to a very high revolutions-per-second figure, while beside it the brushed motor collapses at the first third of the way. Drones accept nothing below the top of this range — which is why you find only brushless motors inside them.",
        "duration": 12
      },
      {
        "id": "kv",
        "title": "KV and size",
        "narration": "Before you now two rows of motors: a low KV lifting a heavy payload slowly, a high KV racing after speed, and the same KV in a bigger body surging with more thrust. Below, a 520KV motor's datasheet opens its tables — your number lives in these tables.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "روتور بمغناطيسات يدور حول ستاتور متوهج الملفات بينما تتناوب أسلاك الأطوار الثلاثة بالاشتعال",
    "en": "A magnet rotor orbits a glowing-coil stator while the three phase wires alternate their flare"
  }
};
