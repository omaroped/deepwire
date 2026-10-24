/* ============================================================
   rb-kinematics — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbKinematics: BilingualConcept = {
    "meta": {
      "id": "rb-kinematics",
      "module": "robotics",
      "phase": 2,
      "order": 2,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "درجات الحرية والحركة الأمامية",
      "tagline": "من زوايا المفاصل إلى موضع اليد",
      "overview": [
        "مدّوا أذرعكم أمامكم ثم حرّكوا كتفكم وحده: يدكم ترسم قوسًا في الهواء. هذا القوس هو جوهر الدرس — كل مفصل يملك حركة واحدة مستقلة، وعدد الحركات المستقلة اسمه درجات الحرية (DOF). ذراع الدرس ذراع مستوية بثلاثة مفاصل: كتف، مرفق، رسغ — ثلاث حركات مستقلة، إذن ثلاث درجات حرية، لا أكثر ولا أقل. الوصلات بينها أعمدة صلبة لا تنثني: من يتحرك هو المفصل وحده.",
        "الحركة الأمامية (Forward Kinematics) هي حاسبة هذه الذراع البسيطة: أعطوها زوايا المفاصل الثلاثة فتحسب لكم موضع الطرف (س، ص) بدقة. لاحظوا اتجاه المسألة: الزوايا تدخل، والموضع يخرج — لا هدفًا تطلبونه ولا قرارًا تتخذه الحاسبة. لهذا هي السهلة: ضربٌ وتجميعٌ لعلاقات مثلثية متسلسلة، وجواب وحيد حتمي لكل مجموعة زوايا لا يختلف مهما أعدتم السؤال.",
        "والسؤال الطبيعي: لماذا لا يكفي مفصلان؟ شغّلوا المفصلين بكل تركيباتهما وشاهدوا الطرف يرسم مساره: حلقة كاملة اسمها نطاق الوصول — لكنه لا يملك إلا رقمين، فلا يستطيع تحديد ميّل اليد نفسه. أضيفوا المفصل الثالث فيملك الذراع ثلاثة أرقام: المكان والاتجاه معًا. القانون العام: كل مفصل يضيف درجة حرية — قدرة جديدة وثمنها حساب أثقل وضبط أصعب؛ لهذا تكتفي الأذرع الصناعية عادة بستة."
      ],
      "analogy": {
        "title": "ذكاؤك الجسدي",
        "text": "أغمضوا أعينكم وحرّكوا ذراعكم: تعرفون أين يدكم تمامًا بلا نظرة. أعصابكم ترسل زوايا الكتف والمرفق والرسغ، ودماغكم يحسب الموضع في الحال — الحركة الأمامية تعمل داخل كل واحد منكم الآن، بلا ورقة وقلم"
      },
      "keyTerms": [
        {
          "term": "Degree of freedom",
          "ar": "درجة الحرية",
          "definition": "حركة مستقلة واحدة يمكن للذراع أداؤها؛ عدد المفاصل المستقلة = عدد الدرجات"
        },
        {
          "term": "Joint",
          "ar": "المفصل",
          "definition": "نقطة الدوران بين وصلتين — هنا تولد الحركة"
        },
        {
          "term": "Link",
          "ar": "الوصلة",
          "definition": "العمود الصلب بين مفصلين؛ يطول فاتسع النطاق، ولا يضيف حركة"
        },
        {
          "term": "Forward kinematics",
          "ar": "الحركة الأمامية",
          "definition": "الحساب من زوايا المفاصل إلى موضع الطرف: إدخال مضمون وجواب وحيد"
        },
        {
          "term": "Workspace",
          "ar": "نطاق الوصول",
          "definition": "كل النقاط التي يبلغها الطرف بكل تركيبات الزوايا الممكنة — وما وراءها مستحيل"
        }
      ],
      "realWorld": [
        "الأذرع الصناعية تكتفي عادة بستة مفاصل لأن موضع اليد في الفضاء يحتاج ثلاثة أرقام واتجاهها ثلاثة أخرى — ست درجات تكفي تمامًا",
        "ذراع الإنسان نفسه بسبع درجات حرية تقريبًا: الكتف ثلاث، والمرفق واحدة، والرسغ ثلاث — الفائض يمنحه الوصول إلى الوجه نفسه من طرق متعددة",
        "الحفارة الإنشائية ذراع روبوتية بثلاثة مفاصل في مستوٍ واحد: الذراع والساعد والجرافة — والمشغّل يحسب الحركة الأمامية كل يوم بعينه وخبرته"
      ]
    },
    "en": {
      "title": "DOF & Forward Kinematics",
      "tagline": "From joint angles to hand position",
      "overview": [
        "Stretch your arm out and move only your shoulder: your hand draws an arc in the air. That arc is the heart of this lesson — every joint owns one independent motion, and the count of independent motions is the degrees of freedom (DOF). Our arm is a planar arm with three joints: shoulder, elbow, wrist — three independent motions, so three degrees of freedom, no more and no less. The links between them are stiff rods that never bend: only the joint moves.",
        "Forward kinematics is this arm's humble calculator: hand it the three joint angles and it computes the tip position (x, y) exactly. Note the direction of the problem: angles go in, position comes out — no target you request, no decision the calculator makes. That is why it is the easy one: a chain of trigonometric relations multiplied and summed, with one certain answer for every set of angles, never varying however often you ask.",
        "The natural question: why not two joints? Run the two joints through all their combinations and watch the tip trace its path: a full ring called the workspace — but with only two numbers it cannot choose the tilt of the hand itself. Add the third joint and the arm owns three numbers: place and orientation together. The general law: every joint adds one degree of freedom — a new capability priced in heavier math and harder tuning; that is why industrial arms usually settle at six."
      ],
      "analogy": {
        "title": "Your body's own intelligence",
        "text": "Close your eyes and move your arm: you know exactly where your hand is without looking. Your nerves send the shoulder, elbow and wrist angles, and your brain computes the position on the spot — forward kinematics is running inside every one of you right now, no pen and paper"
      },
      "keyTerms": [
        {
          "term": "Degree of freedom",
          "ar": "درجة الحرية",
          "definition": "One independent motion the arm can perform; the count of independent joints = the count of degrees"
        },
        {
          "term": "Joint",
          "ar": "المفصل",
          "definition": "The pivot between two links — where motion is born"
        },
        {
          "term": "Link",
          "ar": "الوصلة",
          "definition": "The stiff rod between two joints; longer means a wider workspace, never more motion"
        },
        {
          "term": "Forward kinematics",
          "ar": "الحركة الأمامية",
          "definition": "Computing from joint angles to tip position: a guaranteed input, a single answer"
        },
        {
          "term": "Workspace",
          "ar": "نطاق الوصول",
          "definition": "Every point the tip can reach across all angle combinations — beyond it, nothing"
        }
      ],
      "realWorld": [
        "Industrial arms usually settle at six joints because a hand's position in space needs three numbers and its orientation three more — six degrees suffice, precisely",
        "The human arm itself has roughly seven degrees of freedom: three in the shoulder, one in the elbow, three in the wrist — the surplus lets it reach the same spot by many different paths",
        "A digger on a construction site is a three-joint planar robot arm: boom, stick, bucket — and its operator computes forward kinematics every day with his eyes and his experience"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "meet",
          "title": "سلسلة من المفاصل والوصلات",
          "narration": "من الكتف إلى الطرف: وصلة صلبة، ثم مفصل، ثم وصلة، ثم مفصل، ثم وصلة أخيرة إلى اليد. ثلاثة مفاصل مستوية تتناوب مع وصلاتها — هذه هي ذراعنا في الدرس كله.",
          "duration": 10
        },
        {
          "id": "dof",
          "title": "عدّ الحركات المستقلة",
          "narration": "جمّدوا كل شيء وحرّكوا مفصلًا واحدًا: قوس واحد. أعدوا التجربة على الثاني ثم الثالث: ثلاثة أقواس مستقلة — ثلاث درجات حرية. العدّ بهذه البساطة.",
          "duration": 12
        },
        {
          "id": "fk",
          "title": "الزوايا في، الموضع خارج",
          "narration": "كل زاوية تُقاس عن الوصلة السابقة عكس عقارب الساعة والص إلى الأعلى: q1 = +60° يعني أن الوصلة الأولى ترتفع 60° إلى اليمين كما يرسم القوس تمامًا. نُدخل الزوايا الثلاث فيخرج موضع الطرف بالأمتار من إطار القاعدة عند ثلاثي محاورها الصغير. مسألة محسومة دائمًا: زوايا واحدة، وموضع واحد حتمي لا يتغير.",
          "duration": 12
        },
        {
          "id": "chain",
          "title": "الحركة الأمامية سلسلة دوران",
          "narration": "الحركة الأمامية سلسلة دوران تُضرب تحويلًا بعد تحويل: R(q1)·l1 ثم R(q2)·l2 ثم R(q3)·l3، وكل وصلة تشتعل حين يُطبَّق دورانها عن سابقتها. ومع كل تحويل يقفز الطرف حدًّا جديدًا: x = l1·cos q1 + l2·cos(q1+q2) + l3·cos(q1+q2+q3)، وy بالمثل بجيب الزوايا. ثلاثة أطوال بالأمتار: 0.42 و0.34 و0.23.",
          "duration": 11
        },
        {
          "id": "workspace",
          "title": "حلقة الوصول",
          "narration": "شغّلوا المفاصل بكل تركيباتها وشاهدوا الطرف يرسم حلقة نطاق الوصول: داخلها كل ما يمكن بلوغه، وخارجها أركان مستحيلة مهما جهدتم.",
          "duration": 11
        },
        {
          "id": "why",
          "title": "لماذا ستة مفاصل؟",
          "narration": "مفصلان يعطيان مكانًا بلا اتجاه، وثلاثة تضيف الميّل، وستة تمنح اليد في الفضاء كاملًا موضعًا واتجاهًا. كل مفصل قدرة جديدة — وثمنها حساب أثقل وضبط أصعب.",
          "duration": 11
        }
      ],
      "en": [
        {
          "id": "meet",
          "title": "A chain of joints and links",
          "narration": "From shoulder to tip: a stiff link, then a joint, then a link, then a joint, then a final link to the hand. Three planar joints alternating with their links — this is our arm for the whole lesson.",
          "duration": 10
        },
        {
          "id": "dof",
          "title": "Counting the independent motions",
          "narration": "Freeze everything and move one joint: one arc. Repeat on the second and the third: three independent arcs — three degrees of freedom. Counting is that simple.",
          "duration": 12
        },
        {
          "id": "fk",
          "title": "Angles in, position out",
          "narration": "Every angle is measured from the previous link, counter-clockwise with y up: q1 = +60° means the first link rises 60° to the right, exactly as the arc is drawn. The three angles go in and the tip position comes out in metres from the base frame, beside its little axis triad. One set of angles, one certain position, never varying.",
          "duration": 12
        },
        {
          "id": "chain",
          "title": "FK is a chain of rotations",
          "narration": "Forward kinematics is a chain of rotations multiplying transform after transform: R(q1)·l1, then R(q2)·l2, then R(q3)·l3 — each link lights up as its rotation about the previous link is applied. With every transform the tip jumps one more term: x = l1·cos q1 + l2·cos(q1+q2) + l3·cos(q1+q2+q3), and y likewise with the sines. Three lengths in metres: 0.42, 0.34 and 0.23.",
          "duration": 11
        },
        {
          "id": "workspace",
          "title": "The ring of reach",
          "narration": "Run the joints through all their combinations and watch the tip paint the workspace ring: inside it, everything reachable; outside it, corners impossible however hard you try.",
          "duration": 11
        },
        {
          "id": "why",
          "title": "Why six joints?",
          "narration": "Two joints give place with no orientation, three add the tilt, and six grant a hand in space its full position and orientation. Every joint is a new capability — priced in heavier math and harder tuning.",
          "duration": 11
        }
      ]
    },
    "loop": {
      "ar": "ذراع ثلاثية المفاصل تنساب والمفاصل تُمسح واحدًا تِلوَ واحد: يشتعل المفصل المتحرك ويكبر قوسه عن الوصلة السابقة ثم يثبت فيوقظ من بعده، بينما يرسم الطرف أثره المضيء بالأمتار على حلقة نطاق الوصول",
      "en": "A three-joint arm sways while the joints sweep one at a time: the moving joint lights up and its arc grows from the previous link, then settles and wakes the next — while the tip traces its glowing path in metres around the workspace ring"
    },
    "motionIdeas": [
      {
        "id": "chain-term",
        "ar": "كل حدبًا من سلسلة الدوران تضيء عند تطبيق دورانها، ويقفز الطرف إلى مجموعها الجزئي",
        "en": "each chain term lights as its rotation applies, and the tip jumps to its partial sum",
        "steps": [
          3
        ]
      },
      {
        "id": "sweep-arc",
        "ar": "قوس المفصل المتحرك يكبر مع التفافه — مفصل واحد في كل نبضة",
        "en": "the moving joint's arc grows with its sweep — one joint per beat",
        "steps": []
      }
    ]
  };
