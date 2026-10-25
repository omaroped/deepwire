/* (ADR-0015 D4): extracted from py-tuples-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  pack: string;
  frozen: string;
  unpack: string;
  packFreezeUnpack: string;
};

/* the loop's data (D14-py-b rebuild): the values and the binding
   names are code tokens — Latin by convention, rendered by
   reference so the component carries no literals at all. */
export const TUPLE_VALS = ["10", "20", "30"];
export const TUPLE_NAMES = ["x", "y", "z"];

export const PY_TUPLES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    pack: "تعبئة",
    frozen: "مجمّد",
    unpack: "تفريغ",
    packFreezeUnpack: "تعبئة · تجميد · تفريغ",
  },
  en: {
    pack: "pack",
    frozen: "frozen",
    unpack: "unpack",
    packFreezeUnpack: "pack → freeze → unpack",
  },
};

export const PY_TUPLES_LOOP_LABELS = {
  ar: "القيم تُعبَّأ في الصف فيتجمّد بقوسيه وقفلته الجليدية ثم تُفرَّغ على الأسماء — وتدور الدورة",
  en: "Values pack into the tuple, it freezes behind its parentheses and ice lock, then unpacks onto names — round and round",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_TUPLES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "القيم تُعبَّأ في الصف فيتجمّد ثم تُفرَّغ على الأسماء — بلا توقف",
  en: "Values pack into the tuple, the tuple freezes, then unpacks onto names — forever",
};

