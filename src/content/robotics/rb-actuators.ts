/* ============================================================
   rb-actuators — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbActuators: BilingualConcept = {
    "meta": {
      "id": "rb-actuators",
      "module": "robotics",
      "phase": 1,
      "order": 2,
      "minutes": 7,
      "difficulty": 2
    },
    "ar": {
      "title": "المشغّلات والمحركات",
      "tagline": "كيف يحوّل الروبوت الأمر إلى حركة",
      "overview": [
        "كل أمر يصدره حاسوب الروبوت — مهما بدا ذكيًا — يخرج في النهاية إشارة كهربائية على سلك، وتنتهي رحلتها في ملفات نحاسية يدور عمودها. هذا هو المشغِّل: الجسر الوحيد بين القرار والحركة، وهو نصف أي روبوت. لكن الإشارة وحدها ليست حركة؛ بينهما مترجم اسمه الدرايفر يقرأ ما وصل على السلك ويحوّله إلى تيار يجري في الملفات — وفي هذا الدرس نتعلم الثلاث لغات الإشارية التي تتكلم بها عائلات المحركات.",
        "اللغة الأولى PWM: درايفر محرك التيار المستمر لا يغيّر الجهد بل يقصّه بموجة مربعة بدورة 2 ms وحاملة 500 Hz، وواجب التشغيل في الموجة هو أمر السرعة كله — 25% تعطي 3 rad/s و60% تعطي 7.2 و100% تعطي 12 rad/s. واللغة الثانية عرض النبضة: السيرفو يُقاد بنبضة من 500 إلى 2500 µs داخل إطار 20 ms ترسم زاوية 0–180°، ومقاومة متغيرة داخلية تقرأ الموضع فتغلق الحلقة. واللغة الثالثة العدّ: الستيبر يتحرك 1.8° لكل نبضة، فـ 200 نبضة دورة كاملة، ومن يعدّ يعرف الموضع بلا أي حساس.",
        "والقاعدة التي تحكم الاختيار: هل تريدون دورانًا حرًا أم زاوية تُحفظ أم خطوات تُعدّ؟ محرك التيار المستمر يدور بلا حدود ولا يعرف زاويته، وإن أردتما معرفة موقعه فستحتاجان حساسًا خارجيًا يغلق الحلقة — وهذا درسنا القادم عن الحساسات. السيرفو يغلق حلقة الموضع داخل العلبة بمقاومته المتغيرة، والستيبر يغلقها بالعدّ وحده. انتبهوا للمفهوم الخادع: المحرك وحده لا يعرف مكانه أبدًا — ما يعرفه هو من يقرأ إشارته أو يعدّ نبضاته."
      ],
      "analogy": {
        "title": "الصنبور والمصعد والدرج",
        "text": "محرك التيار المستمر صنبور ماء: التشغيل 60% من كل 2 ms فتحةٌ نصفية تجعل الجريان متوسطًا متصلًا بـ 7.2 rad/s لا ماءً يقف ويجري. والسيرفو مصعد بأزرار مرقّمة: نبضة 1500 µs أمر «الطابق 90°» فيقف عنده ويحرسه بمقاومته المتغيرة. والستيبر درج سلم: كل نبضة درجة عرضها 1.8°، و200 درجة دورة كاملة — من يعدّ الدرجات يعرف مكانه حتى مغمض العينين"
      },
      "keyTerms": [
        {
          "term": "Actuator",
          "ar": "المشغِّل",
          "definition": "عضو الحركة الذي يحوّل إشارة الحاسوب إلى قوة؛ ودرايفره هو المترجم الذي يقرأ الإشارة الكهربائية ويقود الملفات"
        },
        {
          "term": "PWM",
          "ar": "تعديل عرض النبضة",
          "definition": "موجة مربعة تقصّ الجهد الكامل جزءًا من الوقت؛ بدورة 2 ms وحاملة 500 Hz، وزمن بقائها مرتفعة هو أمر السرعة"
        },
        {
          "term": "Duty",
          "ar": "واجب التشغيل",
          "definition": "نسبة الزمن المرتفع من كل دورة موجة؛ 60% من 2 ms تعطي سرعة 7.2 rad/s لأن السرعة duty × 12"
        },
        {
          "term": "Servo",
          "ar": "السيرفو",
          "definition": "علبة تغلق حلقة الموضع داخليًا: نبضة من 500 إلى 2500 µs داخل إطار 20 ms ترسم 0–180°"
        },
        {
          "term": "Potentiometer",
          "ar": "المقاومة المتغيرة",
          "definition": "مجهر الزاوية داخل السيرفو: يقرأ موضع العمود فتعرف العلبة أين تقف — التغذية الراجعة هي ما يجعلها سيرفو"
        },
        {
          "term": "Stepper",
          "ar": "الستيبر",
          "definition": "محرك بخطوات منفصلة 1.8° لكل نبضة؛ 200 نبضة دورة كاملة، والعدّ مفتوح الحلقة هو الموضع كله"
        }
      ],
      "realWorld": [
        "روبوتات nav2 المتنقلة تدفع عجلاتها بمحركات تروس صغيرة مثل N20 يقودها PWM بنفس موجة الدرس",
        "أذرع الروبوتات التعليمية تدير مفاصلها بسيرفوهات هواة مثل SG90 تتلقى نبضات من 500 إلى 2500 µs",
        "طابعات الحاسوب والماسحات الضوئية تحرك رؤوسها بستيبر 28BYJ-48 يعدّ نبضاته بلا أي حساس"
      ]
    },
    "en": {
      "title": "Actuators & Motors",
      "tagline": "How a robot turns a command into motion",
      "overview": [
        "Every command a robot's computer issues — however clever it looks — leaves as an electrical signal on a wire, and ends its journey in copper coils that turn a shaft. That is the actuator: the only bridge between decision and motion, and half of any robot. But the signal alone is not motion; between them sits a translator called the driver, reading what arrived on the wire and turning it into current through the coils — and this lesson teaches the three signal languages the motor families speak.",
        "The first language is PWM: a DC motor's driver does not change the voltage, it chops it with a square wave of 2 ms period on a 500 Hz carrier, and the duty cycle of the wave is the whole speed command — 25% gives 3 rad/s, 60% gives 7.2, and 100% gives 12 rad/s. The second language is pulse width: a servo is driven by a pulse from 500 to 2500 µs inside a 20 ms frame drawing an angle of 0–180°, and an internal potentiometer reads the position and closes the loop. The third language is counting: a stepper moves 1.8° per pulse, so 200 pulses make one full turn, and whoever counts knows the position with no sensor at all.",
        "And the rule that governs the choice: do you want free spinning, a held angle, or counted steps? A DC motor spins freely and has no idea of its own angle — to know its position you need an external sensor to close the loop, which is exactly our next lesson on sensors. The servo closes the position loop inside its box with its potentiometer, and the stepper closes it with counting alone. Beware the seductive misconception: a motor by itself never knows where it is — what knows is whoever reads its signal or counts its pulses."
      ],
      "analogy": {
        "title": "The faucet, the elevator and the staircase",
        "text": "A DC motor is a water faucet: 60% ON of every 2 ms is a half-open tap making a continuous average flow of 7.2 rad/s, not water that stops and gushes. A servo is an elevator with numbered buttons: a pulse of 1500 µs commands «floor 90°» and it stands there, guarded by its potentiometer. A stepper is a staircase: every pulse is one step of 1.8°, and 200 steps make a full turn — whoever counts the stairs knows where they are even with eyes closed"
      },
      "keyTerms": [
        {
          "term": "Actuator",
          "ar": "المشغِّل",
          "definition": "The organ of motion that converts a computer's signal into force; its driver is the translator reading the electrical signal and driving the coils"
        },
        {
          "term": "PWM",
          "ar": "تعديل عرض النبضة",
          "definition": "A square wave chopping the full voltage for part of the time; a 2 ms period on a 500 Hz carrier, and its HIGH time is the speed command"
        },
        {
          "term": "Duty",
          "ar": "واجب التشغيل",
          "definition": "The HIGH-time fraction of each wave cycle; 60% of 2 ms gives 7.2 rad/s because speed = duty × 12"
        },
        {
          "term": "Servo",
          "ar": "السيرفو",
          "definition": "A box that closes the position loop internally: a 500–2500 µs pulse inside a 20 ms frame draws 0–180°"
        },
        {
          "term": "Potentiometer",
          "ar": "المقاومة المتغيرة",
          "definition": "The angle sensor inside a servo: it reads the shaft's position so the box knows where to stop — feedback is what makes it a servo"
        },
        {
          "term": "Stepper",
          "ar": "الستيبر",
          "definition": "A motor of discrete 1.8° steps per pulse; 200 pulses make a full turn, and open-loop counting is the whole position"
        }
      ],
      "realWorld": [
        "nav2 mobile robots push their wheels with small gearmotors like the N20, driven by the very PWM wave of this lesson",
        "Classroom robot arms move their joints with hobby servos like the SG90, fed pulses from 500 to 2500 µs",
        "Computer printers and scanners move their heads with a 28BYJ-48 stepper that counts its own pulses with no sensor at all"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "convert",
          "title": "الأمر يصير حركة",
          "narration": "كل أمر يخرج من الحاسوب إشارة كهربائية على سلك، لكن الملفات النحاسية تفهم تيارًا يجري فيدور عمود. المُشغِّل هو المترجم: يقرأ الإشارة ويحوّلها إلى حركة. ثلاث لغات في هذا الدرس: موجة مربعة بدورة 2 ms يقودها واجب تشغيلها، ونبضة من 500 إلى 2500 µs تحدد زاوية سيرفو، ونبضة ستيبر تساوي 1.8°.",
          "duration": 10
        },
        {
          "id": "dc",
          "title": "واجب التشغيل هو السرعة",
          "narration": "محرك التيار المستمر يفهم متوسط الجهد، والدرايفر يقصّه بموجة مربعة: دورة 2 ms وحاملة 500 Hz. اتساع زمن التشغيل هو الأمر: 25% تعطي ω = 3 rad/s، و60% تعطي 7.2، و100% تعطي 12 rad/s. خطأ شائع: أن الموجة المقطعة تعني حركة متقطعة — يلتحم في دوران ناعم. وفي الواقع: عجلات nav2 محركات تروس N20 يقودها PWM.",
          "duration": 14
        },
        {
          "id": "servo",
          "title": "عرض النبضة هو الزاوية",
          "narration": "السيرفو يُقاس بعرض نبضة داخل إطار 20 ms و50 Hz: النافذة 500–2500 µs ترسم 0–180°، و1500 µs تعني 90°. مقاومة متغيرة تقرأ الزاوية فتغلق الحلقة — التغذية الراجعة هي سر السيرفو. خطأ شائع: أن السيرفو يعرف زاويته تلقائيًا — لولا المقاومة المتغيرة لما عرف أين يقف. وفي الواقع: مفاصل الأذرع التعليمية سيرفوهات مثل SG90.",
          "duration": 14
        },
        {
          "id": "stepper",
          "title": "نبضات تُعدّ ولا تُقاس",
          "narration": "الستيبر يتحرك بخطوات: كل نبضة تحرّكه 1.8° — 200 نبضة دورة 360°، و12 نبضة تعني 21.6°. بلا أي حساس: من يعدّ النبضات يملك الموضع، والعدّ مفتوح الحلقة سر دقته. خطأ شائع: أن الدقة تحتاج حساسًا — الخطوة ثابتة ميكانيكيًا، لكن حمل زائد يُفقد خطوة فيكذب العدّاد. وفي الواقع: رؤوس الطابعات تتحرك بستيبر 28BYJ-48 بالنبضات نفسها.",
          "duration": 14
        },
        {
          "id": "choose",
          "title": "أي إشارة لأي عمل",
          "narration": "القاعدة تختار الإشارة حسب المطلوب: دوران حر بأي سرعة فموجة PWM وواجب تشغيلها، وزاوية تُحفظ فنبضة عرضها يحددها، وخطوات تُعدّ فنبضات ستيبر. بالأرقام: عجلة عند 7.2 rad/s تعني duty 60%، ومفصل عند 90° يعني نبضة 1500 µs، ورأس يتحرك 21.6° يعني 12 نبضة. والروبوتات الحقيقية تمزج الثلاثة: عجلات بمحركات، ومفاصل بسيرفوهات، وأدوات بالستيبرات.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "convert",
          "title": "A command becomes motion",
          "narration": "Every command leaves the computer as an electrical signal on a wire, but copper coils understand current — and a shaft turns. The actuator is the translator: it reads the signal and turns it into motion. Three languages in this lesson: a square wave of 2 ms period driven by its duty, a pulse from 500 to 2500 µs naming a servo angle, and one stepper pulse worth 1.8°.",
          "duration": 10
        },
        {
          "id": "dc",
          "title": "Duty is the speed",
          "narration": "A DC motor understands one thing: the average voltage. The driver chops it with a square wave: 2 ms period, a 500 Hz carrier. The HIGH time is the command: 25% gives ω = 3 rad/s, 60% gives 7.2, and 100% gives 12 rad/s. Common mistake: a chopped wave means choppy motion — the average melts into smooth rotation. In real life: nav2 wheels turn on N20 gearmotors driven by this very PWM.",
          "duration": 14
        },
        {
          "id": "servo",
          "title": "Pulse width is the angle",
          "narration": "A servo is commanded by one pulse's width inside a 20 ms frame at 50 Hz: the 500–2500 µs window maps 0–180°, so 1500 µs means 90°. An internal potentiometer reads the angle and closes the loop — feedback is what makes a servo a servo. Common mistake: a servo knows its angle automatically — without the potentiometer it would never know where to stop. In real life: classroom arm joints are SG90 hobby servos.",
          "duration": 14
        },
        {
          "id": "stepper",
          "title": "Pulses counted, never measured",
          "narration": "A stepper moves in discrete steps: every pulse advances it exactly 1.8° — 200 pulses make a full 360° turn, and 12 pulses mean 21.6°. No sensor: whoever counts the pulses owns the position — open-loop counting is the precision. Common mistake: precision needs a sensor — the step is mechanically fixed; an overload loses a step and the count starts lying. In real life: printer heads ride a 28BYJ-48 stepper driven by these pulses.",
          "duration": 14
        },
        {
          "id": "choose",
          "title": "Which signal for which job",
          "narration": "The job picks the signal: free spinning at any speed, choose a PWM wave and its duty; an angle to hold, choose a pulse whose width names it; counted steps, choose stepper pulses. In numbers: a wheel at 7.2 rad/s means duty 60%, a joint at 90° means a 1500 µs pulse, a head moving 21.6° means 12 pulses. Real robots mix all three: wheels on gearmotors, joints on servos, tools on steppers.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "على ساعة واحدة تتنفس ثلاث إشارات: موجة PWM تقصّ الجهد فيلفّ العجلة بسرعة واجبها، ونبضة عرضها يحدد الزاوية فيقف ذراع السيرفو عندها، وسلسلة نبضات تُعدّ فيقفز قرص الستيبر خطوة خطوة — ثم تعود الدورة إلى الأبد",
      "en": "on one clock three signals breathe: a PWM wave chops the voltage and the wheel spins at its duty's speed, a pulse's width names the angle and the servo arm holds it, a pulse train is counted and the stepper dial steps forward — then the cycle restarts forever"
    },
    "motionIdeas": [
      {
        "id": "signal-drive",
        "ar": "على ساعة واحدة ثلاث إشارات تقود ثلاثة محركات: واجب تشغيل موجة PWM يتنفس 0%→100%→0% فيلفّ العجلة بسرعة واجبها تحت موجة 2 ms الساكنة، وعرض نبضة السيرفو يقفز 500→1500→2500 µs داخل إطار 20 ms فيلتفت الذراع إلى 90° ثم 180° ويثبت، وخمس نبضات ستيبر تُعدّ فيقفز قرص ×40 خطوة 72° حتى يكمل دورة كاملة — ثم يُصفَّر العدّ وتعيش الدورة",
        "en": "on one clock three signals drive three motors: a PWM duty breathes 0%→100%→0% and the wheel spins at its duty's speed over the static 2 ms carrier, the servo pulse width steps 500→1500→2500 µs inside the 20 ms frame and the arm turns to 90° then 180° and settles, five stepper pulses are counted and the ×40 dial jumps 72° per pulse through one full turn — then the count clears and the cycle lives again",
        "steps": []
      }
    ]
  };
