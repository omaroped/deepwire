/* ============================================================
   Rb-sensors scene labels (bilingual contract) — D10 rebuild.
   AR truth first, EN mirrors it. One key per Lbl/Chip usage —
   the .tsx files (scene + parts + phone) carry geometry and
   technical Latin tokens only, zero prose literals. `lang`
   travels inside the tree so the kit formatters localize
   digits at the display boundary (never hand-typed digits,
   U+2212 for any minus — handled by num/fmtLen/fmtAngle).

   Key → step map (desktop + phone share this tree):
   - root: title · lang
   - s0 inside-out: s1Hint · chipIn · chipOut · chipAllFive ·
     nameRover · nameEnc · nameImu · nameLidar · nameUltra ·
     nameCam · wheelTitle · inNote
   - s1 encoder: s2Hint · encSWord · encVWord · ticksWord ·
     revsWord · encFormula · encNote
   - s2 imu: s3Hint · frameBody · frameWorld · thetaWord ·
     thetaRange · imuNote
   - s3 camera: s4Hint · lmWord · ultraRead · ultraCoarse ·
     noEcho · camCount · camFov · camNote
   - s4 lidar + noise: s5Hint · dWord · mUnit · stopWord ·
     trialWord · trueLine · meanLine · noiseMean · oneReadChip ·
     noiseNote
   - camera stage reading: lmWord (the contract's «معالم: ١» —
     the word composes with the counted digit at the display
     boundary)
   (Technical Latin tokens stay Latin — IMU · s = v · t — and
   ليدار is lidar in Arabic script. Prose carries no digits:
   every number on stage rides num/fmtLen/fmtAngle at the
   display boundary.)

   Phone-composition aliases: rb-sensors-scene-mobile.tsx (the
   phone agent) coded against renamed keys — chipProprio /
   chipExtero / stRover / regTitle / tickUnit / stEncoder /
   stImu / stLidar / stUltra / stCamera / suiteNote / lmChip /
   meterChip / meanStd. They are carried here as ALIASES whose
   values are byte-identical to their canonical twins
   (chipIn / chipOut / nameRover / wheelTitle / ticksWord /
   nameEnc / nameImu / nameLidar / nameUltra / nameCam /
   inNote / camCount / dWord / noiseMean) so desktop + phone
   compile against ONE tree. w2 may drop the alias block at
   merge after renaming the mobile file.
   ============================================================ */

export interface RbSensorsLabels {
  title: string;
  /** the labels tree knows its own language — the formatters need it */
  lang: "ar" | "en";
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 0 — inside-out: five fields at once, two families */
  chipIn: string;
  chipOut: string;
  chipAllFive: string;
  nameRover: string;
  nameEnc: string;
  nameImu: string;
  nameLidar: string;
  nameUltra: string;
  nameCam: string;
  wheelTitle: string;
  inNote: string;
  /* step 1 — the encoder counts */
  encSWord: string;
  encVWord: string;
  ticksWord: string;
  revsWord: string;
  encFormula: string;
  encNote: string;
  /* step 2 — the IMU: two frames */
  frameBody: string;
  frameWorld: string;
  thetaWord: string;
  thetaRange: string;
  imuNote: string;
  /* step 3 — the wide cheap pair */
  lmWord: string;
  ultraRead: string;
  ultraCoarse: string;
  noEcho: string;
  camCount: string;
  camFov: string;
  camNote: string;
  /* step 4 — lidar + the noise scatter */
  dWord: string;
  mUnit: string;
  stopWord: string;
  trialWord: string;
  trueLine: string;
  meanLine: string;
  noiseMean: string;
  oneReadChip: string;
  noiseNote: string;
  /* phone-composition aliases (values = the canonical twins) */
  chipProprio: string;
  chipExtero: string;
  stRover: string;
  regTitle: string;
  tickUnit: string;
  stEncoder: string;
  stImu: string;
  stLidar: string;
  stUltra: string;
  stCamera: string;
  suiteNote: string;
  lmChip: string;
  meterChip: string;
  meanStd: string;
}

