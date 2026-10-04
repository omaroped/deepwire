/* Q5.4 (ADR-0015 D4): extracted from rb-scaling-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices).
   W3-P3.1-A: self-contained labels tree (Q5.3/Q5.4 law) — the stale
   `import type { t }` from the catalog is gone; interpolation happens
   in the component via the catalog's t() on these templates. */

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror; nodeStats/hubLinks
   carry {placeholder} interpolation via the catalog t() (D2). */
type LoopTexts = {
  nodeStats: string;
  hubLinks: string;
  meshChokes: string;
  starBreathes: string;
};

export const RB_SCALING_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    nodeStats: "عقد: {n} · وصلات: {links}",
    hubLinks: "المركز: {n} وصلات",
    meshChokes: "الشبكة الكاملة تختنق",
    starBreathes: "النجمة تتنفس",
  },
  en: {
    nodeStats: "{n} nodes · {links} links",
    hubLinks: "hub: {n} links",
    meshChokes: "full mesh chokes",
    starBreathes: "the star breathes",
  },
};

export const RB_SCALING_LOOP_LABELS = {
  ar: "شبكة متشابكة تمتلئ روابطَ حتى تختنق — ثم تهبط عقدة محور فتعيد الجميع نجمةً هادئة",
  en: "A mesh fills with links until it chokes — then a hub lands and turns everyone into a calm star",
};

