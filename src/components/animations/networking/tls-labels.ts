/* ============================================================
   TLS scene labels (bilingual contract)
   ============================================================ */

export interface TlsLabels {
  title: string;
  client: string;
  server: string;
  helloHint: string;
  clientHello: string;
  suitesRow: string;
  keyShareRow: string;
  suitesValue: string;
  certHint: string;
  serverHello: string;
  chosenSuite: string;
  certificate: string;
  chainTitle: string;
  siteCert: string;
  intermediateCert: string;
  rootCert: string;
  trustStore: string;
  identityConfirmed: string;
  keysHint: string;
  clientPrivate: string;
  serverPrivate: string;
  sendsLabel: string;
  sharedSecret: string;
  tapLabel: string;
  tapSees: string;
  keyNeverTraveled: string;
  sessionHint: string;
  symmetricChip: string;
  scrambledPacket: string;
  unlocksOnArrival: string;
  finishedHint: string;
  finishedMsg: string;
  integritySeal: string;
  oneRtt: string;
  padlockHttps: string;
}

export const TLS_SCENE_LABELS: Record<"ar" | "en", TlsLabels> = {
  ar: {
    title: "أمان طبقة النقل TLS",
    client: "العميل",
    server: "الخادم",
    helloHint: "التحية الأولى: أطقم التشفير والمفتاح المؤقت",
    clientHello: "ClientHello",
    suitesRow: "أطقم التشفير",
    keyShareRow: "مفتاح مؤقت (ECDHE)",
    suitesValue: "TLS_AES_128_GCM_SHA256 …",
    certHint: "الخادم يجيب — ثم تعرض الشهادة سلسلة الثقة",
    serverHello: "ServerHello",
    chosenSuite: "المختار: \u2066TLS_AES_128_GCM_SHA256\u2069",
    certificate: "Certificate",
    chainTitle: "سلسلة الثقة",
    siteCert: "شهادة example.com",
    intermediateCert: "شهادة وسيط",
    rootCert: "شهادة جذر",
    trustStore: "مخزن الثقة في المتصفح",
    identityConfirmed: "الهوية مؤكدة",
    keysHint: "التبادل الإيمائي — المفتاح المشترك يتكوّن عند الطرفين معًا",
    clientPrivate: "مفتاح خاص a",
    serverPrivate: "مفتاح خاص b",
    sendsLabel: "يُرسل",
    sharedSecret: "المفتاح المشترك g^ab",
    tapLabel: "المتنصت",
    tapSees: "؟؟؟؟",
    keyNeverTraveled: "المفتاح لم يعبر الأسلاك قط",
    sessionHint: "الجلسة بدأت — كل بايت بتشفير متماثل سريع",
    symmetricChip: "\u2066AES-GCM\u2069 · تشفير متماثل",
    scrambledPacket: "محتوى مبهم",
    unlocksOnArrival: "تُفك فور الوصول",
    finishedHint: "رسالتا Finished تعبران — والقفل يظهر في جولة واحدة",
    finishedMsg: "Finished",
    integritySeal: "تأكيد السلامة",
    oneRtt: "جولة واحدة · \u20661-RTT\u2069",
    padlockHttps: "https",
  },
  en: {
    title: "Transport Layer Security (TLS)",
    client: "client",
    server: "server",
    helloHint: "the first greeting: cipher suites and the ephemeral key",
    clientHello: "ClientHello",
    suitesRow: "cipher suites",
    keyShareRow: "ephemeral key (ECDHE)",
    suitesValue: "TLS_AES_128_GCM_SHA256 …",
    certHint: "the server answers — then the certificate shows the chain of trust",
    serverHello: "ServerHello",
    chosenSuite: "chosen: TLS_AES_128_GCM_SHA256",
    certificate: "Certificate",
    chainTitle: "chain of trust",
    siteCert: "example.com cert",
    intermediateCert: "intermediate cert",
    rootCert: "root cert",
    trustStore: "browser trust store",
    identityConfirmed: "identity confirmed",
    keysHint: "the ephemeral exchange — the shared key forms at both ends together",
    clientPrivate: "private key a",
    serverPrivate: "private key b",
    sendsLabel: "sends",
    sharedSecret: "shared key g^ab",
    tapLabel: "the tap",
    tapSees: "????",
    keyNeverTraveled: "the key never crossed the wire",
    sessionHint: "the session begins — every byte with fast symmetric encryption",
    symmetricChip: "AES-GCM · symmetric",
    scrambledPacket: "scrambled contents",
    unlocksOnArrival: "unlocks on arrival",
    finishedHint: "two Finished messages cross — and the padlock appears in one round trip",
    finishedMsg: "Finished",
    integritySeal: "integrity sealed",
    oneRtt: "one round trip · 1-RTT",
    padlockHttps: "https",
  },
};
