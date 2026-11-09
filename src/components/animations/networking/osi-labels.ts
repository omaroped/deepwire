/* ============================================================
   OSI model scene labels (bilingual contract)
   ============================================================ */

export interface OsiLabels {
  title: string;
  floors: [string, string, string, string, string, string, string]; /* L7..L1 */
  towerHint: string;
  oneFunction: string;
  softwareTitle: string;
  softwareHint: string;
  annApp: string;
  annPres: string;
  annSess: string;
  wiresTitle: string;
  wiresHint: string;
  annTrans: string;
  annNet: string;
  annLink: string;
  annPhys: string;
  message: string;
  encapsHint: string;
  encapsChip: string;
  decapsChip: string;
  layerTag: string;
  decapsHint: string;
  bareMessage: string;
  asWritten: string;
  /* ring tags for rings L6..L1: header bytes added + running size */
  ringTags: [string, string, string, string, string, string];
  /* phone: the same bytes as table rows [name, value] */
  rowsDown: [string, string][];
  rowsUp: [string, string][];
}

export const OSI_SCENE_LABELS: Record<"ar" | "en", OsiLabels> = {
  ar: {
    title: "نموذج OSI",
    floors: ["التطبيق", "العرض", "الجلسة", "النقل", "الشبكة", "ربط البيانات", "الفيزيائي"],
    towerHint: "خريطة OSI كاملة: كل طابق وظيفة واحدة لا يشاركه فيها أحد",
    oneFunction: "وظيفة واحدة لكل طابق",
    softwareTitle: "الطوابق العليا",
    softwareHint: "عالم البرامج — هنا يسكن كل ما تلمسه عيونكم",
    annApp: "متصفحكم يعمل هنا",
    annPres: "ترجمة الصيغ والتشفير",
    annSess: "إدارة الحوار وإغلاقه",
    wiresTitle: "الطوابق السفلى",
    wiresHint: "عالم الأسلاك — من المقاطع إلى النبضات",
    annTrans: "ترتيب المقاطع وضمان الكمال",
    annNet: "عنوان IP واختيار الطريق",
    annLink: "الإطار وعنوان MAC داخل الحي",
    annPhys: "البتات نبضات في السلك",
    message: "الرسالة",
    encapsHint: "عند كل طابق يُضاف غلاف جديد — الحزمة تتسمك حتى تخرج من القاعدة",
    encapsChip: "التغليف",
    decapsChip: "التعرية",
    layerTag: "غلاف",
    decapsHint: "كل طابق ينزع غلاف نظيره ويقرأ ما يخصه وحده",
    bareMessage: "الرسالة عارية",
    asWritten: "كما كُتبت تمامًا",
    ringTags: ["طبقة 6 +0 = 100 بايت", "طبقة 5 +0 = 100 بايت", "طبقة 4 TCP +20 = 120 بايت", "طبقة 3 IP +20 = 140 بايت", "طبقة 2 Ethernet +18 = 158 بايت", "طبقة 1 إشارات 158 بايت"],
    rowsDown: [["الرسالة", "⁦100⁩ بايت"], ["ترويسة TCP", "⁦+20 = 120⁩ بايت"], ["ترويسة IP", "⁦+20 = 140⁩ بايت"], ["ترويسة Ethernet + FCS", "⁦+14 +4 = 158⁩ بايت"]],
    rowsUp: [["الإطار", "⁦158⁩ بايت"], ["Ethernet + FCS", "⁦−18 = 140⁩ بايت"], ["IP", "⁦−20 = 120⁩ بايت"], ["TCP", "⁦−20 = 100⁩ بايت"]],
  },
  en: {
    title: "The OSI Model",
    floors: ["Application", "Presentation", "Session", "Transport", "Network", "Data Link", "Physical"],
    towerHint: "the complete OSI map: every floor has one function shared with no one else",
    oneFunction: "one function per floor",
    softwareTitle: "The upper floors",
    softwareHint: "the world of software — everything your eyes touch lives here",
    annApp: "your browser lives here",
    annPres: "format translation and encryption",
    annSess: "managing the dialogue",
    wiresTitle: "The lower floors",
    wiresHint: "the world of wires — from segments to pulses",
    annTrans: "ordering segments, guaranteeing completeness",
    annNet: "the IP address and the route",
    annLink: "the frame and the MAC around the neighborhood",
    annPhys: "bits as pulses on the wire",
    message: "the message",
    encapsHint: "each floor adds a new wrapper — the packet thickens until it exits the base",
    encapsChip: "Encapsulation",
    decapsChip: "Decapsulation",
    layerTag: "wrapper",
    decapsHint: "each floor strips its counterpart's wrapper and reads only its own",
    bareMessage: "the message, bare",
    asWritten: "exactly as it was written",
    ringTags: ["L6 +0 = 100 B", "L5 +0 = 100 B", "L4 TCP +20 = 120 B", "L3 IP +20 = 140 B", "L2 Ethernet +18 = 158 B", "L1 signals 158 B"],
    rowsDown: [["the message", "100 B"], ["TCP header", "+20 = 120 B"], ["IP header", "+20 = 140 B"], ["Ethernet header + FCS", "+14 +4 = 158 B"]],
    rowsUp: [["the frame", "158 B"], ["Ethernet + FCS", "−18 = 140 B"], ["IP", "−20 = 120 B"], ["TCP", "−20 = 100 B"]],
  },
};
