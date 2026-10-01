/* ============================================================
   M47 — rb-laws scene labels (bilingual contract)
   ============================================================ */

export interface RbLawsLabels {
  title: string;
  /* step 1 — the story before the machine */
  storyHint: string;
  magazine: string;
  magazineTitle: string;
  coverDate: string;
  openPage: string;
  storyTitle: string;
  author: string;
  dateGlow: string;
  /* step 2 — the ladder of priorities */
  ladderHint: string;
  law1: string;
  law1Text: string;
  law2: string;
  law2Text: string;
  law3: string;
  law3Text: string;
  cascade: string;
  /* step 3 — Speedy's loophole */
  loopholeHint: string;
  speedy: string;
  selenium: string;
  dangerZone: string;
  law2Title: string;
  law2Pull: string;
  law3Title: string;
  law3Push: string;
  balance: string;
  /* step 4 — the arm reads no constitutions */
  realityHint: string;
  fence: string;
  separation: string;
  estop: string;
  isoChip: string;
  noConscience: string;
  /* step 5 — safety by engineering */
  cobotHint: string;
  worker: string;
  cobot: string;
  forceGauge: string;
  limit: string;
  measuredN: string;
  isoTs: string;
  engineered: string;
}

export const RB_LAWS_SCENE_LABELS: Record<"ar" | "en", RbLawsLabels> = {
  ar: {
    title: "القوانين الثلاثة للروبوتات",
    storyHint: "قبل أي روبوت حقيقي بعشرين عامًا — وُلدت القوانين على ورق مجلة",
    magazine: "غلاف المجلة",
    magazineTitle: "Astounding",
    coverDate: "مارس 1942",
    openPage: "الصفحة المفتوحة",
    storyTitle: "Runaround",
    author: "Isaac Asimov",
    dateGlow: "التاريخ يتوهج",
    ladderHint: "سلّم أسبقيات صارم: كل قانون يستسلم لما قبله",
    law1: "القانون الأول",
    law1Text: "لا يُؤذي الروبوت إنسانًا، ولا يتقاعس عن حمايته من الأذى",
    law2: "القانون الثاني",
    law2Text: "يُطيع الروبوت أوامر الإنسان، إلا حيث تعارض القانون الأول",
    law3: "القانون الثالث",
    law3Text: "يحمي الروبوت وجوده، إلا حيث يتعارض ذلك مع القانونين الأولين",
    cascade: "الأعلى دائمًا يغلِب",
    loopholeHint: "قوتان متعاكستان على المسافة نفسها — فيدور «سبيدي» بلا نهاية",
    speedy: "سبيدي",
    selenium: "هدف السيلينيوم",
    dangerZone: "منطقة الخطر",
    law2Title: "القانون الثاني",
    law2Pull: "أمرٌ متراخٍ يجذبه إلى الداخل",
    law3Title: "القانون الثالث",
    law3Push: "الخطر يدفعه إلى الخارج",
    balance: "توازن على نصف قطر ثابت",
    realityHint: "الذراع الفولاذية لا تملك ضميرًا — فالسلامة سياج ومسافة وزر",
    fence: "سياج السلامة",
    separation: "مسافة الفصل",
    estop: "إيقاف طوارئ",
    isoChip: "ISO 10218",
    noConscience: "لا يُبرمَج القانون الأول — يُفرَض هندسيًا",
    cobotHint: "الذراع التعاونية: مستشعرات قوة تقيس كل لمسة",
    worker: "العاملة",
    cobot: "ذراع تعاونية",
    forceGauge: "مقياس القوة",
    limit: "الحد الأقصى",
    measuredN: "المقاسة الآن · 42 N",
    isoTs: "ISO/TS 15066",
    engineered: "السلامة هندسة تُبنى داخل الآلة، لا قانون يُتلى عليها",
  },
  en: {
    title: "The Three Laws of Robotics",
    storyHint: "Twenty years before any real robot — the laws were born on pulp paper",
    magazine: "the magazine cover",
    magazineTitle: "Astounding",
    coverDate: "MARCH 1942",
    openPage: "the open page",
    storyTitle: "Runaround",
    author: "Isaac Asimov",
    dateGlow: "the date glows",
    ladderHint: "a strict priority ladder: each law yields to the one above",
    law1: "The First Law",
    law1Text: "A robot may not injure a human, nor through inaction allow harm",
    law2: "The Second Law",
    law2Text: "A robot must obey orders, except where they conflict with the First",
    law3: "The Third Law",
    law3Text: "A robot must protect itself, except where this conflicts with the First or Second",
    cascade: "the higher always prevails",
    loopholeHint: "two opposing forces at the same distance — so Speedy circles forever",
    speedy: "Speedy",
    selenium: "the selenium target",
    dangerZone: "danger zone",
    law2Title: "The Second Law",
    law2Pull: "a weak order pulls it inward",
    law3Title: "The Third Law",
    law3Push: "the hazard pushes it outward",
    balance: "equilibrium at a fixed radius",
    realityHint: "the steel arm has no conscience — safety is a fence, a distance, a button",
    fence: "safety fence",
    separation: "separation distance",
    estop: "EMERGENCY STOP",
    isoChip: "ISO 10218",
    noConscience: "the First Law is never programmed — it is imposed by engineering",
    cobotHint: "the collaborative arm: force sensors measure every touch",
    worker: "the worker",
    cobot: "collaborative arm",
    forceGauge: "force gauge",
    limit: "the limit",
    measuredN: "measured now · 42 N",
    isoTs: "ISO/TS 15066",
    engineered: "Safety is engineering built into the machine — not a law recited to it",
  },
};
