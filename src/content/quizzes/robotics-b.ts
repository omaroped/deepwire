/* ============================================================
   CONTENT-RBT-B — Quiz banks for robotics concepts batch B
   (rb-localization, rb-cognition, rb-middleware, rb-distributed,
   rb-transparency, rb-scaling, rb-architectures).
   5 questions each: 3 mcq + 1 ordering + 1 matching, bilingual,
   teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ROBOTICS_B_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- rb-localization ---------------- */
  "rb-localization": [
    {
      id: "rb-localization-q1",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "لماذا لا يكفي قياس المسافة (Odometry) وحده لتحديد موقع الروبوت؟",
        en: "Why is odometry alone insufficient for robot localization?",
      },
      options: {
        ar: [
          "لأن خطأه الصغير يتراكم مع كل حركة حتى يبتعد التقدير عن الحقيقة",
          "لأنه يحتاج اتصالًا دائمًا بالإنترنت ليعمل",
          "لأنه يصلح فقط للروبوتات الطائرة",
          "لأنه يمنح الاتجاه دون الموضع أبدًا",
        ],
        en: [
          "Its small error accumulates with every motion until the estimate drifts from truth",
          "It requires a permanent internet connection to work",
          "It works only for flying robots",
          "It gives heading but never position",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المقاييس تحسب الإزاحة من عدّ الدورات، وكل انزلاق صغير يضاف إلى الخطأ السابق بلا تصحيح — لذلك يلزم رصد مستقل (معالم أو ليدار) يصحّح الانحراف.",
        en: "Encoders accumulate displacement from wheel counts; every tiny slip adds to prior error with no correction — so independent observations (landmarks or lidar) must correct the drift.",
      },
    },
    {
      id: "rb-localization-q2",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "لماذا لا يُعتمد على (GPS) وحده داخل المستودعات والمصانع؟",
        en: "Why can't GPS alone be trusted inside warehouses and factories?",
      },
      options: {
        ar: [
          "لأن (GPS) يعمل في النهار فقط",
          "لأن الروبوتات لا تُصنَّع بهوائيات استقبال",
          "لأن إشارات الأقمار تخبو وتنعكس داخل المباني فتضمحل الدقة",
          "لأن استخدامه داخل المباني محظور قانونًا",
        ],
        en: [
          "GPS works only in daylight",
          "Robots are not manufactured with antennas",
          "Satellite signals fade and reflect inside buildings, ruining accuracy",
          "Indoor GPS use is legally banned",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "إشارة القمر الصناعي ضعيفة أصلًا وتصل بالكاد عبر الأسقف، والأسطح المعدنية تعكسها فتظهر مسارات وهمية — لهذا يبحث الروبوت الداخلي عن مصادر أخرى كالليدار والمعالم.",
        en: "The satellite signal is weak to begin with and barely crosses roofs, while metal surfaces reflect it into phantom paths — so indoor robots seek other sources like lidar and landmarks.",
      },
    },
    {
      id: "rb-localization-q3",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "ما وظيفة حزمة (AMCL) في منظومة (ROS)؟",
        en: "What does the AMCL package do in a ROS system?",
      },
      options: {
        ar: [
          "تتحكم في عزم محركات العجلات مباشرة",
          "تقدّر موضع الروبوت على الخريطة بترشيح الجسيمات وتتكيّف مع عدد جسيماتها",
          "تضغط صور الكاميرا قبل إرسالها",
          "تخزّن خريطة المبنى على القرص الصلب",
        ],
        en: [
          "It directly controls wheel motor torque",
          "It estimates the robot's pose on the map via a particle filter and adapts its particle count",
          "It compresses camera images before sending",
          "It saves the building map to disk",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "حزمة (AMCL) هي مكوّن التموضع القياسي في حزمة التنقل: تأخذ الخريطة وقياسات الليزر وتنشر تقدير الموضع، وتتكيّف عدد الجسيمات: واسعة عند الضياع ورشيقة عند اليقين.",
        en: "AMCL is the navigation stack's standard localization component: it takes the map and laser scans, publishes the pose estimate, and adapts its particle count — wide when lost, lean when certain.",
      },
    },
    {
      id: "rb-localization-q4",
      conceptId: "rb-localization",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة التموضع الاحتمالي بترشيح الجسيمات:",
        en: "Order the probabilistic localization cycle with the particle filter:",
      },
      items: {
        ar: [
          "تمثيل الاعتقاد بسحابة جسيمات فوق المواضع الممكنة",
          "تحريك الجسيمات وفق حركة الروبوت وتبعثرها",
          "وزن الجسيمات بمطابقة رصد الليدار للخريطة",
          "إعادة الاشتقاق: تكثير الجسيمات الثقيلة وإهمال الخفيفة",
          "تركّز السحابة حول الموضع الحقيقي واستقرار التقدير",
        ],
        en: [
          "Represent belief as a particle cloud over possible poses",
          "Move the particles per the robot's motion and scatter them",
          "Weight the particles by matching lidar scans to the map",
          "Resample: multiply heavy particles and drop light ones",
          "The cloud concentrates on the true pose and the estimate settles",
        ],
      },
      explanation: {
        ar: "الدورة: تمثيل ← حركة ← رصد ← اشتقاق ← تركّز؛ كل تكرار يزيد اليقين حتى تستقر السحابة على الموضع الحقيقي.",
        en: "The cycle: represent → move → observe → resample → converge; each iteration sharpens certainty until the cloud settles on the true pose.",
      },
    },
    {
      id: "rb-localization-q5",
      conceptId: "rb-localization",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه في تحديد الموقع:",
        en: "Match each localization term to its definition:",
      },
      pairs: {
        ar: [
          { term: "قياس المسافة (Odometry)", def: "عدّ دورات العجلات لتراكم الإزاحة من نقطة البداية" },
          { term: "المعلم (Landmark)", def: "ميزة ثابتة معروفة على الخريطة تصحّح انحراف الروبوت" },
          { term: "ترشيح الجسيمات (Particle Filter)", def: "سحابة فرضيات موزونة تمثّل الاعتقاد الاحتمالي" },
          { term: "الاعتقاد (Belief)", def: "توزيع احتمالي فوق كل المواضع الممكنة" },
        ],
        en: [
          { term: "Odometry", def: "Counting wheel rotations to accumulate displacement from the start" },
          { term: "Landmark", def: "A fixed known map feature that corrects the robot's drift" },
          { term: "Particle Filter", def: "A cloud of weighted hypotheses representing probabilistic belief" },
          { term: "Belief", def: "A probability distribution over all possible poses" },
        ],
      },
      explanation: {
        ar: "قياس المسافة يبني التقدير الأولي الذي ينحرف، والمعالم تصحّحه، وترشيح الجسيمات هو الآلة التي تديم الاعتقاد محدّثًا لحظة بلحظة.",
        en: "Odometry seeds the drifting estimate, landmarks correct it, and the particle filter is the engine that keeps the belief updated moment by moment.",
      },
    },
  ],

  /* ---------------- rb-cognition ---------------- */
  "rb-cognition": [
    {
      id: "rb-cognition-q1",
      conceptId: "rb-cognition",
      type: "mcq",
      prompt: {
        ar: "ما الذي تضيفه خوارزمية (A*) على بحث دايكسترا؟",
        en: "What does A* add on top of Dijkstra's search?",
      },
      options: {
        ar: [
          "دالة تقديرية (Heuristic) توجّه البحث نحو الهدف فتقلّص المساحة المستكشفة",
          "قدرة على العمل بلا خريطة أصلًا",
          "ضمان الأمثلية مهما كانت الدالة التقديرية كيفما وُضعت",
          "تخزين النتائج على القرص لإعادة استخدامها لاحقًا",
        ],
        en: [
          "A heuristic that steers the search toward the goal, shrinking the explored area",
          "The ability to work without any map at all",
          "A guarantee of optimality no matter how the heuristic is written",
          "Saving results to disk for later reuse",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "دالة التقدير تخمن كلفة ما بقي إلى الهدف فتُستكشف المناطق الواعدة أولًا؛ وبشرط تقديرية «مقبولة» يبقى المسار الناتج أمثليًا كما في دايكسترا.",
        en: "The heuristic guesses the remaining cost to the goal so promising regions are explored first; with an admissible heuristic the result stays optimal, just like Dijkstra.",
      },
    },
    {
      id: "rb-cognition-q2",
      conceptId: "rb-cognition",
      type: "mcq",
      prompt: {
        ar: "روبوت يسير فيده سقط كرسيًا على بعد نصف متر — أي نمط ينبغي أن يتصرف في هذه اللحظة؟",
        en: "A robot is driving when a chair drops half a meter ahead — which style should act in this instant?",
      },
      options: {
        ar: [
          "النمط الانفعالي (Reactive): قاعدة فورية تربط المثير بالاستجابة",
          "التخطيط التأمّلي الكامل: إعادة بناء نموذج العالم وحساب المسار من جديد",
          "تخطيط المهام لتفكيك الهدف إلى أفعال مرتبة",
          "لا شيء؛ ينتظر الروبوت انتهاء المهمة الحالية",
        ],
        en: [
          "The reactive style: an immediate rule binding stimulus to response",
          "Full deliberative planning: rebuild the world model and recompute the path",
          "Task planning to decompose the goal into ordered actions",
          "Nothing; the robot waits for its current task to finish",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التأمل بطيء بطبيعته؛ الطوارئ تحتاج منعكسًا يصدر خلال أجزاء من الثانية — لهذا تُبنى طبقة انفعالية للسلامة تحت المخطط التأمّلي.",
        en: "Deliberation is inherently slow; emergencies need a reflex that fires in milliseconds — which is why a reactive safety layer sits beneath the deliberative planner.",
      },
    },
    {
      id: "rb-cognition-q3",
      conceptId: "rb-cognition",
      type: "mcq",
      prompt: {
        ar: "ما الدور الأساسي لشجرة السلوك (Behavior Tree) في الروبوت؟",
        en: "What is a behavior tree's core role in a robot?",
      },
      options: {
        ar: [
          "ضغط بيانات المستشعرات قبل التخزين",
          "تنظيم القرارات في وحدات معيارية تُقيَّم من الجذر إلى الأوراق مع فروع احتياط عند الفشل",
          "قياس انزلاق العجلات وتراكم الخطأ",
          "توليد الخرائط من صور الليدار",
        ],
        en: [
          "Compressing sensor data before storage",
          "Organizing decisions as modular nodes evaluated root-to-leaf, with fallback branches on failure",
          "Measuring wheel slip and error accumulation",
          "Generating maps from lidar scans",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الشجرة هيكل تحكم: عقد شروط وأفعال وتسلسل واختيار، تُقيَّم كل دورة، وعند فشل عقدة ينتقل التنفيذ إلى الفرع الاحتياطي — لغة موحدة لسلوك الروبوت.",
        en: "The tree is a control structure: condition, action, sequence and selector nodes evaluated every cycle; when a node fails, execution jumps to its fallback — a common language for robot behavior.",
      },
    },
    {
      id: "rb-cognition-q4",
      conceptId: "rb-cognition",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة القرار من الإحساس إلى الحركة:",
        en: "Order the decision journey from sensing to motion:",
      },
      items: {
        ar: [
          "إدراك المحيط وتحديث الخريطة والموضع",
          "تحديد الهدف المراد بلوغه",
          "حساب المسار بخوارزمية مثل (A*)",
          "تنفيذ المسار مع مراقبة انعكاسات السلامة",
          "عند الفشل: انتقال التنفيذ إلى فرع احتياط في شجرة السلوك",
        ],
        en: [
          "Perceive the surroundings and update map and pose",
          "Set the goal to be reached",
          "Compute the path with an algorithm like A*",
          "Execute the path while safety reflexes watch",
          "On failure: execution moves to a fallback branch in the behavior tree",
        ],
      },
      explanation: {
        ar: "الترتيب يتبع حلقة العمل: إدراك ثم هدف ثم مسار ثم تنفيذ، والفشل في أي مرحلة يسلم إلى فرع الاحتياط لا إلى التوقف.",
        en: "The order follows the working loop: perceive, set goal, plan, execute — and a failure at any stage hands over to a fallback branch rather than a halt.",
      },
    },
    {
      id: "rb-cognition-q5",
      conceptId: "rb-cognition",
      type: "matching",
      prompt: {
        ar: "طابقوا المصطلح بتعريفه في الإدراك العالي والتخطيط:",
        en: "Match each term to its definition in cognition and planning:",
      },
      pairs: {
        ar: [
          { term: "A*", def: "بحث إرشادي نحو الهدف يحفظ الأمثلية مع تقديرية مقبولة" },
          { term: "Dijkstra", def: "تمدّد موحّد من البداية في كل الاتجاهات يضمن أقصر مسار" },
          { term: "تخطيط المهام (Task Planning)", def: "تفكيك هدف كبير إلى سلسلة أفعال مرتبة" },
          { term: "شجرة السلوك (Behavior Tree)", def: "هرمية سلوكيات معيارية بفروع احتياط عند الفشل" },
        ],
        en: [
          { term: "A*", def: "A heuristic search toward the goal that keeps optimality with an admissible estimate" },
          { term: "Dijkstra", def: "A uniform expansion from the start in all directions guaranteeing the shortest path" },
          { term: "Task Planning", def: "Decomposing a big goal into an ordered chain of actions" },
          { term: "Behavior Tree", def: "A hierarchy of modular behaviors with fallback branches on failure" },
        ],
      },
      explanation: {
        ar: "دايكسترا يضمن الأقصر بجهد شامل، و(A*) يصل الأمثل بإرشاد، وتخطيط المهام يرتّب الأهداف، والشجرة تنفّذ كل ذلك بفروع احتياط حية.",
        en: "Dijkstra guarantees shortest via exhaustive effort, A* reaches the optimum guided, task planning orders the goals, and the tree executes it all with living fallbacks.",
      },
    },
  ],

  /* ---------------- rb-middleware ---------------- */
  "rb-middleware": [
    {
      id: "rb-middleware-q1",
      conceptId: "rb-middleware",
      type: "mcq",
      prompt: {
        ar: "ما حقيقة نظام (ROS) رغم اسمه «نظام تشغيل الروبوت»؟",
        en: "What is ROS in reality, despite its name?",
      },
      options: {
        ar: [
          "نظام تشغيل كامل يحلّ محل لينكس على الروبوت",
          "وسيط برمجي (Middleware) مفتوح المصدر يصل عقد البرمجيات عبر مواضيع وخدمات",
          "لغة برمجة خاصة بالروبوتات",
          "معالج مدمج يُركَّب على لوحة الروبوت",
        ],
        en: [
          "A full operating system replacing Linux on the robot",
          "An open-source middleware connecting software nodes via topics and services",
          "A programming language for robots",
          "An embedded processor mounted on the robot's board",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الاسم تاريخي أكثر منه دقيقًا: (ROS) طبقة فوق نظام التشغيل الحقيقي توحّد اتصال البرمجيات — غراء يصل العقد ولا يحلّ محل النواة.",
        en: "The name is more historical than precise: ROS is a layer above the real OS unifying how software talks — glue for nodes, not a replacement kernel.",
      },
    },
    {
      id: "rb-middleware-q2",
      conceptId: "rb-middleware",
      type: "mcq",
      prompt: {
        ar: "ما الفرق الجوهري بين الموضوع (Topic) والخدمة (Service) في (ROS)؟",
        en: "What is the essential difference between a ROS topic and a ROS service?",
      },
      options: {
        ar: [
          "الموضوع لنقل الملفات والخدمة لتشغيل المحركات",
          "لا فرق؛ اسمان لنفس الآلية",
          "الموضوع تيار نشر واشتراك مستمر، والخدمة طلب وجواب متزامن مرة واحدة",
          "الخدمة أسرع دائمًا لذلك تُستخدم للفيديو",
        ],
        en: [
          "Topics move files while services run motors",
          "No difference; two names for the same mechanism",
          "A topic is a continuous publish–subscribe stream; a service is a synchronous one-shot request and reply",
          "Services are always faster, so they are used for video",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "الموضوع لبيانات الحالة المتدفقة: ليدار ومواضع وأوامر سرعة؛ والخدمة لسؤال يحتاج جوابًا واحدًا فوريًا كأقرب نقطة شحن — نمطان لغرضين مختلفين.",
        en: "Topics suit flowing state: lidar, poses, velocity commands; services suit a question needing one immediate answer like the nearest charging point — two patterns for two purposes.",
      },
    },
    {
      id: "rb-middleware-q3",
      conceptId: "rb-middleware",
      type: "mcq",
      prompt: {
        ar: "لماذا يُعدّ فصل الناشر عن المشترك ميزة هندسية في (ROS)؟",
        en: "Why is decoupling publisher from subscriber an engineering win in ROS?",
      },
      options: {
        ar: [
          "لأنه يجعل الرسائل أقصر حجمًا على الشبكة",
          "لأنه يسمح باستبدال عقدة — كمحاكٍ بدل مستشعر حقيقي — دون تغيير بقية العقد، مع إمكانية التسجيل والإعادة",
          "لأنه يرفع تردد المعالج تلقائيًا",
          "لأنه يلغي الحاجة إلى نظام تشغيل أساسًا",
        ],
        en: [
          "It makes messages shorter on the wire",
          "It lets you swap a node — a simulator for a real sensor — without touching other nodes, plus record and replay everything",
          "It automatically raises the CPU clock",
          "It removes the need for an operating system entirely",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الناشر لا يعرف المشتركين؛ فإضافة مستمع أو استبدال مصدر بيانات على الموضوع نفسه لا يكسر شيئًا — وهذا الفصل هو ما يجعل التجربة والنقل بين المحاكاة والواقع رخيصين.",
        en: "The publisher never knows its subscribers; adding a listener or swapping the data source on the same topic breaks nothing — this decoupling is what makes experimenting and sim-to-real migration cheap.",
      },
    },
    {
      id: "rb-middleware-q4",
      conceptId: "rb-middleware",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة رسالة من الناشر إلى المشترك:",
        en: "Order a message's journey from publisher to subscriber:",
      },
      items: {
        ar: [
          "العقدة الناشرة تُعدّ رسالة من نوع الموضوع",
          "النشر على الموضوع المسمى",
          "الوسيط يسلّم الرسالة إلى كل المشتركين المسجّلين",
          "العقدة المشتركة تستقبل الرسالة وتعالجها",
          "يمكن تسجيل كل ما جرى في المواضيع وإعادة تشغيله للتجربة",
        ],
        en: [
          "The publisher node composes a message of the topic's type",
          "It publishes onto the named topic",
          "The middleware delivers the message to all registered subscribers",
          "The subscriber node receives and processes it",
          "Everything on the topics can be recorded and replayed for experiments",
        ],
      },
      explanation: {
        ar: "الرسالة تُبنى ثم تُنشر على القناة المسماة فيتسلمها كل مشترك مهما كان جهازه، وكل التيار قابل للتسجيل والإعادة — ثمرة الفصل بين الأطراف.",
        en: "A message is composed, published on the named channel, and delivered to every subscriber on any machine; the whole stream is recordable and replayable — the fruit of decoupling.",
      },
    },
    {
      id: "rb-middleware-q5",
      conceptId: "rb-middleware",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح من منظومة (ROS) بتعريفه:",
        en: "Match each ROS term to its definition:",
      },
      pairs: {
        ar: [
          { term: "العقدة (Node)", def: "عملية مستقلة صغيرة تتولى مهمة واحدة" },
          { term: "الموضوع (Topic)", def: "قناة مسماة بصيغة رسالة محددة النوع" },
          { term: "الرسالة (Message)", def: "بنية بيانات مطبوعة تسافر عبر القناة" },
          { term: "الخدمة (Service)", def: "نداء طلب وجواب متزامن بين عقدتين" },
        ],
        en: [
          { term: "Node", def: "A small independent process handling one job" },
          { term: "Topic", def: "A named channel with a typed message format" },
          { term: "Message", def: "A typed data structure traveling over the channel" },
          { term: "Service", def: "A synchronous request-and-reply call between two nodes" },
        ],
      },
      explanation: {
        ar: "العقدة الفاعل، والموضوع القناة، والرسالة البضاعة، والخدمة النداء الفوري — أركان (ROS) الأربعة التي يقوم عليها كل شيء آخر.",
        en: "The node is the actor, the topic the channel, the message the cargo, and the service the instant call — the four pillars of ROS everything else stands on.",
      },
    },
  ],

  /* ---------------- rb-distributed ---------------- */
  "rb-distributed": [
    {
      id: "rb-distributed-q1",
      conceptId: "rb-distributed",
      type: "mcq",
      prompt: {
        ar: "ما الخطر الأكبر في اعتماد السرب كله على خادم مركزي واحد؟",
        en: "What is the biggest risk of a swarm depending on one central server?",
      },
      options: {
        ar: [
          "ارتفاع فاتورة الكهرباء للخادم",
          "أن يصبح نقطة فشل وحيدة: سقوطه يُسقط التنسيق كله",
          "أن تبطؤ حركة الروبوتات الفردية فيزيائيًا",
          "أن ترفض الروبوتات العمل ليلًا",
        ],
        en: [
          "A higher electricity bill for the server",
          "It becomes a single point of failure: its fall drops all coordination",
          "The robots' physical motion slows down",
          "The robots refuse to work at night",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "المركزية تسهّل القرار لكنها تجمع الخطر كله في مكان واحد؛ لذا يوزّع المصممون القيادة على الأفراد أو يهرمونها حتى لا يسقط السرب بسقوط نقطة.",
        en: "Centralization eases decisions but piles all risk in one place; designers therefore distribute or hierarchize leadership so no single fall takes the swarm down.",
      },
    },
    {
      id: "rb-distributed-q2",
      conceptId: "rb-distributed",
      type: "mcq",
      prompt: {
        ar: "من أين يأتي الانتظام في السرب (Swarm) بلا قائد مركزي؟",
        en: "Where does a leaderless swarm's order come from?",
      },
      options: {
        ar: [
          "من قواعد محلية بسيطة يتّبعها كل فرد مع جيرانه",
          "من تعليمات مبرمجة مسبقًا لكل حركة على حدة",
          "من انتخاب قائد دائم يوزّع الأوامر",
          "من محاذاة الأفراد مع المجال المغناطيسي للأرض",
        ],
        en: [
          "From simple local rules each member follows with its neighbors",
          "From pre-programmed instructions for every single movement",
          "From electing a permanent leader who distributes orders",
          "From members aligning with the Earth's magnetic field",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "كطيور السرب: كل فرد يقترب من جيرانه ويجتنب الاصطدام ويميل مع المجموعة، فيظهر شكل جماعي منتظم لم يبرمجه أحد صراحة.",
        en: "Like flocking birds: each member draws near its neighbors, avoids collisions and banks with the group — a collective order emerges that nobody explicitly programmed.",
      },
    },
    {
      id: "rb-distributed-q3",
      conceptId: "rb-distributed",
      type: "mcq",
      prompt: {
        ar: "ماذا يعني بلوغ الإجماع (Consensus) في النظام الموزع؟",
        en: "What does reaching consensus mean in a distributed system?",
      },
      options: {
        ar: [
          "أن يتوقف الأفراد عن إرسال الرسائل توفيرًا للطاقة",
          "أن يتفق جميع الأفراد على قيمة واحدة رغم ضياع الرسائل وتأخيرها",
          "أن يزيد الجميع سرعته إلى الحد الأقصى",
          "أن يحتفظ كل فرد بقيمته الخاصة لضمان التنوع",
        ],
        en: [
          "Members stop messaging to save energy",
          "All members agree on one value despite lost and delayed messages",
          "Everyone accelerates to maximum speed",
          "Each member keeps its own value to preserve diversity",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "الإجماع اتفاق جماعي على قيمة واحدة — زعيمًا أو هدفًا أو مهمة — عبر خوارزميات تصمد أمام ضياع الحزم وتأخيرها وتعطل بعض الأفراد.",
        en: "Consensus is the group agreeing on one value — a leader, goal or task — via algorithms that withstand lost packets, delays and member failures.",
      },
    },
    {
      id: "rb-distributed-q4",
      conceptId: "rb-distributed",
      type: "ordering",
      prompt: {
        ar: "رتّبوا بناء مهمة جماعية لأسطيل روبوتات:",
        en: "Order the building of a cooperative fleet mission:",
      },
      items: {
        ar: [
          "تحديد المهمة الجماعية وتقسيمها إلى مهام فرعية",
          "إسناد المهام إلى الأفراد دون تزاحم",
          "تبادل الحالة والمواضع عبر الشبكة اللاسلكية",
          "معالجة فقد الرسائل وتأخيرها أثناء التنفيذ",
          "استقرار الإجماع والتنفيذ المتوازي حتى إتمام المهمة",
        ],
        en: [
          "Define the collective mission and split it into subtasks",
          "Allocate the subtasks to members without contention",
          "Exchange state and poses over the wireless network",
          "Handle lost and delayed messages during execution",
          "Consensus settles and parallel execution completes the mission",
        ],
      },
      explanation: {
        ar: "المنطق من الأعلى إلى الأسفل: مهمة فتقسيم فإسناد، ثم الحياة الواقعية للشبكة: تبادل وصمود، حتى يستقر الإجماع ويكتمل العمل المتوازي.",
        en: "The logic flows top-down: mission, split, allocation — then the network's real life: exchange and resilience, until consensus settles and the parallel work completes.",
      },
    },
    {
      id: "rb-distributed-q5",
      conceptId: "rb-distributed",
      type: "matching",
      prompt: {
        ar: "طابقوا مصطلح الأنظمة الموزعة بتعريفه:",
        en: "Match each distributed-systems term to its definition:",
      },
      pairs: {
        ar: [
          { term: "السرب (Swarm)", def: "أفراد متشابهون بقواعد محلية ينتظم سلوكهم بلا قائد" },
          { term: "الإجماع (Consensus)", def: "اتفاق الجميع على قيمة واحدة عبر رسائل معرّضة للضياع" },
          { term: "اللامركزية (Decentralization)", def: "توزيع القرار بدل تركيزه في نقطة فشل واحدة" },
          { term: "زمن التأخير (Latency)", def: "زمن سفر الرسالة بين روبوتين وخطر العمل بمعلومات قديمة" },
        ],
        en: [
          { term: "Swarm", def: "Similar members with local rules whose behavior orders itself with no leader" },
          { term: "Consensus", def: "Everyone agreeing on one value over loss-prone messages" },
          { term: "Decentralization", def: "Distributing decisions instead of concentrating them in one failure point" },
          { term: "Latency", def: "A message's travel time between two robots and the risk of acting on stale data" },
        ],
      },
      explanation: {
        ar: "السرب تنظيم بلا قائد، والإجماع اتفاق يقاوم الضياع، واللامركزية تأمين ضد السقوط الواحد، وزمن التأخير عدو المعلومة الطازجة.",
        en: "Swarm is order without a leader; consensus is agreement that resists loss; decentralization is insurance against a single fall; latency is the fresh data's enemy.",
      },
    },
  ],

  /* ---------------- rb-transparency ---------------- */
  "rb-transparency": [
    {
      id: "rb-transparency-q1",
      conceptId: "rb-transparency",
      type: "mcq",
      prompt: {
        ar: "ماذا تعني شفافية الموقع (Location Transparency)؟",
        en: "What does location transparency mean?",
      },
      options: {
        ar: [
          "إخفاء عنوان الجهاز: تستدعي المورد باسمه المنطقي دون معرفة مكانه",
          "تشفير الرسائل أثناء سفرها عبر الشبكة",
          "طباعة مواضع الروبوتات على شاشة المشرف",
          "منع الموارد من التنقل بين الأجهزة إطلاقًا",
        ],
        en: [
          "Hiding the machine's address: you invoke the resource by its logical name without knowing where it lives",
          "Encrypting messages as they cross the network",
          "Printing robot positions on the supervisor's screen",
          "Forbidding resources from ever moving between machines",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الاسم المنطقي ثابت والعنوان الحقيقي خلف الكواليس: ينقل الروبوت من حاسوب إلى آخر ولا يتغير سطر من كود المستهلك — هذا معنى إخفاء الموقع.",
        en: "The logical name stays fixed while the real address lives backstage: the robot can move between computers without one consumer line changing — that is hiding the location.",
      },
    },
    {
      id: "rb-transparency-q2",
      conceptId: "rb-transparency",
      type: "mcq",
      prompt: {
        ar: "شيفرة واحدة تفتح ملفًا محليًا وملفًا على خادم بعيد بالعملية نفسها — أي نوع من الشفافية هذا؟",
        en: "One piece of code opens a local file and a remote-server file with the same call — which transparency is this?",
      },
      options: {
        ar: [
          "شفافية الوصول (Access Transparency)",
          "شفافية التكرار (Replication Transparency)",
          "شفافية الهجرة (Migration Transparency)",
          "شفافية الفشل (Failure Transparency)",
        ],
        en: [
          "Access transparency",
          "Replication transparency",
          "Migration transparency",
          "Failure transparency",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "شفافية الوصول توحّد شكل الاستدعاء بين المحلي والبعيد؛ الأنواع الأخرى تخفي النسخ أو انتقال المورد أو الأعطال — كل نوع يخفي شيئًا مختلفًا.",
        en: "Access transparency unifies the call's shape between local and remote; the other kinds hide replicas, migration or failures — each hides something different.",
      },
    },
    {
      id: "rb-transparency-q3",
      conceptId: "rb-transparency",
      type: "mcq",
      prompt: {
        ar: "ماذا يفعل الوسيط خلف الكواليس عند استدعاء بعيد؟",
        en: "What does the middleware do behind the scenes on a remote call?",
      },
      options: {
        ar: [
          "يرسل كود البرنامج كله ليُنفَّذ هناك",
          "يحزم المعطيات بايتات، يمرّرها عبر الشبكة، يفكّها لدى الطرف الآخر ويعيد النتيجة",
          "يفتح نافذة رسومية لدى المستخدم البعيد",
          "يحوّل الاستدعاء إلى رسالة بريد إلكتروني",
        ],
        en: [
          "Sends the whole program's code over to execute there",
          "Packs the data into bytes, ships it across the network, unpacks it on the far side and returns the result",
          "Opens a graphical window for the remote user",
          "Converts the call into an email message",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "هذه آلة الاستدعاء البعيد (RPC): حزم المعطيات (Serialization)، سفر عبر الشبكة، فكّ وتنفيذ، ثم عودة النتيجة — والمطور يرى استدعاءً محليًا هادئًا.",
        en: "This is the RPC machine: serialize the data, travel the network, unpack and execute, then return the result — while the developer sees a calm local call.",
      },
    },
    {
      id: "rb-transparency-q4",
      conceptId: "rb-transparency",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة الاستدعاء البعيد (RPC):",
        en: "Order the RPC journey:",
      },
      items: {
        ar: [
          "العميل يستدعي الإجراء كما لو كان محليًا",
          "الوسيط يحزم المعطيات في سلسلة بايتات",
          "الحزمة تعبر الشبكة إلى الجهاز الذي يقيم فيه المورد",
          "الوسيط المقابل يفكّ الحزمة وينفّذ الإجراء",
          "النتيجة تعود بالرحلة المعاكسة وتُسلَّم للعميل كأن شيئًا لم يكن",
        ],
        en: [
          "The client invokes the procedure as if it were local",
          "The middleware packs the arguments into a byte stream",
          "The packet crosses the network to the machine hosting the resource",
          "The far-side middleware unpacks and executes the procedure",
          "The result travels back and is handed to the client as if nothing happened",
        ],
      },
      explanation: {
        ar: "الرحلة خمس محطات: استدعاء يبدو محليًا، فحزم، فسفر، ففكّ وتنفيذ، فعودة نتيجة — وكل محطة يديرها الوسيط وحده.",
        en: "The journey has five stations: a seemingly local call, packing, travel, unpacking and execution, and the result's return — every station managed by the middleware alone.",
      },
    },
    {
      id: "rb-transparency-q5",
      conceptId: "rb-transparency",
      type: "matching",
      prompt: {
        ar: "طابقوا المصطلح بتعريفه في شفافية الأنظمة الموزعة:",
        en: "Match each term to its definition in distributed-systems transparency:",
      },
      pairs: {
        ar: [
          { term: "شفافية الوصول (Access)", def: "الشكل نفسه للعملية على المورد المحلي والبعيد" },
          { term: "شفافية الموقع (Location)", def: "استدعاء المورد باسمه المنطقي دون معرفة جهازه" },
          { term: "RPC", def: "تنفيذ إجراء في معالج آخر عبر الشبكة كأنه محلي" },
          { term: "حزم البيانات (Serialization)", def: "تحويل بنية البيانات إلى بايتات قابلة للسفر ثم فكّها" },
        ],
        en: [
          { term: "Access Transparency", def: "The same operation shape for local and remote resources" },
          { term: "Location Transparency", def: "Invoking a resource by its logical name without knowing its machine" },
          { term: "RPC", def: "Executing a procedure on another processor across the network as if local" },
          { term: "Serialization", def: "Turning a data structure into travel-ready bytes and unpacking them" },
        ],
      },
      explanation: {
        ar: "شفافية الوصول توحّد «كيف تستدعي»، وشفافية الموقع تخفي «أين يقيم»، و(RPC) آلية التنفيذ، والحزم لغة السفر — معًا يصبح البعيد محليًا.",
        en: "Access transparency unifies \"how you call\", location transparency hides \"where it lives\", RPC is the machinery, serialization the travel language — together the remote becomes local.",
      },
    },
  ],

  /* ---------------- rb-scaling ---------------- */
  "rb-scaling": [
    {
      id: "rb-scaling-q1",
      conceptId: "rb-scaling",
      type: "mcq",
      prompt: {
        ar: "كيف ينمو حجم رسائل الاكتشاف الفطرية (كل عقدة تنادي كل عقدة) مع زيادة عدد العقد؟",
        en: "How does naive discovery traffic (every node calling every node) grow as node count rises?",
      },
      options: {
        ar: [
          "يثبت عند مستوى واحد مهما زاد العدد",
          "ينمو خطيًا مع العدد",
          "ينمو تربيعيًا فيبتلع الشبكة عند الأعداد الكبيرة",
          "يتناقص لأن العقد تتشارك الأحمال",
        ],
        en: [
          "It stays constant regardless of count",
          "It grows linearly with count",
          "It grows quadratically, drowning the network at large counts",
          "It shrinks because nodes share the load",
        ],
      },
      correctIndex: 2,
      explanation: {
        ar: "كل عقدة تخاطب كل العقد، فعدد النداءات يتناسب مع مربع العدد — لهذا يُستبدل بالمناداة الجماعية خادم اكتشاف مركزي يجعل النمو خطيًا.",
        en: "Every node calls every node, so call count scales with the square of membership — hence a central discovery server replaces the collective shouting and makes growth linear.",
      },
    },
    {
      id: "rb-scaling-q2",
      conceptId: "rb-scaling",
      type: "mcq",
      prompt: {
        ar: "ما المقصود بالتنسيق (Orchestration) في أسطيل روبوتات؟",
        en: "What is orchestration in a robot fleet?",
      },
      options: {
        ar: [
          "ترتيب صفوف الروبوتات في المستودع لالتقاط الصور",
          "إدارة الأفراد: إسناد المهام وحجز الموارد المشتركة وفضّ التزاحم",
          "شحن بطاريات الروبوتات ليلًا تلقائيًا",
          "طباعة تقارير شهرية عن أعطال المحركات",
        ],
        en: [
          "Lining robots up in the warehouse for photos",
          "Managing members: assigning tasks, reserving shared resources, resolving contention",
          "Auto-charging robot batteries overnight",
          "Printing monthly motor-fault reports",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "التنسيق قلب إدارة الأسطيل: من يمر في أي ممر، ومن يأخذ أي مهمة، وكيف يُحسم التزاحم — وهرميته تحفظ قدرة النمو دون اختناق.",
        en: "Orchestration is the heart of fleet management: who passes through which aisle, who takes which task, how contention resolves — and its hierarchy keeps growth from choking.",
      },
    },
    {
      id: "rb-scaling-q3",
      conceptId: "rb-scaling",
      type: "mcq",
      prompt: {
        ar: "أسطيل من 100 روبوت يُشبع عرض النطاق ببث الليدار الخام — ما الحل الأنسب؟",
        en: "A 100-robot fleet saturates bandwidth with raw lidar streams — what is the fitting fix?",
      },
      options: {
        ar: [
          "شراء روبوتات أقوى بمعالجات أسرع",
          "التقنين: بث ملخصات مخفّضة ورفع الخام عند الطلب فقط",
          "إيقاف نصف الأسطيل نهائيًا",
          "زيادة عدد الرسائل ليوزَّع الحمل على حزم أكثر",
        ],
        en: [
          "Buying stronger robots with faster processors",
          "Throttling: publish reduced summaries and fetch raw data only on demand",
          "Permanently parking half the fleet",
          "Sending more messages to spread load across packets",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "المشكلة في حجم التيار لا في قوة الأجهزة: الملخص المخفّض يخدم معظم المستهلكين، والخام يُرفع عند الطلب فقط فينخفض حمل الشبكة دون خسارة قدرة.",
        en: "The problem is stream size, not hardware strength: reduced summaries serve most consumers, raw rises only on demand — bandwidth drops without losing capability.",
      },
    },
    {
      id: "rb-scaling-q4",
      conceptId: "rb-scaling",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات هندسة قابلية التوسع لأسطيل:",
        en: "Order the steps of engineering fleet scalability:",
      },
      items: {
        ar: [
          "قياس حمل الرسائل عند روبوت واحد",
          "التنبؤ بالنمو التربيعي للاكتشاف مع الأعداد",
          "تركيب خادم اكتشاف مركزي بدل المناداة الجماعية",
          "تقنين البث: ملخصات بدل البيانات الخام",
          "تفويض التنسيق إلى وسطاء محليين في تسلسل هرمي",
        ],
        en: [
          "Measure message load at one robot",
          "Predict the quadratic growth of discovery with numbers",
          "Install a central discovery server instead of collective shouting",
          "Throttle broadcasts: summaries instead of raw data",
          "Delegate coordination to local brokers in a hierarchy",
        ],
      },
      explanation: {
        ar: "الهندسة تبدأ بالقياس، ثم رؤية الانفجار القادم، ثم العلاجات الثلاثة بالترتيب: اكتشاف مركزي، فتقنين نطاق، فهرمية قيادة — هكذا يتسع الأسطيل بلا انهيار.",
        en: "Engineering starts with measurement, then foreseeing the explosion, then the three cures in order: central discovery, bandwidth discipline, leadership hierarchy — so the fleet grows without collapse.",
      },
    },
    {
      id: "rb-scaling-q5",
      conceptId: "rb-scaling",
      type: "matching",
      prompt: {
        ar: "طابقوا مصطلح قابلية التوسع بتعريفه:",
        en: "Match each scaling term to its definition:",
      },
      pairs: {
        ar: [
          { term: "اكتشاف الموارد (Resource Discovery)", def: "أن تعرف المنظومة ما يوجد فيها من عقد وقدرات وأين" },
          { term: "حمل الشبكة (Network Load)", def: "مجموع ما تقطعه البيانات من عرض النطاق" },
          { term: "إدارة الأسطيل (Fleet Management)", def: "مراقبة صحة الأسطول وتحديثه وجدولة مهامه من مكان واحد" },
          { term: "خادم الاكتشاف (Discovery Server)", def: "عقدة مركزية تختصر نداءات التعارف فينمو النظام خطيًا" },
        ],
        en: [
          { term: "Resource Discovery", def: "The system knowing what nodes and capabilities exist, and where" },
          { term: "Network Load", def: "The total data drawn from the bandwidth" },
          { term: "Fleet Management", def: "Monitoring, updating and scheduling the fleet from one place" },
          { term: "Discovery Server", def: "A central node that trims greeting chatter so growth runs linearly" },
        ],
      },
      explanation: {
        ar: "الاكتشاف يعرف من الموجود، والحمل يقيس ثمن الكلام، وإدارة الأسطيل تدير الجميع، وخادم الاكتشاف يضبط الفوضى — أربعة أعمدة للتوسع.",
        en: "Discovery knows who exists, load measures the cost of talk, fleet management runs everyone, and the discovery server tames the chaos — four pillars of scaling.",
      },
    },
  ],

  /* ---------------- rb-architectures ---------------- */
  "rb-architectures": [
    {
      id: "rb-architectures-q1",
      conceptId: "rb-architectures",
      type: "mcq",
      prompt: {
        ar: "ما السمة المميزة لنمط نظام التشغيل الشبكي (NOS)؟",
        en: "What distinguishes the Network Operating System (NOS) style?",
      },
      options: {
        ar: [
          "نظام تشغيل واحد منطقي يغطي كل الأجهزة",
          "كل جهاز يحتفظ بنظامه المستقل وتُطلب الموارد البعيدة صراحة عبر الشبكة",
          "غياب أي اتصال بين الأجهزة نهائيًا",
          "أن الروبوت لا يحتاج نظام تشغيل أصلًا",
        ],
        en: [
          "One logical OS covering all machines",
          "Every machine keeps its own OS and remote resources are requested explicitly over the network",
          "No communication between machines at all",
          "The robot needs no operating system in the first place",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "في (NOS) تبقى الأجهزة أصحاب أنظمة مستقلة والشبكة مجرد جسر بطلبات واعية بالمكان — استقلالية عالية وشفافية قليلة، وهو ما تعمله الوسائط مثل (ROS) عمليًا.",
        en: "In NOS the machines keep independent OSes and the network is just a bridge of location-aware requests — high independence, low transparency — which middlewares like ROS realize in practice.",
      },
    },
    {
      id: "rb-architectures-q2",
      conceptId: "rb-architectures",
      type: "mcq",
      prompt: {
        ar: "ما الذي يجعل نظام التشغيل اللامركزي (DOS) أعمق شفافية من (NOS)؟",
        en: "What gives the Decentralized OS (DOS) deeper transparency than NOS?",
      },
      options: {
        ar: [
          "استخدامه لغة برمجة أسرع",
          "أن خدمات نظام التشغيل نفسها موزّعة على العقد فيبدو الحشد جهازًا واحدًا",
          "أنه يعمل بلا شبكة إطلاقًا",
          "أنه يمنع المستخدم من رؤية الشاشة",
        ],
        en: [
          "It uses a faster programming language",
          "The OS services themselves are spread across the nodes, so the crowd appears as one machine",
          "It runs entirely without a network",
          "It hides the screen from the user",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "في (DOS) تتوزع الجدولة والذاكرة والاتصال على العقد كلها، فتعمل العملية أينما وجد المورد والمستخدم لا يرى حدودًا — شفافية كاملة بثمن بناء باهظ.",
        en: "In DOS scheduling, memory and communication spread across all nodes: a process runs wherever the resource lives and the user sees no borders — full transparency at a steep build cost.",
      },
    },
    {
      id: "rb-architectures-q3",
      conceptId: "rb-architectures",
      type: "mcq",
      prompt: {
        ar: "كيف تتصرف معمارية الإخضاع (Subsumption) عندما تنشط طبقة سلوكية عليا؟",
        en: "What does the Subsumption architecture do when an upper behavior layer activates?",
      },
      options: {
        ar: [
          "توقف الروبوت كليًا حتى تبرد المحركات",
          "تُخضِع الطبقات السفلى فتكتمها وتستولي على التحكم بالجسد",
          "ترسل تقريرًا إلى خادم مركزي وتنتظر الموافقة",
          "تعيد تهيئة الخريطة من الصفر",
        ],
        en: [
          "It halts the robot entirely until the motors cool",
          "It subsumes the lower layers, silencing them and seizing control of the body",
          "It files a report to a central server and awaits approval",
          "It rebuilds the map from scratch",
        ],
      },
      correctIndex: 1,
      explanation: {
        ar: "جوهر الإخضاع في اسمه: العليا تكتم السفلى وتحل محلها مؤقتًا، وإذا خلت السبيل عادت القاعية إلى العمل فورًا — تراكب حيّ لا توقف تام.",
        en: "Subsumption is true to its name: the upper layer silences and temporarily replaces the lower; release the reins and the base layer resumes instantly — a living overlay, never a full stop.",
      },
    },
    {
      id: "rb-architectures-q4",
      conceptId: "rb-architectures",
      type: "ordering",
      prompt: {
        ar: "رتّبوا تبادل العميل–الخادم بين غرفة التحكم والروبوت:",
        en: "Order the client–server exchange between the control room and the robot:",
      },
      items: {
        ar: [
          "العميل (غرفة التحكم) يرسل طلب خدمة إلى الروبوت الخادم",
          "الخادم يفكّ الطلب ويتحقق من صلاحيته",
          "الخادم ينفّذ العملية على المعدات — قراءة حسّاس أو تحريك مفصل",
          "الجواب يعود إلى العميل خلال مهلة محددة",
          "تحديث الحالة يُعرض على لوحة العميل وتبدأ دورة جديدة",
        ],
        en: [
          "The client (control room) sends a service request to the robot server",
          "The server unpacks the request and validates it",
          "The server executes the operation — reading a sensor or moving a joint",
          "The answer returns to the client within a bounded time",
          "The state update appears on the client's panel and a new cycle begins",
        ],
      },
      explanation: {
        ar: "الدورة: طلب فتحقق فتنفيذ فجواب ضمن مهلة؛ الروبوت خادم يعرض خدماته، والمشغّل عميل يستهلكها — النمط الذي تدير به الأرض مسابر المريخ يوميًا.",
        en: "The cycle: request, validate, execute, bounded-time reply; the robot is a server offering services and the operator a client consuming them — the pattern Earth uses to run Mars rovers daily.",
      },
    },
    {
      id: "rb-architectures-q5",
      conceptId: "rb-architectures",
      type: "matching",
      prompt: {
        ar: "طابقوا المعمارية بتعريفها:",
        en: "Match each architecture to its definition:",
      },
      pairs: {
        ar: [
          { term: "NOS", def: "أجهزة مستقلة الأنظمة تتفاهم بطلبات شبكية صريحة" },
          { term: "DOS", def: "نظام تشغيل واحد منطقيًا موزّع على العقد كلها" },
          { term: "العميل–الخادم (Client–Server)", def: "خادم يعرض خدمات والعملاء يطلبونها طلبًا وجوابًا" },
          { term: "الإخضاع (Subsumption)", def: "طبقات سلوك تكتم الطبقةُ العليا فيها السفلى عند التنشيط" },
        ],
        en: [
          { term: "NOS", def: "Independent machines with their own OSes agreeing through explicit network requests" },
          { term: "DOS", def: "One logical operating system spread across all the nodes" },
          { term: "Client–Server", def: "A server offers services and clients request them in request–reply fashion" },
          { term: "Subsumption", def: "Behavior layers where the upper silences the lower when activated" },
        ],
      },
      explanation: {
        ar: "أربعة قوالب كبرى: استقلال (NOS)، ووحدة موزّعة (DOS)، وتبادل طلب وجواب (العميل–الخادم)، وتراكب طبقي حيّ (الإخضاع) — وكل منظومة حديثة توليف منها.",
        en: "Four grand molds: NOS independence, DOS's distributed unity, client–server request–reply, and subsumption's living layering — every modern system blends them.",
      },
    },
  ],
};
