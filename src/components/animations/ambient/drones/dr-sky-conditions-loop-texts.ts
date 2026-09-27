/* Q5.4 (ADR-0015 D4): extracted from dr-sky-conditions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  heat: string;
  density: string;
  thin: string;
  dense: string;
}

export const DR_SKY_CONDITIONS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الشمس تسخّن فتتنفّس كثافة الهواء ويتبعها رفع الجناح", heat: "حرارة", density: "الكثافة", thin: "هواء خفيف — رفع أضعف", dense: "هواء كثيف — رفع أقوى" },
  en: { title: "The sun heats, the air's density breathes, and the wing's lift follows", heat: "heat", density: "density", thin: "thin air — weaker lift", dense: "dense air — stronger lift" },
};

