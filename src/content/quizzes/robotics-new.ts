/* ============================================================
   CONTENT-RBT-NEW — Quiz banks for the 13 new robotics concepts
   (rb-actuators, rb-sensors, rb-pid, rb-fsm, rb-frames,
   rb-kinematics, rb-ik, rb-slam, rb-planning, rb-vision,
   rb-ros, rb-ai, rb-safety).
   5 questions each: 3 mcq + 1 ordering + 1 matching, bilingual,
   teaching explanations. Every question tests what the concept's
   courses/robotics/concepts/<id>/content.yaml teaches.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ROBOTICS_NEW_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- rb-actuators ---------------- */
  "rb-actuators": [
    {
      id: "rb-actuators-q1",
      conceptId: "rb-actuators",
      type: "mcq",
      prompt: {
        ar: "في اللقطة: ماذا يعني اتساع الموجة المربعة في المنظار؟",
        en: "In the frozen frame: what does the widening square wave on the scope mean?",
      },
      options: {
        ar: [
          "اتساع واجب التشغيل: جهد متوسط أعلى فسرعة دوران أكبر",
          "ارتفاع تواتر الحاملة فوق 500 Hz — الحاملة ثابتة بدورة 2 ms والتغيّر في زمن البقاء مرتفعة",
          "أن المحرك اعطَل إذ تباطأ — التباطؤ هنا أمر مقصود من الدرايفر لا عطل",
          "أن النبضة تأمر زاوية سيرفو جديدة — السيرفو يُقاس بعرض نبضة واحدة داخل إطار 20 ms لا بموجة متتالية",
        ],
        en: [
          "The duty cycle widens: a higher average voltage, so a faster spin",
          "The 500 Hz carrier rose — the carrier is fixed at a 2 ms period; what changes is the HIGH time",
          "The motor is failing and slowing down — the slowdown here is a commanded state, not a fault",
          "The pulse commands a new servo angle — a servo reads one pulse's width inside a 20 ms frame, not a continuous wave",
        ],
      },
            wrongWhy: {
        ar: ["", "التواتر ثابت عند 500 Hz، فالتغيير ليس في التواتر بل في زمن البقاء المرتفع.", "التباطؤ أمر مقصود وليس عطلًا، فالدرايفر يتحكم في السرعة بدقة.", "السيرفو يقرأ عرض نبضة واحدة فقط، لا موجة متتالية، فالإطار 20 ms وليس 2 ms."],
        en: ["", "The frequency is fixed at 500 Hz, so the change is not in frequency but in the HIGH time.", "The slowdown is a commanded state, not a fault, so the driver precisely controls the speed.", "The servo reads only one pulse's width, not a continuous wave; the frame is 20 ms, not 2 ms."],
      },
correctIndex: 0,
      explanation: {
        ar: "اتساع الزمن المرتفع من كل دورة 2 ms يعني duty أكبر فجهدًا متوسطًا أعلى: 60% تعطي ω = 7.2 rad/s. التواتر ثابت عند 500 Hz، وأمر السيرفو نبضة واحدة في إطار 20 ms لا موجة.",
        en: "A wider HIGH slice of each 2 ms period means a larger duty and a higher average voltage: 60% gives ω = 7.2 rad/s. The frequency stays fixed at 500 Hz, and a servo command is one pulse in a 20 ms frame, not a wave.",
      },
    },
    {
      id: "rb-actuators-q2",
      conceptId: "rb-actuators",
      type: "mcq",
      prompt: {
        ar: "في اللقطة: النبضة 2500 µs — ما زاوية السيرفو؟",
        en: "In the frozen frame: the pulse is 2500 µs — what is the servo's angle?",
      },
      options: {
        ar: [
          "180° — النبضة عند نهاية النافذة 500–2500 µs فأقصى مدى السيرفو",
          "90° — التسعون درجة عند النصف 1500 µs لا عند أقصى النافذة",
          "360° — السيرفو هواة يقف عند 180° ولا يكمل دورة كاملة",
          "الخلط بين الوحدتين: عرض النبضة 2500 µs ليس زاوية، وكل 11.1 µs تقريبًا تساوي درجة",
        ],
        en: [
          "180° — the pulse sits at the end of the 500–2500 µs window, the servo's full range",
          "90° — ninety degrees sits at the middle 1500 µs, not at the window's end",
          "360° — a hobby servo stops at 180° and never completes a full turn",
          "Mixed units: the 2500 µs width is not an angle — about 11.1 µs per degree",
        ],
      },
            wrongWhy: {
        ar: ["", "زاوية السيرفو عند 90° عند النصف 1500 µs، لا عند أقصى النافذة 2500 µs.", "السيرفو هواة لا يدور 360°، بل يقتصر على 180° كحد أقصى.", "عرض النبضة 2500 µs ليس زاوية، بل يجب تحويله بمعامل 11.1 µs لكل درجة."],
        en: ["", "The servo angle is 90° at the midpoint 1500 µs, not at the window's end 2500 µs.", "A hobby servo cannot rotate 360°; it's limited to 180° maximum.", "The pulse width of 2500 µs is not an angle; it must be converted using 11.1 µs per degree."],
      },
correctIndex: 0,
      explanation: {
        ar: "الخريطة خطية: 500 µs → 0° و1500 µs → 90° و2500 µs → 180°، أي 11.1 µs لكل درجة تقريبًا. والزاوية فوق 180° خارج نافذة السيرفو، والدوران الكامل ليس من نصيبه.",
        en: "The mapping is linear: 500 µs → 0°, 1500 µs → 90°, 2500 µs → 180° — about 11.1 µs per degree. An angle beyond 180° is outside the servo window; a full turn is not a hobby servo's job.",
      },
    },
    {
      id: "rb-actuators-q3",
      conceptId: "rb-actuators",
      type: "mcq",
      prompt: {
        ar: "لماذا يُعدّ الستيبر دقيق الموضع وهو بلا أي حساس؟",
        en: "Why is a stepper position-precise even with no sensor at all?",
      },
      options: {
        ar: [
          "لأن كل نبضة تحرّكه خطوة ميكانيكية ثابتة 1.8°؛ من يعدّ النبضات يملك الموضع",
          "لأن مقاومة متغيرة داخلية تقرأ زاويته لحظة بلحظة — تلك صفة السيرفو لا الستيبر",
          "لأنه يدور ببطء كي يقيس نفسه أثناء الحركة — لا يقيس: يتحرك خطوات ثابتة أو لا يتحرك",
          "لأن حاملًا زائدًا يعيده تلقائيًا إلى آخر خطوة صحيحة — الحمل الزائد يُفقد خطوة ويكذّب العدّ",
        ],
        en: [
          "Every pulse advances it a fixed mechanical step of 1.8°; whoever counts the pulses owns the position",
          "An internal potentiometer reads its angle moment by moment — that is a servo's trait, not a stepper's",
          "It spins slowly to measure itself while moving — it measures nothing: it moves in fixed steps or not at all",
          "An overload pulls it back to the last correct step automatically — overload loses a step and the count starts lying",
        ],
      },
            wrongWhy: {
        ar: ["", "المقاومة المتغيرة للسيرفو، وليس للستيبر، فالستيبر يعتمد على العدّ وليس القياس.", "الستيبر لا يقيس أثناء الحركة، بل يتحرك خطوات ثابتة أو لا يتحرك إطلاقًا.", "الحمل الزائد لا يعيد الستيبر إلى آخر خطوة، بل يفقد خطوة فيكذب العدّ."],
        en: ["", "The variable resistor is for the servo, not the stepper; the stepper relies on counting, not measurement.", "The stepper does not measure while moving; it moves in fixed steps or not at all.", "An overload doesn't return the stepper to the last step; it loses a step, making the count lie."],
      },
correctIndex: 0,
      explanation: {
        ar: "الدقة هنا هندسة لا قياس: الخطوة 1.8° ثابتة (200 نبضة = 360°)، فالعدّ يعرف الموضع مفتوح الحلقة. المقاومة المتغيرة للسيرفو، والحمل الزائد يفقد خطوات فيكذب العدّ.",
        en: "The precision is geometry, not measurement: the 1.8° step is fixed (200 pulses = 360°), so counting knows the position open-loop. The potentiometer belongs to the servo — and an overload loses steps, making the count lie.",
      },
    },
    {
      id: "rb-actuators-q4",
      conceptId: "rb-actuators",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة أمر الزاوية داخل سيرفو حتى يقف عند هدفه:",
        en: "Order the journey of an angle command inside a servo until it stands at its target:",
      },
      items: {
        ar: [
          "تصل نبضة عرضها 1500 µs داخل إطار 20 ms",
          "دائرة السيرفو تفكّ العرض: 1500 µs تعني 90°",
          "المحرك الداخلي يدور نحو الهدف",
          "المقاومة المتغيرة تقرأ الزاوية فيقف عند 90° ويحرسها",
        ],
        en: [
          "A pulse of 1500 µs arrives inside a 20 ms frame",
          "The servo's circuit decodes the width: 1500 µs means 90°",
          "The internal motor turns toward the target",
          "The potentiometer reads the angle, and the shaft stands at 90° and guards it",
        ],
      },
      explanation: {
        ar: "النبضة تصل فيُفكّ عرضها إلى زاوية هدف، فيدور المحرك الداخلي، والمقاومة المتغيرة تُغلق الحلقة بتقرير الموضع الفعلي حتى يقف عند 90° — التغذية الراجعة هي ما يجعل السيرفو سيرفو.",
        en: "The pulse arrives, its width decodes into a target angle, the internal motor turns, and the potentiometer closes the loop by reporting the true position until the shaft stands at 90° — feedback is what makes a servo a servo.",
      },
    },
    {
      id: "rb-actuators-q5",
      conceptId: "rb-actuators",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بدوره في لغات الإشارة:",
        en: "Match each term to its role in the signal languages:",
      },
      pairs: {
        ar: [
          { term: "PWM", def: "موجة مربعة بدورة 2 ms تقصّ الجهد؛ زمن بقائها مرتفعة هو أمر السرعة" },
          { term: "واجب التشغيل", def: "نسبة التشغيل من كل دورة؛ 60% تعطي ω = 7.2 rad/s لأن السرعة duty × 12" },
          { term: "السيرفو", def: "نبضة 500–2500 µs داخل إطار 20 ms ترسم 0–180°، ومقاومة متغيرة تغلق الحلقة" },
          { term: "الستيبر", def: "200 نبضة بواقع 1.8° تكمل دورة 360°؛ عدّ النبضات مفتوح الحلقة هو الموضع" },
        ],
        en: [
          { term: "PWM", def: "A square wave of 2 ms period chopping the voltage; its HIGH time is the speed command" },
          { term: "Duty", def: "The ON fraction of each cycle; 60% gives ω = 7.2 rad/s because speed = duty × 12" },
          { term: "Servo", def: "A 500–2500 µs pulse inside a 20 ms frame mapping 0–180°, with a potentiometer closing the loop" },
          { term: "Stepper", def: "200 pulses at 1.8° each complete a 360° turn; open-loop pulse counting is the position" },
        ],
      },
      explanation: {
        ar: "الخلط الشائع: PWM هي الموجة وduty نسبتها، والسيرفو يُقاس بعرض نبضة واحدة لا بموجة، والستيبر وحدة دقته الخطوة 1.8° لا أي قياس. ثلاث لغات لثلاث شخصيات حركة.",
        en: "The confusions: PWM is the wave and duty its fraction, a servo reads one pulse's width not a wave, and the stepper's unit of precision is the fixed 1.8° step, never a measurement. Three languages for three motion personalities.",
      },
    },
  ],

  /* ---------------- rb-sensors ---------------- */
  "rb-sensors": [
    {
      id: "rb-sensors-q1",
      conceptId: "rb-sensors",
      type: "mcq",
      prompt: {
        ar: "في مشهد الممر: أي تصنيف صحيح لعائلتَي الحواس الخمس على الروبوت؟",
        en: "In the corridor scene: which classification of the rover's five senses into two families is correct?",
      },
      options: {
        ar: [
          "داخلي الحسّ: المُشفِّر والـIMU — خارجي الحسّ: الليدار والألتراسونيك والكاميرا",
          "داخلي الحسّ: الكاميرا والمُشفِّر — خارجي الحسّ: الـIMU والليدار والألتراسونيك",
          "الحواس الخمس كلها خارجية لأنها تقيس رحلة نحو جدار خارجي",
          "العائلة تتغير بالسرعة: القراءات البطيئة داخلية والسريعة خارجية",
        ],
        en: [
          "Proprioceptive: the encoder and IMU — exteroceptive: the lidar, ultrasonic and camera",
          "Proprioceptive: the camera and encoder — exteroceptive: the IMU, lidar and ultrasonic",
          "All five senses are external because they measure a ride toward an outside wall",
          "The family changes with speed: slow readings are internal and fast ones external",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "التصنيف يتبع ما تقرأه الحساسة: الـIMU يقرأ اتجاه الجسد ذاته فداخلي، والكاميرا ترصد العالم أمام الروبوت فخارجية.",
        "وجه الرحلة لا يُعرِّف العائلة: المُشفِّر يعدّ نقرات العجلة من داخل الجسد وإن كان الطريق نحو جدار.",
        "بطء القراءة أو سرعتها ليس معيارًا للعائلة: العائلة تُعرف بما تقيسه الحاسة — الجسد نفسه أو العالم أمام الروبوت.",
        ],
        en: [
        "",
        "The classification follows what a sense reads: the IMU reads the body's own heading — internal; the camera watches the world ahead of the rover — external.",
        "The ride's heading does not define the family: the encoder counts wheel ticks from inside the body even when the road leads to a wall.",
        "A slow or fast reading is no criterion for the family: the family is set by what the sense measures — the body itself or the world ahead.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المُشفِّر يعدّ نقرات العجلة والـIMU يقرأ الاتجاه: كلاهما يقرأ الجسد نفسه — داخلي. الليدار والألتراسونيك والكاميرا تقيس العالم أمام الروبوت — خارجي. العائلة صفة الحاسة لا صفة الرحلة ولا سرعتها.",
        en: "The encoder counts wheel ticks and the IMU reads heading: both read the body itself — proprioceptive. Lidar, ultrasonic and camera measure the world ahead — exteroceptive. The family belongs to the sense, not to the ride or its speed.",
      },
    },
    {
      id: "rb-sensors-q2",
      conceptId: "rb-sensors",
      type: "mcq",
      prompt: {
        ar: "«اقرأ الصورة»: لقطة مجمدة من خطوة المُشفِّر — بطاقة جانبية فيها عجلة نصف قطرها 0.06 م عليها 12 نقرة وسهم يدور، عدّاد نقرات يصعد في سجل صغير، وقراءتان v = 0.30 م/ث و s تنمو مع الزمن، بينما يتقدم الروبوت نحو جدار خافت في الخلفية. أي قراءة تصف البطاقة كما هي؟",
        en: "\u00abRead the picture\u00bb: a frozen frame from the encoder step — a side card holding a 0.06 m wheel with 12 ticks and a spinning arrow, a tick counter climbing in a small register, two readings v = 0.30 m/s and s growing with time, while the rover advances toward a faint wall behind. Which reading describes the card as it is?",
      },
      options: {
        ar: [
          "النقرات تُترجم دورانًا إلى مسافة: كل لفة ≈ 0.377 م فتنمو s بلا أن ترى العجلة الجدار — هذا إحساس داخلي",
          "العجلة ترى الجدار فتوقف العدّ عند مسافة أمان",
          "النقرات صور للحركة تُقارن بجدار مرجعي خارجي",
          "العدّاد يقيس زمن الرحلة لا مسافتها",
        ],
        en: [
          "Ticks translate rotation into distance: one revolution ≈ 0.377 m so s grows without the wheel ever seeing the wall — an internal sense",
          "The wheel sees the wall and stops counting at a safe distance",
          "The ticks are motion images compared against an external reference wall",
          "The counter measures the ride's time, not its distance",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "العدّاد لا يعرف بجدار ولا يوقفه شيء: النقرات تنمو مع دوران العجلة وحده، ولهذا ينزلق العدّ على أرض مبللة.",
        "البطاقة فيها 12 نقرة للفة تكفي وحدها لترجمة الدوران إلى مسافة — فلا جدار مرجعي خارجي يدخل في العدّ.",
        "ما يصعد في السجل مسافة لا زمن: كل لفة تضيف 2π×0.06 ≈ 0.377 م إلى العدّ.",
        ],
        en: [
        "",
        "The counter knows nothing of a wall and nothing halts it: ticks grow from the wheel's rotation alone — that is why the count slides on a wet floor.",
        "The card holds 12 ticks per revolution, enough on their own to turn rotation into distance — no external reference wall enters the count.",
        "What climbs in the register is distance, not time: each revolution adds 2π×0.06 ≈ 0.377 m to the count.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "العدّاد داخلي خالص: 12 نقرة للفة واللفة 2π×0.06 ≈ 0.377 م، فينمو s من الدوران وحده دون أي قياس خارجي. العجلة لا ترى شيئًا — ولهذا ينزلق عدّها على أرض مبللة — ولا تُقارن النقرات بجدار مرجعي ولا تقيس الزمن.",
        en: "Purely internal: 12 ticks per revolution, one revolution 2π×0.06 ≈ 0.377 m — s grows from rotation alone with no external measurement. The wheel sees nothing (its count slides on a wet floor), and ticks are never timed nor wall-referenced.",
      },
    },
    {
      id: "rb-sensors-q3",
      conceptId: "rb-sensors",
      type: "mcq",
      prompt: {
        ar: "«اقرأ الصورة»: لقطة مجمدة من خطوة الليدار — الروبوت واقف والجدار على 0.40 م، ورسم جانبي فيه 20 نقطة مبعثرة حول خط حقيقي أفقي عند 0.40 م وخط متوسط قربه، والقراءة «المتوسط ± التشتت». أي قراءة تصف اللقطة كما هي؟",
        en: "\u00abRead the picture\u00bb: a frozen frame from the lidar step — the rover stopped with the wall 0.40 m away, and a side plot of 20 dots scattered around a horizontal true line at 0.40 m with a mean line near it, the reading «mean ± spread». Which reading describes the frame as it is?",
      },
      options: {
        ar: [
          "القياس الواحد نصف حقيقة: النقاط توزيع تشتت حول 0.40 م والمتوسط هو التقدير الجيد — والتشتت جزء من القراءة",
          "الخط الحقيقي هو أكثر النقاط تكرارًا والنقاط البعيدة أخطاء تُحذف",
          "التشتت دليل عطل في الليدار فيجب استبداله بحساسة أدق",
          "المتوسط أضل من القياس الأول لأنه يراكم الأخطاء",
        ],
        en: [
          "One measurement is half a truth: the dots are a scatter around 0.40 m and the mean is the good estimate — the spread is part of the reading",
          "The true line is the most repeated dot and the far-off dots are errors to be pruned",
          "The scatter proves the lidar is faulty and must be swapped for a finer sensor",
          "The mean misleads more than the first reading because it accumulates errors",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "التصويت ليس طريقة الخط الحقيقي: الهندسة تضعه عند 0.40 م، والنقاط العشرون تبقى كلها بلا حذف.",
        "لا عطل ولا تبديل: التشتت المرسوم حول الخط الحقيقي جزء أصيل من قراءة «المتوسط ± التشتت»، لا خللًا في الليدار.",
        "المتوسط لا يراكم أخطاء: تجميعه للقياسات العشرين يهدّئ العشوائية فيقرّب التقدير من الخط الحقيقي.",
        ],
        en: [
        "",
        "Voting is not how the true line is set: geometry places it at 0.40 m, and all twenty dots stay on the plot, nothing pruned.",
        "No fault and no swap: the plotted spread around the true line is built into the «mean ± spread» reading, not a defect in the lidar.",
        "The mean accumulates no errors: pooling the twenty measurements calms the randomness and pulls the estimate toward the true line.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "عشرون قياسًا حول 0.40 م بمتوسط يستقر قرب الخط الحقيقي وتشتت بضعة أعشار من السنتيمتر: التشتت جزء من القراءة لا عطل. الخط الحقيقي معروف من الهندسة لا من التصويت، ولا شيء يُحذف، والمتوسط أفضل من قياس واحد لأنه يهدّئ العشوائية.",
        en: "Twenty measurements around 0.40 m with a mean settling near the true line: the spread is part of the reading, not a fault. The true line is known from geometry, not by voting; nothing is pruned; the mean beats one reading by calming noise.",
      },
    },
    {
      id: "rb-sensors-q4",
      conceptId: "rb-sensors",
      type: "ordering",
      prompt: {
        ar: "رتّبوا أحداث الرحلة كما تجري في المشهد:",
        en: "Order the ride's events as they unfold in the scene:",
      },
      items: {
        ar: [
          "عند الانطلاق: الليدار يقرأ الجدار على 1.60 م والألتراسونيك صامت خارج مداه",
          "أثناء السير: عدّاد النقرات يملأ وs تنمو 0.30 م كل ثانية والـIMU يتمايل ±8°",
          "بعد 0.84 م من السير: المعلم يخرج من مجال الرؤية فيعود عدّ الكاميرا صفرًا",
          "قرب التوقف: يدخل الجدار مدى الألتراسونيك فيقرأ 40 سم عند الفجوة 0.40 م",
          "عند التوقف: عشرون قياسًا للليدار تتوزع حول الخط الحقيقي والمتوسط يستقر",
        ],
        en: [
          "At the start: the lidar reads the wall at 1.60 m and the ultrasonic is silent beyond its reach",
          "While driving: the tick counter fills, s grows 0.30 m each second and the IMU sways ±8°",
          "After 0.84 m of driving: the landmark leaves the field of view and the camera count returns to zero",
          "Near the stop: the wall enters the ultrasonic's reach and it reads 40 cm at the 0.40 m gap",
          "At the stop: twenty lidar measurements scatter around the true line and the mean settles",
        ],
      },
      explanation: {
        ar: "التسلسل الحقيقي للرحلة: قراءة بعيدة، عدّ داخلي أثناء الحركة، خروج المعلم من المخروط بعد 0.84 م، دخول الجدار مدى الألتراسونيك عند 0.60 م، ثم التشتت عند التوقف — كل حدث يسبق الذي يليه بالهندسة نفسها.",
        en: "The ride's true sequence: a far reading, internal counting during motion, the landmark leaving the wedge after 0.84 m, the wall entering the ultrasonic reach at 0.60 m, then the stop's scatter — every step follows from the same geometry.",
      },
    },
    {
      id: "rb-sensors-q5",
      conceptId: "rb-sensors",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "داخلي الحسّ", def: "حواس تقيس الروبوت نفسه: نقرات العجلة وزاوية الاتجاه" },
          { term: "خارجي الحسّ", def: "حواس تقيس العالم من حول الروبوت: المسافة والصورة والمحيط" },
          { term: "المُشفِّر", def: "عدّاد نقرات على العجلة: 12 نقرة للفة واللفة ≈ 0.377 م" },
          { term: "IMU", def: "يقرأ الاتجاه والتسارع: هنا تمايل بين −8° و+8° كل ثانية" },
          { term: "مخروط الألتراسونيك", def: "شعاع صوتي 20° بمدى 0.60 م يقرأ أقرب عقبة بالسنتيمتر الخشن" },
          { term: "مجال الرؤية", def: "زاوية ما تراه الكاميرا — 60° هنا: ما يخرج من المخروط لا يُعدّ" },
        ],
        en: [
          { term: "Proprioceptive", def: "Senses measuring the rover itself: wheel ticks and heading angle" },
          { term: "Exteroceptive", def: "Senses measuring the world around the rover: distance, image, surroundings" },
          { term: "Encoder", def: "A tick counter on the wheel: 12 ticks per revolution, one revolution ≈ 0.377 m" },
          { term: "IMU", def: "Reads orientation and acceleration: here a sway between −8° and +8° every second" },
          { term: "Ultrasonic cone", def: "A 20° sound cone with a 0.60 m reach reading the nearest obstacle in coarse centimetres" },
          { term: "FOV", def: "The angle the camera sees — 60° here: whatever leaves the wedge goes uncounted" },
        ],
      },
      explanation: {
        ar: "المصطلحات الستة قصة الممر: عائلتان تقسمان الحواس، وعدّاد داخلي، وميزان اتجاه، ومخروط صوتي قصير، ومخروط بصري واسع — كل واحد يجيب عن سؤال مختلف عن الجدار نفسه.",
        en: "The six terms are the corridor's story: two families splitting the senses, an internal counter, a heading balance, a short sound cone, and a wide visual wedge — each answering a different question about the very same wall.",
      },
    },
  ],

  /* ---------------- rb-pid ---------------- */
  "rb-pid": [
    {
      id: "rb-pid-q1",
      conceptId: "rb-pid",
      type: "mcq",
      prompt: {
        ar: "في حلقة التحكم المغلقة، ما «الخطأ» الذي يعيش عليه المتحكم؟",
        en: "In a closed control loop, what is the «error» the controller lives on?",
      },
      options: {
        ar: [
          "الفريق اللحظي بين القيمة المطلوبة والقيمة المقيسة",
          "سرعة دوران المحرك في تلك اللحظة",
          "عدد الحساسات المتصلة بالمتحكم",
          "الزمن الذي يأخذه النظام للاستقرار",
        ],
        en: [
          "The instantaneous gap between the setpoint and the measured value",
          "The motor's spin speed at that instant",
          "The number of sensors wired to the controller",
          "The time the system takes to settle",
        ],
      },
            wrongWhy: {
        ar: ["", "المتحكم لا يتحكم في سرعة المحرك بل في الفرق بين القيمتين.", "عدد الحساسات ليس له علاقة بالخطأ الذي يعيش عليه المتحكم.", "زمن الاستقرار نتيجة للتحكم وليس الخطأ الذي يعيش عليه المتحكم."],
        en: ["", "The controller controls the error, not the motor speed.", "Sensor count doesn't affect the controller's error signal.", "Settling time is a result, not the controller's error."],
      },
correctIndex: 0,
      explanation: {
        ar: "المتحكم لا يرى العالم؛ يرى رقمًا واحدًا: الفرق بين ما أريد وما أقيسه. كل قراره مشتق من هذا الرقم وحده.",
        en: "The controller cannot see the world; it sees one number: the gap between what is wanted and what is measured. Every decision derives from that number alone.",
      },
    },
    {
      id: "rb-pid-q2",
      conceptId: "rb-pid",
      type: "mcq",
      prompt: {
        ar: "أي مصحّح في PID يراكم خطأ الماضي الصغير الذي لا ينتهي ويمحو الانحراف الدائم؟",
        en: "Which PID term accumulates the small past error that never dies and wipes out permanent drift?",
      },
      options: {
        ar: [
          "التناسب P",
          "التكامل I",
          "الاشتقاق D",
          "لا يفعل ذلك أي منها؛ الحساس هو الذي يمحو الانحراف",
        ],
        en: [
          "The proportional term P",
          "The integral term I",
          "The derivative term D",
          "None of them; the sensor wipes the drift",
        ],
      },
            wrongWhy: {
        ar: ["P يعاقب الخطأ الحالي ولا يراكم أخطاء الماضي.", "", "D يستشعر سرعة تغير الخطأ ولا يراكم الأخطاء.", "الحساس يكتشف الخطأ لكنه لا يمحو الانحراف الدائم."],
        en: ["P punishes current error but doesn't accumulate past errors.", "", "D senses error change rate but doesn't accumulate errors.", "The sensor detects error but doesn't eliminate drift."],
      },
correctIndex: 1,
      explanation: {
        ar: "التكامل I يراكم ذكرى الأخطاء الصغيرة حتى يمحو خطأ الحالة المستقرة — ثمنه أنه يبطئ الاستقرار. أما P فيعاقب الخطأ الحالي، وD يستشعر سرعة تغيره.",
        en: "The integral I accumulates the memory of small errors until steady-state error is gone — priced in slower settling. P punishes the current error; D senses how fast it changes.",
      },
    },
    {
      id: "rb-pid-q3",
      conceptId: "rb-pid",
      type: "mcq",
      prompt: {
        ar: "زاد أحد المعاملات فصار الروبوت يتجاوز الهدف ويرتد حوله كسيارة على جليد — أي مصحّح يخمد هذا التذبذب؟",
        en: "One gain was raised and now the robot overshoots and rings around the target like a car on ice — which term damps this oscillation?",
      },
      options: {
        ar: [
          "زيادة P أكثر — قوة أكبر تعني ثباتًا أكبر",
          "زيادة I ليمحو الانحراف",
          "زيادة D — الاشتقاق يستشعر سرعة تغير الخطأ ويكبح قبل التجاوز",
          "لا مصحّح يفعل؛ الحل حساس أسرع فقط",
        ],
        en: [
          "More P — more force means more stability",
          "More I, so the drift is wiped out",
          "More D — the derivative senses how fast the error changes and brakes before overshoot",
          "No term does; only a faster sensor helps",
        ],
      },
            wrongWhy: {
        ar: ["زيادة P تزيد الاهتزاز لأنها تزيد القوة دون مكابح.", "I يبطئ الاستقرار ويمكن أن يزيد التذبذب إذا زاد.", "", "D هو المصحح الوحيد الذي يستشعر سرعة تغير الخطأ ويكبح."],
        en: ["More P increases oscillation as it adds force without braking.", "I slows settling and may increase oscillation if raised.", "", "D is the only term sensing error change rate and braking."],
      },
correctIndex: 2,
      explanation: {
        ar: "P القوي يمنح سرعة واهتزازًا معًا، وD هو المكبح الذي يهدّئ الرنين — وإن ضُخّم فسيضخّم الضجيج بدل أن يخمده. الضبط فن لا ورقة.",
        en: "Strong P buys speed and shaking together; D is the brake that calms the ringing — pushed too far, it amplifies noise instead. Tuning is craft, not paper.",
      },
    },
    {
      id: "rb-pid-q4",
      conceptId: "rb-pid",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة الحلقة المغلقة كما تجري في كل لحظة:",
        en: "Order the closed loop's cycle as it runs every instant:",
      },
      items: {
        ar: [
          "الحساس يقيس القيمة الحالية ويعيدها إلى المتحكم",
          "المتحكم يقارن المقيس بالمطلوب فيحسب الخطأ",
          "المتحكم يحسب أمر التصحيح ويأمر المشغّل",
          "المشغّل ينفّذ الحركة فيتغير النظام",
        ],
        en: [
          "The sensor measures the current value and feeds it back to the controller",
          "The controller compares measurement to setpoint and computes the error",
          "The controller computes the correction and commands the actuator",
          "The actuator executes the motion and the system changes",
        ],
      },
      explanation: {
        ar: "قِس، قارن بالمطلوب، صحّح، حرّك — ثم كرّر عشرات المرات في الثانية لكل مفصل وعجلة، كما تفعل ثلاجة بيتك بمنظمها المتواضع.",
        en: "Measure, compare with the target, correct, move — then repeat dozens of times per second for every joint and wheel, just as your fridge does with its humble regulator.",
      },
    },
    {
      id: "rb-pid-q5",
      conceptId: "rb-pid",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "القيمة المطلوبة", def: "الهدف الذي يريد النظام الوصول إليه والبقاء عنده" },
          { term: "الخطأ", def: "الفريق اللحظي بين القيمة المطلوبة والقيمة المقيسة" },
          { term: "التجاوز", def: "أن يعتدي النظام الهدف ثم يعود إليه — بصمة P قوي أو D ضعيف" },
          { term: "خطأ الحالة المستقرة", def: "فرق صغير يبقى للأبد ما لم يمحوه حد التكامل I" },
          { term: "الضبط", def: "اختيار معاملات P وI وD لكل روبوت حسب كتلته ومحركاته" },
        ],
        en: [
          { term: "Setpoint", def: "The target value the system should reach and hold" },
          { term: "Error", def: "The instantaneous gap between setpoint and measurement" },
          { term: "Overshoot", def: "Passing the target then swinging back — a strong-P or weak-D signature" },
          { term: "Steady-state error", def: "A small residual gap that lasts forever unless the I term wipes it" },
          { term: "Tuning", def: "Choosing P, I and D gains for each robot's mass and motors" },
        ],
      },
      explanation: {
        ar: "ثلاثة مصححات في وقت واحد: P يدفع بقوة الخطأ الحالي، وI يراكم ماضي الأخطاء الصغيرة، وD يتوقع مصير الخطأ ويكبح مبكرًا.",
        en: "Three correctors at once: P pushes by the current error, I accumulates the past of small errors, D predicts where the error is heading and brakes early.",
      },
    },
  ],

  /* ---------------- rb-fsm ---------------- */
  "rb-fsm": [
    {
      id: "rb-fsm-q1",
      conceptId: "rb-fsm",
      type: "mcq",
      prompt: {
        ar: "كم حالة يعيشها الروبوت في آلة الحالات في أي لحظة واحدة؟",
        en: "How many states does the robot occupy in a state machine at any single instant?",
      },
      options: {
        ar: [
          "كل الحالات دفعة واحدة بأدوار صغيرة",
          "حالة واحدة فقط — والبقية تنتظر أحداثها في صمت",
          "حالتان عند وقوع كل حدث",
          "بقدر عدد حساساته",
        ],
        en: [
          "All of them at once, each with a small role",
          "Exactly one — the rest wait silently for their events",
          "Two whenever an event fires",
          "As many as its sensors",
        ],
      },
            wrongWhy: {
        ar: ["الآلة تُشغّل حالة واحدة بالضبط في كل لحظة — البقية صامتة تنتظر أحداثها، لا أدوار متزامنة", "", "الحدث يقلب انتقالًا واحدًا فقط — حالتان لا تعيشان معًا أبدًا", "عدد الحالات يعتمد على التصميم وليس على عدد الحساسات"],
        en: ["The machine occupies exactly one state at any instant — the rest wait silently for their events, never roles in parallel", "", "An event flips exactly one transition — two states never coexist", "Number of states depends on design, not on sensor count"],
      },
correctIndex: 1,
      explanation: {
        ar: "قائمة أوضاع مسمّاة يعيش الروبوت واحدة منها فقط في كل لحظة، والانتقالات هي الأسهم المسموح بينها — خريطة يقفز فيها من جزيرة إلى جزيرة.",
        en: "A list of named modes of which the robot occupies exactly one at any instant, with transitions as the permitted arrows — a map it leaps across from island to island.",
      },
    },
    {
      id: "rb-fsm-q2",
      conceptId: "rb-fsm",
      type: "mcq",
      prompt: {
        ar: "ما «الحدث» الذي يقلب حالة الروبوت؟",
        en: "What is the «event» that flips a robot's state?",
      },
      options: {
        ar: [
          "اسم الحالة التي يعيشها الروبوت",
          "السهم المسموح من حالة إلى أخرى",
          "قراءة حساس، أو مؤقّت انتهى، أو أمر خارجي يصله",
          "سلوك الروبوت داخل الحالة الواحدة",
        ],
        en: [
          "The name of the state the robot lives in",
          "The permitted arrow from one state to another",
          "A sensor reading, an expired timer, or an external command reaching it",
          "The robot's behavior inside one state",
        ],
      },
            wrongWhy: {
        ar: ["اسم الحالة هو الموضع وليس المحفز للانتقال", "السهم هو الانتقال وليس الحدث الذي يسببه", "", "السلوك داخل الحالة هو نتيجة الحالة وليس محفزًا للتغيير"],
        en: ["State name is the position, not the trigger for transition", "Arrow represents transition, not the event that triggers it", "", "Behavior within a state is a result of being in that state, not a trigger"],
      },
correctIndex: 2,
      explanation: {
        ar: "الحدث ما يقلب الحالة: حساس رصد حاجزًا، أو مؤقّت نفد، أو أمر بدء مهمة. أما الانتقال فهي القفزة نفسها، والحالة هي الموضع المسمّى.",
        en: "An event is what flips the state: a sensor spotting an obstacle, a timer expiring, a mission-start command. The transition is the jump itself; the state is the named place.",
      },
    },
    {
      id: "rb-fsm-q3",
      conceptId: "rb-fsm",
      type: "mcq",
      prompt: {
        ar: "لماذا نفضّل خريطة الحالات على شرطية عملاقة متشعبة؟",
        en: "Why do we prefer the state-machine map over a giant nested conditional?",
      },
      options: {
        ar: [
          "لأنها تعمل بسرعة أكبر على المعالج",
          "لأنها حتمية: من الحالة نفسها والحدث نفسه ينتج الانتقال نفسه دائمًا — فتسهل القراءة والتصحيح",
          "لأنها تلغي الحاجة إلى الحساسات",
          "لأنها تجعل الروبوت يتنبأ بالمستقبل",
        ],
        en: [
          "Because it runs faster on the processor",
          "Because it is deterministic: the same state plus the same event always yields the same transition — easy to read and debug",
          "Because it removes the need for sensors",
          "Because it lets the robot predict the future",
        ],
      },
            wrongWhy: {
        ar: ["السرعة تعتمد على التنفيذ وليس على بنية الآلة", "", "الحساسات ضرورية لتحديد الأحداث التي تسبب الانتقالات", "الآلة لا تتنبأ بالمستقبل، فهي تستجيب للأحداث الحالية فقط"],
        en: ["Performance depends on implementation, not machine structure", "", "Sensors are necessary to detect events that cause transitions", "State machines don't predict future; they only respond to current events"],
      },
correctIndex: 1,
      explanation: {
        ar: "كل حالة تعرف خروجها المسموح والسلوك حتمي قابل للتصحيح — بعكس الشرطية العملاقة التي تختنق في أعشاشها. والروبوت لا يندم على الماضي ولا يتوقع المستقبل.",
        en: "Every state knows its permitted exit and behavior stays predictable and debuggable — unlike a giant if/else nest that chokes on itself. The robot neither mourns the past nor predicts the future.",
      },
    },
    {
      id: "rb-fsm-q4",
      conceptId: "rb-fsm",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خريطة روبوت الدورية كما يعيشها في لقاء عائق واحد:",
        en: "Order the patrol robot's map as it lives it through one obstacle encounter:",
      },
      items: {
        ar: [
          "خامل: ينتظر أمرًا حتى يصل حدث بدء المهمة",
          "دورية: يمضي في مساره ويفحص حساساته",
          "حاجز مرصود: حساس المسافة رأى عقبة",
          "تفادي: ينحرف حتى يصفو الطريق",
          "استئناف: يلتقط مساره من جديد",
        ],
        en: [
          "Idle: waiting for a command until the mission-start event lands",
          "Patrol: advancing along its route while checking its sensors",
          "Obstacle-detected: the distance sensor has seen an obstacle",
          "Avoid: swerving until the path clears",
          "Resume: picking its route back up",
        ],
      },
      explanation: {
        ar: "من «استئناف» يعود إلى «دورية»، وحين تكتمل المهمة يحمله حدث انتهاء المهمة إلى «خامل» — دورة مغلقة بلا سطر واحد يدير كل شيء.",
        en: "From «resume» it returns to «patrol», and when the mission completes the mission-complete event carries it back to «idle» — a closed cycle with no single line running everything.",
      },
    },
    {
      id: "rb-fsm-q5",
      conceptId: "rb-fsm",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "الحالة", def: "وضع واحد مسمّى يعيشه الروبوت الآن، له سلوكه وخروجه المسموح" },
          { term: "الحدث", def: "ما يقلب الحالة: قراءة حساس، أو مؤقّت انتهى، أو أمر خارجي" },
          { term: "الانتقال", def: "القفزة من حالة إلى أخرى عند وقوع حدث — السهم المسموح" },
          { term: "FSM", def: "الخريطة الكاملة: حالات محدودة وانتقالات معروفة، وواحدة نشطة في كل لحظة" },
          { term: "الحتمية", def: "من الحالة نفسها والحدث نفسه ينتج الانتقال نفسه دائمًا" },
        ],
        en: [
          { term: "State", def: "One named mode the robot occupies now, with its own behavior and permitted exits" },
          { term: "Event", def: "What flips the state: a sensor reading, an expired timer, or an external command" },
          { term: "Transition", def: "The jump from one state to another when an event fires — the permitted arrow" },
          { term: "FSM", def: "The complete map: finitely many states with known transitions, exactly one active at any moment" },
          { term: "Determinism", def: "The same state plus the same event always yields the same transition" },
        ],
      },
      explanation: {
        ar: "أول معمارية سلوك حقيقية — بروكس المتطفلة — بُنيت من شبكات آلات حالة صغيرة، والصناعة اليوم تتجه إلى أشجار السلوك الأكثر تفاعلية ونمطية.",
        en: "The first real behavior architecture — Brooks' subsumption — was built from networks of small state machines, and today's industry leans toward more reactive, modular behavior trees.",
      },
    },
  ],

  /* ---------------- rb-frames ---------------- */
  "rb-frames": [
    {
      id: "rb-frames-q1",
      conceptId: "rb-frames",
      type: "mcq",
      prompt: {
        ar: "أدرنا الكاميرا في مكانها والكرة لم تتحرك سنتيمترًا في الغرفة — ماذا تغيّر؟",
        en: "We rotated the camera in place while the ball did not move a centimeter in the room — what changed?",
      },
      options: {
        ar: [
          "مكان الكرة الحقيقي في العالم",
          "أرقام الكرة في إطار الكاميرا فقط — الأرقام تعيش في الإطار والحقيقة في العالم",
          "الإطار العالمي كله",
          "لا شيء على الإطلاق",
        ],
        en: [
          "The ball's real place in the world",
          "Only the ball's numbers in the camera frame — the numbers live in the frame, the truth in the world",
          "The whole world frame",
          "Nothing at all",
        ],
      },
            wrongWhy: {
        ar: ["مكان الكرة في الغرفة ثابت لم يتحرك — ما قفز هو رقمها داخل إطار الكاميرا الدائر", "", "الإطار العالمي ثابت، لم يتغير بتغيير موضع الكاميرا فقط.", "شيء تغير بالضبط، وهو مواقع الكائنات في إطار الكاميرا."],
        en: ["The ball's spot in the room never moved — what leapt is its number inside the camera's turning frame", "", "The world frame is fixed; it didn't change with the camera's position change only.", "Something did change: the positions of objects in the camera's frame."],
      },
correctIndex: 1,
      explanation: {
        ar: "كل قياس جواب عن سؤال «بِنسبة إلى مَن؟»؛ حين تدور الكاميرا تدور منظومة محاورها فتقفز أرقام الكرة في إطارها بينما مكانها في الغرفة ثابت.",
        en: "Every measurement answers «relative to whom?»; when the camera turns, its axis rig turns with it, so the ball's numbers in its frame leap while its spot in the room stays put.",
      },
    },
    {
      id: "rb-frames-q2",
      conceptId: "rb-frames",
      type: "mcq",
      prompt: {
        ar: "ما سرّ التحويل بين إطارين — ممّ يتكوّن؟",
        en: "What is the secret of a transform between two frames — what is it made of?",
      },
      options: {
        ar: [
          "مسافة تُترجم وزاوية تُدير — لا أكثر",
          "سرعة وتسارع",
          "صورة من الكاميرا وخريطة من الليدار",
          "قوة وعزم دوران",
        ],
        en: [
          "A distance that translates plus an angle that rotates — nothing more",
          "Speed and acceleration",
          "A camera image and a lidar map",
          "Force and torque",
        ],
      },
            wrongWhy: {
        ar: ["", "التحويل لا يتعلق بالسرعة أو التسارع، بل بالموقع والزاوية.", "التحويل لا يعتمد على بيانات الكاميرا أو الليدار، بل على العلاقة الهندسية.", "التحويل يتعلق بالموقع والزاوية، وليس بالقوى أو العزوم."],
        en: ["", "Transforms relate to position and angle, not speed or acceleration.", "Transforms depend on geometric relationships, not camera or lidar data.", "Transforms concern position and angle, not forces or torques."],
      },
correctIndex: 0,
      explanation: {
        ar: "التحويل علاقة واحدة بين إطارين: إزاحة تقرّب الأطر وزاوية توازح الميل — احفظها وصار بإمكانك ترجمة أي نقطة بين الإطارين.",
        en: "A transform is one relationship between two frames: a translation closing the gap and a rotation squaring the tilt — memorize it and you can convert any point between them.",
      },
    },
    {
      id: "rb-frames-q3",
      conceptId: "rb-frames",
      type: "mcq",
      prompt: {
        ar: "كيف يجيب الروبوت عن «أين الكرة بالنسبة للعالم؟» من دون حساب جديد؟",
        en: "How does the robot answer «where is the ball relative to the world?» with no new calculation?",
      },
      options: {
        ar: [
          "يقيس الكرة بحساس جديد في كل مرة",
          "يحفظ تحويلًا لكل زوج إطارين ممكن",
          "يمشي على شجرة التحويلات: من العالم إلى القاعدة إلى الكاميرا إلى الكرة، جامعًا التحويلات على الطريق",
          "يسأل الكاميرا عن رقم عالمي واحد صحيح",
        ],
        en: [
          "It re-measures the ball with a fresh sensor each time",
          "It memorizes a transform for every possible pair of frames",
          "It walks the transform tree: world to base to camera to ball, collecting transforms along the way",
          "It asks the camera for one global correct number",
        ],
      },
            wrongWhy: {
        ar: ["لا يحتاج الروبوت لقياس جديد، بل يعتمد على التحويلات المحفوظة.", "لا يحفظ كل التحويلات الممكنة، بل يبنيها عند الحاجة.", "", "الكاميرا لا تعطي أرقامًا عالمية، بل تعطي أرقامًا في إطارها فقط."],
        en: ["The robot doesn't need new measurements; it relies on stored transforms.", "It doesn't memorize all possible transforms; it builds them as needed.", "", "Cameras don't provide global numbers; they give numbers in their frame only."],
      },
correctIndex: 2,
      explanation: {
        ar: "لا نحفظ تحويلًا لكل زوج؛ تكفي الشجرة: كل عقدة إطار وكل فرع تحويل، وسؤال «أين؟» يُجاب بالمشي على الفروع وجمع التحويلات.",
        en: "No transform is memorized per pair; the tree suffices: every node a frame, every branch a transform — any «where?» is answered by walking the branches and collecting transforms.",
      },
    },
    {
      id: "rb-frames-q4",
      conceptId: "rb-frames",
      type: "ordering",
      prompt: {
        ar: "رتّبوا مشية شجرة التحويلات للإجابة عن سؤال: أين الكرة بالنسبة للعالم؟",
        en: "Order the transform-tree walk answering: where is the ball relative to the world?",
      },
      items: {
        ar: [
          "الإطار العالمي: الأرضية الثابتة التي اتفق عليها الجميع",
          "إطار القاعدة: يركب جسم الروبوت ويتحرك معه",
          "إطار الكاميرا: سهامه تسافر معها وتدور معها",
          "الكرة: تُجمع التحويلات على طول الفروع حتى نصل إليها",
        ],
        en: [
          "The world frame: the fixed floor everyone agrees on",
          "The base frame: mounted on the robot's body, moving with it",
          "The camera frame: its arrows travel and turn with the camera",
          "The ball: transforms are collected along the branches until it is reached",
        ],
      },
      explanation: {
        ar: "من العالم إلى القاعدة إلى الكاميرا إلى الكرة — مشيئة على الشجرة تجيب عن كل «أين؟» من دون حساب جديد.",
        en: "World to base to camera to ball — a walk on the tree answers every «where?» with no fresh calculation.",
      },
    },
    {
      id: "rb-frames-q5",
      conceptId: "rb-frames",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "الإطار المرجعي", def: "منظومة محاور تُقاس بها المواضع؛ كل قياس لا معنى له خارج إطار" },
          { term: "التحويل", def: "العلاقة بين إطارين: إزاحة تُترجم ودوران يُدير" },
          { term: "الإطار العالمي", def: "الإطار الثابت الذي اتفق عليه الجميع — مثله أرض الغرفة" },
          { term: "إطار القاعدة", def: "الإطار المركّب على جسم الروبوت يتحرك معه أينما ذهب" },
          { term: "شجرة التحويلات", def: "الشجرة التي تحفظ كل الأطر والتحويلات، ويُجاب عن «أين X بالنسبة إلى Y؟» بالمشي عليها" },
        ],
        en: [
          { term: "Frame", def: "An axis system positions are measured in; every measurement is meaningless outside a frame" },
          { term: "Transform", def: "The relationship between two frames: a translation plus a rotation" },
          { term: "World frame", def: "The fixed frame everyone agrees on — like the floor of the room" },
          { term: "Base frame", def: "The frame mounted on the robot's body, moving with it wherever it goes" },
          { term: "TF tree", def: "The tree storing all frames and transforms; where is X relative to Y? is answered by walking it" },
        ],
      },
      explanation: {
        ar: "النقطة واحدة أما أرقامها فتتبدل مع كل إطار — ومن يفهم شجرة التحويلات يفهم كيف يرى الروبوت.",
        en: "The point is single while its numbers change with every frame — and whoever understands the transform tree understands how a robot sees.",
      },
    },
  ],

  /* ---------------- rb-kinematics ---------------- */
  "rb-kinematics": [
    {
      id: "rb-kinematics-q1",
      conceptId: "rb-kinematics",
      type: "mcq",
      prompt: {
        ar: "ما التي تُعدّ درجة حرية واحدة في الذراع الروبوتية؟",
        en: "What counts as one degree of freedom in a robot arm?",
      },
      options: {
        ar: [
          "كل وصلة صلبة تضيف طولًا",
          "حركة مستقلة واحدة يستطيع الذراع أداءها — بعدد المفاصل المستقلة",
          "عرض نطاق الوصول بالمتر",
          "عدد المحركات مهما كانت متزامنة",
        ],
        en: [
          "Every stiff link that adds length",
          "One independent motion the arm can perform — counted by the independent joints",
          "The workspace width in meters",
          "The number of motors however synchronized",
        ],
      },
      wrongWhy: {
        ar: [
        "الطول الزائد يُطيل النطاق فقط؛ درجة الحرية قوس حركة، والوصلة الصلبة لا تصنع قوسًا.",
        "",
        "مدى الوصول يصف النطاق لا الحركة المستقلة؛ جمّدوا كل شيء وحرّكوا مفصلًا واحدًا فقوس واحد.",
        "التزامنٌ يجعل من محرّكين حركةً واحدة؛ درجة الحرية تُحسب عند المفصل المستقل وحده.",
        ],
        en: [
        "Extra length only lengthens the reach: a degree of freedom is an arc of motion, and a stiff link draws none.",
        "",
        "Reach describes the workspace, not independent motion: freeze everything and move one joint — one arc.",
        "Synchronization makes two motors one motion: a degree of freedom is counted at an independent joint alone.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "عدد الحركات المستقلة هو درجات الحرية: جمّدوا كل شيء وحرّكوا مفصلًا واحدًا فقوس واحد — والوصلات الصلبة تطيل النطاق ولا تضيف حركة.",
        en: "Degrees of freedom are the count of independent motions: freeze everything and move one joint — one arc. Stiff links widen the workspace but add no motion.",
      },
    },
    {
      id: "rb-kinematics-q2",
      conceptId: "rb-kinematics",
      type: "mcq",
      prompt: {
        ar: "في الحركة الأمامية، ماذا يدخل وماذا يخرج؟",
        en: "In forward kinematics, what goes in and what comes out?",
      },
      options: {
        ar: [
          "موضع الهدف يدخل والزوايا تخرج",
          "زوايا المفاصل تدخل وموضع الطرف يخرج — بجواب وحيد حتمي",
          "صورة الكاميرا تدخل والزوايا تخرج",
          "لا شيء يدخل؛ إنها حساس يقيس الموضع مباشرة",
        ],
        en: [
          "The target's position goes in and the angles come out",
          "Joint angles go in and the tip position comes out — one certain answer",
          "The camera image goes in and the angles come out",
          "Nothing goes in; it is a sensor measuring position directly",
        ],
      },
      wrongWhy: {
        ar: [
        "الهدف أمرٌ تطلبه أنتم لا مدخلٌ معطى؛ الحركة الأمامية تبدأ من مجموعة الزوايا وتُخرج موضع الطرف.",
        "",
        "صورة لا مكان لها في الحساب: الحساب كله ضربٌ وتجميعٌ لعلاقات مثلثية تبدأ من الزوايا.",
        "الموضع يُحسب ولا يُقاس؛ ضربٌ وتجميعٌ لعلاقات مثلثية لا يبدأ إلا من زوايا مدخلة.",
        ],
        en: [
        "The target is something you request, not a given input: forward kinematics starts from the set of angles and outputs the tip position.",
        "",
        "An image has no place in the computation: the whole work is multiplying and summing trig relations that start from the angles.",
        "The position is computed, not measured: multiplying and summing trig relations starts only from angles fed in.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "لا هدفًا تطلبونه ولا قرارًا تتخذه الحاسبة: ضربٌ وتجميعٌ لعلاقات مثلثية، وجواب وحيد لكل مجموعة زوايا لا يختلف مهما أعدتم السؤال — لهذا هي السهلة.",
        en: "No target you request, no decision the calculator makes: a chain of trigonometric relations with one certain answer per set of angles, never varying — that is why it is the easy one.",
      },
    },
    {
      id: "rb-kinematics-q3",
      conceptId: "rb-kinematics",
      type: "mcq",
      prompt: {
        ar: "لماذا تكتفي الأذرع الصناعية عادة بستة مفاصل؟",
        en: "Why do industrial arms usually settle at six joints?",
      },
      options: {
        ar: [
          "لأن ستة محركات أرخص من سبعة",
          "لأن اليد تحتاج ثلاثة أرقام لموضعها وثلاثة لاتجاهها — ست درجات تكفي تمامًا",
          "لأن أكثر من ستة يجعل الذراع أبطأ فقط",
          "لأن الإنسان ستة مفاصل لا سبعة",
        ],
        en: [
          "Because six motors are cheaper than seven",
          "Because a hand needs three numbers for its position and three for its orientation — six degrees suffice, precisely",
          "Because beyond six the arm only gets slower",
          "Because humans have six joints, not seven",
        ],
      },
      wrongWhy: {
        ar: [
        "السبب حاجة اليد لا ثمن المحركات: ثلاثة أرقام للموضع وثلاثة للاتجاه يكتملان عند ست درجات.",
        "",
        "ما بعد الستّ يضيف درجات بثمن حساب أثقل؛ القصة اكتمال موضع اليد واتجاهها عند ست، لا بطء الذراع.",
        "العدّ ينطلق من متطلبات اليد في الفضاء، لا من مقارنة بتشريح الإنسان.",
        ],
        en: [
        "The reason is the hand's need, not the price of motors: three numbers for position and three for orientation complete at six degrees.",
        "",
        "Beyond six, joints keep adding degrees priced in heavier math; the story is the hand's position and orientation completing at six, not arm slowness.",
        "The count starts from the hand's requirements in space, not from a comparison with human anatomy.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "كل مفصل درجة حرية جديدة بثمن حساب أثقل: مفصلان مكان بلا ميّل، وثلاثة تضيف الميّل، وستة تمنح موضع اليد في الفضاء واتجاهها كاملَين.",
        en: "Every joint is a new degree priced in heavier math: two joints give place with no tilt, three add the tilt, and six grant a hand in space its full position and orientation.",
      },
    },
    {
      id: "rb-kinematics-q4",
      conceptId: "rb-kinematics",
      type: "ordering",
      prompt: {
        ar: "رتّبوا ذراع الدرس من الكتف إلى الطرف كما تُبنى سلسلتها:",
        en: "Order the lesson's arm from shoulder to tip as its chain is built:",
      },
      items: {
        ar: [
          "وصلة صلبة تبدأ من الكتف",
          "مفصل الكتف — حيث تولد الحركة",
          "وصلة ثم مفصل المرفق",
          "وصلة ثم مفصل الرسغ",
          "وصلة أخيرة تنتهي عند اليد — الطرف",
        ],
        en: [
          "A stiff link starting at the shoulder",
          "The shoulder joint — where motion is born",
          "A link, then the elbow joint",
          "A link, then the wrist joint",
          "A final link ending at the hand — the tip",
        ],
      },
      explanation: {
        ar: "وصلات صلبة لا تنثني تتناوب مع ثلاثة مفاصل مستوية: كتف ومرفق ورسغ — ثلاث حركات مستقلة، إذن ثلاث درجات حرية لا أكثر ولا أقل.",
        en: "Stiff rods that never bend alternate with three planar joints — shoulder, elbow, wrist: three independent motions, so three degrees of freedom, no more and no less.",
      },
    },
    {
      id: "rb-kinematics-q5",
      conceptId: "rb-kinematics",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "درجة الحرية", def: "حركة مستقلة واحدة؛ عدد المفاصل المستقلة = عدد الدرجات" },
          { term: "المفصل", def: "نقطة الدوران بين وصلتين — هنا تولد الحركة" },
          { term: "الوصلة", def: "العمود الصلب بين مفصلين؛ يطول فاتسع النطاق ولا يضيف حركة" },
          { term: "الحركة الأمامية", def: "من زوايا المفاصل إلى موضع الطرف: إدخال مضمون وجواب وحيد" },
          { term: "نطاق الوصول", def: "كل النقاط التي يبلغها الطرف بكل تركيبات الزوايا — وما وراءها مستحيل" },
        ],
        en: [
          { term: "Degree of freedom", def: "One independent motion; the count of independent joints equals the count of degrees" },
          { term: "Joint", def: "The pivot between two links — where motion is born" },
          { term: "Link", def: "The stiff rod between two joints; longer means a wider workspace, never more motion" },
          { term: "Forward kinematics", def: "From joint angles to tip position: a guaranteed input, a single answer" },
          { term: "Workspace", def: "Every point the tip can reach across all angle combinations — beyond it, impossible" },
        ],
      },
      explanation: {
        ar: "أغمضوا أعينكم وحرّكوا ذراعكم: أعصابكم ترسل الزوايا ودماغكم يحسب الموضع — الحركة الأمامية تعمل داخل كل واحد منكم بلا ورقة وقلم.",
        en: "Close your eyes and move your arm: nerves send the angles and the brain computes the position — forward kinematics runs inside you with no pen and paper.",
      },
    },
  ],

  /* ---------------- rb-ik ---------------- */
  "rb-ik": [
    {
      id: "rb-ik-q1",
      conceptId: "rb-ik",
      type: "mcq",
      prompt: {
        ar: "ما السؤال الذي تجيب عنه الحركة العكسية؟",
        en: "What question does inverse kinematics (IK) answer?",
      },
      options: {
        ar: [
          "الزوايا معلومة — فأين موضع الطرف؟",
          "الهدف معلوم على الطاولة — فما الزوايا التي توصل اليد إليه؟",
          "السرعة معلومة — فما العزم اللازم؟",
          "الصورة معلومة — فما اسم الشيء فيها؟",
        ],
        en: [
          "The angles are known — where is the tip?",
          "The target is known on the table — which angles bring the hand there?",
          "The speed is known — what torque is needed?",
          "The image is known — what is the object's name?",
        ],
      },
            wrongWhy: {
        ar: ["هذه هي المسألة الأمامية FK: الزوايا معلومة والموضع مجهول — عكس سؤال الاختيار العكسي تمامًا", "", "العزم ليس مجهولًا في العكسية، بل هو ناتج عنها وليس هدفها.", "التعرف على الصورة مهمة رؤية، وليست جزءًا من الحركة العكسية."],
        en: ["That is forward FK: angles known, position unknown — the exact opposite of the inverse question", "", "Torque isn't the unknown in IK; it's a result of it, not its goal.", "Image recognition is a vision task, not part of inverse kinematics."],
      },
correctIndex: 1,
      explanation: {
        ar: "قلبوا السؤال رأسًا على عقب: في الأمامية تعرفون الزوايا وتبحثون عن الموضع؛ في العكسية الهدف أمامكم والزوايا هي المجهول — كل التقاط صندوق يبدأ بهذا السؤال.",
        en: "Flip the question upside down: forward takes angles to position; inverse takes the target in front of you and makes the angles the unknown — every box pick starts with it.",
      },
    },
    {
      id: "rb-ik-q2",
      conceptId: "rb-ik",
      type: "mcq",
      prompt: {
        ar: "ابتعد الهدف إلى ما وراء أقصى امتداد الذراع — ماذا يحدث؟",
        en: "The target moved beyond the arm's maximum reach — what happens?",
      },
      options: {
        ar: [
          "يمنحك الحلّال مرفقًا للأعلى",
          "يمنحك الحلّال مرفقًا للأسفل",
          "يختفي الحل: لا زوايا في الوجود توصل اليد إلى هناك",
          "يمنحك الحلّال الحلّين معًا",
        ],
        en: [
          "The solver grants an elbow-up solution",
          "The solver grants an elbow-down solution",
          "The solution vanishes: no angles in existence bring the hand there",
          "The solver grants both solutions together",
        ],
      },
            wrongWhy: {
        ar: ["رفع المرفق لا يحل مشكلة تجاوز الحد الأقصى للمدى.", "خفض المرفق لا يحل مشكلة تجاوز الحد الأقصى للمدى.", "", "الحلول المزدوجة موجودة فقط عندما يكون الهدف في المدى."],
        en: ["Elbow-up doesn't solve the maximum reach problem.", "Elbow-down doesn't solve the maximum reach problem.", "", "Dual solutions exist only when the target is within reach."],
      },
correctIndex: 2,
      explanation: {
        ar: "تبسط الذراع مستقيمة وتتوقف — الهدف خارج نطاق الوصول ببساطة. لهذا يفحص الحلّال النطاق أولًا قبل أي حساب.",
        en: "The arm straightens and stops — the target is simply out of the workspace. That is why the solver checks the workspace before any math.",
      },
    },
    {
      id: "rb-ik-q3",
      conceptId: "rb-ik",
      type: "mcq",
      prompt: {
        ar: "ما «نقطة التفرد» التي تنصبّ فيها فخّ الحلّالين؟",
        en: "What is the «singularity» that sets the solver's snare?",
      },
      options: {
        ar: [
          "وضع تبسط فيه الذراع كامل الامتداد فتفقد المفاصل استقلالها ويصبح التحكم هشًا",
          "هدف خلف ظهر الروبوت لا يُرى",
          "محرك يدور بلا توقف",
          "خطأ في الشبكة يوقف الحلّال",
        ],
        en: [
          "A pose where the arm straightens to full extension, the joints lose their independence, and control turns fragile",
          "A target behind the robot's back, invisible",
          "A motor spinning without end",
          "A network error stopping the solver",
        ],
      },
            wrongWhy: {
        ar: ["", "الأهداف غير المرئية لا تسبب التفرد، بل قد لا توجد لها حلول.", "محرك يدور بلا توقف مشكلة في التحكم، وليست حالة تفرد.", "أخطاء الشبكة توقف الحلّال، لكنها لا تحدد حالات التفرد."],
        en: ["", "Invisible targets don't cause singularities; they may just have no solution.", "A spinning motor is a control problem, not a singularity.", "Network errors stop the solver but don't define singularities."],
      },
correctIndex: 0,
      explanation: {
        ar: "عند الامتداد الكامل تنكمش حركتان في واحدة، وحركة صغيرة في الهدف تطلب تأرجحًا هائلًا في الزوايا — لهذا يختار الحلّال الأبعد عن التفرد والعوائق.",
        en: "At full extension two motions collapse into one, and a tiny move of the target demands a wild swing of the angles — so the solver picks the solution farthest from singularities and obstacles.",
      },
    },
    {
      id: "rb-ik-q4",
      conceptId: "rb-ik",
      type: "ordering",
      prompt: {
        ar: "رتّبوا انضباط عمل الحلّال كما ينظمه الدرس:",
        en: "Order the solver's working discipline as the lesson lays it out:",
      },
      items: {
        ar: [
          "يفحص النطاق: هل الهدف داخل أقصى امتداد الذراع؟",
          "يجمع الحلول المتاحة للهدف الواحد — مرفق لأعلى ومرفق لأسفل",
          "يختار الحل الأبعد عن نقاط التفرد والعوائق",
          "تُنفَّذ الزوايا المختارة في الحركة",
        ],
        en: [
          "It checks the workspace: is the target within the arm's maximum reach?",
          "It gathers the available solutions to the one target — elbow-up and elbow-down",
          "It picks the solution farthest from singularities and obstacles",
          "The chosen angles are executed as motion",
        ],
      },
      explanation: {
        ar: "الأمامية تضرب فتصيب دائمًا؛ العكسية تحلّ لغزًا قد يكون لغزين أو بلا مفتاح — والانضباط الثلاثي هو ما يجعل الحلّال يحكم اللغز.",
        en: "The forward problem multiplies and always hits; the inverse solves a riddle that may hold two keys or none — the three-step discipline is how the solver tames the riddle.",
      },
    },
    {
      id: "rb-ik-q5",
      conceptId: "rb-ik",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "الحركة العكسية", def: "من موضع الهدف إلى زوايا المفاصل — عكس الحركة الأمامية تمامًا" },
          { term: "المرفق للأعلى/للأسفل", def: "الحلّان المتكافئان لهدف واحد في ذراع بمفصلين: انحناء وأمراه" },
          { term: "نقطة التفرد", def: "وضع تبسط فيه الذراع حتى تفقد المفاصل استقلالها ويصبح التحكم هشًا" },
          { term: "هدف خارج النطاق", def: "نقطة أبعد من أقصى امتداد الذراع؛ لا يوجد لها أي تركيب زوايا" },
          { term: "الحلّال", def: "الخوارزمية التي تفحص النطاق وتجمع الحلول وتختار الأنسب" },
        ],
        en: [
          { term: "Inverse kinematics", def: "From the target's position to the joint angles — the exact reverse of forward kinematics" },
          { term: "Elbow-up / elbow-down", def: "The two equal answers to one target on a two-joint arm: a bend and its mirror" },
          { term: "Singularity", def: "A pose where the arm straightens until the joints lose independence and control turns fragile" },
          { term: "Unreachable target", def: "A point beyond the arm's maximum reach; no combination of angles exists for it" },
          { term: "Solver", def: "The algorithm that checks the workspace, gathers solutions and picks the fittest" },
        ],
      },
      explanation: {
        ar: "في الألعاب الرقمية تمشي الشخصيات بحلّالَي حركة عكسية يعملان خلف الكواليس — وذراع بمفصلين هي أداة العمل القياسية هناك.",
        en: "In video games characters walk on IK solvers working backstage — and the two-bone arm is the standard workhorse there.",
      },
    },
  ],

  /* ---------------- rb-slam ---------------- */
  "rb-slam": [
    {
      id: "rb-slam-q1",
      conceptId: "rb-slam",
      type: "mcq",
      prompt: {
        ar: "ما العقدة التي يفكّها الرسم مع التحديد (SLAM) في هذا الدرس؟",
        en: "What knot does SLAM untie in this lesson?",
      },
      options: {
        ar: [
          "شبكة إشغال مجهولة ووضعية مجهولة: كل واحدة تحتاج الأخرى — فيُحلّانهما معًا خطوة بخطوة",
          "خريطة جاهزة قديمة ووضعيات جديدة لا تتطابق معها",
          "بطارية تنفد وحساس يتعطل في الوقت نفسه",
          "عجلات تنزلق فلا تتحرك الخريطة",
        ],
        en: [
          "An unknown occupancy grid and an unknown pose: each needs the other — so both are solved together, step by step",
          "An old ready-made map and new poses that fail to match it",
          "A battery dying and a sensor failing at the same time",
          "Wheels slipping so the map refuses to move",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "البداية بخريطة جاهزة تُلغي الدائرة نفسها: بلا خريطة لا موقع وبلا موقع لا خريطة — والتعريف يقتضي بناء الاثنين معًا.",
        "أعطال العتاد — بطارية أم حساس — تقع خارج اللغز: لغزنا منطقي يدور بين خريطة مجهولة ووضعية مجهولة يُحلّان معًا.",
        "ظرف انزلاق عابر لا يصنع العقدة ولا يحلّها: جوهرها اعتمادٌ متبادل يُحلّ خطوة بخطوة.",
        ],
        en: [
        "",
        "Starting from a ready-made map erases the circle itself: no map without a pose, no pose without a map — the definition demands building both together.",
        "Hardware faults — battery or sensor — fall outside the puzzle: ours is logical, circling between an unknown map and an unknown pose solved together.",
        "A passing slip neither creates the knot nor unties it: its core is mutual dependence, solved step by step.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "اللغز دائري: بلا خريطة لا موقع، وبلا موقع لا خريطة — فيُحلّان معًا. الخريطة الجاهزة تناقض تعريف SLAM نفسه، والبطارية والانزلاق لا علاقة لهما بالعقدة المنطقية التي تفكّها الخوارزمية خطوة بخطوة.",
        en: "The knot is circular: no map without a pose, no pose without a map — both are solved together. A ready-made map contradicts SLAM's very definition, and battery or wheel slip have nothing to do with this logical knot.",
      },
    },
    {
      id: "rb-slam-q2",
      conceptId: "rb-slam",
      type: "mcq",
      prompt: {
        ar: "«اقرأ الصورة»: لقطة مجمدة من خطوة المروحة — الروبوت في منتصف الممر والشبكة تحته: أغلب الخلايا رمادية مجهولة، وشريط من خلايا فاتحة يمتد على مسار مشيته، وخلايا داكنة تلصق الجدران حتى مدى معين. أي قراءة تصف اللقطة كما هي؟",
        en: "\u00abRead the picture\u00bb: a frozen frame from the fan step — the rover mid-corridor with the grid beneath it: most cells grey and unknown, a band of light cells stretching along its walked path, dark cells hugging the walls up to a certain reach. Which reading describes the frame as it is?",
      },
      options: {
        ar: [
          "خلايا على مسارات الشعاع خُتمت حرة وخلايا الاصطدام مشغولة — والبقية مجهولة حتى تصل محطة جديدة",
          "الشبكة تُملأ دفعة واحدة في نهاية الجولة كلها",
          "الليدار يلتقط صورًا ويخزنها خلية خلية",
          "الخلايا الداكنة أخطاء قياس ستُحذف عند التنقيح",
        ],
        en: [
          "Cells along the beam paths were stamped free and the hit cells occupied — the rest stays unknown until a new station arrives",
          "The grid is filled in one drop at the very end of the run",
          "The lidar captures photos and stores them cell by cell",
          "The dark cells are measurement errors to be pruned at resampling",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "لو كان الملء دفعة واحدة في الختام لما ظهر شريطٌ فاتح والروبوت بعد في منتصف الممر: الختم يجري محطةً بعد محطة مع كل شعاع.",
        "الليدار يقيس مسافات لا يصوّر؛ فلا صور تُودَع خليةً خلية — ما في الخلية ثمرة ختم الشعاع: حرة أو مشغولة.",
        "ما يبدو داكنًا جدارٌ قابله الشعاع فختمه مشغولة؛ قياسٌ صحيح لا خطأ يستدعي التنقيح أو الحذف.",
        ],
        en: [
        "",
        "If filling were one drop at the end, no light band would show while the rover is still mid-corridor: stamping is underway station by station, beam by beam.",
        "The lidar measures distances, it does not photograph; nothing photographic is stored cell by cell — a cell holds the beam's stamp: free or occupied.",
        "What looks dark is a wall the beam met and stamped occupied; a correct measurement, not an error calling for resampling or deletion.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الختم لكل شعاع: حرية على طول الطريق واشغال عند الجدار — محطة بعد محطة لا دفعة واحدة. لا صور تُخزَّن بل مسافات، والخلايا الداكنة قياسات جدران حقيقية لا أخطاء تُحذف.",
        en: "Every beam stamps: free along its path, occupied at the wall — station by station, never in one drop. No photos are stored, only distances; the dark cells are real wall measurements, not errors to prune.",
      },
    },
    {
      id: "rb-slam-q3",
      conceptId: "rb-slam",
      type: "mcq",
      prompt: {
        ar: "«اقرأ الصورة»: لقطة مجمدة من خطوة الإغلاق — عُقد مرقّمة على أثر منحنٍ، أضلاع متصلة بين العُقد المتتالية، وضلع متقطع عنبري يصل العقدة 9 بالعقدة 0. ما الذي يحدث في هذه اللحظة؟",
        en: "\u00abRead the picture\u00bb: a frozen frame from the closure step — numbered nodes on a curved trail, solid edges between consecutive nodes, and one dashed amber edge joining node 9 to node 0. What is happening in this instant?",
      },
      options: {
        ar: [
          "قيد إغلاق الحلقة: مطابقة المسح تعرّفت على البداية وقاست الفرق الحقيقي 0.32 م — والاسترخاء سيوزّعه على العُقد كلها",
          "الروبوت سيبدأ جولة جديدة يسير على الضلع العنبري نفسه",
          "ضلع خاطئ يجب حذفه لأن العقدتين متباعدتان",
          "جدار جديد اكتشفه الليدار بين العقدتين",
        ],
        en: [
          "The loop-closure constraint: scan matching recognized the start and measured the true 0.32 m gap — relaxation is about to spread it over all the nodes",
          "The robot is about to start a new run, driving along that same amber edge",
          "A wrong edge that must be deleted because the two nodes are far apart",
          "A brand-new wall the lidar discovered between the two nodes",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الضلع المتقطع سِجلُّ قيدٍ لا مسارُ سير: يؤكد أن العقدتين في مكان واحد، والجولة اكتملت بالعودة إلى العقدة 0.",
        "ما قاسته مطابقة المسح بين العقدتين هو الفرق الحقيقي 0.32 م؛ فحذف الضلع يضيّع أدقّ قياس في المخطط لا يصحّح خطأ.",
        "أضلاع هذا المخطط تربط وضعيات لا جدران؛ والضلع العنبري قياس حساس بين وضعيتين عرفهما الروبوت مكانًا واحدًا.",
        ],
        en: [
        "",
        "The dashed edge is a constraint record, not a driving route: it states the two nodes are one place, and the run is complete with the return to node 0.",
        "What scan matching measured between the nodes is the true 0.32 m gap; deleting the edge discards the graph's most accurate measurement instead of fixing an error.",
        "This graph's edges link poses, not walls; the amber edge is a sensor measurement between two poses the robot knows to be one place.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الضلع المتقطع قيدُ إغلاق الحلقة: قياس حساس بين وضعيتين عرفهما الروبوت مكانًا واحدًا. الجولة انتهت لا بدأت، والضلع أدقّ ما في المخطط لا خطؤه، وهو علاقة وضعيتين لا جدار.",
        en: "The dashed edge is the loop-closure constraint: a sensor measurement between two poses the robot knows to be one place. The run has ended, not begun; the edge is the graph's best measurement, not its worst; it links poses, never walls.",
      },
    },
    {
      id: "rb-slam-q4",
      conceptId: "rb-slam",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة SLAM كما تجري في مشهد الشقة:",
        en: "Order the SLAM cycle as it unfolds in the apartment scene:",
      },
      items: {
        ar: [
          "الانطلاق: 1664 خلية كلها مجهولة والسؤالان معًا",
          "كل مسحة تختم الخلايا حرةً على طول الشعاع ومشغولة عند الجدار",
          "عدّادات العجلات تكذب قليلًا فينحني الأثر المعتقد 0.34 م",
          "مطابقة المسح في ممر العودة تُثبّت العُقد المتقابلة",
          "قيد الحلقة يصل العقدة 9 بالعقدة 0 والاسترخاء يستقيم العُقد",
        ],
        en: [
          "Departure: 1664 cells, all unknown, both questions asked together",
          "Every scan stamps cells free along the beam and occupied at the wall",
          "The wheel counters lie a little and the believed trail bends 0.34 m",
          "Scan matching on the retrace pins the facing node pairs",
          "The loop edge joins node 9 to node 0 and relaxation straightens the nodes",
        ],
      },
      explanation: {
        ar: "امتلاء ثم انحناء ثم قيود ثم جذب: هكذا تمر مكنسة بيتكم في كل جولة — والقيد الأخير بين العقدة 9 والعقدة 0 هو ما يعيد الخريطة كلها إلى استقامتها.",
        en: "Fill, then bend, then constraints, then the pull: this is your vacuum's every run — and the final edge between node 9 and node 0 is what returns the whole map to straight.",
      },
    },
    {
      id: "rb-slam-q5",
      conceptId: "rb-slam",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "SLAM", def: "بناء الخريطة وتحديد الموقع فيها في آنٍ واحد، دون خريطة سابقة" },
          { term: "شبكة الإشغال", def: "شبكة مربعات 10 سم: كل خلية مجهولة أو حرة أو مشغولة بجدار" },
          { term: "مخطط الوضعيات", def: "عُقد لمواقف الروبوت تتصل بأضلاع قياسات؛ الاسترخاء يوازنها كلها معًا" },
          { term: "مطابقة المسح", def: "مقارنة مسحة جديدة بمسحات سابقة فيُضاف قيد قوي يثبّت العُقد" },
          { term: "الانحراف", def: "خطأ عدّادات العجلات يتراكم حتى ينحني الأثر المعتقد عن الحقيقة" },
          { term: "إغلاق الحلقة", def: "التعرف على مكان سبق زيارته عند العودة فيُشدّ المخطط كلّه" },
        ],
        en: [
          { term: "SLAM", def: "Building the map and locating the robot in it simultaneously, with no prior map" },
          { term: "Occupancy grid", def: "A grid of 10 cm squares: every cell unknown, free, or occupied by a wall" },
          { term: "Pose graph", def: "Nodes for the robot's poses joined by measurement edges; relaxation balances them together" },
          { term: "Scan matching", def: "Comparing a new scan with earlier scans, adding a strong constraint that pins the nodes" },
          { term: "Drift", def: "Wheel-counter error that compounds until the believed trail bends away from truth" },
          { term: "Loop closure", def: "Recognizing a previously visited place on the return, tightening the whole graph" },
        ],
      },
      explanation: {
        ar: "المصطلحات الستة قصة واحدة: شبكة تُملأ، عدّادات تنحرف، مسح يتعرّف، ومخطط يُشدّ — يوم كامل من عمل روبوت داخل مبنى.",
        en: "The six terms are one story: a grid that fills, counters that stray, a scan that recognizes, and a graph that snaps tight — a full working day for an indoor robot.",
      },
    },
  ],

  /* ---------------- rb-planning ---------------- */
  "rb-planning": [
    {
      id: "rb-planning-q1",
      conceptId: "rb-planning",
      type: "mcq",
      prompt: {
        ar: "في اللقطة المجمّدة للخطوة 2 (الحدود): خلية مغلقة تحمل g:12 — ماذا يعني ذلك؟",
        en: "In the frozen frame of step 2 (the frontier): a closed cell carries g:12 — what does that mean?",
      },
      options: {
        ar: [
          "مشى البحث 12 خطوة من خلية البداية حتى هذه الخلية — g يسجّل الماضي المقطوع",
          "يتبقى 12 خطوة حتى الهدف — هذا عمل h لا g",
          "مجموع g وh لهذه الخلية يساوي 12 — والمجموع اسمه f",
          "أُغلقت لأنها الأبعد عن الهدف — البحث يغلق الحدود بأصغر f لا بأكبرها",
        ],
        en: [
          "The search walked 12 steps from the start cell to this one — g records the past",
          "12 steps remain to the goal — that is h's job, not g's",
          "The sum of g and h for this cell is 12 — and that sum is called f",
          "It closed because it is farthest from the goal — the search closes the smallest f, not the largest",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الـ12 هنا ما مضى لا ما تبقى: g عدّاد الماضي يسجّل الخطوات المشيّة فعليًا من البداية، وتقدير المتبقي حتى الهدف عمل h.",
        "اللقطة تكتب g:12 قيمة للعدّاد وحده؛ جمع g مع h ينتج f وهو حسبة أخرى، فالـ12 المعروضة ليست هي المجموع.",
        "لا مسافة تدخل في الإغلاق: سبب غلق الخلية أنها كانت صاحبة أصغر f على الحدود في لحظتها، لا كونها الأبعد عن الهدف.",
        ],
        en: [
        "",
        "The 12 here is what has passed, not what remains: g, the past counter, logs the steps actually walked from the start; estimating what remains to the goal is h's work.",
        "The frame writes g:12 as the counter's own value; adding h to g produces f, a different calculation — the displayed 12 is not that sum.",
        "No distance enters closing: the cell closed for holding the smallest f on the frontier at that moment, not for being farthest from the goal.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "g عدّاد الماضي: 12 خطوة مشيتها فعليًا من البداية لتصل إلى هنا. المتبقي حتى الهدف تقديره h، والمجموع f، والإغلاق لا علاقة له بالمسافة: تُغلق الخلية لأنها كانت أصغر f على الحدود في لحظتها.",
        en: "g is the past counter: 12 steps actually walked from the start. What remains to the goal is h's estimate, their sum is f, and closing is not about distance: a cell closes because it held the smallest f on the frontier at that moment.",
      },
    },
    {
      id: "rb-planning-q2",
      conceptId: "rb-planning",
      type: "mcq",
      prompt: {
        ar: "في اللقطة المجمّدة للخطوة 5 (الجشع): لماذا توقف الخط المستقيم عند الخلية (3,5)؟",
        en: "In the frozen frame of step 5 (greedy): why did the straight line stop at cell (3,5)?",
      },
      options: {
        ar: [
          "لأنها أول خلية محجورة على خطه — الجشع لا يرى إلا الهدف فيصطدم بجدار B",
          "لأن A* حجزت هذه الخلية وأغلقتها قبل وصوله",
          "لأنها أبعد خلية عن الهدف على الخريطة كلها",
          "لأن الهدف تحرك أثناء المشي فانحرف الخط",
        ],
        en: [
          "It is the first blocked cell on its line — greedy sees nothing but the goal, so it slams wall B",
          "Because A* reserved the cell and closed it before the line arrived",
          "Because it is the farthest cell from the goal on the whole map",
          "Because the goal moved while walking, bending the line",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الخط المستقيم غافل عن مجموعة A* المغلقة تمامًا: لا يستشيرها قبل وصوله ولا بعده؛ يتوقف لأنه لمس أول خلية محجورة، وهي (3,5) على جدار B.",
        "البعد عن الهدف ليس معياره: الخط المستقيم لا يقيّم شيئًا ولا يقارن مسافات، فيقف حيث تصادفه أول خلية محجورة على خطه.",
        "فكرة الهدف المتحرك غريبة عن مشيه: الخط المستقيم لا يستشير هدفًا متحركًا، بل يمشي من البداية نحو الهدف حتى يلمس أول خلية محجورة.",
        ],
        en: [
        "",
        "The straight line is wholly unaware of A*'s closed set: it consults it neither before its arrival nor after; it stops because it touched the first blocked cell — (3,5) on wall B.",
        "Distance from the goal is not its measure: the straight line evaluates nothing and compares no distances, halting where the first blocked cell on its line happens to be.",
        "The moving-goal idea is foreign to its walk: the straight line consults no moving goal; it walks from start toward goal until it touches the first blocked cell.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الخط المستقيم لا يقيّم شيئًا: يمشي من البداية نحو الهدف حتى يلمس أول خلية محجورة، وهي (3,5) على جدار B. لا يستشير مجموعة A* المغلقة ولا المسافات ولا هدفًا متحركًا — عيبه الوحيد أنه لا يخطط، إنه يمشي فقط.",
        en: "The straight line evaluates nothing: it walks from start toward goal until it touches the first blocked cell — (3,5) on wall B. It consults neither A*'s closed set, nor distances, nor a moving goal — it does not plan, it only walks.",
      },
    },
    {
      id: "rb-planning-q3",
      conceptId: "rb-planning",
      type: "mcq",
      prompt: {
        ar: "لماذا تسحب A* من الحدود الخلية ذات أصغر f=g+h وليس أي خلية أخرى؟",
        en: "Why does A* pop the cell with the smallest f=g+h from the frontier rather than any other?",
      },
      options: {
        ar: [
          "لأن h تقدير لا يكذب فلا يخفي أصغر f طريقًا أفضل — أول بلوغ للهدف يكون هو الأمثل",
          "لأن أكبر f يعني أقرب خلية إلى الهدف فنصل أسرع",
          "لأن أصغر f يقلّص عدد الخلايا المفتوحة فيوفر الذاكرة",
          "لأن f يرسم المسار الدقيق خليةً بخلية سلفًا",
        ],
        en: [
          "Because h never lies, the smallest f cannot hide a better route — the first arrival at the goal is the optimal one",
          "Because the largest f means the cell closest to the goal, so we arrive sooner",
          "Because the smallest f shrinks the open set and saves memory",
          "Because f draws the exact path cell by cell in advance",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "أكبر f ليس الأفضل بل العكس: الأمثلية — 24 خطوة حتى الهدف — نتجت لأن أصغر g+h لا يطوي طريقًا أقصر، لا من اتّباع أكبر f.",
        "ذاكرة البحث ليست السبب: معيار السحب يخصّ الترتيب على الحدود فقط، وميزته أن أول بلوغ للهدف يكون الأمثل.",
        "f لا يرسم مسارًا خليةً بخلية: إنه وعد تقريبي مهمته ترتيب الحدود، لا تقديم المسار الدقيق مسبقًا.",
        ],
        en: [
        "",
        "The largest f is not better but the opposite: optimality — 24 steps to the goal — came because the smallest g+h never buries a shorter route, not from following the largest f.",
        "Search memory is not the reason: the pop criterion concerns only the ordering on the frontier, and its merit is that the first goal arrival is the optimal one.",
        "f draws no path cell by cell: it is a rough promise whose job is ordering the frontier, not delivering the exact path in advance.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "h مانهاتن لا يضخّم المتبقي أبدًا، فأصغر g+h يستحيل أن يطوي طريقًا أقصر — ولهذا بلغ البحث هدفنا بـ 24 خطوة وهي الأمثل. أكبر f ليس الأفضل، وf لا يرسم مسارًا: إنه وعد تقريبي يرتّب الحدود فقط.",
        en: "Manhattan h never overstates what remains, so the smallest g+h cannot bury a shorter route — our search hit the goal at 24 steps, the optimum. The largest f is not better; f draws no path — a rough promise that orders the frontier.",
      },
    },
    {
      id: "rb-planning-q4",
      conceptId: "rb-planning",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خط التخطيط على الشبكة من أول خطوة إلى آخرها:",
        en: "Order the grid-planning pipeline from first to last:",
      },
      items: {
        ar: [
          "قسّم الفضاء إلى شبكة خلايا",
          "علّم خلايا المعوّقات محجورة",
          "وسّع الحدود من خلية البداية ساحبًا أصغر f=g+h",
          "استخرج المسار عكس «من أين أتيت» حين تُغلق خلية الهدف",
        ],
        en: [
          "Split the space into a grid of cells",
          "Mark the obstacle cells as blocked",
          "Expand the frontier from the start cell, always popping the smallest f=g+h",
          "Extract the path backwards along «where did I come from» once the goal cell closes",
        ],
      },
      explanation: {
        ar: "الترتيب: شبكة، فتعليم المعوّقات، فتوسّع الحدود بأصغر f حتى يُغلق الهدف — أغلقت 53 وفتحت 87 في غرفتنا — ثم قراءة المسار عكس مؤشرات الأصل: 24 خطوة عبر الفتحتين.",
        en: "The order: a grid, then marking obstacles, then expanding the frontier by the smallest f until the goal closes — 53 closed, 87 opened in our room — then reading the path backwards along came-from pointers: 24 steps through the two gaps.",
      },
    },
    {
      id: "rb-planning-q5",
      conceptId: "rb-planning",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بدوره في تخطيط المسار:",
        en: "Match each term to its role in path planning:",
      },
      pairs: {
        ar: [
          { term: "شبكة الإشغال", def: "خريطة خلايا تُعلّم فيها المحجور من السالك — 12 عمودًا في 8 صفوف بواقع 0.5 متر في غرفتنا" },
          { term: "g", def: "التكلفة المقطوعة: كم خطوة مشيت من خلية البداية حتى هذه الخلية" },
          { term: "h", def: "التقدير المتبقي: مسافة مانهاتن من الخلية إلى الهدف، ولا يضخّم أبدًا" },
          { term: "A*", def: "البحث الذي يسحب أصغر f=g+h حتى يبلغ الهدف فيرسم أقصر طريق" },
        ],
        en: [
          { term: "Occupancy grid", def: "A cell map marking blocked from walkable — 12 columns by 8 rows of 0.5 metres in our room" },
          { term: "g", def: "The cost so far: how many steps walked from the start cell to this one" },
          { term: "h", def: "The estimate to go: the Manhattan distance from the cell to the goal, never overstated" },
          { term: "A*", def: "The search that pops the smallest f=g+h until it reaches the goal, drawing the shortest path" },
        ],
      },
      explanation: {
        ar: "الخلط الشائع: g ماضٍ مقيس وh مستقبل مُقدَّر وf جمعهما يرتّب الحدود. وA* ليست الخط المستقيم الجشع ولا الغمر الأعمى: جمعت الاثنين فقرأت الفتحتين وبلغت الهدف بـ 24 خطوة بينما اصطدم الجشع عند (3,5).",
        en: "The confusions: g is the measured past, h the estimated future, f their sum ordering the frontier. A* is neither greedy line nor blind flood: it combined both, read the two gaps, and hit the goal in 24 steps while greedy slammed at (3,5).",
      },
    },
  ],

  /* ---------------- rb-vision ---------------- */
  "rb-vision": [
    {
      id: "rb-vision-q1",
      conceptId: "rb-vision",
      type: "mcq",
      prompt: {
        ar: "ما الذي تراه الكاميرا فعلًا حين «تنظر» إلى كوب على الطاولة؟",
        en: "What does a camera actually «see» when it looks at a cup on the table?",
      },
      options: {
        ar: [
          "كوبًا باسمه ولونه",
          "شبكة ضخمة من الأرقام، كل رقم هو سطوع نقطة صغيرة",
          "رسومًا متجهة جاهزة للأشياء",
          "المسافة إلى كل جسم مباشرة",
        ],
        en: [
          "A cup with its name and color",
          "A huge grid of numbers, each the brightness of a tiny point",
          "Ready-made vector drawings of objects",
          "The distance to every object directly",
        ],
      },
      wrongWhy: {
        ar: [
        "الاسم واللون معنى نصل إليه بعد معالجة الأرقام؛ ما تراه الكاميرا أولًا ملايين البكسلات الصامتة لا شيئًا مُسمّى.",
        "",
        "الصورة ليست رسومًا تُسلَّم جاهزة؛ الرؤية الحاسوبية رحلة تبدأ من أرقام البكسلات الخام وتحوّلها تدريجيًا إلى معنى.",
        "كل رقم في الشبكة يخبرك بسطوع نقطة صغيرة لا ببعدها؛ والمسافة المباشرة ليست مما تحمله هذه الأرقام.",
        ],
        en: [
        "Name and color are meaning reached after processing the numbers; what the camera sees first is millions of silent pixels, not something already named.",
        "",
        "An image isn't delivered as ready-made drawings; computer vision is a journey that starts from raw pixel numbers and gradually turns them into meaning.",
        "Every number in the grid tells you a tiny point's brightness, not how far it is; direct distance is nothing these numbers carry.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الكاميرا لا ترى كوبًا؛ ترى ملايين البكسلات الصامتة. الرؤية الحاسوبية هي رحلة تحويل هذه الأرقام إلى معنى، وإلا بقيت عينًا بلا عقل.",
        en: "The camera sees no cup; it sees millions of silent pixels. Computer vision is the journey of turning those numbers into meaning — otherwise it stays an eye without a mind.",
      },
    },
    {
      id: "rb-vision-q2",
      conceptId: "rb-vision",
      type: "mcq",
      prompt: {
        ar: "أين تختبئ حدود الأشياء في الصورة؟",
        en: "Where do the borders of things hide in an image?",
      },
      options: {
        ar: [
          "في أفتح بكسل",
          "عند الحواف — حيث يتغير السطوع بحدة",
          "في أركان الصورة الأربعة",
          "في أدكن منطقة",
        ],
        en: [
          "In the brightest pixel",
          "At the edges — where brightness changes sharply",
          "In the image's four corners",
          "In the darkest region",
        ],
      },
      wrongWhy: {
        ar: [
        "سطوع عالٍ في بكسل واحد يبقى قيمةً بلا تغيّر، والحافة تُعرَّف بالتغيّر الحاد في السطوع لا بقيمة الذروة نفسها.",
        "",
        "أركان الصورة الأربعة مواضع ثابتة لا يتغيّر عندها السطوع بالضرورة؛ وحدود الأشياء تتبع مواضع التغيّر الحاد أينما وقعت.",
        "المنطقة الأدكن مستوى سطوع منخفض كأي مستوى؛ وبتساوي السطوع بين جانبين لا تظهر حافة تحدّ شيئًا.",
        ],
        en: [
        "High brightness in a single pixel remains a value with no change; an edge is defined by a sharp change in brightness, not by the peak value itself.",
        "",
        "The image's four corners are fixed positions where brightness need not change at all; objects' borders follow wherever the sharp change happens.",
        "The darkest region is a low brightness level like any other; with brightness equal on both sides, no edge appears to bound anything.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الحافة خط تغيّر حاد في السطوع — غالبًا حدود شيء ما. وبعدها تضيء الملامح: زوايا ونقاط مميزة تُتعرف عليها من زوايا رؤية مختلفة.",
        en: "An edge is a sharp change in brightness — usually the border of something. After it, features light up: corners and distinctive points recognizable from other viewing angles.",
      },
    },
    {
      id: "rb-vision-q3",
      conceptId: "rb-vision",
      type: "mcq",
      prompt: {
        ar: "طلع صندوق التعرف بدرجة ثقة منخفضة — ماذا يفعل الروبوت؟",
        en: "The detection box arrived with a low confidence score — what does the robot do?",
      },
      options: {
        ar: [
          "يمسك الشيء فورًا احتياطًا",
          "يتابع البحث — القرار يمرّ أو يُرفض بدرجة الثقة",
          "يغلق الكاميرا",
          "يضاعف حجم الصندوق",
        ],
        en: [
          "Grabs the object right away, just in case",
          "Keeps searching — the decision passes or rejects by the confidence score",
          "Shuts the camera off",
          "Doubles the box's size",
        ],
      },
      wrongWhy: {
        ar: [
        "تحت درجة الثقة لا إمساك: الصندوق لم يمرّ بالقرار بعد، والإمساك الاحتياطي ينقضّ قاعدة تابع البحث.",
        "",
        "درجة منخفضة في صندوق واحد لا تُطفئ الرؤية كلها؛ إغلاق الكاميرا يحجب أي تحقق لاحق بدل مواصلة البحث.",
        "الدرجة رقمٌ يصاحب صندوق التعرف كما هو؛ وتضخيم أبعاده لا يمنحه ثقة أعلى ولا يغيّر حكم المُرور أو الرفض.",
        ],
        en: [
        "Below the confidence score there is no grabbing: the box hasn't passed the decision yet, and grabbing 'just in case' overturns the keep-searching rule.",
        "",
        "A low score on one box doesn't switch vision off; closing the camera blocks any later verification instead of continuing the search.",
        "The score is a number attached to the detection box as it is; inflating its dimensions grants no higher confidence and changes neither pass nor reject.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "فوق درجة الثقة: أمسك؛ تحتها: تابع البحث. ورؤية بلا قرار مجرد صورة جميلة — والقاعدة الذهبية: لا تثق بعينيك بلا تحقق فتُدمج الرؤية مع الليدار.",
        en: "Above the confidence score: grab; below it: keep searching. Vision without decision is a pretty picture — and the golden rule is never trusting the eyes without verification, fusing vision with LiDAR.",
      },
    },
    {
      id: "rb-vision-q4",
      conceptId: "rb-vision",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة الرؤية من الأرقام إلى القرار:",
        en: "Order the vision journey from numbers to decision:",
      },
      items: {
        ar: [
          "بكسلات: شبكة أرقام السطوع الصامتة",
          "حواف: خطوط تغيّر السطوع الحاد — حدود الأشياء",
          "ملامح: زوايا ونقاط مميزة تُطابق مع ما تعلمه النموذج",
          "تعرف: صندوق يحتضن الكوب باسمه ودرجة ثقته",
          "قرار: أمسك؟ تجنّب؟ تابع البحث؟",
        ],
        en: [
          "Pixels: the silent grid of brightness numbers",
          "Edges: sharp brightness changes — the borders of things",
          "Features: corners and distinctive points matched against what the model learned",
          "Detection: a box embracing the cup with its name and confidence",
          "Decision: grab? avoid? keep searching?",
        ],
      },
      explanation: {
        ar: "من حروف إلى معنى: عيونكم تلتقط الرموز وعقولكم تركبها كلمات ثم أفكارًا — والرؤية تبدأ من أرقام السطوع وتنتهي بجملة قرار.",
        en: "From letters to meaning: your eyes catch symbols and your mind composes words, then ideas — vision starts from brightness numbers and ends with a sentence of decision.",
      },
    },
    {
      id: "rb-vision-q5",
      conceptId: "rb-vision",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "البكسل", def: "نقطة الصورة الواحدة؛ رقم سطوع في شبكة ضخمة" },
          { term: "الحافة", def: "خط تغيّر حاد في السطوع — غالبًا حدود شيء ما" },
          { term: "الملمة", def: "نقطة مميزة كالزوايا تُتعرف عليها من زوايا رؤية مختلفة" },
          { term: "التعرف", def: "صندوق يحيط بالشيء في الصورة مع اسمه ودرجة ثقته" },
          { term: "درجة الثقة", def: "رقم يقيس احتمال صحة التعرف، وعليه يمرّ القرار أو يُرفض" },
        ],
        en: [
          { term: "Pixel", def: "One image point; a brightness number inside a huge grid" },
          { term: "Edge", def: "A sharp change in brightness — usually the border of something" },
          { term: "Feature", def: "A distinctive point such as a corner, recognizable from other viewpoints" },
          { term: "Detection", def: "A box around the object in the image, with its name and confidence score" },
          { term: "Confidence", def: "A number measuring how likely the detection is right; the decision passes or rejects by it" },
        ],
      },
      explanation: {
        ar: "في المستودعات تحدد الكاميرات المنصات والصناديق بينما يقيس الليدار الهندسة — حساسان يتكاملان ولا يتنافسان.",
        en: "In warehouses cameras pick out pallets and boxes while LiDAR measures the geometry — two sensors completing, not competing.",
      },
    },
  ],

  /* ---------------- rb-ros ---------------- */
  "rb-ros": [
    {
      id: "rb-ros-q1",
      conceptId: "rb-ros",
      type: "mcq",
      prompt: {
        ar: "ما «الموضوع» في ROS 2؟",
        en: "What is a «topic» in ROS 2?",
      },
      options: {
        ar: [
          "برنامج صغير مستقل يفعل شيئًا واحدًا",
          "سلك مسمّى تنشر عليه عقدة الرسائل وتستمع إليه العقد المهتمة",
          "شجرة الإحداثيات التي تجيب أين كل شيء",
          "حزمة البيانات التي تجري في الأسلاك",
        ],
        en: [
          "A small independent program doing one thing",
          "A named wire on which a node publishes messages and interested nodes listen",
          "The coordinate tree answering where everything is",
          "The data packet racing through the wires",
        ],
      },
      wrongWhy: {
        ar: [
        "البرنامج المستقل الصغير هو العقدة هنا؛ أما الموضوع فالرفّ المشترك الذي تنشر عليه عقدة الكاميرا صورها وتستمع إليه العقد المهتمة.",
        "",
        "شجرة الإحداثيات ليست قناة سماع؛ الموضوع في الدرس سلك مسمّى تُنشر عليه الرسائل وتلتقطه العقد المهتمة.",
        "الحزمة هي الرسالة المنشورة ذاتها؛ أما الموضوع فهو المسار الذي تصل عبره الصورة من العقدة الناشرة إلى المهتمين.",
        ],
        en: [
        "The small standalone program is the node here; the topic is the shared rail on which the camera node publishes its images and interested nodes listen.",
        "",
        "The coordinate tree is no listening channel; in the lesson the topic is a named wire on which messages are published and picked up by interested nodes.",
        "The packet is the published message itself; the topic is the path by which the image reaches interested nodes from the publishing node.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "عقدة الكاميرا تنشر صورها على موضوع، وأي عقدة مهتمة تسمع من دون أن تعلّم الأولى بوجودها — الرفّ المشترك في مطبخ المطعم هو الفكرة نفسها.",
        en: "The camera node publishes its images on a topic, and any interested node listens without the first ever knowing it exists — the restaurant kitchen's shared rail is the very idea.",
      },
    },
    {
      id: "rb-ros-q2",
      conceptId: "rb-ros",
      type: "mcq",
      prompt: {
        ar: "ما ROS 2 بإيجاز الدرس؟",
        en: "What is ROS 2, in the lesson's words?",
      },
      options: {
        ar: [
          "نظام تشغيل يقود المحركات مباشرة",
          "لغة برمجة خاصة بالروبوتات",
          "طبقة وسيطة فوق لينكس تنظّم الكلام بين البرامج: عقد ومواضيع وخدمات وإجراءات وشجرة TF",
          "محاكي ثلاثي الأبعاد بديل عن الحديد",
        ],
        en: [
          "An operating system driving the motors directly",
          "A programming language made for robots",
          "A middleware layer over Linux organizing the talk between programs: nodes, topics, services, actions and the TF tree",
          "A 3D simulator replacing metal",
        ],
      },
      wrongWhy: {
        ar: [
        "الدرس يحذّر من هذا الخطأ بعينه: ROS ليس نظام تشغيل يقود المحركات، بل منسّق كلام بين البرامج فوق لينكس.",
        "لا يجعل الدرس منه لغة برمجة؛ هو طبقة وسيطة فوق لينكس تجمع عقدًا ومواضيع وخدمات وإجراءات وشجرة TF.",
        "",
        "المحاكي أداة منفصلة عن ROS في الدرس؛ ليس هو من يرتّب الكلام بين البرامج فوق لينكس.",
        ],
        en: [
        "The lesson flags this very mistake: ROS is not an operating system driving motors, but a coordinator of talk between programs over Linux.",
        "The lesson never makes it a programming language; it is a middleware layer over Linux gathering nodes, topics, services, actions and the TF tree.",
        "",
        "In the lesson the simulator is a tool separate from ROS; it is not the one arranging talk between programs over Linux.",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "وانتبهوا إلى ما ليس ROS: ليس نظام تشغيل يقود المحركات مباشرة، بل منسّق كلام بين البرامج فوق لينكس — والمحاكي شيء آخر منفصل عنه.",
        en: "Mind what ROS is not: not an operating system driving motors directly, but a conversation coordinator over Linux — and the simulator is a separate thing beside it.",
      },
    },
    {
      id: "rb-ros-q3",
      conceptId: "rb-ros",
      type: "mcq",
      prompt: {
        ar: "لماذا يتدرب الطلاب والمهندسون في المحاكاة أولًا ثم يزرعون الكود نفسه في الحديد؟",
        en: "Why do students and engineers train in simulation first, then plant the same code into metal?",
      },
      options: {
        ar: [
          "لأن لغة الكود في المحاكي مختلفة",
          "لأن العقد نفسها تعمل على الروبوت الحقيقي وعلى المحاكي؛ المحاكي يزيّف الحساسات والمحركات والعالم والعقد لا تشعر بالفرق",
          "لأن الروبوت الحقيقي لا يقبل عقد ROS",
          "لأن المحاكاة أبطأ فأكثر أمانًا",
        ],
        en: [
          "Because the simulator uses a different code language",
          "Because the exact same nodes run on the real robot and the simulator; it fakes sensors, motors and the world, and the nodes never feel the difference",
          "Because real robots refuse ROS nodes",
          "Because simulation is slower and therefore safer",
        ],
      },
      wrongWhy: {
        ar: [
        "اختلاف اللغة يهدم فكرة زرع الكود نفسه في الحديد؛ العقد تعمل كما هي في العالم المزيف وعلى الروبوت الحقيقي.",
        "",
        "لو رفض الحديد العقد لما زُرع الكود فيه أصلًا؛ الحقيقة أن العقد لا تشعر بالفرق بين المزيف والحديد.",
        "لا ذكر للبطء أو الأمان في الدرس؛ سرّه عالم مزيف كامل ينتقل كوده بعدها إلى الحديد كما هو.",
        ],
        en: [
        "A different language would wreck the idea of planting the same code into metal; the nodes run as they are in the fake world and on the real robot.",
        "",
        "If metal refused the nodes, the code would never be planted there at all; in truth the nodes never feel the difference between fake and metal.",
        "The lesson mentions no slowness or safety; its trick is a complete fake world whose code then moves into metal as is.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "سر الجودة العظيم: المحاكي (Gazebo أو Isaac أو Webots) عالم مزيف كامل والعقد لا تشعر بالفرق — يتدربون في المزيف ثم يزرعون الكود في الحديد.",
        en: "The great trick: the simulator (Gazebo, Isaac or Webots) is a complete fake world and the nodes never feel the difference — train in the fake, then plant the code into metal.",
      },
    },
    {
      id: "rb-ros-q4",
      conceptId: "rb-ros",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خيط الرسالة الأول من الكاميرا إلى العجلات:",
        en: "Order the first message thread from the camera to the wheels:",
      },
      items: {
        ar: [
          "عقدة الكاميرا تنشر صورتها على موضوع",
          "عقدة المخطِّط تسمع الصورة فيحسب المسار",
          "المخطِّط يرسل أوامر السرعة على سلك آخر إلى عقدة المشغّل",
          "المشغّل يدير العجلات فتدور — عشرات المرات في الثانية",
        ],
        en: [
          "The camera node publishes its image on a topic",
          "The planner node hears the image and computes the route",
          "The planner sends speed commands along another wire to the driver node",
          "The driver turns them into spinning wheels — dozens of times per second",
        ],
      },
      explanation: {
        ar: "برنامج الروبوت ليس عملاقًا واحدًا بل عشرات البرامج الصغيرة تتكلم بلا توقف: عقدة تقرأ الكاميرا، وعقدة تخطط، وعقدة تقود المحركات، وعقدة تراقب البطارية.",
        en: "A robot's software is not one giant but dozens of small programs talking nonstop: a node reading the camera, a node planning, a node driving the motors, a node watching the battery.",
      },
    },
    {
      id: "rb-ros-q5",
      conceptId: "rb-ros",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "العقدة", def: "برنامج صغير مستقل يفعل شيئًا واحدًا جيدًا: يقرأ حساسًا، يخطط، يقود" },
          { term: "الموضوع", def: "سلك مسمّى تنشر عليه عقدة الرسائل وتستمع إليه العقد المهتمة" },
          { term: "الرسالة", def: "حزمة البيانات التي تجري في الأسلاك: صورة، أمر سرعة، موقع" },
          { term: "الطبقة الوسيطة", def: "ليس نظام تشغيل للمحركات، بل منسّق كلام بين البرامج فوق لينكس" },
          { term: "المحاكي", def: "روبوت مزيف كامل يجري الكود نفسه بلا حديد" },
        ],
        en: [
          { term: "Node", def: "A small independent program doing one thing well: reading a sensor, planning, driving" },
          { term: "Topic", def: "A named wire on which a node publishes messages and interested nodes listen" },
          { term: "Message", def: "The packet of data racing through the wires: an image, a speed command, a pose" },
          { term: "Middleware", def: "Not an operating system for motors — a conversation coordinator over Linux" },
          { term: "Simulator", def: "A complete fake robot running the same code without hardware" },
        ],
      },
      explanation: {
        ar: "ROS 2 المعيار الفعلي في الصناعة، وأشهر عقبة أمام المبتدئين ليست الفكرة بل التثبيت: يفترض أوبونتو وإعدادًا تقنيًا قبل أول سطر.",
        en: "ROS 2 is the industry's de-facto standard, and the loudest beginner obstacle is not the idea but the install: it assumes Ubuntu and technical setup before the first line.",
      },
    },
  ],

  /* ---------------- rb-ai ---------------- */
  "rb-ai": [
    {
      id: "rb-ai-q1",
      conceptId: "rb-ai",
      type: "mcq",
      prompt: {
        ar: "لماذا كانت فلسفة «السيناريو الثابت» — حركات أونيميت المكتوبة سلفًا — هشّة؟",
        en: "Why was the fixed-script philosophy — Unimate's pre-written motions — brittle?",
      },
      options: {
        ar: [
          "لأنها بطيئة في التنفيذ",
          "لأن أي عالم يخرج عن السيناريو يوقف الروبوت تمامًا، وأي تغيير في المهمة يعني إعادة برمجة يدوية كاملة",
          "لأنها تحتاج إنترنت دائمًا",
          "لأن الذراع كانت صغيرة جدًا على المهام",
        ],
        en: [
          "Because it executed too slowly",
          "Because any world that leaves the script stops the robot cold, and any task change meant a full manual reprogramming",
          "Because it needed a permanent internet connection",
          "Because the arm was too small for the tasks",
        ],
      },
      wrongWhy: {
        ar: [
        "البطء ليس عيبها المذكور: أونيميت عملت فعلًا على خط جنرال موتورز بحركات مكتوبة سلفًا، وهشاشتها سببها الانكسار أمام أي تغيّر لا ثقل التنفيذ.",
        "",
        "الشبكة غريبة عن القصة: حركات مكتوبة سلفًا لا تنتظر شيئًا من الإنترنت، والهشاشة هنا توقفٌ عند أي تغيّر في العالم لا انقطاع اتصال.",
        "الذراع أنجزت مهمتها على الخط: العلة في غياب التعلم الذي يجعل أي تغيّر في المهمة يتطلب إعادة برمجة يدوية كاملة، لا في صغر الحجم.",
        ],
        en: [
        "Slowness is nowhere named as the flaw: Unimate did work a General Motors line with pre-written motions — brittleness came from breaking on any change, not heavy execution.",
        "",
        "The network is a stranger to the story: pre-written motions await nothing from the internet — brittle here means stalling at any world change, not a dropped connection.",
        "The arm did complete its task on the line: the flaw is no learning making any task change demand full manual reprogramming, not small size.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "أونيميت عام 1961 عملت على خط جنرال موتورز بحركات مكتوبة سلفًا بلا أي تعلم — واضحة كالنظر لكنها هشّة أمام أي تغيّر.",
        en: "Unimate in 1961 worked a General Motors line with pre-written motions and zero learning — crystal clear but utterly brittle against any change.",
      },
    },
    {
      id: "rb-ai-q2",
      conceptId: "rb-ai",
      type: "mcq",
      prompt: {
        ar: "في التعلم المعزز، كيف تتشكل «سياسة الحركة»؟",
        en: "In reinforcement learning, how does the motion «policy» take shape?",
      },
      options: {
        ar: [
          "يكتبها مهندس سطرًا سطرًا لكل حالة",
          "تتشكل ببطء من التجربة: الشبكة تُكافأ حين تقترب من الهدف وتُعاقب حين تفشل عبر آلاف المحاولات في المحاكاة",
          "تنسخ حركات إنسان بالتقاط الحركة",
          "تُقرأ من دليل تشغيل المصنع",
        ],
        en: [
          "An engineer writes it line by line for every case",
          "It slowly forms from experience: the network is rewarded as it nears the goal and punished when it fails, across thousands of simulated attempts",
          "It copies a human's moves by motion capture",
          "It is read from the factory's operating manual",
        ],
      },
      wrongWhy: {
        ar: [
        "كتابة كل حالة بيد المهندس هي بالضبط السؤال القديم الذي هجره الدرس: سياسة الحركة هذه لم تُكتب يدويًا بل تدرّبت حتى تتشكل.",
        "",
        "التقاط حركة إنسان لا يعلّم الروبوت شيئًا: ما شكّل السياسة هو تدريبها بنفسها بين المكافأة عند الاقتراب من الهدف والعقاب عند الفشل.",
        "قراءة سياسة من كتاب تُعيدنا إلى «كيف نبرمج كل حالة؟»: السياسة لم يكتبها أحد بيدِه، بل شكّلتها المكافأة والعقاب عبر التدريب.",
        ],
        en: [
        "An engineer hand-writing every case is exactly the old question the lesson abandoned: this motion policy was never written by hand — it trained its way into shape.",
        "",
        "Capturing a human's moves teaches the robot nothing: what shaped the policy was its own training — rewarded for nearing the goal, punished for failing.",
        "Reading a policy from a book returns us to «how do we program every case?»: no one hand-wrote the policy — reward and punishment shaped it through training.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "السؤال انتقل من «كيف نبرمج كل حالة؟» إلى «كيف نعلّم الروبوت أن يتدرب؟» — سياسة حركة لم يكتبها أحد بيدِه، شكّلتها المكافأة والعقاب.",
        en: "The question moved from «how do we program every case?» to «how do we let the robot train?» — a motion policy no one wrote by hand, shaped by reward and punishment.",
      },
    },
    {
      id: "rb-ai-q3",
      conceptId: "rb-ai",
      type: "mcq",
      prompt: {
        ar: "ماذا تستقبل نماذج الرؤية-اللغة-العمل (VLA) وماذا تُخرج؟",
        en: "What do Vision-Language-Action (VLA) models take in and emit?",
      },
      options: {
        ar: [
          "زوايا مفاصل تدخل وموضع يد يخرج",
          "صورة الكاميرا وأمرًا بلغة بشرية تدخل، وحركة مباشرة تخرج — روبوت واحد يفهم «أحضر الكوب الأزرق»",
          "مكافأة تدخل وسياسة تخرج",
          "صورة تدخل ووصفًا نصيًا يخرج فقط",
        ],
        en: [
          "Joint angles in, hand position out",
          "A camera image and a human-language command in, motion directly out — one robot understanding «bring the blue cup»",
          "Reward in, policy out",
          "An image in and a text description out only",
        ],
      },
      wrongWhy: {
        ar: [
        "الثلاثي هنا رؤية ولغة وحركة: المدخل صورة كاميرا وأمر بلغة بشرية لا زوايا مفاصل، والمخرج حركة مباشرة لا موضع يد.",
        "",
        "لا مكافأة في المدخلات ولا سياسة في المخرجات: النموذج يأخذ صورة كاميرا وأمرًا بلغة بشرية ويُخرج حركة مباشرة تُنفَّذ.",
        "لو كان المخرج وصفًا نصيًا فقط لسقط «العمل» من الرؤية-اللغة-العمل: النموذج يُنتج حركة تنجز «أحضر الكوب الأزرق» لا كلامًا عنها.",
        ],
        en: [
        "The trio here is vision, language and motion: input is a camera image with a human-language command, not joint angles, and output is direct motion, not a hand position.",
        "",
        "No reward among the inputs and no policy among the outputs: the model takes a camera image and a human-language command and emits motion that is executed directly.",
        "If the output were text only, the «action» would drop out of vision-language-action: the model produces motion that accomplishes «bring the blue cup», not words about it.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الرؤية واللغة والحركة تجتمع في نموذج واحد بدل برنامج لكل مهمة — لكن النموذج اللغوي الضخم بلا جسد لا يقود روبوتًا، والقفزة الكبرى ما تزال في المختبرات.",
        en: "Vision, language and motion meet in one model instead of a program per task — but a huge language model with no body does not drive a robot, and the great leap is still in the labs.",
      },
    },
    {
      id: "rb-ai-q4",
      conceptId: "rb-ai",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة الذكاء في الروبوتات من 1961 إلى اليوم:",
        en: "Order the journey of intelligence in robots from 1961 to today:",
      },
      items: {
        ar: [
          "أونيميت 1961: حركات مكتوبة سلفًا على خط الإنتاج بلا أي تعلم",
          "الشبكة العصبية تجرب آلاف المحاولات في المحاكاة: مكافأة عند التقرب وعقاب عند الفشل",
          "سياسة حركة تتشكل لم يكتبها أحد بيدِه",
          "المهارة تنتقل من المحاكاة إلى الروبوت الحقيقي — من المحاكاة إلى الواقع",
          "نموذج VLA يستقبل صورة وأمرًا لغويًا فيتحرك الروبوت مباشرة",
        ],
        en: [
          "Unimate 1961: pre-written motions on the production line, zero learning",
          "A neural network tries thousands of attempts in simulation: rewarded near the goal, punished on failure",
          "A motion policy forms that no one wrote by hand",
          "The skill transfers from simulation to the real robot — sim-to-real",
          "A VLA model takes an image and a language command and the robot moves directly",
        ],
      },
      explanation: {
        ar: "المحاكاة أرخص وأسرع وأكثر أمانًا من الحديد، فصار التدريب في العوالم المزيفة ثم نقل المهارة خط الإنتاج المعتمد للجيل الجديد.",
        en: "Simulation is cheaper, faster and safer than metal, so training in fake worlds then transferring the skill became the accepted production line of the new generation.",
      },
    },
    {
      id: "rb-ai-q5",
      conceptId: "rb-ai",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "السياسة", def: "قاعدة الحركة التي تشكلها الشبكة بنفسها من التجربة والمكافأة" },
          { term: "المكافأة", def: "إشارة النجاح التي توجّه التعلم: تقربت؟ نقطة. اصطدمت؟ خسارة" },
          { term: "من المحاكاة إلى الواقع", def: "بناء المهارة في عالم مزيف ثم نقلها إلى الروبوت الحقيقي" },
          { term: "VLA", def: "نموذج واحد يحوّل الصورة والأمر اللغوي إلى حركة مباشرة" },
          { term: "النموذج الأساسي", def: "نموذج ضخم دُرّب على بيانات هائلة ثم يُكيَّف لمهام كثيرة" },
        ],
        en: [
          { term: "Policy", def: "The motion rule the network shapes itself from experience and reward" },
          { term: "Reward", def: "The success signal steering learning: closer? a point. crashed? a loss" },
          { term: "Sim-to-real", def: "Building the skill in a fake world, then moving it onto the real robot" },
          { term: "VLA", def: "One model mapping an image and a language command straight to motion" },
          { term: "Foundation model", def: "A huge model trained on vast data, then adapted to many tasks" },
        ],
      },
      explanation: {
        ar: "تحديات الذكاء المجسّد في المؤتمرات الكبرى تدور اليوم حول النماذج الأساسية بدل خوارزمية مخصصة لكل مهمة — والروبوت الذي يفعل كل شيء ما يزال قادمًا.",
        en: "Embodied-AI challenges at the major conferences now center on foundation models instead of a bespoke algorithm per task — and the robot that does everything is still on its way.",
      },
    },
  ],

  /* ---------------- rb-safety ---------------- */
  "rb-safety": [
    {
      id: "rb-safety-q1",
      conceptId: "rb-safety",
      type: "mcq",
      prompt: {
        ar: "ما الروبوت التعاوني؟",
        en: "What is a collaborative robot (cobot)?",
      },
      options: {
        ar: [
          "ذراع أسرع وأقوى من الإنسان تعمل خلف سياج زجاجي",
          "ذراع بحدود قوة مقننة في مفاصلها تتوقف لحظة لمسها أي شيء غير متوقع، تعمل بلا سياج إلى جانب العامل",
          "روبوت يُدار عن بُعد من غرفة تحكم",
          "ذراع صناعية بسياج أرقى فحسب",
        ],
        en: [
          "An arm faster and stronger than any human, working behind a glass fence",
          "An arm with force limits rated into its joints that stops the instant it touches anything unexpected, working fenceless beside the operator",
          "A robot driven remotely from a control room",
          "An industrial arm with a fancier fence",
        ],
      },
      wrongWhy: {
        ar: [
        "السرعة الخام والحواجز تحدد العمل الصناعي المنفصل، أما التعاون فيضع الذراع بجوار العامل معتمدةً على حدود القوة في مفاصلها.",
        "",
        "روبوت غرفة التحكم يعمل بعيدًا عن الناس، والتعاون يعني العكس: تقاسم مساحة العمل مع العامل، ولهذا تهم حدود القوة.",
        "تطوير السياج يُبقي عقلية الفصل، بينما الجواب التعاوني يزيل السياج بدمج حدود القوة داخل المفاصل ذاتها.",
        ],
        en: [
        "Raw speed and a barrier define segregated industrial work; collaboration instead puts the arm beside the operator, relying on force limits in its joints.",
        "",
        "A control-room robot works at a distance from people; collaboration means the opposite — sharing the workspace with the operator, which is why force limits matter.",
        "Upgrading the fence keeps the separation mindset; the collaborative answer removes the fence by building force limits into the joints themselves.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "المهام التي تحتاج إنسانًا وروبوتًا في المكان نفسه — التجميع الدقيق والتغذية اليدوية والمستشفيات — هي التي ولّدت الروبوت التعاوني بحدود قوته.",
        en: "Tasks needing a human and a robot in the same place — fine assembly, hand-feeding parts, hospitals — are what gave birth to the force-limited fenceless cobot.",
      },
    },
    {
      id: "rb-safety-q2",
      conceptId: "rb-safety",
      type: "mcq",
      prompt: {
        ar: "بقول المعيارين ISO 10218 وTS 15066: سلامةُ ماذا تُشهد؟",
        en: "Per ISO 10218 and TS 15066: safety is certified as a property of what?",
      },
      options: {
        ar: [
          "الآلة وحدها في الكتالوج",
          "التطبيق كله في مكان عمله — لا يوجد «روبوت آمن» بمعزل عن استعماله",
          "السياج لا الروبوت",
          "قفازات المشغّل",
        ],
        en: [
          "The machine alone, in the catalog",
          "The whole application in its workplace — there is no «safe robot» apart from its use",
          "The fence, not the robot",
          "The operator's gloves",
        ],
      },
      wrongWhy: {
        ar: [
        "شهادةُ الآلة المجرّدة من ورقة الكتالوج تناقض اشتراط قياس المخاطر في مكان العمل الحقيقي؛ فالسلامة صفة للتطبيق كله، للآلة مع استعمالها.",
        "",
        "ما يُشهَد عليه وفق المعيارين هو التطبيق كله في مكان عمله، والسياج مجرد مكوّن ضمنه لا بديل عنه.",
        "قفازات المشغّل تحمي شخصًا واحدًا لا مكان العمل، وسؤال الشهادة عن سلامة التطبيق كله لا عن معدّات شخصية.",
        ],
        en: [
        "Certifying the bare machine from its catalog sheet contradicts the requirement to measure risk in the actual workplace; safety belongs to the whole application, machine plus its use.",
        "",
        "What the two standards certify is the whole application in its workplace; the fence is merely a component within it, not a substitute for it.",
        "Operator gloves protect one person, not the workplace; the certification question is about the whole application's safety, not personal equipment.",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "السلامة صفة للتطبيق كله في مكان عمله لا للآلة وحدها — ونسخة 2025 من المعيار تؤكد ذلك: صمّموا التطبيق كله بسلامة وقيسوا المخاطر في المكان لا على الورق.",
        en: "Safety is a property of the whole application in its workplace, not of the machine alone — and the 2025 edition confirms it: design the application safe and measure the risk in the place, not on paper.",
      },
    },
    {
      id: "rb-safety-q3",
      conceptId: "rb-safety",
      type: "mcq",
      prompt: {
        ar: "كيف يتصرف الروبوت في «مراقبة السرعة والمسافة»؟",
        en: "How does the robot behave under «speed-and-separation monitoring»?",
      },
      options: {
        ar: [
          "يبقى سريعًا في فراغه ثم يبطئ ويقف كلما اقتربتم — كزميل متأني لا كآلة عمياء",
          "يبقى سريعًا دائمًا مهما اقتربتم",
          "يظل بطيئًا في كل مكان وزمان",
          "ينطفئ تمامًا لحظة رؤيته إنسانًا",
        ],
        en: [
          "It stays fast in its empty space, then slows and stops as you approach — like a considerate colleague, not a blind machine",
          "It stays fast no matter how close you come",
          "It stays slow everywhere and always",
          "It switches off the moment it sees a human",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "تجاهل اقترابكم يُبطل هدف هذا النمط: فهو موجود ليُبطئ الروبوت كلما قلّت المسافة وليقف عند الاقتراب الكامل.",
        "تثبيت البطء في كل مكان وزمان يهدر السرعة المحفوظة للفراغ؛ فالنمط يضبط السرعة تبعًا للمسافة لا يخفضها إلى الأبد.",
        "رؤية الإنسان تُطلق استجابة متدرجة لا انطفاءً كاملًا: تباطؤ أولًا، والتوقف فقط حين يكتمل الاقتراب.",
        ],
        en: [
        "",
        "Ignoring your approach defeats the mode's purpose: it exists to slow the robot as the distance shrinks and to have it stop at full closeness.",
        "Fixing slowness everywhere and always throws away the speed kept for open space; the mode scales speed with distance rather than keeping it low forever.",
        "Seeing a human triggers a gradual response, not a blackout: first slowing, and stopping only when the closeness becomes complete.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "قواعد التعايش نوعان: حدود القوة والضغط في التصميم نفسه، ومراقبة السرعة والمسافة — سريع في الفراغ، يبطئ عند الاقتراب، ويقف عند الاقتراب الكامل.",
        en: "Coexistence's rules are two: force and pressure limits designed into the machine itself, and speed-and-separation monitoring — fast in open space, slowing as you approach, stopping at full closeness.",
      },
    },
    {
      id: "rb-safety-q4",
      conceptId: "rb-safety",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خط تعايش الإنسان والروبوت كما يرويه الدرس:",
        en: "Order the human-robot coexistence line as the lesson tells it:",
      },
      items: {
        ar: [
          "أونيميت 1961: أخطر وظائف الخط صارت أول وظيفة روبوتية — خلف السياج",
          "مهام تحتاج إنسانًا وروبوتًا في المكان نفسه، فوُلدت فكرة الروبوت التعاوني",
          "باكستر 2012: عُلّم بإمساك العامل بذراعيه وتحريكه على المسار المطلوب",
          "المعيار ISO 10218 (ونسخة 2025): السلامة صفة للتطبيق كله في مكان عمله",
        ],
        en: [
          "Unimate 1961: the line's most dangerous job became the first robotic one — behind a fence",
          "Tasks needed a human and a robot in the same place, so the collaborative robot idea was born",
          "Baxter 2012: taught by the operator holding its arms and guiding them along the wanted path",
          "ISO 10218 (2025 edition): safety is a property of the whole application in its workplace",
        ],
      },
      explanation: {
        ar: "من العملاق المسوّر إلى الزميل بلا سياج ثم إلى المعيار الذي يشهد للتطبيق — والهندسة معايير وأرقام واختبارات لا قوانين أسيموف الجميلة.",
        en: "From the fenced giant to the fenceless colleague to the standard certifying the application — engineering is standards, numbers and tests, not Asimov's beautiful laws.",
      },
    },
    {
      id: "rb-safety-q5",
      conceptId: "rb-safety",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "روبوت تعاوني", def: "ذراع محدودة القوة تعمل بلا سياج في مساحة العمل نفسها مع البشر" },
          { term: "حدود القوة", def: "أقصى قوة وضغط مسموح بهما عند التلامس، مقننة بالمعايير" },
          { term: "السياج", def: "حاجز مادي وأقفال تُبقي البشر خارج منطقة الذراع الصناعية" },
          { term: "مراقبة السرعة والمسافة", def: "الروبوت يبطئ أو يقف كلما اقترب الإنسان من نطاقه" },
          { term: "سلامة التطبيق", def: "السلامة تُشهد للمهمة الكاملة في مكانها، لا للروبوت في الكتالوج" },
        ],
        en: [
          { term: "Cobot", def: "A force-limited arm working fenceless in the same workspace as humans" },
          { term: "Force limiting", def: "The maximum force and pressure allowed on contact, rated by the standards" },
          { term: "Fencing", def: "A physical barrier and locks keeping humans out of the industrial arm's zone" },
          { term: "Speed-and-separation monitoring", def: "The robot slows or stops whenever a human nears its range" },
          { term: "Application safety", def: "Safety is certified for the whole task in its place, not for the robot in a catalog" },
        ],
      },
      explanation: {
        ar: "قوانين أسيموف الثلاثة أدب جميل لا هندسة — والأخلاق سؤال مستمر: من المسؤول حين تخطئ الآلة؟",
        en: "Asimov's Three Laws are beautiful literature, not engineering — and ethics keeps its standing question: who is responsible when the machine errs?",
      },
    },
  ],
};
