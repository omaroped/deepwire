/* Q5.4 (ADR-0015 D4): extracted from dr-flight-time-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  clock: string;
  safe: string;
  margin: string;
}

export const DR_FLIGHT_TIME_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "بطارية تفرغ وعقرب دقائق يدور", clock: "دقائق", safe: "النصف المضمون", margin: "هامش" },
  en: { title: "A battery draining under a turning minute hand", clock: "minutes", safe: "guaranteed half", margin: "margin" },
};

