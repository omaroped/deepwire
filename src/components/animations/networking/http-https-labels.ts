/* ============================================================
   HTTP/HTTPS scene labels (bilingual contract)
   ============================================================ */

export interface HttpHttpsLabels {
  /* D18-rtl (w4e): the lang key rides the labels tree — the phone
     compositions mirror the sequence direction per lang (the tcp-udp/
     dhcp/vpn/firewall precedent). */
  lang: "ar" | "en";
  title: string;
  requestHint: string;
  browser: string;
  server: string;
  requestLine: string;
  hostRow: string;
  agentRow: string;
  langRow: string;
  responseHint: string;
  statusOk: string;
  contentTypeRow: string;
  bodyLabel: string;
  weatherPage: string;
  methodsHint: string;
  verbsLine1: string;
  verbsLine2: string;
  methodGet: string;
  methodPost: string;
  methodPut: string;
  methodDelete: string;
  resource: string;
  codesHint: string;
  code200: string;
  code301: string;
  code404: string;
  code500: string;
  family2: string;
  family3: string;
  family4: string;
  family5: string;
  httpsHint: string;
  tunnelLine1: string;
  tunnelLine2: string;
  tunnelLabel: string;
  scrambled: string;
  padlockLabel: string;
  sameDialogue: string;
}

export const HTTP_HTTPS_SCENE_LABELS: Record<"ar" | "en", HttpHttpsLabels> = {
  ar: {
    lang: "ar",
    title: "\u2066HTTP\u2069 و \u2066HTTPS\u2069",
    requestHint: "السطر الأول: الطريقة ثم المسار — وتحته الترويسات",
    browser: "المتصفح",
    server: "الخادم",
    requestLine: "⁦GET /weather⁩",
    hostRow: "Host: example.com",
    agentRow: "⁦User-Agent: Firefox⁩",
    langRow: "⁦Accept-Language: ar⁩",
    responseHint: "رمز الحالة ثم نوع المحتوى ثم الجسم يتدفق",
    statusOk: "⁦HTTP/1.1 200 OK⁩",
    contentTypeRow: "Content-Type: text/html",
    bodyLabel: "الجسم: صفحة الطقس",
    weatherPage: "صفحة الطقس",
    methodsHint: "أفعال الطلب — كل فعل تصرف مختلف على المورد نفسه",
    verbsLine1: "أفعال الطلب —",
    verbsLine2: "كل فعل تصرف مختلف على المورد نفسه",
    methodGet: "يجلب المورد",
    methodPost: "يرسل بيانات جديدة",
    methodPut: "يحدِّث المورد",
    methodDelete: "يحذف المورد",
    resource: "المورد: \u2066/articles/7\u2069",
    codesHint: "أختام الحالة — تذكّروا التقسيم",
    code200: "نجاح",
    code301: "تحويل دائم",
    code404: "لا وجود للعنوان",
    code500: "تعثر في الخادم",
    family2: "\u20662xx\u2069 نجاح",
    family3: "\u20663xx\u2069 إعادة توجيه",
    family4: "\u20664xx\u2069 خطأ من طرفكم",
    family5: "\u20665xx\u2069 خطأ من الخادم",
    httpsHint: "الحوار ذاته داخل نفق \u2066TLS\u2069 — لا وسيط يقرأه",
    tunnelLine1: "الحوار ذاته داخل نفق \u2066TLS\u2069 —",
    tunnelLine2: "لا وسيط يقرأه",
    tunnelLabel: "نفق \u2066TLS\u2069",
    scrambled: "بايتات مبهمة",
    padlockLabel: "القفل",
    sameDialogue: "\u2066HTTPS\u2069: الحوار نفسه، مغلقًا",
  },
  en: {
    lang: "en",
    title: "HTTP & HTTPS",
    requestHint: "the first line: method then path — headers below",
    browser: "browser",
    server: "server",
    requestLine: "GET /weather",
    hostRow: "Host: example.com",
    agentRow: "User-Agent: Firefox",
    langRow: "Accept-Language: ar",
    responseHint: "status code, content type, then the body streams",
    statusOk: "HTTP/1.1 200 OK",
    contentTypeRow: "Content-Type: text/html",
    bodyLabel: "body: the weather page",
    weatherPage: "weather page",
    methodsHint: "the request verbs — each a different action on the same resource",
    verbsLine1: "the request verbs —",
    verbsLine2: "each a different action on the same resource",
    methodGet: "fetches the resource",
    methodPost: "submits new data",
    methodPut: "updates the resource",
    methodDelete: "removes the resource",
    resource: "resource: /articles/7",
    codesHint: "the status stamps — remember the split",
    code200: "success",
    code301: "permanent redirect",
    code404: "not found",
    code500: "server stumbled",
    family2: "2xx success",
    family3: "3xx redirection",
    family4: "4xx your side's error",
    family5: "5xx server's error",
    httpsHint: "the same dialogue inside a TLS tunnel — no intermediary reads it",
    tunnelLine1: "the same dialogue inside a TLS tunnel —",
    tunnelLine2: "no intermediary reads it",
    tunnelLabel: "TLS tunnel",
    scrambled: "scrambled bytes",
    padlockLabel: "padlock",
    sameDialogue: "HTTPS: the same dialogue, sealed",
  },
};
