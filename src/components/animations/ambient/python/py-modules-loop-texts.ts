/* (ADR-0015 D4): extracted from py-modules-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  program: string;
  importMathSymbols: string;
  /* (D14-py-i) additive: the static caption of the rebuilt 24 s cycle —
     import is the cause, one call is the payoff */
  cycle: string;
};

export const PY_MODULES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    program: "البرنامج",
    importMathSymbols: "import math — الأسماء تعبر تحت سقف الوحدة",
    cycle: "استيرادٌ يجلب الأسماء، ونداءٌ واحد يُعيد النتيجة",
  },
  en: {
    program: "program",
    importMathSymbols: "import math — symbols cross namespaced",
    cycle: "import fetches the names; one call returns the result",
  },
};

export const PY_MODULES_LOOP_LABELS = {
  ar: "دورة الاستيراد الكاملة: import تجلب الأسماء عبر البوابة إلى رف البرنامج، ثم النداء يعيد النتيجة وتخمد الدورة",
  en: "The full import cycle: import fetches the names through the gate onto the program's shelf, then the call returns the result and the cycle idles",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_MODULES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "من الاستيراد إلى النتيجة: الأسماء تعبر البوابة والنداء يعيد 4.0",
  en: "From import to result: names cross the gate, the call returns 4.0",
};

/* (D14-py-i) additive: the loop's code tokens — language-neutral,
   same style as py-functions-loop-texts' FN/BODY slices. */
export const PY_MODULES_LOOP_MODULE = "math";

export const PY_MODULES_LOOP_GATE = "import";

export const PY_MODULES_LOOP_SYMBOLS = ["pi", "sqrt()", "floor()"];

/* the landed namespace names — the full dotted path the program owns */
export const PY_MODULES_LOOP_NAMES = ["math.pi", "math.sqrt", "math.floor"];

/* the program's two written lines + the returned value */
export const PY_MODULES_LOOP_STMT = "import math";

export const PY_MODULES_LOOP_CALL = "math.sqrt(16)";

export const PY_MODULES_LOOP_RES = "4.0";
