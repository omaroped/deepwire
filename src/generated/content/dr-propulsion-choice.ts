/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-propulsion-choice — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drPropulsionChoice: BilingualConcept = {
  "meta": {
    "id": "dr-propulsion-choice",
    "module": "drones",
    "phase": 3,
    "order": 3,
    "minutes": 9,
    "difficulty": 3
  },
  "ar": {
    "title": "هندسة اختيار الدفع",
    "tagline": "من الوزن إلى الرفع: KV والمراوح والهامش",
    "overview": [
      "لا يبدأ اختيار منظومة الدفع من المحرك ولا من المروحة، بل من الميزان. تضعون أولًا وزن الهيكل — لنقل نحو 500 غرام — ثم تضيفون تقديرًا لوزن البطارية — لنقل نحو 1500 غرام — فتجتمع أمامكم ميزانية وزن تقارب الكيلوغرامين. والبطارية تُقدَّر ولا تُقاس، لأنها قرار لاحق متقلب: من اختار بطارية 5000 ملي أمبير ثم وجد طائرته تعيش دقائق قليلة سيبدّلها بأخرى 10000، فيزيد وزنها ويعود العدّ من جديد. لذلك يُبنى الاختيار كله على رقم مجموع مرن، لا على قطعة نهائية.",
      "على هذه الميزانية تقوم القاعدة الذهبية التي ينصح بها المدرّبون: اجعل قدرة الرفع ضعف الوزن الكلي. فطائرة بوزن كيلوغرامين تطلب محركات مجموع رفعها نحو أربعة كيلوغرامات، وهكذا تحلّق عند نحو نصف قدرتها القصوى لا عند حدها الأقصى. وسبب القاعدة عمريّ: المحرك الذي يعمل دومًا بكامل قوته يُستهلك بسرعة ويفقد من عمره، والذي يتحوّم على النصف يخدم طويلًا. وبالوزن نفسه تُوازنون معامل KV: طائرة وزنها نحو 3 كيلوغرامات تقبل بمحركات بمعامل 500KV تقريبًا لكل محرك، وقدرة المحرك الواحد تُضرب في أربعة للمجموع — ومع KV تبقى معادلة الحجم: المحرك الأكبر رفعٌ أعلى، والمحرك الأسرع KV سرعةٌ أكبر، فتختارون نقطة التوازن بين حمل الحمولة وسرعة المهمة.",
      "ثم يأتي دور المروحة ومتحكم السرعة، وكلاهما يُقرأ من الداتا-شيت. المراوح الأكبر تمنح رفعًا أعلى — يعرض الداتا-شيت مقارناتها بأحجام 14 و15 و16 بوصة — لكنها في المقابل تسحب أمبيرات أثقل وتطلب عزم دوران أعلى، فتدفعكم إلى مواصفات محرك أقوى. أما متحكم السرعة (ESC) فيُختار بعد المحرك وبقاعدة الهامش: محرك يسحب 70 أمبير مع مروحة 14 بوصة يستدعي متحكمًا بين 80 و100 أمبير، ويجب أن يدعم المحرك والمتحكم معًا عدد خلايا البطارية نفسه (S) وإلا فسد الاقتران. وفي طائرات الجناح الثابت تُضاف الحلقة الأخيرة: محركات سيرفو تحرّك الحراشف بعزم مناسب لطائرتها، تتحكم بإشارات PWM وتدور بين 90 و180 درجة. بهذه السلسلة المحسوبة يصبح الاختيار هندسةً لا مقامرة."
    ],
    "analogy": {
      "title": "بغل القرية وقاعدة الضعف",
      "text": "كان جدّكم قبل شراء بغلٍ للبيت يجمّع المتاع كله على الميزان: قمح البيت وقِرب الماء ومؤونة الطريق، ثم يطلب بغلًا يحمل ضعف ذلك الرقم تمامًا. يسأله الجيران عن السبب فيقول: البغل الذي يحمل حمله بالضبط يجلس في منتصف الطريق عند أول مطر، والذي يعمل دومًا على نصف قوته يخدم البيت عشرين سنة. حتى نعل البغل يُشترى أوسع من قدمه بقدرين — فالهامش عمرٌ لا ترف. ميزان الطائرة المسيرة هو ميزان الجدّ نفسه: وزن الهيكل مع تقدير البطارية، ورفعٌ ضعفه، ومتحكمُ سرعة أوسع من أمبير المحرك، وحتى سيرفو الحراشف بعزم أكبر من مقاومة الريح. نفس حساب الجدّ بعبارات اليوم."
    },
    "keyTerms": [
      {
        "term": "Thrust-to-Weight Ratio",
        "ar": "نسبة الرفع إلى الوزن",
        "definition": "قاعدة التصميم: اجعل قدرة الرفع ضعف الوزن الكلي فتتحوّم الطائرة عند نصف قدرتها."
      },
      {
        "term": "KV",
        "ar": "معامل الدورات",
        "definition": "دورات المحرك عن كل فولت؛ من الوزن يُقدَّر: نحو 500KV لكل محرك لطائرة وزنها 3 كيلوغرامات."
      },
      {
        "term": "Datasheet",
        "ar": "ورقة المواصفات",
        "definition": "جدول الشركة المصنّعة الذي يعرض الرفع وسحب الأمبير مع أحجام المراوح المختلفة."
      },
      {
        "term": "Current Draw",
        "ar": "سحب الأمبير",
        "definition": "التيار الذي يسحبه المحرك عند عمله؛ ومنه يُختار متحكم السرعة بهامش أعلى."
      },
      {
        "term": "Servo",
        "ar": "محرك السيرفو",
        "definition": "موتور الجناح الثابت يحرّك الحراشف بعزم مناسب وبإشارات PWM بزوايا بين 90 و180 درجة."
      },
      {
        "term": "Torque",
        "ar": "عزم الدوران",
        "definition": "قوة الالتواء التي يطلبها تحريك المراوح الكبيرة والحراشف في وجه الريح."
      }
    ],
    "realWorld": [
      "بطارية Tattu بسعة 22000mAh وست خلايا تزن وحدها نحو 3.6 كيلوغرام — أثقل من هياكل كاملة — وهذا ما يجعل تقدير وزن البطارية أول سطر في ميزانية الدفع.",
      "قاعدة الهامش من الداتا-شيت مباشرة: محرك يسحب 70 أمبير مع مراوح 14 بوصة يستدعي متحكم سرعة بين 80 و100 أمبير، ويجب أن يدعم الاثنان عدد خلايا البطارية نفسه.",
      "من خبرة المدرّب: طائرة وزنها نحو 3 كيلوغرامات تكتفي بمحركات بمعامل 500KV تقريبًا لكل محرك، وقدرة المحرك الواحد تُضرب في أربعة لمجموع الرفع."
    ]
  },
  "en": {
    "title": "Engineering the Propulsion Choice",
    "tagline": "From weight to thrust: KV, props and headroom",
    "overview": [
      "The propulsion choice begins neither at the motor nor at the propeller, but at the scale. You first set the frame's weight — say about 500 grams — then add an estimate for the battery — say about 1500 grams — and a weight budget approaching two kilograms gathers before you. The battery is estimated, not measured, because it is a later and shifting decision: whoever picks a 5000mAh battery and then watches the aircraft live only minutes swaps it for a 10000mAh one, adding weight and restarting the count. So the whole choice is built on a flexible total, never on a final part.",
      "On that budget stands the golden rule instructors recommend: make the lifting capacity twice the total weight. An aircraft weighing two kilograms asks motors whose combined thrust approaches four, and so it hovers at about half its maximum rather than at its edge. The rule's reason is lifespan: a motor always working at full power wears fast and loses its life, while one hovering at half serves long. With weight in hand you balance the KV constant too: an aircraft of about 3 kilograms accepts motors of roughly 500KV each, and the single motor's capability is multiplied by four for the total — and beside KV the size equation remains: a bigger motor means more thrust, a higher KV means more speed, so you pick the balance point between payload and mission speed.",
      "Then come the propeller and the speed controller, both read from the datasheet. Bigger props grant more thrust — the datasheet compares them at sizes of 14, 15 and 16 inches — but in exchange they draw heavier amps and demand higher torque, pushing you toward stronger motor specs. The ESC is chosen after the motor and by the margin rule: a motor drawing 70 amps on a 14-inch prop calls for a controller between 80 and 100 amps, and both the motor and the controller must support the same battery cell count (S) or the pairing fails. In fixed-wing aircraft one last ring is added: servos that move the flaps with torque suited to their aircraft, commanded by PWM signals and turning between 90 and 180 degrees. With this calculated chain the choice becomes engineering, not gambling."
    ],
    "analogy": {
      "title": "The village mule and the doubling rule",
      "text": "Before buying a mule for the household, your grandfather would pile everything on the scale: the family's wheat, the water skins, the road provisions — then ask for a mule carrying exactly double that number. Asked why, he would say: the mule that carries its exact load sits down mid-road at the first rain, while the one always working at half its strength serves the house for twenty years. Even the mule's shoes are bought two sizes wide — headroom is lifespan, not luxury. A drone's scale is the grandfather's scale: frame weight plus battery estimate, thrust at double, a speed controller wider than the motor's amps, and even flap servos with torque beyond the wind's resistance. The grandfather's math in today's words."
    },
    "keyTerms": [
      {
        "term": "Thrust-to-Weight Ratio",
        "ar": "Thrust-to-weight ratio",
        "definition": "The design rule: make lifting capacity twice the total weight so the aircraft hovers at half its power."
      },
      {
        "term": "KV",
        "ar": "KV",
        "definition": "The motor's revolutions per volt; estimated from weight: about 500KV per motor for a 3-kilogram aircraft."
      },
      {
        "term": "Datasheet",
        "ar": "Datasheet",
        "definition": "The manufacturer's table showing thrust and amp draw across different propeller sizes."
      },
      {
        "term": "Current Draw",
        "ar": "Current draw",
        "definition": "The current the motor pulls while working; from it the speed controller is chosen with headroom above."
      },
      {
        "term": "Servo",
        "ar": "Servo",
        "definition": "The fixed-wing motor moving flaps with suitable torque, PWM-commanded through 90 to 180 degree angles."
      },
      {
        "term": "Torque",
        "ar": "Torque",
        "definition": "The twisting force demanded by swinging big props and flaps against the wind."
      }
    ],
    "realWorld": [
      "A Tattu battery of 22000mAh across six cells alone weighs about 3.6 kilograms — heavier than many complete frames — which is why the battery weight estimate is the propulsion budget's first line.",
      "The margin rule comes straight from the datasheet: a motor drawing 70 amps on 14-inch props calls for a speed controller between 80 and 100 amps, and both must support the same battery cell count.",
      "From the instructor's experience: an aircraft of about 3 kilograms is satisfied with motors of roughly 500KV each, and the single motor's capability is multiplied by four for total thrust."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "budget",
        "title": "ميزانية الوزن",
        "narration": "أمامكم ميزان ضخم: على كفّته الأولى يوضع الهيكل فيقرأ المؤشر 500 غرام، ثم توضع البطارية المقدَّرة فتكتمل الكفة عند كيلوغرامين تقريبًا. لاحظوا بطاقة «تقدير» فوق البطارية — رقم مرن سيتبدل مع تبديل السعة.",
        "duration": 12
      },
      {
        "id": "rule",
        "title": "قاعدة الضعف",
        "narration": "بجانب الميزان يظهر الآن مقياس رفع أطول منه: السهم يقف عند الضعف — أربعة كيلوغرامات لطائرة الكيلوغرامين. فوق المقياس تتحوّم الطائرة ومحركاتها تعمل عند 50 في المئة فقط — النصف عمرٌ إضافي للمحرك كله.",
        "duration": 13
      },
      {
        "id": "kv",
        "title": "موازنة KV والحجم",
        "narration": "الشاشة تعرض الآن رفّين: محركات 500KV محاذية لوزن 3 كيلوغرامات، وقدرة المحرك الواحد تتضاعف أربع مرات لترسم مجموع الرفع. وبجانب الرف تتبادل عجلة الموازنة بين الحمل والسرعة — لاحظوا الكفة تميل مع كل اختيار.",
        "duration": 13
      },
      {
        "id": "props",
        "title": "المراوح",
        "narration": "ثلاث مراوح تفتح أمامكم بأحجام متزايدة 14 و15 و16 بوصة من الداتا-شيت: كلما كبرت المروحة طال سهم الرفع الأخضر، وثقل معه سهم الأمبير الأحمر وعزم المطالبة. لاحظوا القانون: كل مكسب في الرفع فاتورة في الأمبير والعزم.",
        "duration": 13
      },
      {
        "id": "esc-servo",
        "title": "اختيار ESC والسيرفو",
        "narration": "في الأسفل يفتح الداتا-شيت سطر المحرك: 70 أمبير مع مروحة 14 بوصة، فيتوهج اختيار متحكم السرعة بين 80 و100 أمبير — الهامش واضح. وتتحقق شارة S على المحرك والمتحكم والبطارية معًا، وبجانبهما سيرفو يميل ذراعه بين 90 و180 درجة بعزم مضبوط.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "budget",
        "title": "The weight budget",
        "narration": "Before you a great scale: the frame is placed on the first pan and the dial reads 500 grams, then the estimated battery lands and the pan completes at roughly two kilograms. Notice the word estimate above the battery — a flexible number that will shift as capacity changes.",
        "duration": 12
      },
      {
        "id": "rule",
        "title": "The doubling rule",
        "narration": "Beside the scale a taller thrust gauge now appears: the needle rests at double — four kilograms for the two-kilogram aircraft. Above the gauge the quad hovers with its motors running at only 50 percent — that half is extra life for the whole motor.",
        "duration": 13
      },
      {
        "id": "kv",
        "title": "Balancing KV and size",
        "narration": "The screen now shows two shelves: 500KV motors aligned to a 3-kilogram weight, and the single motor's capability multiplying four times over to draw the total thrust. Beside the shelf a balance wheel trades load against speed — watch the pan tip with every choice.",
        "duration": 13
      },
      {
        "id": "props",
        "title": "The propellers",
        "narration": "Three propellers open before you in growing sizes of 14, 15 and 16 inches from the datasheet: as each prop grows, the green thrust arrow lengthens — and the red amp arrow and the torque demand grow heavy with it. Notice the law: every gain in thrust is a bill in amps and torque.",
        "duration": 13
      },
      {
        "id": "esc-servo",
        "title": "Choosing ESC and servo",
        "narration": "Below, the datasheet opens the motor's line: 70 amps on a 14-inch prop, and the speed-controller choice glows between 80 and 100 amps — the margin is plain. The S badge checks out together on motor, controller and battery, and beside them a servo tilts its arm between 90 and 180 degrees on calibrated torque.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "ميزان وزن تميل كفّته مع مقياس رفع ضعفه بينما تتوالى مراوح 14 و15 و16 بوصة وسهم الأمبير يثقل",
    "en": "A weight scale tipping beside a thrust gauge at double while 14, 15 and 16 inch props pass by and the amp arrow grows heavy"
  }
};
