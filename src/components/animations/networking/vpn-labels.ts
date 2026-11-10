/* ============================================================
   VPN scene labels (bilingual contract)
   ============================================================ */

export interface VpnLabels {
  innerPacketValue: string;
  outerPacketValue: string;
  /* D18-rtl (w4d): the lang key rides the labels tree — the phone
     compositions mirror the sequence direction per lang (the tcp-udp/
     dhcp precedent: labels lang key + -ar steps file). */
  lang: "ar" | "en";
  title: string;
  cafe: string;
  company: string;
  openHint: string;
  yourDevice: string;
  internalServer: string;
  snoop: string;
  exposedPacket: string;
  seesEverything: string;
  sealHint: string;
  outerPacket: string;
  innerPacket: string;
  outerDst: string;
  innerDst: string;
  nested: string;
  tunnelHint: string;
  tunnelLabel: string;
  encryptedBand: string;
  noGap: string;
  /* D16: outer-header values the narration states */
  outerSrc: string;
  snoopHdr: string;
  snoopSees: string;
  unwrapHint: string;
  gateway: string;
  wrapperRemoved: string;
  originalForwarded: string;
  replyReturns: string;
  mapHint: string;
  remoteAccess: string;
  siteToSite: string;
  branchOffice: string;
  travelingEmployee: string;
  sameNetwork: string;
}

export const VPN_SCENE_LABELS: Record<"ar" | "en", VpnLabels> = {
  ar: {
    lang: "ar",
    title: "الشبكة الافتراضية الخاصة VPN",
    cafe: "المقهى",
    company: "شركتكم",
    openHint: "طريق مكشوف: العنوان ظاهر والمحتوى مقروء",
    yourDevice: "جهازكم",
    internalServer: "خادم داخلي",
    snoop: "المتلصص",
    exposedPacket: "⁦GET /report · 10.0.1.20 ← 10.0.5.7⁩",
    seesEverything: "يرى كل شيء الآن",
    sealHint: "الحزمة الأصلية تُغلَّف داخل حزمة خارجية — وجهة الغلاف البوابة لا الخادم",
    outerPacket: "الحزمة الخارجية",
    innerPacket: "الحزمة الأصلية",
    outerDst: "الوجهة: 203.0.113.7 (بوابة VPN)",
    innerDst: "الوجهة: 10.0.1.20 (الخادم)",
    nested: "الداخلية نائمة داخل الخارجية",
    tunnelHint: "عبور النفق المشفَّر — لا فجوة في شريط التشفير",
    tunnelLabel: "نفق مشفَّر",
    encryptedBand: "شريط التشفير",
    noGap: "لا فجوة فيه",
    outerSrc: "المصدر: ⁦198.51.100.23⁩ (عنوان المقهى العام)",
    snoopHdr: "الترويسة الخارجية المقروءة: ⁦198.51.100.23 ← 203.0.113.7 · UDP 51820⁩",
    snoopSees: "بايتات مبهمة فقط",
    unwrapHint: "الفتح عند البوابة — والرد يعود بالطريقة نفسها",
    gateway: "بوابة VPN",
    wrapperRemoved: "نُزع الغلاف",
    originalForwarded: "الحزمة الأصلية تُمرَّر بعنوانها الأول",
    replyReturns: "الرد يعود مغلَّفًا",
    mapHint: "أنفاق لكل حاجة — كأن المسافة لا وجود لها",
    remoteAccess: "نفق الوصول البعيد",
    siteToSite: "نفق الموقعين",
    branchOffice: "فرع كامل",
    travelingEmployee: "موظف متنقل",
    sameNetwork: "على الشبكة نفسها",
    outerPacketValue: "203.0.113.7 ←",
    innerPacketValue: "10.0.1.20 ←",
  },
  en: {
    lang: "en",
    title: "Virtual Private Network (VPN)",
    cafe: "the café",
    company: "your company",
    openHint: "an exposed road: address visible, contents readable",
    yourDevice: "your device",
    internalServer: "internal server",
    snoop: "the snoop",
    exposedPacket: "10.0.5.7 → 10.0.1.20 · GET /report",
    seesEverything: "sees everything right now",
    sealHint: "the original packet wraps inside an outer one — aimed at the gateway, not the server",
    outerPacket: "outer packet",
    innerPacket: "original packet",
    outerDst: "destination: 203.0.113.7 (VPN gateway)",
    innerDst: "destination: 10.0.1.20 (the server)",
    nested: "the inner one asleep inside the outer",
    tunnelHint: "crossing the encrypted tunnel — not one gap in the band",
    tunnelLabel: "encrypted tunnel",
    encryptedBand: "encryption band",
    noGap: "not one gap in it",
    outerSrc: "source: 198.51.100.23 (the café's public address)",
    snoopHdr: "readable outer header: 198.51.100.23 → 203.0.113.7 · UDP 51820",
    snoopSees: "scrambled bytes only",
    unwrapHint: "unwrapping at the gateway — the reply returns the same way",
    gateway: "VPN gateway",
    wrapperRemoved: "wrapper removed",
    originalForwarded: "forwarded with its first address",
    replyReturns: "the reply returns wrapped",
    mapHint: "a tunnel for every need — as if distance didn't exist",
    remoteAccess: "Remote Access",
    siteToSite: "Site-to-Site",
    branchOffice: "a whole branch",
    travelingEmployee: "a traveling employee",
    sameNetwork: "on the same network",
    outerPacketValue: "→ 203.0.113.7",
    innerPacketValue: "→ 10.0.1.20",
  },
};
