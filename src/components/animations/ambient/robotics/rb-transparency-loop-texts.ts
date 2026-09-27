/* Q5.4 (ADR-0015 D4): extracted from rb-transparency-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theSameShape: string;
  theChannel: string;
  fast: string;
  stalling: string;
};

export const RB_TRANSPARENCY_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theSameShape: "الشكل نفسه",
    theChannel: "القناة",
    fast: "سريع",
    stalling: "يتعثر",
  },
  en: {
    theSameShape: "the same shape",
    theChannel: "the channel",
    fast: "fast",
    stalling: "stalling",
  },
};

export const RB_TRANSPARENCY_LOOP_LABELS = {
  ar: "استدعاءان متطابقان فوق الحجاب؛ تحته تعبر بايتاتُ البعيد قناةً تعمل ثم تتعثر — وهنا ينكشف الوعد",
  en: "Two identical calls above the veil; beneath it the remote one's bytes cross a channel that works, then stutters — and the promise shows its limits",
};

