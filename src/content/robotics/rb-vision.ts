/* ============================================================
   rb-vision — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbVision: BilingualConcept = {
    "meta": {
      "id": "rb-vision",
      "module": "robotics",
      "phase": 3,
      "order": 1,
      "minutes": 7,
      "difficulty": 2
    },
    "ar": {
      "title": "الرؤية الحاسوبية",
      "tagline": "من البكسلات إلى «أرى الكوب»",
      "overview": [
        "الكاميرا لا ترى كوبًا على الطاولة؛ ترى شبكة ضخمة من الأرقام، كل رقم هو سطوع نقطة صغيرة. الرؤية الحاسوبية هي رحلة تحويل هذه الأرقام إلى معنى: من ملايين البكسلات الصامتة إلى جملة يفهمها الروبوت: «هذا كوب، وهو على بعد ذراع مني». وإن لم تتحول الأرقام إلى معنى بقيت الكاميرا عينًا بلا عقل.",
        "الرحلة تمرّ بمحطات واضحة: أولًا الحواف — أين يتغير السطوع بحدة؟ فهناك تختبئ حدود الأشياء. ثم الملامح: الزوايا والنقاط المميزة التي تُضاء في عين الروبوت كنجوم ثابتة يمكن التعرف عليها من زاوية أخرى. ثم يطابق المحرك هذه الملامح مع ما تعلمه من آلاف الصور، فيرتفع على الشاشة صندوق يحتضن الكوب مع اسمه ودرجة ثقة. وأخر المحطات قرار: أمسك؟ تجنّب؟ تابع البحث؟",
        "وانتبهوا للمفارقة: هناك مهام تسبق الحاسوب فيها عين الإنسان، وأخرى أصعب مما تتخيلون. تمييز كوب شفاف في إضاءة غريبة، أو وجه صديق من زاوية جديدة، يحتاج نماذج تدربت على ملايين الصور لا معادلة ذكية. لذلك نختار الكاميرا وهي أرخص الحساسات وأغناها بالمعلومات، ثم نعلّم الروبوت قاعدة الصناعة الذهبية: لا تثق بعينيك بلا تحقق — الرؤية تُدمَج مع الليدار والحساسات الأخرى كي يصير القرار آمنًا."
      ],
      "analogy": {
        "title": "من حروف إلى معنى",
        "text": "أنتم الآن لا ترون هذه السطور حروفًا منفصلة؛ عيونكم تلتقط الرموز وعقولكم تركّبها كلمات ثم أفكارًا — الرؤية الحاسوبية الرحلة نفسها، لكنها تبدأ من أرقام السطوع وتنتهي بجملة قرار"
      },
      "keyTerms": [
        {
          "term": "Pixel",
          "ar": "البكسل",
          "definition": "نقطة الصورة الواحدة؛ رقم سطوع في شبكة ضخمة"
        },
        {
          "term": "Edge",
          "ar": "الحافة",
          "definition": "خط تغيّر حاد في السطوع — غالبًا حدود شيء ما"
        },
        {
          "term": "Feature",
          "ar": "الملمة",
          "definition": "نقطة مميزة كالزوايا تُتعرف عليها من زوايا رؤية مختلفة"
        },
        {
          "term": "Detection",
          "ar": "التعرف",
          "definition": "صندوق يحيط بالشيء في الصورة مع اسمه ودرجة ثقته"
        },
        {
          "term": "Confidence",
          "ar": "درجة الثقة",
          "definition": "رقم يقيس كم الاحتمال أن التعرف صحيح، وعليه يمرّ القرار أو يُرفض"
        }
      ],
      "realWorld": [
        "في المستودعات تحدد الكاميرات المنصات والصناديق بينما يقيس الليدار الهندسة — حساسان يتكاملان ولا يتنافسان",
        "أنظمة القيادة الذاتية تحوّل فيديو الطريق إلى شاطئ من الأرقام ثم إلى مشاة وإشارات ومسارات خلال أجزاء من الثانية",
        "الكاميرا أرخص الحساسات وأغناها بالمعلومات، ومكتبة OpenCV وحدها تعلّم الطريق من الحواف إلى التعرف كمنهج كامل"
      ]
    },
    "en": {
      "title": "Computer Vision",
      "tagline": "From pixels to \"I see the cup\"",
      "overview": [
        "The camera does not see a cup on the table; it sees a huge grid of numbers, each one the brightness of a tiny point. Computer vision is the journey of turning those numbers into meaning: from millions of silent pixels to a sentence the robot understands: \"this is a cup, and it is within arm's reach.\" If the numbers never become meaning, the camera stays an eye without a mind.",
        "The journey passes through clear stations: first edges — where does brightness change sharply? That is where the borders of things hide. Then features: corners and distinctive points that light up in the robot's eye like fixed stars, recognizable from another viewing angle. Then the engine matches those features against what it learned from thousands of images, and a box rises on screen embracing the cup with its name and a confidence score. The final station is the decision: grab? avoid? keep searching?",
        "And mind the paradox: some tasks are easier for the computer than you would guess, and others are harder than you imagine. Telling apart a transparent cup in strange lighting, or a friend's face from a new angle, needs models trained on millions of images — not one clever equation. So we choose the camera, the cheapest and richest of all sensors, and then teach the robot the industry's golden rule: never trust your eyes without verification — vision is fused with LiDAR and other sensors so the decision lands safe."
      ],
      "analogy": {
        "title": "From letters to meaning",
        "text": "You are not reading these lines as separate letters; your eyes catch the symbols and your mind composes them into words and then ideas — computer vision runs the same journey, but it starts from brightness numbers and ends with a sentence of decision"
      },
      "keyTerms": [
        {
          "term": "Pixel",
          "ar": "البكسل",
          "definition": "One image point; a brightness number inside a huge grid"
        },
        {
          "term": "Edge",
          "ar": "الحافة",
          "definition": "A sharp change in brightness — usually the border of something"
        },
        {
          "term": "Feature",
          "ar": "الملمة",
          "definition": "A distinctive point such as a corner, recognizable from other viewpoints"
        },
        {
          "term": "Detection",
          "ar": "التعرف",
          "definition": "A box around the object in the image, with its name and confidence score"
        },
        {
          "term": "Confidence",
          "ar": "درجة الثقة",
          "definition": "A number measuring how likely the detection is right; the decision passes or rejects by it"
        }
      ],
      "realWorld": [
        "In warehouses cameras pick out pallets and boxes while LiDAR measures the geometry — two sensors completing, not competing",
        "Self-driving systems turn road video into a shoreline of numbers, then into pedestrians, signs and lanes within fractions of a second",
        "The camera is the cheapest and richest sensor of all, and the OpenCV library alone teaches the road from edges to detection as a full curriculum"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "pixels",
          "title": "الكاميرا ترى شبكة من الأرقام",
          "narration": "الفكرة: لا ترى الكاميرا أشياء أو مفاهيم، بل تلتقط شبكة ضخمة من البكسلات يعبّر كل منها عن شدة إضاءة رقمية مجردة. على المسرح الكوب نفسه لكن على هيئة شبكة أرقام: سطوع كل نقطة صغيرة مقروء أمامكم. مثال بالأرقام: شبكة الاستشعار المصغرة هنا 10×7 تحوي 70 بكسلًا بقيم سطوع بين 0 و4، مثل الخلية (0,0) بقيمة 0 والخلية (5,6) بقيمة 3. خطأ شائع: ظنّ أن الكاميرا ترى أشياء — ترى أرقامًا فقط؛ المعنى يُصنع لاحقًا في المعالجة، لا في الحساس. في الواقع: حساسات الكاميرات الصناعية في معيار GenICam وGigE Vision تُرسل مصفوفة بكسلات بدقة 1920×1080 وبقيم من 0 إلى 255.",
          "duration": 12
        },
        {
          "id": "edges",
          "title": "كشف الحواف بتدرج السطوع",
          "narration": "الفكرة: تتشكل الحواف حيث يتغير سطوع البكسلات فجأة؛ فتُبرز خوارزمية سوبل الفروق المكانية لتكشف حدود الأجسام ومحيطها. على المسرح الحواف تلتقط القفزات الحادة في السطوع وتضيء حدود الأشياء حيث تختبئ. مثال بالأرقام: تطبق نواة سوبل 3×3 لحساب التدرج |Gx| + |Gy|، فيرتفع مقياس الحافة من 0 في المساحات الملساء إلى 6 عند قفزة المحيط بين العمودين 2 و7. خطأ شائع: الاعتقاد بأن الحواف كافية لتمييز المجسم؛ فالظلال وانعكاسات الضوء تُنتج حوافًا وهمية لا تنتمي لأي جسم مادي. في الواقع: مكتبة OpenCV تُنفذ مرشح Canny ومصفوفة Sobel لمعالجة الإطارات اللحظية في خطوط فحص جودة التصنيع.",
          "duration": 14
        },
        {
          "id": "features",
          "title": "مطابقة الملامح والزوايا المميزة",
          "narration": "الفكرة: تركز الرؤية الحاسوبية على نقاط مميزة كالزوايا والانحناءات الثابتة، وتطابقها مع ملامح مخزنة في ذاكرة النموذج مهما تغير الحجم أو الزاوية. على المسرح الزوايا تتوهج كالنجوم ثم تخيط خطوط المطابقة إلى ما تعلمه النموذج مهما تغير المقياس. مثال بالأرقام: تُستخرج 4 نقاط رئيسية على حافة الكوب ومقبضه، ثم تُرسم خطوط مطابقة مع الإطار المرجعي المصغر بمقياس 0.42. خطأ شائع: البحث عن مطابقة بكسل ببكسل؛ فأي تغير طفيف في الإضاءة أو موضع الكاميرا يفسد المطابقة الخام بينما تصمد ملامح الزوايا. في الواقع: خوارزميات مثل ORB وSIFT تستخدم متجهات خصائص مقاومة لتغيرات الدوران والمقياس في ملاحة الروبوتات المرئية.",
          "duration": 14
        },
        {
          "id": "detect",
          "title": "التعرف بصندوق الإحاطة ونسبة الثقة",
          "narration": "الفكرة: يجمع كاشف المجسمات الملامح المترابطة داخل صندوق إحاطة، ويمنح الجسم اسمًا مقرونًا بنسبة ثقة احتمالية تحسم صحة التعرف. على المسرح صندوق يرتفع حول الكوب باسمه ودرجة ثقته 0.94، وصندوق وهمي خافت يتلاشى تحت العتبة. مثال بالأرقام: يحيط صندوق بمقاس 186×186 بكسل بالكوب مع نسبة ثقة ترتفع إلى 0.94، بينما يتلاشى صندوق وهمي منخفض الثقة لم يبلغ العتبة. خطأ شائع: التعامل مع درجة الثقة كحقيقة مطلقة — هي احتمال يُقارن بعتبة قرار؛ وفوق العتبة أخطاء أيضًا. في الواقع: شبكات التعرف مثل YOLOv8 وRT-DETR تُخرج صناديق إحاطة واحتمالات تصنيف بمعدل يتجاوز 60 إطارًا في الثانية على بطاقات الحافة.",
          "duration": 13
        },
        {
          "id": "decide",
          "title": "سلسلة القرار من الرؤية للحركة",
          "narration": "الفكرة: تنتهي معالجة الصورة بلحظة القرار: فإذا تجاوزت نسبة الثقة العتبة المحددة، يُترجم موضع الصندوق إلى إحداثيات مكانية تقود محركات الذراع. على المسرح القاعدة معلقة فوق المشهد: فوق درجة الثقة أمسك، وتحتها تابع البحث. مثال بالأرقام: عند تخطي عتبة 0.85 ينتقل القرار إلى ذراع بمفصلين (120 و104 بكسل) لتتحرك من زوايا [-55°,-20°] إلى [-105°,-79°] وينغلق القابض بفجوة 14 بكسل. خطأ شائع: الاعتقاد أن الرفض فشل — ثقة تحت العتبة قرار صحيح كامل: تابع البحث أو اطلب المساعدة، فالروبوت لا يخمّن. في الواقع: في الروبوتات الصناعية، تستقبل حزمة MoveIt موضع الهدف من الكاميرا وتخطط مسار المفصل آليًا لتنفيذ الالتقاط والتفريغ. سؤال سريع: إذا التقطت الكاميرا جسمًا غامضًا بنسبة ثقة 0.42 وكانت عتبة أمان المصنع 0.80 — ماذا يفعل الروبوت؟ أ) يمسك به فورًا ب) يرفض القرار ويواصل البحث أو يطلب مساعدة ج) يزيد سرعة محركاته. الجواب: ب.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "pixels",
          "title": "The camera sees a number grid",
          "narration": "The idea: The camera does not see objects or concepts; it captures a dense grid of pixels where each value represents raw digital light intensity. On stage the very mug as a grid of numbers: each point's brightness read out in front of you. Worked example: The miniature sensor grid here is 10×7 holding 70 pixels with brightness levels from 0 to 4, such as cell (0,0) at level 0 and cell (5,6) at level 3. Common mistake: saying the camera sees things — it sees numbers only; meaning is manufactured later in processing, not at the sensor. In real life: Industrial camera sensors adhering to GenICam and GigE Vision stream pixel matrices of 1920×1080 resolution with values from 0 to 255.",
          "duration": 12
        },
        {
          "id": "edges",
          "title": "Detecting edges by intensity gradient",
          "narration": "The idea: Edges emerge where pixel brightness changes abruptly; the Sobel operator highlights spatial gradients to outline the contours of physical objects. On stage the edges catch the sharp jumps in brightness and light the borders of things where they hide. Worked example: A 3×3 Sobel kernel computes the gradient |Gx| + |Gy|, jumping from 0 on flat surfaces to 6 at the mug boundary between columns 2 and 7. Common mistake: Assuming edges alone uniquely identify an object; shadows and surface glare generate false edges that belong to no physical body. In real life: OpenCV provides hardware-accelerated Canny and Sobel functions used in real-time manufacturing defect inspection.",
          "duration": 14
        },
        {
          "id": "features",
          "title": "Matching keypoint features across frames",
          "narration": "The idea: Computer vision identifies distinctive invariant points like corners and curves, matching them against stored models regardless of scale or rotation. On stage the corners glow like stars and stitch matching lines to what the model learned, whatever the scale. Worked example: 4 keypoint features are extracted on the mug rim and handle, linked by match lines to the reference model scaled at 0.42. Common mistake: Attempting pixel-by-pixel image comparison; slight lighting or viewpoint shifts break raw comparisons, whereas corner descriptors remain stable. In real life: Algorithms such as ORB and SIFT extract scale-invariant feature vectors used in Visual SLAM for autonomous robot navigation.",
          "duration": 14
        },
        {
          "id": "detect",
          "title": "Bounding box and detection confidence",
          "narration": "The idea: Object detectors cluster associated features into a bounding box, assigning a category label alongside a statistical confidence score. On stage a box rises around the mug with its name and 0.94 confidence while a faint ghost box fades below the threshold. Worked example: A bounding box of 186×186 pixels wraps the mug with confidence climbing to 0.94, while a low-confidence ghost box fades below the threshold. Common mistake: treating the confidence score as an absolute truth — it is a probability compared against a decision threshold; mistakes survive above it too. In real life: Modern neural networks like YOLOv8 and RT-DETR emit bounding boxes and class probabilities at over 60 FPS on embedded edge accelerators.",
          "duration": 13
        },
        {
          "id": "decide",
          "title": "Decision pipeline from vision to action",
          "narration": "The idea: Visual processing concludes with decision-making: once confidence clears the threshold, bounding box coordinates convert into spatial motor targets. On stage the rule hangs above the scene: above the confidence score, grab; below it, keep searching. Worked example: Clearing the 0.85 threshold commands a two-link arm (lengths 120 and 104 px) to swing from [-55°,-20°] to [-105°,-79°], closing the gripper to a 14 px gap. Common mistake: calling a rejection a failure — a below-threshold confidence is a fully correct decision: keep searching or ask for help; the robot never guesses. In real life: In industrial automation, MoveIt takes camera pose estimates to plan collision-free joint trajectories for pick-and-place cycles. Quick check: If a camera detects an object with 0.42 confidence while factory safety requires a 0.80 threshold, what does the robot do? a) Grab immediately b) Reject the decision and continue searching or alert c) Accelerate joint motors. Answer: b.",
          "duration": 15
        }
      ]
    },
    "loop": {
      "ar": "صورة تدخل: بكسلات، فحواف مضيئة، فملامح تُطابق، فصندوق تعرف يحتضن الكوب، ثم سهم قرار — وتتكرر الدورة مع كل إطار جديد",
      "en": "A frame enters: pixels, then glowing edges, then matching features, then a detection box embracing the cup, then an arrow of decision — and the cycle repeats with every new frame"
    },
    "motionIdeas": [
      {
        "id": "decision-beat",
        "ar": "عقدة القرار تنبض بعد أن يحطّ السهم — الحكم يبقى حيًّا حتى يصل الإطار التالي",
        "en": "the decision node beats once the arrow lands — the verdict stays live until the next frame arrives",
        "steps": []
      }
    ]
  };
