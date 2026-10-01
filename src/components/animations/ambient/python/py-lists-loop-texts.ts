/* Q5.4 (ADR-0015 D4): extracted from py-lists-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  state: string;
  growsAndShrinks: string;
};

export const BASE = ["تمر", "قهوة", "هيل"];

export const NEW = "سكر";

export const PY_LISTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    state: "الحالة:",
    growsAndShrinks: "تنمو وتنكمش في مكانها",
  },
  en: {
    state: "state:",
    growsAndShrinks: "grows and shrinks in place",
  },
};

export const PY_LISTS_LOOP_LABELS = {
  ar: "الرف يتنفس: append تزرع خلية جديدة في النهاية و pop ترفعها — والطول يتبع بدقة",
  en: "The shelf breathes: append plants a new cell at the end, pop lifts it off — the length follows exactly",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_LISTS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "الرف يتنفس: خلية تُزرع في النهاية ثم تُرفع — والطول يتبع بدقة",
  en: "The shelf breathing: a cell appends on, then pops off — the length follows exactly",
};

