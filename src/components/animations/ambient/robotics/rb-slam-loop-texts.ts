/* ============================================================
   Rb-slam loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-slam/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  paints: string;
  drifts: string;
  closes: string;
};

export const RB_SLAM_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "روبوت يجوب ممرًا: المروحة الليزرية ترسم الجدران، الوضعية تنحرف قليلًا، ثم يُقفل الحلقة وتُشدّ الخريطة فتستقيم",
    paints: "المروحة ترسم الجدران",
    drifts: "الانحراف يتسلل",
    closes: "إغلاق الحلقة — تستقيم",
  },
  en: {
    ariaTitle: "A robot patrols a corridor: the laser fan paints the walls, the pose drifts a little, then the loop closes and the map is pulled straight",
    paints: "the fan paints",
    drifts: "drift creeps in",
    closes: "loop closure — straight",
  },
};

export const RB_SLAM_LOOP_LABELS = {
  ar: "الروبوت يجوب ممرًا والمروحة الليزرية ترسم الجدران خلفه، وضعيته تنحرف قليلًا، ثم يمر بالممر مجددًا فيُقفل الحلقة وتُشدّ الخريطة كاملة فتستقيم",
  en: "The robot patrols a corridor while the laser fan paints the walls behind it, its pose leans a little, then it passes again — the loop closes, the whole map is pulled tight and straightens out",
};
