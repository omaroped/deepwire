/* Q5.4 (ADR-0015 D4): extracted from py-oop-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  oneBlueprintMany: string;
};

export const PY_OOP_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    oneBlueprintMany: "مخطط واحد وكائنات كثيرة",
  },
  en: {
    oneBlueprintMany: "one blueprint, many instances",
  },
};

export const PY_OOP_LOOP_LABELS = {
  ar: "المخطط يختم: بطاقة تقف تحت المكبس فتُختم ثم تخرج كائنًا يحمل الاسم والبطارية — واحدة بعد أخرى",
  en: "The blueprint stamps: a card stops under the press, is stamped, and rolls out an object carrying its name and battery — one after another",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_OOP_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "المخطط يختم: كل بطاقة تقف تحت المكبس فتُختم ثم تخرج كائنًا يحمل اسمه",
  en: "The blueprint stamps: each card stops under the press, is stamped, and rolls out a labeled object",
};

