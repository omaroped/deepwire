/* ============================================================
   Router vs Switch scene labels (bilingual contract)
   ============================================================ */

export interface RouterSwitchLabels {
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  lanHint: string;
  switchLabel: string;
  frameTo: string;
  portLit: string;
  learnHint: string;
  macTable: string;
  tableHeader: string;
  startedEmpty: string;
  floodHint: string;
  broadcastMsg: string;
  fenceLabel: string;
  fenceStops: string;
  gatewayHint: string;
  directBlocked: string;
  gatewayChip: string;
  routingTable: string;
  routeRow1: string;
  routeRow2: string;
  nextHop: string;
  teamHint: string;
  homeRouter: string;
  insideSwitch: string;
  insideRouter: string;
  toInternet: string;
}

export const ROUTER_SWITCH_SCENE_LABELS: Record<"ar" | "en", RouterSwitchLabels> = {
  ar: {
    lang: "ar",
    title: "الموجِّه مقابل المبدِّل",
    lanHint: "خمسة أجهزة ومبدِّل واحد — الإطار يحمل عنوان MAC للوجهة",
    switchLabel: "المبدِّل",
    frameTo: "إطار إلى MAC الهاتف",
    portLit: "أضاء المنفذ الصحيح لحظة التسليم",
    learnHint: "كل إطار يصل يُسجَّل مصدره ومنفذه — هكذا يتعلّم المبدِّل",
    macTable: "جدول MAC",
    tableHeader: "العنوان ← المنفذ",
    startedEmpty: "بدأ الجدول فارغًا ففاضت الإطارات من كل المنافذ",
    floodHint: "البث يخرج من كل المنافذ في آن واحد — ولا يتوقف إلا عند الموجِّه",
    broadcastMsg: "رسالة بث",
    fenceLabel: "سياج نطاق البث",
    fenceStops: "البث لا يعبر",
    gatewayHint: "الوجهة خارج الحي — فتُسلَّم الحزمة أولًا إلى البوابة الافتراضية",
    directBlocked: "لا طريق مباشر",
    gatewayChip: "البوابة الافتراضية",
    routingTable: "جدول التوجيه",
    routeRow1: "⁦LAN ← 192.168.1.0/24⁩",
    routeRow2: "WAN ← 0.0.0.0/0",
    nextHop: "الخطوة التالية",
    teamHint: "المبدِّل يُبلِّغ داخل الحي — والموجِّه يفتح الباب نحو العالم",
    homeRouter: "موجِّهكم المنزلي: علبة واحدة، دوران",
    insideSwitch: "مبدِّل داخلي",
    insideRouter: "موجِّه",
    toInternet: "إلى الإنترنت",
  },
  en: {
    lang: "en",
    title: "Router vs Switch",
    lanHint: "five devices, one switch — the frame carries the destination MAC",
    switchLabel: "Switch",
    frameTo: "a frame to the phone's MAC",
    portLit: "the correct port lights at delivery",
    learnHint: "every arriving frame records its source and port — that is how a switch learns",
    macTable: "MAC table",
    tableHeader: "address → port",
    startedEmpty: "the table began empty, so frames flooded every port",
    floodHint: "broadcast leaves every port at once — and stops only at the router",
    broadcastMsg: "a broadcast message",
    fenceLabel: "broadcast-domain fence",
    fenceStops: "broadcasts don't cross",
    gatewayHint: "the destination is outside — the packet is handed to the default gateway first",
    directBlocked: "no direct path",
    gatewayChip: "default gateway",
    routingTable: "routing table",
    routeRow1: "192.168.1.0/24 → LAN",
    routeRow2: "0.0.0.0/0 → WAN",
    nextHop: "next hop",
    teamHint: "the switch forwards inside the neighborhood — the router opens the door to the world",
    homeRouter: "your home router: one box, two roles",
    insideSwitch: "internal switch",
    insideRouter: "router",
    toInternet: "to the internet",
  },
};
