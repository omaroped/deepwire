/* Q5.4 (ADR-0015 D4): extracted from dr-gcs-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  noFly: string;
  home: string;
  mission: string;
}

export const DR_GCS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الطائرة تجري مسارها المخطط حول المنطقة الممنوعة ثم يعيدها RTL إلى نقطة الإقلاع", noFly: "منطقة ممنوعة", home: "الإقلاع", mission: "المسار" },
  en: { title: "The drone rides its planned route around the no-fly zone, then RTL draws it home", noFly: "no-fly", home: "launch", mission: "route" },
};

