/* ============================================================
   Rb-vision scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-vision/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only, zero prose literals.
   ============================================================ */

export interface RbVisionLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* step 1 — pixels: the mug dissolves into a brightness grid */
  stateObject: string;
  rawNumbers: string;
  pixelNote: string;
  /* step 2 — edges: the contour lights where brightness jumps */
  edgeChip: string;
  gradDark: string;
  gradLight: string;
  edgeNote: string;
  /* step 3 — features: corners match across two frames */
  frameLive: string;
  frameLearned: string;
  matchNote: string;
  /* step 4 — detect: box, name, confidence */
  detectChip: string;
  confLabel: string;
  ghostLabel: string;
  keepSearching: string;
  detectNote: string;
  /* step 5 — decide: see → decide → act */
  chainSee: string;
  chainDecide: string;
  chainAct: string;
  grabVerdict: string;
  decideNote: string;
}

export const RB_VISION_SCENE_LABELS: Record<"ar" | "en", RbVisionLabels> = {
  ar: {
    title: "الرؤية الحاسوبية",
    s1Hint: "الكاميرا لا ترى كوبًا؛ ترى شبكة أرقام: سطوع كل نقطة صغيرة",
    s2Hint: "الحواف تلتقط التغير الحاد في السطوع — هناك تختبئ حدود الأشياء",
    s3Hint: "الزوايا والنقاط المميزة تُضاء كنجوم ثم تُطابق مع ما تعلمه النموذج",
    s4Hint: "يرتفع صندوق حول الكوب باسمه ودرجة ثقته — الأرقام صارت معنى",
    s5Hint: "فوق درجة الثقة: أمسك. تحتها: تابع البحث",
    stateObject: "كائن واحد",
    rawNumbers: "أرقام خام",
    pixelNote: "كل بكسل رقم سطوع واحد — عين بلا عقل بعد",
    edgeChip: "كاشف الحواف",
    gradDark: "داكن",
    gradLight: "مضيء",
    edgeNote: "الحافة خط يتغير عنده السطوع بحدة — هناك حدود الشيء",
    frameLive: "الإطار الحالي",
    frameLearned: "من ذاكرة النموذج",
    matchNote: "الملامح نفسها في إطارين = الشيء نفسه",
    detectChip: "كوب · 0.94",
    confLabel: "درجة الثقة",
    ghostLabel: "؟",
    keepSearching: "ثقة منخفضة — تابع البحث",
    detectNote: "الصندوق باسمه ودرجته — الأرقام صارت معنى",
    chainSee: "يرى",
    chainDecide: "يقرر",
    chainAct: "يفعل",
    grabVerdict: "أمسك",
    decideNote: "فوق درجة الثقة: أمسك — رؤية بلا قرار مجرد صورة",
  },
  en: {
    title: "Computer Vision",
    s1Hint: "the camera sees no cup — only a grid of numbers: each point's brightness",
    s2Hint: "edges catch the sharp change in brightness — the borders of things hide there",
    s3Hint: "corners light up like stars, then match against what the model learned",
    s4Hint: "a box rises around the mug with its name and confidence score",
    s5Hint: "above the confidence score: grab; below it: keep searching",
    stateObject: "one object",
    rawNumbers: "raw numbers",
    pixelNote: "every pixel is one brightness number — an eye without a mind",
    edgeChip: "edge detector",
    gradDark: "dark",
    gradLight: "light",
    edgeNote: "an edge is where brightness jumps — the border of something",
    frameLive: "live frame",
    frameLearned: "from model memory",
    matchNote: "same features in two frames = the same object",
    detectChip: "mug · 0.94",
    confLabel: "confidence",
    ghostLabel: "?",
    keepSearching: "low confidence — keep searching",
    detectNote: "a box with a name and a score — the numbers became meaning",
    chainSee: "see",
    chainDecide: "decide",
    chainAct: "act",
    grabVerdict: "grab",
    decideNote: "above the score: grab — vision without decision is just a picture",
  },
};
