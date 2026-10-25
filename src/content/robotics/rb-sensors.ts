/* ============================================================
   rb-sensors — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbSensors: BilingualConcept = {
    "meta": {
      "id": "rb-sensors",
      "module": "robotics",
      "phase": 1,
      "order": 3,
      "minutes": 7,
      "difficulty": 2
    },
    "ar": {
      "title": "حزمة الحساسات",
      "tagline": "عين الربوت ولمسه واتزانه",
      "overview": [
        "روبوت صغير يقف عند (0.40, 0.60) وينطلق نحو جدار ينتصب عند 2.00 م بسرعة 0.30 م/ث، ثم يوقف نفسه حيث يبقى بينه وبين الجدار 0.40 م بالضبط. كل ما يعرفه عن رحلته يأتي من خمس حواس تنقسم عائلتين لا ثالث لهما: داخلي الحسّ يقرأ الروبوت نفسه — المُشفِّر يعدّ نقرات العجلة والـIMU يقرأ زاوية الاتجاه — وخارجي الحسّ يقرأ العالم — الليدار والألتراسونيك والكاميرا تقيس ما في الأمام. يفتح الدرس المشهد بخمس قراءات دفعة واحدة، ثم يضع كل حساسة تحت المجهر خطوة بعد خطوة بأرقام حقيقية في كل قراءة.",
        "لاحظوا تفاوت الأسئلة والأدوات: المُشفِّر يعرف أن اللفة الواحدة تساوي 2π×0.06 ≈ 0.377 م فيحسب المسافة من النقرات وحدها بلا عين، والـIMU يقرأ تمايل الاتجاه بين −8° و+8° وهو لا يرى شيئًا من الممر. أما خارجي الحسّ فيتدرج دقته: الكاميرا تمتلك مجال رؤية 60° فتُحصي المعلم المرمّز ما دام داخل مخروطها البصري، والألتراسونيك يشع مخروطًا باتساع 20° لا يتجاوز 0.60 م فيقرأ القريب بالسنتيمتر الخشن، والليدار يبثّ أشعته إلى مدى 2.2 م فيقرأ الجدار بالأمتار حتى منزلتين. خمس حواس تعني خمسة أسئلة مختلفة عن الممر نفسه، ولهذا لا تعوّض إحداها الأخرى.",
        "وهنا الدرس الأصعب: لا حساس كامل، وكل قراءة تحمل تشتتها. المسافة نفسها 0.40 م قيست عشرين مرة عند خطوة التوقف فتوزعت النقاط حول الخط الحقيقي بمتوسط يستقر قربه وتشتت بضعة أعشار من السنتيمتر — فتُقرأ الحقيقة «متوسط ± تشتت» لا رقمًا واحدًا. لهذا تمزج الروبوتات الحقيقية الحزمة كلها: كل حساسة عمياء في مكان تغطيه جارتها، ودمج الحساسات هو فن الروبوت الحقيقي لا امتلاك حساسة سحرية."
      ],
      "analogy": {
        "title": "غرفة مظلمة وخمس حواس",
        "text": "امشِ في غرفة مظلمة نحو جدار: خطواتك تعدّ المسافة كما يعدّ المُشفِّر نقراته، وأذنك الداخلية تحسّ ميلك لحظة بلحظة كما يقرأ الـIMU زاوية الروبوت، وضوء هاتفك يكشف الجدار من بعيد كما يبثّ الليدار أشعته. لن تثق بخطوة أخيرة واحدة — تمتد يدك لتلمس الجدار بنفسك: التكرار والمزج هما ما يصنع اليقين"
      },
      "keyTerms": [
        {
          "term": "Proprioceptive",
          "ar": "داخلي الحسّ",
          "definition": "حواس تقيس الروبوت نفسه: نقرات العجلات وزاوية الاتجاه"
        },
        {
          "term": "Exteroceptive",
          "ar": "خارجي الحسّ",
          "definition": "حواس تقيس العالم من حول الروبوت: المسافة والصورة والمحيط"
        },
        {
          "term": "Encoder",
          "ar": "المُشفِّر",
          "definition": "عدّاد نقرات على العجلة: 12 نقرة للفة، واللفة الواحدة ≈ 0.377 م"
        },
        {
          "term": "IMU",
          "ar": "وحدة القياس بالقصور الذاتي",
          "definition": "حساس الاتجاه والتسارع: يقرأ ميل الجسد — هنا تمايل بين −8° و+8°"
        },
        {
          "term": "Ultrasonic cone",
          "ar": "مخروط الألتراسونيك",
          "definition": "شعاع صوتي باتساع 20° ومدى 0.60 م يقرأ أقرب عقبة بالسنتيمتر الخشن"
        },
        {
          "term": "FOV",
          "ar": "مجال الرؤية",
          "definition": "زاوية ما تراه الكاميرا — 60° هنا: ما يخرج من المخروط لا يُرى ولا يُعدّ"
        }
      ],
      "realWorld": [
        "روبوتات المستودعات (AMR) تحمل مصفوفات ألتراسونيك على أطرافها مع مصدّ احتياطي: الحساس يقيس العوائق القريبة والمصدّ يحسم ما يفوّته — دمج الحواس عمليّ لا نظري",
        "مكنسة الروبوت تنصّب حساسات سقوط تحت جسمها: قياس المسافة لأسفل مرارًا وتكرارًا هو ما يوقفها قبل حافة الدرج — القياس الواحد لا يكفي أبدًا",
        "هاتفك يضبط التركيز قبل كل صورة بنبضة ضوء تقيس المسافة — مقياس زمن طيران مصغّر يعمل على مبدأ الليدار نفسه"
      ]
    },
    "en": {
      "title": "The Sensor Suite",
      "tagline": "The robot's eyes, touch, and balance",
      "overview": [
        "A small rover stands at (0.40, 0.60) and launches toward a wall rising at 2.00 m at 0.30 m/s, stopping itself where exactly 0.40 m remain between it and the wall. Everything it knows about the ride comes from five senses in two families and no third: proprioception reads the robot itself — the encoder counts wheel ticks and the IMU reads the heading angle — while exteroception reads the world — lidar, ultrasonic and camera measure what lies ahead. The lesson opens the scene with all five readings at once, then puts each sensor under the microscope step by step with real numbers in every reading.",
        "Notice how the questions and tools differ: the encoder knows one revolution equals 2π×0.06 ≈ 0.377 m, so it computes distance from ticks alone with no eye at all, and the IMU reads the heading sway between −8° and +8° while seeing nothing of the corridor. The exteroceptive side grades its precision: the camera owns a 60° field of view and counts the tagged landmark as long as it stays inside its wedge, the ultrasonic casts a 20° cone reaching no farther than 0.60 m and reads the near field in coarse centimetres, and the lidar casts beams to 2.2 m and reads the wall in metres to two decimals. Five senses mean five different questions about the same corridor — which is why none substitutes for another.",
        "And here is the harder lesson: no sensor is complete, and every reading carries its own scatter. The very same 0.40 m was measured twenty times at the stopping step, the dots spreading around the true line with a mean settling near it and a scatter of a few tenths of a centimetre — so the truth reads «mean ± spread», never a single number. That is why real robots fuse the whole suite: each sensor is blind somewhere a neighbour covers, and sensor fusion is the real robot's craft, not a magic sensor."
      ],
      "analogy": {
        "title": "A dark room and five senses",
        "text": "Walk through a dark room toward a wall: your steps count the distance the way the encoder counts ticks, your inner ear feels your tilt moment by moment the way the IMU reads the rover's angle, and your phone's light reveals the wall from afar the way the lidar casts its beams. You never trust one last step — you reach out and touch the wall yourself: repetition and fusion are what make certainty"
      },
      "keyTerms": [
        {
          "term": "Proprioceptive",
          "ar": "داخلي الحسّ",
          "definition": "Senses that measure the robot itself: wheel ticks and heading angle"
        },
        {
          "term": "Exteroceptive",
          "ar": "خارجي الحسّ",
          "definition": "Senses that measure the world around the robot: distance, image, surroundings"
        },
        {
          "term": "Encoder",
          "ar": "المُشفِّر",
          "definition": "A tick counter on the wheel: 12 ticks per revolution, one revolution ≈ 0.377 m"
        },
        {
          "term": "IMU",
          "ar": "وحدة القياس بالقصور الذاتي",
          "definition": "The orientation and acceleration sensor: it reads the body's tilt — here a sway between −8° and +8°"
        },
        {
          "term": "Ultrasonic cone",
          "ar": "مخروط الألتراسونيك",
          "definition": "A 20° sound cone with a 0.60 m reach reading the nearest obstacle in coarse centimetres"
        },
        {
          "term": "FOV",
          "ar": "مجال الرؤية",
          "definition": "The angle the camera sees — 60° here: whatever leaves the wedge is neither seen nor counted"
        }
      ],
      "realWorld": [
        "Warehouse AMRs carry ultrasonic arrays on their flanks with a backup bumper: the sensor measures nearby obstacles and the bumper settles whatever it misses — fusion in practice, not in theory",
        "Your robot vacuum installs cliff sensors under its body: measuring the distance downward again and again is what stops it before a stair edge — a single reading is never enough",
        "Your phone focuses before every shot with a light pulse that measures distance — a miniature time-of-flight meter working on the very principle of the lidar"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "inside-out",
          "title": "من الداخل إلى الخارج",
          "narration": "خمس حواس تنبض دفعة واحدة فوق جسد واحد: المُشفِّر والـIMU من عائلة داخلي الحسّ — يقرآن الروبوت نفسه — والليدار والألتراسونيك والكاميرا من خارجي الحسّ — تقيس العالم أمام الجسم. عند لحظة الانطلاق عند (0.40, 0.60) تُقرأ معًا: السرعة 0.30 م/ث، والزاوية 0.0°، والجدار يقع على 1.60 م والليدار مداه 2.2 م فيقرؤه، والمعلم المرمّز داخل مجال الرؤية فيعدّ الكاميرا «معالم: ١»، ومخروط الألتراسونيك صامت لأن الجدار أبعد من 0.60 م. كل حاسة تجيب عن سؤال مختلف عن الممر نفسه — ولهذا لا تعوّض واحدة الأخرى.",
          "duration": 10
        },
        {
          "id": "encoder",
          "title": "المُشفِّر يعدّ لفات العجلة",
          "narration": "عجلة نصف قطرها 0.06 م عليها 12 نقرة تدور بـ ω = v/r = 0.30/0.06 = 5.0 راديان/ث: اللفة الواحدة 2π×0.06 ≈ 0.377 م وكل نقرة ≈ 3.1 سم. رحلة الدرس كلها من 0.40 إلى 1.60 م تعني 1.20 م أي 3.2 لفة — نحو 38 نقرة يملأها العدّاد في سجله الصغير بينما تنمو القراءة s = v·t بمقدار 0.30 م كل ثانية. خطأ شائع: النقرات تعدّ الدوران لا التقدم — عجلة تنزلق على أرض مبللة ترفع العدّ والروبوت واقف مكانه.",
          "duration": 12
        },
        {
          "id": "imu",
          "title": "الـIMU يحسّ التمايل",
          "narration": "بينما يسير الروبوت تتمايل معه ثلاثيُّ المحاور الجسدي ويثبت ثلاثيُّ العالم في مكانه: θ(t) = 8°·sin(2πt) — +8° عند 0.25 ث، صفر عند 0.5 ث، −8° عند 0.75 ث، وتتكرر الدورة كل ثانية. ولأن الاتجاه يتغير فعلاً ينعطف الأثر المرسوم منحنيًا خفيفًا: مسار مستقيم مع ثلاثي دوّار هندسة كاذبة. أذنك الداخلية هي الـIMU الشخصي — هي التي تخبرك أنك تميل قبل أن تسقط.",
          "duration": 10
        },
        {
          "id": "camera",
          "title": "مجال رؤية ومخروط عريض",
          "narration": "الكاميرا تحمل مجال رؤية 60° فتلتقط المعلم المرمّز عند (1.85, 0.95) من وضعية الانطلاق — يقع على 13.6° من محور النظر داخل حدود ±30° — لكن بعد 0.84 م من السير تتجاوز زاويته 30° فيخرج من المخروط ويعود العد صفرًا. وبجانبها يشع الألتراسونيك مخروطًا باتساع 20° لا يتجاوز 0.60 م: صامت عند الانطلاق لأن الجدار على 1.60 م خارج مداه، وعند التوقف يقرأ 40 سم بالتقريب. خطأ شائع: الألتراسونيك ليس ليدار رخيصًا — مخروطه العريض وقصير المدى يجعله أبطأ دقةً وليس نسخة أصغر. روبوتات المستودعات تعرف هذه المقايضة جيدًا: مصفوفات ألتراسونيك على الأطراف للعوائق القريبة ومصدّ احتياطي يحسم ما يفوّته الحساس.",
          "duration": 12
        },
        {
          "id": "lidar",
          "title": "متوسط وتشتت عند الجدار",
          "narration": "يتوقف الروبوت عند (1.60, 0.60) والجدار أمامه على 0.40 م بالضبط: الليدار يقرأ d = 0.40 م مباشرة. ثم يُعاد القياس عشرين مرة محسومة البذرة فتتناثر النقاط حول الخط الحقيقي 0.40 م بمتوسط يستقر قربه وتشتت بضعة أعشار من السنتيمتر (σ ≈ 0.6 سم) — والقراءة تصبح «متوسط ± تشتت» لا رقمًا واحدًا. خطأ شائع: قياس واحد لا يعني شيئًا — التشتت هو جزء من القراءة. مكنسة بيتكم تفعل المثل قبل كل حافة درج: حساسات السقوط تقيس المسافة لأسفل مرارًا، والتكرار هو ما يوقفها قبل الهاوية.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "inside-out",
          "title": "From the inside out",
          "narration": "Five senses pulse at once over one body: the encoder and IMU from the proprioceptive family — reading the robot itself — and the lidar, ultrasonic and camera from the exteroceptive family — measuring the world ahead. At the launch instant (0.40, 0.60) they read together: speed 0.30 m/s, heading 0.0°, the wall at 1.60 m with the lidar's 2.2 m reach covering it, the tagged landmark inside the field of view so the camera counts «landmarks: 1», and the ultrasonic cone silent because the wall is beyond its 0.60 m reach. Each sense answers a different question about the same corridor — which is why none replaces another.",
          "duration": 10
        },
        {
          "id": "encoder",
          "title": "The encoder counts wheel turns",
          "narration": "A wheel of radius 0.06 m carries 12 ticks and spins at ω = v/r = 0.30/0.06 = 5.0 rad/s: one revolution is 2π×0.06 ≈ 0.377 m and each tick ≈ 3.1 cm. The lesson's whole ride, from 0.40 to 1.60 m, is 1.20 m — about 3.2 revolutions, some 38 ticks filling its little register while the reading s = v·t grows 0.30 m every second. Common mistake: ticks count rotation, not progress — a wheel slipping on a wet floor raises the count while the rover stands still.",
          "duration": 12
        },
        {
          "id": "imu",
          "title": "The IMU feels the sway",
          "narration": "As the rover rolls, its body triad sways with it while the world triad stays put: θ(t) = 8°·sin(2πt) — +8° at 0.25 s, zero at 0.5 s, −8° at 0.75 s, repeating every second. And because the heading truly changes, the drawn path bends into a slight curve: a straight line with a rotating triad would be false geometry. Your inner ear is the personal IMU — it tells you that you are tilting before you fall.",
          "duration": 10
        },
        {
          "id": "camera",
          "title": "A field of view and a wide cone",
          "narration": "The camera owns a 60° field of view and catches the tagged landmark at (1.85, 0.95) from the start pose — it sits 13.6° off the viewing axis, inside the ±30° limit — but after 0.84 m of driving its angle passes 30°, it leaves the wedge, and the count returns to zero. Beside it the ultrasonic casts a 20° cone reaching no farther than 0.60 m: silent at launch because the wall is 1.60 m away, and at the stop it reads 40 cm rounded. Common mistake: ultrasonic is not a cheap lidar — its wide cone and short reach make it coarser, not a smaller copy. Warehouse robots know this trade well: ultrasonic arrays on the flanks for close obstacles, and a bumper to settle whatever the sensor misses.",
          "duration": 12
        },
        {
          "id": "lidar",
          "title": "Mean and spread at the wall",
          "narration": "The rover halts at (1.60, 0.60) with the wall exactly 0.40 m ahead: the lidar reads d = 0.40 m straight away. Then the same distance is measured twenty times, seeded and deterministic, and the dots scatter around the true 0.40 m line with a mean settling near it and a spread of a few millimetres — under a centimetre (the exact σ rides the stage readout) — the reading becomes «mean ± spread», never one number. Common mistake: a single measurement means nothing — the scatter is part of the reading. Your vacuum does the same before every stair edge: its cliff sensors measure the distance downward again and again, and repetition is what stops it before the fall.",
          "duration": 14
        }
      ]
    },
    "loop": {
      "ar": "الروبوت ينطلق نحو الجدار والقراءات الخمس تعدّ تنازليًا، ثم يقف على بعد 0.40 م فتتناثر نقاط القياس العشرين حول الخط الحقيقي ويستقر المتوسط، ويرجع أخيرًا إلى نقطة البداية فتعود القراءات كلها إلى قيمها الأولى",
      "en": "The rover rolls toward the wall while the five readings count down, stops at a 0.40 m gap as twenty measurement dots scatter around the true line and the mean settles, then backs up to the start where every reading returns to its first value"
    },
    "motionIdeas": [
      {
        "id": "approach-drive",
        "ar": "يجوب الروبوت الممر بسرعة ثابتة ومساره انحناء خفيف يقرأه الجايروسكوب",
        "en": "the rover drives the bay at constant speed, its path bending gently with the gyro's wander",
        "steps": [
          1,
          2
        ]
      },
      {
        "id": "lidar-sweep",
        "ar": "أشعة الليدار تلمس الجدار فترسم نقاطه الحقيقية",
        "en": "the lidar rays strike the wall and paint its true hit points",
        "steps": [
          0,
          4
        ]
      },
      {
        "id": "lidar-countdown",
        "ar": "قراءة المسافة تنخفض مع كل اقتراب حتى تستقر عند ٤٠ سم",
        "en": "the distance readout falls with every approach until it settles at 40 cm",
        "steps": [
          4
        ]
      },
      {
        "id": "ultra-breathe",
        "ar": "مخروط الألتراسونيك يتنفس مع الحركة وصداه الأقرب يظهر عند المدى",
        "en": "the ultrasonic cone breathes with the motion, its nearest echo shown at range",
        "steps": [
          0,
          3
        ]
      },
      {
        "id": "cam-glide",
        "ar": "مجال رؤية الكاميرا ينزلق مع الروبوت نحو المعلم",
        "en": "the camera's field of view glides with the rover toward the landmark",
        "steps": [
          0,
          3
        ]
      },
      {
        "id": "cam-lock",
        "ar": "صندوق الكشف ينبض حول المعلم حين يدخل مجال الرؤية",
        "en": "the detection box pulses around the landmark the moment it enters the FOV",
        "steps": [
          3
        ]
      },
      {
        "id": "noise-scatter",
        "ar": "عشرون قياسًا لنفس المسافة تتناثر حول خط الحقيقة",
        "en": "twenty readings of the same distance scatter around the true line",
        "steps": [
          4
        ]
      }
    ]
  };
