/* ============================================================
   Rb-actuators scene labels (bilingual contract) — D11 rebuild.
   AR truth aligned with courses/robotics/concepts/rb-actuators/
   content.yaml; EN mirrors the meaning (R6). Every visible string
   on the guided stage lives here — the .tsx files carry geometry
   only (zero text literals).

   Numeric readouts are TEMPLATES: the scene fills them from the
   SIGNALS module at render, never hardcoded —
     {d} duty percent · {w} ω in rad/s   (dutyToOmega)
     {u} pulse width µs · {a} angle °    (pulseToAngleDeg)
     {n} pulse count · {a} = n·1.8°      (pulsesAt/stepsToAngleDeg)
     {s} one step (STEP_DEG) · {m} magnification · {d} travel (fmtLen)

   Digit convention (the rb-kit rule): stage numbers pass through
   kit arDigits, so AR renders Arabic-Indic digits and EN Latin
   ones — never mixed inside one label. Latin technical tokens
   (PWM, duty, ω, µs, rad/s, N20, SG90, 28BYJ-48) stay Latin
   inside Arabic sentences (R6).
   ============================================================ */

export interface RbActuatorsLabels {
  /** the labels tree knows its own language (kit formatters need it) */
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — convert: battery → driver → motor → wheel */
  capBattery: string;
  capDriver: string;
  capMotor: string;
  capWheel: string;
  zoneElec: string;
  zoneMech: string;
  convertLine: string;
  /* step 2 — DC: cutaway + spinning wheel + PWM scope */
  nameDc: string;
  dcStatorLabel: string;
  dcRotorLabel: string;
  dcShaftLabel: string;
  dcBrushLabel: string;
  nMark: string;
  sMark: string;
  /** "{d}" = duty %, "{w}" = ω rad/s — the same number twice (sync law) */
  dcReadout: string;
  scopePwmTitle: string;
  dcSyncTitle: string;
  dcSyncBody: string;
  /* step 3 — servo: cutaway + arm dial + pulse scope */
  nameServo: string;
  servoMotorLabel: string;
  servoGearsLabel: string;
  servoPotLabel: string;
  servoShaftLabel: string;
  /** "{u}" = pulse µs, "{a}" = commanded angle ° */
  servoReadout: string;
  scopeServoTitle: string;
  servoSyncTitle: string;
  servoSyncBody: string;
  /* step 4 — stepper: cutaway + dials + pulse scope */
  nameStepper: string;
  stepperStatorLabel: string;
  stepperRotorLabel: string;
  stepperShaftLabel: string;
  /** "{n}" = pulse count, "{a}" = stepsToAngleDeg(n) */
  stepperCount: string;
  /** "{s}" = one step in °, "{m}" = the stated magnification */
  stepperMagLabel: string;
  scopeStepperTitle: string;
  stepperSyncTitle: string;
  stepperSyncBody: string;
  /* step 5 — choose: the UGV, job chips, comparison legend */
  jobDc: string;
  jobServo: string;
  jobStepper: string;
  legTitle: string;
  legTorque: string;
  legSpeed: string;
  legPrecision: string;
  /** "{d}" = travelled distance, kit fmtLen */
  travelChip: string;
  verdict: string;
}

