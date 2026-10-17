/* ============================================================
   Rb-safety loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from courses/robotics/concepts/rb-safety/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capCaged: string;
  capCobot: string;
  verdict: string;
};

export const RB_SAFETY_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "لوحتان متقابلتان: ذراع صناعية سريعة خلف سياج مظلّل، وروبوت تعاوني يبطئ حتى يقف عند اقتراب العامل ثم يستأنف — والخلاصة: السلامة صفة للتطبيق",
    capCaged: "خلف السياج: سرعة كاملة دائمًا",
    capCobot: "بلا سياج: يبطئ ثم يستأنف",
    verdict: "السلامة صفة للتطبيق",
  },
  en: {
    ariaTitle:
      "Two facing panels: a fast industrial arm behind a hatched fence, and a cobot slowing to a stop as the worker nears, then resuming — the verdict: safety is a property of the application",
    capCaged: "fenced: full speed, always",
    capCobot: "fenceless: slows, then resumes",
    verdict: "safety is a property of the application",
  },
};

export const RB_SAFETY_LOOP_LABELS = {
  ar: "لوحتان متقابلتان: ذراع صناعية خلف سياجها تعمل بسرعتها الكاملة، وروبوت تعاوني بلا سياج يبطئ كلما اقترب العامل ثم يستأنف — وخلاصة واحدة تشمل الاثنين: السلامة صفة للتطبيق",
  en: "Two facing panels: an industrial arm behind its fence running at full speed, and a fenceless cobot that slows whenever the worker approaches, then resumes — one verdict covers both: safety is a property of the application",
};
