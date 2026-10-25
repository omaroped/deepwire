/* ============================================================
   Rb-frames scene labels (bilingual contract)
   AR truth first from courses/robotics/concepts/rb-frames/content.yaml
   (one point three answers · transform · tree · rotate · everywhere);
   EN mirrors it. Every visible string lives here — the .tsx carries
   geometry only, zero prose literals.
   ============================================================ */

export interface RbFramesLabels {
  /** the labels tree knows its own language — the formatters need it
   *  (the rb-kinematics-scene-labels pattern: fmtPt/fmtNum read it) */
  lang: "ar" | "en";
  /** the metre unit word after a coordinate pair (م / m) */
  unitM: string;
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — one ball, three frames (frame names + schematic footer) */
  nWorld: string;
  nBase: string;
  nTool: string;
  nCamera: string;
  nBall: string;
  /** the one point's name — a Latin math token in BOTH languages
   *  (the AR prose itself says «النقطة P») */
  pName: string;
  /** the TWO live chips reading the SAME point (world never moves,
   *  camera recomputes every stepT tick through the inverse transform) */
  pInWorld: string;
  pInCam: string;
  s0Footer: string;
  /* step 2 — the transform between two frames + the chaining equation */
  /** the chaining equation — Latin math tokens, language-neutral;
   *  D8: the tokens ARE the tree's node names (world→base→camera→ball),
   *  and the product's translation is the ball itself */
  chainEq: string;
  /** the note under it: composition is multiply-along-the-way */
  chainNote: string;
  /** the tool chip's title on the chaining step */
  toolInWorld: string;
  /** the per-branch transform chip on the tree steps (R·t — Latin) */
  rDotT: string;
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
    lang: "ar",
    unitM: "م",
    title: "الإطارات المرجعية",
    s1Hint: "كرة واحدة لا تتحرك: إحداثياتها تختلف باختلاف الإطار الذي تسأل عنه",
    s2Hint: "بين أي إطارين تحويل واحد: إزاحة تُقرّب الأطر ودوران يوازح الميل",
    s3Hint: "سؤال «أين الكرة؟» يُجاب بالمشي على الشجرة وجمع التحويلات",
    s4Hint: "أدرنا الكاميرا في مكانها: الكرة لم تتحرك، لكن أرقامها في إطارها قفزت",
    s5Hint: "ذراع تلتقط، مركبة تتفادى، كاميرا ترصد — كلها أسئلة بين أطر",
    nWorld: "العالم",
    nBase: "القاعدة",
    nTool: "الأداة",
    nCamera: "الكاميرا",
    nBall: "الكرة",
    pName: "P",
    pInWorld: "P في إطار العالم",
    pInCam: "P في إطار الكاميرا",
    chainEq: "T_world_base · T_base_camera · T_camera_ball = T_world_ball",
    chainNote: "تُضرب التحويلات على الطريق: ميل القاعدة يُدير إزاحة الكاميرا، ودورانها يُدير إزاحة الكرة",
    toolInWorld: "الأداة في إطار العالم",
    rDotT: "R · t",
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
    lang: "en",
    unitM: "m",
    title: "Coordinate Frames",
    s1Hint: "one ball that never moves — its numbers differ in every frame",
    s2Hint: "between two frames lives one transform: a translation + a rotation",
    s3Hint: "where is the ball? walk the tree, collecting transforms as you go",
    s4Hint: "rotate the camera in place: the ball never moves, its numbers leap",
    s5Hint: "an arm picks, a rover dodges, a camera spots — frames everywhere",
    nWorld: "world",
    nBase: "base",
    nTool: "tool",
    nCamera: "camera",
    nBall: "ball",
    pName: "P",
    pInWorld: "P in world",
    pInCam: "P in camera",
    chainEq: "T_world_base · T_base_camera · T_camera_ball = T_world_ball",
    chainNote: "multiplied along the way: the base heading turns the camera's offset, and the camera's pan turns the ball's",
    toolInWorld: "tool in world",
    rDotT: "R · t",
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