export const RB_ACTUATORS_SCENE_LABELS: Record<"ar" | "en", RbActuatorsLabels> = {
  ar: {
    lang: "ar",
    title: "المشغّلات والمحركات",
    s1Hint: "سلسلة الطاقة: من البطارية إلى العجلة",
    s2Hint: "الواجب يفتح فيسرع الدوران — والمعاين يقرأ الموجة نفسها",
    s3Hint: "عرض النبضة يأمر الزاوية — والذراع تصل وتقف",
    s4Hint: "كل نبضة خطوة واحدة معدودة — والعدّ لا يتوقف",
    s5Hint: "لكل مهمة مشغّلها — والروبوت الحقيقي يمزج الثلاثة",
    capBattery: "البطارية",
    capDriver: "المضبوط",
    capMotor: "المحرك",
    capWheel: "العجلة",
    zoneElec: "كهرباء",
    zoneMech: "ميكانيكا",
    convertLine: "الأوامر كهرباء، والحركة ميكانيكا — والمضبوط يترجم بينهما",
    nameDc: "تيار مستمر بالفرش",
    dcStatorLabel: "القطبان الثابتان",
    dcRotorLabel: "ملفّ الدوّار",
    dcShaftLabel: "العمود",
    dcBrushLabel: "الفرشتان",
    nMark: "N",
    sMark: "S",
    dcReadout: "الواجب {d}٪ ← ω {w} راد/ث",
    scopePwmTitle: "معاين PWM — الواجب يفتح مع الزمن",
    dcSyncTitle: "متزامنان",
    dcSyncBody: "رقم واحد يقود العجلة ويرسمه المعاين: واجب أوسع، دوران أسرع",
    nameServo: "سيرفو",
    servoMotorLabel: "المحرك الصغير",
    servoGearsLabel: "علبة التروس",
    servoPotLabel: "مقسّم الزاوية",
    servoShaftLabel: "عمود الخرج",
    servoReadout: "النبضة {u} µs ← {a}°",
    scopeServoTitle: "معاين السيرفو — نبضة كل إطار",
    servoSyncTitle: "العرض يأمر",
    servoSyncBody: "عرض النبضة هو أمر الزاوية: أوسع نبضة، زاوية أوسع — والمقسّم يشهد",
    nameStepper: "ستيبر",
    stepperStatorLabel: "أسنان الثابت",
    stepperRotorLabel: "قطبا الدوّار",
    stepperShaftLabel: "العمود",
    stepperCount: "{n} نبضة ← {a}°",
    stepperMagLabel: "خطوة واحدة: {s}° ×{m}",
    scopeStepperTitle: "معاين النبضات — كل نبضة تُحسب",
    stepperSyncTitle: "معدودة",
    stepperSyncBody: "لا انزلاق ولا تقدير: العداد يعدّ النبضات والزاوية تجمعها",
    jobDc: "عجلات القيادة — DC (N20)",
    jobServo: "مفصل الكاميرا — سيرفو (SG90)",
    jobStepper: "محور الصاري — ستيبر (28BYJ-48)",
    legTitle: "ورقة المقارنة",
    legTorque: "العزم: يُضاعَف بالتروس",
    legSpeed: "السرعة: DC بلا حدود",
    legPrecision: "الدقة: زاوية مغلقة أو خطوات",
    travelChip: "المسافة: {d}",
    verdict: "لا عائلة تفوز دائمًا — والروبوت الحقيقي يمزج الثلاثة",
  },
  en: {
    lang: "en",
    title: "Actuators & Motors",
    s1Hint: "the energy chain: battery to wheel",
    s2Hint: "wider duty, faster spin — the scope reads the same wave",
    s3Hint: "the pulse width commands the angle — the arm reaches and holds",
    s4Hint: "each pulse is one counted step — the counting never stops",
    s5Hint: "every job has its motor — a real robot mixes all three",
    capBattery: "battery",
    capDriver: "driver",
    capMotor: "motor",
    capWheel: "wheel",
    zoneElec: "electric",
    zoneMech: "mechanical",
    convertLine: "commands are electric, motion is mechanical — the driver translates",
    nameDc: "Brushed DC",
    dcStatorLabel: "stator magnets",
    dcRotorLabel: "rotor coil",
    dcShaftLabel: "shaft",
    dcBrushLabel: "brushes",
    nMark: "N",
    sMark: "S",
    dcReadout: "duty {d}% → ω {w} rad/s",
    scopePwmTitle: "PWM scope — duty opens with time",
    dcSyncTitle: "in sync",
    dcSyncBody: "one number drives the wheel and draws the trace: wider duty, faster spin",
    nameServo: "Servo",
    servoMotorLabel: "motor",
    servoGearsLabel: "gear train",
    servoPotLabel: "potentiometer",
    servoShaftLabel: "output shaft",
    servoReadout: "pulse {u} µs → {a}°",
    scopeServoTitle: "servo scope — one pulse per frame",
    servoSyncTitle: "width commands",
    servoSyncBody: "the pulse width is the angle command: wider pulse, wider angle — the pot witnesses",
    nameStepper: "Stepper",
    stepperStatorLabel: "stator teeth",
    stepperRotorLabel: "rotor poles",
    stepperShaftLabel: "shaft",
    stepperCount: "{n} pulses → {a}°",
    stepperMagLabel: "one step: {s}° ×{m}",
    scopeStepperTitle: "pulse scope — every pulse counted",
    stepperSyncTitle: "counted",
    stepperSyncBody: "no slip, no guess: the counter tallies the pulses, the angle adds them up",
    jobDc: "drive wheels — DC (N20)",
    jobServo: "camera joint — servo (SG90)",
    jobStepper: "mast axis — stepper (28BYJ-48)",
    legTitle: "the comparison",
    legTorque: "torque: geared up",
    legSpeed: "speed: DC, unlimited",
    legPrecision: "precision: closed angle or steps",
    travelChip: "travelled: {d}",
    verdict: "no family always wins — a real robot mixes all three",
  },
};
