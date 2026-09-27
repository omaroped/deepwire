/* Q5.4 (ADR-0015 D4): extracted from dr-build-to-fly-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  power: string;
  prop: string;
  control: string;
  comms: string;
  ready: string;
}

export const DR_BUILD_TO_FLY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الأنظمة تُبنى واحدًا واحدًا ثم تدور المراوح", power: "الطاقة", prop: "الدفع", control: "التحكم", comms: "الاتصال", ready: "جاهزة للإقلاع" },
  en: { title: "Systems light up one by one, then the rotors spin", power: "Power", prop: "Prop", control: "Control", comms: "Comms", ready: "Ready for takeoff" },
};

