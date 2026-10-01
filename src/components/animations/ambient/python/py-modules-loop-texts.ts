/* Q5.4 (ADR-0015 D4): extracted from py-modules-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  program: string;
  importMathSymbols: string;
};

export const PY_MODULES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    program: "البرنامج",
    importMathSymbols: "import math — الأسماء تعبر تحت سقف الوحدة",
  },
  en: {
    program: "program",
    importMathSymbols: "import math — symbols cross namespaced",
  },
};

export const PY_MODULES_LOOP_LABELS = {
  ar: "رموز تُسحب من صندوق الوحدة عبر بوابة import فتستقر في رف البرنامج بأسمائها المميزة الكاملة",
  en: "Symbols pulled from the module crate cross the import gate and settle on the program's shelf under their full namespaced names",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_MODULES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "رموز تتدفق من صندوق الوحدة عبر بوابة import إلى رف البرنامج",
  en: "Symbols flowing from the module crate through the import gate into the program's shelf",
};

