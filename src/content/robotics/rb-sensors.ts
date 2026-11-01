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
          "title": "حواس الروبوت من الداخل والخارج",
          "narration": "الفكرة: تنقسم حواس الروبوت إلى عائلتين رئيسيتين: داخلي الحسّ يقرأ حالة الجسم ومفاصله، وخارجي الحسّ يستشعر البيئة المحيطة به. على المسرح خمس حواس على جسد واحد: اثنتان تحسّان بالجسد نفسه وثلاث يحسّون بالعالم، وتحت كل حسّاس قراءته الحية. مثال بالأرقام: يقف الروبوت عند (0.40, 0.60) م بسرعة 0.30 م/ث؛ فيقرأ داخلي الحسّ زاوية 0.0°، بينما يقيس خارجي الحسّ جدارًا على بعد 1.60 م بليدار مداه 2.2 م، وترصد الكاميرا معلماً داخل مخروط 60° بينما يصمت الألتراسونيك لأن مداه 0.60 م فقط. خطأ شائع: ظنّ أن حسّاسًا واحدًا جيدًا يغني عن البقية — كل حسّ يعمى عن شيء: المُشفِّر لا يرى الانزلاق، والكاميرا لا تعطي مسافة، والليدار وحده لا يكفي؛ ولذلك تُدمج الحواس. في الواقع: حزم الروبوتات في ROS 2 تعتمد رسائل sensor_msgs/LaserScan للمحيط وsensor_msgs/Imu للاتزان الداخلي.",
          "duration": 12
        },
        {
          "id": "encoder",
          "title": "المشفر وعد دورات العجلة",
          "narration": "الفكرة: يقيس المُشفِّر (Encoder) عدد نبضات دوران العجلة لحساب المسافة والسرعة التراكمية بحسابات الحركة المجردة (Odometry). على المسرح كل دورة عجلة تدفع نقرات معدودة، والشريحتان تقرآن الممشى والسرعة أمامكم — حسّ داخلي بلا عين. مثال بالأرقام: تدور عجلة بنصف قطر 0.06 م تحوي 12 نبضة بسرعة زاوية 5.0 راد/ث؛ فتعادل اللفة الواحدة 0.377 م، وتستغرق رحلة 1.20 م مدة 4.0 ثوانٍ لتقطع نحو 3.2 لفة وتسجل 38 نبضة. خطأ شائع: افتراض أن نبضات المُشفِّر تقيس التقدم الفعلي دائمًا؛ فانزلاق العجلات على أرضية مبللة يزيد عدّ النبضات بينما الروبوت ثابت في مكانه. في الواقع: تستخدم الروبوتات الصناعية مثل TurtleBot3 مشفرات بصرية تربيعية تقرأ مئات النبضات لكل دورة لحساب موقع العجلات بدقة مليمترية.",
          "duration": 14
        },
        {
          "id": "imu",
          "title": "وحدة القصور الذاتي ورصد التمايل",
          "narration": "الفكرة: تقيس وحدة القصور الذاتي (IMU) التسارع الخطي والسرعة الزاوية لحساب اتجاه الروبوت وتمايله في الفضاء ثلاثي الأبعاد. على المسرح إطار الجسد يدور مع الروبوت وإطار العالم لا يتحرك أبدًا، وقوس الاتجاه يرسم التذبذب بين حدوديه. مثال بالأرقام: يتمايل الروبوت بزاوية θ(t) تتراوح بين −8° و+8° خلال مسار 4 ثوانٍ؛ فيدور إطار الإحداثيات الجسدي بينما يظل إطار العالم ثابتًا، ليعود الروبوت إلى زاوية 0° تمامًا عند خط التوقف. خطأ شائع: الاعتقاد بأن الروبوت يسير في خط مستقيم دائمًا دون تصحيح؛ فعدم تعويض تذبذب الزوايا يراكم انحرافًا تدريجيًا يبعد الروبوت عن هدفه. في الواقع: تستخدم منصات الروبوتات وحدات IMU مصغرة مثل Bosch BNO055 وMPU-6050 لتقدير الاتجاه بدمج مقاييس التسارع مع الجيروسكوب.",
          "duration": 14
        },
        {
          "id": "camera",
          "title": "مجال رؤية الكاميرا ومخروط الألتراسونيك",
          "narration": "الفكرة: تُوفّر الكاميرا معلومات غنية بزاوية رؤية واسعة، بينما يكتشف الألتراسونيك الأجسام القريبة بنبضات صوتية خشنة وبتكلفة منخفضة. على المسرح الكاميرا تعدّ المعالم داخل مخروطها الواسع وفوق الصوتي يرنّ بأقرب صدى بسنتيمترات تقريبية — معًا يغطيان المدى القريب. مثال بالأرقام: ترصد كاميرا بمجال رؤية 60° معلمًا عند (1.85, 0.95) بزاوية 13.6° في البداية لكنه يخرج خارج نطاق 30° عند التوقف بزاوية 54.5°، بينما يقرأ الألتراسونيك بمخروط 20° مسافة 0.40 م عند الاقتراب من الجدار. خطأ شائع: معاملة الألتراسونيك كبديل رخيص لليدار؛ فالمخروط الصوتي العريض يفتقر للدقة الزاوية ويعاني من انعكاسات مضللة عند الأسطح المائلة. في الواقع: تعتمد روبوتات المستودعات علامات AprilTag أو ArUco مع الكاميرات للملاحة الدقيقة، مع حساسات ألتراسونيك كمصدات أمان استباقية.",
          "duration": 14
        },
        {
          "id": "lidar",
          "title": "تشتت قياسات الليدار عند الجدار",
          "narration": "الفكرة: يطلق الليدار حزم ضوئية لحساب المسافات بدقة ملليمترية، وتخضع القراءات دائمًا لتشتت إحصائي يستوجب التعبير عنها بمتوسط وهامش خطأ. على المسرح العيّنات تتراكم حول خط المسافة الحقيقية، وخطا المتوسط والتشتت يقرآن قدر الثقة، تحت شارة «قياس واحد ليس أبدًا الحقيقة». مثال بالأرقام: يقف الروبوت على بعد 0.40 م من الجدار؛ فيسجل 20 قياسًا متكررًا تتوزع حول المسافة الحقيقية بتشتت معياري 6 مم ومتوسط 398 مم. خطأ شائع: الاعتماد على قياس مفرد واعتباره حقيقة مطلقة؛ فالضجيج الإحصائي يجعل القراءة المفردة عرضة للخطأ ما لم تُدمج عبر مرشحات احتمالية. في الواقع: تستخدم حزم الملاحة مثل Nav2 في ROS 2 حساسات LiDAR من شركات مثل SICK وVelodyne لإنشاء خرائط ثنائية الأبعاد وتحديث مصفوفة التكلفة. سؤال سريع: لماذا يُفضّل دمج حساسات متعددة (ليدار وكاميرا ومشفرات) بدل الاعتماد على حساسة واحدة؟ أ) لتقليل استهلاك البطارية فقط ب) لأن كل حساسة تعوض نقاط عمى وضعف الحساسات الأخرى ج) لأن القوانين تمنع تشغيل حساسة واحدة. الجواب: ب.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "inside-out",
          "title": "Robot senses from inside out",
          "narration": "The idea: Robotic sensors divide into two principal families: proprioceptive sensors measuring internal body states, and exteroceptive sensors perceiving the surrounding environment. On stage five senses ride one body: the pair feeling the body itself and the trio feeling the world, each sensor with its live reading underneath. Worked example: The rover stands at (0.40, 0.60) m cruising at 0.30 m/s; proprioception reads 0.0° heading, while exteroception reads a wall at 1.60 m via a 2.2 m range lidar, detects a landmark inside the 60° camera wedge, and leaves the 0.60 m ultrasonic silent. Common mistake: thinking one good sensor is enough — every sense is blind to something: the encoder never sees slip, the camera gives no distance, the lidar alone does not suffice; that is why the senses fuse. In real life: ROS 2 packages subscribe to sensor_msgs/LaserScan for environment geometry and sensor_msgs/Imu for internal body balance.",
          "duration": 12
        },
        {
          "id": "encoder",
          "title": "Encoder counting wheel revolutions",
          "narration": "The idea: An encoder counts wheel rotation pulses to compute cumulative travel distance and linear velocity using odometry math. On stage every wheel revolution pushes ticks while the chips read travelled and speed in front of you — an inner sense with no eyes. Worked example: A wheel with radius 0.06 m and 12 ticks spins at angular velocity 5.0 rad/s; one revolution covers 0.377 m, and a 1.20 m drive takes 4.0 s completing 3.2 turns and accumulating 38 ticks. Common mistake: Assuming encoder ticks always reflect ground progress; wheel slippage on slick surfaces inflates the tick count while the rover remains stationary. In real life: Mobile bases like TurtleBot3 employ optical quadrature encoders reading hundreds of counts per revolution for millimetre wheel position tracking.",
          "duration": 14
        },
        {
          "id": "imu",
          "title": "Inertial unit sensing heading sway",
          "narration": "The idea: An Inertial Measurement Unit (IMU) reads linear accelerations and angular velocities to maintain orientation tracking in 3D space. On stage the body frame turns with the rover while the world frame never moves, and the heading arc draws the wobble between its bounds. Worked example: The rover sways with heading θ(t) oscillating between −8° and +8° over a 4-second drive; the body frame triad rotates while the world frame stays fixed, returning to exactly 0° at the stop line. Common mistake: Believing a robot drives perfectly straight without gyro feedback; unmonitored angular oscillations cause severe cumulative trajectory drift. In real life: Modern rovers embed 6-axis or 9-axis MEMS chips like Bosch BNO055 or MPU-6050 running onboard fusion filters to maintain orientation.",
          "duration": 14
        },
        {
          "id": "camera",
          "title": "Camera field and ultrasonic cone",
          "narration": "The idea: Cameras supply rich semantic vision across a wide viewing wedge, whereas ultrasonic sensors detect proximate obstacles using coarse, low-cost sound echoes. On stage the camera counts landmarks inside its wide wedge while the ultrasonic pings its nearest echo in coarse centimetres — together they cover the near field. Worked example: A 60° FOV camera detects a landmark at (1.85, 0.95) with initial bearing 13.6°, which leaves the 30° half-wedge at the stop line at 54.5°, while the 20° ultrasonic reads 0.40 m as it nears the wall. Common mistake: Treating ultrasonic sensors as budget lidars; wide acoustic cones lack angular resolution and suffer specular reflections on slanted walls. In real life: Logistics AMRs rely on visual fiducials like AprilTags or ArUco markers for positioning, pairing them with ultrasonic safety rings for short-range obstacle alerts.",
          "duration": 14
        },
        {
          "id": "lidar",
          "title": "Lidar measurement scatter at wall",
          "narration": "The idea: Lidar emits pulsed light beams for millimetre-range distance estimation, where physical measurements always exhibit statistical scatter requiring mean and variance modeling. On stage the samples pile around the true-distance line while the mean and the spread read your trust, under the chip that says a single reading is never the truth. Worked example: The rover halts 0.40 m from the wall; taking 20 successive readings reveals a normal distribution around the true gap with standard deviation 6 mm and mean 398 mm. Common mistake: Trusting a single raw measurement as absolute ground truth; sensor noise renders single pulses uncertain without probabilistic filtering. In real life: Navigation stacks such as ROS 2 Nav2 fuse LiDARs from SICK and Velodyne to build 2D occupancy grids and local costmaps. Quick check: Why do autonomous robots fuse multiple sensor types (lidar, camera, encoders) rather than relying on one? a) Solely to lower battery power consumption b) Because complementary sensors cover each other's blind spots and failure modes c) Because industrial regulations forbid single-sensor systems. Answer: b.",
          "duration": 15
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
