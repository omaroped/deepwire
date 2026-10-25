/* ============================================================
   Rb-planning scene labels (bilingual contract) — D9 rebuild.
   AR truth first, EN mirror — the §5 story: the KNOWN occupancy
   grid (contrast with SLAM), A* expanding its frontier with
   g/h labels, the optimal path, the robot driving it, and the
   greedy straight line that slams into wall B. Every visible
   string on the guided stage lives here — the .tsx carries
   geometry only.

   Numeric readouts are templates: the scene fills {n} (cell
   counts, cost, manhattan) and {d} (metres travelled) from the
   scenario run at render (src/lib/planning — CI-pinned), never
   hardcoded. g/h/f are the algorithm's own Latin variable
   names and stay Latin inside Arabic (R6); their VALUES pass
   through kit arDigits so AR renders Arabic-Indic digits and
   EN Latin ones — never mixed inside one label.
   ============================================================ */

export interface RbPlanningLabels {
  /* the labels tree knows its own language — the kit formatters need it */
  lang: "ar" | "en";
  title: string;
  /* the top-band hint lane, one per step */
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* the start/goal markers (Latin letters on the grid, R6) */
  startMark: string;
  goalMark: string;
  /* the margin names beside the A/B badges */
  startCell: string;
  goalCell: string;
  /* step 1 — the map is KNOWN (vs SLAM), and the greedy question */
  knownMapTitle: string;
  knownMapBody: string;
  ghostQ: string;
  /* step 2 — the frontier legend, live counts via {n}; f is the formula */
  closedLegend: string;
  openLegend: string;
  ghLegend: string;
  /** "{g}" / "{h}" = the open cell's g and h, from labelledCells(k) */
  ghG: string;
  ghH: string;
  /* step 3 — the answer: cost vs manhattan, both computed via {n} */
  costChip: string;
  straightChip: string;
  pathNote: string;
  pathNoteBody: string;
  /* step 4 — the robot drives; "{d}" = metres travelled (kit fmtLen) */
  driveChip: string;
  travelledLbl: string;
  /* step 5 — the greedy foil: failure vs A* cost via {n}; the real life */
  greedyChip: string;
  astarChip: string;
  nav2Title: string;
  nav2Body: string;
}

export const RB_PLANNING_SCENE_LABELS: Record<"ar" | "en", RbPlanningLabels> = {
  ar: {
    lang: "ar",
    title: "تخطيط المسار",
    s1Hint: "الخريطة معروفة كاملة — لماذا لا نمشي مستقيمًا؟",
    s2Hint: "الحدّ الأمامي يغمر الشبكة: f = g + h يختار",
    s3Hint: "البنفسجي هو جواب A*: أقل عدد خطوات يصل الهدف",
    s4Hint: "الروبوت يجري على مسار A* خطوة خطوة",
    s5Hint: "الخط المستقيم يصطدم بالجدار — و A* التفّ حوله",
    startMark: "A",
    goalMark: "B",
    startCell: "البداية",
    goalCell: "الهدف",
    knownMapTitle: "الخريطة معروفة",
    knownMapBody: "على عكس SLAM، المخطِّط يرى الشبكة كاملة قبل أن يتحرك: كل خلية سالكة أو محجورة منذ البداية",
    ghostQ: "لماذا لا نمشي مستقيمًا؟",
    closedLegend: "مغلقة {n}",
    openLegend: "مفتوحة {n}",
    ghLegend: "f = g + h",
    ghG: "g {g}",
    ghH: "h {h}",
    costChip: "التكلفة {n} خطوة",
    straightChip: "مستقيمًا {n} خطوة",
    pathNote: "قراءة الجواب",
    pathNoteBody: "المسار يتسلّل من الفتحتين الوحيدتين: أعلى الجدار الأول ثم أسفل الثاني — ولا يلمس خلية محجورة واحدة",
    driveChip: "الروبوت على المسار",
    travelledLbl: "مضى {d}",
    greedyChip: "الجشع: فشل",
    astarChip: "A*: {n} خطوة",
    nav2Title: "في الواقع",
    nav2Body: "مخطِّط nav2 العامّ في ROS 2 يشغّل A* أو Dijkstra على خريطة التكلفة قبل أول حركة",
  },
  en: {
    lang: "en",
    title: "Path Planning",
    s1Hint: "the map is fully known — why not walk straight?",
    s2Hint: "the frontier floods the grid — f = g + h picks next",
    s3Hint: "violet is A*'s answer: fewest steps to the goal",
    s4Hint: "the robot drives the A* path, one cell at a time",
    s5Hint: "the straight line slams into wall B — A* went around",
    startMark: "A",
    goalMark: "B",
    startCell: "start",
    goalCell: "goal",
    knownMapTitle: "the map is known",
    knownMapBody: "unlike SLAM, the planner sees the whole grid before moving: every cell is free or blocked from the start",
    ghostQ: "why not just walk straight?",
    closedLegend: "closed {n}",
    openLegend: "open {n}",
    ghLegend: "f = g + h",
    ghG: "g {g}",
    ghH: "h {h}",
    costChip: "cost {n} steps",
    straightChip: "straight {n} steps",
    pathNote: "reading the answer",
    pathNoteBody: "the path slips through the only two gaps — over the first wall, under the second — never touching a blocked cell",
    driveChip: "the robot on the path",
    travelledLbl: "travelled {d}",
    greedyChip: "greedy: failed",
    astarChip: "A*: {n} steps",
    nav2Title: "in real life",
    nav2Body: "nav2's global planner in ROS 2 runs A* or Dijkstra on the costmap before the first move",
  },
};
