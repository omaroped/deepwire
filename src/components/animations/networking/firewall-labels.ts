/* ============================================================
   Firewall scene labels (bilingual contract)
   ============================================================ */

export interface FirewallLabels {
  /* D18-rtl (w4d): the lang key rides the labels tree — the phone
     compositions mirror the sequence direction per lang (the tcp-udp/
     dhcp precedent). */
  lang: "ar" | "en";
  title: string;
  wallHint: string;
  internalNet: string;
  internet: string;
  firewall: string;
  singleGate: string;
  rulesHint: string;
  ruleDeny23: string;
  ruleAllow443: string;
  ruleMore: string;
  packet443: string;
  firstMatch: string;
  noMatch: string;
  passes: string;
  statelessHint: string;
  requestOut: string;
  replyBlocked: string;
  judgedAlone: string;
  statefulHint: string;
  connTable: string;
  connRow: string;
  connRowShort: string;
  reqFields: string;
  replyFields: string;
  rowsStateless: [string, string][];
  connMatched: string;
  fakeReply: string;
  stoppedAtThreshold: string;
  defaultHint: string;
  whitelist: string;
  denyBin: string;
  denyDefault: string;
  onlyExceptions: string;
}

export const FIREWALL_SCENE_LABELS: Record<"ar" | "en", FirewallLabels> = {
  ar: {
    lang: "ar",
    title: "جدار الحماية",
    wallHint: "كل الطرق بين النصفين تمر من بوابة واحدة — لا طريق آخر",
    internalNet: "الشبكة الداخلية",
    internet: "الإنترنت",
    firewall: "جدار الحماية",
    singleGate: "بوابة واحدة",
    rulesHint: "القواعد تُفحص بالترتيب — وأول تطابق يحسم",
    ruleDeny23: "⁦1 · DENY port 23⁩",
    ruleAllow443: "⁦2 · ALLOW port 443⁩",
    /* D16 (ORDERS 02:16): the third row was a bare «…» — a rules table
       must show REAL policy. The default-deny tail is the real-world
       semantics (the iptables default policy): first match wins, and
       packet :443 matches rule 2 before this row is ever reached.
       (Landed as a follow-up commit — the original evidence commit rode
       a worktree clobbered by a concurrent session's git operation.) */
    ruleMore: "3 · رفض كل الباقي",
    packet443: "حزمة :443",
    firstMatch: "أول تطابق يحسم",
    noMatch: "لا تطابق",
    passes: "تمر",
    statelessHint: "جدار عديم الحالة لا يتذكر الطلب — فالرد المشروع يُوقف كمتسلل",
    requestOut: "طلب خارج",
    replyBlocked: "الرد أُوقف",
    judgedAlone: "كل حزمة تُحكم عليها وحدها",
    statefulHint: "جدول الاتصالات يتذكّر — فالرد المطابق يعبر فورًا",
    connTable: "جدول الاتصالات",
    connRow: "⁦conn 1 · 192.168.1.20:52113 إلى 93.184.216.34:443 · TCP⁩",
    connRowShort: "⁦conn 1 · :52113 إلى :443⁩",
    reqFields: "⁦192.168.1.20:52113 إلى 93.184.216.34:443⁩",
    replyFields: "⁦93.184.216.34:443 إلى 192.168.1.20:52113⁩",
    rowsStateless: [["طلب خارج · من", "⁦192.168.1.20:52113⁩"], ["طلب خارج · إلى", "⁦93.184.216.34:443⁩"], ["الرد الموقوف · من", "⁦93.184.216.34:443⁩"], ["الرد الموقوف · إلى", "⁦192.168.1.20:52113⁩"]],
    connMatched: "الرقم طابق الدفتر",
    fakeReply: "رد مزعوم",
    stoppedAtThreshold: "أُوقفت عند العتبة",
    defaultHint: "كل شيء ممنوع افتراضيًا — والاستثناءات وحدها تمر",
    whitelist: "القائمة البيضاء: :443 · :53",
    denyBin: "سلّة المنع",
    denyDefault: "المنع الافتراضي",
    onlyExceptions: "الاستثناءات وحدها تمر",
  },
  en: {
    lang: "en",
    title: "Firewall",
    wallHint: "every route between the two halves passes one gate — no other path",
    internalNet: "internal network",
    internet: "internet",
    firewall: "firewall",
    singleGate: "a single gate",
    rulesHint: "rules are examined in order — the first match decides",
    ruleDeny23: "1 · DENY port 23",
    ruleAllow443: "2 · ALLOW port 443",
    /* D16 (ORDERS 02:16): a real default-deny tail, not «…» — the
       Arabic note above carries the rationale; :443 matches rule 2
       first either way. */
    ruleMore: "3 · DENY everything else",
    packet443: "packet :443",
    firstMatch: "the first match decides",
    noMatch: "no match",
    passes: "passes",
    statelessHint: "a stateless firewall forgets the request — the legitimate reply is stopped as an intruder",
    requestOut: "request out",
    replyBlocked: "reply stopped",
    judgedAlone: "every packet is judged alone",
    statefulHint: "the connection table remembers — the matching reply crosses instantly",
    connTable: "connection table",
    connRow: "conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP",
    connRowShort: "conn 1 · :52113 → :443",
    reqFields: "192.168.1.20:52113 → 93.184.216.34:443",
    replyFields: "93.184.216.34:443 → 192.168.1.20:52113",
    rowsStateless: [["request out · from", "192.168.1.20:52113"], ["request out · to", "93.184.216.34:443"], ["reply stopped · from", "93.184.216.34:443"], ["reply stopped · to", "192.168.1.20:52113"]],
    connMatched: "the number matched the ledger",
    fakeReply: "a fake reply",
    stoppedAtThreshold: "stopped at the threshold",
    defaultHint: "everything denied by default — exceptions alone pass",
    whitelist: "whitelist: :443 · :53",
    denyBin: "the deny bin",
    denyDefault: "deny by default",
    onlyExceptions: "exceptions alone pass",
  },
};
