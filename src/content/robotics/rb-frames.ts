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
        "اسألوا صديقًا عن منزله فيجيبكم من زاوية المدينة، واسألوا سائحًا ضلّ طريقه فيجيبكم من الزاوية التي يقف عندها — العنوان نفسه بوصفين مختلفين. الروبوت يعيش هذا كله في لحظة واحدة: النقطة P ثابتة في الغرفة، لكن شريحة العالم تقرأها بأرقام، وشريحة القاعدة على متن الروفر تقرأها بأرقام أخرى تتبدل مع كل خطوة، وشريحة الكاميرا بأرقام ثالثة. لا يوجد رقم «صحيح» واحد — كل قياس هو جواب عن سؤال «بِنسبة إلى مَن؟»، والإطار المرجعي (Frame) هو منظومة المحاور التي يُقاس فيها الجواب.",
        "وحتى لا يضيع الروبوت بين هذه الأطر لِكل إطار لون واحد ثابت في كل دروس الروبوتات: العالم كهرماني مثبَّت في زاوية الغرفة، والقاعدة بلون مادة الروبوتات تركب جسم الروفر وتسافر معه، والكاميرا بنفسجية على ساريته، والكرة سماوية لا تغادر مكانها. والجسر بين أي إطارين اسمه التحويل (Transform): مسافة تُترجم وزاوية تُدير — هذا كل سرّه. لذلك حين تدور الكاميرا في مكانها تتغير أرقام P في شريحتها بينما شريحة العالم واصلت قراءتها بلا ذرة تغيّر — الأرقام تعيش في الإطار، والحقيقة تعيش في العالم.",
        "وكل العلاقات تُحفظ في شجرة واحدة اسمها شجرة التحويلات (TF): كل عقدة إطار، وكل فرع تحويل. وسؤال «أين الكرة بالنسبة للعالم؟» يُجاب بضرب التحويلات على الطريق: T_world_ball = T_world_base · T_base_camera · T_camera_ball — روفر متوقف عند (2.45, 0.85) m بميل 12.6° وسارية كاميرته عند (0.18, 0.10) m في إطار القاعدة مع دوران 12°، فتقف الكاميرا في العالم عند (2.60, 0.99) m وتقرأ الكرة في محاورها (0.42, 0.21) m، ويستقر ناتج الضرب عند (2.90, 1.35) m: مكان الكرة نفسه الذي لم يتحرك. لهذا يعدُّ المبتدئون شجرة التحويلات من أوائل ما يُتقَن: من يفهم الشجرة يفهم كيف يرى الروبوت."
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
          "definition": "الإطار الثابت الكهرماني الذي اتفق عليه الجميع — مثبَّت في زاوية الغرفة لا يتحرك"
        },
        {
          "term": "Base frame",
          "ar": "إطار القاعدة",
          "definition": "الإطار بلون مادة الروبوتات المركّب على جسمه ويتحرك معه أينما ذهب"
        },
        {
          "term": "Camera frame",
          "ar": "إطار الكاميرا",
          "definition": "المنظومة البنفسجية المركّبة على عين الكاميرا؛ تدور معها فتتبدل أرقام كل ما تراه"
        },
        {
          "term": "TF",
          "ar": "شجرة التحويلات",
          "definition": "الشجرة التي تحفظ كل الأطر والتحويلات بينها، ويُجاب عن «أين X بالنسبة إلى Y؟» بضرب التحويلات على طول الفرع"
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
        "Ask a friend for his home address and he answers from his side of the city; ask a lost tourist and she answers from the corner she is standing on — the same place, two different descriptions. A robot lives all of this in a single moment: the point P is fixed in the room, yet the world chip reads it in one set of numbers, the base chip aboard the rover in another set that changes with every step, and the camera chip in a third. There is no single correct number — every measurement answers the question: relative to whom? And a coordinate frame is the axis system the answer is measured in.",
        "So the robot never tangles its frames, every frame wears one fixed colour in every robotics lesson: the world amber, pinned to the room corner; the base in the robotics accent, riding the rover's body and travelling with it; the camera violet on its mast; the ball cyan where it rests. The bridge between any two frames is called a transform: a distance that translates plus an angle that rotates — that is its whole secret. That is why, when the camera rotates in place, P's numbers in its chip change while the world chip keeps its reading without an atom of change — the numbers live in the frame, the truth lives in the world.",
        "And every relationship is kept in one tree: the transform tree. Every node is a frame, every branch a transform. Where is the ball relative to the world? is answered by multiplying the transforms along the way: T_world_ball = T_world_base · T_base_camera · T_camera_ball — a rover parked at (2.45, 0.85) m with a heading of 12.6°, its camera mast offset (0.18, 0.10) m in the base frame with a 12° pan, stands the camera at (2.60, 0.99) m in the world; the ball reads (0.42, 0.21) m in the camera's own axes, and the product lands at (2.90, 1.35) m — the ball's own place, which never moved. That is why beginners in robot software rank the transform tree among the first things to master: whoever understands the tree understands how a robot sees."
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
          "definition": "The fixed amber frame everyone agrees on — pinned to the room corner, never moving"
        },
        {
          "term": "Base frame",
          "ar": "إطار القاعدة",
          "definition": "The frame in the robotics accent, mounted on the robot's body itself, moving with it wherever it goes"
        },
        {
          "term": "Camera frame",
          "ar": "إطار الكاميرا",
          "definition": "The violet rig mounted on the camera's eye; it turns with the camera, so the numbers of everything it sees change"
        },
        {
          "term": "TF",
          "ar": "شجرة التحويلات",
          "definition": "The tree that stores all frames and the transforms between them; where is X relative to Y? is answered by multiplying the transforms along the branch"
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
          "title": "نقطة واحدة، قراءتان حيّتان",
          "narration": "لِكل إطار لون واحد في كل دروس الروبوتات: العالم كهرماني مثبَّت في زاوية الغرفة، والقاعدة بلون مادة الروبوتات تركب جسم الروفر، والكاميرا بنفسجية على ساريته. النقطة P ثابتة في الغرفة، لكن شريحتين حيّتين تقرأانها معًا: كهرمانية من العالم، وقاعدية تتبدل أرقامها مع كل خطوة يسيرها الروفر.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "التحويل: ترجمة ودوران",
          "narration": "بين الشريحتين علاقة واحدة اسمها التحويل: إزاحة تُترجم ودوران يُدير. نكتبه T_world_base — وضع إطار القاعدة داخل العالم. حين يسير الروفر تتغير الإزاحة والزاوية معًا فتلاحق شريحة القاعدة أرقامها: احفظ التحويل بين إطارين وصار بإمكانك ترجمة أي نقطة بينهما — ومنها P.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "الشجرة تضرب التحويلات",
          "narration": "الروفر متوقف عند (2.45, 0.85) m في العالم بميله 12.6°، وسارية الكاميرا عند (0.18, 0.10) m في إطار القاعدة مع دوران بانورامي 12°. القانون: T_world_ball = T_world_base · T_base_camera · T_camera_ball — نُركّب الوثبتين الأولين فتقف الكاميرا في العالم عند (2.60, 0.99) m، ثم يحمل الفرع الأخير الكرة فتقرأ في محاور الكاميرا (0.42, 0.21) m ويستقر الناتج عند (2.90, 1.35) m: مكان الكرة نفسه. الشجرة نفسها: من العالم إلى القاعدة إلى الكاميرا إلى الكرة، والتحويلات تُضرب على الطريق.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "أدر الكاميرا، تتغير الأرقام",
          "narration": "أدرنا الكاميرا البنفسجية على ساريتها والنقطة P لم تتحرك سنتيمترًا: شريحة الكاميرا قفزت أرقامها لأن محاورها دارت معها، بينما الشريحة الكهرمانية واصلت قراءتها نفسها من دون ذرة تغيّر. الدرس في جملة: الأرقام تعيش في الإطار، والحقيقة تعيش في العالم.",
          "duration": 11
        },
        {
          "id": "everywhere",
          "title": "اللغة المشتركة للروبوتات",
          "narration": "الرمز الملون نفسه في كل درس: كهرماني للعالم، ولون المادة للقاعدة، بنفسجي للكاميرا، سماوي للكرة — لغة واحدة يتكلمها الروبوت كله. ذراع يلتقط قطعة، ومركبة تتفادى حاجزًا، وكاميرا ترصد وجهًا: كلها أسئلة «أين؟» بين إطارين، وكلها تُحلّ بسلسلة التحويلات نفسها.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "frames",
          "title": "One point, two live readouts",
          "narration": "Every frame wears one colour in every robotics lesson: the world amber, pinned to the room corner; the base in the robotics accent, riding the rover's body; the camera violet on its mast. The point P is fixed in the room, yet two live chips read it together: the amber one from the world, and the base one whose numbers change with every step the rover takes.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "A transform: translation + rotation",
          "narration": "Between the two chips lives one relationship called a transform: a translation that shifts and a rotation that turns. We write it T_world_base — the base frame's pose inside the world. As the rover drives, the translation and the angle change together and the base chip chases its numbers: memorize the transform between two frames and you can convert any point between them — P included.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "The tree multiplies transforms",
          "narration": "The rover is parked at (2.45, 0.85) m in the world with a heading of 12.6°, and the camera mast's offset in the base frame is (0.18, 0.10) m with a 12° pan. The law: T_world_ball = T_world_base · T_base_camera · T_camera_ball — compose the first two hops and the camera stands at (2.60, 0.99) m in the world, then the last hop carries the ball: it reads (0.42, 0.21) m in the camera's axes and the product lands at (2.90, 1.35) m — the ball's own place. The same tree: world to base to camera to ball, multiplying the transforms along the way.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "Turn the camera, the numbers jump",
          "narration": "We turned the violet camera on its mast while the point P did not move a centimeter: the camera chip's numbers leapt because its axes turned with it, while the amber chip kept reading the very same numbers without an atom of change. The lesson in one sentence: the numbers live in the frame, the truth lives in the world.",
          "duration": 11
        },
        {
          "id": "everywhere",
          "title": "The robots' shared language",
          "narration": "The same colour code in every lesson: amber for the world, the robotics accent for the base, violet for the camera, cyan for the ball — one language the whole robot speaks. An arm picking a part, a rover dodging an obstacle, a camera spotting a face: all are where? questions between two frames, and all are solved by the same chain of transforms.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "الروفر يجول في الغرفة وثلاثياته تلحق به: القاعدة والكاميرا تنزلقان وتلتفّان معه بينما الكهرماني يثبت في زاوية الغرفة، وقراءة النقطة P تتبدل في شريحة القاعدة وتثبت في شريحة العالم — الأرقام تتحرك والحقيقة لا تتحرك",
      "en": "The rover roams the room while its triads ride along: base and camera slide and turn with it while the amber one stays fixed at the room corner — P's readout changes on the base chip and holds steady on the world chip; the numbers move, the truth does not"
    },
    "motionIdeas": [
      {
        "id": "rover-lap",
        "ar": "المركبة تدور لفتها المغلقة حاملةً إطاراتها: القاعدة والكاميرا يرافقانها في كل موضع",
        "en": "the rover drives its closed lap carrying its frames: base and camera ride along",
        "steps": []
      },
      {
        "id": "chip-counter",
        "ar": "رقعة القراءة المرافقة تبقى أُفقية داخل إطار المركبة الدوّار",
        "en": "the riding readout chip stays level inside the rover's rotating frame",
        "steps": []
      }
    ]
  };
