/* ============================================================
   Rb-pid scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-pid/content.yaml
   (closed loop, error as fuel, P/I/D lanes, ringing vs settle,
   fridge/balancer/Mars/valve); EN mirrors it. One key per Lbl
   usage — the .tsx carries geometry only, zero text literals.
   ============================================================ */

export interface RbPidLabels {
  title: string;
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
  /* step 2 — error is the fuel */
  s2Hint: string;
  setpointLabel: string;
  measuredLabel: string;
  gapLabel: string;
  controllerChip: string;
  gaugeNote: string;
  /* step 3 — three correctors at once */
  s3Hint: string;
  pRole: string;
  iRole: string;
  dRole: string;
  mergeNote: string;
  /* step 4 — the strip-chart race */
  s4Hint: string;
  legendA: string;
  legendB: string;
  legendSP: string;
  overshootLabel: string;
  settledLabel: string;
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
    mergeNote: "الثلاثة تلتقي في أمر تصحيح واحد",
    s4Hint: "P وحده يتجاوز ويرتد كسيارة على جليد؛ PID يستقر بهدوء",
    legendA: "P وحده",
    legendB: "PID كامل",
    legendSP: "خط الهدف",
    overshootLabel: "تجاوزٌ ثم ارتداد حول الهدف",
    settledLabel: "استقر على الهدف",
    tuningNote: "D هو المكبح الذي يهدّئ الاهتزاز",
    s5Hint: "من ثلاجة بيتك إلى ذراع على المريخ — الحلقة المغلقة في كل مكان",
    vgFridge: "الثلاجة",
    vgBalancer: "روبوت ذاتي التوازن",
    vgMars: "ذراع على المريخ",
    vgValve: "صمام صناعي",
    summaryChip: "حلقة مغلقة واحدة تشغّلها جميعًا",
  },
  en: {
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
    mergeNote: "the three merge into one command",
    s4Hint: "P alone overshoots and rings like a car on ice; PID settles",
    legendA: "P only",
    legendB: "full PID",
    legendSP: "setpoint line",
    overshootLabel: "overshoot, then ringing",
    settledLabel: "settles on the target",
    tuningNote: "D is the damper that calms the ringing",
    s5Hint: "from your fridge to an arm on Mars — one loop everywhere",
    vgFridge: "the fridge",
    vgBalancer: "a self-balancing robot",
    vgMars: "an arm on Mars",
    vgValve: "an industrial valve",
    summaryChip: "one closed loop runs them all",
  },
};
