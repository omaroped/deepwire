/* ============================================================
   Subnetting scene labels (bilingual contract)
   ============================================================ */

export interface SubnettingLabels {
  borrowedRange: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  oneNetHint: string;
  broadcastDomain: string;
  everyoneHears: string;
  networkPart: string;
  hostPart: string;
  borrowHint: string;
  borrowed: string;
  subnetsCount: string;
  subnetSize: string;
  mathHint: string;
  borrowedTwo: string;
  mathLine2: string;
  mathNote: string;
  reservedHint: string;
  networkAddr: string;
  broadcastAddr: string;
  usableChip: string;
  reservedTag: string;
  mapHint: string;
  accounting: string;
  engineering: string;
  admin: string;
  guests: string;
  rangeOf: (i: number) => string;
  /* D16 d16b: dotted mask per prefix (/24 /25 /26) and full CIDR per subnet. */
  maskOf: (i: number) => string;
  cidrOf: (i: number) => string;
  containedChip: string;
  routerLabel: string;
}

export const SUBNETTING_SCENE_LABELS: Record<"ar" | "en", SubnettingLabels> = {
  ar: {
    lang: "ar",
    title: "تقسيم الشبكات",
    oneNetHint: "شبكة /24 واحدة: 256 عنوانًا في نطاق بث واحد — الجميع يسمع كل شيء",
    broadcastDomain: "نطاق بث واحد",
    everyoneHears: "رسالة واحدة تضيء الجميع معًا",
    networkPart: "جزء الشبكة",
    hostPart: "جزء المضيف",
    borrowHint: "نستعير بتين من المضيف — مع كل بت تتضاعف الشبكات وينقص الحجم إلى النصف",
    borrowed: "بتان مستعاران",
    subnetsCount: "4 شبكات فرعية",
    subnetSize: "64 عنوانًا لكل شبكة",
    mathHint: "لا عناوين جديدة — حدود أعيد رسمها",
    borrowedTwo: "بتان مستعاران ← 4 شبكات",
    mathLine2: "256 ÷ 4 = 64 عنوانًا لكل شبكة",
    mathNote: "4 × 64 = 256 — الأصل يعود دائمًا",
    reservedHint: "في كل شبكة فرعية عنوانان محجوزان — يبقى 62 صالحًا",
    networkAddr: "عنوان الشبكة",
    broadcastAddr: "عنوان البث",
    usableChip: "62 عنوانًا صالحًا للأجهزة",
    reservedTag: "محجوز",
    mapHint: "أربعة أحياء مستقلة — رسالة المحاسبة لا تُسمَع في الهندسة",
    accounting: "المحاسبة",
    engineering: "الهندسة",
    admin: "الإدارة",
    guests: "الضيوف",
    rangeOf: (i: number) => [".0 – .63", ".64 – .127", ".128 – .191", ".192 – .255"][i],
    maskOf: (i: number) => ["255.255.255.0", "255.255.255.128", "255.255.255.192"][i],
    cidrOf: (i: number) => ["192.168.1.0/26", "192.168.1.64/26", "192.168.1.128/26", "192.168.1.192/26"][i],
    containedChip: "البث محصور داخل الحي",
    routerLabel: "الموجِّه",
    borrowedRange: "/26 ← /24",
  },
  en: {
    lang: "en",
    title: "Subnetting",
    oneNetHint: "one /24 network: 256 addresses in a single broadcast domain — everyone hears everything",
    broadcastDomain: "one broadcast domain",
    everyoneHears: "one message lights everyone at once",
    networkPart: "network part",
    hostPart: "host part",
    borrowHint: "two bits borrowed from the host — each bit doubles the subnets and halves the size",
    borrowed: "two borrowed bits",
    subnetsCount: "4 subnets",
    subnetSize: "64 addresses each",
    mathHint: "no new addresses — just redrawn borders",
    borrowedTwo: "two borrowed bits → 4 subnets",
    mathLine2: "256 ÷ 4 = 64 addresses per subnet",
    mathNote: "4 × 64 = 256 — the original always returns",
    reservedHint: "two reserved addresses per subnet — 62 remain usable",
    networkAddr: "network address",
    broadcastAddr: "broadcast address",
    usableChip: "62 usable addresses",
    reservedTag: "reserved",
    mapHint: "four independent neighborhoods — accounting's traffic is never heard in engineering",
    accounting: "Accounting",
    engineering: "Engineering",
    admin: "Admin",
    guests: "Guests",
    rangeOf: (i: number) => [".0 – .63", ".64 – .127", ".128 – .191", ".192 – .255"][i],
    maskOf: (i: number) => ["255.255.255.0", "255.255.255.128", "255.255.255.192"][i],
    cidrOf: (i: number) => ["192.168.1.0/26", "192.168.1.64/26", "192.168.1.128/26", "192.168.1.192/26"][i],
    containedChip: "broadcast contained inside the neighborhood",
    routerLabel: "Router",
    borrowedRange: "/24 → /26",
  },
};
