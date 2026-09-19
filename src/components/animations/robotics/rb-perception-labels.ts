/* ============================================================
   M53 — rb-perception scene labels (bilingual contract)
   ============================================================ */

export interface RbPerceptionLabels {
  title: string;
  /* step 1 — five eyes on one world */
  s1Hint: string;
  oneWorld: string;
  camera: string;
  lidar: string;
  sonar: string;
  encoders: string;
  imu: string;
  /* step 2 — each eye's power and blindness */
  s2Hint: string;
  power: string;
  blindness: string;
  camPower: string;
  camBlind: string;
  lidarPower: string;
  lidarBlind: string;
  sonarPower: string;
  sonarBlind: string;
  /* step 3 — every measurement's poison */
  s3Hint: string;
  sameWall: string;
  firstMeasure: string;
  secondMeasure: string;
  noise: string;
  /* step 4 — fusion */
  s4Hint: string;
  kalman: string;
  fusedEstimate: string;
  uncertainty: string;
  /* step 5 — from points to landmarks */
  s5Hint: string;
  rawCloud: string;
  features: string;
  wallLine: string;
  corner: string;
  doorEdge: string;
  compactWorld: string;
}

export const RB_PERCEPTION_SCENE_LABELS: Record<"ar" | "en", RbPerceptionLabels> = {
  ar: {
    title: "الإدراك: عيون الروبوت",
    s1Hint: "خمس عيون ترى العالم نفسه — ولا لوحة واحدة تكفي وحدها",
    oneWorld: "العالم نفسه",
    camera: "كاميرا",
    lidar: "ليدار",
    sonar: "سونار",
    encoders: "مقاييس دوران",
    imu: "وحدة قياس عطالية",
    s2Hint: "لكل عين قوة وعمى — الشهادات تتكامل لا تتنافس",
    power: "القوة",
    blindness: "العمى",
    camPower: "الألوان والمعالم",
    camBlind: "تيه في قياس البعد",
    lidarPower: "البعد بدقة السنتيمتر",
    lidarBlind: "لا يفرق أحمر من أزرق",
    sonarPower: "فتحة باب رخيصة وبعيدة",
    sonarBlind: "بطيئة وضبابية",
    s3Hint: "قيسوا الجدار ذاته مرتين — والفرق يرقص: هذا هو الضجيج",
    sameWall: "الجدار نفسه",
    firstMeasure: "القياس الأول",
    secondMeasure: "القياس الثاني",
    noise: "الضجيج (Noise)",
    s4Hint: "الدمج: شهادات تُمزج في تقدير واحد — هالة عدم اليقين تتقلص",
    kalman: "مرشّح كالمان",
    fusedEstimate: "التقدير المدمج",
    uncertainty: "عدم اليقين",
    s5Hint: "من ملايين النقاط إلى حفنة سمات: خط الجدار وزاويته وحافة الباب",
    rawCloud: "السحابة الخام",
    features: "السمات",
    wallLine: "خط الجدار",
    corner: "زاوية الغرفة",
    doorEdge: "حافة الباب",
    compactWorld: "عالم مضغوط مفهوم",
  },
  en: {
    title: "Perception: the Robot's Eyes",
    s1Hint: "five eyes on the same world — and no single panel is enough",
    oneWorld: "the one world",
    camera: "camera",
    lidar: "lidar",
    sonar: "sonar",
    encoders: "encoders",
    imu: "IMU",
    s2Hint: "each eye has a power and a blindness — testimonies complement, not compete",
    power: "power",
    blindness: "blindness",
    camPower: "color and landmarks",
    camBlind: "lost in depth",
    lidarPower: "centimeter-accurate range",
    lidarBlind: "cannot tell red from blue",
    sonarPower: "a cheap, far door opening",
    sonarBlind: "slow and blurry",
    s3Hint: "measure the same wall twice — the difference dances: this is noise",
    sameWall: "the same wall",
    firstMeasure: "first measurement",
    secondMeasure: "second measurement",
    noise: "noise",
    s4Hint: "fusion: testimonies blended into one estimate — the uncertainty halo shrinks",
    kalman: "Kalman filter",
    fusedEstimate: "the fused estimate",
    uncertainty: "uncertainty",
    s5Hint: "from millions of points to a handful of features: wall line, corner, door edge",
    rawCloud: "the raw cloud",
    features: "features",
    wallLine: "wall line",
    corner: "room corner",
    doorEdge: "door edge",
    compactWorld: "a compact, understood world",
  },
};
