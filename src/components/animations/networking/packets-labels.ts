/* ============================================================
   M35 — Packets scene labels (bilingual contract)
   ============================================================ */

export interface PacketsLabels {
  title: string;
  onePicture: string;
  dozensNote: string;
  dissolveHint: string;
  headerLabel: string;
  payloadLabel: string;
  srcLabel: string;
  dstLabel: string;
  seqLabel: string;
  payloadContent: string;
  envelopeNote: string;
  packetLabel: string;
  pathsHint: string;
  routerReads: string;
  noGroupTrip: string;
  arrivalOrder: string;
  reorderHint: string;
  seqShort: string;
  slotLabel: string;
  lostPacket: string;
  timeoutWait: string;
  retransmitAsk: string;
  replacement: string;
  completeHint: string;
}

export const PACKETS_SCENE_LABELS: Record<"ar" | "en", PacketsLabels> = {
  ar: {
    title: "الحزم",
    onePicture: "صورة واحدة",
    dozensNote: "ما تعرفونه «صورة واحدة» يعبر الشبكة عشرات حزم منفصلة",
    dissolveHint: "الصورة تتحلل إلى مربعات — كل مربع حزمة مستقلة تسافر وحدها",
    headerLabel: "الرأس (Header)",
    payloadLabel: "الحمولة (Payload)",
    srcLabel: "المصدر",
    dstLabel: "الوجهة",
    seqLabel: "الترتيب",
    payloadContent: "بيانات الصورة…",
    envelopeNote: "الرأس هو المظروف · الحمولة هي الرسالة",
    packetLabel: "الحزمة",
    pathsHint: "لا رحلة جماعية — كل حزمة تقرأ طريقها بنفسها",
    routerReads: "الموجِّه يقرأ الرأس ويوجِّه فورًا",
    noGroupTrip: "مواطن مستقل",
    arrivalOrder: "ترتيب الوصول",
    reorderHint: "تصل مبعثرة — وأرقام الترتيب ترصفها في مواضعها",
    seqShort: "رقم الترتيب",
    slotLabel: "الموضع",
    lostPacket: "حزمة ضائعة",
    timeoutWait: "… مهلة … لا حزمة #3",
    retransmitAsk: "طلب إعادة إرسال #3",
    replacement: "حزمة بديلة · طريق جديد",
    completeHint: "حين تصل البديلة تكتمل الصورة بلا فراغ",
  },
  en: {
    title: "Packets",
    onePicture: "one picture",
    dozensNote: "what you call \"one picture\" crosses the network as dozens of separate packets",
    dissolveHint: "the picture dissolves into tiles — each tile an independent packet traveling alone",
    headerLabel: "Header",
    payloadLabel: "Payload",
    srcLabel: "Source",
    dstLabel: "Destination",
    seqLabel: "Sequence",
    payloadContent: "picture data…",
    envelopeNote: "the header is the envelope · the payload is the letter",
    packetLabel: "packet",
    pathsHint: "no group journey — every packet picks its own path",
    routerReads: "the router reads the header and forwards instantly",
    noGroupTrip: "independent citizen",
    arrivalOrder: "arrival order",
    reorderHint: "they arrive scattered — sequence numbers shelve them into place",
    seqShort: "sequence number",
    slotLabel: "slot",
    lostPacket: "lost packet",
    timeoutWait: "… timeout … no packet #3",
    retransmitAsk: "retransmit request #3",
    replacement: "replacement · fresh route",
    completeHint: "when the replacement lands, the picture completes",
  },
};
