/* ============================================================
   Rb-ai scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-ai/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only (Latin identifiers 1961, RL, sim2real,
   VLA stay in the scene as terminology).
   ============================================================ */

export interface RbAiLabels {
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — the fixed script */
  beltLabel: string;
  pickSpot: string;
  binLabel: string;
  brittleness: string;
  scriptNote: string;
  /* step 2 — training by reward */
  simCard: string;
  rewardLabel: string;
  targetLabel: string;
  attemptsLabel: string;
  rlNote: string;
  /* step 3 — from fake to real */
  colSim: string;
  colReal: string;
  texLight: string;
  texShadow: string;
  texFriction: string;
  skillChip: string;
  drNote: string;
  /* step 4 — eye, tongue, hand */
  imageCap: string;
  langCap: string;
  motionCap: string;
  command: string;
  vlaModel: string;
  vlaNote: string;
  /* step 5 — where we are now */
  todayLabel: string;
  nodeScripted: string;
  nodeRL: string;
  nodeSim: string;
  nodeVLA: string;
  summaryChip: string;
}

export const RB_AI_SCENE_LABELS: Record<"ar" | "en", RbAiLabels> = {
  ar: {
    lang: "ar",
    title: "الذكاء الاصطناعي في الروبوتات",
    s1Hint: "1961: كل حركة مكتوبة سلفًا — أي تغيّر في العالم يوقف الذراع تمامًا",
    s2Hint: "آلاف المحاولات داخل المحاكاة: مكافأة عند التقرب، عقاب عند الفشل",
    s3Hint: "المهارة تُبنى في محاكاة آمنة وسريعة ثم تُنقل إلى الحديد",
    s4Hint: "نموذج واحد يأخذ الصورة والأمر اللغوي فيتحرك — بلا برنامج لكل مهمة",
    s5Hint: "النماذج الأساسية تتصدّر التحديات، والروبوت الذي يفعل كل شيء قادم",
    beltLabel: "خط الإنتاج",
    pickSpot: "نقطة الالتقاط المكتوبة",
    binLabel: "الصندوق",
    brittleness: "هشّة: أي تغيّر يوقفها",
    scriptNote: "الصندوق الرابع جاء في غير مكانه، فأمسكت الذراع الهواء",
    simCard: "داخل المحاكاة",
    rewardLabel: "مكافآت",
    targetLabel: "الهدف",
    attemptsLabel: "محاولات",
    rlNote: "سياسة حركة تشكّلها المكافأة، لا يد مبرمج",
    colSim: "المحاكاة",
    colReal: "الحديد",
    texLight: "إضاءة",
    texShadow: "ظلال",
    texFriction: "احتكاك",
    skillChip: "المهارة",
    drNote: "تشويش الإضاءة والظلال والاحتكاك في المحاكاة يجعل المهارة تصمد على الحديد",
    imageCap: "صورة",
    langCap: "أمر بلغة بشرية",
    motionCap: "حركة",
    command: "أحضر الكوب الأزرق",
    vlaModel: "نموذج واحد",
    vlaNote: "صورة وأمر بلغة بشرية، فحركة مباشرة — روبوت واحد ومهام كثيرة",
    todayLabel: "اليوم",
    nodeScripted: "السيناريو الثابت",
    nodeRL: "التدريب بالمكافأة",
    nodeSim: "من المزيف إلى الحقيقي",
    nodeVLA: "عين ولسان ويد",
    summaryChip: "النماذج الأساسية تتصدّر التحديات الكبرى",
  },
  en: {
    lang: "en",
    title: "AI in Robotics",
    s1Hint: "1961: every motion pre-written — a changed world stops the arm cold",
    s2Hint: "thousands of simulated attempts: reward near the goal, loss on failure",
    s3Hint: "the skill is built in a safe, fast simulation, then moved onto metal",
    s4Hint: "one model takes the image and command and moves, no program per task",
    s5Hint: "foundation models lead research; the do-everything robot is coming",
    beltLabel: "the line",
    pickSpot: "the scripted pick point",
    binLabel: "the bin",
    brittleness: "brittle: any change stops it",
    scriptNote: "the fourth box left the script, so the arm grabbed air",
    simCard: "inside simulation",
    rewardLabel: "rewards",
    targetLabel: "the goal",
    attemptsLabel: "attempts",
    rlNote: "a motion policy shaped by reward, not written by hand",
    colSim: "SIM",
    colReal: "METAL",
    texLight: "light",
    texShadow: "shadow",
    texFriction: "friction",
    skillChip: "the skill",
    drNote: "noise on light, shadow and friction in sim — the skill survives on metal",
    imageCap: "image",
    langCap: "a human-language command",
    motionCap: "motion",
    command: "bring the blue cup",
    vlaModel: "one model",
    vlaNote: "image and human command in, motion out — one robot, many tasks",
    todayLabel: "today",
    nodeScripted: "The fixed script",
    nodeRL: "Training by reward",
    nodeSim: "From fake to real",
    nodeVLA: "Eye, tongue, hand",
    summaryChip: "foundation models lead the big challenges",
  },
};
