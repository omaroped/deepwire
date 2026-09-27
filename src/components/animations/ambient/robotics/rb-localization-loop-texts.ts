/* Q5.4 (ADR-0015 D4): extracted from rb-localization-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  truePose: string;
  motionScatters: string;
  sensingConverges: string;
};

export const RB_LOCALIZATION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    truePose: "الموقع الحقيقي",
    motionScatters: "الحركة تبعثر",
    sensingConverges: "الاستشعار يقرّب",
  },
  en: {
    truePose: "true pose",
    motionScatters: "motion scatters",
    sensingConverges: "sensing converges",
  },
};

export const RB_LOCALIZATION_LOOP_LABELS = {
  ar: "سحابة الجسيمات تتنفس: الحركة تبعثرها ثم المسح يزنها فتتقارب — والروبوت ثابت لا يتحرك",
  en: "The particle cloud breathes: motion scatters it, sensing weighs it back — while the robot itself never moves",
};

