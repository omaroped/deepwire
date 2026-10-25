/* ============================================================
   Rb-safety scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-safety/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only; Latin identifiers (ISO 10218, TS 15066,
   2025, m) stay as literals in the scene.
   ============================================================ */

export interface RbSafetyLabels {
  lang: "ar" | "en";
  warnWord: string;
  stopWord: string;
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — caged: the giant behind the fence */
  dangerChip: string;
  armCap: string;
  workerCap: string;
  cagedNote: string;
  /* step 2 — cobot: the colleague without a fence */
  cobotChip: string;
  cobotNote: string;
  /* step 3 — standards: the certificate goes to the application */
  certTitle: string;
  editionLine: string;
  stampCap: string;
  certChip: string;
  standardsNote: string;
  /* step 4 — sss: coexistence by numbers */
  speedLabel: string;
  spdFast: string;
  spdSlow: string;
  spdStop: string;
  sepLabel: string;
  sssNote: string;
  /* step 5 — ethics: and after safety? */
  qJobs: string;
  qAccount: string;
  qPrivacy: string;
  verdict: string;
}

export const RB_SAFETY_SCENE_LABELS: Record<"ar" | "en", RbSafetyLabels> = {
  ar: {
    lang: "ar",
    warnWord: "تحذير",
    stopWord: "توقف",
    title: "السلامة والتطبيقات والأخلاق",
    s1Hint: "أسرع وأقوى من أي إنسان — والسياج شرط تشغيل لا يقبل النقاش",
    s2Hint: "حدود قوة في المفاصل وتوقف لحظة اللمس — هكذا صار التعاون ممكنًا",
    s3Hint: "ISO 10218 وTS 15066: قيسوا المهمة كاملة في مكانها لا على الورق",
    s4Hint: "سريع في الفراغ، يبطئ عند اقترابكم، ويقف عند الاقتراب الكامل",
    s5Hint: "أسيموف أدب لا هندسة — والسؤال باقٍ: من المسؤول حين تخطئ الآلة؟",
    dangerChip: "خطر — ممنوع الاقتراب",
    armCap: "الذراع الصناعية",
    workerCap: "العامل",
    cagedNote: "أي دخول إلى منطقتها يعني توقفًا فوريًا أو حادثًا",
    cobotChip: "منطقة تعاون",
    cobotNote: "تقترب يدك فيبطئ ثم يقف — زميل متأني لا آلة عمياء",
    certTitle: "شهادة السلامة",
    editionLine: "نسخة 2025: السلامة تُقاس في مكان العمل لا على الورق",
    stampCap: "معتمد",
    certChip: "الشهادة تُمنح للتطبيق كله لا للآلة وحدها",
    standardsNote: "لا يوجد «روبوت آمن» بمعزل عن استعماله",
    speedLabel: "سرعة الروبوت",
    spdFast: "سريع",
    spdSlow: "يبطئ",
    spdStop: "يقف",
    sepLabel: "المسافة عن الروبوت",
    sssNote: "مراقبة السرعة والمسافة: التعايش بالأرقام",
    qJobs: "الوظائف؟",
    qAccount: "المسؤولية؟",
    qPrivacy: "الخصوصية؟",
    verdict: "السلامة صفة للتطبيق كله لا للآلة",
  },
  en: {
    lang: "en",
    warnWord: "warning",
    stopWord: "stop",
    title: "Safety, Applications & Ethics",
    s1Hint: "faster and stronger than any human — the fence is non-negotiable",
    s2Hint: "force limits in the joints, a stop at first touch — collaboration made possible",
    s3Hint: "ISO 10218 & TS 15066: measure the whole task in its place, not on paper",
    s4Hint: "fast in open space, slowing as you approach, stopping at full closeness",
    s5Hint: "Asimov is literature, not engineering — the ethics question stands",
    dangerChip: "danger — keep out",
    armCap: "industrial arm",
    workerCap: "worker",
    cagedNote: "any entry into its zone means an instant stop or an accident",
    cobotChip: "collaborative zone",
    cobotNote: "your hand nears — it slows, then stops: a considerate colleague",
    certTitle: "the safety certificate",
    editionLine: "the 2025 edition: measured in the workplace",
    stampCap: "certified",
    certChip: "the certificate goes to the whole application",
    standardsNote: "there is no safe robot apart from its use",
    speedLabel: "robot speed",
    spdFast: "fast",
    spdSlow: "slowing",
    spdStop: "stopped",
    sepLabel: "separation",
    sssNote: "speed-and-separation monitoring: coexistence by numbers",
    qJobs: "jobs?",
    qAccount: "accountability?",
    qPrivacy: "privacy?",
    verdict: "safety is a property of the application",
  },
};
