/* ============================================================
   M36 — NAT scene labels (bilingual contract)
   ============================================================ */

export interface NatLabels {
  title: string;
  home: string;
  pc: string;
  phone: string;
  tv: string;
  laptop: string;
  isp: string;
  publicCard: string;
  publicIp: string;
  oneOnlyHint: string;
  privateHint: string;
  vanishTag: string;
  outboundPacket: string;
  translatedPacket: string;
  before: string;
  after: string;
  srcLabel: string;
  dstLabel: string;
  natTable: string;
  tableRowNew: string;
  sameInstant: string;
  returnHint: string;
  replyTo: string;
  fourDevices: string;
  tableRowsTitle: string;
  unsolicited: string;
  noEntry: string;
  bounced: string;
  dualNatureTitle: string;
  dualNatureLines: string[];
}

export const NAT_SCENE_LABELS: Record<"ar" | "en", NatLabels> = {
  ar: {
    title: "ترجمة عناوين الشبكة NAT",
    home: "المنزل",
    pc: "الحاسوب",
    phone: "الهاتف",
    tv: "التلفاز الذكي",
    laptop: "الحاسوب المحمول",
    isp: "مزوِّد الخدمة",
    publicCard: "العنوان العام الوحيد",
    publicIp: "203.0.113.7",
    oneOnlyHint: "أجهزة كثيرة… وعنوان عام واحد فقط عند البوابة",
    privateHint: "الداخل كله خاص 192.168 — والعالم الخارجي لا يرى منه شيئًا",
    vanishTag: "تختفي هنا",
    outboundPacket: "الحزمة الصادرة",
    translatedPacket: "بعد الترجمة",
    before: "قبل البوابة",
    after: "بعد البوابة",
    srcLabel: "المصدر",
    dstLabel: "الوجهة",
    natTable: "جدول الترجمة",
    tableRowNew: "40001 → 192.168.1.10:51723",
    sameInstant: "في اللحظة نفسها يُقيَّد الجدول: المنفذ 40001 يعني محادثة الحاسوب",
    returnHint: "الرد يجد صاحبه — أربعة أجهزة طلبت معًا وكل رد وصل",
    replyTo: "رد إلى :40001",
    fourDevices: "أربعة طلبات، أربعة ردود، ولا خطأ",
    tableRowsTitle: "المنفذ → العميل الداخلي",
    unsolicited: "حزمة غريبة غير مطلوبة",
    noEntry: "لا مقابلة في الجدول",
    bounced: "ارتدّت عند البوابة",
    dualNatureTitle: "طبيعة مزدوجة",
    dualNatureLines: [
      "حماية تلقائية: ما لم يُطلب لا يعبر.",
      "وحاجز: الاستضافة المنزلية تحتاج قاعدة تمرير ثابتة.",
    ],
  },
  en: {
    title: "Network Address Translation (NAT)",
    home: "the home",
    pc: "computer",
    phone: "phone",
    tv: "smart TV",
    laptop: "laptop",
    isp: "ISP",
    publicCard: "the only public address",
    publicIp: "203.0.113.7",
    oneOnlyHint: "many devices… but a single public address at the gateway",
    privateHint: "inside, everything is private 192.168 — the outside world sees none of it",
    vanishTag: "they vanish here",
    outboundPacket: "outbound packet",
    translatedPacket: "after translation",
    before: "before the gateway",
    after: "after the gateway",
    srcLabel: "Source",
    dstLabel: "Destination",
    natTable: "translation table",
    tableRowNew: "40001 → 192.168.1.10:51723",
    sameInstant: "in the same instant the table records: port 40001 means the computer's conversation",
    returnHint: "the reply finds its owner — four devices asked at once, every reply arrived",
    replyTo: "reply to :40001",
    fourDevices: "four requests, four replies, zero errors",
    tableRowsTitle: "port → internal client",
    unsolicited: "an unsolicited packet",
    noEntry: "no entry in the table",
    bounced: "bounced off the gateway",
    dualNatureTitle: "A double nature",
    dualNatureLines: [
      "Automatic protection: nothing unrequested crosses.",
      "And a barrier: home hosting needs a manual port-forward rule.",
    ],
  },
};
