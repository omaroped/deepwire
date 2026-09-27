/* Q5.4 (ADR-0015 D4): extracted from dr-esc-pwm-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_ESC_PWM_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "نبضة PWM يتمدد عرضها فيدور المحرك أسرع" },
  en: { title: "A PWM pulse widening as the motor spins faster" },
};

