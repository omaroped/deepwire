/* (ADR-0015 D4): extracted from py-operators-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theMachine: string;
  operands: string;
  results: string;
  cycle: string;
  /* the font-law two-row split of `cycle` (D14-py-font-4): at 16 u the
     74-char EN sentence cannot sit on one 480 stage row, so it rides
     two additive keys — A + " " + B is the verbatim original in both
     locales; the inherited `cycle` key stays (additive-only contract). */
  cycleA: string;
  cycleB: string;
};

export const PY_OPERATORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theMachine: "الآلة",
    operands: "المعاملات",
    results: "النتائج",
    cycle: "معاملان يدخلان الآلة فتخرج النتيجة، ثم تبدأ من جديد",
    cycleA: "معاملان يدخلان الآلة",
    cycleB: "فتخرج النتيجة، ثم تبدأ من جديد",
  },
  en: {
    theMachine: "the machine",
    operands: "operands",
    results: "results",
    cycle: "two operands enter the machine, the result comes out — then it starts over",
    cycleA: "two operands enter the machine,",
    cycleB: "the result comes out — then it starts over",
  },
};

export const PY_OPERATORS_LOOP_LABELS = {
  ar: "آلة العمليات: معاملان يتدحرجان إليها والتروس تدور فتُقذف النتيجة — جمع فضرب فضلقة صحيحة",
  en: "The operator machine: two operands roll in, the gear turns, the result pops out — plus, times, floor-divide",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_OPERATORS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "آلة العمليات: معاملات تتدحرج إليها والترس يدور فتخرج النتائج",
  en: "The operator machine: operands roll in, the gear turns, results pop out",
};

