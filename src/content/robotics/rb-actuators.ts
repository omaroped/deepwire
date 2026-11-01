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
          "title": "المشغلات وتحويل الأمر إلى حركة",
          "narration": "الفكرة: تُترجم المُشغِّلات الأوامر البرمجية الرقمية إلى حركة ميكانيكية وقوى فعلية عبر التحكم بالتيار الكهربائي المار في الملفات. على المسرح سلسلة الطاقة تمتد من البطارية إلى العجلة، وعلى طولها ثلاث لغات إشارية تنتظر دورها. مثال بالأرقام: تنقسم إشارات المشغلات إلى 3 لغات إشارية: موجة PWM بتردد 500 هرتز ودورة 2 مللي ثانية، ونبضة سيرفو بعرض 500 إلى 2500 ميكروثانية، ونبضات ستيبر تتحرك بمقدار 1.8° لكل نبضة. خطأ شائع: ظنّ أن المشغّل مجرد «محرك يُوصَل بالكهرباء» — الأوامر الرقمية لا تحرك شيئًا حتى تُترجم إلى تيار متحكَّم به عبر درايفر، والترجمة نفسها هي فن المشغّلات. في الواقع: تتصل المشغلات بحواسب الروبوت عبر دوائر قيادة متخصصة (Motor Drivers) مثل رقاقات L298N أو TMC2209 التي تفصل الإشارات المنطقية عن تيارات القدرة العالية.",
          "duration": 12
        },
        {
          "id": "dc",
          "title": "محرك التيار المستمر وواجب التشغيل",
          "narration": "الفكرة: يتحكم درايفر محرك التيار المستمر بالسرعة عبر تقطيع الجهد بموجة PWM؛ فكلما زادت نسبة واجب التشغيل ارتفع متوسط الجهد وسرعة الدوران. على المسرح الواجب يفتح فيسرع الدوران أمامك، والمعاين يقرأ الموجة نفسها التي يقودها. مثال بالأرقام: بموجة حاملة 500 هرتز ودورة 2 مللي ثانية وسرعة قصوى 12.0 راد/ث، يعطي واجب تشغيل 25% سرعة 3.0 راد/ث، و60% سرعة 7.2 راد/ث، و100% كامل السرعة 12.0 راد/ث. خطأ شائع: الاعتقاد بأن تقطيع الجهد يجعل دوران المحرك متقطعًا؛ فقصور المحرك الذاتي ومحاثة الملفات تنعمان التيار إلى دوران انسيابي متصل. في الواقع: تعتمد منصات الروبوتات المتنقلة مثل TurtleBot محركات تروس مصغرة مثل N20 تقاد بنبضات PWM عبر جسور H-Bridge للتحكم بالسرعة والاتجاه.",
          "duration": 14
        },
        {
          "id": "servo",
          "title": "محرك السيرفو وتحديد زاوية الموضع",
          "narration": "الفكرة: يحدد محرك السيرفو زاوية العمود بدقة عبر إرسال نبضة موقوتة، حيث تغلق مقاومة متغيرة داخلية حلقة التحكم بالموضع. على المسرح عرض النبضة يأمر الزاوية، والذراع تصل إلى الوضع وتقف ثابتة. مثال بالأرقام: داخل إطار تحكم 20 مللي ثانية (تردد 50 هرتز)، تمتد النبضة من 500 إلى 2500 ميكروثانية لترسم زوايا بين 0° و180°، فتعطي نبضة 1500 ميكروثانية زاوية 90° ونبضة 2000 ميكروثانية زاوية 135°. خطأ شائع: افتراض أن محرك السيرفو يعرف موضعه دون مستشعر؛ فالمقاومة المتغيرة (Potentiometer) الداخلية هي التي تقيس الزاوية وتغلق حلقة التغذية الراجعة. في الواقع: تستخدم الأذرع الروبوتية الخفيفة سيرفوهات هواة قياسية مثل SG90 أو سيرفوهات رقمية صناعية مثل Dynamixel تتصل عبر بروتوكولات تسلسلية.",
          "duration": 14
        },
        {
          "id": "stepper",
          "title": "المحرك الخطوي وحساب الخطوات المنفصلة",
          "narration": "الفكرة: يدور المحرك الخطوي (Stepper) بزوايا ثابتة ومتقطعة مع كل نبضة كهربائية، مما يتيح ضبط الموضع بمجرد عدّ النبضات دون الحاجة لمستشعر زاوية. على المسرح كل نبضة خطوة واحدة معدودة، والعدّ لا يتوقف. مثال بالأرقام: يتحرك المحرك الخطوي بمقدار 1.8° لكل نبضة؛ فيحتاج 200 نبضة لإتمام دورة كاملة 360°، بينما تُحرّك 12 نبضة العمود بمقدار 21.6° بالضبط. خطأ شائع: الاعتقاد بأن المحرك الخطوي مستحيل أن يخطئ؛ فإذا تعرض المحرك لعزم مقاوم أعلى من قدرته فإنه يفقد خطوات (Skipped Steps) دون أن يدري الحاسوب. في الواقع: تعتمد طابعات البعد الثالث وماكينات CNC محركات خطوية مثل NEMA 17 و28BYJ-48 لدقتها العالية في تحديد المواقع بالعد المفتوح.",
          "duration": 14
        },
        {
          "id": "choose",
          "title": "اختيار المشغل المناسب لكل مهمة",
          "narration": "الفكرة: يختار مهندس الروبوتات نوع المحرك وفق المتطلبات: دوران حر وسرعة مستمرة لمحركات DC، أو زوايا محددة للسيرفو، أو خطوات متموضعة للستيبر. على المسرح لكل مهمة مشغّلها، والروبوت الحقيقي يمزج الثلاثة في جسد واحد. مثال بالأرقام: تتطلب عجلة تسير بسرعة 7.2 راد/ث واجب تشغيل 60%، بينما يتطلب مفصل يستقر عند 90° نبضة سيرفو 1500 ميكروثانية، وتتطلب أداة تتحرك 21.6° إرسال 12 نبضة ستيبر. خطأ شائع: اختيار المشغّل بحجمه أو سعره أولًا — المهمة هي الحَكَم: سرعة مستمرة فتيار مستمر، وزاوية محفوظة فسيرفو، وموضع معدود فستيبر؛ والمزج هو القاعدة لا الاستثناء. في الواقع: تدمج روبوتات المناولة الصناعية الأنواع الثلاثة معًا: محركات DC للدفع على العجلات، ومحركات سيرفو لمفاصل الأذرع، ومحركات خطوية لتغذية الأدوات. سؤال سريع: ما المشكلة الأساسية التي تحدث عند زيادة الحمل الميكانيكي بشكل مفرط على محرك خطوي (Stepper)؟ أ) يفقد خطوات فيكذب عداد الموضع ب) يتحول فجأة إلى محرك تيار مستمر ج) تنخفض زاوية الخطوة من 1.8° إلى الصفر. الجواب: أ.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "convert",
          "title": "Actuators converting command to motion",
          "narration": "The idea: Actuators translate digital software commands into mechanical motion and physical forces by steering electric current through internal coils. On stage the energy chain stretches from the battery to the wheel, with three signal languages waiting along it. Worked example: Motor signals span 3 distinct control languages: a 500 Hz PWM square wave with a 2 ms period, an analog servo pulse spanning 500 to 2500 µs, and discrete stepper pulses worth 1.8° per step. Common mistake: treating an actuator as just a motor you plug in — digital commands move nothing until a driver translates them into controlled current, and that translation is the whole craft. In real life: Robotic actuators interface with onboard computers through dedicated motor drivers like L298N or TMC2209 chips that isolate sensitive digital logic from high-current power buses.",
          "duration": 12
        },
        {
          "id": "dc",
          "title": "DC motor and duty cycle",
          "narration": "The idea: A DC motor driver governs rotational speed by chopping DC voltage via PWM; higher duty cycle yields higher average voltage and shaft speed. On stage the duty widens and the spin speeds up in front of you, while the scope reads the very wave being driven. Worked example: With a 500 Hz carrier, a 2 ms period, and top speed 12.0 rad/s, a 25% duty produces 3.0 rad/s, 60% produces 7.2 rad/s, and 100% delivers the full 12.0 rad/s. Common mistake: Believing pulsed voltage produces jerky rotational motion; mechanical inertia and coil inductance smooth the current into continuous spinning. In real life: Mobile robotics bases like TurtleBot utilize N20 DC gearmotors driven by PWM signals through H-bridge circuits for bidirectional velocity control.",
          "duration": 14
        },
        {
          "id": "servo",
          "title": "Servo motors and target angle",
          "narration": "The idea: A servo motor commands precise shaft angles via timed pulse widths, closing the positional feedback loop with an internal potentiometer. On stage the pulse width commands the angle, and the arm reaches the position and holds still. Worked example: Inside a 20 ms control frame (50 Hz), pulse widths from 500 to 2500 µs map linearly across 0° to 180°, where 1500 µs commands 90° and 2000 µs commands 135°. Common mistake: Assuming a servo knows its angle without feedback sensors; the internal potentiometer is what measures shaft orientation to close the feedback loop. In real life: Lightweight educational arms use standard hobby servos like the SG90, while industrial robotic limbs deploy smart servos like Robotis Dynamixel communicating over serial buses.",
          "duration": 14
        },
        {
          "id": "stepper",
          "title": "Stepper motors and discrete steps",
          "narration": "The idea: A stepper motor advances in discrete angular increments per electric pulse, enabling exact positioning simply by counting steps without an encoder. On stage every pulse is one counted step, and the counting never stops. Worked example: The stepper advances 1.8° per pulse; completing a full 360° rotation requires 200 pulses, while 12 pulses advance the shaft by exactly 21.6°. Common mistake: Believing a stepper motor can never lose position; if external load exceeds motor torque, it skips steps and the open-loop step count drifts. In real life: 3D printers and CNC machines rely on NEMA 17 and 28BYJ-48 stepper motors for high-precision motion control using open-loop pulse trains.",
          "duration": 14
        },
        {
          "id": "choose",
          "title": "Selecting the right actuator type",
          "narration": "The idea: Roboticists select motor families to match mechanical needs: continuous speed for DC motors, held angles for servos, or indexed steps for steppers. On stage every task gets its own actuator, and the real robot mixes all three in one body. Worked example: A wheel running at 7.2 rad/s requires a 60% DC duty cycle, a joint holding 90° requires a 1500 µs servo pulse, and a tool indexing 21.6° requires 12 stepper pulses. Common mistake: picking an actuator by size or price first — the task is the judge: continuous speed calls for DC, a held angle for a servo, a counted position for a stepper; mixing is the rule, not the exception. In real life: Industrial mobile manipulators combine all three: DC motors for base traction, servos for arm articulation, and steppers for precise end-effector tooling. Quick check: What primary failure occurs when mechanical load on an open-loop stepper motor exceeds its torque limit? a) It skips steps causing the position counter to become inaccurate b) It spontaneously converts into a DC brush motor c) Its step angle drops from 1.8° to zero. Answer: a.",
          "duration": 15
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
