/* ============================================================
   Py-libraries scene labels (bilingual contract)
   AR truth grounded in courses/python/concepts/py-libraries/content.yaml
   (tagline, stdlib paragraph, pip/PyPI paragraph, giants, community).
   ============================================================ */

export interface PyLibrariesLabels {
  varsTitle: string;
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  loneCard: string;
  shouldersTag: string;
  reachCap: string;
  zeroCap: string;
  progCard: string;
  stdlibTag: string;
  batteries: string;
  noInstall: string;
  pypiGloss: string;
  installing: string;
  installed: string;
  depsChip: string;
  localPkgs: string;
  capRequests: string;
  capNumpy: string;
  capPandas: string;
  communityTag: string;
  starsNote: string;
  verdict: string;
}

export const PY_LIBRARIES_SCENE_LABELS: Record<"ar" | "en", PyLibrariesLabels> = {
  ar: {
    title: "المكتبات في بايثون",
    s1Hint: "الوقوف على أكتاف الآخرين: سلّم الأكتاف يصعد بك بأسطر قليلة إلى الرف العالي",
    s2Hint: "البطاريات مرفقة: المكتبة القياسية تنزل مع اللغة نفسها — math و random و datetime",
    s3Hint: "pip ينزّل من المستودع العالمي PyPI: أمر واحد فتصل الحزمة بكل تبعياتها",
    s4Hint: "عمالقة المجتمع: requests و numpy و pandas — كلٌّ منها يختصر عملًا ضخمًا في سطر",
    s5Hint: "مجتمع بايثون كله خلفك: مئات آلاف المكتبات تترابط خلف برنامجك",
    loneCard: "مبرمج وحيد",
    shouldersTag: "على أكتاف العمالقة",
    reachCap: "الرف العالي بأسطر قليلة",
    zeroCap: "نادرًا ما تبدؤون من الصفر — المكتبة شيفرة كتبها آخرون واختبرها ملايين",
    progCard: "برنامجك",
    stdlibTag: "المكتبة القياسية",
    batteries: "البطاريات مرفقة",
    noInstall: "تنزل مع اللغة وتعمل بلا أي تثبيت",
    pypiGloss: "المستودع العالمي",
    installing: "جارٍ التنزيل…",
    installed: "ثُبِّتت!",
    depsChip: "مع كل التبعيات",
    localPkgs: "حزم بيئتك",
    capRequests: "requests تجلب صفحة الويب بسطر واحد",
    capNumpy: "numpy تحسب الملايين بسرعة المصرَّفات",
    capPandas: "pandas تحوّل الجداول إلى مادة للتحليل",
    communityTag: "مجتمع بايثون",
    starsNote: "مئات آلاف المكتبات تنتظر على PyPI",
    verdict: "المجتمع يقف خلفك",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Libraries in Python",
    s1Hint: "Standing on the shoulders of others: the shoulder-staircase lifts you to the high shelf in a few lines",
    s2Hint: "Batteries included: the standard library ships with the language itself — math, random, datetime",
    s3Hint: "pip installs from the global repository PyPI: one command and the package arrives with all its dependencies",
    s4Hint: "The community's giants: requests, numpy, pandas — each crushes huge work into one line",
    s5Hint: "The whole Python community behind you: hundreds of thousands of libraries interlink behind your program",
    loneCard: "a lone coder",
    shouldersTag: "on giants' shoulders",
    reachCap: "the high shelf, in a few lines",
    zeroCap: "you rarely start from zero — a library is code others wrote and millions tested",
    progCard: "your program",
    stdlibTag: "the standard library",
    batteries: "batteries included",
    noInstall: "ships with the language, works with no install",
    pypiGloss: "the global repository",
    installing: "downloading…",
    installed: "installed!",
    depsChip: "with all dependencies",
    localPkgs: "your environment's packages",
    capRequests: "requests fetches a web page in one line",
    capNumpy: "numpy computes millions at compiled speed",
    capPandas: "pandas turns tables into material for analysis",
    communityTag: "the Python community",
    starsNote: "hundreds of thousands of libraries wait on PyPI",
    verdict: "the community stands behind you",
    varsTitle: "variables",
  },
};