export const RB_SENSORS_SCENE_LABELS: Record<"ar" | "en", RbSensorsLabels> = {
  ar: {
    lang: "ar",
    title: "حزمة الحساسات",
    s1Hint: "خمس حواس على جسد واحد: اثنان يحسّان بالجسد نفسه وثلاثة يحسّون بالعالم",
    s2Hint: "كل دورة عجلة تدفع نقرات: نقرات معدودة تعني مسافة مشيّة",
    s3Hint: "الـIMU يحسّ بالاتجاه: إطار الجسد يدور مع الروبوت وإطار العالم لا يتحرك أبدًا",
    s4Hint: "الحسّان الواسعان الرخيصان: الكاميرا تعدّ المعالم وفوق الصوتي يعطي سنتيمترات تقريبية",
    s5Hint: "الليدار يقيس بدقة ثم يكرّر: عيّنة واحدة لا تكفي لأن كل حسّاس يشتت",
    chipIn: "داخلي الحسّ",
    chipOut: "خارجي الحسّ",
    chipAllFive: "الحزمة كلها على روبوت واحد",
    nameRover: "الروبوت",
    nameEnc: "المُشفِّر",
    nameImu: "الـIMU",
    nameLidar: "الليدار",
    nameUltra: "فوق الصوتي",
    nameCam: "الكاميرا",
    wheelTitle: "عجلة المُشفِّر",
    inNote: "داخلي يحسّ الجسد، وخارجي يحسّ العالم",
    encSWord: "المشيّ",
    encVWord: "السرعة (م/ث)",
    ticksWord: "نقرة",
    revsWord: "دورة كاملة",
    encFormula: "s = v · t",
    encNote: "حسّ داخلي بلا عين: النقرات وحدها تقول كم مشى الجسد",
    frameBody: "إطار الجسد (يدور)",
    frameWorld: "إطار العالم (ثابت)",
    thetaWord: "الاتجاه",
    thetaRange: "المجال",
    imuNote: "تغيّر الاتجاه يعني مسارًا منحنيًا والرسم الصادق يُظهره",
    ultraRead: "أدنى مسافة",
    ultraCoarse: "قراءة تقريبية واحدة",
    noEcho: "بلا صدى",
    lmWord: "معالم",
    camCount: "معالم داخل المدى",
    camFov: "مجال الرؤية",
    camNote: "الكاميرا واسعة وفوق الصوتي ضيّق — معًا يرشدان المدى القريب",
    dWord: "المسافة",
    mUnit: "م",
    stopWord: "توقّف أمام الجدار عند",
    trialWord: "محاولة",
    trueLine: "المسافة الصحيحة",
    meanLine: "المتوسط",
    noiseMean: "المتوسط ± التشتت",
    oneReadChip: "قياس واحد ليس أبدًا الحقيقة",
    noiseNote: "المتوسط يقترب من الصحيح والتشتت يقيس ثقتك بالقياس",
    /* phone-composition aliases (same strings as their twins) */
    chipProprio: "داخلي الحسّ",
    chipExtero: "خارجي الحسّ",
    stRover: "الروبوت",
    regTitle: "عجلة المُشفِّر",
    tickUnit: "نقرة",
    stEncoder: "المُشفِّر",
    stImu: "الـIMU",
    stLidar: "الليدار",
    stUltra: "فوق الصوتي",
    stCamera: "الكاميرا",
    suiteNote: "داخلي يحسّ الجسد، وخارجي يحسّ العالم",
    lmChip: "معالم داخل المدى",
    meterChip: "المسافة",
    meanStd: "المتوسط ± التشتت",
  },
  en: {
    lang: "en",
    title: "the sensor suite",
    s1Hint: "five senses on one body: two feel the body itself, three feel the world",
    s2Hint: "every wheel revolution pushes ticks: counted ticks mean distance travelled",
    s3Hint: "the IMU senses heading: the body frame turns with the rover, the world frame never moves",
    s4Hint: "the wide cheap pair: the camera counts landmarks, the ultrasonic gives coarse centimetres",
    s5Hint: "the lidar measures finely, then repeats: one sample never suffices, every sensor scatters",
    chipIn: "proprioceptive",
    chipOut: "exteroceptive",
    chipAllFive: "the whole suite on one rover",
    nameRover: "the rover",
    nameEnc: "encoder",
    nameImu: "IMU",
    nameLidar: "lidar",
    nameUltra: "ultrasonic",
    nameCam: "camera",
    wheelTitle: "the encoder wheel",
    inNote: "inner senses read the body, outer senses read the world",
    encSWord: "travelled",
    encVWord: "speed (m/s)",
    ticksWord: "ticks",
    revsWord: "full turns",
    encFormula: "s = v · t",
    encNote: "an inner sense with no eyes: the tick count alone says how far the body went",
    frameBody: "body frame (turns)",
    frameWorld: "world frame (fixed)",
    thetaWord: "heading",
    thetaRange: "range",
    imuNote: "a changing heading means a curved path — the honest drawing shows the bend",
    ultraRead: "nearest echo",
    ultraCoarse: "one coarse sample",
    noEcho: "no echo",
    lmWord: "landmarks",
    camCount: "landmarks in view",
    camFov: "field of view",
    camNote: "the camera is wide, the ultrasonic is narrow and cheap — together they cover the near field",
    dWord: "distance",
    mUnit: "m",
    stopWord: "stopped at the wall, gap",
    trialWord: "trials",
    trueLine: "true distance",
    meanLine: "mean",
    noiseMean: "mean ± spread",
    oneReadChip: "one reading is never the truth",
    noiseNote: "the mean homes in on the truth, the spread tells how much to trust it",
    /* phone-composition aliases (same strings as their twins) */
    chipProprio: "proprioceptive",
    chipExtero: "exteroceptive",
    stRover: "the rover",
    regTitle: "the encoder wheel",
    tickUnit: "ticks",
    stEncoder: "encoder",
    stImu: "IMU",
    stLidar: "lidar",
    stUltra: "ultrasonic",
    stCamera: "camera",
    suiteNote: "inner senses read the body, outer senses read the world",
    lmChip: "landmarks in view",
    meterChip: "distance",
    meanStd: "mean ± spread",
  },
};
