/* Q5.4 (ADR-0015 D4): extracted from dr-propulsion-choice-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  weight: string;
  thrust: string;
}

export const DR_PROPULSION_CHOICE_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الميزان يستقر على قاعدة الضعف: رفع يوازي ضعف الوزن", weight: "الوزن ≈ 2 كغ", thrust: "الرفع ≈ 4 كغ" },
  en: { title: "The balance settles on the doubling rule: thrust at twice the weight", weight: "weight ≈ 2 kg", thrust: "thrust ≈ 4 kg" },
};

