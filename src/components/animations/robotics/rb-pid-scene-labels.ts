/* ============================================================
   Rb-pid scene labels (bilingual contract) — D12 rebuild
   AR truth from courses/robotics/concepts/rb-pid/content.yaml
   (closed loop, error as fuel, P/I/D lanes, stall vs overshoot
   vs settle, fridge/balancer/Mars/valve); EN mirrors it. One key
   per Lbl usage — the .tsx carries geometry and Latin math
   tokens only (P · I · D · Kp · Ki · Kd · y · u — R6), zero
   prose literals.

   D12: the numbers on stage are the REAL closed-loop simulation
   of rb-pid-plant.ts, so the step-4 labels describe what the
   data actually shows: P alone rings and STALLS SHORT of the
   flag (steady-state error), adding I overshoots, adding D
   damps and settles. Units ride the plot title lanes: metres
   (response), newtons (command parts), seconds (time).

   The tree knows its own language (lang) — the formatters need
   it for Arabic-Indic digits + U+2212 minus. Both trees mirror
   key-for-key; a missing key is a compile error at guided().
   ============================================================ */

export interface RbPidLabels {
  title: string;
  /** the labels tree knows its own language — the formatters need it */
  lang: "ar" | "en";
  /* step 1 — the ring: four stations, four edges */
  s1Hint: string;
  stTarget: string;
  stController: string;
  stRobot: string;
  stSensor: string;
  edgeSetpoint: string;
  edgeCommand: string;
  edgeMotion: string;
  edgeMeasure: string;
  loopNote: string;
  /* step 2 — error is the fuel (the REAL e(t) of the simulated run) */
  s2Hint: string;
  setpointLabel: string;
  measuredLabel: string;
  gapLabel: string;
  controllerChip: string;
  gaugeNote: string;
  /* step 3 — three correctors at once (their REAL p/i/d shapes) */
  s3Hint: string;
  pRole: string;
  iRole: string;
  dRole: string;
  /** the force unit on every corrector mini-graph (newtons) */
  unitN: string;
  /** the merged-command chip label (token + unit) */
  uChip: string;
  mergeNote: string;
  /* step 4 — the strip-chart race on REAL data */
  s4Hint: string;
  legendP: string;
  legendPI: string;
  legendPID: string;
  legendSP: string;
  /** the race plot's title lane: what is drawn + the unit (metres) */
  raceTitle: string;
  /** the contributions plot's title lane: what is drawn + the unit (newtons) */
  contribTitle: string;
  /** the shared time-axis lane: the unit (seconds) */
  timeTitle: string;
  /** P-only's honest ending: it stalls short of the flag */
  stallLabel: string;
  overshootLabel: string;
  settledLabel: string;
  /** the learner-slider caption */
  gainsCaption: string;
  tuningNote: string;
  /* step 5 — everywhere */
  s5Hint: string;
  vgFridge: string;
  vgBalancer: string;
  vgMars: string;
  vgValve: string;
  summaryChip: string;
}

