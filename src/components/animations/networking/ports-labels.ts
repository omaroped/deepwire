/* ============================================================
   Ports scene labels (bilingual contract)
   AR is the source of truth; EN mirrors 1:1.
   ============================================================ */

export interface PortsLabels {
  /** D18-rtl (w0): the scene mirror key — the phone composition reads
   *  this to run its horizontal layout right-to-left in AR. */
  lang: "ar" | "en";
  title: string;
  device: string;
  oneIp: string;
  note0Title: string;
  note0Lines: string[];
  browser: string;
  videoCall: string;
  game: string;
  /** s1: each packet's destination ip:port (browser, video call, game) */
  dstSockets: [string, string, string];
  bitsNote: string;
  numberHint: string;
  note1Title: string;
  note1Lines: string[];
  wellKnown: string;
  memorized: string;
  client: string;
  server: string;
  socket: string;
  socketHint: string;
  socketFormula: string;
  sourceDest: string;
  ephemeral: string;
  fixed: string;
  osRegistry: string;
  tryPorts: string;
  incoming: string;
  handedTo: string;
}

export const PORTS_SCENE_LABELS: Record<"ar" | "en", PortsLabels> = {
  ar: {
    lang: "ar",
    title: "المنافذ",
    device: "جهازكم",
    oneIp: "عنوان IP واحد للجميع",
    note0Title: "جهاز واحد، ثلاث خدمات",
    note0Lines: [
      "ثلاث حزم تتوافد على الجهاز نفسه،",
      "وكل واحدة موجهة إلى برنامج مختلف.",
    ],
    browser: "المتصفح",
    videoCall: "مكالمة الفيديو",
    game: "اللعبة",
    dstSockets: ["\u2066192.168.1.10:51234\u2069", "\u2066192.168.1.10:5004\u2069", "\u2066192.168.1.10:27015\u2069"],
    bitsNote: "المنفذ يُخزَّن في 16 بتًا",
    numberHint: "رقم يصعد من 0 حتى 65535",
    note1Title: "أكثر من 65 ألف باب",
    note1Lines: ["65,536 قيمة محتملة — كلها في جهازكم الواحد."],
    wellKnown: "الأبواب المعروفة 0–1023",
    memorized: "أرقام ثابتة يحفظها كل مهندس شبكات عن ظهر قلب",
    client: "العميل",
    server: "الخادم",
    socket: "المقبس",
    socketHint: "زوج IP + منفذ لكل طرف من المحادثة",
    socketFormula: "المقبس = IP + منفذ",
    sourceDest: "هذان هما عنوانا الرسالة الحقيقيان.",
    ephemeral: "منفذ مؤقت",
    fixed: "منفذ ثابت",
    osRegistry: "سجل المنافذ في نظام التشغيل",
    tryPorts: "جرِّبوا تغيير المنفذ الوارد — الباب يحدِّد المستلم",
    incoming: "حزمة عائدة",
    handedTo: "سُلِّمت إلى",
  },
  en: {
    lang: "en",
    title: "Ports",
    device: "your device",
    oneIp: "one IP address for everyone",
    note0Title: "One device, three services",
    note0Lines: [
      "Three packets converge on the same device,",
      "each one addressed to a different program.",
    ],
    browser: "Browser",
    videoCall: "Video call",
    game: "Game",
    dstSockets: ["192.168.1.10:51234", "192.168.1.10:5004", "192.168.1.10:27015"],
    bitsNote: "a port is stored in 16 bits",
    numberHint: "a number climbing from 0 to 65535",
    note1Title: "More than 65 thousand doors",
    note1Lines: ["65,536 possible values — all inside your single device."],
    wellKnown: "Well-known doors 0–1023",
    memorized: "Fixed numbers every network engineer knows by heart",
    client: "Client",
    server: "Server",
    socket: "Socket",
    socketHint: "an IP + port pair for each side of the conversation",
    socketFormula: "Socket = IP + port",
    sourceDest: "These two are the message's true addresses.",
    ephemeral: "ephemeral port",
    fixed: "fixed port",
    osRegistry: "OS port registry",
    tryPorts: "Try changing the incoming port — the door decides the recipient",
    incoming: "returning packet",
    handedTo: "handed to",
  },
};
