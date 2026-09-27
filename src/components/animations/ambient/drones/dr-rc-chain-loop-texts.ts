/* Q5.4 (ADR-0015 D4): extracted from dr-rc-chain-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
}

export const DR_RC_CHAIN_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "نبضة الأمر تصعد السلسلة من المرسال إلى المحرك وبيانات GPS تعود في المسار المقابل" },
  en: { title: "A command pulse climbs the chain from transmitter to motor as GPS data returns on the lane below" },
};