export const RB_PID_SCENE_LABELS: Record<"ar" | "en", RbPidLabels> = {
  ar: {
    lang: "ar",
    title: "التحكم المغلق و PID",
    s1Hint: "الحلقة المغلقة بأربع محطات: هدف، متحكم، روبوت، حساس — ثم يعود القياس",
    stTarget: "الهدف المطلوب",
    stController: "المتحكم",
    stRobot: "الروبوت",
    stSensor: "الحساس",
    edgeSetpoint: "الهدف يتجه إلى المتحكم",
    edgeCommand: "أمر التصحيح إلى الروبوت",
    edgeMotion: "الحركة نفسها تصل إلى الحساس",
    edgeMeasure: "القياس يعود إلى المتحكم",
    loopNote: "أمرٌ يخرج، قياسٌ يعود — والدورة تدور",
    s2Hint: "المتحكم لا يرى العالم؛ يرى رقمًا واحدًا: الفرق بين المطلوب والمقيس",
    setpointLabel: "القيمة المطلوبة",
    measuredLabel: "القيمة المقيسة",
    gapLabel: "فجوة الخطأ",
    controllerChip: "المتحكم يحسب أمر التصحيح",
    gaugeNote: "الخطأ هو الوقود الذي يحرّك كل قرار",
    s3Hint: "ثلاثة مصححات معًا: P للحاضر، I للماضي، D للمستقبل",
    pRole: "يعاقب الخطأ الحالي بقوة",
    iRole: "يراكم خطأ الماضي الصغير",
    dRole: "يتوقع مصير الخطأ ويكبح مبكرًا",
    unitN: "نيوتن",
    uChip: "الأمر u · نيوتن",
    mergeNote: "الثلاثة تلتقي في أمر تصحيح واحد",
    s4Hint: "محاكاة حقيقية للحلقة: P وحده يهتز ويقف قبل الهدف · مع I يتجاوز · مع D يهدأ ويستقر",
    legendP: "P وحده",
    legendPI: "P + I",
    legendPID: "PID كامل",
    legendSP: "خط الهدف",
    raceTitle: "الاستجابة y · متر",
    contribTitle: "ثلاثة مصححات · نيوتن",
    timeTitle: "الزمن · ث",
    stallLabel: "يقف قبل الهدف: خطأ حالة مستقرة",
    overshootLabel: "تجاوزٌ ثم ارتداد",
    settledLabel: "استقر على الهدف",
    gainsCaption: "المكاسب كما ضُبطت لكل حالة",
    tuningNote: "D هو المكبح الذي يهدّئ الاهتزاز",
    s5Hint: "من ثلاجة بيتك إلى ذراع على المريخ — الحلقة المغلقة في كل مكان",
    vgFridge: "الثلاجة",
    vgBalancer: "روبوت ذاتي التوازن",
    vgMars: "ذراع على المريخ",
    vgValve: "صمام صناعي",
    summaryChip: "حلقة مغلقة واحدة تشغّلها جميعًا",
  },
  en: {
    lang: "en",
    title: "Closed-Loop Control & PID",
    s1Hint: "four stations, one ring: target, controller, robot, sensor — feedback",
    stTarget: "the target",
    stController: "the controller",
    stRobot: "the robot",
    stSensor: "the sensor",
    edgeSetpoint: "the setpoint heads to the controller",
    edgeCommand: "the command reaches the robot",
    edgeMotion: "the motion itself reaches the sensor",
    edgeMeasure: "the measurement rides home",
    loopNote: "command out, measurement back — repeat",
    s2Hint: "the controller sees one number: the gap between wanted and measured",
    setpointLabel: "the setpoint",
    measuredLabel: "the measured value",
    gapLabel: "the error gap",
    controllerChip: "the controller computes the command",
    gaugeNote: "error is the fuel driving every decision",
    s3Hint: "three correctors at once: P for now, I for the past, D ahead",
    pRole: "punishes the current error",
    iRole: "accumulates the small past errors",
    dRole: "predicts the error and brakes early",
    unitN: "N",
    uChip: "command u · N",
    mergeNote: "the three merge into one command",
    s4Hint: "a real simulation of the loop: P alone rings and stalls short · with I it overshoots · with D it settles",
    legendP: "P only",
    legendPI: "P + I",
    legendPID: "full PID",
    legendSP: "setpoint line",
    raceTitle: "response y · m",
    contribTitle: "three correctors · N",
    timeTitle: "time · s",
    stallLabel: "stalls short: a steady-state error",
    overshootLabel: "overshoot, then ringing",
    settledLabel: "settles on the target",
    gainsCaption: "the gains as tuned for each case",
    tuningNote: "D is the damper that calms the ringing",
    s5Hint: "from your fridge to an arm on Mars — one loop everywhere",
    vgFridge: "the fridge",
    vgBalancer: "a self-balancing robot",
    vgMars: "an arm on Mars",
    vgValve: "an industrial valve",
    summaryChip: "one closed loop runs them all",
  },
};
