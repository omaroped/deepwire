/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-service — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbService: BilingualConcept = {
  "meta": {
    "id": "rb-service",
    "module": "robotics",
    "phase": 1,
    "order": 5,
    "minutes": 7,
    "difficulty": 1
  },
  "ar": {
    "title": "روبوتات الخدمة",
    "tagline": "روبوتات تعيش بيننا",
    "overview": [
      "الروبوت الصناعي يعمل خلف السياج في المصنع، أما روبوت الخدمة فيعيش بيننا: هذا هو التعريف الذي يعتمده الاتحاد الدولي للروبوتات (IFR) — آلة تعمل بشكل ذاتي أو شبه ذاتي لأداء خدمات نافعة للإنسان أو للأجهزة خارج نطاق التصنيع. ويصنّف العالم هذه الروبوتات في ثلاث عائلات كبرى: منزلية تخدم الفرد في بيته، ومهنية تعمل في النقل والفنادق والمزارع، وطبية تعاون الأطباء في العلاج والجراحة. لاحظوا القاسم المشترك بينها: كلها تعمل في محيط بشري مفتوح غير منضبط — وهذا تحدٍّ أعقد بكثير من خط الإنتاج المغلق.",
      "قصة العائلة المنزلية بدأت فعلًا عام 2002 مع مكنسة (Roomba)، وقد باعت شركة (iRobot) منذ ذلك الحين أكثر من أربعين مليون روبوت منزلي حول العالم. أما العائلة المهنية فأشهر نجومها روبوتات التوصيل: روبوتات (Starship) المتجوّلة على الأرصفة أنجزت ملايين عمليات التوصيل في مدن وجامعات أوروبا وأمريكا، وفي منطقتنا العربية خرجت روبوتات التوصيل إلى شوارع الدوحة عبر شركة (Snoonu) وجرّبتها منصات في دبي. وحين جاءت جائحة كورونا لمع جيل جديد: روبوتات تعقيم بالأشعة فوق البنفسجية طافت محطات مترو دبي عام 2020.",
      "العائلة الثالثة هي الأدق من جميعًا: الروبوتات الطبية، وعلى رأسها منظومة الجراحة (da Vinci) التي أقرّتها هيئة الغذاء والدواء الأمريكية عام 2000. الجرّاح لا يلمس المريض؛ بل يجلس على وحدة تحكم بعيدة ويحرّك مقابض تُقلّدها أذرع آلية داخل جسم المريض بحركة معصم تتجاوز اليد البشرية مدًى وثباتًا. تجاوزت هذه المنظومة عشرة ملايين عملية جراحية في مستشفيات العالم، من استئصال البروستاتا إلى جراحات القلب. النجاح هنا ليس في استبدال الطبيب، بل في منحه عينًا مكبّرة ويدًا لا ترتجف."
    ],
    "analogy": {
      "title": "طاقم خدمة الحي",
      "text": "تخيّلوا حيًّا عربيًّا قديمًا يخدمه طاقم متكامل: كنّاس يمسح أمام الدكاكين كل صباح (الروبوتات المنزلية)، وساعٍ يوصل الطلبات والأدوية بين البيوت على قدميه (روبوتات التوصيل المهنية)، وممرض بارع يمدّ الطبيب أدواته ويضيء له موضع الجرح (الروبوتات الطبية). الثلاثة لا يصنعون شيئًا في مصنع، لكن الحي يسير لأنهم هناك كل صباح. روبوتات الخدمة هي هذا الطاقم نفسه — عتاد وبرمجيات بدل البشر، وتحديات شوارعنا بدل قاعات المصانع."
    },
    "keyTerms": [
      {
        "term": "Service Robot",
        "ar": "روبوت الخدمة",
        "definition": "روبوت يؤدي خدمات نافعة للبشر أو الأجهزة خارج التصنيع الصناعي، بحسب تعريف الاتحاد الدولي للروبوتات."
      },
      {
        "term": "IFR",
        "ar": "الاتحاد الدولي للروبوتات",
        "definition": "الجهة العالمية التي تصدر سنويًا إحصاءات مبيعات روبوتات الخدمة والصناعة."
      },
      {
        "term": "Roomba",
        "ar": "رومبا",
        "definition": "مكنسة iRobot الروبوتية التي فتحت سوق الروبوتات المنزلية عام 2002 وباع عشرات الملايين."
      },
      {
        "term": "Starship",
        "ar": "ستارشيب",
        "definition": "شركة روبوتات توصيل على الأرصفة أسسها مخترعا سكاي عام 2014 وأنجزت ملايين التوصيلات."
      },
      {
        "term": "da Vinci",
        "ar": "دافنشي",
        "definition": "منظومة الجراحة الروبوتية من شركة Intuitive Surgical، أقرّتها هيئة الغذاء والدواء عام 2000."
      },
      {
        "term": "Teleoperation",
        "ar": "التشغيل عن بُعد",
        "definition": "قيادة الروبوت من مسافة عبر وحدة تحكم، كما يفعل الجرّاح على جهاز دافنشي."
      }
    ],
    "realWorld": [
      "منذ إطلاقها عام 2002 باعت (iRobot) أكثر من أربعين مليون روبوت منزلي حول العالم — نحو عشرة أضعاف كل الروبوتات الصناعية المثبتة على وجه الأرض مجتمعة.",
      "روبوتات التعقيم الدنماركية (UVD) طافت محطات مترو دبي عام 2020 لتعقيم القطارات والمقاعد بالأشعة فوق البنفسجية خلال جائحة كورونا.",
      "منظومة (da Vinci) تجاوزت عشرة ملايين عملية جراحية منذ اعتمادها عام 2000، وتعمل آلاف أنظمتها في مستشفيات أكثر من ستين دولة."
    ]
  },
  "en": {
    "title": "Service Robots",
    "tagline": "Robots that live among us",
    "overview": [
      "Industrial robots work behind the factory fence; service robots live among us: that is the working definition of the International Federation of Robotics (IFR) — a machine operating semi- or fully autonomously to perform useful tasks for humans or equipment, outside manufacturing. The world sorts these robots into three great families: domestic ones serving people at home, professional ones working in logistics, hotels and farms, and medical ones assisting physicians in therapy and surgery. Notice what they all share: every one operates in an open, unpredictable human environment — a challenge far harder than a closed production line.",
      "The domestic family truly began in 2002 with the Roomba vacuum, and iRobot has since sold more than forty million home robots worldwide. The professional family's brightest stars are delivery robots: Starship's sidewalk robots have completed millions of deliveries across European and American towns and campuses, and in our Arab region delivery robots took to the streets of Doha through Snoonu, with platforms piloting them in Dubai too. When the COVID-19 pandemic arrived, a new generation shone: ultraviolet disinfection robots toured the stations of the Dubai Metro in 2020.",
      "The third family is the most precise of all: medical robots, led by the da Vinci surgical system cleared by the US Food and Drug Administration in 2000. The surgeon never touches the patient; seated at a distant console, they move handles that robotic arms mimic inside the patient's body with a wrist range beyond the human hand in both reach and steadiness. The system has passed ten million surgical procedures in the world's hospitals, from prostatectomies to cardiac operations. The triumph here is not replacing the doctor but granting a magnified eye and a tremor-free hand."
    ],
    "analogy": {
      "title": "The neighborhood service crew",
      "text": "Imagine an old Arab neighborhood served by a complete crew: a sweeper who clears the ground before the shops each morning (domestic robots), a runner who carries orders and medicine between houses on his feet (professional delivery robots), and a skilled nurse who hands the doctor instruments and lights the wound for him (medical robots). The three make nothing in a factory, yet the neighborhood runs because they are there each morning. Service robots are exactly this crew — hardware and software instead of people, and our streets' challenges instead of factory halls."
    },
    "keyTerms": [
      {
        "term": "Service Robot",
        "ar": "Service robot",
        "definition": "A robot performing useful tasks for people or equipment outside industrial manufacturing, per the IFR definition."
      },
      {
        "term": "IFR",
        "ar": "IFR",
        "definition": "The global federation publishing yearly statistics on service and industrial robot sales."
      },
      {
        "term": "Roomba",
        "ar": "Roomba",
        "definition": "iRobot's robotic vacuum that opened the home-robot market in 2002 and sold tens of millions."
      },
      {
        "term": "Starship",
        "ar": "Starship",
        "definition": "The sidewalk delivery-robot company founded in 2014 by the creators of Skype, with millions of deliveries completed."
      },
      {
        "term": "da Vinci",
        "ar": "da Vinci",
        "definition": "The robotic surgery system from Intuitive Surgical, cleared by the FDA in 2000."
      },
      {
        "term": "Teleoperation",
        "ar": "Teleoperation",
        "definition": "Operating a robot from a distance through a console, as surgeons do on a da Vinci system."
      }
    ],
    "realWorld": [
      "Since its 2002 launch, iRobot has sold more than forty million home robots worldwide — roughly ten times the entire installed base of industrial robots on Earth.",
      "Danish UVD disinfection robots toured Dubai Metro stations in 2020, sterilizing trains and seats with ultraviolet light during the COVID-19 pandemic.",
      "The da Vinci system has passed ten million surgical procedures since its 2000 clearance, with thousands of units working in hospitals across more than sixty countries."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "split",
        "title": "من المصنع إلى الشارع",
        "narration": "أمامكم خريطة مدينة تنقسم إلى لافتتين: مصنع مغلق بأسواره خلفه ذراع صناعية، وشارع مفتوح تتحرك فيه عربة خدمة بين المارة. لاحظوا الفرق الجوهري: محيط المصنع منضبط ومقيد، أما الشارع فمفاجآته لا تنتهي — وهذا بيت القصيد في روبوتات الخدمة.",
        "duration": 11
      },
      {
        "id": "domestic",
        "title": "البيت: عائلة رومبا",
        "narration": "داخل صالة منزلية تدور مكنسة (Roomba): تلامس قاعدة الكنبة بعارضتها الأمامية، تنعطف، وترسم مسارًا متعرجًا يغطي الأرضية. الشاشة تعرض عدّادًا يتصاعد نحو أربعين مليون روبوت منزلي مباع — العائلة المنزلية صارت الأكبر عددًا في تاريخ الروبوتات.",
        "duration": 12
      },
      {
        "id": "delivery",
        "title": "الشارع: عربة التوصيل",
        "narration": "على رصيف حضري يتقدم روبوت توصيل (Starship): يتفادى مارًّا، يبطئ عند مفترق، ثم يسلّم طلبًا أمام باب منزل. وفي الجهة الأخرى من الشاشة تجوب روبوتات (Snoonu) أزقة الدوحة — التوصيل الآلي صار مشهدًا عربيًّا محليًّا لا خبرًا بعيدًا.",
        "duration": 12
      },
      {
        "id": "medical",
        "title": "غرفة العمليات: دافنشي",
        "narration": "في غرفة عمليات مضاءة يجلس جرّاح على وحدة تحكم بعيدة عن طاولة المريض: يحرّك المقابض فتُقلّد أذرع آلية حركات معصمه داخل الجسم عبر شقوق ملليمترية. لاحظوا الشاشة المجسّمة فوق رأسه — عين مكبّرة ويد لا ترتجف معًا.",
        "duration": 13
      },
      {
        "id": "growth",
        "title": "أينما كان الناس",
        "narration": "اللوحة الأخيرة تعرض منحنى مبيعات روبوتات الخدمة العالمية يرتفع عامًا بعد عام أسرع من الروبوتات الصناعية. لاحظوا الأيقونات تتكاثر على الخريطة: بيت، مستشفى، فندق، مزرعة، مطار — الخدمة أينما وُجد الناس، وهذا مدى السوق القادم.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "split",
        "title": "From factory to street",
        "narration": "Before you a city map splits into two signs: a closed factory with an industrial arm behind its walls, and an open street where a service cart moves among pedestrians. Notice the essential difference: the factory environment is controlled and fenced, while the street's surprises never end — and that is the heart of service robotics.",
        "duration": 11
      },
      {
        "id": "domestic",
        "title": "The home: the Roomba family",
        "narration": "Inside a living room a Roomba vacuum circles: it touches the sofa base with its front bumper, turns, and draws a zigzag path across the floor. The screen shows a counter climbing toward forty million home robots sold — the domestic family is now the largest by count in robot history.",
        "duration": 12
      },
      {
        "id": "delivery",
        "title": "The street: the delivery robot",
        "narration": "Along a city sidewalk a Starship delivery robot advances: it dodges a pedestrian, slows at a crossing, then hands an order at a doorstep. On the other side of the screen, Snoonu robots roam the alleys of Doha — autonomous delivery is now a local Arab scene, not distant news.",
        "duration": 12
      },
      {
        "id": "medical",
        "title": "The operating room: da Vinci",
        "narration": "In a lit operating room a surgeon sits at a console away from the patient's table: as they move the handles, robotic arms mimic their wrist motions inside the body through millimeter incisions. Notice the stereoscopic screen above — a magnified eye and a tremor-free hand together.",
        "duration": 13
      },
      {
        "id": "growth",
        "title": "Wherever people are",
        "narration": "The final panel shows the global service-robot sales curve rising year after year, faster than industrial robots. Watch icons multiply across the map: house, hospital, hotel, farm, airport — service goes wherever people are, and that is the scale of the coming market.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مدينة صغيرة تتنفس: مكنسة تدور في صالة، وروبوت توصيل يتقدم على رصيف، وأذرع جراحية تتحرك في غرفة مضاءة، وأيقونات خدمة تتوالد على الخريطة",
    "en": "A small city breathes: a vacuum circling a living room, a delivery robot advancing on a sidewalk, surgical arms moving in a lit operating room, and service icons multiplying across the map"
  }
};
