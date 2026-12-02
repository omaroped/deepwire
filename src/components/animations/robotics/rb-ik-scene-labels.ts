/* ============================================================
   Rb-ik scene labels (bilingual contract) — D4b rebuild
   AR truth grounded in courses/robotics/concepts/rb-ik/content.yaml
   ============================================================ */

export interface RbIkLabels {
  title: string;
  /* step 1 — the problem: a draggable target in metres */
  s1Hint: string;
  theQuestion: string;
  dragMe: string;
  target: string;
  tx: string;
  ty: string;
  dLabel: string;
  th1: string;
  th2: string;
  th1Plot: string;
  th2Plot: string;
  dPlot: string;
  solved: string;
  outOfReach: string;
  /* step 2 — the geometry: triangle + law of cosines */
  s2Hint: string;
  s2HintShort: string;
  lawTitle: string;
  /* step 3 — two solutions, learner toggle */
  s3Hint: string;
  elbowUp: string;
  elbowDown: string;
  pickToggle: string;
  solverRule: string;
  /* step 4 — unreachable: outer bound AND the inner hole */
  s4Hint: string;
  inHole: string;
  maxReach: string;
  minReach: string;
  innerNote: string;
  /* step 5 — IK in motion + three live plots */
  s5Hint: string;
  s5HintShort: string;
  pathLabel: string;
  /* the labels tree knows its own language — the kit formatters need it */
  lang: "ar" | "en";
  /* the metre unit word — the readouts stay in metres (spec §5.1) */
  unitM: string;
  unitDeg: string;
  branchNote: string;
}

export const RB_IK_SCENE_LABELS: Record<"ar" | "en", RbIkLabels> = {
  ar: {
    lang: "ar",
    unitM: "م",
    unitDeg: "درجة",
    branchNote: "الفرع: مرفق لأعلى",
    title: "الحركة العكسية",
    s1Hint: "أسحب الهدف إلى أي نقطة — الذراع تحسب الزوايا التي تُوصل القابض إليه",
    theQuestion: "ما الزوايا التي تُوصل القابض إلى هنا؟",
    dragMe: "اسحبني",
    target: "الهدف",
    tx: "الهدف x (م)",
    ty: "الهدف y (م)",
    dLabel: "المسافة d",
    th1: "الزاوية θ1",
    th1Plot: "θ1 · درجة",
    th2Plot: "θ2 · درجة",
    dPlot: "d · م",
    th2: "الزاوية θ2",
    solved: "لها حلّ — انظر الزاويتين",
    outOfReach: "لا حلّ — خارج المدى",
    s2Hint: "مثلث القاعدة والمرفق والهدف: قانون جيوب التمام يعطي الزوايا واحدة واحدة",
    s2HintShort: "المثلث يُحل بالقانون نفسه كل مرة",
    lawTitle: "قانون جيوب التمام — بالأرقام الحقيقية",
    s3Hint: "هدف واحد وحلّان: مرفق لأعلى أو مرفق لأسفل — انقر لتختار الفرع النشط",
    elbowUp: "مرفق لأعلى",
    elbowDown: "مرفق لأسفل",
    pickToggle: "انقر على بطاقة لتقليب الحل النشط",
    solverRule: "الحلّال يختار بقاعدة: حدود المفاصل، تصادم، أو أقصر حركة",
    s4Hint: "اسحب الهدف خارج الدائرة الكبرى أو داخل الثقب الصغير — لا زوايا تصل",
    inHole: "لا حلّ — داخل ثقب المدى",
    maxReach: "أقصى مدى",
    minReach: "أدنى مدى",
    innerNote: "الثقب الداخلي — أقرب مما يظنه المبتدئون:",
    s5Hint: "الهدف يركض على حرف الباء والذراع تلاحقه: الحلّال الحقيقي في كل إطار",
    s5HintShort: "الحلّال يعيد الحل عند كل إطار من مسار الباء",
    pathLabel: "مسار حرف الباء",
  },
  en: {
    lang: "en",
    unitM: "m",
    unitDeg: "deg",
    branchNote: "branch: elbow up",
    title: "Inverse Kinematics",
    s1Hint: "drag the target anywhere — the arm re-solves the angles that put the gripper on it",
    theQuestion: "which angles put the gripper here?",
    dragMe: "drag me",
    target: "the target",
    tx: "target x (m)",
    ty: "target y (m)",
    dLabel: "distance d",
    th1: "angle θ1",
    th1Plot: "θ1 · deg",
    th2Plot: "θ2 · deg",
    dPlot: "d · m",
    th2: "angle θ2",
    solved: "solvable — see the two angles",
    outOfReach: "no solution — out of reach",
    s2Hint: "the base–elbow–target triangle: the law of cosines yields the angles one by one",
    s2HintShort: "One triangle, the same law every time",
    lawTitle: "law of cosines — real numbers",
    s3Hint: "one target, two answers: elbow up or elbow down — click to toggle the active one",
    elbowUp: "elbow up",
    elbowDown: "elbow down",
    pickToggle: "click a card to flip the active solution",
    solverRule: "the solver picks by a rule: joint limits, a collision, or the shortest move",
    s4Hint: "drag the target outside the big circle or into the small hole — no angles reach",
    inHole: "no solution — inside the hole",
    maxReach: "max reach",
    minReach: "min reach",
    innerNote: "the inner hole — closer than beginners think:",
    s5Hint: "the target runs the B stroke and the arm tracks it: the real solver, every frame",
    s5HintShort: "The solver re-runs on every frame",
    pathLabel: "the B path",
  },
};
