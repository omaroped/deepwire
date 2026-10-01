/* Q5.4 (ADR-0015 D4): extracted from py-dicts-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theCabinet: string;
};

/* the cabinet: three drawers on the right */
export const DRAWERS = [
  { y: 90, k: "الاسم", v: '"سارة"' },
  { y: 148, k: "المدينة", v: '"الرياض"' },
  { y: 206, k: "العمر", v: "27" },
];

export const PY_DICTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theCabinet: "الخزانة",
  },
  en: {
    theCabinet: "the cabinet",
  },
};

export const PY_DICTS_LOOP_LABELS = {
  ar: "المفتاح يعبر بوابة التجزئة فيقفز فوق الخزانة كاملة إلى درجه مباشرة — بلا مسح ولا بحث",
  en: "The key crosses the hash gate and leaps over the whole cabinet straight to its drawer — no scanning, no searching",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_DICTS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "المفتاح يقفز عبر بوابة التجزئة إلى درجه مباشرة — بلا مسح",
  en: "The key leaps through the hash gate straight to its drawer — no scanning",
};

