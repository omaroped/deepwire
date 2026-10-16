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
      "tagline": "نظام التشغيل الذي يجمع الروبوت",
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
          "narration": "الكاميرا والمخطِّط والمشغّل: برامج صغيرة مستقلة، كل واحدة تبيع خدمة واحدة.",
          "duration": 10
        },
        {
          "id": "topics",
          "title": "الأسلاك المسمّاة",
          "narration": "المواضيع أسلاك مسمّاة: الكاميرا تنشر الصور، والمخطِّط يسمع من دون أن تعلّم الكاميرا بوجوده.",
          "duration": 12
        },
        {
          "id": "flow",
          "title": "الرسالة تجري",
          "narration": "صورة تصل المخطِّط فيحسب ويرسل السرعة إلى المشغّل، فتدور العجلات — عشرات المرات في الثانية.",
          "duration": 12
        },
        {
          "id": "sim",
          "title": "نفس الكود بلا حديد",
          "narration": "بادلوا الروبوت الحقيقي بمحاكي: العقد لا تشعر بالفرق — ولهذا نتدرب في Gazebo وIsaac أولًا.",
          "duration": 10
        },
        {
          "id": "tf",
          "title": "وأين كل شيء؟",
          "narration": "شجرة الإحداثيات TF هي دفتر العناوين الذي يجيب: أين الكاميرا نسبة إلى القاعدة؟ سؤال يتكرر في كل عقدة تتحرك.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "nodes",
          "title": "Nodes, not one giant",
          "narration": "Camera, planner, driver: small independent programs, each selling exactly one service.",
          "duration": 10
        },
        {
          "id": "topics",
          "title": "The named wires",
          "narration": "Topics are wires: the camera publishes images, and the planner listens without the camera ever knowing it exists.",
          "duration": 12
        },
        {
          "id": "flow",
          "title": "The message runs",
          "narration": "An image reaches the planner, which computes and sends speed to the driver, and the wheels turn — dozens of times per second.",
          "duration": 12
        },
        {
          "id": "sim",
          "title": "Same code, no metal",
          "narration": "Swap the real robot for a simulator: the nodes never feel the difference — which is why we train in Gazebo and Isaac first.",
          "duration": 10
        },
        {
          "id": "tf",
          "title": "And where is everything?",
          "narration": "The TF tree is the address book answering: where is the camera relative to the base? A question repeated in every moving node.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "سلكان بين ثلاث عقد: صورة تجري من الكاميرا إلى المخطِّط، فأوامر سرعة تجري منه إلى المشغّل، فيدور الروبوت — ونقاط الرسائل لا تتوقف",
      "en": "Two wires between three nodes: an image runs from the camera to the planner, speed commands run from it to the driver, the robot turns — and the message dots never stop"
    }
  };
