/* Q5.4 (ADR-0015 D4): extracted from rb-perception-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  fusedWorld: string;
  scan: string;
};

export const RB_PERCEPTION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    fusedWorld: "العالم المدمج",
    scan: "مسح",
  },
  en: {
    fusedWorld: "fused world",
    scan: "scan",
  },
};

export const RB_PERCEPTION_LOOP_LABELS = {
  ar: "شعاع استشعار يكنس المشهد يمينًا ويسارًا، فتضيء النقاط حيث يمر، بينما يبقى العالم المدمج ثابتًا يتنفس بهدوء",
  en: "A sensing beam sweeps the scene back and forth, lighting points where it lands, while the fused world holds steady below",
};

