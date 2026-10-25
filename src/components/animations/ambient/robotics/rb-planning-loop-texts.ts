/* ============================================================
   Rb-planning loop texts (AR truth + EN mirror, picked once per mount)
   The loop meaning is the A* cycle the samples replay: frontier
   floods → path lights → robot drives → reset, on the 24 s clock.
   Captions are the FOUR Timed windows the component renders (AR
   first; EN mirrors). RB_PLANNING_LOOP_LABELS stays the registry
   desc export (lazy/eager registries read it — keep the name).
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capFlood: string;
  capPath: string;
  capDrive: string;
  capReset: string;
};

export const RB_PLANNING_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "حلقة A* إلى الأبد: الحدود تغمر الشبكة حتى تُغلق خلية الهدف، فيضيء المسار على شكل S عبر الفتحتين، ويسيره الروبوت خليةً خلية بينما يصطدم الخط الجشع بالجدار، ثم تُصفّر الخريطة وتعيش الدورة من جديد",
    capFlood: "الحدود تغمر الشبكة",
    capPath: "المسار يضيء",
    capDrive: "الروبوت يسير الجواب",
    capReset: "وتبدأ من جديد",
  },
  en: {
    ariaTitle:
      "A* forever: the frontier floods the grid until the goal cell closes, the S path lights up through both gaps, the robot walks it cell by cell while the greedy line slams the wall, then the map resets and the cycle begins anew",
    capFlood: "the frontier floods the grid",
    capPath: "the path lights up",
    capDrive: "the robot walks the answer",
    capReset: "and it begins anew",
  },
};

export const RB_PLANNING_LOOP_LABELS = {
  ar: "الحدود تغمر الشبكة حتى الهدف فيضيء مسار S يسيره الروبوت بينما يصطدم الخط الجشع بالجدار، ثم تُصفّر الشبكة وتعيش الدورة من جديد",
  en: "the frontier floods the grid to the goal, the S path lights up and the robot drives it while the greedy line slams the wall, then the grid resets and the cycle lives again",
};
