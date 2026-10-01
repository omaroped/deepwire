/* ============================================================
   M54 — rb-localization scene labels (bilingual contract)
   P01-AG05: every visible string lives here — including the
   numeric readouts (encoder spec, GPS accuracy, pose triple) —
   so the .tsx carries geometry only, zero text literals.
   ============================================================ */

export interface RbLocalizationLabels {
  title: string;
  s1Hint: string;
  knownMap: string;
  unknownCorridor: string;
  s2Hint: string;
  encoders: string;
  encoderTick: string;
  encoderAcc: string;
  gate: string;
  odometryTrail: string;
  drift: string;
  s3Hint: string;
  outdoors: string;
  indoors: string;
  roofBlocks: string;
  errorExplodes: string;
  gpsAccuracy: string;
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
  poseReadout: string;
  truthPath: string;
}

export const RB_LOCALIZATION_SCENE_LABELS: Record<"ar" | "en", RbLocalizationLabels> = {
  ar: {
    title: "تحديد الموقع",
    s1Hint: "السؤال الأول: خريطة معروفة فوق، وممر مجهول تحت — أين الروبوت؟",
    knownMap: "الخريطة المعروفة",
    unknownCorridor: "الممر المجهول",
    s2Hint: "العدّ يبدأ من البوابة: مقاييس الدوران تحصي كل دورة — والانحراف يتراكم",
    encoders: "مقاييس الدوران",
    encoderTick: "360° لكل نبضة",
    encoderAcc: "±0.1% / م",
    gate: "البوابة",
    odometryTrail: "مسار العدّ",
    drift: "الانحراف يتراكم",
    s3Hint: "في الهواء الطلق تحدد الأقمار الموضع — والسقف يحجبها داخل المبنى",
    outdoors: "في الهواء الطلق",
    indoors: "داخل المبنى",
    roofBlocks: "السقف يحجب الأقمار",
    errorExplodes: "الخطأ ينفجر",
    gpsAccuracy: "±3 م",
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
    poseReadout: "x 4.2 · y 7.8 · θ 12°",
    truthPath: "المسار الحقيقي",
  },
  en: {
    title: "Localization",
    s1Hint: "the first question: a known map above, an unknown corridor below — where is the robot?",
    knownMap: "the known map",
    unknownCorridor: "the unknown corridor",
    s2Hint: "counting starts at the gate: encoders tally every rotation — and drift accumulates",
    encoders: "the encoders",
    encoderTick: "360° · tick",
    encoderAcc: "±0.1% / m",
    gate: "the gate",
    odometryTrail: "the odometry trail",
    drift: "drift accumulates",
    s3Hint: "outdoors the satellites fix the pose — indoors the roof swallows their signal",
    outdoors: "outdoors",
    indoors: "indoors",
    roofBlocks: "the roof blocks the satellites",
    errorExplodes: "the error explodes",
    gpsAccuracy: "±3 m",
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
    poseReadout: "x 4.2 · y 7.8 · θ 12°",
    truthPath: "the true path",
  },
};
