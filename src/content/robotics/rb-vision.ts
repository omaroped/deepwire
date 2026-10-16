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
          "title": "عين بلا عقل",
          "narration": "الكاميرا تفتح عينها على الطاولة فلا ترى إلا شبكة أرقام: سطوع كل نقطة صغيرة.",
          "duration": 10
        },
        {
          "id": "edges",
          "title": "أين تبدأ الأشياء؟",
          "narration": "الحواف تلتقط التغير الحاد في السطوع — هناك تختبئ حدود الأشياء.",
          "duration": 10
        },
        {
          "id": "features",
          "title": "الملامح تتطابق",
          "narration": "الزوايا والنقاط المميزة تُضاء كنجوم، ثم تُطابق مع ما تعلمه النموذج من آلاف الصور.",
          "duration": 12
        },
        {
          "id": "detect",
          "title": "أرى الكوب",
          "narration": "يرتفع صندوق حول الكوب باسمه ودرجة ثقته — الأرقام صارت معنى.",
          "duration": 10
        },
        {
          "id": "decide",
          "title": "القرار",
          "narration": "فوق درجة الثقة: أمسك. تحتها: تابع البحث. رؤية بلا قرار مجرد صورة جميلة.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "pixels",
          "title": "An eye without a mind",
          "narration": "The camera opens its eye on the table and sees nothing but a grid of numbers: the brightness of every tiny point.",
          "duration": 10
        },
        {
          "id": "edges",
          "title": "Where do things begin?",
          "narration": "Edges catch the sharp change in brightness — that is where the borders of things hide.",
          "duration": 10
        },
        {
          "id": "features",
          "title": "Features match",
          "narration": "Corners and distinctive points light up like stars, then match against what the model learned from thousands of images.",
          "duration": 12
        },
        {
          "id": "detect",
          "title": "I see the cup",
          "narration": "A box rises around the cup with its name and confidence score — the numbers have become meaning.",
          "duration": 10
        },
        {
          "id": "decide",
          "title": "The decision",
          "narration": "Above the confidence score: grab. Below it: keep searching. Vision without decision is just a pretty picture.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "صورة تدخل: بكسلات، فحواف مضيئة، فملامح تُطابق، فصندوق تعرف يحتضن الكوب، ثم سهم قرار — وتتكرر الدورة مع كل إطار جديد",
      "en": "A frame enters: pixels, then glowing edges, then matching features, then a detection box embracing the cup, then an arrow of decision — and the cycle repeats with every new frame"
    }
  };
