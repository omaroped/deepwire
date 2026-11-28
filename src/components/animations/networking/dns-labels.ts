/* (ADR-0015 D4): extracted from dns-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* ---------- labels ---------- */

export interface DNSLabels {
  recordValue: string;
  /* FL63 (w6d): the resolver's three questions, RTL-forward in AR */
  questionsValue: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  browser: string;
  host: string;
  nameHint: string;
  why: string;
  whyText: string;
  resolver: string;
  questions: string;
  q1: string;
  q2: string;
  q3: string;
  chainHint: string;
  recursion: string;
  root: string;
  tld: string;
  referral: string;
  rootNote: string;
  rootNoteText: string;
  rootHint: string;
  auth: string;
  recordType: string;
  authHint: string;
  cache: string;
  cacheHint: string;
  /* D16 (d16a): real query fields (QTYPE + QNAME) and the root's NS referral record */
  qDesk: [string, string, string];
  rowsChain: [string, string][];
  referralNs: string;
  rowsRoot: [string, string][];
}

export const DNS_SCENE_LABELS: Record<"ar" | "en", DNSLabels> = {
  ar: {
    lang: "ar",
    title: "نظام أسماء النطاقات DNS",
    browser: "المتصفح",
    host: "الخادم",
    nameHint: "نتصفح بالأسماء، لكن الشبكة تعمل بالعناوين",
    why: "لماذا؟",
    whyText: "البشر يحفظون الأسماء، والموجِّهات تفهم الأرقام فقط — DNS هو المترجم بينهما.",
    resolver: "المحلِّل",
    questions: "ثلاثة أسئلة متتالية",
    q1: "من يعرف نطاق ⁦.com⁩ ؟",
    q2: "من يعرف example.com ؟",
    q3: "ما عنوانه؟",
    chainHint: "سلسلة كاملة من الاستعلامات تجري خلف زيارةٍ واحدة لموقع",
    recursion: "استعلام تِكراري",
    root: "الخادم الجذري",
    tld: "خادم ⁦.com⁩",
    referral: "إحالة إلى خادم ⁦.com⁩",
    rootNote: "الخادم الجذري",
    rootNoteText: "لا يعرف العنوان النهائي — لكنه يعرف من يسأل عنه دائمًا.",
    rootHint: "الجذر يُحيل، والخادم المرجعي هو من يجيب",
    auth: "الخادم المرجعي",
    recordType: "سجل نوع A",
    authHint: "الخادم المرجعي هو المالك الرسمي للسجل — إجابته نهائية",
    cache: "الذاكرة المؤقتة",
    cacheHint: "الاستعلام الثاني عن الاسم نفسه يُجاب فورًا من الذاكرة قبل انتهاء مدة TTL",
    /* FL63 r3 (w6d, ORDERS 00:40): Arabic-Indic prose numerals per the R6
       idiom. BIDI AUTHORING RULE (the r3-digit-probe finding): in the
       panel's dir:ltr value span an all-AN digit chain renders
       logical-first RIGHTMOST — so the string is authored read-first:
       «١ ← ٢ ← ٣» renders as ٣ ← ٢ ← ١ (١ rightmost = the RTL reading
       start, arrows pointing the reading direction), the geometry the
       accepted Western r2 frame drew. The source reads item ← next. */
    questionsValue: "١ ← ٢ ← ٣",
    qDesk: ["من يعرف نطاق ⁦.com⁩ ؟ (⁦com. NS⁩)", "من يعرف example.com ؟ (⁦example.com. NS⁩)", "ما عنوانه؟ (⁦example.com. A⁩)"],
    rowsChain: [["⁦1⁩ · QTYPE ⁦NS⁩", "⁦com.⁩"], ["⁦2⁩ · QTYPE ⁦NS⁩", "⁦example.com.⁩"], ["⁦3⁩ · QTYPE ⁦A⁩", "⁦example.com.⁩"]],
    referralNs: "⁦NS a.gtld-servers.net · 192.5.6.30⁩",
    rowsRoot: [["سجل ⁦NS⁩", "⁦a.gtld-servers.net⁩"], ["عنوانه ⁦A⁩", "⁦192.5.6.30⁩"]],
    recordValue: "93.184.216.34 ← example.com",
  },
  en: {
    lang: "en",
    title: "The Domain Name System (DNS)",
    browser: "Browser",
    host: "Server",
    nameHint: "We browse by names, but the network speaks addresses",
    why: "Why?",
    whyText: "Humans remember names while routers understand numbers — DNS translates between them.",
    resolver: "Resolver",
    questions: "Three questions in sequence",
    q1: "Who knows the .com domain?",
    q2: "Who knows example.com?",
    q3: "What is its address?",
    chainHint: "A whole chain of queries runs behind a single site visit",
    /* FL18 (w7c, ORDERS 19:40 arbitration): "Recursion", not "Recursive
       query" — the s2 mobile label is a middle-anchored MixedLbl at
       (780, 84) riding directly under the dotted recursion curve's low
       tail (x <= 665 u), and the longer string's bbox top-left corner
       grazed the curve at 390/360 (2 frozen label-crosses-line rows,
       evidence/FL18/w7c/dns-red). The shorter term pulls both bbox ends
       clear of the tail; the desktop scene (dns-scene.tsx) lifts this
       same label above its curve, so the shorter string only helps. */
    recursion: "Recursion",
    root: "Root server",
    tld: ".com server",
    referral: "Referral to the .com server",
    rootNote: "The root server",
    rootNoteText: "It never knows the final address — but it always knows who to ask.",
    rootHint: "The root refers; the authoritative server answers",
    auth: "Authoritative server",
    recordType: "A-type record",
    authHint: "The authoritative server owns the record — its answer is final",
    cache: "Cache",
    cacheHint: "A second lookup for the same name is answered instantly from cache until TTL expires",
    questionsValue: "1 → 2 → 3",
    qDesk: ["Who knows the .com domain? (com. NS)", "Who knows example.com? (example.com. NS)", "What is its address? (example.com. A)"],
    rowsChain: [["1 · QTYPE NS", "com."], ["2 · QTYPE NS", "example.com."], ["3 · QTYPE A", "example.com."]],
    referralNs: "NS a.gtld-servers.net · 192.5.6.30",
    rowsRoot: [["NS record", "a.gtld-servers.net"], ["its A address", "192.5.6.30"]],
    recordValue: "example.com → 93.184.216.34",
  },
};

