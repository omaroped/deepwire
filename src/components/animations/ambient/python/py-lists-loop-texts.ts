/* (ADR-0015 D4): extracted from py-lists-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  state: string;
  growsAndShrinks: string;
};

export const BASE = ["تمر", "قهوة", "هيل"];

export const NEW = "سكر";

/* additive (D14-py-font-2): the two cause chips' code tokens — the
   component renders them by reference (no bare literals in the JSX,
   same law as every other loop label). */
export const PY_LISTS_LOOP_APPEND = "append";
export const PY_LISTS_LOOP_POP = "pop";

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

/* additive (D14-py-h): the mutation beats' captions for the loop
   evidence strip (docs/evidence/D) — one per 3 s of the 24 s
   cycle, AR truth + EN mirror. The loop itself tells the beats
   with code tokens (append / pop / len readout), so these ride
   the strip generator, not the component. Times mirror
   src/lib/python/lists-clock.ts (restIntro 0, append cause 2.5,
   land 4.5, grown rest, pop cause 11, lift 15, reset rest). */
export const PY_LISTS_LOOP_BEATS: { at: number; ar: string; en: string }[] = [
  { at: 0, ar: "الرف يبدأ بثلاث خلايا مفهرسة", en: "the shelf starts at three indexed cells" },
  { at: 3, ar: "append يستعد لزرع خلية في النهاية", en: "append is about to plant a cell at the end" },
  { at: 6, ar: "هبطت الخلية في الفهرس 3 والطول 4", en: "the cell landed at index 3, len is 4" },
  { at: 9, ar: "القائمة كلها ترتاح وقد كبرت", en: "the grown list rests" },
  { at: 12, ar: "pop يحضّر لرفع الخلية الأخيرة", en: "pop readies to lift the last cell" },
  { at: 15, ar: "ارتفت الخلية وعاد الطول 3", en: "the cell lifted off, len is back to 3" },
  { at: 18, ar: "الرف في حالته الأولى", en: "the shelf rests at its initial state" },
  { at: 21, ar: "النهاية تطابق البداية", en: "the end matches the beginning" },
];

