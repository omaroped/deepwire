/* ============================================================
   M54 — rb-localization scene labels (bilingual contract)
   ============================================================ */

export interface RbLocalizationLabels {
  title: string;
  s1Hint: string;
  knownMap: string;
  unknownCorridor: string;
  s2Hint: string;
  encoders: string;
  odometryTrail: string;
  drift: string;
  s3Hint: string;
  outdoors: string;
  indoors: string;
  roofBlocks: string;
  errorExplodes: string;
  s4Hint: string;
  motionScatters: string;
  sensingWeighs: string;
  hypotheses: string;
  s5Hint: string;
  amclChip: string;
  mapIn: string;
  scanIn: string;
  poseOut: string;
  liveEstimate: string;
}

export const RB_LOCALIZATION_SCENE_LABELS: Record<"ar" | "en", RbLocalizationLabels> = {
  ar: {
    title: "تحديد الموقع",
    s1Hint: "السؤال الأول: خريطة معروفة فوق، وممر مجهول تحت — أين الروبوت؟",
    knownMap: "الخريطة المعروفة",
    unknownCorridor: "الممر المجهول",
    s2Hint: "العدّ يبدأ من البوابة: مقاييس الدوران تحصي كل دورة — والانحراف يتراكم",
    encoders: "مقاييس الدوران",
    odometryTrail: "مسار العدّ",
    drift: "الانحراف يتراكم",
    s3Hint: "في الهواء الطلق تحدد الأقمار الموضع — والسقف يحجبها داخل المبنى",
    outdoors: "في الهواء الطلق",
    indoors: "داخل المبنى",
    roofBlocks: "السقف يحجب الأقمار",
    errorExplodes: "الخطأ ينفجر",
    s4Hint: "سحابة الجسيمات: الحركة تبعثرها، والمسح يزنها — فتتقارب نحو الحقيقة",
    motionScatters: "الحركة تبعثر",
    sensingWeighs: "المسح يزن ويقرب",
    hypotheses: "فرضيات الموضع",
    s5Hint: "عقدة AMCL: تدخل الخريطة والمسح، ويخرج تقدير الموضع الحي",
    amclChip: "AMCL",
    mapIn: "الخريطة",
    scanIn: "مسح الليزر",
    poseOut: "تقدير الموضع",
    liveEstimate: "التقدير الحي",
  },
  en: {
    title: "Localization",
    s1Hint: "the first question: a known map above, an unknown corridor below — where is the robot?",
    knownMap: "the known map",
    unknownCorridor: "the unknown corridor",
    s2Hint: "counting starts at the gate: encoders tally every rotation — and drift accumulates",
    encoders: "the encoders",
    odometryTrail: "the odometry trail",
    drift: "drift accumulates",
    s3Hint: "outdoors the satellites fix the pose — indoors the roof swallows their signal",
    outdoors: "outdoors",
    indoors: "indoors",
    roofBlocks: "the roof blocks the satellites",
    errorExplodes: "the error explodes",
    s4Hint: "the particle cloud: motion scatters it, sensing weighs it — it converges on the truth",
    motionScatters: "motion scatters",
    sensingWeighs: "sensing weighs and pulls",
    hypotheses: "pose hypotheses",
    s5Hint: "the AMCL node: map and scans flow in — a live pose estimate flows out",
    amclChip: "AMCL",
    mapIn: "the map",
    scanIn: "the laser scan",
    poseOut: "the pose estimate",
    liveEstimate: "the live estimate",
  },
};
