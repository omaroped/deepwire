/* ============================================================
   Rb-sensors scene labels (bilingual contract)
   AR truth first, EN mirror — every string grounded in
   courses/robotics/concepts/rb-sensors/content.yaml (inside-out
   order, encoder ticks, IMU balance, camera pixels, LiDAR
   distance, and the fuse-the-suite summary). The .tsx carries
   geometry only — zero prose literals.
   ============================================================ */

export interface RbSensorsLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — four sensor cards around the body, two families */
  stEncoder: string;
  stImu: string;
  stCamera: string;
  stLidar: string;
  qEncoder: string;
  qImu: string;
  qCamera: string;
  qLidar: string;
  stRover: string;
  chipProprio: string;
  chipExtero: string;
  suiteNote: string;
  /* step 2 — the encoder counts */
  regTitle: string;
  tickUnit: string;
  encNote: string;
  /* step 3 — the IMU keeps balance */
  tiltLabel: string;
  gravityNote: string;
  balanceChip: string;
  /* step 4 — the camera eye */
  cameraNote: string;
  eyeChip: string;
  /* step 5 — LiDAR measures */
  meterChip: string;
  fusionChip: string;
}

export const RB_SENSORS_SCENE_LABELS: Record<"ar" | "en", RbSensorsLabels> = {
  ar: {
    title: "حزمة الحساسات",
    s1Hint: "نبدأ من الداخل: أولًا حواس الجسد بذاته، ثم حواس العالم من حوله",
    s2Hint: "كل دورة تدفع نقرات في السلسلة — وكل نقرة زاوية ومسافة مشيّة",
    s3Hint: "جيروسكوب ومقياس تسارع في لوح واحد: هو الذي يعلم الروبوت أنه يميل",
    s4Hint: "ملايين البكسلات دفعة واحدة — لكنها أرقام صمّاء بلا برمجية تفهمها",
    s5Hint: "يرسل ويستقبل ويحسب: كل مسحة تقيس بعد العقبة بدقة",
    stEncoder: "المُشفِّر",
    stImu: "الـIMU",
    stCamera: "الكاميرا",
    stLidar: "الليدار",
    qEncoder: "كم دار المفصل؟",
    qImu: "بأي اتجاه أميل الآن؟",
    qCamera: "ما الذي أمامي؟",
    qLidar: "كم تبعد العقبة؟",
    stRover: "الروبوت",
    chipProprio: "الإحساس الذاتي",
    chipExtero: "الإحساس الخارجي",
    suiteNote: "أربع حواس لا تُستبدل إحداها بأخرى — كل حساس يسأل سؤالًا مختلفًا",
    regTitle: "سجل النقرات",
    tickUnit: "نقرة",
    encNote: "مئات النقرات تعني مسافة مشيّة — حاسة الجسد بلا عين ولا لمس",
    tiltLabel: "زاوية الميل",
    gravityNote: "الجذب ثابت لا يميل",
    balanceChip: "الاتزان",
    cameraNote: "أرقام صمّاء بلا برمجية تفهمها",
    eyeChip: "العين",
    meterChip: "مقياس المسافة",
    fusionChip: "لا حساس كامل — تمزج الروبوتات الحزمة كلها",
  },
  en: {
    title: "The Sensor Suite",
    s1Hint: "from the inside out: first the body's senses, then the world's",
    s2Hint: "every rotation pushes ticks down the chain — each tick is an angle",
    s3Hint: "a gyroscope and accelerometer on one board: it knows the tilt",
    s4Hint: "millions of pixels at once — mute numbers without software",
    s5Hint: "send, receive, count: every sweep measures the obstacle's distance",
    stEncoder: "Encoder",
    stImu: "IMU",
    stCamera: "Camera",
    stLidar: "LiDAR",
    qEncoder: "how far did it turn?",
    qImu: "which way am I tilted?",
    qCamera: "what's in front of me?",
    qLidar: "obstacle distance?",
    stRover: "Rover",
    chipProprio: "proprioceptive",
    chipExtero: "exteroceptive",
    suiteNote: "four senses, never interchangeable — each sensor asks a different question",
    regTitle: "tick register",
    tickUnit: "ticks",
    encNote: "hundreds of ticks mean distance traveled — the body's sense, no eyes",
    tiltLabel: "tilt angle",
    gravityNote: "gravity stays world-fixed",
    balanceChip: "balance",
    cameraNote: "mute pixels without software",
    eyeChip: "the eye",
    meterChip: "distance meter",
    fusionChip: "no sensor is complete — fuse the whole suite",
  },
};
