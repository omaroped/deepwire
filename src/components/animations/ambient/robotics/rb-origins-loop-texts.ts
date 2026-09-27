/* Q5.4 (ADR-0015 D4): extracted from rb-origins-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  today: string;
};

export const RB_ORIGINS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    today: "اليوم",
  },
  en: {
    today: "today",
  },
};

export const RB_ORIGINS_LOOP_LABELS = {
  ar: "شريط زمني يضيء محطات 1920 و 1942 و 1956 و 1961 تباعًا حتى اليوم",
  en: "A timeline lighting the 1920, 1942, 1956 and 1961 milestones in sequence",
};

export const RB_ORIGINS_LOOP_T1 = "خط زمني يضيء محطات تاريخ الروبوتات";

