/* ============================================================
   Rb-slam scene labels (bilingual contract) — D7 rebuild.
   AR truth first, EN mirrors it. One key per Lbl/Chip usage —
   the .tsx files (scene + parts + phone) carry geometry and
   technical Latin tokens only, zero prose literals. `lang`
   travels inside the tree so the kit formatters can localize
   digits at the display boundary (never hand-typed digits).

   Key → step map (desktop + phone share this tree):
   - root: title · lang
   - s0 puzzle: s1Hint · mapQ · poseQ · bothAtOnce · gridWord ·
     cellsWord
   - s1 fan: s2Hint · fanChip · painted · coverage · station ·
     raysWord · rangeWord · pathWord
   - s2 drift: s3Hint · driftChip · believed · truth
   - s3 closure: s4Hint · closureChip · loopErrWord · odomEdge ·
     matchEdge · startNode · straightChip · residual
   - s4 everywhere: s5Hint · colLoc · colMap · colSlam · locLine ·
     mapLine · slamLine · realWorld · vacuum · warehouse · indoor ·
     footer
   (`indoor` and `footer` are phone-composition keys; `painted`
   and `station` label the s1 fan. Arabic keeps the technical
   tokens Latin — SLAM — and ليدار is lidar in Arabic script.)
   ============================================================ */

export interface RbSlamLabels {
  title: string;
  /** the labels tree knows its own language — the formatters need it */
  lang: "ar" | "en";
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 0 — the map ↔ pose knot */
  mapQ: string;
  poseQ: string;
  bothAtOnce: string;
  gridWord: string;
  cellsWord: string;
  /* step 1 — the lidar fan paints */
  fanChip: string;
  painted: string;
  coverage: string;
  station: string;
  raysWord: string;
  rangeWord: string;
  pathWord: string;
  /* step 2 — drift creeps in */
  driftChip: string;
  believed: string;
  truth: string;
  /* step 3 — closing the loop */
  closureChip: string;
  loopErrWord: string;
  odomEdge: string;
  matchEdge: string;
  startNode: string;
  straightChip: string;
  residual: string;
  /* step 4 — where it serves you */
  colLoc: string;
  colMap: string;
  colSlam: string;
  locLine: string;
  mapLine: string;
  slamLine: string;
  realWorld: string;
  vacuum: string;
  warehouse: string;
  indoor: string;
  footer: string;
}

export const RB_SLAM_SCENE_LABELS: Record<"ar" | "en", RbSlamLabels> = {
  ar: {
    lang: "ar",
    title: "الرسم والتحديد معًا — SLAM",
    s1Hint: "أين الخريطة؟ وأين الموضع؟ كلٌّ منهما يحتاج الآخر — نبنيهما معًا",
    s2Hint: "الروبوت يجول والليدار يرسم: الأشعة تفتح الخلايا الحرة وتتحبر عند الجدران",
    s3Hint: "العودة في الممر نفسه: خطأ العجلات يتراكم فينحني الرسم المعتقد عن الحقيقة",
    s4Hint: "عند البداية يتعرّف المسح على نفسه: قيدٌ واحد يشدّ الرسم كله على الحقيقة",
    s5Hint: "خريطة نظيفة وموضع صحيح — غاية كل روبوت يعمل داخل مبنى",
    mapQ: "الخريطة؟",
    poseQ: "الموضع؟",
    bothAtOnce: "الاثنان معًا، خطوة بخطوة",
    gridWord: "الشبكة",
    cellsWord: "خلية",
    fanChip: "مروحة ليزرية",
    painted: "خطوط ترسمها الأشعة",
    coverage: "التغطية",
    station: "محطة المسح",
    raysWord: "شعاعًا",
    rangeWord: "المدى",
    pathWord: "المسار",
    driftChip: "الانحراف يتسلل",
    believed: "المعتقد",
    truth: "الحقيقة",
    closureChip: "إغلاق الحلقة",
    loopErrWord: "الخطأ",
    odomEdge: "قياسات العدّاد",
    matchEdge: "مطابقات المسح",
    startNode: "نقطة البداية",
    straightChip: "الخريطة تستقيم",
    residual: "أقصى متبقٍ بعد الاستقامة",
    colLoc: "تحديد الموقع",
    colMap: "الرسم",
    colSlam: "SLAM",
    locLine: "الخريطة معطاة: أين أنا الآن؟",
    mapLine: "الموضع معطى: كيف تبدو الخريطة؟",
    slamLine: "لا شيء معطى: نُثبت الخريطة والموضع معًا",
    realWorld: "في العالم الحقيقي",
    vacuum: "مكنسة المنزل",
    warehouse: "مستودع الممرات",
    indoor: "قيادة داخل مبنى",
    footer: "لغز محلول تعيش عليه كل روبوت يعمل داخل مبنى",
  },
  en: {
    lang: "en",
    title: "mapping and localization together — SLAM",
    s1Hint: "where is the map? where is the pose? each needs the other — we build both together",
    s2Hint: "the rover patrols and the lidar draws: rays open free cells and ink the walls",
    s3Hint: "back down the same corridor: wheel odometry accumulates error and the believed map bends away from truth",
    s4Hint: "at the start the scan recognizes itself: one constraint pulls the whole map true",
    s5Hint: "a clean map and a true pose — the goal of every indoor robot",
    mapQ: "the map?",
    poseQ: "the pose?",
    bothAtOnce: "both at once, step by step",
    gridWord: "grid",
    cellsWord: "cells",
    fanChip: "laser fan",
    painted: "strokes painted by the beams",
    coverage: "coverage",
    station: "scan station",
    raysWord: "rays",
    rangeWord: "range",
    pathWord: "path",
    driftChip: "drift creeps in",
    believed: "believed",
    truth: "truth",
    closureChip: "loop closure",
    loopErrWord: "error",
    odomEdge: "odometry edges",
    matchEdge: "scan matches",
    startNode: "start node",
    straightChip: "the map snaps true",
    residual: "max residual after closure",
    colLoc: "localization",
    colMap: "mapping",
    colSlam: "SLAM",
    locLine: "the map is given: where am I now?",
    mapLine: "the pose is given: what does the map look like?",
    slamLine: "nothing is given: we prove the map and the pose together",
    realWorld: "in the real world",
    vacuum: "home vacuum",
    warehouse: "warehouse aisles",
    indoor: "indoor driving",
    footer: "a solved puzzle every indoor robot lives on",
  },
};
