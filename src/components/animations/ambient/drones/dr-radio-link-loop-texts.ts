/* Q5.4 (ADR-0015 D4): extracted from dr-radio-link-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  air: string;
  ground: string;
  cmd: string;
  data: string;
}

export const DR_RADIO_LINK_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "موجات الراديو تتبادل بين الأرض والطائرة: أوامر تصعد وبيانات تهبط", air: "الطائرة", ground: "محطة الأرض", cmd: "أوامر", data: "بيانات" },
  en: { title: "Radio waves trade between ground and aircraft: commands climb, data descends", air: "aircraft", ground: "ground", cmd: "commands", data: "data" },
};

