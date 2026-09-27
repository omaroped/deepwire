/* Q5.4 (ADR-0015 D4): extracted from dr-brushless-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  noContact: string;
}

export const DR_BRUSHLESS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "ملفات الستاتور تشتعل A ثم B ثم C والمغناطيسات تدور بلا تلامس", noContact: "بلا تلامس" },
  en: { title: "Stator coils fire A then B then C as the magnets spin without contact", noContact: "no contact" },
};

