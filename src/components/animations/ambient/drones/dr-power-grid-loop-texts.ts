/* Q5.4 (ADR-0015 D4): extracted from dr-power-grid-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_POWER_GRID_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "خط الطاقة ينبض من البطارية عبر PDB إلى فروع ESC الأربعة تباعًا" },
  en: { title: "The power line pulses from battery through PDB to the four ESC branches in turn" },
};

