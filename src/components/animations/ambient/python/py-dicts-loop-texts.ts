/* (ADR-0015 D4): extracted from py-dicts-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theCabinet: string;
  gate: string;
  idea: string;
};

/* the cabinet: three drawers on the right */
export const DRAWERS = [
  { y: 90, k: "الاسم", v: '"سارة"' },
  { y: 148, k: "المدينة", v: '"الرياض"' },
  { y: 206, k: "العمر", v: "27" },
];

export const PY_DICTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theCabinet: "الخزانة",
    gate: "بوابة المقارنة",
    idea: "يقارن مفتاحك بكل مفتاح بالترتيب حتى أول تطابق",
  },
  en: {
    theCabinet: "the cabinet",
    gate: "the lookup gate",
    idea: "keys compared in order — it stops at the first match",
  },
};

export const PY_DICTS_LOOP_LABELS = {
  ar: "المقارنة تمشي على الأزواج بالترتيب، وعند أول تطابق يعود الزوج بقيمته",
  en: "The comparison walks the pairs in order — at the first match the pair answers with its value",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_DICTS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "طلب مفتاح: يقارن القاموس أزواجه بالترتيب حتى أول تطابق ثم يعيد القيمة",
  en: "A key is asked: the dict compares its pairs in order to the first match, then returns the value",
};
