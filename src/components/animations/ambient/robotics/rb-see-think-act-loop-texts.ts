/* Q5.4 (ADR-0015 D4): extracted from rb-see-think-act-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  see: string;
  think: string;
  act: string;
  theLoopNever: string;
};

export const RB_SEE_THINK_ACT_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    see: "ارَ",
    think: "فكّر",
    act: "تحرّك",
    theLoopNever: "الحلقة لا تنام أبدًا",
  },
  en: {
    see: "see",
    think: "think",
    act: "act",
    theLoopNever: "the loop never sleeps",
  },
};

export const RB_SEE_THINK_ACT_LOOP_LABELS = {
  ar: "إشارة تدور أبدًا: من العين إلى الحساب إلى المحرك ثم تعود — والعقدة تضيء لحظة وصولها",
  en: "A signal circulates forever — eye to chip to motor and back — each node lighting the instant it arrives",
};

