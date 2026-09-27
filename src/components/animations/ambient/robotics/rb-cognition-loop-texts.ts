/* Q5.4 (ADR-0015 D4): extracted from rb-cognition-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  thePathLights: string;
};

export const RB_COGNITION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    thePathLights: "يضيء المسار",
  },
  en: {
    thePathLights: "the path lights up",
  },
};

export const RB_COGNITION_LOOP_LABELS = {
  ar: "جبهة A* تتوسع خلية خلية بتوجيه دالة التقدير، وحين تبلغ الهدف يضيء المسار النهائي قطعة قطعة",
  en: "The A* wavefront expands cell by cell, guided by the heuristic; when it reaches the goal the final path lights up in sequence",
};

