/* ============================================================
   Rb-actuators scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-actuators/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only; Latin identifiers (PWM, ESC, A/B/C,
   WEAR, 75%, 90°, 45°) stay as literals in the scene.
   ============================================================ */

export interface RbActuatorsLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — convert: the command chain captions + footer */
  pwmCap: string;
  escCap: string;
  coilCap: string;
  shaftCap: string;
  convertNote: string;
  /* step 2 — brushed: cross-section */
  nameBrushed: string;
  brushCap: string;
  wearCap: string;
  brushNote: string;
  /* step 3 — brushless: stator + rotor */
  nameBrushless: string;
  gapLabel: string;
  brushlessNote: string;
  /* step 4 — servo: command an angle */
  nameServo: string;
  cmdLabel: string;
  feedbackLabel: string;
  feedbackNote: string;
  servoNote: string;
  /* step 5 — choose: comparison rows + verdict */
  rowCost: string;
  rowStrength: string;
  rowPrecision: string;
  vCostBrushed: string;
  vCostBrushless: string;
  vCostServo: string;
  vStrBrushed: string;
  vStrBrushless: string;
  vStrServo: string;
  vPreBrushed: string;
  vPreBrushless: string;
  vPreServo: string;
  verdict: string;
}

export const RB_ACTUATORS_SCENE_LABELS: Record<"ar" | "en", RbActuatorsLabels> = {
  ar: {
    title: "المشغّلات والمحركات",
    s1Hint: "كل أمر ينهي رحلته كهرباءً في الملفات فيدور عمود — حصة «العمل» من الحلقة",
    s2Hint: "فرش فحمية تبدّل التيار باللمس وتنجرح مع كل دورة — العمر محسوم بالتآكل",
    s3Hint: "بلا فرش لا تآكل: أقوى وأكفأ وأهدأ — لكنه يحتاج ESC يبدّل التيار بدلها",
    s4Hint: "تأمرك بالزاوية لا بالدوران: حلقة الموضع مغلقة داخل العلبة نفسها",
    s5Hint: "لا عائلة تفوز دائمًا: اختر حسب المهمة — والروبوت الحقيقي يمزج الثلاثة",
    pwmCap: "أمر السرعة",
    escCap: "المضبوط الإلكتروني",
    coilCap: "الملفات النحاسية",
    shaftCap: "الدوران",
    convertNote: "العائلات الثلاث تتفق على هذه اللحظة الأخيرة وتختلف في كل ما بعدها",
    nameBrushed: "تيار مستمر بالفرش",
    brushCap: "فرشتان تضغطان على المبدّل",
    wearCap: "عمر الفرش محسوم بالتآكل",
    brushNote: "كل دورة تجرح الفرش — لهذا يعيش المحرك بالفرش أقصر من إخوته",
    nameBrushless: "المحرك بلا فرش",
    gapLabel: "الفجوة الهوائية",
    brushlessNote: "أقوى وأكفأ وأهدأ — لكنه أعمى عن نفسه: لا يعرف زاويته أبدًا",
    nameServo: "سيرفو",
    cmdLabel: "الزاوية المطلوبة",
    feedbackLabel: "حلقة مغلقة داخل العلبة",
    feedbackNote: "حساس داخلي يقيس الزاوية فيقف عندها بدقة",
    servoNote: "بلا أي حساس خارجي — العلبة وحدها تكفي",
    rowCost: "الثمن",
    rowStrength: "القوة والعمر",
    rowPrecision: "الدقة",
    vCostBrushed: "الأرخص",
    vCostBrushless: "أعلى ثمنًا",
    vCostServo: "متوسط",
    vStrBrushed: "تتهالك مع الاستخدام",
    vStrBrushless: "الأقوى وأطول عمرًا",
    vStrServo: "تروس ترفع العزم",
    vPreBrushed: "لا يعرف زاويته",
    vPreBrushless: "أعمى عن نفسه",
    vPreServo: "يغلق الحلقة داخله",
    verdict: "لا عائلة تفوز دائمًا — والروبوت الحقيقي يمزج الثلاثة",
  },
  en: {
    title: "Actuators & Motors",
    s1Hint: "every command ends as electricity in coils — and a shaft turns",
    s2Hint: "the brushes switch the current by touch — and wear with every turn",
    s3Hint: "no brushes, no abrasion — but an ESC must switch the current instead",
    s4Hint: "command an angle, not a spin — the position loop closes inside",
    s5Hint: "no family always wins: choose by mission — real robots mix all three",
    pwmCap: "speed command",
    escCap: "electronic speed controller",
    coilCap: "copper coils",
    shaftCap: "rotation",
    convertNote: "the three families share this final instant, and differ after it",
    nameBrushed: "Brushed DC",
    brushCap: "two carbon brushes press on the commutator",
    wearCap: "brush lifetime is decided by abrasion",
    brushNote: "every turn wounds the brushes, so the brushed motor lives shortest",
    nameBrushless: "Brushless DC",
    gapLabel: "air gap",
    brushlessNote: "stronger, more efficient, quieter — but blind to its own angle",
    nameServo: "Servo",
    cmdLabel: "commanded angle",
    feedbackLabel: "closed loop inside the box",
    feedbackNote: "an internal sensor measures the angle and holds it",
    servoNote: "no external sensor at all — the box is enough",
    rowCost: "cost",
    rowStrength: "strength & life",
    rowPrecision: "precision",
    vCostBrushed: "cheapest",
    vCostBrushless: "pricier",
    vCostServo: "mid",
    vStrBrushed: "wears with use",
    vStrBrushless: "strongest, longest-lived",
    vStrServo: "gearbox raises torque",
    vPreBrushed: "knows no angle",
    vPreBrushless: "blind to itself",
    vPreServo: "closes the loop inside",
    verdict: "no family always wins — a real robot mixes all three",
  },
};
