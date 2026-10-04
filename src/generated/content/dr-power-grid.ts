/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-power-grid — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drPowerGrid: BilingualConcept = {
  "meta": {
    "id": "dr-power-grid",
    "module": "drones",
    "phase": 4,
    "order": 3,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "شبكة الطاقة والعناية",
    "tagline": "من البطارية إلى كل نظام، بأمان",
    "overview": [
      "داخل الطائرة المسيرة تعمل شبكة كهرباء مصغرة لا تقل انتظامًا عن شبكة البيت: بطارية واحدة، وحياة تسري إلى عشرات الأجزاء. في مركز الشبكة يقف PDB، لوح توزيع الطاقة، يستقبل خط البطارية الرئيس ثم يوزعه على وحدات ESC الأربع وعلى بقية الإلكترونيات. وبمحاذاته تعمل PM، وحدة الطاقة، وهي الجسر الذي يمرر خط البطارية نفسه إلى متحكم الطيران FC. هكذا يصل التيار إلى كل طرف في الطائرة من باب واحد منظم.",
      "الشبكة لا تنتهي عند الأسلاك، بل تبدأ عنايتها منذ أول شحن. الشاحن الأشهر iMax يجمع وظيفتين في جهاز واحد: يشحن البطارية، ويفرغها إلى مستوى التخزين الآمن حين نريد حفظها. والقاعدة أن تخزَّن البطارية بين عشرة وخمسين بالمئة تقريبًا، فلا تُترك ممتلئة أسابيع، ولا تفرَّغ إلى الصفر لأن كليهما يقصّر عمرها. بالعناية الصحيحة تخدمكم البطارية سنة إلى سنة ونصف من العمل المتواصل.",
      "قبل أول طيران يخضع كل عنصر في الشبكة لتحقق من التوافق على محورين. المحور الأول جهد S: يجب أن تتقاطع مدى البطارية مع مدى ESC ومع مدى المحرك في نقطة مشتركة، فبطارية 6S تستدعي ESC يدعم من 4S إلى 6S مثلًا. والمحور الثاني تيار C: نحول السعة إلى أمبير في الساعة ثم نضربها في معدل التفريغ، ويجب أن يبقى الناتج فوق التيار الذي تطلبه الطائرة. بهذين التحقيقين تكتمل شبكة آمنة من البطارية حتى المحرك."
    ],
    "analogy": {
      "title": "لوحة الكهرباء في البيت",
      "text": "في بيتكم يأتي التيار إلى العداد ثم إلى القاطع الرئيسي ثم إلى لوحة توزيع تغذي المكيف والثلاجة والإضاءة، ولكل فرع قاطعه الخاص. البطارية هي العداد، وPM هي القاطع الرئيسي الذي يحمي الأجهزة الحساسة، وPDB هو لوحة التوزيع التي تمد كل فرع بحصته من التيار. ومن يهمل فواتير الكهرباء وصيانة العداد يدفع الثمن غاليًا — تمامًا كمن يهمل عناية بطاريته وشحنها الصحيح."
    },
    "keyTerms": [
      {
        "term": "PDB",
        "ar": "لوح توزيع الطاقة",
        "definition": "كارت يستقبل خط البطارية الرئيس ويوزعه على وحدات ESC والإلكترونيات في الطائرة."
      },
      {
        "term": "PM",
        "ar": "وحدة الطاقة",
        "definition": "عنصر يمرر خط البطارية إلى متحكم الطيران FC ويغذيه بالتيار اللازم له."
      },
      {
        "term": "iMax",
        "ar": "شاحن البطاريات",
        "definition": "أشهر شاحن يجمع الشحن والتفريغ في جهاز واحد، ويستخدم لضبط شحنة التخزين."
      },
      {
        "term": "Storage Charge",
        "ar": "شحنة التخزين",
        "definition": "مستوى حفظ البطارية بين 10 و50 بالمئة تقريبًا، بعيدًا عن الامتلاء الكامل والتفريغ الكامل."
      },
      {
        "term": "C-Rating",
        "ar": "تصنيف التفريغ",
        "definition": "رقم البطارية الذي يضرب في السعة بالأمبير للتأكد من قدرتها على تغذية ESC والمحرك."
      },
      {
        "term": "Voltage Matching",
        "ar": "توافق الجهد",
        "definition": "اشتراط أن يدعم كل من البطارية وESC والمحرك قيمة S نفسها، مثل 6S مشتركة بين الثلاثة."
      }
    ],
    "realWorld": [
      "شاحن iMax يكفي وحده لدورة العناية كاملة: يشحن البطارية قبل الطيران ويفرغها إلى شحنة التخزين بعده من الجهاز نفسه.",
      "تحقق C كما ورد في الدورة: بطارية 10000mAh بتصنيف 25C تعطي 10×25 أي 250A، وهي أعلى بكثير من 40A المطلوبة — فالتوافق سليم.",
      "العناية الصحيحة بالبطارية — شحن صحيح وتخزين مناسب وتجنب التفريغ الكامل وفحص دوري — تمد عمرها سنة إلى سنة ونصف."
    ]
  },
  "en": {
    "title": "The Power Grid and Its Care",
    "tagline": "From battery to every system, safely",
    "overview": [
      "Inside a drone runs a miniature power grid no less orderly than a house's: one battery, and life flowing to dozens of parts. At the grid's center stands the PDB, the power distribution board, which receives the battery's main line then distributes it to the four ESC units and the remaining electronics. Alongside it works the PM, the power module, the bridge that routes the same battery line to the flight controller FC. This is how current reaches every corner of the aircraft through one organized door.",
      "The grid does not end at wires; its care begins with the very first charge. The most popular charger, the iMax, gathers two functions in one device: it charges the battery, and discharges it to a safe storage level when we want to shelve it. The rule is to store the battery between roughly ten and fifty percent — never left full for weeks, never drained to zero, because both shorten its life. With proper care a battery serves you a year to a year and a half of continuous work.",
      "Before the first flight every element faces a two-axis compatibility check. The first axis is S voltage: the battery's range must intersect the ESC's range and the motor's range at one common point, so a 6S battery calls for an ESC supporting 4S to 6S, for instance. The second axis is C current: we convert capacity to amp-hours, multiply by the discharge rating, and the product must stay above the current the aircraft demands. With these two verifications the grid is complete and safe from battery to motor."
    ],
    "analogy": {
      "title": "The house's breaker panel",
      "text": "In your home, current reaches the meter, then the main breaker, then a distribution panel feeding the air conditioner, the fridge and the lights — each branch with its own breaker. The battery is the meter, the PM is the main breaker protecting the sensitive electronics, and the PDB is the panel giving every branch its share. Whoever ignores the electric bills and the meter's upkeep pays dearly — exactly like whoever neglects battery care and proper charging."
    },
    "keyTerms": [
      {
        "term": "PDB",
        "ar": "Power distribution board",
        "definition": "The board that takes the battery's main line and distributes it to the ESC units and electronics."
      },
      {
        "term": "PM",
        "ar": "Power module",
        "definition": "The element that routes the battery line to the flight controller FC and feeds it the current it needs."
      },
      {
        "term": "iMax",
        "ar": "Battery charger",
        "definition": "The best-known charger combining charging and discharging in one device, used to set storage level."
      },
      {
        "term": "Storage Charge",
        "ar": "Storage charge",
        "definition": "The battery's storage level between roughly 10 and 50 percent, away from full and away from empty."
      },
      {
        "term": "C-Rating",
        "ar": "Discharge rating",
        "definition": "The battery's number multiplied by amp-hour capacity to confirm it can feed the ESC and motor."
      },
      {
        "term": "Voltage Matching",
        "ar": "Voltage matching",
        "definition": "The requirement that battery, ESC and motor all support the same S value, such as a shared 6S."
      }
    ],
    "realWorld": [
      "An iMax charger alone covers the whole care cycle: it charges the battery before flight and discharges it to storage level afterward on the same device.",
      "The course's C check: a 10000 mAh battery rated 25C yields 10×25, that is 250 A — far above the required 40 A, so compatibility holds.",
      "Proper battery care — correct charging, suitable storage, avoiding full discharge, periodic inspection — extends its life to a year or a year and a half."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "pdb",
        "title": "PDB لوح التوزيع",
        "narration": "خط البطارية الأحمر يدخل لوح PDB في وسط الطائرة، ثم نراقب انقسامه: فروع تتجه إلى وحدات ESC الأربع وفروع أخرى إلى الإلكترونيات. لوح واحد يجمع الجهد ثم يوزعه بلا فوضى.",
        "duration": 11
      },
      {
        "id": "pm",
        "title": "PM خط المتحكم",
        "narration": "نتبع الآن فرعًا مختلفًا: خط البطارية يمر عبر PM قبل أن يستقر في متحكم الطيران FC. لاحظوا أن PM يجلب الجهد الخام ويؤهله للعقل الذي يدير الطائرة كلها.",
        "duration": 10
      },
      {
        "id": "charger",
        "title": "الشاحن والتخزين",
        "narration": "على المنضدة يظهر شاحن iMax موصولًا بالبطارية: قنواته تعرض نسب الشحن، والمؤشر يتحرك نحو نطاق التخزين بين 10 و50 بالمئة. الشحن والتخزين يجريان من الجهاز نفسه.",
        "duration": 11
      },
      {
        "id": "care",
        "title": "قواعد العناية والعمر",
        "narration": "لوحة القواعد تتوهج بندًا بندًا: شحن صحيح، وتخزين مناسب، وتجنب التفريغ إلى الصفر، وفحص دوري. عدّاد العمر يتحرك إلى الأمام مع كل بند مستوفى ويقف عند سنة إلى سنة ونصف.",
        "duration": 12
      },
      {
        "id": "compat",
        "title": "تحقق التوافق C×Ah",
        "narration": "الميزان الأخير يوازن طرفين: على اليمين مدى S المشترك بين البطارية وESC والمحرك، وعلى اليسار حساب 10Ah×25C أي 250A فوق خط 40A المطلوب. الطرفان متوافقان، فالشبكة جاهزة للطيران.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "pdb",
        "title": "PDB, the distribution board",
        "narration": "The red battery line enters the PDB board at the aircraft's center, and we watch it split: branches heading to the four ESC units and further branches to the electronics. One board gathers the voltage then distributes it without chaos.",
        "duration": 11
      },
      {
        "id": "pm",
        "title": "PM, the controller's line",
        "narration": "We now follow a different branch: the battery line passes through the PM before settling into the flight controller FC. Notice how the PM brings raw voltage and qualifies it for the brain running the whole aircraft.",
        "duration": 10
      },
      {
        "id": "charger",
        "title": "The charger and storage",
        "narration": "On the bench an iMax charger appears connected to the battery: its channels show charge percentages, and the indicator moves toward the storage band between 10 and 50 percent. Charging and storage happen on the same device.",
        "duration": 11
      },
      {
        "id": "care",
        "title": "Care rules and lifespan",
        "narration": "The rules panel lights up item by item: correct charging, suitable storage, never draining to zero, periodic inspection. The lifespan counter advances with each satisfied item and stops at a year to a year and a half.",
        "duration": 12
      },
      {
        "id": "compat",
        "title": "The C×Ah compatibility check",
        "narration": "The final scale balances two sides: on the right, the shared S range across battery, ESC and motor; on the left, the math 10 Ah×25C, meaning 250 A, above the required 40 A line. Both sides match, so the grid is flight-ready.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "خط الطاقة الرئيس ينبض من البطارية عبر PDB وPM إلى فروع ESC مع قرص شحنة التخزين يدور بجانبه",
    "en": "The main power line pulses from the battery through PDB and PM to the ESC branches while a storage-charge dial turns beside it"
  }
};
