/* ============================================================
   M50 — rb-service scene labels (bilingual contract)
   ============================================================ */

export interface RbServiceLabels {
  title: string;
  /* step 1 — from factory to street */
  s1Hint: string;
  factoryZone: string;
  streetZone: string;
  constrained: string;
  openWorld: string;
  /* step 2 — the home */
  s2Hint: string;
  homeCounter: string;
  homeCounterVal: string;
  bumper: string;
  /* step 3 — the street */
  s3Hint: string;
  starship: string;
  snoonu: string;
  pedestrian: string;
  delivery: string;
  /* step 4 — the OR */
  s4Hint: string;
  surgeon: string;
  consoleUnit: string;
  patientTable: string;
  instruments: string;
  fdaChip: string;
  procedures: string;
  /* step 5 — wherever people are */
  s5Hint: string;
  serviceCurve: string;
  industrialCurve: string;
  domains: string;
}

export const RB_SERVICE_SCENE_LABELS: Record<"ar" | "en", RbServiceLabels> = {
  ar: {
    title: "روبوتات الخدمة",
    s1Hint: "مصنع منضبط بأسواره مقابل شارع مفتوح مفاجآته لا تنتهي",
    factoryZone: "المصنع: محيط منضبط",
    streetZone: "الشارع: عالم مفتوح",
    constrained: "كل شيء متوقع ومقيد",
    openWorld: "المارة والمفاجآت في كل خطوة",
    s2Hint: "البيت — مكنسة ترسم مسارًا متعرجًا وتلمس كل زاوية",
    homeCounter: "روبوتات منزلية مباعة",
    homeCounterVal: "+40 مليون",
    bumper: "العارضة الأمامية تلمس فتنعطف",
    s3Hint: "الشارع — عربة توصيل تتفادى المارة وتسلّم الطلب عند الباب",
    starship: "عربة Starship",
    snoonu: "Snoonu في الدوحة",
    pedestrian: "مارّ",
    delivery: "تسليم عند الباب",
    s4Hint: "غرفة العمليات — يد الجرّاح تُقلَّد داخل الجسم عبر شقوق ملليمترية",
    surgeon: "الجرّاح",
    consoleUnit: "وحدة التحكم",
    patientTable: "طاولة المريض",
    instruments: "أذرع آلية ملليمترية",
    fdaChip: "FDA 2000",
    procedures: "أكثر من 10 ملايين إجراء في 60+ دولة",
    s5Hint: "أينما كان الناس — منحنى الخدمة يتصاعد أسرع من الصناعة",
    serviceCurve: "روبوتات الخدمة",
    industrialCurve: "الروبوتات الصناعية",
    domains: "بيت · مستشفى · فندق · مزرعة · مطار",
  },
  en: {
    title: "Service Robots",
    s1Hint: "a fenced, predictable factory versus an open street of endless surprises",
    factoryZone: "the factory: controlled",
    streetZone: "the street: open world",
    constrained: "everything expected and constrained",
    openWorld: "pedestrians and surprises at every step",
    s2Hint: "the home — a vacuum tracing a zigzag, touching every corner",
    homeCounter: "home robots sold",
    homeCounterVal: "40M+",
    bumper: "the front bumper touches, it turns",
    s3Hint: "the street — a delivery cart dodges pedestrians and hands over at the door",
    starship: "the Starship cart",
    snoonu: "Snoonu in Doha",
    pedestrian: "a pedestrian",
    delivery: "doorstep delivery",
    s4Hint: "the operating room — the surgeon's hand mimicked inside the body through millimeter slits",
    surgeon: "the surgeon",
    consoleUnit: "the console",
    patientTable: "the patient table",
    instruments: "millimeter robotic arms",
    fdaChip: "FDA 2000",
    procedures: "10M+ procedures in 60+ countries",
    s5Hint: "wherever people are — the service curve rises faster than industrial",
    serviceCurve: "service robots",
    industrialCurve: "industrial robots",
    domains: "home · hospital · hotel · farm · airport",
  },
};
