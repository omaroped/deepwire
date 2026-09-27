/* Q5.4 (ADR-0015 D4): extracted from dr-four-forces-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  lift: string;
  thrust: string;
  weight: string;
  drag: string;
}

export const DR_FOUR_FORCES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "رفع يتنفس فوق جناح في مجرى هواء", lift: "الرفع", thrust: "الدفع", weight: "الوزن", drag: "السحب" },
  en: { title: "A breathing lift over a wing in the airstream", lift: "Lift", thrust: "Thrust", weight: "Weight", drag: "Drag" },
};

