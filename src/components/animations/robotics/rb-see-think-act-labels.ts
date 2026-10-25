/* ============================================================
   Rb-see-think-act scene labels (bilingual contract)
   ============================================================ */

export interface RbSeeThinkActLabels {
  /* the labels tree knows its own language — the rb-kit formatters need it
     (L6, Director 14:05: ArmGlyph digits ride the page locale) */
  lang: "ar" | "en";
  title: string;
  /* step 1 — the cycle in its purest form */
  s1Hint: string;
  see: string;
  think: string;
  act: string;
  motionCmd: string;
  world: string;
  feedback: string;
  /* step 2 — the confident blind */
  s2Hint: string;
  programmedPath: string;
  noChecking: string;
  collision: string;
  openLoop: string;
  /* step 3 — closing the loop */
  s3Hint: string;
  desiredPath: string;
  actualPath: string;
  errorBar: string;
  correction: string;
  closedLoop: string;
  /* step 4 — the cycle's clock */
  s4Hint: string;
  homeRobot: string;
  selfDriving: string;
  motorCurrent: string;
  latencyNote: string;
  /* step 5 — every robot, one loop */
  s5Hint: string;
  vacuum: string;
  rover: string;
  cobot: string;
  oneLoop: string;
}

export const RB_SEE_THINK_ACT_SCENE_LABELS: Record<"ar" | "en", RbSeeThinkActLabels> = {
  ar: {
    lang: "ar",
    title: "ارَ – فكّر – تحرَّك",
    s1Hint: "الدورة في أنقى صورة: عين، فحساب، فمحرك — ثم يعود السهم من العالم إلى العين",
    see: "انظر",
    think: "فكّر",
    act: "تحرَّك",
    motionCmd: "أمر الحركة",
    world: "العالم",
    feedback: "التغذية الراجعة — السر كله",
    s2Hint: "الحلقة المفتوحة: مسار مبرمَج يُكرَّر بلا تحقق — والصندوق يُصدم",
    programmedPath: "المسار المبرمَج",
    noChecking: "لا عين تتحقق ولا قرار يصحّح",
    collision: "تصادم!",
    openLoop: "حلقة مفتوحة",
    s3Hint: "الحلقة تُغلق: نبض استشعار، ففرق خطأ، فتصحيح — والشريط الأحمر يتقلص",
    desiredPath: "المسار المطلوب",
    actualPath: "المسار الفعلي",
    errorBar: "شريط الخطأ",
    correction: "تصحيح",
    closedLoop: "حلقة مغلقة",
    s4Hint: "ساعة الدورة: بضع دورات للمنزل، عشرات للسيارة، وآلاف لحلقة تيار المحرك",
    homeRobot: "روبوت منزلي",
    selfDriving: "سيارة ذاتية",
    motorCurrent: "حلقة تيار المحرك",
    latencyNote: "التأخير = قرار عن عالم قديم",
    s5Hint: "ثلاثة أجساد مختلفة — والدورة ذاتها تعمل تحت الجلود",
    vacuum: "مكنسة",
    rover: "روبوت استكشاف",
    cobot: "ذراع تعاونية",
    oneLoop: "الدورة ذاتها",
  },
  en: {
    lang: "en",
    title: "See – Think – Act",
    s1Hint: "the cycle in its purest form: an eye, a computation, a motor — and the arrow returns from the world to the eye",
    see: "see",
    think: "think",
    act: "act",
    motionCmd: "motion command",
    world: "the world",
    feedback: "feedback — the whole secret",
    s2Hint: "open loop: a programmed path repeated without checking — and the box gets struck",
    programmedPath: "the programmed path",
    noChecking: "no eye checks, no decision corrects",
    collision: "collision!",
    openLoop: "open loop",
    s3Hint: "closing the loop: a sensing pulse, an error term, a correction — the red bar shrinks",
    desiredPath: "the desired path",
    actualPath: "the actual path",
    errorBar: "the error bar",
    correction: "correction",
    closedLoop: "closed loop",
    s4Hint: "the loop's clock: a few cycles at home, tens for a car, thousands for a motor current loop",
    homeRobot: "a home robot",
    selfDriving: "a self-driving car",
    motorCurrent: "a motor current loop",
    latencyNote: "latency = deciding about an old world",
    s5Hint: "three different bodies — the same loop running under the skins",
    vacuum: "a vacuum",
    rover: "a rover",
    cobot: "a cobot arm",
    oneLoop: "the same loop",
  },
};
