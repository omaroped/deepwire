/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-battery — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drBattery: BilingualConcept = {
  "meta": {
    "id": "dr-battery",
    "module": "drones",
    "phase": 4,
    "order": 1,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "اختيار البطارية",
    "tagline": "السعة ومعدل التفريغ وعدد الخلايا",
    "overview": [
      "البطارية هي القلب الذي ينبض بالطاقة في كل طائرة مسيرة كهربائية، واختيارها قرار هندسي يتوقف عليه زمن الطيران وسرعتها معًا. يقف أمامنا عند الشراء أربعة عوامل: السعة مقيسة بالمللي أمبير في الساعة (mAh)، ومعدل التفريغ المرموز له بالحرف C، وعدد الخلايا المرموز له بالحرف S، ثم الوزن الذي يلاحق كل زيادة في السعة. تتراوح السعات الشائعة بين 2500 و22000 مللي أمبير في الساعة، ويُختار الرقم على أساس زمن الطيران الذي نريده. أما معدل التفريغ فيمتد من 25 إلى 200 تقريبًا، وهنا تبدأ المفاضلة الحقيقية.",
      "لا يوجد رقم C «أفضل» بمعزل عن مهمتكم: كلما انخفض معدل التفريغ طال زمن الطيران، وكلما ارتفع زادت القدرة على الطيران السريع. الأمر نسبي بالكامل، فمن يريد المسافات الطويلة يختار قيمة منخفضة، ومن يريد السرعة يختار قيمة مرتفعة. عدد الخلايا S يحدد جهد البطارية لأن كل خلية تمنح الجهد نفسه الثابت، فبطارية 6S تكافئ ست خلايا على التوالي، و12S ليست سوى بطاريتي 6S مدمجتين في علبة واحدة. الكوادكوبتر يحتاج عادة بطارية 6S واحدة تغذي محركاته الأربعة، بينما الجناح الثابت أكثر مرونة ويقبل 4S فما فوق.",
      "ينافس في السوق نوعان رئيسان: LiPo وهو ليثيوم بوليمر، وLiIon وهو ليثيوم أيون. يبقى LiPo الخيار الأشيع لأنه يجمع كثافة طاقة عالية مع وزن خفيف، ولأن مصادر تعلم استخدامه وشرائه أكثر بكثير. أما LiIon فهو أأمن وعمره الافتراضي أطول ويتحمل الاستخدام الكثيف، ولذلك يفضله من يستهدف أزمنة طيران أعلى نسبيًا. وللعلامات التجارية وزنها: Tattu هي الأفضل للجناح الثابت بلا منازع، ثم تأتي CNHL وLeopard وTurnigy وPower Extra ضمن الخيارات الجيدة."
    ],
    "analogy": {
      "title": "خزان الماء على سطح البيت",
      "text": "تذكَّروا خزان الماء فوق سطح البيت: حجمه هو السعة التي تحدد كم يصبر أهل الدار قبل نفاده، وعرض الأنبوب النازل هو معدل التفريغ الذي يحدد شدة التدفق، وارتفاع العمود هو الجهد الذي يدفع الماء، وثقل الخزان الممتلئ هو الوزن الذي يتعب البناء. لا أحد يسأل: أي خزان «أفضل» من غيره؟ بل يسأل: كم أحتاج من الماء، وبأي شدة، وعلى أي ارتفاع — وهذا عين منطق اختيار البطارية."
    },
    "keyTerms": [
      {
        "term": "mAh",
        "ar": "السعة",
        "definition": "مللي أمبير في الساعة: كمية الشحن التي تخزنها البطارية، ومنها يُحسب زمن الطيران."
      },
      {
        "term": "C-Rate",
        "ar": "معدل التفريغ",
        "definition": "رقم يحدد سرعة تفريغ البطارية من 25 إلى 200 تقريبًا؛ قيمة أدنى تعني زمنًا أطول وأعلى تعني سرعة أكبر."
      },
      {
        "term": "S",
        "ar": "عدد الخلايا",
        "definition": "عدد خلايا الليثيوم الموصولة على التوالي، وكل خلية تمنح 3.7 فولت فتكون 6S بقيمة 22.2 فولت."
      },
      {
        "term": "LiPo",
        "ar": "ليثيوم بوليمر",
        "definition": "النوع الأشيع للطائرات المسيرة: كثافة طاقة عالية ووزن خفيف ومصادر تعلم وفيرة."
      },
      {
        "term": "LiIon",
        "ar": "ليثيوم أيون",
        "definition": "نوع أأمن وعمره الافتراضي أطول ويتحمل الاستخدام الكثيف، ويُفضل لزمن طيران أعلى نسبيًا."
      },
      {
        "term": "Tattu",
        "ar": "علامة بطاريات",
        "definition": "أفضل علامات LiPo للجناح الثابت، وأشهر بطارياتها 22000mAh بجهد 6S."
      }
    ],
    "realWorld": [
      "بطارية Tattu بسعة 22000mAh وجهد 6S تزن نحو 3.6 كغ، وتُستخدم في طائرات الجناح الثابت لما تمنحه من زمن طيران طويل.",
      "كل خلية S واحدة تمنح 3.7 فولت، لذلك تمنح بطارية 6S جهد 22.2 فولت، و12S ليست سوى بطاريتي 6S مدمجتين في علبة واحدة.",
      "بطاريات LiPo هي الخيار الأشيع للطائرات المسيرة عالميًا لأنها تجمع كثافة طاقة عالية مع وزن خفيف، بينما تتفوق LiIon في الأمان والعمر الافتراضي."
    ]
  },
  "en": {
    "title": "Choosing the Battery",
    "tagline": "Capacity, C-rate and cell count",
    "overview": [
      "The battery is the beating heart of every electric drone, and choosing it is an engineering decision on which flight time and speed both rest. Four factors stand before us at purchase: capacity measured in milliamp-hours (mAh), discharge rate marked with the letter C, cell count marked with the letter S, and finally the weight that chases every increase in capacity. Common capacities range from 2500 to 22000 mAh, and the number follows the flight time we want. Discharge rate runs from roughly 25 to 200, and there the real trade-off begins.",
      "No C value is «best» apart from your mission: the lower the discharge rate, the longer the flight time, and the higher it climbs, the more it feeds fast flying. The choice is entirely relative — distance seekers pick a low value, speed seekers pick a high one. Cell count S sets the battery's voltage because every cell delivers the same fixed voltage, so a 6S battery is six cells in series, and 12S is simply two 6S packs merged into one case. A quadcopter typically needs a single 6S battery to feed its four motors, while the fixed wing is more flexible and accepts 4S and up.",
      "Two main chemistries compete in the market: LiPo, lithium polymer, and LiIon, lithium ion. LiPo remains the most common choice because it combines high energy density with light weight, and both purchase options and learning resources are far more abundant. LiIon is safer, lasts longer and tolerates heavy use, which is why it slightly wins for those chasing longer flight times. Brands carry weight too: Tattu is the uncontested best for fixed-wing, followed by CNHL, Leopard, Turnigy and Power Extra among the solid options."
    ],
    "analogy": {
      "title": "The rooftop water tank",
      "text": "Picture the water tank on your building's roof: its volume is the capacity that decides how long the household holds out, the downpipe's width is the discharge rate that sets how hard the flow pours, the column's height is the voltage pushing the water, and the filled tank's heaviness is the weight that strains the structure. Nobody asks which tank is «best» — they ask how much water they need, at what flow, at what pressure. That is precisely the logic of choosing a battery."
    },
    "keyTerms": [
      {
        "term": "mAh",
        "ar": "Capacity",
        "definition": "Milliamp-hours: the charge a battery stores, and the number flight time is computed from."
      },
      {
        "term": "C-Rate",
        "ar": "Discharge rate",
        "definition": "The number, roughly 25 to 200, that sets how fast the battery empties; lower means longer flight, higher means more speed."
      },
      {
        "term": "S",
        "ar": "Cell count",
        "definition": "The number of lithium cells in series; each cell contributes 3.7 V, so 6S totals 22.2 V."
      },
      {
        "term": "LiPo",
        "ar": "Lithium polymer",
        "definition": "The most common drone chemistry: high energy density, light weight and abundant learning resources."
      },
      {
        "term": "LiIon",
        "ar": "Lithium ion",
        "definition": "A safer chemistry with a longer lifespan that tolerates heavy use, favored for longer relative flight times."
      },
      {
        "term": "Tattu",
        "ar": "Battery brand",
        "definition": "The best LiPo brand for fixed-wing, most famous for its 22000 mAh 6S pack."
      }
    ],
    "realWorld": [
      "A Tattu 22000 mAh 6S battery weighs about 3.6 kg and is used in fixed-wing aircraft for the long flight times it makes possible.",
      "Each single S cell provides 3.7 V, so a 6S battery delivers 22.2 V, and 12S is merely two 6S packs merged into one case.",
      "LiPo batteries are the most common choice for drones worldwide because they pair high energy density with light weight, while LiIon wins on safety and lifespan."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "factors",
        "title": "العوامل الأربعة",
        "narration": "أمامكم الآن لوحة البطارية تظهر العوامل الأربعة: السعة mAh ومعدل التفريغ C وعدد الخلايا S والوزن. لاحظوا كيف يضيء كل عامل حين يلمسه المؤشر — هذه هي قائمة القرار كاملة قبل الشراء.",
        "duration": 10
      },
      {
        "id": "capacity-weight",
        "title": "السعة والوزن",
        "narration": "نشاهد السعة تنمو من 2500 إلى 22000 على مقياس رأسي، فيرتفع معها العمود الأحمر للوزن. كل مللي أمبير إضافي يحمل كيلوغرامات إضافية، والوزن الزائد يأكل الرفع ويهدد الإقلاع نفسه.",
        "duration": 11
      },
      {
        "id": "c-rate",
        "title": "معدل التفريغ C",
        "narration": "المؤشر يتحرك على مدرج C من 25 إلى 200: عند القيم المنخفضة يتمدد شريط الزمن الأخضر، وعند القيم المرتفعة تتسارع عجلة السرعة. لا يوجد موقع «أفضل» على المدرج — الموقع يتبع مهمتكم.",
        "duration": 12
      },
      {
        "id": "voltage-s",
        "title": "الجهد وS",
        "narration": "نرى ست خلايا تصطف على التوالي، كل واحدة تمنح 3.7 فولت، فتجمع اللوحة 22.2 فولت لبطارية 6S. لاحظوا كيف تتوزع الحاجة: الكواد يريد 6S واحدة لأربعة محركات، والجناح الثابت يقبل 4S فأكثر.",
        "duration": 12
      },
      {
        "id": "types-brands",
        "title": "النوعان والعلامات",
        "narration": "على اليمين بطاقة LiPo بكثافة طاقة عالية ووزن خفيف، وعلى اليسار بطاقة LiIon بأمان أكبر وعمر أطول. في أسفل الشاشة تتداخل أسماء العلامات، وتتصدرها Tattu كأفضل خيار للجناح الثابت.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "factors",
        "title": "The four factors",
        "narration": "The battery panel now shows the four factors: capacity in mAh, discharge rate C, cell count S and weight. Watch each factor light up as the pointer touches it — this is the complete decision list before purchase.",
        "duration": 10
      },
      {
        "id": "capacity-weight",
        "title": "Capacity and weight",
        "narration": "We watch capacity grow from 2500 to 22000 on a vertical scale, and the red weight column rises with it. Every extra milliamp-hour carries extra kilograms, and extra weight eats lift and threatens takeoff itself.",
        "duration": 11
      },
      {
        "id": "c-rate",
        "title": "The C-rate",
        "narration": "The pointer travels the C scale from 25 to 200: at low values the green time bar lengthens, at high values the speed wheel accelerates. There is no «best» position on the scale — the position follows your mission.",
        "duration": 12
      },
      {
        "id": "voltage-s",
        "title": "Voltage and S",
        "narration": "Six cells line up in series, each contributing 3.7 V, and the panel totals 22.2 V for a 6S battery. Notice how the need splits: the quad wants one 6S for four motors, and the fixed wing accepts 4S and above.",
        "duration": 12
      },
      {
        "id": "types-brands",
        "title": "The two chemistries and the brands",
        "narration": "On the right a LiPo card glows with high energy density and light weight; on the left a LiIon card with more safety and longer life. Brand names interlock along the bottom, with Tattu on top as the fixed-wing champion.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "بطارية مركزية تنبض ثم تتفرع أربعة خطوط طاقة إلى المحركات مع قيمتي السعة والجهد تتحدثان فوقها",
    "en": "A central battery pulses as four power lines branch to the motors, with live capacity and voltage values updating overhead"
  },
  "motionIdeas": [
    {
      "id": "factors-overview",
      "ar": "عوامل الاختيار الأربعة: السعة وتصريف C وعدد الخلايا والوزن",
      "en": "the four decision factors enter together: mAh, C-rating, cell count S, and weight",
      "steps": [
        1
      ]
    },
    {
      "id": "capacity-weight-loop",
      "ar": "حلقة السعة والوزن: المؤشر يصعد والعمود يرتفع وسهم الرفع يطول",
      "en": "the capacity↔weight loop: the marker climbs, the weight column rises, the lift arrow grows with it",
      "steps": [
        2
      ]
    },
    {
      "id": "c-rate-tradeoff",
      "ar": "مقايضة تصريف C: عند 25C يكون شريط زمن الطيران طويلًا، وعند 200C تدور عجلة السرعة بسرعة — لا أفضل مطلق",
      "en": "the C-rate trade: at 25C the flight-time bar stands long, at 200C the speed wheel spins fast — no absolute best",
      "steps": [
        3
      ]
    },
    {
      "id": "voltage-selector",
      "ar": "سلم الجهد: خلايا على التسلسل وقراءة الجهد تتبع الاختيار",
      "en": "the voltage ladder: series cells and the voltage readout follow the interactive S-selector",
      "steps": [
        4
      ]
    },
    {
      "id": "chemistry-choice",
      "ar": "كيمياءان وبطاقة تدور: المهمة هي من يسحب الاختيار",
      "en": "two chemistries with their brands while a rotor spins — the mission pulls the choice",
      "steps": [
        5
      ]
    }
  ]
};
