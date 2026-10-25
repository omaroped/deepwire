/* (ADR-0015 D4): extracted from py-functions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  working: string;
  frame: string;
  call: string;
  execute: string;
  return: string;
};

export const PY_FUNCTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    working: "يعمل",
    frame: "الإطار",
    call: "نداء",
    execute: "تنفيذ",
    return: "إرجاع",
  },
  en: {
    working: "working",
    frame: "frame",
    call: "call",
    execute: "execute",
    return: "return",
  },
};

export const PY_FUNCTIONS_LOOP_LABELS = {
  ar: "دورة النداء الكاملة: الوسيطة تدخل والإطار المحلي يتوهج والتروس تعمل ثم تخرج النتيجة — وتخمد الآلة",
  en: "The full call cycle: the argument enters, the local frame glows, the gears turn, the result exits — and the machine idles",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_FUNCTIONS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "دورة النداء: الوسيطة تدخل والإطار يتوهج والنتيجة تخرج",
  en: "The call cycle: argument in, frame glows, result out",
};

export const PY_FUNCTIONS_LOOP_X1 = "name = \"سارة\"\n        ";

export const PY_FUNCTIONS_LOOP_X2 = "\"سارة\"\n        ";

export const PY_FUNCTIONS_LOOP_X3 = "\"أهلًا سارة\"\n        ";

/* (D14-py-a) additive: the machine's name + the real body line —
   code tokens, language-neutral, same style as the X slices above. */
export const PY_FUNCTIONS_LOOP_FN = "greet";

export const PY_FUNCTIONS_LOOP_BODY = "return \"أهلًا \" + name";

