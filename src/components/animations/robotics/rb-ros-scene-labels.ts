/* ============================================================
   Rb-ros scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-ros/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only (Latin identifiers /camera, /image,
   tf2 … stay in the scene as terminology).
   D13 (rb-ros §5 note): the pipes' rates are pinned REAL ROS 2
   numbers — /image 30 Hz, /cmd_vel 20 Hz, /tf 50 Hz — as the
   hzImage / hzCmd / hzTf keys; rateNote carries the same truth
   plus the honest "stage runs slower" clause (the drawn packet
   streams are a 15× slowdown; the ratio and the printed Hz are
   the real ones).
   ============================================================ */

export interface RbRosLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — the monolith splits into three nodes */
  monolith: string;
  roleCamera: string;
  rolePlanner: string;
  roleDriver: string;
  splitNote: string;
  /* step 2 — the named pipes */
  capImage: string;
  capCmd: string;
  hzImage: string;
  hzCmd: string;
  wireNote: string;
  /* step 3 — the message runs */
  rateNote: string;
  talkChip: string;
  /* step 4 — same code on sim and metal */
  colSim: string;
  simNames: string;
  simSub: string;
  colMetal: string;
  metalSub: string;
  sameCode: string;
  simNote: string;
  /* step 5 — the TF tree */
  tfT1: string;
  tfT2: string;
  tfT3: string;
  hzTf: string;
  tfSummary: string;
}

export const RB_ROS_SCENE_LABELS: Record<"ar" | "en", RbRosLabels> = {
  ar: {
    title: "نظام ROS 2 والمحاكاة",
    s1Hint: "برنامج عملاق واحد ينشطر إلى ثلاث عقد، كل عقدة تبيع خدمة واحدة",
    s2Hint: "المواضيع أسلاك مسمّاة: الكاميرا تنشر الصور، والمخطِّط يسمع بصمت",
    s3Hint: "الصورة تجري إلى المخطِّط، فأوامر السرعة إلى المشغّل، فتدور العجلات",
    s4Hint: "نفس العقد على المحاكي ثم على الحديد — العقد لا تشعر بالفرق",
    s5Hint: "شجرة الإحداثيات TF تجيب: أين الكاميرا نسبة إلى القاعدة؟",
    monolith: "برنامج عملاق واحد",
    roleCamera: "يقرأ العالم",
    rolePlanner: "يحسب المسار",
    roleDriver: "يقود العجلات",
    splitNote: "برامج صغيرة مستقلة، كل واحدة تبيع خدمة واحدة",
    capImage: "الكاميرا تنشر",
    capCmd: "المخطِّط يأمر",
    hzImage: "٣٠ هرتز",
    hzCmd: "٢٠ هرتز",
    wireNote: "المخطِّط يسمع من دون أن تعلّم الكاميرا بوجوده",
    rateNote: "على الحديد: ٣٠ صورة و٢٠ أمر سرعة كل ثانية — الرسم أبطأ لتراه عينك",
    talkChip: "العقد تتكلم، ولا أحد يدخل داخل جاره",
    colSim: "المحاكي",
    simNames: "Gazebo · Isaac · Webots",
    simSub: "عالم مزيّف وحساسات مزيّفة",
    colMetal: "الحديد",
    metalSub: "الروبوت الحقيقي",
    sameCode: "نفس الكود",
    simNote: "بادلوا الحديد بمحاكي: العقد لا تشعر بالفرق",
    tfT1: "تحويل world → base",
    tfT2: "تحويل base → camera",
    tfT3: "تحويل camera → ball",
    hzTf: "٥٠ هرتز",
    tfSummary: "سؤال واحد يتكرر في كل عقدة تتحرك",
  },
  en: {
    title: "ROS 2 & Simulation",
    s1Hint: "one giant program splits into three nodes, each selling exactly one service",
    s2Hint: "topics are named wires: the camera publishes images, the planner just listens",
    s3Hint: "an image runs to the planner, speed commands to the driver, the wheels turn",
    s4Hint: "the same nodes on the simulator, then on metal — the nodes never feel it",
    s5Hint: "the TF tree answers: where is the camera relative to the base?",
    monolith: "one giant program",
    roleCamera: "reads the world",
    rolePlanner: "plans the route",
    roleDriver: "drives the wheels",
    splitNote: "small independent programs, each selling exactly one service",
    capImage: "camera publishes",
    capCmd: "planner commands",
    hzImage: "30 Hz",
    hzCmd: "20 Hz",
    wireNote: "the planner listens without the camera ever knowing it exists",
    rateNote: "on metal: 30 images and 20 speed commands every second — the drawing runs slower so your eye can follow",
    talkChip: "nodes talk, nobody reaches inside",
    colSim: "SIM",
    simNames: "Gazebo · Isaac · Webots",
    simSub: "a faked world, faked sensors",
    colMetal: "METAL",
    metalSub: "the real rover",
    sameCode: "same code",
    simNote: "swap metal for a simulator: the nodes never feel the difference",
    tfT1: "transform world → base",
    tfT2: "transform base → camera",
    tfT3: "transform camera → ball",
    hzTf: "50 Hz",
    tfSummary: "one question, repeated in every moving node",
  },
};
