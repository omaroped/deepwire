/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-middleware — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbMiddleware: BilingualConcept = {
  "meta": {
    "id": "rb-middleware",
    "module": "robotics",
    "phase": 3,
    "order": 1,
    "minutes": 8,
    "difficulty": 3
  },
  "ar": {
    "title": "الوسيط ROS",
    "tagline": "الغراء الذي يوصل البرمجيات",
    "overview": [
      "الروبوت الواحد ليس برنامجًا واحدًا بل أوركسترا برمجية: تعريفات للمستشعرات، ووحدات إدراك، ومخطّط مسار، ومتحكمات حركة — تكتبها فرق مختلفة بلغات وآجال مختلفة. ولو اضطر كل برنامج إلى معرفة تفاصيل شريكه — أين يعمل، وبأي صيغة يتكلم، ومتى يرسل — لتشابكت الأسلاك عقدةً لا تُفكّ. وهنا يدخل الوسيط (Middleware): طبقة برمجية فوق نظام التشغيل تمدّ نسيجًا موحدًا تتصل عبره الوحدات دون أن تعرف بعضها عن قرب — غراء يشدّ البرمجيات معًا دون أن يكون طرفًا في أي منها.",
      "وأشهر سكان هذا الطابق هو نظام (ROS) — نظام تشغيل الروبوت (Robot Operating System) — وهو في حقيقته ليس نظام تشغيل، بل وسيط مفتوح المصدر صار المعيار الفعلي للمجال. بناؤه بسيط الأركان: كل برنامج يعمل «عقدة» (Node) — عملية مستقلة صغيرة — وتتبادل العقد الرسائل عبر «مواضيع» (Topics) مسماة، ولكل موضوع صيغة رسالة (Message) محددة النوع: من ينشر (Publish) فيه لا يعرف من يستمع، ومن يشترك (Subscribe) فيه لا يعرف من ينشر. وبجانب نمط «النشر–الاشتراك» هذا تقف «الخدمات» (Services): طلب وجواب متزامن يستدعيه الروبوت عند حاجته إلى جواب فوري لا إلى تيار مستمر. وثمرة هذا الفصل مزدوجة: يمكن تسجيل كل ما يجري في المواضيع وإعادته للتجربة، ويمكن استبدال عقدة كاملة — محاكٍ بدل ليدار حقيقي مثلًا — دون أن تشعر بقية العقد بشيء.",
      "بدأت الحكاية عام 2007 في مشروع (Switchyard) بجامعة ستانفورد، ثم تبنّته وأنمته شركة (Willow Garage)، فانتقل من مختبَر واحد إلى منظومة عالمية: مكتبات جاهزة للتنقل والإدراك والتحريك يبني عليها الباحثون بدل إعادة اختراع العجلة. ومع (ROS 2) انتقلت الطبقة الناقلة إلى معيار (DDS) الصناعي، فدخلت متطلبات المصانع الحقيقية: التسليم ضمن مهلة، والاكتشاف التلقائي، وأمان الاتصال. واليوم يعمل هذا الوسيط الواحد في مكنسة صغيرة على طاولة بحثية وفي روبوتات (Astrobee) الطائرة داخل محطة الفضاء الدولية — أوضح شهادة أن «الغراء» نفسه صار منصة كاملة."
    ],
    "analogy": {
      "title": "صناديق البريد في مكتب بريد المدينة",
      "text": "تخيَّلوا مكتب البريد في مدينة قديمة: لا يسلّم أحد رسائله يدًا بيد، بل يتركها في صندوق يحمل اسمًا واضحًا — «أخبار الطقس» أو «أسعار السوق» — ومن أراد الخبر اشترك في الصندوق نفسه فيصله كل ما يُرسل إليه. صاحب الرسالة لا يعرف من يقرؤها، والقارئ لا يعرف من كتبها، ومع ذلك يصل كل شيء بسلام؛ بل يمكن استبدال كاتب أخبار الطقس بجهاز رصد جديد فلا يلاحظ المشتركون سوى أن الأخبار صارت أدق. هذه هي المواضيع (Topics) في (ROS) بعينها: نشر واشتراك بلا تعارف مباشر."
    },
    "keyTerms": [
      {
        "term": "Middleware",
        "ar": "الوسيط",
        "definition": "طبقة برمجية وسيطة تصل وحدات النظام بعضها ببعض فوق نظام التشغيل وتخفي تفاصيل الاتصال."
      },
      {
        "term": "ROS",
        "ar": "نظام تشغيل الروبوت",
        "definition": "الوسيط مفتوح المصدر الأشهر عالميًا: منظومة عقد ومواضيع وخدمات ومكتبات أُعدّت للروبوتات."
      },
      {
        "term": "Node",
        "ar": "العقدة",
        "definition": "عملية برمجية مستقلة صغيرة داخل منظومة (ROS) تتولى مهمة واحدة: قراءة ليدار أو تخطيط مسار."
      },
      {
        "term": "Topic",
        "ar": "الموضوع",
        "definition": "قناة مسماة تُنشر عليها الرسائل؛ لكل موضوع نوع رسالة محدد يعرفه الناشر والمشترك."
      },
      {
        "term": "Message",
        "ar": "الرسالة",
        "definition": "بنية بيانات محددة النوع تسافر عبر الموضوع: أرقام مواضع أو صور أو أوامر سرعة."
      },
      {
        "term": "Service",
        "ar": "الخدمة",
        "definition": "نمط طلب وجواب متزامن بين عقدتين يُستدعى عند الحاجة إلى جواب واحد فوري."
      }
    ],
    "realWorld": [
      "روبوتات (Astrobee) التي تسبح داخل محطة الفضاء الدولية تعمل بنظام (ROS) تدير به طيرانها ومهام تصويرها — وعلى بعد آلاف الكيلومترات من الأرض يظل «الغراء» نفسه شغّالًا.",
      "بدأ (ROS) في مشروع (Switchyard) بجامعة ستانفورد عام 2007 وتولّت (Willow Garage) تطويره، ومعه وُلد روبوت (PR2) البحثي الذي فُتحت برمجياته بالكامل للعالم.",
      "بنت (ROS 2) طبقتها الناقلة على معيار (DDS) المعمول به في السفن والمنصات الدفاعية، فانتقل الوسيط من مختبرات الهواة إلى خطوط إنتاج شركات السيارات والطاقة."
    ]
  },
  "en": {
    "title": "Middleware",
    "tagline": "The glue connecting software modules",
    "overview": [
      "A single robot is not a single program but a software orchestra: sensor drivers, perception modules, a path planner, motion controllers — written by different teams in different languages and on different schedules. If every program had to know its partners' details — where it runs, what format it speaks, when it sends — the wiring would tangle into a knot no one could undo. Enter middleware: a software layer above the operating system that spreads one unified fabric through which modules connect without knowing each other up close — glue that binds the software together while being a party to none of it.",
      "The most famous resident of that floor is ROS — the Robot Operating System — which despite its name is not an operating system at all but an open-source middleware that became the field's de facto standard. Its anatomy is simple: every program runs as a node — a small independent process — and nodes exchange messages over named topics, each topic carrying one typed message format: the publisher never knows who is listening, and the subscriber never knows who is publishing. Beside this publish–subscribe pattern stand services: synchronous request-and-answer calls for moments the robot needs one immediate reply rather than a continuous stream. The payoff of this decoupling is twofold: everything flowing through the topics can be recorded and replayed for experiments, and a whole node can be swapped — a simulator in place of the real lidar, say — without the other nodes noticing a thing.",
      "The story began in 2007 in Stanford's Switchyard project, was then adopted and nurtured by Willow Garage, and grew from one lab into a worldwide ecosystem: ready-made libraries for navigation, perception and manipulation that researchers build on instead of reinventing the wheel. With ROS 2 the transport layer moved onto the industrial DDS standard, welcoming real factory requirements: bounded-latency delivery, automatic discovery, and communication security. Today this one middleware runs in a small vacuum robot on a lab table and in the free-flying Astrobee robots aboard the International Space Station — the clearest testimony that the \"glue\" itself became a full platform."
    ],
    "analogy": {
      "title": "The post-office boxes of the old city",
      "text": "Picture the post office of an old city: nobody hands letters over directly; each is dropped into a clearly named box — \"weather news\" or \"market prices\" — and whoever wants the news subscribes to that same box, receiving everything sent to it. The writer never knows who reads, the reader never knows who wrote, and yet everything arrives safely; you can even replace the weather writer with a new sensing station and subscribers notice only that the news got better. These are precisely the topics in ROS: publish and subscribe without direct acquaintance."
    },
    "keyTerms": [
      {
        "term": "Middleware",
        "ar": "Middleware",
        "definition": "A software layer above the operating system that connects a system's modules and hides the details of communication."
      },
      {
        "term": "ROS",
        "ar": "ROS",
        "definition": "The world's most famous open-source middleware: an ecosystem of nodes, topics, services and libraries built for robots."
      },
      {
        "term": "Node",
        "ar": "Node",
        "definition": "A small independent process in a ROS system handling one job: reading a lidar or planning a path."
      },
      {
        "term": "Topic",
        "ar": "Topic",
        "definition": "A named channel over which messages are published; each topic has one message type known to publisher and subscriber."
      },
      {
        "term": "Message",
        "ar": "Message",
        "definition": "A typed data structure traveling over a topic: pose numbers, images, or velocity commands."
      },
      {
        "term": "Service",
        "ar": "Service",
        "definition": "A synchronous request-and-answer pattern between two nodes, invoked when one immediate reply is needed."
      }
    ],
    "realWorld": [
      "The Astrobee robots floating inside the International Space Station run ROS to manage their flight and imaging duties — thousands of kilometers from Earth, the very same \"glue\" keeps working.",
      "ROS began in Stanford's 2007 Switchyard project and was developed by Willow Garage, whose fully open-sourced research robot PR2 was born alongside it.",
      "ROS 2 built its transport layer on the DDS standard already used aboard ships and defense platforms, carrying the middleware from hobby labs to automotive and energy production lines."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "problem",
        "title": "أوركسترا بلا ناظر",
        "narration": "أمامكم جسد روبوت مفتوح على برمجياته: مستشعرات وإدراك وتخطيط وتحكم — أربع عائلات من البرامج تتكلم أربع لغات. لاحظوا الأسلاك التي تُرسم الآن: كل برنامج يشدّ خطًا مباشرًا إلى كل شريك — عشرة برامج تعني عشرات الوصلات المتشابكة التي تنقطع أول ما يتغير شيء.",
        "duration": 10
      },
      {
        "id": "bus",
        "title": "النسيج الموحّد",
        "narration": "هنا يُمدّ النسيج: طبقة الوسيط (ROS) تتوسّط الجميع كشبكة أعصاب واحدة، وتختفي الأسلاك المباشرة. كل عقدة تمدّ خطًا واحدًا إلى هذه الطبقة فقط — من عشرات الوصلات إلى وصلة واحدة لكل برنامج، والباقي تتكفل به المنظومة.",
        "duration": 11
      },
      {
        "id": "topics",
        "title": "المواضيع والرسائل",
        "narration": "انظروا إلى القنوات المسماة أمامكم: «الليدار» و«الخريطة» و«أوامر السرعة». عقدة الليدار تنشر على قناتها، وعقدة الإدراك تشترك فيها — الرسائل تسيل بالنقاط المضيئة من الناشر إلى المشتركين، ولا أحد منهم يعرف عنوان الآخر.",
        "duration": 12
      },
      {
        "id": "services",
        "title": "الخدمة: سؤال وجواب",
        "narration": "المشهد الآن لنمط آخر: عقدة التنقل ترسل طلبًا واحدًا — «امنحني أقرب نقطة شحن» — وتقف منتظرة حتى يعيد خادم الخدمة الجواب. هذه خدمة (Service) في (ROS): نداء متزامن يجيب مرة واحدة، بخلاف تيار الموضوع المستمر.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "استبدال عقدة بلا ألم",
        "narration": "المشهد الأخير يكشف الثمرة: نستبدل الآن عقدة الليدار الحقيقية بعقدة محاكٍ تنشر على الموضوع نفسه بالصيغة نفسها. راقبوا بقية العقد — لا يرتجف لها جفن؛ المنظومة كلها تعمل كما هي، وهذه هي قوة الفصل الذي يشتريه لنا الوسيط.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "problem",
        "title": "An orchestra without a conductor",
        "narration": "Here is a robot's body opened onto its software: sensors, perception, planning, control — four program families speaking four languages. Watch the wires being drawn: every program pulls a direct line to every partner — ten programs mean dozens of tangled links, the first to snap when anything changes.",
        "duration": 10
      },
      {
        "id": "bus",
        "title": "One unified fabric",
        "narration": "Now the fabric is laid: the ROS middleware sits in the middle like a single nervous system, and the direct wires vanish. Each node stretches a single line to this layer alone — from dozens of links down to one per program, and the system takes care of the rest.",
        "duration": 11
      },
      {
        "id": "topics",
        "title": "Topics and messages",
        "narration": "Look at the named channels before you: \"lidar\", \"map\", \"velocity commands\". The lidar node publishes on its channel and the perception node subscribes — messages stream as glowing dots from publisher to subscribers, none of them knowing the other's address.",
        "duration": 12
      },
      {
        "id": "services",
        "title": "The service: a question and an answer",
        "narration": "This scene shows the other pattern: the navigation node fires a single request — \"give me the nearest charging point\" — and waits until the service server returns the answer. That is a ROS service: one synchronous call, one reply — unlike a topic's continuous stream.",
        "duration": 11
      },
      {
        "id": "swap",
        "title": "Swapping a node, painlessly",
        "narration": "The final scene reveals the payoff: we now swap the real lidar node for a simulator publishing on the same topic with the same message type. Watch the other nodes — not an eyelid trembles; the whole system runs untouched. That is the power of decoupling the middleware buys us.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "رسالة مضيئة تخرج من عقدة ناشر وتسيل عبر الموضوع لتصل إلى عقد المشتركين في دورة نشر واشتراك لا تتوقف",
    "en": "A glowing message leaves the publisher node, streams across its topic, and reaches the subscriber nodes in an endless publish–subscribe cycle"
  }
};
