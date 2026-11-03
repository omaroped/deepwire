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
          "narration": "الفكرة: الذراع سلسلة تتناوب فيها وصلة صلبة ومفصل: وصلة، فمفصل، فوصلة، فمفصل، ثم وصلة أخيرة تحمل المقبض، تبدأ من قاعدة ثابتة ولا شيء غيرها. على المسرح الذراع مبنية من قاعدة ثابتة: وصلة، فمفصل، فوصلة، فمفصل، ثم وصلة أخيرة تحمل المقبض. مثال بالأرقام: الوصلات الثلاث أطوالها 0.42 و0.34 و0.23 م، فإذا بُسطت مستقيمة بلغ طولها 0.42 + 0.34 + 0.23 = 0.99 م، والمسرح يقيس الوصلة الأولى بالأمتار: 0.42 م. خطأ شائع: ظنّ أن الوصلة تنثني — الوصلة عمود صلب لا يتغير طوله ولا شكله، وكل الانحناء يحدث عند المفصل وحده. في الواقع: الذراع الصناعية UR5 هي هذه السلسلة نفسها، لكن بست مفاصل.",
          "duration": 14
        },
        {
          "id": "dof",
          "title": "عدّ الحركات المستقلة",
          "narration": "الفكرة: درجة الحرية حركة مستقلة واحدة، ونعدّها بتجميد كل المفاصل وتحريك مفصل واحد فقط فيرسم قوسًا واحدًا. على المسرح المفاصل المجمَّدة تبقى باهتة والمفصل المُحرَّك وحده يرسم قوسًا مضيئًا، وعدّاد بجانب القاعدة يرتفع مع كل قوس. مثال بالأرقام: ثلاثة مفاصل ترسم ثلاثة أقواس بزوايا 42° و52° و−38° في هذه الوضعية، فيصعد العدّاد من 1 إلى 2 إلى 3: ثلاث درجات حرية. خطأ شائع: ظنّ أن الدرجات تُعدّ بالوصلات لا بالمفاصل — يتطابق العددان هنا صدفة، لكن وصلة ثابتة إضافية لا تضيف حركة فلا تضيف درجة. في الواقع: كل محرك Dynamixel يقيس زاوية مفصله بنفسه، فعدد المحركات المتسلسلة في الذراع يعدّ لك درجاتها.",
          "duration": 14
        },
        {
          "id": "fk",
          "title": "الزوايا في، الموضع خارج",
          "narration": "الفكرة: الحركة الأمامية تأخذ زوايا المفاصل وتعطي موضع المقبض؛ كل زاوية تُقاس عن الوصلة التي قبلها عكس عقارب الساعة، والمحور y إلى الأعلى. على المسرح بطاقة الزوايا تتحدث أرقامها وخط المقبض ينزلق على شبكة القاعدة حتى يستقر في النقطة الجديدة. مثال بالأرقام: تنتقل الزوايا من 42° و52° و−38° إلى 22° و36° و18°، فينتقل المقبض من (0.42، 0.81) م إلى (0.63، 0.67) م بالنسبة إلى القاعدة، وكل مرة تعطي الزوايا نفسها النقطة نفسها. خطأ شائع: قراءة الزاوية 18° على أنها ميل الوصلة الأخيرة عن الأفق — هي نسبية إلى ما قبلها، والميل الفعلي 22 + 36 + 18 = 76°. في الواقع: حزمة TF في ROS تنشر موضع كل وصلة من زوايا المفاصل بهذه العملية بالضبط.",
          "duration": 14
        },
        {
          "id": "chain",
          "title": "الحركة الأمامية سلسلة دوران",
          "narration": "الفكرة: الموضع النهائي مجموع ثلاثة حدود، لأن كل مفصل يدير كل ما بعده: اتجاه الوصلة الثانية هو مجموع زاويتين لا زاويتها وحدها. على المسرح عمودان يتغذيان من كل مفصل بالترتيب: عمود للحدود الأفقية وعمود للحدود الرأسية، وكل حد يُضاف فوق سابقه حتى يستقر المجموع عند بطاقة المقبض. مثال بالأرقام: عند 38° و54° و−14° تتراكم الحدود في x: 0.33 ثم 0.33 − 0.01 = 0.32 ثم 0.32 + 0.05 = 0.37 م؛ وفي y: 0.26 ثم 0.60 ثم 0.82 م، فيستقر المقبض عند (0.37، 0.82) م. خطأ شائع: حساب الحد الثاني بزاويته وحدها: 0.34 × cos 54° = 0.20 م؛ والصحيح cos(q1+q2) عند 92° فيعطي 0.34 × cos 92° = −0.01 م. في الواقع: مكتبة KDL تحسب موضع الطرف بضرب دورانات متتالية كهذه.",
          "duration": 14
        },
        {
          "id": "workspace",
          "title": "حلقة الوصول",
          "narration": "الفكرة: النقاط التي يبلغها المقبض كلها تكوّن حلقة الوصول؛ داخلها كل ما يُبلغ وخارجها المستحيل، وأبعد نقطة حين تُبسط الذراع مستقيمة. على المسرح حلقة متقطعة ترسم حدود الوصول حول القاعدة، ونقطة داخلها تُجاب ونقطة خارجها تبقى مستحيلة مهما تحركت المفاصل. مثال بالأرقام: نصف القطر 0.42 + 0.34 + 0.23 = 0.99 م؛ النقطة (0.63، 0.67) م تبعد 0.92 م فهي داخل الحلقة، والنقطة (0.80، 0.80) م تبعد 1.13 م فهي خارجها مهما حرّكت المفاصل. خطأ شائع: ظنّ أن الحافة 0.99 م تُبلغ بأي وضعية — لا تُبلغ إلا والزوايا النسبية كلها صفر، أي والذراع مستقيمة تمامًا. في الواقع: مخطط الحركة MoveIt لا يجد حلًّا لهدف خارج هذه الحلقة.",
          "duration": 14
        },
        {
          "id": "why",
          "title": "لماذا ستة مفاصل؟",
          "narration": "الفكرة: وضع اليد في الفضاء كاملًا يحتاج موضعًا من ثلاثة أرقام واتجاهًا من ثلاثة، وكل مفصل يمنح رقمًا واحدًا من الستة؛ لذلك تستقر الأذرع الصناعية عند ستة مفاصل. مثال بالأرقام: 3 للموضع + 3 للاتجاه = 6، والعدّاد على المسرح يصعد من 3 إلى 6 كلما أضاء زوج. خطأ شائع: ظنّ أن كل مفصل إضافي يزيد دقة الوصول — بعد الستة لا يضيف قدرة جديدة على وضع اليد، بل حلولًا أكثر للهدف نفسه وحسابًا أثقل. في الواقع: الذراع الصناعية UR5 ستة مفاصل بالضبط. سؤال سريع: كم مفصلًا نحتاج على الأقل لوضع اليد في الفضاء بموضع واتجاه معًا؟ أ) 3 ب) 6 ج) 9. الجواب: ب، لأن الموضع ثلاثة أرقام والاتجاه ثلاثة.",
          "duration": 14
        }
      ],
      "en": [
        {
          "id": "meet",
          "title": "A chain of joints and links",
          "narration": "The idea: the arm is a chain that alternates a stiff link and a joint: link, joint, link, joint, then a final link carrying the gripper, starting from a fixed base and nothing else. On stage the arm is built from a fixed base: a link, then a joint, then a link, then a joint, then a final link carrying the gripper. Worked example: the three links are 0.42, 0.34 and 0.23 m, so stretched straight their length is 0.42 + 0.34 + 0.23 = 0.99 m, and the stage dimensions the first link in metres: 0.42 m. Common mistake: thinking a link bends — a link is a stiff rod whose length and shape never change; all the bending happens at the joint alone. In real life: the industrial UR5 arm is this same chain, with six joints.",
          "duration": 14
        },
        {
          "id": "dof",
          "title": "Counting the independent motions",
          "narration": "The idea: a degree of freedom is one independent motion, counted by freezing every joint and moving a single one, which draws one arc. On stage the frozen joints stay dim and only the joint in motion draws a lit arc, while a counter beside the base climbs with every arc. Worked example: three joints draw three arcs, at 42°, 52° and −38° in this pose, so the counter climbs from 1 to 2 to 3: three degrees of freedom. Common mistake: thinking degrees are counted by links instead of joints — the two counts coincide here by accident, but an extra fixed link adds no motion, so it adds no degree. In real life: each Dynamixel motor measures its own joint angle, so the number of motors chained in an arm counts its degrees.",
          "duration": 14
        },
        {
          "id": "fk",
          "title": "Angles in, position out",
          "narration": "The idea: forward kinematics takes the joint angles and returns the gripper position; each angle is measured from the link before it, counter-clockwise, with y up. On stage the angles card updates its numbers and the gripper marker slides along the base grid until it settles on the new point. Worked example: the angles go from 42°, 52° and −38° to 22°, 36° and 18°, so the gripper moves from (0.42, 0.81) m to (0.63, 0.67) m relative to the base, and the same angles always give the same point. Common mistake: reading the angle 18° as the tilt of the last link from the horizontal — it is relative to the link before, and the real tilt is 22 + 36 + 18 = 76°. In real life: the TF package in ROS publishes the position of every link from the joint angles by exactly this process.",
          "duration": 14
        },
        {
          "id": "chain",
          "title": "FK is a chain of rotations",
          "narration": "The idea: the final position is a sum of three terms, because each joint turns everything after it: the direction of the second link is the sum of two angles, not its own angle alone. On stage two columns feed from every joint in order, one for the horizontal terms and one for the vertical, each term stacking on the one before until the sum settles on the gripper card. Worked example: at 38°, 54° and −14° the terms accumulate in x: 0.33, then 0.33 − 0.01 = 0.32, then 0.32 + 0.05 = 0.37 m; and in y: 0.26, then 0.60, then 0.82 m, so the gripper settles at (0.37, 0.82) m. Common mistake: computing the second term with its own angle alone: 0.34 × cos 54° = 0.20 m; the right one is cos(q1+q2) at 92°, giving 0.34 × cos 92° = −0.01 m. In real life: the KDL library computes the tip position by multiplying successive rotations like these.",
          "duration": 14
        },
        {
          "id": "workspace",
          "title": "The ring of reach",
          "narration": "The idea: every point the gripper can reach together forms the workspace ring; inside it everything is reachable, outside it is impossible, and the farthest point comes when the arm is stretched straight. On stage a dashed ring draws the reach boundary around the base, a point inside it answers, and a point outside stays impossible however the joints move. Worked example: the maximum reach is 0.42 + 0.34 + 0.23 = 0.99 m; the point (0.63, 0.67) m is 0.92 m away so it is inside the ring, and the point (0.80, 0.80) m is 1.13 m away so it is outside however you move the joints. Common mistake: thinking the 0.99 m edge is reachable in any pose — it is reached only when all the relative angles are zero, that is, the arm fully straight. In real life: the MoveIt motion planner finds no solution for a goal outside this ring.",
          "duration": 14
        },
        {
          "id": "why",
          "title": "Why six joints?",
          "narration": "The idea: placing a hand fully in space needs a position of three numbers and an orientation of three, and each joint supplies one of the six; that is why industrial arms settle at six joints. On stage a new joint joins the chain at every lighting, so the arm lengthens and its six numbers complete pair by pair. Worked example: 3 for position + 3 for orientation = 6, and the counter on the stage climbs from 3 to 6 as each pair lights. Common mistake: thinking each extra joint improves reach accuracy — beyond six it adds no new ability to place the hand, only more solutions for the same goal and heavier maths. In real life: the industrial UR5 arm has exactly six joints. Quick check: how many joints do we need at least to place a hand in space with position and orientation together? a) 3 b) 6 c) 9. Answer: b, because position is three numbers and orientation is three.",
          "duration": 14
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
