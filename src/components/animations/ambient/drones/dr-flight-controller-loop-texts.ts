/* Q5.4 (ADR-0015 D4): extracted from dr-flight-controller-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_FLIGHT_CONTROLLER_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "حساسات تدور في مدارها حول عقل الطائرة وتنبض بقراءاتها نحوه" },
  en: { title: "Sensors ride their orbit around the flight controller, pulsing readings inward" },
};

