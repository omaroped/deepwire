/* ============================================================
   Rb-planning scene labels (bilingual contract)
   AR truth first, EN mirror — grounded in
   courses/robotics/concepts/rb-planning/content.yaml
   (grid cells, the cost wave, reading against the current,
   smoothing, RRT in wide spaces, shortest ≠ best).
   ============================================================ */

export interface RbPlanningLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — the grid and the goal */
  startCell: string;
  goalCell: string;
  waveChip: string;
  /* step 3 — reading the path */
  traceChip: string;
  /* step 4 — the smoothing */
  gridPath: string;
  smoothedPath: string;
  /* step 5 — when the tree? */
  rrtChip: string;
  tightChip: string;
  openChip: string;
  goldenRule: string;
}

export const RB_PLANNING_SCENE_LABELS: Record<"ar" | "en", RbPlanningLabels> = {
  ar: {
    title: "تخطيط المسار",
    s1Hint: "الأرضية صارت شبكة خلايا: بيضاء سالكة وكهرمانية معوّقة — والبداية والهدف معلَّمان",
    s2Hint: "موجة التكلفة تغمر الشبكة خلية خلية، تلتف حول المعوّقات ولا تتوقف",
    s3Hint: "القراءة عكس التيار: كل خلية تشير إلى جارٍ أقل تكلفة حتى الهدف",
    s4Hint: "الخربشة المتعرجة تصير منحنى انسيابيًا يليق بالعجلات",
    s5Hint: "في الفضاء الواسع تنبت شجرة RRT أسرع من غمر الشبكة كلها",
    startCell: "البداية",
    goalCell: "الهدف",
    waveChip: "موجة التكلفة",
    traceChip: "عكس التيار",
    gridPath: "مسار الشبكة",
    smoothedPath: "المسار المصقول",
    rrtChip: "شجرة RRT",
    tightChip: "غرف ضيقة: موجة الشبكة",
    openChip: "قاعات واسعة: شجرة العينات",
    goldenRule: "أقصر طريق ليس دائمًا أفضل طريق",
  },
  en: {
    title: "Path Planning",
    s1Hint: "the floor becomes a grid: white walkable, amber blocked — start and goal are marked",
    s2Hint: "the cost wave floods the grid cell by cell, bending around obstacles, never stopped",
    s3Hint: "read against the current: every cell points to a cheaper neighbor, on to the goal",
    s4Hint: "the jagged scribble becomes a flowing curve that suits wheels",
    s5Hint: "in wide spaces an RRT sprouts faster than flooding the whole grid",
    startCell: "start",
    goalCell: "goal",
    waveChip: "cost wave",
    traceChip: "against the current",
    gridPath: "grid path",
    smoothedPath: "smoothed path",
    rrtChip: "RRT tree",
    tightChip: "tight rooms: grid wave",
    openChip: "open halls: sampled tree",
    goldenRule: "the shortest path is not always the best path",
  },
};
