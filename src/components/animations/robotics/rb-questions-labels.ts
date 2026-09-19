/* ============================================================
   M51 — rb-questions scene labels (bilingual contract)
   ============================================================ */

export interface RbQuestionsLabels {
  title: string;
  s1Hint: string;
  q1: string;
  corridorMap: string;
  junction: string;
  estimate: string;
  s2Hint: string;
  q2: string;
  lidarScan: string;
  wallsForming: string;
  boxDetected: string;
  s3Hint: string;
  q3: string;
  goal: string;
  candidatePath: string;
  avoidBox: string;
  s4Hint: string;
  strandLocation: string;
  strandMap: string;
  strandPlan: string;
  interlocked: string;
  s5Hint: string;
  waymo: string;
  perseverance: string;
  sameQuestions: string;
  latency: string;
}

export const RB_QUESTIONS_SCENE_LABELS: Record<"ar" | "en", RbQuestionsLabels> = {
  ar: {
    title: "الأسئلة الثلاثة للروبوت",
    s1Hint: "السؤال الأول يضيء: أين أنا على هذه الخريطة؟",
    q1: "أين أنا؟",
    corridorMap: "خريطة المبنى",
    junction: "مفترق الممرات",
    estimate: "تقدير الموضع يتأرجح",
    s2Hint: "السؤال الثاني: نبضات الليدار ترسم ما حول الروبوت",
    q2: "ماذا حولي؟",
    lidarScan: "نبضة ليدار",
    wallsForming: "الجدران تتجمع نبضة بعد نبضة",
    boxDetected: "صندوق في المنتصف",
    s3Hint: "السؤال الثالث: المسار المرشَّح يتوهج نحو الهدف",
    q3: "ماذا أفعل؟",
    goal: "الهدف",
    candidatePath: "المسار المرشَّح",
    avoidBox: "تفادٍ",
    s4Hint: "الأسئلة الثلاثة دورة واحدة متشابكة — لا محطات تمرّ مرة واحدة",
    strandLocation: "الموقع",
    strandMap: "الخريطة",
    strandPlan: "الخطة",
    interlocked: "حبل من ثلاث ضفائر",
    s5Hint: "من شوارع فينيكس إلى سهول المريخ — الأسئلة ذاتها تدور",
    waymo: "Waymo في فينيكس",
    perseverance: "Perseverance على المريخ",
    sameQuestions: "الأسئلة ذاتها تدور عشرات المرات كل ثانية",
    latency: "إشارة ذهاب وعودة ~20 دقيقة",
  },
  en: {
    title: "The Robot's Three Questions",
    s1Hint: "the first question lights up: where am I on this map?",
    q1: "Where am I?",
    corridorMap: "the building map",
    junction: "the corridor junction",
    estimate: "the pose estimate swings",
    s2Hint: "the second question: lidar pulses draw the robot's surroundings",
    q2: "What is around me?",
    lidarScan: "a lidar pulse",
    wallsForming: "walls assembling pulse after pulse",
    boxDetected: "a box in the middle",
    s3Hint: "the third question: the candidate path glows toward the goal",
    q3: "What should I do?",
    goal: "the goal",
    candidatePath: "the candidate path",
    avoidBox: "avoid",
    s4Hint: "three questions, one interlocked cycle — not stations passed once",
    strandLocation: "position",
    strandMap: "map",
    strandPlan: "plan",
    interlocked: "one rope, three strands",
    s5Hint: "from Phoenix streets to Martian plains — the same questions spin",
    waymo: "Waymo in Phoenix",
    perseverance: "Perseverance on Mars",
    sameQuestions: "the same questions spin tens of times every second",
    latency: "a ~20-minute round-trip signal",
  },
};
