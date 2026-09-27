/* Q5.4 (ADR-0015 D4): extracted from dr-types-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  multi: string;
  fixed: string;
  vtol: string;
}

export const DR_TYPES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "عائلات الدرون تتبادل: متعدد المراوح يحوّم، الجناح الثابت ينساب، والعمودي يتحوّل", multi: "متعدد المراوح", fixed: "جناح ثابت", vtol: "VTOL — يتحوّل" },
  en: { title: "Drone families alternate: multirotor hovers, fixed-wing glides, VTOL transforms", multi: "multirotor", fixed: "fixed-wing", vtol: "VTOL — shifts" },
};

