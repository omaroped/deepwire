/* Q5.4 (ADR-0015 D4): extracted from dr-anatomy-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
interface LoopLabels {
  title: string;
  frame: string;
  prop: string;
  power: string;
  control: string;
  comms: string;
  whole: string;
}

export const DR_ANATOMY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "أنظمة الطائرة الخمسة تضيء حول هيكلها واحدًا واحدًا", frame: "الهيكل", prop: "الدفع", power: "الطاقة", control: "التحكم", comms: "الاتصال", whole: "الطائرة كاملة" },
  en: { title: "The five aircraft systems lighting around the airframe, one by one", frame: "Frame", prop: "Propulsion", power: "Power", control: "Control", comms: "Comms", whole: "The whole aircraft" },
};

