/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-esc-pwm — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drEscPwm: BilingualConcept = {
  "meta": {
    "id": "dr-esc-pwm",
    "module": "drones",
    "phase": 3,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "متحكم السرعة ونبضة PWM",
    "tagline": "كيف تتحول النبضة إلى دوران",
    "overview": [
      "بين البطارية والمحرك يقف وسيط لا غنى عنه اسمه متحكم السرعة الإلكتروني (ESC)، ولا يمكننا أن نتعامل مع المحرك عديم الفرش بشكل مباشر. انظروا إلى أسلاكه من الجهات الثلاث: سلكان يربطانه بالبطارية يحملان منها الطاقة الخام إليه، وثلاثة أسلاك تخرج منه إلى المحرك هي أطواره، وسطر إشارة رقيق يصله بمتحكم الطيران. هذه الخريطة الصغيرة تحكي دوره كله: هو البوابة التي تمر بها كل قطرة كهرباء في طريقها من الخزينة إلى العضلة.",
      "وماذا يفعل الوسيط؟ وظيفته مزدوجة: يوفّر الطاقة الكهربائية اللازمة للمحرك، ويضبط سرعته بناءً على إشارات التحكم الواردة من متحكم الطيران. وسرّ الضبط تقنية أنيقة اسمها تعديل عرض النبضة (PWM): بدل أن يغذّي المحرك بتيار مستمر بعنف، يعمل ويوقف بتناوب سريع داخل دورات زمنية متساوية. فإذا زاد زمن التغذية داخل الدورة الواحدة زادت حصة المحرك من الطاقة، وإذا نقص نقصت — والسرعة تتبع النسبة لا القوة.",
      "هذا هو المعنى العميق لمبدأ PWM: أن تتحكم في القدرة بتحكمك في الزمن. نسبة زمن التغذية داخل كل دورة هي التي تترجم نبضة قصيرة إلى دوران هادئ ونبضة عريضة إلى دوران عنيف، من دون أن تغيّر شيئًا في البطارية نفسها. وللمبدأ نفسه وجهٌ آخر في طائرات الجناح الثابت: محركات السيرفو (Servo) التي تحرّك الحراشف تستقبل إشارات PWM من متحكم الطيران وتحوّلها إلى زوايا محددة تدور بين 90 و180 درجة. من نبضة واحدة تولد كل سرعات الطائرة وزواياها."
    ],
    "analogy": {
      "title": "بوّابة الساقية ومناوبة السقي",
      "text": "في قرى الشام القديمة كانت الساقية تروي الحقول بمناوبة مضبوطة: لكل حقل بوّابة، وبوّاب يسهر على الخطة. لا يفتح الفلاح رأس النهر بيده أبدًا — البوّاب هو وحده الذي يلمس المجرى، وينفّذ حصة الحقل بالضبط كما كتبها شيخ الخطة في ورقة المناوبة. وطريقة العطاء نبضات لا سيلًا دائمًا: يفتح البوّابة جزءًا من كل دورة ثم يغلقها، ونسبة زمن الفتح هي التي تحدد حصة الحقل من الماء. البطارية نهرٌ كامل، ومتحكم الطيران شيخ الخطة، وESC هو البوّاب الذي يفتح ويغلق: عرض النبضة هو زمن فتح البوّابة — ومنه تُحسب سرعة المحرك."
    },
    "keyTerms": [
      {
        "term": "ESC",
        "ar": "متحكم السرعة",
        "definition": "الوسيط بين البطارية والمحرك: يوفّر الطاقة ويضبط السرعة وفق أوامر متحكم الطيران."
      },
      {
        "term": "PWM",
        "ar": "تعديل عرض النبضة",
        "definition": "تقنية تضبط السرعة بتغيير زمن التغذية داخل كل دورة زمنية متساوية."
      },
      {
        "term": "Duty Cycle",
        "ar": "نسبة الدورة",
        "definition": "نسبة زمن التغذية إلى زمن الدورة الكاملة، وهي التي تحدد سرعة المحرك."
      },
      {
        "term": "Signal Line",
        "ar": "سطر الإشارة",
        "definition": "السلك الرقيق الذي يحمل أوامر متحكم الطيران إلى متحكم السرعة."
      },
      {
        "term": "Phase Wires",
        "ar": "أسلاك الأطوار",
        "definition": "الأسلاك الثلاثة التي تصل متحكم السرعة بأطوار المحرك عديم الفرش."
      },
      {
        "term": "Servo",
        "ar": "محرك السيرفو",
        "definition": "موتور يحرّك الحراشف بزوايا بين 90 و180 درجة استجابةً لإشارات PWM."
      }
    ],
    "realWorld": [
      "في طائرة حقيقية يخرج من متحكم طيران مثل Pixhawk الشائع — وسعره تقريبًا بين 150 و200 دولار — سطر إشارة إلى كل متحكم سرعة، واحدًا لكل محرك.",
      "الأوامر التي تصل إلى متحكم الطيران أصلًا تأتي عبر رابط راديو يعمل في نطاق 2.4 و5.8 غيغاهرتز، ثم تتحول في النهاية إلى نبضات PWM على أسلاك رقيقة.",
      "مرسلات مثل FlySky الشائعة لدى الطلاب بست قنوات تفتح المجال لقيادة المحاور الأربعة مع قناتين للأوامر المساعدة، وكل قناة تنتهي عند متحكم السرعة كإشارة رقمية."
    ]
  },
  "en": {
    "title": "The ESC and the PWM Pulse",
    "tagline": "How a pulse becomes rotation",
    "overview": [
      "Between the battery and the motor stands an indispensable middleman called the Electronic Speed Controller (ESC), because a brushless motor can never be driven directly. Look at its three faces of wiring: two wires bind it to the battery carrying raw energy in, three wires leave it for the motor — its phases — and one thin signal line links it to the flight controller. This little map tells its whole role: it is the gate through which every drop of electricity passes from the treasury to the muscle.",
      "And what does the middleman do? Its duty is double: to supply the electrical energy the motor needs, and to govern its speed according to the control signals arriving from the flight controller. The secret of that governing is an elegant technique called Pulse Width Modulation (PWM): instead of feeding the motor one brutal continuous current, it switches on and off in rapid alternation inside equal time cycles. Lengthen the ON time within a cycle and the motor's share of energy grows; shorten it and it shrinks — speed follows the ratio, not the force.",
      "That is PWM's deep idea: you command power by commanding time. The share of ON time within each cycle translates a narrow pulse into calm rotation and a wide pulse into fierce spin, without touching the battery itself. The same principle wears a second face in fixed-wing aircraft: the servos that move the control flaps receive PWM signals from the flight controller and turn them into exact angles ranging between 90 and 180 degrees. From one pulse are born all of the aircraft's speeds and angles."
    ],
    "analogy": {
      "title": "The irrigation gate and the watering rotation",
      "text": "In the old villages of Levant the channel watered the fields by strict rotation: every field had a gate, and a gatekeeper watched the plan. The farmer never opened the river's head with his own hands — the gatekeeper alone touched the flow, delivering each field's share exactly as the village elder wrote it on the rotation sheet. And the giving came in pulses, never one endless stream: the gatekeeper opens for a fraction of each cycle then closes, and the fraction of open time decides the field's share of water. The battery is the whole river; the flight controller is the elder; the ESC is the gatekeeper who opens and shuts: the pulse's width is the gate's open time — and from it the motor's speed is reckoned."
    },
    "keyTerms": [
      {
        "term": "ESC",
        "ar": "ESC",
        "definition": "The middleman between battery and motor: supplies energy and governs speed per the flight controller's orders."
      },
      {
        "term": "PWM",
        "ar": "PWM",
        "definition": "The technique that sets speed by changing the ON time inside each equal time cycle."
      },
      {
        "term": "Duty Cycle",
        "ar": "Duty cycle",
        "definition": "The ratio of ON time to the full cycle — the number that sets the motor's speed."
      },
      {
        "term": "Signal Line",
        "ar": "Signal line",
        "definition": "The thin wire carrying the flight controller's commands into the speed controller."
      },
      {
        "term": "Phase Wires",
        "ar": "Phase wires",
        "definition": "The three wires joining the speed controller to the brushless motor's phases."
      },
      {
        "term": "Servo",
        "ar": "Servo",
        "definition": "A motor that moves control flaps through 90 to 180 degree angles in answer to PWM signals."
      }
    ],
    "realWorld": [
      "In a real aircraft a flight controller like the common Pixhawk — priced roughly between 150 and 200 dollars — runs one signal line to every speed controller, one per motor.",
      "The commands reaching the flight controller in the first place travel over a radio link in the 2.4 and 5.8 GHz bands, and end their journey as PWM pulses on thin wires.",
      "Student-favorite transmitters like FlySky with six channels open room for the four axes plus two auxiliary commands, and every channel lands at the speed controller as a digital signal."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "wires",
        "title": "موقع ESC والأسلاك",
        "narration": "أمامكم متحكم سرعة (ESC) في قلب الشاشة تتوهج أسلاكه: سلكان سميكان يخرجان من البطارية، وثلاثة أسلاك أطوار تنطلق نحو المحرك، وسطر إشارة رقيق يأتي من متحكم الطيران. لاحظوا أن لا شيء يمر من الخزينة إلى العضلة إلا عبره.",
        "duration": 12
      },
      {
        "id": "role",
        "title": "وظيفة الوسيط",
        "narration": "الآن يتحرك تيار الطاقة على الشاشة: يدخل من سلكي البطارية خامًا، ويخرج من أسلاك الأطوار مدروسًا متدرّجًا. متحكم السرعة يوفّر الطاقة للمحرك ويضبط سرعته — الوسيط الذي يحوّل ويعقلن في الخطوة نفسها.",
        "duration": 12
      },
      {
        "id": "pulse",
        "title": "شكل نبضات PWM",
        "narration": "تظهر أمامكم دورات زمنية متساوية تتوالى كسلسلة صناديق، وداخل كل صندوق جزء مضيء وجزء معتم: هذا الشريط هو إشارة PWM. الجزء المضيء هو زمن التغذية، وجزؤه المعتم هو التوقف — ولاحظوا كيف يتبدل عرض الجزء المضيء دورةً بعد دورة.",
        "duration": 13
      },
      {
        "id": "speed",
        "title": "من النبضة إلى السرعة",
        "narration": "النبضات الضيقة الآن تجعل المحرك يدور بهدوء أمامكم، ثم تتوسع النبضات تدريجيًا فيتسارع الدوران أمام أعينكم. هذه هي نسبة زمن التغذية (Duty Cycle) وهي ترسم منحنى السرعة — النسبة تتبدل فتتبدل السرعة، دون أن تلمس البطارية.",
        "duration": 12
      },
      {
        "id": "lab",
        "title": "مختبر النبضة",
        "narration": "الشاشة الآن مختبر تفاعلي بين أيديكم: اسحبوا شريط عرض النبضة يمينًا ويسارًا وشاهدوا دوران المحرك يستجيب فورًا، ومؤشر السرعة يصعد ويهبط مع كل سحبة. وبجانب المختبر سيرفو صغير يميل بذراعه بين 90 و180 درجة بالنبضات نفسها.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "wires",
        "title": "ESC's place and wires",
        "narration": "Before you a speed controller (ESC) at the screen's heart, its wires glowing: two thick wires leaving the battery, three phase wires running to the motor, and one thin signal line arriving from the flight controller. Notice that nothing passes from treasury to muscle except through it.",
        "duration": 12
      },
      {
        "id": "role",
        "title": "The middleman's duty",
        "narration": "Energy now flows across the screen: entering raw through the battery's two wires, leaving measured and graded through the phase wires. The ESC supplies the motor's energy and governs its speed — a middleman that converts and moderates in a single step.",
        "duration": 12
      },
      {
        "id": "pulse",
        "title": "The shape of PWM",
        "narration": "Equal time cycles now stream before you like a chain of boxes, and inside every box a bright part and a dark part: this ribbon is the PWM signal. The bright part is the ON time, the dark part the rest — watch the bright band's width shift from cycle to cycle.",
        "duration": 13
      },
      {
        "id": "speed",
        "title": "From pulse to speed",
        "narration": "The narrow pulses now leave the motor turning calmly before you, then the pulses widen gradually and the spin accelerates before your eyes. This is the duty cycle drawing the speed curve — the ratio changes and speed follows, without ever touching the battery.",
        "duration": 12
      },
      {
        "id": "lab",
        "title": "The pulse lab",
        "narration": "The screen is now an interactive lab in your hands: drag the pulse-width bar left and right and watch the motor's spin answer instantly, the speed gauge climbing and sinking with every drag. Beside the lab a small servo tilts its arm between 90 and 180 degrees on the same pulses.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "شريط نبضات PWM يمتد عرضه ويضيق بينما يدور محرك بأسلاك أطوار ثلاثة تتوهج بالتناوب",
    "en": "A PWM pulse ribbon widening and narrowing while a motor spins on three phase wires glowing in turn"
  }
};
