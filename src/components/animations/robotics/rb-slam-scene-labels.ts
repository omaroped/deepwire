/* ============================================================
   Rb-slam scene labels (bilingual contract)
   AR truth first, EN mirror — every string grounded in
   courses/robotics/concepts/rb-slam/content.yaml (the map ↔ pose
   knot, the painting fan, drift, loop closure, where it serves you).
   ============================================================ */

export interface RbSlamLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — the chicken-and-egg puzzle */
  mapQ: string;
  poseQ: string;
  bothAtOnce: string;
  /* step 2 — the fan paints */
  fanChip: string;
  painted: string;
  /* step 3 — drift creeps in */
  driftChip: string;
  believed: string;
  truth: string;
  /* step 4 — closing the loop */
  closureChip: string;
  straightChip: string;
  startNode: string;
  /* step 5 — where it serves you */
  vacuum: string;
  warehouse: string;
  indoor: string;
  footer: string;
}

export const RB_SLAM_SCENE_LABELS: Record<"ar" | "en", RbSlamLabels> = {
  ar: {
    title: "الرسم مع التحديد SLAM",
    s1Hint: "خريطة أم موقع؟ كل واحدة تحتاج الأخرى — واللغز يُحل بالاثنين معًا",
    s2Hint: "المروحة الليزرية تدور: كل مسحة ترسم جدارًا جديدًا على الورقة البيضاء",
    s3Hint: "كل خطوة تضيف خطأ صغيرًا: الانحراف يتراكم والوضعية المعتقدة تنحرف",
    s4Hint: "العودة إلى مكان قديم: التعرف يضيف قيدًا يشدّ الخريطة كلها فتستقيم",
    s5Hint: "مكنسة البيت، روبوتات المستودعات، وكل روبوت داخلي — كلها SLAM",
    mapQ: "خريطة؟",
    poseQ: "موقع؟",
    bothAtOnce: "الاثنان معًا، خطوة بخطوة",
    fanChip: "مروحة ليزرية",
    painted: "خطوط ترسمها الأشعة",
    driftChip: "الانحراف يتسلل",
    believed: "الوضعية المعتقدة",
    truth: "الحقيقة",
    closureChip: "إغلاق الحلقة",
    straightChip: "الخريطة تستقيم",
    startNode: "نقطة البداية",
    vacuum: "مكنسة المنزل",
    warehouse: "مستودع الممرات",
    indoor: "قيادة داخل مبنى",
    footer: "لغز محلول تعيش عليه كل روبوت يعمل داخل مبنى",
  },
  en: {
    title: "Mapping & SLAM",
    s1Hint: "a map or a pose? each needs the other — the knot unties both at once",
    s2Hint: "the laser fan turns: every sweep paints a new wall onto the blank sheet",
    s3Hint: "every step adds a small error: drift piles up and the believed pose leans",
    s4Hint: "returning to an old place: recognition adds a constraint that pulls it straight",
    s5Hint: "home vacuums, warehouse robots, every indoor robot — all run SLAM",
    mapQ: "map?",
    poseQ: "pose?",
    bothAtOnce: "both at once, step by step",
    fanChip: "laser fan",
    painted: "strokes painted by the beams",
    driftChip: "drift creeps in",
    believed: "believed pose",
    truth: "truth",
    closureChip: "loop closure",
    straightChip: "the map snaps straight",
    startNode: "start node",
    vacuum: "home vacuum",
    warehouse: "warehouse aisles",
    indoor: "indoor driving",
    footer: "a solved puzzle every indoor robot lives on",
  },
};
