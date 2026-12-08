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
      "tagline": "أين أنا؟ الجواب يختلف باختلاف نقطة المرجع",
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
          "narration": "الفكرة: كرة واحدة لا تتحرك، وشريحتان حيّتان تقرأانها معًا — الكهرمانية من إطار العالم والبنفسجية من إطار الكاميرا، وكل إطار بلونه الثابت في كل دروس الروبوتات. على المسرح الروفر يسير وشريحة العالم الكهرمانية مثبتة على رقم واحد لا يغادر، بينما شريحة الكاميرا البنفسجية تُعيد حسابها مع كل خطوة. مثال بالأرقام: الشريحة الكهرمانية تقرأ الكرة عند (2.90, 1.35) م ولن تغادر هذا الرقم أبدًا مهما سار الروفر، بينما البنفسجية تُعيد الحساب مع كل خطوة فتتبدل قراءتها أمامكم. خطأ شائع: قراءة رقم الحسّاس بلا إطاره — الرقم بلا اسم إطار كلمة بلا جملة؛ اسأل دائمًا: هذه الأرقام من عين مَن؟ في الواقع: كل حساس في نظام ROS يبث قراءاته داخل إطار معلن بالاسم، والقراءة بلا إطارها بلا معنى.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "التحويل: ترجمة ودوران",
          "narration": "الفكرة: بين أي إطارين علاقة واحدة اسمها التحويل: إزاحة تُترجم ودوران يُدير — ونكتبه T_base_camera أي وضع الكاميرا داخل إطار القاعدة. على المسرح شريحا التحويل تقرآن الإزاحة والدوران بين الإطارين، والسارية تحمل الميل أمامكم. مثال بالأرقام: راقبوا شريحتَي المسرح — «إزاحة 0.21 م» طول السارية المقيس، و«دوران 12°» ميلها الساكن؛ وحين يقف الروفر عند (2.45, 0.85) م يضع التركيبُ الكاميراَ في العالم عند (2.60, 0.99) م. خطأ شائع: حفظ موضع الكاميرا بإحداثيات عالمية بدل تحويلها — الإحداثيات تفسد أول ما يتحرك الروفر، أما التحويل فيبقى صحيحًا لأنه علاقة لا موضع. في الواقع: في ROS 2 يُنشر كل تحويل رسالةً من نوع geometry_msgs/TransformStamped على موضوع /tf.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "الشجرة تضرب التحويلات",
          "narration": "الفكرة: سؤال «أين الكرة بالنسبة للعالم؟» يُجاب بضرب التحويلات على طول فرع الشجرة: T_world_ball = T_world_base · T_base_camera · T_camera_ball — والناتج يستقر على الكرة نفسها. على المسرح المشي على فرع الشجرة خطوة بخطوة: تحويل يتبع تحويل حتى يستقر حاصل الضرب على الكرة نفسها. مثال بالأرقام: الروفر واقف عند (2.45, 0.85) م بميل 12.6°، وساريته (0.18, 0.10) م داخل إطار القاعدة بدوران 12°، فيقف التركيب عند الكاميرا (2.60, 0.99) م، فتقرأ الكرة في محاورها (0.42, 0.21) م، ويهبط حاصل الضرب عند (2.90, 1.35) م: مكان الكرة الذي لم يتحرك. خطأ شائع: جمع التحويلات بدل ضربها — الإزاحات لا تُجمع عبر الأطر إلا بعد تدوير كل خطوة إلى إطار التالي؛ الضرب هو الجمع الذي يحمل الدوران معه. في الواقع: حزمة tf2 في ROS تحسب هذا الضرب عند الطلب بأداة lookupTransform.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "أدر الكاميرا، تتغير الأرقام",
          "narration": "الفكرة: أدرنا الكاميرا البنفسجية على ساريتها دورةً كاملة قدرها 40° — من 15° إلى 55° — والنقطة P لم تتحرك سنتيمترًا واحدًا. على المسرح الكاميرا البنفسجية تدور على ساريتها والنقطة صامتة: الشريحة البنفسجية تنقلب إشارتها والكهرمانية لا ذرة تغيّر فيها. مثال بالأرقام: مع نهاية الدوران تقرأ الشريحةُ البنفسجيةُ الكرة عند (0.45, ⁦−0.14⁩) م بعد أن كان مكوّنُها الرأسي موجبًا قبل أن تدير — المحاور دارت فانقلبت الإشارة — بينما الشريحة الكهرمانية ظلت عند (2.90, 1.35) م بلا ذرة تغيّر. خطأ شائع: الاعتقاد بأن دوران الحساس يغيّر العالم — الدوران يغيّر الوصف فقط، والحقيقة بمنأى عن الأرقام. في الواقع: معايرة الروبوتات تحفظ كل إطار بالنسبة لأبيه المباشر (معايرة يد–عين)، فتدوير العين يعدّل تحويلًا واحدًا لا الخريطة كلها.",
          "duration": 11
        },
        {
          "id": "everywhere",
          "title": "اللغة المشتركة للروبوتات",
          "narration": "الفكرة: ذراع تلتقط قطعة، ومركبة تتفادى حاجزًا، وكاميرا ترصد وجهًا — كلها أسئلة «أين؟» بين إطارين، وكلها تُحل بسلسلة التحويلات نفسها. على المسرح ثلاث بطاقات مهام تفتح على السؤال نفسه «أين؟»، والسلسلة الثلاثية تغلق على الكرة. مثال بالأرقام: سلسلتنا الثلاثية (قاعدة ← كاميرا ← كرة) هي أصغر شجرة تحويلات كاملة: ركّبنا ثلاثة تحويلات فأغلقت السلسلة على الكرة عند (2.90, 1.35) م — وشجرة الروبوت الحقيقي تتفرع إلى عشرات الأطر بالقانون نفسه. خطأ شائع: ظنّ أن الشجرة الكبيرة تُحل بطرق مختلفة لكل مهمة — القانون واحد: امشِ على الفرع من الإطار الذي تعرف إلى الإطار الذي تسأل، واضرب التحويلات على الطريق. في الواقع: شجرة /tf في روبوت مستودع متوسط تحمل عشرات الأطر الحية، وكل حساس جديد يُعلَّق على الفرع المناسب ثم يعمل. سؤال سريع: الروفر عند نقطة B والكاميرا تقرأ الكرة (0.42, 0.21) م — أين يستقر T_world_ball؟ أ) عند (2.90, 1.35) م ب) عند (2.60, 0.99) م ج) عند (0.42, 0.21) م. الجواب: أ — السلسلة تغلق على الكرة نفسها.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "frames",
          "title": "One point, two live readouts",
          "narration": "The idea: one ball that never moves, two live chips reading it together — the amber one from the world frame and the violet one from the camera frame, and every frame wears its fixed colour in every robotics lesson. On stage the rover drives while the amber world-frame chip stays pinned to one number and the violet camera chip recomputes with every step. Worked example: the amber chip reads the ball at (2.90, 1.35) m and will never leave that number however far the rover drives, while the violet one recomputes at every step and changes its reading before your eyes. Common mistake: reading a sensor number without its frame — a number without a frame name is a word without a sentence; always ask: whose eye are these numbers from? In real life: every sensor in a ROS system broadcasts its readings inside a named frame, and a reading without its frame is meaningless.",
          "duration": 11
        },
        {
          "id": "transform",
          "title": "A transform: translation + rotation",
          "narration": "The idea: between any two frames lives one relationship called a transform: a translation that shifts plus a rotation that turns — written T_base_camera, the camera's pose inside the base frame. On stage the transform's two chips read the translation and the rotation between the frames, with the mast carrying the tilt on screen. Worked example: watch the stage's two chips — 'translation 0.21 m' is the measured mast run and 'rotation 12°' its resting tilt; and when the rover parks at (2.45, 0.85) m the composition stands the camera at (2.60, 0.99) m in the world. Common mistake: storing the camera's position as world coordinates instead of its transform — the coordinates rot the moment the rover moves, while the transform stays valid because it is a relationship, not a place. In real life: in ROS 2 every transform is published as a geometry_msgs/TransformStamped message on the /tf topic.",
          "duration": 11
        },
        {
          "id": "tree",
          "title": "The tree multiplies transforms",
          "narration": "The idea: where is the ball relative to the world? is answered by multiplying the transforms along the tree branch: T_world_ball = T_world_base · T_base_camera · T_camera_ball — and the product lands on the ball itself. On stage the tree branch is walked step by step: transform after transform until the product lands on the ball itself. Worked example: the rover stands at (2.45, 0.85) m with a heading of 12.6°, its mast (0.18, 0.10) m inside the base frame with a 12° tilt, so the composition puts the camera at (2.60, 0.99) m, the ball reads (0.42, 0.21) m in the camera's axes, and the product settles at (2.90, 1.35) m: the ball's own unmoved place. Common mistake: adding transforms instead of multiplying them — translations cannot be summed across frames until each step is rotated into the next frame; multiplication is addition that carries the rotation along. In real life: ROS's tf2 computes this product on demand with lookupTransform.",
          "duration": 12
        },
        {
          "id": "rotate",
          "title": "Turn the camera, the numbers jump",
          "narration": "The idea: we turned the violet camera through a full 40° sweep on its mast — from 15° to 55° — while the point P did not move a single centimeter. On stage the violet camera spins on its mast while the point stays silent: the violet chip flips its sign and the amber one does not move by an atom. Worked example: at the sweep's end the violet chip reads the ball at (0.45, −0.14) m — its vertical component was positive before the turn; the axes rotated and the sign flipped — while the amber chip held at (2.90, 1.35) m without an atom of change. Common mistake: believing a sensor's rotation changes the world — rotation changes the description only, and the truth stays far beyond the numbers' reach. In real life: robot calibration stores each frame relative to its direct parent (hand–eye calibration), so turning the eye edits one transform, not the whole map.",
          "duration": 11
        },
        {
          "id": "everywhere",
          "title": "The robots' shared language",
          "narration": "The idea: an arm picking a part, a rover dodging an obstacle, a camera spotting a face — all are where? questions between two frames, and all are solved by the same chain of transforms. On stage three task cards open onto the same question — where? — and the three-link chain closes on the ball. Worked example: our three-hop chain (base → camera → ball) is the smallest complete transform tree: we composed three transforms and the chain closed on the ball at (2.90, 1.35) m — a real robot's tree branches into dozens of frames by the same law. Common mistake: thinking a big tree needs a different trick per task — the law is one: walk the branch from the frame you know to the frame you ask, and multiply the transforms along the way. In real life: the /tf tree of a mid-size warehouse robot carries dozens of live frames, and every new sensor hangs on the right branch and just works. Quick check: the rover is at point B and the camera reads the ball at (0.42, 0.21) m — where does T_world_ball settle? a) At (2.90, 1.35) m. b) At (2.60, 0.99) m. c) At (0.42, 0.21) m. Answer: a — the chain closes on the ball itself.",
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
      },
      {
        "id": "world-beacon",
        "ar": "نقطة P في الغرفة تنبض في مكانها بينما كل شيء يتحرك حولها — الحقيقة الثابتة لا تتحرك",
        "en": "the room point P beats in place while everything moves around it — the fixed truth does not move",
        "steps": []
      },
      {
        "id": "base-beat",
        "ar": "أصل إطار القاعدة ينبض وهو يرافق المركبة — إطار المركبة حيّ يقيس من موضعها هي",
        "en": "the base frame's origin beats as it rides with the rover — the rover's own frame is alive and measures from where it stands",
        "steps": []
      }
    ]
  };
