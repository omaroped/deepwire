/* Q5.4 (ADR-0015 D4): extracted from dr-battery-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  series: string;
  mah: string;
  c: string;
  s: string;
  capacity: string;
  weight: string;
}

export const DR_BATTERY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "خلايا البطارية تمتلئ وتتنفس بطاقاتها والسعة تجاذب الوزن", series: "توالي · كل خلية 3.7 فولت", mah: "السعة mAh", c: "التفريغ C", s: "الخلايا S", capacity: "سعة أعلى", weight: "وزن أعلى" },
  en: { title: "Battery cells fill in sequence as capacity and weight pull against each other", series: "series · 3.7 V each", mah: "capacity mAh", c: "discharge C", s: "cells S", capacity: "more capacity", weight: "more weight" },
};

