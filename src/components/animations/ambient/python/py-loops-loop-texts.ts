/* (ADR-0015 D4): extracted from py-loops-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  item: string;
  item2: string;
  output: string;
  oneBeadAt: string;
  printCode: string;
};

export const BEADS = ["تمر", "قهوة", "هيل", "سكر", "زنجبيل"];

export const PY_LOOPS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    item: "العنصر",
    item2: "العنصر:",
    output: "الخرج:",
    oneBeadAt: "حبة واحدة في كل مرة",
    printCode: "print(item)",
  },
  en: {
    item: "item",
    item2: "item:",
    output: "output:",
    oneBeadAt: "one bead at a time",
    printCode: "print(item)",
  },
};

export const PY_LOOPS_LOOP_LABELS = {
  ar: "نافذة الحلقة تمشي على عقد المسبحة حبةً حبة — ولوحة العنصر والمخرجات تتبعانها خطوة بخطوة",
  en: "The loop window walks the bead chain one bead at a time — the item panel and the output console follow it step for step",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_LOOPS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "نافذة الحلقة تمشي حبةً حبة، ولوحة العنصر والخرج تتبعانها بدقة",
  en: "The loop window walking bead by bead; the item panel and output console follow it exactly",
};

