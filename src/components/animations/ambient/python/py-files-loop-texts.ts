/* Q5.4 (ADR-0015 D4): extracted from py-files-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  out: string;
};

export const LINES = ["السطر الأول", "السطر الثاني", "السطر الثالث"];

export const PY_FILES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    out: "الخرج:",
  },
  en: {
    out: "out:",
  },
};

export const PY_FILES_LOOP_LABELS = {
  ar: "رأس القراءة ينزلق سطرًا سطرًا والنص المستهلك يظهر في الأسفل — وفي نهاية الشريط يرجع إلى البداية",
  en: "The read head slides line by line, consumed text appearing below — and at the tape's end it rewinds to the start",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_FILES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "رأس القراءة ينزلق سطرًا سطرًا والنص المستهلك يظهر في الأسفل ثم يعود الشريط إلى البداية",
  en: "The read head sliding line by line, the consumed text appearing below, then the tape rewinds",
};

