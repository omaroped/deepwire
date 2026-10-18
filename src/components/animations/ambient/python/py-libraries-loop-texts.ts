/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/python/concepts/py-libraries/content.yaml (loop + narration:
   pip pulls from the PyPI cloud, the package settles in the project's
   environment, the giants of paragraph 3 name the flying chips). */
type LoopTexts = {
  ariaTitle: string;
  env: string;
  capRequests: string;
  capNumpy: string;
  capPandas: string;
  capSklearn: string;
};

export const PY_LIBRARIES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "pip ينزّل مكتبة كل ربع دورة من سحابة PyPI إلى رف مشروعك: الشريحة تُطير عبر pip وتستقر في فتحة الرف بوميض وتموّج، وشريط التقدّم يمتلئ عبر الدورة ثم يُخفى عند الحدة",
    env: "بيئة المشروع",
    capRequests: "requests: جلب صفحة الويب بسطر واحد",
    capNumpy: "numpy: حسابات الملايين بسرعة المصرَّفات",
    capPandas: "pandas: الجداول مادة مطياعة للتحليل",
    capSklearn: "scikit-learn: تعلّم آلة مبنيّ فوق numpy",
  },
  en: {
    ariaTitle: "pip installs one library per quarter of the cycle from the PyPI cloud onto your project's shelf: the chip flies through pip and settles into its slot with a glow and a ripple while the progress rail fills across the cycle and hides at the seam",
    env: "project env",
    capRequests: "requests: a web page in one line",
    capNumpy: "numpy: math over millions at compiled speed",
    capPandas: "pandas: tables made pliable for analysis",
    capSklearn: "scikit-learn: machine learning built on numpy",
  },
};

export const PY_LIBRARIES_LOOP_LABELS = {
  ar: "حزم تُسحب من سحابة PyPI عبر pip لتستقر داخل بيئة افتراضية معزولة، ثم تُستدعى بـ import",
  en: "A package is pulled from the PyPI cloud via pip to settle inside an isolated virtual environment, then called with import",
};
