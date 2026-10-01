/* Q5.4 (ADR-0015 D4): extracted from py-sets-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const PY_SETS_LOOP_LABELS = {
  ar: "دائرتان تتنفسان: حين تتقاطعان يتوهج العدسة المشتركة (&)، وحين تندمجان يتوهج الاتحاد كله (|)",
  en: "Two circles breathing: when they overlap the shared lens glows (&), when they merge the whole union glows (|)",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_SETS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "مجموعتان تتنفسان: العدسة المشتركة تتوهج للـ & ثم يتوهج الاتحاد كله للـ |",
  en: "Two sets breathing: their shared lens glows for &, then the whole union glows for |",
};

