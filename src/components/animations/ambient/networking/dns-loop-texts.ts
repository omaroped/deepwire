/* (ADR-0015 D4): extracted from dns-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): DNS_LOOP_T1/T2/T3 were Arabic-only constants rendered
   in BOTH languages — the loop now routes its strings through
   DNS_LOOP_TEXTS[lang] (the ip-address law). ".com" stays a Latin
   code token (R6). DNS_LOOP_LABELS stays byte-identical for the
   eager registry. */
export const DNS_LOOP_LABELS = {
  ar: "حزمة الاستعلام تصعد الخادم الجذري فخادم .com فالخادم المرجعي، ثم تعود الإجابة خضراء",
  en: "The query packet climbs root, TLD and authoritative servers; the green answer returns",
};

export interface DnsLoopTexts {
  t1: string;
  root: string;
  auth: string;
}

export const DNS_LOOP_TEXTS: Record<"ar" | "en", DnsLoopTexts> = {
  ar: { t1: "الاستعلام يصعد: الجذر فـ .com فالمرجعي، ثم تعود الإجابة", root: "الجذر", auth: "المرجعي" },
  en: { t1: "The query climbs: root, then .com, then the authoritative server — the answer returns", root: "root", auth: "authoritative" },
};
