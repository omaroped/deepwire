/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/python/concepts/py-libraries/content.yaml (loop +
   narration: the need names itself, pip pulls the ready package from the
   PyPI cloud into the project's environment, then import + one call line
   put the tested machinery to work — the running example is requests).
   The code lines are language-neutral Latin tokens (same in ar and en);
   only the prose captions localize. */
type LoopTexts = {
  cloudLbl: string;
  pipLbl: string;
  libName: string;
  env: string;
  needLine: string;
  importLine: string;
  callLine: string;
  answerLine: string;
  capNeed: string;
  capCall: string;
  idea: string;
};

export const PY_LIBRARIES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    cloudLbl: "PyPI",
    pipLbl: "pip",
    libName: "requests",
    env: "البيئة",
    needLine: "r = ?(url)",
    importLine: "import requests",
    callLine: "r = requests.get(url)",
    answerLine: "<Response [200]>",
    capNeed: "حاجة البرنامج تظهر والحل جاهز على PyPI",
    capCall: "سطر واحد يستدعي المكتبة فيأتي الجواب",
    idea: "لا تعِد بناء ما حلّته المكتبة",
  },
  en: {
    cloudLbl: "PyPI",
    pipLbl: "pip",
    libName: "requests",
    env: "project env",
    needLine: "r = ?(url)",
    importLine: "import requests",
    callLine: "r = requests.get(url)",
    answerLine: "<Response [200]>",
    capNeed: "the program's need appears — the fix waits on PyPI",
    capCall: "one line calls the library and the answer lands",
    idea: "never rebuild what the library already solved",
  },
};

export const PY_LIBRARIES_LOOP_LABELS = {
  ar: "حزم تُسحب من سحابة PyPI عبر pip لتستقر داخل بيئة افتراضية معزولة، ثم تُستدعى بـ import",
  en: "A package is pulled from the PyPI cloud via pip to settle inside an isolated virtual environment, then called with import",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_LIBRARIES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "حاجة تظهر في البرنامج، فتُسحب الحزمة الجاهزة من سحابة PyPI عبر pip إلى بيئة المشروع، ثم يستدعيها سطر واحد ويأتي الجواب — والدورة تُغلق بلا قفزة",
  en: "A need appears in the program; the ready package is pulled from the PyPI cloud through pip into the project's environment; one line calls it and the answer lands — the cycle closes without a jump",
};
