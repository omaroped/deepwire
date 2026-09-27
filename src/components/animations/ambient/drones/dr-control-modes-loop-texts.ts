/* Q5.4 (ADR-0015 D4): extracted from dr-control-modes-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_CONTROL_MODES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "ثلاثة مصادر أوامر تتعاقب على الطائرة نفسها: الريموت والمحطة وكرت الأكواد" },
  en: { title: "Three command sources take turns over one aircraft: remote, station, and code board" },
};

