/* ============================================================
   MAC address scene labels (bilingual contract)
   ============================================================ */

export interface MacLabels {
  ipPath: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  ipCard: string;
  macCard: string;
  homeNet: string;
  cafeNet: string;
  officeNet: string;
  movesHint: string;
  formatHint: string;
  pairBits: string;
  totalBits: string;
  trillionNote: string;
  ouiLabel: string;
  serialLabel: string;
  ouiChip: string;
  serialChip: string;
  makerNoteTitle: string;
  makerNoteLines: string[];
  lanBox: string;
  switchDev: string;
  switchTable: string;
  phone: string;
  laptop: string;
  router: string;
  internet: string;
  tableRowPhone: string;
  tableRowLaptop: string;
  frameLan: string;
  frameHop1: string;
  frameHop2: string;
  macReplaced: string;
  ipConstant: string;
  localHint: string;
  privacyHint: string;
  originalMac: string;
  randomTag: string;
  noTracking: string;
  /* D16 (d16a): the full 6-byte MACs behind the OUI shorthand on the s4 chips (phone field table) */
  rowsMacs: [string, string][];
}

export const MAC_ADDRESS_SCENE_LABELS: Record<"ar" | "en", MacLabels> = {
  ar: {
    lang: "ar",
    title: "عنوان MAC",
    ipCard: "بطاقة IP",
    macCard: "بطاقة MAC",
    homeNet: "شبكة المنزل",
    cafeNet: "شبكة المقهى",
    officeNet: "شبكة المكتب",
    movesHint: "الأزرق يتبدل مع كل شبكة · الذهبي يثبت منذ المصنع",
    formatHint: "ستة أزواج سداسية — كل زوج 8 بتات",
    pairBits: "8 بت",
    totalBits: "48 بتًا",
    trillionNote: "أكثر من 281 تريليون احتمال مختلف",
    ouiLabel: "OUI · معرِّف المنظمة",
    serialLabel: "رقم البطاقة الفريد",
    ouiChip: "Google ← 3C:5A:B4",
    serialChip: "⁦9F:1E:02⁩ ← رقم تسلسلي",
    makerNoteTitle: "نصف ونصف",
    makerNoteLines: [
      "النصف الأول يمنحه IEEE للشركة المصنعة،",
      "والنصف الثاني تحدده البطاقة نفسها.",
    ],
    lanBox: "الشبكة المحلية",
    switchDev: "المبدِّل",
    switchTable: "جدول المبدِّل",
    phone: "الهاتف",
    laptop: "الحاسوب",
    router: "الموجِّه",
    internet: "الإنترنت",
    tableRowPhone: "⁦3C:5A:B4⁩ ← منفذ 2",
    tableRowLaptop: "⁦A4:E9:1C⁩ ← منفذ 5",
    frameLan: "الإطار: ⁦3C:5A:B4⁩ ← ⁦A4:E9:1C⁩",
    frameHop1: "⁦3C:5A:B4⁩ ← ⁦68:11:7B⁩",
    frameHop2: "⁦68:11:7B⁩ ← ⁦E2:8F:44⁩",
    macReplaced: "استُبدل العنوان",
    ipConstant: "عنوان IP: ثابت عبر كل القفزات",
    localHint: "داخل الحي يقرأ المبدِّل عنوان MAC — وعند كل قفزة نحو الخارج يُستبدل",
    privacyHint: "كل نبضة بحث تكشف العنوان الأصلي — لذلك تولد التعشوئة عنوانًا لكل شبكة",
    originalMac: "العنوان الأصلي",
    randomTag: "عشوائي مؤقت",
    noTracking: "لا أحد يتتبع خطواتكم بين الأحياء بعد الآن",
    ipPath: "203.0.113.7 ← 10.0.0.5 ← 192.168.1.20",
    rowsMacs: [["MAC الهاتف", "⁦3C:5A:B4:9F:1E:02⁩"], ["MAC الحاسوب", "⁦A4:E9:1C:07:5D:33⁩"], ["MAC الموجِّه", "⁦68:11:7B:2A:C4:90⁩"], ["MAC البوابة", "⁦E2:8F:44:B1:06:7E⁩"]],
  },
  en: {
    lang: "en",
    title: "MAC Address",
    ipCard: "IP card",
    macCard: "MAC card",
    homeNet: "home network",
    cafeNet: "café network",
    officeNet: "office network",
    movesHint: "the blue flips with every network · the gold holds since the factory",
    formatHint: "six hexadecimal pairs — each pair is 8 bits",
    pairBits: "8 bits",
    totalBits: "48 bits",
    trillionNote: "more than 281 trillion possible values",
    ouiLabel: "OUI · organization ID",
    serialLabel: "the card's unique number",
    ouiChip: "3C:5A:B4 → Google",
    serialChip: "9F:1E:02 → serial",
    makerNoteTitle: "Half and half",
    makerNoteLines: [
      "The first half is granted to the maker by the IEEE,",
      "the second half is set by the card itself.",
    ],
    lanBox: "local network",
    switchDev: "switch",
    switchTable: "switch table",
    phone: "phone",
    laptop: "laptop",
    router: "router",
    internet: "internet",
    tableRowPhone: "3C:5A:B4 → port 2",
    tableRowLaptop: "A4:E9:1C → port 5",
    frameLan: "frame: 3C:5A:B4 → A4:E9:1C",
    frameHop1: "3C:5A:B4 → 68:11:7B",
    frameHop2: "68:11:7B → E2:8F:44",
    macReplaced: "address replaced",
    ipConstant: "IP address: fixed across every hop",
    localHint: "inside the neighborhood the switch reads the MAC — toward the outside it is replaced each hop",
    privacyHint: "every probe reveals the original address — randomization mints one per network",
    originalMac: "original address",
    randomTag: "random temporary",
    noTracking: "no one can follow your footsteps between neighborhoods anymore",
    ipPath: "192.168.1.20 → 10.0.0.5 → 203.0.113.7",
    rowsMacs: [["phone MAC", "3C:5A:B4:9F:1E:02"], ["laptop MAC", "A4:E9:1C:07:5D:33"], ["router MAC", "68:11:7B:2A:C4:90"], ["gateway MAC", "E2:8F:44:B1:06:7E"]],
  },
};
