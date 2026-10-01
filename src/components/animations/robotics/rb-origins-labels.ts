/* Q5.4 (ADR-0015 D4): extracted from rb-origins-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* ---------- labels ---------- */

export interface RbOriginsLabels {
  title: string;
  wordMeaning: string;
  wordOrigin: string;
  wordOriginText: string;
  fictionHint: string;
  ev1920: string;
  ev1942: string;
  ev1950: string;
  ev1956: string;
  pillarSense: string;
  pillarSenseText: string;
  pillarThink: string;
  pillarThinkText: string;
  pillarAct: string;
  pillarActText: string;
  definitionHint: string;
  definitionTitle: string;
  definitionText: string;
  countsHint: string;
  notRobots: string;
  robots: string;
  itemWasher: string;
  itemWasherWhy: string;
  itemElevator: string;
  itemElevatorWhy: string;
  itemArm: string;
  itemArmWhy: string;
  itemVacuum: string;
  itemVacuumWhy: string;
  span41: string;
  fictionCaption: string;
  unimateCaption: string;
  realityHint: string;
}

export const RB_ORIGINS_SCENE_LABELS: Record<"ar" | "en", RbOriginsLabels> = {
  ar: {
    title: "ما هو الروبوت؟",
    wordMeaning: "«العمل القسري» — من التشيكية القديمة",
    wordOrigin: "من أين جاءت الكلمة؟",
    wordOriginText: "من مسرحية R.U.R. للكاتب التشيكي كارل تشابيك عام 1920؛ اقترحها أخيه يوزف.",
    fictionHint: "ثلاثة عقود من الخيال سبقت أول آلة حقيقية",
    ev1920: "مسرحية R.U.R. تُقدِّم كلمة «روبوت» للعالم",
    ev1942: "أسيموف يصوغ القوانين الثلاثة للروبوتات",
    ev1950: "أدب الخيال العلمي يزدهر بالآلات البشرية (Android)",
    ev1956: "مؤتمر دارتموث يولِّد مصطلح «الذكاء الاصطناعي»",
    pillarSense: "يُحِسّ",
    pillarSenseText: "مستشعرات تقرأ العالم: كاميرات، مفاوضات، ليزر",
    pillarThink: "يُفكِّر",
    pillarThinkText: "حساب يفسر ما حسّ به ويقرر الخطوة التالية",
    pillarAct: "يتحرَّك",
    pillarActText: "مشغِّلات تنفذ القرار في العالم الفيزيائي",
    definitionHint: "الروبوت = آلة تُحِسّ وتُفكِّر وتتحرَّك — الثلاثة معًا",
    definitionTitle: "التعريف العملي",
    definitionText: "معالج متعدد الأغراض قابل لإعادة البرمجة، يتحرك ويؤثر في محيطه.",
    countsHint: "حركة بلا إحساس، وإحساس بلا قرار — تبقى آلة أداة فقط",
    notRobots: "ليست روبوتات",
    robots: "روبوتات",
    itemWasher: "الغسالة",
    itemWasherWhy: "تتحرك لكنها لا تحسّ بمحيطها ولا تقرر — برنامج ثابت فقط",
    itemElevator: "المصعد",
    itemElevatorWhy: "يستشعر الأزرار لكنه لا يعيد برمجة سلوكه وفق الموقف",
    itemArm: "الذراع الصناعية",
    itemArmWhy: "تحسّ بالمفاصل، تفكر بالمسار، وتتحرك بدقة",
    itemVacuum: "مكنسة الروبوت",
    itemVacuumWhy: "خرائط الغرفة، تقرر المسار، وتتفادى العوائق",
    span41: "41 عامًا",
    fictionCaption: "براغ · 1920",
    unimateCaption: "يونيميت · 1961",
    realityHint: "من مسرحية براغ إلى خط إنتاج في نيوجيرسي — الفكرة انتظرت التقنية",
  },
  en: {
    title: "What is a Robot?",
    wordMeaning: "\"forced labor\" — from old Czech",
    wordOrigin: "Where did the word come from?",
    wordOriginText: "From Karel Čapek's 1920 play R.U.R.; his brother Josef coined it.",
    fictionHint: "Three decades of fiction preceded the first real machine",
    ev1920: "R.U.R. introduces the word \"robot\" to the world",
    ev1942: "Asimov formulates the Three Laws of Robotics",
    ev1950: "Science fiction flourishes with androids",
    ev1956: "The Dartmouth workshop coins \"artificial intelligence\"",
    pillarSense: "SENSE",
    pillarSenseText: "Sensors reading the world: cameras, encoders, lasers",
    pillarThink: "THINK",
    pillarThinkText: "Computation interpreting what was sensed and deciding the next step",
    pillarAct: "ACT",
    pillarActText: "Actuators executing the decision in the physical world",
    definitionHint: "A robot = a machine that senses, thinks and acts — all three",
    definitionTitle: "The working definition",
    definitionText: "A reprogrammable, multifunctional manipulator that moves and affects its environment.",
    countsHint: "Motion without sensing, sensing without deciding — still just a tool",
    notRobots: "Not robots",
    robots: "Robots",
    itemWasher: "Washing machine",
    itemWasherWhy: "It moves but neither senses its environment nor decides — fixed program",
    itemElevator: "Elevator",
    itemElevatorWhy: "It senses buttons but never reprograms its behavior per situation",
    itemArm: "Industrial arm",
    itemArmWhy: "Senses its joints, thinks about paths, moves precisely",
    itemVacuum: "Robot vacuum",
    itemVacuumWhy: "Maps the room, plans a route, avoids obstacles",
    span41: "41 years",
    fictionCaption: "Prague · 1920",
    unimateCaption: "Unimate · 1961",
    realityHint: "From a Prague stage to a New Jersey production line — the idea waited for the technology",
  },
};

