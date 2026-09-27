/* Q5.4 (ADR-0015 D4): extracted from rb-laws-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  law2Law: string;
  law2: string;
  law3: string;
  equilibriumOrbit: string;
};

export const RB_LAWS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    law2Law: "القانونان 2 و 3",
    law2: "القانون 2",
    law3: "القانون 3",
    equilibriumOrbit: "مدار التوازن",
  },
  en: {
    law2Law: "Law 2 · Law 3",
    law2: "Law 2",
    law3: "Law 3",
    equilibriumOrbit: "equilibrium orbit",
  },
};

export const RB_LAWS_LOOP_LABELS = {
  ar: "«سبيدي» يدور بلا نهاية حول منطقة الخطر: القانون الثاني يجذبه والثالث يصده، فتوازن القوتان على نصف قطر ثابت",
  en: "Speedy circles the danger zone forever: Law 2 pulls in, Law 3 pushes out — two forces balanced at a fixed radius",
};

