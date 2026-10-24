/* ============================================================
   Rb-localization scene labels (bilingual contract) — D6 rebuild.
   AR truth grounded in courses/robotics/concepts/rb-localization/content.yaml
   (the 6-c rewrite: start/move/sense/resample/repeat). Every visible
   string on the guided stage lives here — the .tsx carries geometry
   only. Numeric readouts are templates: the scene fills {n}/{e}/{r}
   from the scenario run at render (never hardcoded numbers).

   Digit convention (the scene follows the rb-kit, not the content
   corpus): stage numbers pass through kit fmtLen / arDigits, so AR
   renders Arabic-Indic digits and EN Latin ones — never mixed inside
   one label. The fixed ٦٠٪ / 60 % in fixChip is the DEFINITION of
   r60 (radiusAround(resampled, 0.6)), not a measured value.
   ============================================================ */

export interface RbLocalizationLabels {
  title: string;
  /* the labels tree knows its own language — the kit formatters need it */
  lang: "ar" | "en";
  /* step 1 — where am I? the true pose hides behind the question */
  s1Hint: string;
  qChip: string;
  /** "{n}" = the particle count, from G.uniform.length */
  hypChip: string;
  /* step 2 — move: the same leg + noise, the cloud spreads */
  s2Hint: string;
  motionNote: string;
  motionNoteBody: string;
  /* step 3 — sense: landmark ranges weigh the hypotheses */
  s3Hint: string;
  senseChip: string;
  /* step 4 — resample: heavy copied, faint dropped, the fix lands */
  s4Hint: string;
  /** "{e}" = the filter's error after resampling, "{r}" = the 60 % radius */
  fixChip: string;
  /* step 5 — repeat: four move-sense-resample cycles */
  s5Hint: string;
  /** the mini error plot's title — the unit lives in the title lane (D4 law) */
  plotTitle: string;
  amclCaption: string;
}

export const RB_LOCALIZATION_SCENE_LABELS: Record<"ar" | "en", RbLocalizationLabels> = {
  ar: {
    lang: "ar",
    title: "تحديد الموقع",
    s1Hint: "يعرف الخريطة، ولا يعرف مكانه",
    qChip: "؟",
    hypChip: "{n} فرضية",
    s2Hint: "الخطوة نفسها تُطبَّق على كل الفرضيات",
    motionNote: "الحركة نفسها",
    motionNoteBody: "كل الجسيمات تطبق الخطوة نفسها مع ضوضاء العجلات، فتتسع السحابة",
    s3Hint: "قياس المسافات إلى المعالم يُوزِن الفرضيات",
    senseChip: "المتوافق يضيء",
    s4Hint: "الثقيل يُنسخ، والخافت يزول",
    fixChip: "الخطأ {e} · ٦٠٪ ضمن {r}",
    s5Hint: "الحركة تُوسّع، والرصد يُضيّق — أربع دورات",
    plotTitle: "خطأ التقدير (م)",
    amclCaption: "في الواقع: عقدة AMCL في حزمة nav2 بنظام ROS",
  },
  en: {
    lang: "en",
    title: "Localization",
    s1Hint: "it knows the map — not where it is",
    qChip: "?",
    hypChip: "{n} hypotheses",
    s2Hint: "one step, applied to every hypothesis",
    motionNote: "the same motion",
    motionNoteBody: "every particle applies the same step plus wheel noise — the cloud spreads",
    s3Hint: "ranging the landmarks weighs the hypotheses",
    senseChip: "agreement glows",
    s4Hint: "the heavy are copied, the faint vanish",
    fixChip: "error {e} · 60% within {r}",
    s5Hint: "motion widens, sensing narrows — four cycles",
    plotTitle: "estimate error (m)",
    amclCaption: "in real life: AMCL in ROS's nav2 stack",
  },
};
