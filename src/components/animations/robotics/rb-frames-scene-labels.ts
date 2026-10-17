/* ============================================================
   Rb-frames scene labels (bilingual contract)
   AR truth first from courses/robotics/concepts/rb-frames/content.yaml
   (one point three answers · transform · tree · rotate · everywhere);
   EN mirrors it. Every visible string lives here — the .tsx carries
   geometry only, zero prose literals.
   ============================================================ */

export interface RbFramesLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — one ball, three frames (frame names + schematic footer) */
  nWorld: string;
  nBase: string;
  nCamera: string;
  nBall: string;
  s0Footer: string;
  /* step 2 — the transform between two frames */
  transLabel: string;
  rotLabel: string;
  s1Footer: string;
  /* step 3 — the tree answers */
  query: string;
  s2Footer: string;
  /* step 4 — turn the camera, the numbers jump */
  ballStatic: string;
  stays: string;
  verdict: string;
  /* step 5 — everywhere, the shared language */
  usrArm: string;
  usrRover: string;
  usrEye: string;
  summary: string;
}

export const RB_FRAMES_SCENE_LABELS: Record<"ar" | "en", RbFramesLabels> = {
  ar: {
    title: "الإطارات المرجعية",
    s1Hint: "كرة واحدة لا تتحرك: إحداثياتها تختلف باختلاف الإطار الذي تسأل عنه",
    s2Hint: "بين أي إطارين تحويل واحد: إزاحة تُقرّب الأطر ودوران يوازح الميل",
    s3Hint: "سؤال «أين الكرة؟» يُجاب بالمشي على الشجرة وجمع التحويلات",
    s4Hint: "أدرنا الكاميرا في مكانها: الكرة لم تتحرك، لكن أرقامها في إطارها قفزت",
    s5Hint: "ذراع تلتقط، مركبة تتفادى، كاميرا ترصد — كلها أسئلة بين أطر",
    nWorld: "العالم",
    nBase: "القاعدة",
    nCamera: "الكاميرا",
    nBall: "الكرة",
    s0Footer: "نقطة واحدة وثلاثة أجوبة — أرقام توضيحية",
    transLabel: "إزاحة",
    rotLabel: "دوران",
    s1Footer: "احفظ التحويل وترجم أي نقطة بين الإطارين",
    query: "أين الكرة بالنسبة للعالم؟",
    s2Footer: "الشجرة تجيب: امشِ الفرعَ وجمّع التحويلات",
    ballStatic: "الكرة لم تتحرك سنتيمترًا",
    stays: "بقيت كما هي",
    verdict: "الأرقام تعيش في الإطار، والحقيقة تعيش في العالم",
    usrArm: "ذراع تلتقط قطعة",
    usrRover: "مركبة تتفادى حاجزًا",
    usrEye: "كاميرا ترصد وجهًا",
    summary: "كل الروبوتات تتحدث لغة التحويلات",
  },
  en: {
    title: "Coordinate Frames",
    s1Hint: "one ball that never moves — its numbers differ in every frame",
    s2Hint: "between two frames lives one transform: a translation + a rotation",
    s3Hint: "where is the ball? walk the tree, collecting transforms as you go",
    s4Hint: "rotate the camera in place: the ball never moves, its numbers leap",
    s5Hint: "an arm picks, a rover dodges, a camera spots — frames everywhere",
    nWorld: "world",
    nBase: "base",
    nCamera: "camera",
    nBall: "ball",
    s0Footer: "one point, three answers (schematic)",
    transLabel: "translation",
    rotLabel: "rotation",
    s1Footer: "one transform translates any point",
    query: "where is the ball in the world frame?",
    s2Footer: "the tree answers: walk it and collect",
    ballStatic: "the ball never moved a centimeter",
    stays: "stays",
    verdict: "numbers live in the frame, truth lives in the world",
    usrArm: "an arm picks a part",
    usrRover: "a rover dodges an obstacle",
    usrEye: "a camera spots a face",
    summary: "every robot speaks transforms",
  },
};
