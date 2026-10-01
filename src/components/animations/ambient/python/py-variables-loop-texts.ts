/* Q5.4 (ADR-0015 D4): extracted from py-variables-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const PY_VARIABLES_LOOP_LABELS = {
  ar: "قيمة تُسند إلى الصندوق x ثم تُستبدل، ثم يرتبط الاسم y بالقيمة نفسها",
  en: "A value assigned to box x, replaced, then the name y bound to the same value",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang
   (AR byte-identical to the former PY_VARIABLES_LOOP_T1) */
export const PY_VARIABLES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة",
  en: "values created and replaced inside named variable boxes",
};

