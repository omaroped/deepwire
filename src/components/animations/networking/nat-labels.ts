/* ============================================================
   NAT scene labels (bilingual contract) — D16 rebuild.
   AR truth (DIRECTOR §8 networking): the packet's source is
   rewritten at the gateway; the translation table records
   priv ip:port → pub ip:port row by row; the reply walks the
   INVERSE row (public port → private client); one public IP
   serves many hosts because the PORTS disambiguate.
   EN mirrors it.

   Latin IPs/ports stay Latin inside Arabic (bidi isolate, R6):
   one digit system per token — IP:port tokens never carry
   Arabic-Indic digits; AR prose numerals are words (ثلاثة), and
   the table's row indices go through the display layer's arNum.

   Step map (five steps): 0 one · 1 inside · 2 translate ·
   3 return · 4 walls.
   ============================================================ */

export interface NatLabels {
  /** the labels tree knows its own language — the digit formatters need it */
  lang: "ar" | "en";
  title: string;
  home: string;
  laptop: string;
  phone: string;
  console: string;
  isp: string;
  publicCard: string;
  /* step 0 — one public address */
  oneOnlyHint: string;
  /* step 1 — the private inside (the struck-chip metaphor is gone) */
  insideHint: string;
  gatewaySpeaks: string;
  /* step 2 — the translation moment: the REAL table */
  translateHint: string;
  outboundPacket: string;
  translatedPacket: string;
  before: string;
  after: string;
  srcLabel: string;
  dstLabel: string;
  colPriv: string;
  colPub: string;
  /** phone s3 header over the public-port column */
  colPubPort: string;
  natTable: string;
  sameInstant: string;
  /* step 3 — the reply walks the inverse row */
  returnHint: string;
  replyTag: string;
  tableRowsTitle: string;
  repliesDone: string;
  /* step 4 — the wall */
  unsolicited: string;
  noEntry: string;
  bounced: string;
  dualNatureTitle: string;
  dualNatureLines: string[];
}

export const NAT_SCENE_LABELS: Record<"ar" | "en", NatLabels> = {
  ar: {
    lang: "ar",
    title: "ترجمة عناوين الشبكة NAT",
    home: "المنزل",
    laptop: "الحاسوب المحمول",
    phone: "الهاتف",
    console: "جهاز الألعاب",
    isp: "مزوِّد الخدمة",
    publicCard: "العنوان العام الوحيد",
    oneOnlyHint: "أجهزة كثيرة… وعنوان عام واحد فقط عند البوابة",
    insideHint: "الداخل كله عناوين 192.168 خاصة — والعالم الخارجي لا يرى منها شيئًا",
    gatewaySpeaks: "عند البوابة فقط تتكلم الحزم بالعنوان العام الوحيد",
    translateHint: "ثلاث حزم تعبر البوابة واحدة واحدة — والجدول يُقيَّد صفًا صفًا",
    outboundPacket: "الحزمة الصادرة",
    translatedPacket: "بعد الترجمة",
    before: "قبل البوابة",
    after: "بعد البوابة",
    srcLabel: "المصدر",
    dstLabel: "الوجهة",
    colPriv: "المصدر الخاص",
    colPub: "المصدر العام",
    colPubPort: "المنفذ العام",
    natTable: "جدول الترجمة",
    sameInstant: "كل صف يُقيَّد في اللحظة نفسها التي تعبر فيها حزمته البوابة",
    returnHint: "الرد يبحث عن صاحبه: المنفذ العام يقود إلى العنوان الخاص الصحيح",
    replyTag: "الرد",
    tableRowsTitle: "المنفذ العام → العميل الخاص",
    repliesDone: "ثلاثة طلبات، وثلاثة ردود، ولا خطأ واحد",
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
    lang: "en",
    title: "Network Address Translation (NAT)",
    home: "the home",
    laptop: "laptop",
    phone: "phone",
    console: "games console",
    isp: "ISP",
    publicCard: "the only public address",
    oneOnlyHint: "many devices… but a single public address at the gateway",
    insideHint: "inside, everything is private 192.168 — the outside world sees none of it",
    gatewaySpeaks: "at the gateway alone, packets speak with the one public address",
    translateHint: "three packets cross the gateway one by one — the table fills row by row",
    outboundPacket: "outbound packet",
    translatedPacket: "after translation",
    before: "before the gateway",
    after: "after the gateway",
    srcLabel: "Source",
    dstLabel: "Destination",
    colPriv: "private source",
    colPub: "public source",
    colPubPort: "public port",
    natTable: "the translation table",
    sameInstant: "each row is recorded in the same instant its packet crosses the gateway",
    returnHint: "the reply finds its owner: the public port leads back to the right private address",
    replyTag: "the reply",
    tableRowsTitle: "public port → private client",
    repliesDone: "three requests, three replies, zero errors",
    unsolicited: "an unsolicited packet",
    noEntry: "no entry in the table",
    bounced: "bounced",
    dualNatureTitle: "A double nature",
    dualNatureLines: [
      "Automatic protection: nothing unrequested crosses.",
      "And a barrier: home hosting needs a manual port-forward rule.",
    ],
  },
};
