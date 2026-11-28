/* ============================================================
   DHCP scene labels (bilingual contract)
   ============================================================ */

export interface DhcpLabels {
  /** D18-rtl (w0): the scene mirror key — the phone composition reads
   *  this to run its horizontal layout right-to-left in AR. */
  lang: "ar" | "en";
  title: string;
  guestHint: string;
  idCard: string;
  ipRow: string;
  maskRow: string;
  serverRow: string;
  empty: string;
  guestQ: string;
  guestA: string;
  discoverHint: string;
  broadcast: string;
  srcField: string;
  dstField: string;
  offerHint: string;
  offerBundle: string;
  bundleAddress: string;
  bundleMask: string;
  bundleGateway: string;
  bundleDns: string;
  bundleLease: string;
  requestHint: string;
  requestChip: string;
  ackChip: string;
  leaseOfficial: string;
  reqFields: string;
  ackFields: string;
  rowsDeal: [string, string][];
  renewHint: string;
  leaseLabel: string;
  t1Mark: string;
  renewAsk: string;
  poolReturn: string;
  poolChip: string;
}

export const DHCP_SCENE_LABELS: Record<"ar" | "en", DhcpLabels> = {
  ar: {
    lang: "ar",
    title: "التهيئة الآلية للعناوين DHCP",
    guestHint: "ضيف جديد بلا شيء: لا عنوان، ولا قناع، ولا يعرف مكان الخادم",
    idCard: "بطاقة الهوية",
    ipRow: "عنوان IP",
    maskRow: "القناع",
    serverRow: "الخادم",
    empty: "فارغ",
    guestQ: "كيف يسأل من لا عنوان له؟",
    guestA: "الإجابة في الرسالة التالية…",
    discoverHint: "كيف يسأل من لا عنوان له؟ يبثّ إلى الجميع — والمصدر أصفار",
    broadcast: "بثّ إلى 255.255.255.255",
    srcField: "المصدر",
    dstField: "الوجهة",
    offerHint: "من عمق الشبكة يجيء العرض — باقة كاملة سطرًا سطرًا",
    offerBundle: "باقة العرض",
    bundleAddress: "العنوان: \u2066192.168.1.50\u2069",
    bundleMask: "القناع: \u2066255.255.255.0\u2069",
    bundleGateway: "البوابة: \u2066192.168.1.1\u2069",
    bundleDns: "\u2066DNS: 8.8.8.8 · 1.1.1.1\u2069",
    bundleLease: "مدة الإيجار: 24 ساعة",
    requestHint: "القبول يُعلَن بثًّا، فيأتي الإقرار — والإيجار صار رسميًا",
    requestChip: "\u2066REQUEST\u2069 · أقبل العرض",
    ackChip: "\u2066ACK\u2069 · الإيجار مثبَّت",
    leaseOfficial: "الإيجار رسمي: \u2066192.168.1.50\u2069",
    reqFields: "\u2066REQUEST: requested IP 192.168.1.50 · server ID 192.168.1.1\u2069",
    ackFields: "\u2066ACK: yiaddr 192.168.1.50 · server ID 192.168.1.1 · lease 86400 s\u2069",
    rowsDeal: [["\u2066REQUEST\u2069 · العنوان المطلوب", "\u2066192.168.1.50\u2069"], ["\u2066REQUEST\u2069 · معرّف الخادم", "\u2066192.168.1.1\u2069"], ["\u2066ACK\u2069 · عنوانك (yiaddr)", "\u2066192.168.1.50\u2069"], ["\u2066ACK\u2069 · مدة الإيجار", "\u206686400 s = 24h\u2069"]],
    renewHint: "الإيجار ينقص — وعند منتصفه يبادر الجهاز بطلب التجديد",
    leaseLabel: "إيجار 24 ساعة",
    t1Mark: "T1 · منتصف المدة",
    renewAsk: "طلب تجديد هادئ",
    poolReturn: "لو غادرتم مبكرًا — عاد العنوان إلى المجموعة",
    poolChip: "مجموعة العناوين",
  },
  en: {
    lang: "en",
    title: "Dynamic Host Configuration (DHCP)",
    guestHint: "a new guest with nothing: no address, no mask, no idea where the server is",
    idCard: "identity card",
    ipRow: "IP address",
    maskRow: "mask",
    serverRow: "server",
    empty: "empty",
    guestQ: "How can the address-less even ask?",
    guestA: "The answer rides the next message…",
    discoverHint: "how can the address-less ask? Broadcast to everyone — source all zeros",
    broadcast: "broadcast to 255.255.255.255",
    srcField: "Source",
    dstField: "Destination",
    offerHint: "from deep in the network comes the Offer — a full bundle, line by line",
    offerBundle: "the Offer bundle",
    bundleAddress: "Address: 192.168.1.50",
    bundleMask: "Mask: 255.255.255.0",
    bundleGateway: "Gateway: 192.168.1.1",
    bundleDns: "DNS: 8.8.8.8 · 1.1.1.1",
    bundleLease: "Lease: 24 hours",
    requestHint: "acceptance is broadcast, the Acknowledgment returns — the lease is official",
    requestChip: "REQUEST · I accept",
    ackChip: "ACK · lease confirmed",
    leaseOfficial: "Lease official: 192.168.1.50",
    reqFields: "REQUEST: requested IP 192.168.1.50 · server ID 192.168.1.1",
    ackFields: "ACK: yiaddr 192.168.1.50 · server ID 192.168.1.1 · lease 86400 s",
    rowsDeal: [["REQUEST · requested IP", "192.168.1.50"], ["REQUEST · server ID", "192.168.1.1"], ["ACK · your IP (yiaddr)", "192.168.1.50"], ["ACK · lease time", "86400 s = 24 h"]],
    renewHint: "the lease drains — at its halfway mark the device quietly renews",
    leaseLabel: "24-hour lease",
    t1Mark: "T1 · halfway",
    renewAsk: "a quiet renewal request",
    poolReturn: "leave early — and the address returns to the pool",
    poolChip: "address pool",
  },
};
