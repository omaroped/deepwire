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
        "قبل أن يفكّر الروبوت أو يتحرك، عليه أن يحسّ. والحساسات تنقسم عائلتين لا ثالث لهما: حواس الجسد بذاته، تسمى الإحساس الذاتي — المُشفِّر يعدّ نقرات المفصل والعجلة فتعرف الروبوت زاوية كل مفصل، ووحدة القياس بالقصور الذاتي (IMU) تقيس الميل والدوران فيعرف أنه مائل. وحواس العالم من حوله، تسمى الإحساس الخارجي — الكاميرا ترى، والليدار والموجات فوق الصوتية تقيسان المسافة.",
        "لاحظوا أن كل حساس يجيب عن سؤال مختلف: المُشفِّر يسأل «كم دار المفصل؟»، والـIMU يسأل «بأي اتجاه أميل الآن؟»، والكاميرا تسأل «ما الذي أمامي؟»، والليدار يسأل «كم تبعد العقبة؟». لهذا لا تستبدل حاسة بأخرى؛ الجسم البشري نفسه يمزج الأربع: توازنك الداخلي، وشعورك بموضع أطرافك وأنت مغمض العينين، وعيناك التي تقرأ العالم.",
        "وهنا يفشل الوهم الأخطر: لا يوجد حساس كامل. الليدار ينزعج من الأسطح العاكسة كالزجاج، والمُشفِّر ينحرف تراكميًا مع كل دورة، والـIMU يراكم الخطأ كلما طال الزمن. والحل التي تعمل بها كل الروبوتات الحقيقية ليست حساسًا أفضل، بل مزج حزمة كاملة — كل حساس عميٌ في مكان يغطيه الآخر. هذا المزج اسمه دمج الحساسات، وهو فن الروبوت الحقيقي."
      ],
      "analogy": {
        "title": "أغلقوا أعينكم",
        "text": "ارفعوا ذراعكم وأغمضوا أعينكم: تعرفون موضعها بدقة بلا أي رؤية — هذا إحساس الجسد بذاته، وهو ما يفعله المُشفِّر والـIMU للروبوت. أما معرفة ما يقع أمامكم فيحتاج عينًا — وهذه عالم الكاميرا والليدار: حواس خارجية تلمس العالم من بعيد"
      },
      "keyTerms": [
        {
          "term": "Proprioceptive",
          "ar": "الإحساس الذاتي",
          "definition": "حواس تقيس الروبوت نفسه: زوايا مفاصله وميله وسرعة عجلاته"
        },
        {
          "term": "Exteroceptive",
          "ar": "الإحساس الخارجي",
          "definition": "حواس تقيس العالم حول الروبوت: الصورة والمسافة وشكل المحيط"
        },
        {
          "term": "Encoder",
          "ar": "المُشفِّر",
          "definition": "عدّاد نقرات على المفصل أو العجلة يترجم الدوران إلى زاوية ومسافة"
        },
        {
          "term": "IMU",
          "ar": "وحدة القياس بالقصور الذاتي",
          "definition": "حساس يقيس الاتجاه والتسارع فيعرف الروبوت ميله ودورانه"
        },
        {
          "term": "Camera",
          "ar": "الكاميرا",
          "definition": "عين تلتقط أغنى صورة في الحزمة كلها، وتحتاج برمجية تفهم بكسلاتها"
        },
        {
          "term": "LiDAR",
          "ar": "الليدار",
          "definition": "حساس مسافة يرسل نبضات ضوئية فيرسم محيطه بدقة — وينزعج من الأسطح العاكسة"
        }
      ],
      "realWorld": [
        "المنظّف الروبوتي الذي يمشي في بيتكم يرسم خريطة الأوضة بدمج ليدار وعدادات عجلات — المسح والتنقل معًا يُبنى على هذه الحزمة",
        "روبوتات المستودعات ذاتية التنقل تمزج الكاميرا والليدار ووحدة القياس بالقصور في قراءة واحدة، لأن لكل حساس عمىً يغطيه الآخر",
        "الكاميرا أرخص الحساسات وأغناها معلوماتٍ، لكنها أعمى الحساسات بلا برمجية تفسّر بكسلاتها — لهذا درس كامل قادم عن الرؤية"
      ]
    },
    "en": {
      "title": "The Sensor Suite",
      "tagline": "The robot's eyes, touch, and balance",
      "overview": [
        "Before a robot thinks or moves, it has to sense. Sensors come in exactly two families: the body's senses of itself, called proprioception — the encoder counts ticks at the joint and wheel so the robot knows each joint's angle, and the inertial measurement unit (IMU) measures tilt and rotation so it knows it is leaning. And the senses of the world around it, called exteroception — the camera sees, while LiDAR and ultrasonic pulses measure distance.",
        "Notice that each sensor answers a different question: the encoder asks «how far did the joint turn?», the IMU asks «which way am I tilted right now?», the camera asks «what is in front of me?», the LiDAR asks «how far is the obstacle?». That is why no sense replaces another; your own body mixes all of them — your inner balance, your feel for where your limbs are with eyes closed, and your eyes reading the world.",
        "And here the most dangerous illusion fails: no sensor is complete. LiDAR struggles with reflective surfaces like glass, the encoder drifts cumulatively with every turn, and the IMU accumulates error the longer it runs. The solution every real robot uses is not a better sensor but a fused suite — each sensor is blind somewhere the others cover. This blending is called sensor fusion, and it is the real robot's craft."
      ],
      "analogy": {
        "title": "Close your eyes",
        "text": "Raise your arm and close your eyes: you know exactly where it is with no vision at all — that is the body sensing itself, which is what the encoder and IMU do for a robot. But knowing what stands in front of you needs an eye — that is the world of the camera and LiDAR: external senses that touch the world from afar"
      },
      "keyTerms": [
        {
          "term": "Proprioceptive",
          "ar": "الإحساس الذاتي",
          "definition": "Senses that measure the robot itself: its joint angles, tilt, and wheel speeds"
        },
        {
          "term": "Exteroceptive",
          "ar": "الإحساس الخارجي",
          "definition": "Senses that measure the world around the robot: images, distance, and the shape of surroundings"
        },
        {
          "term": "Encoder",
          "ar": "المُشفِّر",
          "definition": "A tick counter on the joint or wheel that turns rotation into angle and distance"
        },
        {
          "term": "IMU",
          "ar": "وحدة القياس بالقصور الذاتي",
          "definition": "A sensor measuring orientation and acceleration so the robot knows its tilt and spin"
        },
        {
          "term": "Camera",
          "ar": "الكاميرا",
          "definition": "An eye capturing the richest image in the whole suite — needing software to understand its pixels"
        },
        {
          "term": "LiDAR",
          "ar": "الليدار",
          "definition": "A distance sensor that sends light pulses and maps its surroundings precisely — and struggles with reflective surfaces"
        }
      ],
      "realWorld": [
        "The robot vacuum wandering your home maps the room by fusing LiDAR with wheel encoders — mapping and navigation are built on this suite",
        "Autonomous warehouse robots fuse camera, LiDAR and IMU into a single reading, because each sensor is blind where the others cover",
        "The camera is the cheapest and richest sensor of all, yet the blindest without software that interprets its pixels — which is why a full lesson on vision is coming"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "inside-out",
          "title": "من الداخل إلى الخارج",
          "narration": "نبدأ من الداخل: الروبوت الذي لا يعرف مفاصله لا يعرف شيئًا عن العالم. أولًا حواس الجسد بذاته، ثم حواس العالم — اتبعوا النقاط المضيئة واحدة واحدة.",
          "duration": 10
        },
        {
          "id": "encoder",
          "title": "المُشفِّر: عدّاد النقرات",
          "narration": "على المفصل والعجلة عدّاد صغير: كل دورة تدفع نقرات في السلسلة، وكل نقرة زاوية. مئات النقرات تعني مسافة مشيّة. هذا إحساس الجسد بأنقى صوره — بلا عين ولا لمس.",
          "duration": 11
        },
        {
          "id": "imu",
          "title": "الـIMU: ميزان الروبوت",
          "narration": "وحدة القياس بالقصور تجمع جيروسكوبًا ومقياس تسارع: هي التي تعلم الروبوت أنه يميل أو يدور أو يتسارع. ميزانك الداخلي وأنت تمشي — هذا هو بالضبط، لكن من دون دوخة.",
          "duration": 11
        },
        {
          "id": "camera",
          "title": "الكاميرا: العين",
          "narration": "الآن نخرج إلى العالم: الكاميرا تلتقط أغنى صورة في الحزمة كلها — ملايين البكسلات دفعة واحدة. لكنها أرقام صمّاء بلا برمجية تفهمها، ولا ترى شيئًا في الظلام الدامس.",
          "duration": 11
        },
        {
          "id": "lidar",
          "title": "الليدار: مقياس المسافة",
          "narration": "الليدار والموجات فوق الصوتية يقيسان البعد بالنبضات: يرسلان ويستقبلان ويحسبان. وتذكّروا الخلاصة الأهم: لا حساس كامل — الليدار ينزعج من الزجاج، والمُشفِّر ينحرف، والـIMU يراكم الخطأ — لذلك تمزج الروبوتات الحقيقية الحزمة كلها.",
          "duration": 13
        }
      ],
      "en": [
        {
          "id": "inside-out",
          "title": "From the inside out",
          "narration": "We start inside: a robot that does not know its own joints knows nothing about the world. First the body's senses, then the world's senses — follow the glowing points one by one.",
          "duration": 10
        },
        {
          "id": "encoder",
          "title": "The encoder: tick counter",
          "narration": "On the joint and wheel sits a small counter: every rotation pushes ticks down the chain, and each tick is an angle. Hundreds of ticks mean a distance traveled. This is the body's sense at its purest — no eye, no touch.",
          "duration": 11
        },
        {
          "id": "imu",
          "title": "The IMU: the robot's balance",
          "narration": "The inertial measurement unit packs a gyroscope and an accelerometer: it is what tells the robot it is tilting, spinning or accelerating. Your inner balance as you walk — exactly this, minus the dizziness.",
          "duration": 11
        },
        {
          "id": "camera",
          "title": "The camera: the eye",
          "narration": "Now we step out to the world: the camera captures the richest image in the whole suite — millions of pixels at once. But it is mute numbers without software to understand them, and it sees nothing in pitch darkness.",
          "duration": 11
        },
        {
          "id": "lidar",
          "title": "LiDAR: the distance meter",
          "narration": "LiDAR and ultrasonic pulses measure distance by sending and receiving and counting. And remember the key summary: no sensor is complete — LiDAR hates glass, encoders drift, IMUs accumulate error — so real robots fuse the whole suite.",
          "duration": 13
        }
      ]
    },
    "loop": {
      "ar": "جسد الروبوت في الوسط وأربع حواس تنبض حوله: نقرات المُشفِّر، وميل الـIMU، وصورة الكاميرا، ونبضات الليدار — والعالم يُقرأ من كل الجهات",
      "en": "The robot's body at the center with four senses pulsing around it: encoder ticks, IMU tilt, a camera frame, LiDAR pulses — the world read from every direction"
    }
  };
