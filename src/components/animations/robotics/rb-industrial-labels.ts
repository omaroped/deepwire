/* Q5.4 (ADR-0015 D4): extracted from rb-industrial-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* ---------- labels ---------- */

export interface RbIndustrialLabels {
  title: string;
  dieCast: string;
  dieCastNote: string;
  output: string;
  contextTitle: string;
  contextText: string;
  contextHint: string;
  chainTitle: string;
  chain1: string;
  chain2: string;
  chain3: string;
  anatomyHint: string;
  phaseLabel: string;
  phaseHome: string;
  phaseReach: string;
  phaseGrip: string;
  phaseSwing: string;
  phaseRelease: string;
  cycleHint: string;
  statRepeatability: string;
  statUptime: string;
  statSafety: string;
  statInjuriesUnit: string;
  whyHint: string;
  impactTitle: string;
  impact1: string;
  impact2: string;
  impact3: string;
  adoptionAxis: string;
  impactHint: string;
}

export const RB_INDUSTRIAL_SCENE_LABELS: Record<"ar" | "en", RbIndustrialLabels> = {
  ar: {
    title: "الروبوت الصناعي — Unimate",
    dieCast: "ماكينة السباكة",
    dieCastNote: "مهمة خطيرة",
    output: "حزام الإخراج",
    contextTitle: "خط الإنتاج، 1961",
    contextText: "مصنع Ternstedt التابع لجنرال موتورز: أول ذراع صناعية تعمل بين البشر على خط حقيقي.",
    contextHint: "الذراع تنقل قطعًا معدنية ساخنة من ماكينة السباكة إلى حزام الإخراج",
    chainTitle: "سلسلة الحركة",
    chain1: "1 الكتف θ1 — يلف الذراع كلها",
    chain2: "2 المرفق θ2 — يمدّ الوصول ويقرّبه",
    chain3: "3 الرسغ θ3 — يوجّه القابض بدقة",
    anatomyHint: "ثلاثة مفاصل دوّارة مترابطة: كل مفصل يدور في إطار المفصل الذي قبله",
    phaseLabel: "مرحلة الدورة",
    phaseHome: "وضع الاستعداد",
    phaseReach: "الوصول إلى القطعة",
    phaseGrip: "إغلاق القابض",
    phaseSwing: "النقل عبر القوس",
    phaseRelease: "الفتح والإفلات",
    cycleHint: "دورة كاملة: استعداد ← وصول ← إمساك ← نقل ← إفلات ← عودة — اسحبوا شريط التقدم للتحكم بالذراع",
    statRepeatability: "تكرار الموضع",
    statUptime: "تشغيل متواصل",
    statSafety: "إصابات عمال",
    statInjuriesUnit: "إصابة",
    whyHint: "دقة لا تتعب ولا تخاف: لهذا استُبدلت بها أخطر وظيفة في المصنع",
    impactTitle: "الأثر الاقتصادي",
    impact1: "ذراع واحدة عملت بدل ثلاث ورديات كاملة.",
    impact2: "استرد المصنع ثمنها خلال عامين فقط.",
    impact3: "ثم انتشرت الأذرع في كل مصنع تقريبًا.",
    adoptionAxis: "أعداد الروبوتات الصناعية عبر الزمن",
    impactHint: "من ذراع واحدة عام 1961 إلى ملايين الأذرع في مصانع العالم اليوم",
  },
  en: {
    title: "The Industrial Robot — Unimate",
    dieCast: "Die-cast machine",
    dieCastNote: "hazardous job",
    output: "Output belt",
    contextTitle: "The production line, 1961",
    contextText: "GM's Ternstedt plant: the first industrial arm working among humans on a real line.",
    contextHint: "The arm moves hot metal castings from the die-cast machine to the output belt",
    chainTitle: "The kinematic chain",
    chain1: "1 Shoulder θ1 — rotates the whole arm",
    chain2: "2 Elbow θ2 — extends and folds reach",
    chain3: "3 Wrist θ3 — aims the gripper precisely",
    anatomyHint: "Three linked revolute joints: each rotates inside its parent's frame",
    phaseLabel: "Cycle phase",
    phaseHome: "Home",
    phaseReach: "Reach the part",
    phaseGrip: "Close gripper",
    phaseSwing: "Swing across",
    phaseRelease: "Open & release",
    cycleHint: "Full cycle: home → reach → grip → swing → release → return — drag the progress bar to drive the arm",
    statRepeatability: "Positional repeatability",
    statUptime: "Continuous operation",
    statSafety: "Worker injuries",
    statInjuriesUnit: "injuries",
    whyHint: "Precision that never tires and never fears: that's why it replaced the plant's most dangerous job",
    impactTitle: "Economic impact",
    impact1: "One arm replaced three full shifts.",
    impact2: "The plant recouped its cost within two years.",
    impact3: "Arms then spread to virtually every factory.",
    adoptionAxis: "Industrial robots over time",
    impactHint: "From one arm in 1961 to millions across the world's factories today",
  },
};

