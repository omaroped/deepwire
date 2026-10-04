/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-four-forces — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drFourForces: BilingualConcept = {
  "meta": {
    "id": "dr-four-forces",
    "module": "drones",
    "phase": 2,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "قوى الطيران الأربع",
    "tagline": "الرفع والسحب والدفع والوزن",
    "overview": [
      "تتحرك الطائرات ذات الجناح الثابت في عالمٍ تحكمه أربع قوى لا تفاوض فيها: الرفع يشدّ إلى الأعلى، والوزن يجرّ إلى الأسفل، والدفع يقدّم إلى الأمام، والسحب يعيق إلى الخلف. كل طيران مستقيم متزن هو معادلة دقيقة بين هذه الأربعة، وكل مناورة هي تعمّد مختار لكسر التوازن ثم إعادته. من يفهم هذه القوى الأربع يفهم لماذا تُصمَّم الطائرة كما تُصمَّم، من شكل جناحها إلى زاوية ذيلها.",
      "أول هذه القوى وأغربها هو الرفع: ينشأ من فرق الضغط بين وجهي الجناح، فالهواء يمرّ فوق السطح العلوي المنحني أسرع مما يمرّ تحت السطح السفلي، فيقلّ ضغطه العلوي ويرتفع ضغطه السفلي، ويدفع هذا الفرق الجناح إلى الأعلى. قوة لا علاقة لها بمحرك يرفع الطائرة مباشرة — بل بفيزياء الهواء وهو يجري على شكلٍ مدروس. أما السحب فيزداد كلما زادت سرعة الطائرة، ولذلك يحتاج الدفع أن يقوى ليعوّضه وإلا خسرت الطائرة سرعتها ثم رفعها.",
      "القوة الثالثة هي الوزن: جاذبية الأرض تجذب الطائرة بكل ما عليها، وكل حمولة إضافية تزيد هذا الجذب — فالطائرة التي تحمل 4 كيلوغرامات تُجذب أقل من شقيقتها التي تحمل 10. ويتولى الذيل حفظ الاتزان والتوجيه، ومن أشهر تصاميمه ذيل V مع حراشف تسمى Elevons: حين تنزل الحرشفة يضرب الهواء سطحها فيرتفع مقدَّم الطائرة، وحين ترتفع تنزل. والطائرة الأمريكية MQ-9 Reaper الشهيرة من نوع ذيل V شاهدٌ حقيقي على قوة هذا التصميم."
    ],
    "analogy": {
      "title": "كِلّة السطح يوم ريح",
      "text": "تذكّروا كِلّة الطفولة على سطح البيت يوم ريح: جريانكم بالخيط هو الدفع، والهواء الذي يمرّ على الوجه المائل فيشدّه إلى الأعلى هو الرفع، وشدّ الخيط لكم في اليد هو السحب، وثقل الورق والقصب يجرّ إلى الأسفل هو الوزن. وأما أشرطة القماش المعلّقة بمؤخرة الكِلّة فهي ذيلها الذي يحفظ اتزانها في المهب — تمامًا كما يحفظ ذيل V اتزان الطائرة. وإذا أدنتم الخيط تغيّرت زاوية الوجه فترتفع الكِلّة أو تهبط: هذه ببساطة هي الحراشف (Elevons) في عملها اليومي منذ مئات السنين."
    },
    "keyTerms": [
      {
        "term": "Lift",
        "ar": "الرفع",
        "definition": "قوة تنشأ من فرق الضغط بين وجهي الجناح فتدفع الطائرة إلى الأعلى."
      },
      {
        "term": "Drag",
        "ar": "السحب",
        "definition": "مقاومة الهواء للطائرة، تزداد مع ازدياد السرعة وتقاومها قوة الدفع."
      },
      {
        "term": "Thrust",
        "ar": "الدفع",
        "definition": "القوة التي تتقدم بها الطائرة إلى الأمام وتعوّض السحب لتحفظ سرعتها."
      },
      {
        "term": "Weight",
        "ar": "الوزن",
        "definition": "جاذبية الأرض على الطائرة وكل حمولتها، ويزيد كلما زادت الحمولة."
      },
      {
        "term": "V-Tail",
        "ar": "ذيل V",
        "definition": "تصميم ذيل على شكل حرف V يجمع وظائف الاتزان والتوجيه في سطحين اثنين."
      },
      {
        "term": "Elevon",
        "ar": "الحرشفة",
        "definition": "سطح متحرك على ذيل V: نزولها يرفع مقدَّم الطائرة وارتفاعها يخفضها."
      }
    ],
    "realWorld": [
      "الطائرة الأمريكية MQ-9 Reaper من نوع ذيل V، وهي بحسب المدرّب أفضل الطائرات المسيرة في العالم — شاهد حيّ على نجاح هذا التصميم.",
      "طائرات مسيرة بجناح ثابت ببطاريات Tattu بسعة 22000mAh وست خلايا تبقى في الجو ساعات طويلة: حين يولّد الجناح الرفع مجانًا يطول الزمن.",
      "مواد خفيفة مثل PLA وكربون فايبر تُستخدم في هياكل الطائرات المسيرة لأن كل غرام يوفَّر من الوزن هو رفعٌ أقل مطلوب من الجناح."
    ]
  },
  "en": {
    "title": "The Four Forces of Flight",
    "tagline": "Lift, drag, thrust and weight",
    "overview": [
      "Fixed-wing aircraft move through a world governed by four non-negotiable forces: lift pulls upward, weight drags downward, thrust presses forward, and drag holds back. Every steady level flight is a precise equation among these four, and every maneuver is a deliberate choice to break the balance and then restore it. Whoever understands these four forces understands why an aircraft is designed the way it is, from wing shape to tail angle.",
      "The first and strangest force is lift: it is born from the pressure difference between the wing's two faces, as air travels faster over the curved upper surface than beneath the lower one, so pressure above drops while pressure below rises, and that difference pushes the wing up. A force with nothing to do with an engine lifting the aircraft directly — everything lies in the physics of air flowing over a studied shape. Drag, meanwhile, grows with the aircraft's speed, so thrust must strengthen to compensate or the aircraft loses speed and then lift.",
      "The third force is weight: Earth's gravity pulls on the aircraft with everything aboard, and every extra payload deepens that pull — an aircraft carrying 4 kilograms is drawn down less than its sister carrying 10. The tail handles stability and steering, and one of its most famous designs is the V-tail with moving surfaces called elevons: when the elevon lowers, air strikes its face and the aircraft's nose rises; when it rises, the nose drops. The famous American MQ-9 Reaper is a real-world V-tail, witness to the strength of this design."
    ],
    "analogy": {
      "title": "The rooftop kite on a windy day",
      "text": "Remember your childhood kite on the rooftop in the wind: your running with the string was thrust; the air passing over the tilted face and pulling it upward was lift; the string tugging your hand was drag; and the paper and sticks pulling down was weight. As for the cloth ribbons tied to the kite's tail, they are what keep it steady in the gust — exactly as a V-tail keeps an aircraft trimmed. Pull the string lower and the face's angle changes so the kite climbs or sinks: that is simply an elevon doing its daily work for centuries."
    },
    "keyTerms": [
      {
        "term": "Lift",
        "ar": "Lift",
        "definition": "The force born from the pressure difference between the wing's two faces, pushing the aircraft up."
      },
      {
        "term": "Drag",
        "ar": "Drag",
        "definition": "The air's resistance to the aircraft, growing with speed and opposed by thrust."
      },
      {
        "term": "Thrust",
        "ar": "Thrust",
        "definition": "The force carrying the aircraft forward, compensating drag to preserve speed."
      },
      {
        "term": "Weight",
        "ar": "Weight",
        "definition": "Earth's gravity on the aircraft and its payload, increasing with every added load."
      },
      {
        "term": "V-Tail",
        "ar": "V-tail",
        "definition": "A tail shaped like the letter V, uniting stability and steering duties in two surfaces."
      },
      {
        "term": "Elevon",
        "ar": "Elevon",
        "definition": "A moving surface on a V-tail: lowering it raises the aircraft's nose, raising it lowers the nose."
      }
    ],
    "realWorld": [
      "The American MQ-9 Reaper is a V-tail aircraft and, in the instructor's judgment, the best drone in the world — a living witness to this design's success.",
      "Fixed-wing drones on Tattu batteries of 22000mAh across six cells stay airborne for many hours: when the wing generates lift for free, endurance stretches.",
      "Light materials such as PLA and carbon fiber are used in drone frames because every gram saved in weight is lift the wing no longer needs to produce."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "airflow",
        "title": "الجناح في مجرى الهواء",
        "narration": "أمامكم مقطع جناح داخل نفق هوائي، وخطوط الهواء تلتفّ حول سطحيه العلوي والسفلي. لاحظوا الشكل المنحني للأعلى — هذا الشكل نفسه هو بطل الحكاية التي ستكشفها اللحظة التالية.",
        "duration": 11
      },
      {
        "id": "pressure",
        "title": "ولادة الرفع",
        "narration": "الخطوط فوق السطح العلوي تتسارع الآن وتتلون بالأزرق (ضغط أقل)، وتحته تبطؤ وتتلون بالأحمر (ضغط أعلى). من الفرق بين اللونين يولد سهم أخضر يرتفع بالجناح — هذه هي قوة الرفع تولد أمام أعينكم.",
        "duration": 13
      },
      {
        "id": "drag-thrust",
        "title": "السحب والدفع",
        "narration": "الطائرة الآن تتقدم ويزداد سهم السحب الأحمر للخلف كلما تضخّم مؤشر السرعة. وفي المقابل يقوى سهم الدفع الأمامي ليعوّضه — لاحظوا سباق القوتين يتجدد مع كل زيادة في السرعة.",
        "duration": 12
      },
      {
        "id": "weight",
        "title": "الوزن وأثر الحمولة",
        "narration": "على متن الطائرة تُحمَّل الآن صناديق: 4 كيلوغرامات فيقصر سهم الوزن الأزرق، ثم 10 كيلوغرامات فيتطاول. لاحظوا كيف تضطر الطائرة لميلان أشد وسرعة أعلى كي يبقى الرفع مسيطرًا على الجذب.",
        "duration": 12
      },
      {
        "id": "vtail",
        "title": "ذيل V والحراشف",
        "narration": "في نهاية الشاشة يظهر الآن ذيل على شكل V بحرشفتين Elevon: الحرشفة تنزل فيضرب الهواء سطحها فيرتفع المقدَّم، ثم ترتفع فينخفض. وصورة MQ-9 Reaper الحقيقية تومض في الزاوية — الطائرة نفسها بهذا الذيل.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "airflow",
        "title": "The wing in the airstream",
        "narration": "Before you a wing cross-section inside a wind tunnel, air lines curling over its upper and lower faces. Notice the upward curve of the shape — that very shape is the hero of the story the next moment reveals.",
        "duration": 11
      },
      {
        "id": "pressure",
        "title": "The birth of lift",
        "narration": "The lines over the upper surface now accelerate and turn blue (lower pressure), while beneath they slow and turn red (higher pressure). From the gap between the two colors a green arrow rises under the wing — this is lift being born before your eyes.",
        "duration": 13
      },
      {
        "id": "drag-thrust",
        "title": "Drag and thrust",
        "narration": "The aircraft now advances and the red drag arrow behind grows as the speed dial swells. In answer the forward thrust arrow strengthens to compensate — watch the race of the two forces renew with every gain in speed.",
        "duration": 12
      },
      {
        "id": "weight",
        "title": "Weight and payload",
        "narration": "Boxes now load onto the aircraft: 4 kilograms and the blue weight arrow shortens, then 10 and it stretches. Notice how the aircraft must bank harder and fly faster to keep lift in command of the pull.",
        "duration": 12
      },
      {
        "id": "vtail",
        "title": "The V-tail and its elevons",
        "narration": "At the screen's edge a V-shaped tail now appears with two elevons: one lowers, air strikes its face, and the nose rises; then it lifts and the nose falls. A real MQ-9 Reaper photo flashes in the corner — the same tail on the same aircraft.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مقطع جناح في نفق هوائي تتسارع خطوطه العلوية وتتلون أزرق بينما يرتفع سهم الرفع الأخضر بجانب ذيل V",
    "en": "A wing section in a wind tunnel with upper streamlines accelerating blue while a green lift arrow rises beside a V-tail"
  }
};
