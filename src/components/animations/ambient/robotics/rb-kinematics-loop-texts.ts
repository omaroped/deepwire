/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-kinematics/content.yaml
   (loop: + fk / workspace / why narrations). */
type LoopTexts = {
  ariaTitle: string;
  ringName: string;
  capFk: string;
  capTrace: string;
  capDof: string;
};

export const RB_KINEMATICS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "ذراع ثلاثية المفاصل تتموّج ببطء ويرسم طرفها أثرًا مضيئًا على حلقة نطاق الوصول بينما يثبت عدّاد الدرجات عند ثلاثة",
    ringName: "نطاق الوصول",
    capFk: "الزوايا تدخل، والموضع يخرج",
    capTrace: "الطرف يرسم حلقة الوصول",
    capDof: "كل مفصل يضيف درجة حرية",
  },
  en: {
    ariaTitle:
      "A three-joint arm sways slowly, its tip tracing a glowing arc on the workspace ring while the DOF counter holds at three",
    ringName: "workspace",
    capFk: "angles in, position out",
    capTrace: "the tip paints the reach ring",
    capDof: "every joint adds one degree",
  },
};

export const RB_KINEMATICS_LOOP_LABELS = {
  ar: "ذراع بثلاثة مفاصل تتموّج ببطء بينما يرسم طرفها أثرًا مضيئًا على حلقة نطاق الوصول — وعدّاد درجات الحرية يثبت عند ثلاثة",
  en: "A three-joint arm sways slowly as its tip traces a glowing arc on the workspace ring — the degrees-of-freedom counter holds at three",
};
