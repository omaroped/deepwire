/* ============================================================
   M49 — rb-timeline scene labels (bilingual contract)
   ============================================================ */

export interface RbTimelineLabels {
  title: string;
  /* step 1 — 1961 the factory giant */
  s1Hint: string;
  unimate: string;
  dieCast: string;
  hotPart: string;
  hydraulic: string;
  gm: string;
  /* step 2 — the 1970s: from force to finesse */
  s2Hint: string;
  stanford: string;
  stanfordYear: string;
  scara: string;
  scaraYear: string;
  electric: string;
  precision: string;
  /* step 3 — the 1990s: the robot plays */
  s3Hint: string;
  aibo: string;
  furby: string;
  livingRoom: string;
  friendNotTool: string;
  /* step 4 — 2002: the home opens its doors */
  s4Hint: string;
  roomba: string;
  sofa: string;
  dock: string;
  salesCounter: string;
  price: string;
  /* step 5 — now: shoulder to shoulder */
  s5Hint: string;
  baxter: string;
  atlas: string;
  optimus: string;
  decades: string;
  nowChip: string;
}

export const RB_TIMELINE_SCENE_LABELS: Record<"ar" | "en", RbTimelineLabels> = {
  ar: {
    title: "ستة عقود من الروبوتات",
    s1Hint: "1961 — القوة الهيدروليكية ترفع سبيكة محمّاة في مصنع جنرال موتورز",
    unimate: "ذراع Unimate",
    dieCast: "آلة الصب",
    hotPart: "سبيكة محمّاة",
    hydraulic: "خرطوم هيدروليكي ينبض",
    gm: "مصنع جنرال موتورز 1961",
    s2Hint: "من القوة إلى المهارة: الذراع الكهربائية الخفيفة تحل محل العضلات",
    stanford: "ذراع ستانفورد",
    stanfordYear: "1969",
    scara: "ذراع SCARA",
    scaraYear: "1978",
    electric: "محرك كهربائي",
    precision: "دقة مخبرية",
    s3Hint: "التسعينيات — الروبوت يغادر المصنع ويصبح رفيقًا في الصالة",
    aibo: "الكلب AIBO",
    furby: "ألعاب Furby",
    livingRoom: "صالة منزلية 1999",
    friendNotTool: "من أداة عمل إلى رفيق لعب",
    s4Hint: "2002 — قرص منخفض يتفحص الأرضية ويعود إلى قاعدته الشاحنة",
    roomba: "مكنسة Roomba",
    sofa: "قاعدة الكنبة",
    dock: "قاعدة الشحن",
    salesCounter: "مليون مكنسة في عامين",
    price: "أقل من 200 دولار",
    s5Hint: "الآن — تعاونية بلا قفص، وإنسانيات تقفز وتخطر",
    baxter: "ذراع Baxter",
    atlas: "Atlas يقفز",
    optimus: "Optimus يخطر",
    decades: "ستة عقود تفصلنا عن سبيكة 1961",
    nowChip: "2020s",
  },
  en: {
    title: "Six Decades of Robots",
    s1Hint: "1961 — hydraulic force lifts a glowing casting at General Motors",
    unimate: "the Unimate arm",
    dieCast: "die-casting machine",
    hotPart: "glowing casting",
    hydraulic: "hydraulic hose pulsing",
    gm: "General Motors plant, 1961",
    s2Hint: "from force to finesse: the light electric arm replaces muscle",
    stanford: "the Stanford Arm",
    stanfordYear: "1969",
    scara: "the SCARA arm",
    scaraYear: "1978",
    electric: "electric motor",
    precision: "laboratory precision",
    s3Hint: "the 1990s — the robot leaves the factory and enters the living room",
    aibo: "the AIBO dog",
    furby: "Furby toys",
    livingRoom: "a 1999 living room",
    friendNotTool: "from work tool to playmate",
    s4Hint: "2002 — a low disc surveys the floor and returns to its dock",
    roomba: "the Roomba",
    sofa: "the sofa base",
    dock: "charging dock",
    salesCounter: "a million vacuums in two years",
    price: "under $200",
    s5Hint: "now — fenceless collaboration, and humanoids leaping and striding",
    baxter: "the Baxter arm",
    atlas: "Atlas leaps",
    optimus: "Optimus strides",
    decades: "six decades from the 1961 casting",
    nowChip: "2020s",
  },
};
