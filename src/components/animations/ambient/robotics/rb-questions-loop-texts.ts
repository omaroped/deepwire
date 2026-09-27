/* Q5.4 (ADR-0015 D4): extracted from rb-questions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  oneCycleThree: string;
};

export const RB_QUESTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    oneCycleThree: "دورة واحدة وثلاثة أسئلة",
  },
  en: {
    oneCycleThree: "one cycle, three questions",
  },
};

export const RB_QUESTIONS_LOOP_LABELS = {
  ar: "روبوت يدور على حلقة الأسئلة الثلاثة: أين أنا؟ ثم ماذا حولي؟ ثم ماذا أفعل؟ — ثم تعيد الدورة نفسها",
  en: "A robot rides the ring of three questions — where am I? what is around me? what next? — then the cycle begins again",
};

export const RB_QUESTIONS_STATIONS = [
  { ang: 0, ar: "أين أنا؟", en: "where?", color: "var(--net-cyan)", kind: "pin" },
  { ang: 120, ar: "ماذا أفعل؟", en: "what next?", color: "var(--net-violet)", kind: "path" },
  { ang: 240, ar: "ماذا حولي؟", en: "around?", color: "var(--net-green)", kind: "radar" },
];
