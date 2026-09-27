/* Q5.4 (ADR-0015 D4): extracted from py-operators-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theMachine: string;
  operands: string;
  results: string;
};

export const PY_OPERATORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theMachine: "الآلة",
    operands: "المعاملات",
    results: "النتائج",
  },
  en: {
    theMachine: "the machine",
    operands: "operands",
    results: "results",
  },
};

export const PY_OPERATORS_LOOP_LABELS = {
  ar: "آلة العمليات: معاملان يتدحرجان إليها والتروس تدور فتُقذف النتيجة — جمع فضرب فضلقة صحيحة",
  en: "The operator machine: two operands roll in, the gear turns, the result pops out — plus, times, floor-divide",
};

