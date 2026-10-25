/* (ADR-0015 D4): extracted from py-sets-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
export const PY_SETS_LOOP_LABELS = {
  ar: "قائمة المصدر تُمرَّر على المجموعة قيمةً قيمة: النسخة الثانية تصطدم بالبوابة وتُرفض، والمجموعة تحفظ نسخةً واحدة من كل عنصر",
  en: "The source list feeds the set value by value: the second copy hits the gate and is refused — a set keeps one copy of each element",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_SETS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "النسخة الثانية تُرفض عند بوابة المجموعة: العنصر الفريد واحدٌ لا يتكرر",
  en: "The second copy is refused at the set's gate: a unique element never repeats",
};

/* the loop's frame labels — AR truth + EN mirror, picked once per mount */
type PySetsLoopTexts = {
  queue: string;
  attempt: string;
  rejected: string;
  lesson: string;
};

export const PY_SETS_LOOP_TEXTS: Record<"ar" | "en", PySetsLoopTexts> = {
  ar: {
    /* (D14-py-font-3) trimmed to fit the left corridor at the 16 u
       font law (the duplicate's dashed danger ring carries the
       "carries a duplicate" beat visually) */
    queue: "قائمة المصدر",
    attempt: "تحاول الدخول",
    rejected: "رُفضت: موجود من قبل",
    lesson: "المجموعة تحفظ نسخة واحدة من كل عنصر",
  },
  en: {
    /* (D14-py-font-3) EN mirrors of the corridor-fitted labels */
    queue: "the source list",
    attempt: "tries to enter",
    rejected: "already in the set",
    lesson: "a set keeps one copy of each element",
  },
};
