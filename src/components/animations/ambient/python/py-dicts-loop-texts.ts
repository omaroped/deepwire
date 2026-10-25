/* (ADR-0015 D4): extracted from py-dicts-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */

/* The hash-truth story (Director 08:42): a dict lookup NEVER walks
   its pairs one by one — hash(key) names the bucket and the lookup
   jumps straight to it. The old scan story's words are BANNED from
   this file in both languages — the CI law greps for them here. */
type LoopTexts = {
  theTable: string;
  gate: string;
  bucket: string;
  idea: string;
};

/* the drawn table: slot i holds the pair whose key hashes to i —
   the SAME pairs the pure module derives (SLOTS in dicts-clock.ts,
   djb2 % 3); the CI law pins the two together. y = the row centre
   of bucket i (480×270 stage). */
export const DRAWERS = [
  { y: 109, k: "الاسم", v: '"سارة"' },
  { y: 164, k: "المدينة", v: '"الرياض"' },
  { y: 219, k: "العمر", v: "27" },
];

export const PY_DICTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theTable: "جدول الدلاء",
    gate: "بوابة التجزئة",
    bucket: "الدلو",
    idea: "التجزئة تقفز بمفتاحك إلى دلوّه مباشرة",
  },
  en: {
    theTable: "the bucket table",
    gate: "the hash gate",
    bucket: "bucket",
    idea: "the hash jumps your key straight to its bucket",
  },
};

export const PY_DICTS_LOOP_LABELS = {
  ar: "القاموس يحسب hash مفتاحك فيقفز مباشرة إلى الدلو الذي يحمله فيعيد قيمته",
  en: "The dict hashes your key, jumps straight to its bucket, and the pair answers with its value",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_DICTS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "طلب مفتاح: القاموس يحسب hash المفتاح فيقفز مباشرة إلى دلوّه ثم يعيد القيمة",
  en: "A key is asked: the dict computes its hash, jumps straight to its bucket, and returns the value",
};
