/* ============================================================
   rb-frames — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbFrames: BilingualConcept = {
    "meta": {
      "id": "rb-frames",
      "module": "robotics",
      "phase": 2,
      "order": 1,
      "minutes": 7,
      "difficulty": 2
    },
    "ar": {
      "title": "الإطارات المرجعية",
      "tagline": "أين أنا؟ يعتمد على من تسأل",
      "overview": [
        "اسألوا صديقًا عن منزله فيجيبكم من زاوية المدينة، واسألوا سائحًا ضلّ طريقه فيجيبكم من الزاوية التي يقف عندها — العنوان نفسه بوصفين مختلفين. الروبوت يعيش هذا كله في لحظة واحدة: الكرة أمام أنفه، لكن إحداثياتها في إطار العالم شيء، وفي إطار قاعدة الروبوت شيء آخر، وفي إطار الكاميرا شيء ثالث. لا يوجد رقم «صحيح» واحد — كل قياس هو جواب عن سؤال «بِنسبة إلى مَن؟»، والإطار المرجعي (Frame) هو منظومة المحاور التي يُقاس فيها الجواب.",
        "والجسر بين هذه الأجوبة اسمه التحويل (Transform): مسافة تُترجم، وزاوية تُدير — هذا كل سرّه. تخيَّلوا مِحورًا صغيرًا من سهام ملونة يُركَّب مع كل جزء كما يُركَّب القبعة مع الرأس: سهام الكاميرا تسافر معها وتدور معها. لذلك حين تدور الكاميرا في مكانها تتغير أرقام الكرة في إطارها، بينما مكانها في الغرفة لم يتحرك سنتيمترًا — الأرقام تعيش في الإطار، والحقيقة تعيش في العالم.",
        "وحتى لا يضيع الروبوت بين هذه الأطر تُحفظ كل العلاقات في شجرة واحدة اسمها شجرة التحويلات (TF): كل عقدة إطار، وكل فرع تحويل بين إطارين. سؤال «أين الكرة بالنسبة للعالم؟» لا يحتاج حسابًا جديدًا، بل مشيئة على الشجرة: من العالم إلى القاعدة إلى الكاميرا إلى الكرة، وتُجمع التحويلات على طول الطريق. لهذا يعدُّها المبتدئون في أنظمة الروبوتات من أوائل ما يُتقَن: من يفهم الشجرة يفهم كيف يرى الروبوت."
      ],
      "analogy": {
        "title": "الاتجاهات في المدينة",
        "text": "من باب الحي يقول لك «امشِ خطوات ثم انعطف يمينًا»، ومن مكانك الحالي يقول «هو خلفك مباشرة» — المطعم واحد ولا يتحرك، لكن الوصف يختلف باختلاف من يقف أين. التحويل هو فن الترجمة بين أي وصفين: إزاحة تقرب الفرق ودوران يوازح الميل"
      },
      "keyTerms": [
        {
          "term": "Frame",
          "ar": "الإطار المرجعي",
          "definition": "منظومة محاور تُقاس بها المواضع؛ كل قياس لا معنى له إلا داخل إطار"
        },
        {
          "term": "Transform",
          "ar": "التحويل",
          "definition": "العلاقة بين إطارين: إزاحة تُترجم ودوران يُدير، وتكفي لترجمة أي نقطة بينهما"
        },
        {
          "term": "World frame",
          "ar": "الإطار العالمي",
          "definition": "الإطار الثابت الذي اتفق عليه الجميع — مثله أرض الغرفة لا تتحرك"
        },
        {
          "term": "Base frame",
          "ar": "إطار القاعدة",
          "definition": "الإطار الذي يركب جسم الروبوت نفسه ويتحرك معه أينما ذهب"
        },
        {
          "term": "TF",
          "ar": "شجرة التحويلات",
          "definition": "الشجرة التي تحفظ كل الأطر والتحويلات بينها، ويُجاب عن «أين X بالنسبة إلى Y؟» بالمشي عليها"
        }
      ],
      "realWorld": [
        "في أنظمة الروبوتات الحديثة يبث كل روبوت تحويلاته إلى شجرة (TF) باستمرار، وكل حساس جديد يُضاف هو إطار جديد يعلّق على الفرع المناسب",
        "سيارة ذاتية القيادة تلتقط الكاميرا والليدار قراءات من زوايا مختلفة؛ أول خطوة في دمجها تحويل كل القراءات إلى إطار مشترك واحد",
        "روبوت المستودع يرى الصندوق على بُعد سنتيمترات معدودة في إطار كاميرته، بينما سجلّه في خريطة المبنى أمتار بعيدًا — النقطة نفسها بإطارين مختلفين"
      ]
    },
    "en": {
      "title": "Coordinate Frames",
      "tagline": "Where am I? It depends who you ask",
      "overview": [
        "Ask a friend for his home address and he answers from his side of the city; ask a lost tourist and she answers from the corner she is standing on — the same place, two different descriptions. A robot lives all of this in a single moment: the ball is in front of its nose, yet its coordinates in the world frame are one thing, in the robot base frame another, and in the camera frame a third. There is no single correct number — every measurement answers the question: relative to whom? And a coordinate frame is the axis system the answer is measured in.",
        "The bridge between these answers is called a transform: a distance that translates plus an angle that rotates — that is its whole secret. Picture a small rig of colored arrows bolted onto every part the way a cap rides a head: the camera's arrows travel with it and turn with it. That is why, when the camera rotates in place, the ball's numbers inside its frame change while its spot in the room has not moved a centimeter — the numbers live in the frame, the truth lives in the world.",
        "So the robot never gets lost among its frames, every relationship is kept in one tree: the transform tree. Every node is a frame, every branch a transform between two frames. The question: where is the ball relative to the world? needs no new calculation — just a walk on the tree: world to base to camera to ball, collecting transforms along the way. That is why beginners in robot software rank it among the first things to master: whoever understands the tree understands how a robot sees."
      ],
      "analogy": {
        "title": "Directions in the city",
        "text": "From the neighborhood gate someone says: walk a few steps then turn right; from where you stand someone says: it is right behind you — the restaurant is one and unmoved, but the description changes with who stands where. A transform is the craft of translating between any two descriptions: a translation closes the gap, a rotation evens out the tilt"
      },
      "keyTerms": [
        {
          "term": "Frame",
          "ar": "الإطار المرجعي",
          "definition": "An axis system that positions are measured in; every measurement is meaningless outside a frame"
        },
        {
          "term": "Transform",
          "ar": "التحويل",
          "definition": "The relationship between two frames: a translation plus a rotation, enough to convert any point between them"
        },
        {
          "term": "World frame",
          "ar": "الإطار العالمي",
          "definition": "The fixed frame everyone agrees on — like the floor of the room, it never moves"
        },
        {
          "term": "Base frame",
          "ar": "إطار القاعدة",
          "definition": "The frame mounted on the robot's body itself, moving with it wherever it goes"
        },
        {
          "term": "TF",
          "ar": "شجرة التحويلات",
          "definition": "The tree that stores all frames and the transforms between them; where is X relative to Y? is answered by walking it"
        }
      ],
      "realWorld": [
        "In modern robot software every robot continuously broadcasts its transforms into the transform tree, and each new sensor joins as a new frame hung on the right branch",
        "A self-driving car collects camera and lidar readings from different angles; the first step of fusing them is converting every reading into one shared frame",
        "A warehouse robot sees the box a few centimeters away in its camera frame, while its entry on the building map sits meters away — the same point, two frames"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "frames",
          "title": "نقطة واحدة، ثلاثة أجوبة",
          "narration": "هذه الكرة أمام أنفسكم: في إطار العالم تقبع عند أرقام، وفي إطار الروبوت أرقام أخرى، وفي إطار الكاميرا أرقام ثالثة. النقطة واحدة لا تتحرك — من يختلف هو الإطار الذي تُقاس فيه.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "التحويل: ترجمة ودوران",
          "narration": "بين أي إطارين علاقة واحدة تسمى التحويل: مسافة تُقرّب الأطر لتلتقي، وزاوية تُديرها لتتوافق. احفظوا التحويل بين إطارين وصار بإمكانكم ترجمة أي نقطة بينهما.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "الشجرة تجيب",
          "narration": "لا نحفظ تحويلًا لكل زوج إطارين؛ يكفي أن تُبنى الشجرة: العالم فالقاعدة فالكاميرا فالكرة. سؤال «أين الكرة بالنسبة للعالم؟» يُجاب بالمشي على الفروع وجمع التحويلات.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "أدر الكاميرا، تتغير الأرقام",
          "narration": "أدرنا الكاميرا في مكانها: الكرة لم تتحرك في الغرفة إطلاقًا، لكن أرقامها في إطار الكاميرا قفزت. درس اليوم في جملة: الأرقام تعيش في الإطار، والحقيقة تعيش في العالم.",
          "duration": 10
        },
        {
          "id": "everywhere",
          "title": "اللغة المشتركة للروبوتات",
          "narration": "ذراع يلتقط قطعة، ومركبة تتفادى حاجزًا، وكاميرا ترصد وجهًا — كلها أسئلة بين أطر. لذلك تبدأ هندسة الحركة من هنا: من يملك الأطر والتحويلات يملك هندسة الروبوت.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "frames",
          "title": "One point, three answers",
          "narration": "Here is the ball in front of you: in the world frame it sits at one set of numbers, in the robot frame at another, in the camera frame at a third. The point is single and unmoving — what differs is the frame it is measured in.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "A transform: translation + rotation",
          "narration": "Between any two frames lives one relationship called a transform: a distance that brings the frames together, an angle that squares them up. Memorize the transform between two frames and you can translate any point between them.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "The tree answers",
          "narration": "We do not memorize a transform for every pair of frames; it suffices to build the tree: world, then base, then camera, then ball. Where is the ball relative to the world? is answered by walking the branches and collecting transforms.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "Turn the camera, the numbers jump",
          "narration": "We rotated the camera in place: the ball has not moved in the room at all, yet its numbers in the camera frame leapt. Today's lesson in one sentence: the numbers live in the frame, the truth lives in the world.",
          "duration": 10
        },
        {
          "id": "everywhere",
          "title": "The robots' shared language",
          "narration": "An arm picking a part, a rover dodging an obstacle, a camera spotting a face — all are questions between frames. That is why motion engineering starts here: whoever owns the frames and transforms owns robot geometry.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "نقطة واحدة تنعكس على ثلاثة أطر: أرقامها تتبدل مع كل إطار بينما هي لا تتحرك، وفروع شجرة التحويلات تضيء واحدًا بعد الآخر مع كل سؤال «أين؟»",
      "en": "One point reflected across three frames: its numbers change with each frame while the point itself never moves, and the transform-tree branches light up one after another with every where? question"
    }
  };
