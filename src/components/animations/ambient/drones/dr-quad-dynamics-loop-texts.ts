/* Q5.4 (ADR-0015 D4): extracted from dr-quad-dynamics-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_QUAD_DYNAMICS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "كوادكوبتر يحوم والمراوح تتعاكس" },
  en: { title: "A hovering quad with counter-rotating rotors" },
};

