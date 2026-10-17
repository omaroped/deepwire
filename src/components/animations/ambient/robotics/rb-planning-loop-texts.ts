/* ============================================================
   Rb-planning loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-planning/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  flood: string;
  trace: string;
  smooth: string;
};

export const RB_PLANNING_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "موجة تكلفة تغمر شبكة صغيرة وتلتف حول المعوّقات حتى الهدف، ثم يُقرأ المسار عكس التيار ويُصقل منحنى انسيابي يسير عليه الروبوت",
    flood: "الموجة تغمر",
    trace: "قراءة عكس التيار",
    smooth: "صقل — وانطلاق",
  },
  en: {
    ariaTitle: "A cost wave floods a small grid, bending around obstacles to the goal, then the path is read against the current and smoothed into the curve the robot drives",
    flood: "the wave floods",
    trace: "read against the current",
    smooth: "smoothed — and away",
  },
};

export const RB_PLANNING_LOOP_LABELS = {
  ar: "موجة التكلفة تغمر الشبكة من البداية حول المعوّقات حتى الهدف، ثم يُقرأ المسار عكس التيار ويُصقل منحنى انسيابيًا يسير عليه الروبوت",
  en: "A cost wave floods the grid from the start, bending around obstacles until the goal, then the path is read against the current and smoothed into the flowing curve the robot drives on",
};
