/* Q5.4 (ADR-0015 D4): extracted from rb-timeline-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  now: string;
  now2: string;
  sixDecadesOne: string;
};

export const RB_TIMELINE_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    now: "اليوم",
    now2: "اليوم",
    sixDecadesOne: "ستة عقود في خط واحد",
  },
  en: {
    now: "now",
    now2: "now",
    sixDecadesOne: "six decades, one line",
  },
};

export const RB_TIMELINE_LOOP_LABELS = {
  ar: "مؤشر يجتاح خط ستة عقود فيضيء كل محطة في موعدها: 1961 ثم 1978 ثم 1999 ثم 2002 ثم اليوم",
  en: "A cursor sweeps the six-decade line, lighting each milestone exactly on arrival: 1961, 1978, 1999, 2002, today",
};

