/* Q5.4 (ADR-0015 D4): extracted from py-types-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  values: string;
  onward: string;
  theNameOwns: string;
  theBadgeRides: string;
};

export const PY_TYPES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    values: "قيم",
    onward: "نمضي",
    theNameOwns: "الاسم لا يحمل شارة",
    theBadgeRides: "الشارة ترافق القيمة",
  },
  en: {
    values: "values",
    onward: "onward",
    theNameOwns: "the name owns no badge",
    theBadgeRides: "the badge rides the value",
  },
};

export const PY_TYPES_LOOP_LABELS = {
  ar: "قيم تركب الحزام وكل منها يحمل شارته: النوع صفة القيمة، والاسم لا يلبس شارة أبدًا",
  en: "Values ride the belt each wearing its own badge — type belongs to the value; the name never wears one",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_TYPES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "قيم تركب الحزام وكل منها تحمل شارة نوعها — والشارة لا تنتقل أبدًا",
  en: "Values riding the belt, each wearing its own type badge — the badge never transfers",
};

