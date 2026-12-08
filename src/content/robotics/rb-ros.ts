/* ============================================================
   rb-ros — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbRos: BilingualConcept = {
    "meta": {
      "id": "rb-ros",
      "module": "robotics",
      "phase": 3,
      "order": 2,
      "minutes": 8,
      "difficulty": 2
    },
    "ar": {
      "title": "نظام ROS 2 والمحاكاة",
      "tagline": "الإطار الذي يربط أجزاء الروبوت ببعضها",
      "overview": [
        "برنامج روبوت حقيقي ليس برنامجًا واحدًا ضخمًا، بل عشرات البرامج الصغيرة التي تتكلم بلا توقف: عقدة تقرأ الكاميرا، وعقدة تخطط، وعقدة تقود المحركات، وعقدة تراقب البطارية. ROS 2 هو الحارس الذي ينظّم هذا النقاش: كل عقدة برنامج مستقل يفعل شيئًا واحدًا، والمواضيع (Topics) أسلاك مسمّاة تُنشر عليها الرسائل — عقدة الكاميرا تنشر صورها على موضوع، وأي عقدة مهتمة تسمع من دون أن تعلّم الأولى بوجودها.",
        "تتبعوا معي الخيط الأول: صورة تخرج من الكاميرا فتجري على سلك إلى المخطِّط، فيحسب المسار ويرسل أوامر السرعة على سلك آخر إلى المشغّل، فيدور في العجلات — ونقاط الرسائل تجري في الأسلاك عشرات المرات في الثانية. وهنا سر الجودة العظيم: هذه العقد نفسها تعمل على الروبوت الحقيقي وعلى المحاكي بالضبط؛ المحاكي (Gazebo أو Isaac أو Webots) يزيّف الحساسات والمحركات والعالم، والعقد لا تشعر بالفرق. لهذا يتدرب الطلاب والمهندسون في المحاكاة أولًا ثم يزرعون الكود نفسه في الحديد.",
        "وانتبهوا إلى ما ليس ROS: ليس نظام تشغيل يقود المحركات مباشرة، بل طبقة وسيطة فوق لينكس تنظّم الكلام بين البرامج — عقد ومواضيع وخدمات وإجراءات وشجرة الإحداثيات TF التي تجيب «أين الكاميرا نسبة إلى القاعدة؟». وأشهر عقبة أمام المبتدئين ليست الفكرة بل التثبيت: ROS يفترض أوبونتو وإعدادًا تقنيًا قبل أول سطر. ولذلك نحن نؤنّس المفاهيم هنا في المتصفح، قبل أن تفتحوا الطرفية يومًا ما وإن تعددت الشاشات."
      ],
      "analogy": {
        "title": "مطبخ مطعم",
        "text": "طلبات الطاولات تُثبَّت على رفّ مشترك؛ كل طاهٍ يلتقط ما يخصه من دون أن يسأل النادل من سيطبخ، والنادل يوصّل الطبق من دون أن يعرف الطاهي — الرفّ هو المواضيع، والطهاة عقد، والطبق رسالة"
      },
      "keyTerms": [
        {
          "term": "Node",
          "ar": "العقدة",
          "definition": "برنامج صغير مستقل يفعل شيئًا واحدًا جيدًا: يقرأ حساسًا، يخطط، يقود"
        },
        {
          "term": "Topic",
          "ar": "الموضوع",
          "definition": "سلك مسمّى تنشر عليه عقدة الرسائل وتستمع إليه العقد المهتمة"
        },
        {
          "term": "Message",
          "ar": "الرسالة",
          "definition": "حزمة البيانات التي تجري في الأسلاك: صورة، أمر سرعة، موقع"
        },
        {
          "term": "Middleware",
          "ar": "الطبقة الوسيطة",
          "definition": "ليس نظام تشغيل للمحركات، بل منسّق كلام بين البرامج فوق لينكس"
        },
        {
          "term": "Simulator",
          "ar": "المحاكي",
          "definition": "روبوت مزيف كامل (Gazebo أو Isaac أو Webots) يجري الكود نفسه بلا حديد"
        }
      ],
      "realWorld": [
        "ROS 2 هو المعيار الفعلي في الصناعة، ومساره الرسمي للمبتدئين يبدأ بالعقد والمواضيع والخدمات والإجراءات وشجرة الإحداثيات TF",
        "أشهر شكوى من المبتدئين ليست الكود بل التثبيت: ROS يفترض أوبونتو أولًا — ولهذا يتدرب كثيرون على المحاكي قبل لمس روبوت حقيقي",
        "المحاكيات الثلاثة الأشهر — Gazebo وIsaac وWebots — تتيح اختبار الروبوت بلا حديد، وقد فُتح Isaac Sim للمجتمع كله عام 2025"
      ]
    },
    "en": {
      "title": "ROS 2 & Simulation",
      "tagline": "The operating system that unites a robot",
      "overview": [
        "A real robot's software is not one giant program but dozens of small programs talking nonstop: a node reading the camera, a node planning, a node driving the motors, a node watching the battery. ROS 2 is the guardian organizing this conversation: every node is an independent program doing one thing, and topics are named wires carrying messages — the camera node publishes its images on a topic, and any interested node listens without the first ever knowing it exists.",
        "Follow the first thread with me: an image leaves the camera and runs along a wire to the planner, which computes the route and sends speed commands along another wire to the driver, which turns them into spinning wheels — message dots racing through the wires dozens of times per second. And here is the great trick: these exact nodes run on the real robot and on the simulator alike; the simulator (Gazebo, Isaac or Webots) fakes the sensors, the motors and the world, and the nodes never feel the difference. That is why students and engineers train in simulation first, then plant the same code into metal.",
        "And mind what ROS is not: not an operating system driving motors directly, but a middleware layer over Linux organizing the talk between programs — nodes, topics, services, actions, and the TF transform tree that answers \"where is the camera relative to the base?\". The most famous beginner obstacle is not the idea but the installation: ROS assumes Ubuntu and technical setup before your first line. So we humanize the concepts here in the browser, before you ever open a terminal."
      ],
      "analogy": {
        "title": "A restaurant kitchen",
        "text": "Table orders are pinned to a shared rail; every cook picks up what is theirs without asking the waiter who will cook it, and the waiter delivers the dish without knowing the cook — the rail is the topics, the cooks are nodes, the dish is a message"
      },
      "keyTerms": [
        {
          "term": "Node",
          "ar": "العقدة",
          "definition": "A small independent program doing one thing well: reading a sensor, planning, driving"
        },
        {
          "term": "Topic",
          "ar": "الموضوع",
          "definition": "A named wire on which a node publishes messages and interested nodes listen"
        },
        {
          "term": "Message",
          "ar": "الرسالة",
          "definition": "The packet of data racing through the wires: an image, a speed command, a pose"
        },
        {
          "term": "Middleware",
          "ar": "الطبقة الوسيطة",
          "definition": "Not an operating system for motors — a conversation coordinator over Linux"
        },
        {
          "term": "Simulator",
          "ar": "المحاكي",
          "definition": "A complete fake robot (Gazebo, Isaac or Webots) running the same code without hardware"
        }
      ],
      "realWorld": [
        "ROS 2 is the industry's de-facto standard, and its official beginner path starts with nodes, topics, services, actions and the TF transform tree",
        "The loudest beginner complaint is not the code but the install: ROS assumes Ubuntu first — so many train on a simulator before touching a real robot",
        "The three most famous simulators — Gazebo, Isaac and Webots — let you test a robot with no hardware, and Isaac Sim opened to the whole community in 2025"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "nodes",
          "title": "عقد لا عملاق واحد",
          "duration": 10,
          "narration": "الفكرة: لا عملاق واحد — البرنامج العملاق يُشطب على المسرح وتقفز منه ثلاث عقد مستقلة، لكل بطاقة اسم وخدمة واحدة: ⁦/camera⁩ تقرأ العالم، و⁦/planner⁩ يحسب المسار، و⁦/driver⁩ يقود العجلات. مثال بالأرقام: 3 عقد تكفي لتسيير روبوتنا كاملًا — /camera العين و/planner الدماغ و/driver التروس — 3 برامج مستقلة تُشغَّل كل واحدة وحدها وتتكامل كفريق واحد. خطأ شائع: أن العقد يجب أن تكون بلغة واحدة أو داخل عملية واحدة — لا؛ عقدة مكتوبة ببايثون وأخرى بـ rclcpp تتكلمان على الموضوع نفسه بلا أن يعرف أحدهما تفاصيل الآخر. في الواقع: في ROS 2 تُشغَّل كل عقدة بأمر ros2 run وتُكتب بـ rclcpp أو rclpy — خرائط الملاحة والتخطيط والقيادة عقد منفصلة فعلًا."
        },
        {
          "id": "topics",
          "title": "الأسلاك المسمّاة",
          "duration": 12,
          "narration": "الفكرة: المواضيع أسلاك مسمّاة تُنشر عليها الرسائل وتُسمع منها بلا سؤال — النشر والاشتراك يفصلان العقد عن بعضها. مثال بالأرقام: سلكان على المسرح: ⁦/image⁩ ينقل 30 صورة في الثانية من الكاميرا إلى المخطِّط، و⁦/cmd_vel⁩ ينقل 20 أمر سرعة في الثانية من المخطِّط إلى المشغّل. خطأ شائع: أن المخطِّط يستدعي الكاميرا مباشرة ليطلب صورة — لا؛ الكاميرا تنشر ولا تعرف من يسمع، والمخطِّط يسمع بصمت، ولهذا تستطيع إضافة عقدة رابعة تسمع السلك نفسه دون أن تغيّر سطرًا واحدًا في الكاميرا. في الواقع: الأسماء حقيقية في كل نظام ROS: كاميرا حقيقية تنشر ⁦/image_raw⁩، وقاعدة الروبوت تسمع ⁦/cmd_vel⁩ برسائل geometry_msgs/Twist."
        },
        {
          "id": "flow",
          "title": "الرسالة تجري",
          "duration": 12,
          "narration": "الفكرة: الصورة تجري من الكاميرا إلى المخطِّط، فيحسب المسار ويرسل أوامر السرعة إلى المشغّل، فتدور العجلة — الحزم تجري في السلكين بلا توقف. على المسرح تتبّع الحزمة بعينك: صورة تنطلق في السلك الأول نحو المخطِّط، فأوامر سرعة في السلك الثاني نحو المشغّل، فتدور العجلة. مثال بالأرقام: على الحديد 30 صورة و20 أمر سرعة كل ثانية، ونسبة الحزم على الشاشة 3 صور لكل أمرين — لكن الرسم أبطأ نحو 15 مرة لتتابعه بعينك. خطأ شائع: أن ما تراه على الشاشة هو السرعة الحقيقية — لا؛ الحقيقة 30 و20 في الثانية، والشاشة تبطئ عمدًا كما يقول سطر المعدل أسفل المسرح. في الواقع: nav2 في ROS 2 يرسل أوامره على ⁦/cmd_vel⁩ بمعدل قريب من 20 هرتز إلى قاعدة روبوت مثل TurtleBot — المعدل نفسه المعروض هنا."
        },
        {
          "id": "sim",
          "title": "نفس الكود بلا حديد",
          "duration": 10,
          "narration": "الفكرة: بادلوا الحديد بمحاكي: العقد نفسها تعمل، والمحاكي يزيّف الحساسات والمحركات والعالم — والعقد لا تشعر بالفرق، كما ترى: العقد الثلاث تقفز من عمود المحاكي إلى عمود الحديد واحدة واحدة. على المسرح عمودان جنبه بعض: المحاكي بأسمائه المعروفة والحديد بالروبوت الحقيقي، والعقد الثلاث تقفز بينهما واحدة واحدة تحت شارة «نفس الكود». مثال بالأرقام: العمودان يعرضان العالم نفسه حرفيًا: أرضية 1.6 × 0.6 متر على شبكة 0.2 متر، وعقبة خلية واحدة 0.2 متر، وروبوت 0.40 × 0.30 متر واقف عند (0.9, 0.3) في العمودين. خطأ شائع: أن كود المحاكي يجب أن يُعاد كتابته للروبوت الحقيقي — لا؛ الكود نفسه ينتقل، وهذا سرّ التدريب في المحاكاة أولًا. في الواقع: Gazebo وIsaac وWebots هي المحاكيات الثلاثة الأشهر، ويُدرَّب nav2 عليها قبل الحديد، وقد فُتح Isaac Sim للمجتمع عام 2025."
        },
        {
          "id": "tf",
          "title": "وأين كل شيء؟",
          "duration": 10,
          "narration": "الفكرة: كل عقدة تتحرك تسأل: أين الأشياء نسبة إليّ؟ شجرة الإحداثيات TF تجيب: أربعة إطارات — world وbase وcamera وball — معلّقة على شجرة واحدة، وكل حافة تحويل تحمل شريحة باسمها. على المسرح شجرة الإحداثيات معلّقة أمامكم: أربع بطاقات إطارات وثلاث حواف تحويل، وشارة tf2 تبث خمسين لقطة تحويل في الثانية. مثال بالأرقام: 4 إطارات و3 حواف على المسرح، وشارة tf2 تبث ⁦/tf⁩ بمعدل 50 لقطة تحويل في الثانية. خطأ شائع: أن الشجرة تحفظ كل الأزواج جاهزة — لا؛ تحفظ الحواف فقط، وأي سؤال عن زوج بعيد يُجاب بتسلسل الحواف بينها. في الواقع: مكتبة tf2 تبث التحويلات على موضوع ⁦/tf⁩ ويُجاب السؤال بأمر lookupTransform — هذا دفتر العناوين الذي تسأله كل عقدة متحركة. سؤال سريع: تريد موضع الكرة بالنسبة إلى القاعدة — أي تسلسل حواف يجيب؟ أ) من world إلى base ثم من base إلى camera ب) من base إلى camera ثم من camera إلى ball ج) من camera إلى ball وحدها. الجواب: ب — تُسلسَل التحويلات من القاعدة إلى الكاميرا ثم إلى الكرة."
        }
      ],
      "en": [
        {
          "id": "nodes",
          "title": "Nodes, not one giant",
          "duration": 10,
          "narration": "The idea: no single giant — the giant program is crossed out on stage and three independent nodes pop out, each card wearing a name and one service: /camera reads the world, /planner plans the route, /driver drives the wheels. Worked example: 3 nodes suffice to run our whole robot — /camera the eye, /planner the brain, /driver the gears — 3 independent programs, each launched on its own, completing each other like one team. Common mistake: that nodes must share one language or one process — no; a Python node and an rclcpp node talk on the same topic without knowing each other's details. In real life: ROS 2 launches each node with ros2 run and writes it in rclcpp or rclpy — navigation maps, planning and driving really are separate nodes."
        },
        {
          "id": "topics",
          "title": "The named wires",
          "duration": 12,
          "narration": "The idea: topics are named wires that messages are published on and listened to without asking — publish/subscribe keeps the nodes strangers to each other. Worked example: two wires on stage: /image carries 30 images per second from the camera to the planner, and /cmd_vel carries 20 speed commands per second from the planner to the driver. Common mistake: that the planner calls the camera directly to request an image — no; the camera publishes and never knows who listens, the planner listens in silence, which is why you can add a fourth node hearing the same wire without changing one line in the camera. In real life: the names are real in every ROS system: a real camera publishes /image_raw, and the robot's base listens to /cmd_vel with geometry_msgs/Twist messages."
        },
        {
          "id": "flow",
          "title": "The message runs",
          "duration": 12,
          "narration": "The idea: an image runs from the camera to the planner, which computes the route and sends speed commands to the driver, and the wheel turns — packets racing down both wires without stop. On stage follow one packet with your eye: an image leaves on the first wire toward the planner, speed commands return on the second toward the driver, and the wheel turns. Worked example: on metal that is 30 images and 20 speed commands every second, and the on-screen packet ratio is 3 photos per 2 commands — but the drawing runs about 15 times slower so your eye can follow. Common mistake: that what you see is the real speed — no; the truth is 30 and 20 per second, and the stage slows on purpose, as the rate line under the stage admits. In real life: nav2 in ROS 2 sends its commands on /cmd_vel at a rate near 20 Hz to a base like TurtleBot — the very rate shown here."
        },
        {
          "id": "sim",
          "title": "Same code, no metal",
          "duration": 10,
          "narration": "The idea: swap metal for a simulator: the same nodes run, the simulator fakes the sensors, the motors and the world — and the nodes never feel it, as you see: the three nodes hop from the SIM column to the METAL column one by one. On stage two columns stand side by side — the simulator with its famous names and METAL with the real rover — while the three nodes hop across one by one under the same-code chip. Worked example: both columns show the same world literally: a 1.6 × 0.6 metre floor on a 0.2 metre grid, one 0.2 metre obstacle cell, and a 0.40 × 0.30 metre rover parked at (0.9, 0.3) in both. Common mistake: that simulator code must be rewritten for the real robot — no; the same code crosses over, and that is the secret of training in simulation first. In real life: Gazebo, Isaac and Webots are the three most famous simulators, nav2 is trained on them before metal, and Isaac Sim opened to the community in 2025."
        },
        {
          "id": "tf",
          "title": "And where is everything?",
          "duration": 10,
          "narration": "The idea: every moving node asks: where are things relative to me? The TF tree answers: four frames — world, base, camera and ball — hung on one tree, each edge a transform wearing its name chip. On stage the TF tree hangs in front of you: four frame cards and three transform edges, with the tf2 badge broadcasting fifty times a second. Worked example: 4 frames and 3 edges on stage, and the tf2 badge broadcasts /tf at 50 transform snapshots per second. Common mistake: expecting the tree to store every pair ready-made — it keeps only the edges, and any question about a distant pair is answered by chaining the edges between them. In real life: the tf2 library broadcasts transforms on the /tf topic and answers the question with lookupTransform — this is the address book every moving node consults. Quick check: you want the ball's position relative to the base — which edge sequence answers? a) world to base then base to camera b) base to camera then camera to ball c) camera to ball alone. Answer: b — transforms chain from the base to the camera, then to the ball."
        }
      ]
    },
    "loop": {
      "ar": "سلكان بين ثلاث عقد: صورة تجري من الكاميرا إلى المخطِّط، فأوامر سرعة تجري منه إلى المشغّل، فيدور الروبوت — ونقاط الرسائل لا تتوقف",
      "en": "Two wires between three nodes: an image runs from the camera to the planner, speed commands run from it to the driver, the robot turns — and the message dots never stop"
    },
    "motionIdeas": [
      {
        "id": "message-lap",
        "ar": "نقطة الرسالة تدور حول سلكها دورة بعد دورة وتخبو عند الوصلة — الرسائل لا تتوقف",
        "en": "each message dot laps its wire again and again, fading at the seam — the messages never stop",
        "steps": []
      },
      {
        "id": "hub-beat",
        "ar": "وهج مشغّل العجلة ينبض بانتظام — العقدة حيّة تنتظر الأمر التالي",
        "en": "the driver hub's glow beats steadily — the node is alive and waiting for the next command",
        "steps": []
      }
    ]
  };
