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
};
