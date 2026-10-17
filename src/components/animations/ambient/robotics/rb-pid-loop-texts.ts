/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-pid/content.yaml (loop + narration). */
type LoopTexts = {
  ariaTitle: string;
  flagName: string;
  capApproach: string;
  capSettle: string;
  capCalm: string;
};

export const RB_PID_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "حلقة مغلقة تتنفس: قياس فخطأ فتصحيح فحركة حتى يستقر الروبوت عند الهدف ويهدأ",
    flagName: "الهدف",
    capApproach: "الحساس يقيس الفرق",
    capSettle: "التصحيح يقرّب الروبوت",
    capCalm: "استقرار هادئ عند الهدف",
  },
  en: {
    ariaTitle: "A closed loop breathing: measure, error, correct, move — until the robot settles on the target and calms",
    flagName: "target",
    capApproach: "the sensor measures the gap",
    capSettle: "the correction closes it",
    capCalm: "a calm settle on the target",
  },
};

export const RB_PID_LOOP_LABELS = {
  ar: "دورة كاملة تتكرر: قياس، خطأ، تصحيح، حركة — والروبوت يقرّب تدريجيًا من الهدف ويستقر عنده",
  en: "One full cycle repeating: measure, error, correct, move — the robot converges on the target and settles there",
};
