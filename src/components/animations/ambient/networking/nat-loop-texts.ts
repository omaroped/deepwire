/* (ADR-0015 D4 + D14): the nat loop's texts — Arabic truth + EN mirror.
   The five captions narrate the ONE causal story per cycle (L1):
   arrive → write → reply → second host → expiry. The ariaTitle
   grounds it in the scene's contract (§8 loop rules). */
type LoopTexts = {
  ariaTitle: string;
  capArrive: string;
  capWrite: string;
  capReply: string;
  capSecond: string;
  capExpire: string;
  lanLbl: string;
  netLbl: string;
  gateLbl: string;
  tableTitle: string;
  row1: string;
  row2: string;
  replyLbl: string;
};

export const NAT_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "جدول الترجمة يكتب نفسه: حزمة خاصة تصل البوابة فتخرج عامة بمنفذ جديد، والرد يعود إلى المنفذ نفسه فيُعاد توجيهه، ثم جهاز ثانٍ يضيف سطره قبل انتهاء مدخلاتها",
    capArrive: "الحزمة الخاصة تصل البوابة",
    capWrite: "الجدول يكتب الترجمة فتخرج عامة",
    capReply: "الرد يعود إلى المنفذ نفسه فيُعاد توجيهه",
    capSecond: "كل جهاز سطر — المنافذ تميّزهم",
    capExpire: "المدخلات تنتهي مهلتها فيفرغ الجدول",
    lanLbl: "الشبكة المحلية",
    netLbl: "الإنترنت",
    gateLbl: "بوابة NAT",
    tableTitle: "جدول الترجمة",
    row1: "192.168.1.10:51723 → 203.0.113.7:40001",
    row2: "192.168.1.11:51880 → 203.0.113.7:40002",
    replyLbl: "رد 93.184.216.34:443",
  },
  en: {
    ariaTitle:
      "The translation table writes itself: a private packet reaches the gate and departs public on a new port, the reply returns to that very port and is mapped back, then a second host adds its own row before the entries expire",
    capArrive: "the private packet reaches the gate",
    capWrite: "the table writes the rewrite — it departs public",
    capReply: "the reply returns to the same port and maps back",
    capSecond: "one row per host — the ports tell them apart",
    capExpire: "the entries expire and the table empties",
    lanLbl: "LAN",
    netLbl: "internet",
    gateLbl: "NAT gate",
    tableTitle: "translation table",
    row1: "192.168.1.10:51723 → 203.0.113.7:40001",
    row2: "192.168.1.11:51880 → 203.0.113.7:40002",
    replyLbl: "reply 93.184.216.34:443",
  },
};

export const NAT_LOOP_LABELS = {
  ar: NAT_LOOP_TEXTS.ar.ariaTitle,
  en: NAT_LOOP_TEXTS.en.ariaTitle,
};
