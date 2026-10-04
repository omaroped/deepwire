/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-see-think-act — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbSeeThinkAct: BilingualConcept = {
  "meta": {
    "id": "rb-see-think-act",
    "module": "robotics",
    "phase": 2,
    "order": 2,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "ارَ–فكّر–تحرَّك",
    "tagline": "الحلقة الأساسية لكل روبوت",
    "overview": [
      "كل روبوت في العالم — من مكنسة صغيرة إلى إنسان آلي يرقص — يعمل بدورة واحدة لا تتغير: يرى بعينٍ مستشعرة، ويفكّر بحاسوب، ويتحرّك بمشغّلات، ثم يرى ما فعلته حركته فيبدأ من جديد. المستشعرات (Sensors) تلتقط العالم الخام: صورًا ونبضات ليدار ودورات عجلات. ثم يفسّرها الحساب ويُصدر قرار الحركة، فتنفّذه المشغّلات (Actuators) — المحركات والمحرّكات والذراع. دورة «ارَ ← فكّر ← تحرّك» هي خلية الاستقلالية الأساسية: ملايين التكرارات الصغيرة تصنع ما نراه سلوكًا ذكيًا.",
      "الفرق المصيري داخل هذه الدورة هو التغذية الراجعة (Feedback): هل تراقب عينا الروبوت نتيجة حركته فتصحّحها، أم ينفّذ أعمى ما بُرمج عليه؟ الحلقة المفتوحة (Open-Loop) تنفّذ بلا عودة: المؤقّت يدور والذراع تضغط — أي خطأ يتضخم ولا أحد يصحّحه. أما الحلقة المغلقة (Closed-Loop) فتغلق الدائرة: المستشعر يقيس النتيجة، والحاسوب يقارنها بالمطلوب، والفرق يحرّك المشغّل من جديد. ميزان أي روبوت الحقيقي ليس ذكاءه المجرد بل سرعة إغلاق حلقته ودقة قياسها.",
      "وللدورة إيقاع اسمه تردد التحكم (Control Frequency): كم مرة في الثانية تكتمل دورة الرؤية والتفكير والحركة؟ مكنسة منزلية تكفيها دورات قليلة في الثانية، وسيارة ذاتية القيادة تعمل بعشرات الدورات، ومسيّرة سباق تحفظ توازنها بآلاف الدورات في الثانية. كل تأخير — تأخير المستشعر أو الحساب أو المشغّل — يعني أن الروبوت يقرر عن عالم قديم تغيّر منذ لحظة. لهذا كان جهاز (Segway) عام 2001 يفحص جيروسكوباته نحو مئة مرة في الثانية ليبقى واقفًا، ولهذا تحرص كل منظومة على تقصير زمن الحلقة قدر المستطاع."
    ],
    "analogy": {
      "title": "قائد السيارة في زحام المدينة",
      "text": "تخيّلوا أنفسكم تقودون السيارة في زحام مسائي: عينٌ تلامس المرآة ثم الإشارة ثم المارّ الذي بدأ يعبر (المستشعرات)، ودماغٌ يقرر أي فجوة تعبرونها قبل الثانية القادمة (الحساب)، ثم يدٌ على المقود وقدمان على الفرامل والمحرك (المشغّلات) — وتبدأ الدورة من جديد عشرات المرات في الدقيقة. أما القيادة على طريق سريع فارغ وأنت تغمض عينيك واثقًا من حفظ الطريق، فتلك حلقة مفتوحة تنتظر أول حفر لتكشف حقيقتها. الروبوت الذي يعمل بالحلقة المفتوحة كذلك بالضبط: واثق أعمى حتى أول مفاجأة."
    },
    "keyTerms": [
      {
        "term": "Sense–Think–Act",
        "ar": "ارَ فكّر تحرّك",
        "definition": "الدورة الجوهرية لكل روبوت: مستشعرات تقرأ، وحاسوب يقرر، ومشغّلات تنفّذ، ثم تعود الدورة."
      },
      {
        "term": "Sensor",
        "ar": "المستشعر",
        "definition": "عضو الإحساس: كاميرا أو ليدار أو مقاييس دوران تحوّل العالم إلى أرقام."
      },
      {
        "term": "Actuator",
        "ar": "المشغِّل",
        "definition": "عضو الحركة: محرك كهربائي أو هيدروليكي ينفّذ قرار الحاسوب في العالم الفيزيائي."
      },
      {
        "term": "Feedback",
        "ar": "التغذية الراجعة",
        "definition": "إعادة قياس نتيجة الفعل وتغذية الحاسوب بها لتصحيح الخطوة التالية."
      },
      {
        "term": "Closed-Loop",
        "ar": "الحلقة المغلقة",
        "definition": "منظومة تعتمد التغذية الراجعة فتصحّح نفسها لحظيًا — أساس كل تحكم روبوتي."
      },
      {
        "term": "Control Frequency",
        "ar": "تردد التحكم",
        "definition": "عدد دورات الحلقة المكتملة في الثانية، ويُقاس بالهرتز."
      }
    ],
    "realWorld": [
      "جهاز (Segway) الذي أطلقه دين كامن عام 2001 كان يقرأ جيروسكوباته نحو مئة مرة في الثانية — حلقة مغلقة صغيرة أبقته واقفًا بلا أي حركات توازن بشرية.",
      "مسيّرات السباق التي يشغّلها الهواة تدير حلقات تثبيت التوازن آلاف المرات في الثانية عبر برمجيات مفتوحة مثل (Betaflight) — أسرع من ردّ فعل أي طيار بشري.",
      "الذراع الصناعية التقليدية داخل القفص تكرر مسارها بلا أي رؤية — حلقة مفتوحة دفع ثمنها السلامة — أما الذراع التعاونية الحديثة فتغلق حلقتها بمستشعرات قوة تخضع لحدود الملحق التقني (ISO/TS 15066)."
    ]
  },
  "en": {
    "title": "See–Think–Act",
    "tagline": "The fundamental loop of every robot",
    "overview": [
      "Every robot on Earth — from a tiny vacuum to a dancing humanoid — runs one unchanging cycle: it sees with sensors, thinks with a computer, and moves with actuators, then sees what its motion did and starts again. Sensors capture the raw world: images, lidar pulses, wheel rotations. Computation interprets them and issues a motion decision, which the actuators — motors, drives and arms — execute. The Sense–Think–Act cycle is the fundamental cell of autonomy: millions of tiny repetitions produce what we recognize as intelligent behavior.",
      "The decisive difference inside this cycle is feedback: does the robot watch the result of its motion and correct it, or does it blindly execute what it was programmed with? An open loop executes without return: the timer turns, the arm presses — any error grows and nothing corrects it. A closed loop completes the circle: the sensor measures the outcome, the computer compares it with the target, and the difference drives the actuator again. The true measure of any robot is not its abstract intelligence but the speed at which it closes its loop and the accuracy of what it measures.",
      "The cycle has a rhythm called control frequency: how many times per second does one full see–think–act round complete? A home vacuum manages with a few cycles per second, a self-driving car works in tens, and a racing drone holds its balance through thousands of cycles every second. Every delay — in sensing, computing or actuating — means the robot is deciding about an old world that changed moments ago. That is why the 2001 Segway read its gyroscopes about a hundred times per second to stay upright, and why every system fights to shorten its loop time as much as it can."
    ],
    "analogy": {
      "title": "Driving through evening traffic",
      "text": "Imagine yourselves driving through evening congestion: an eye touching the mirror, then the signal, then the pedestrian stepping off the curb (sensors); a brain deciding which gap you will cross before the next second (computation); then a hand on the wheel and feet on brake and throttle (actuators) — and the cycle restarts dozens of times a minute. Driving an empty highway with your eyes shut, trusting memory of the road, is an open loop waiting for the first pothole to reveal its truth. A robot running open-loop is exactly that: blindly confident until the first surprise."
    },
    "keyTerms": [
      {
        "term": "Sense–Think–Act",
        "ar": "Sense–Think–Act",
        "definition": "Every robot's essential cycle: sensors read, computer decides, actuators execute — then the cycle repeats."
      },
      {
        "term": "Sensor",
        "ar": "Sensor",
        "definition": "The organ of sensing: a camera, lidar or encoder turning the world into numbers."
      },
      {
        "term": "Actuator",
        "ar": "Actuator",
        "definition": "The organ of motion: an electric or hydraulic motor executing the computer's decision in the physical world."
      },
      {
        "term": "Feedback",
        "ar": "Feedback",
        "definition": "Re-measuring the outcome of an action and feeding it back to the computer to correct the next step."
      },
      {
        "term": "Closed-Loop",
        "ar": "Closed-loop",
        "definition": "A system that relies on feedback and corrects itself moment by moment — the basis of robotic control."
      },
      {
        "term": "Control Frequency",
        "ar": "Control frequency",
        "definition": "The number of complete loop cycles per second, measured in hertz."
      }
    ],
    "realWorld": [
      "The Segway, launched by Dean Kamen in 2001, polled its gyroscopes about a hundred times per second — a small closed loop that kept it upright with no human balancing at all.",
      "Hobby racing drones run their stabilization loops thousands of times per second through open-source software like Betaflight — faster than any human pilot's reflexes.",
      "The traditional caged industrial arm repeats its path with no vision at all — an open loop paid for in safety — while the modern collaborative arm closes its loop with force sensors governed by the limits of ISO/TS 15066."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "cycle",
        "title": "الدورة في أنقى صورة",
        "narration": "أمامكم الدورة في أنقى صورة: عين مستشعرة تتوهج، فسهم يدخل صندوق حساب يفكّر، فسهم يخرج إلى محرك يدور، فسهم يعود من العالم إلى العين. لاحظوا أن السهم الأخير هو السر كله — بلا عودة لا توجد دورة أصلًا، بل مجرد أوامر تتطاير في الفراغ.",
        "duration": 11
      },
      {
        "id": "open",
        "title": "الأعمى الواثق",
        "narration": "هذا الروبوت يعمل بالحلقة المفتوحة: بُرمج على مسار فيكرره بلا تحقق. انظروا: صندوق اقتُرح في طريقه، فيصدمه ويمضي كأن شيئًا لم يكن — لا عين تتحقق ولا قرار يصحّح. الأمان الوحيد هنا قفص من فولاذ يحيط بالجميع.",
        "duration": 12
      },
      {
        "id": "closed",
        "title": "الحلقة تُغلق",
        "narration": "الروبوت نفسه الآن بحلقة مغلقة: نبضة استشعار، فمقارنة بالمسار المطلوب، ففرق خطأ صغير، فتصحيح لطيف. راقبوا شريط الخطأ الأحمر يتقلص مع كل دورة حتى يلتصق المسار الفعلي بالمطلوب — هذه هي التغذية الراجعة تصنع الدقة لحظة بلحظة.",
        "duration": 12
      },
      {
        "id": "frequency",
        "title": "ساعة الدورة",
        "narration": "الشاشة تعرض ساعة الدورة: الروبوت المنزلي يكفيه بضع دورات في الثانية، والسيارة الذاتية تطلب عشرات، ومسيّرة السباق تدور حلقتها آلاف المرات في الثانية. لاحظوا ما يحدث حين يتباطأ التردد أمام عقبة سريعة: الحلقة تتأخر والعالم يتغير قبل وصول القرار — التأخير يتحول اصطدامًا.",
        "duration": 12
      },
      {
        "id": "everywhere",
        "title": "كل الروبوتات حلقة واحدة",
        "narration": "المشهد الأخير يعرض ثلاثة أجساد متجاورة: مكنسة تتفادى قدم السرير، وطائرة تحفظ توازنها في الهواء، وذراع تعاونية تعتدل عند كل لمسة بشرية. تحت الجلود المختلفة تعمل الدورة ذاتها — ارَ، فكّر، تحرّك — وكل الفرق في السرعة والدقة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "cycle",
        "title": "The cycle in its purest form",
        "narration": "Before you is the cycle in its purest form: a sensing eye glows, an arrow enters a thinking computation box, an arrow leaves toward a spinning motor, and an arrow returns from the world to the eye. Notice that the last arrow is the whole secret — without the return there is no cycle at all, just commands scattering into the void.",
        "duration": 11
      },
      {
        "id": "open",
        "title": "The confident blind",
        "narration": "This robot runs open-loop: it was programmed with a path and repeats it without checking. Look: a box was placed in its way, and it strikes it and moves on as if nothing happened — no eye verifies, no decision corrects. The only safety here is a steel cage surrounding everyone.",
        "duration": 12
      },
      {
        "id": "closed",
        "title": "Closing the loop",
        "narration": "The same robot now runs closed-loop: a sensing pulse, a comparison with the desired path, a small error term, a gentle correction. Watch the red error bar shrink with every cycle until the actual path hugs the target — this is feedback manufacturing accuracy moment by moment.",
        "duration": 12
      },
      {
        "id": "frequency",
        "title": "The cycle's clock",
        "narration": "The screen shows the loop's clock: a home robot is content with a few cycles per second, a self-driving car demands tens, and a racing drone spins its loop thousands of times each second. Watch what happens when the rate slows before a fast obstacle: the loop lags and the world changes before the decision arrives — delay becomes collision.",
        "duration": 12
      },
      {
        "id": "everywhere",
        "title": "Every robot, one loop",
        "narration": "The final scene shows three bodies side by side: a vacuum dodging a sofa leg, a drone holding its balance in the air, a collaborative arm easing away from every human touch. Under the different skins runs the same cycle — see, think, act — and all the difference lies in speed and precision.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "عين تتوهج فتغذّي صندوقًا يفكّر فمحركًا يدور، وسهم يعود من العالم إلى العين في دورة لا تنقطع",
    "en": "An eye glows and feeds a thinking box, a motor turns, and an arrow returns from the world to the eye in an unbroken cycle"
  }
};
