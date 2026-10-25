/* (ADR-0015 D4): extracted from http-https-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): HTTP_HTTPS_LOOP_T1 was an Arabic-only constant
   rendered in BOTH languages, and the endpoint labels were English
   literals ("browser", "server") on the Arabic page — the loop now
   routes its strings through HTTP_HTTPS_LOOP_TEXTS[lang]. "TLS",
   "TLS 1.3", "https://" and ":443" stay Latin protocol tokens (R6).
   HTTP_HTTPS_LOOP_LABELS stays byte-identical for the lazy registry. */
export const HTTP_HTTPS_LOOP_LABELS = {
  ar: "طلب HTTPS يسافر بايتات مبهمة داخل نفق TLS ذهابًا وإيابًا والقفل يضيء",
  en: "An HTTPS request travels as scrambled bytes through the TLS tunnel both ways while the padlock glows",
};

export interface HttpHttpsLoopTexts {
  t1: string;
  browser: string;
  server: string;
}

export const HTTP_HTTPS_LOOP_TEXTS: Record<"ar" | "en", HttpHttpsLoopTexts> = {
  ar: { t1: "الطلب يسافر مبهمًا داخل نفق TLS والقفل يضيء في شريط المتصفح", browser: "المتصفح", server: "الخادم" },
  en: { t1: "The request travels scrambled inside the TLS tunnel while the padlock glows", browser: "browser", server: "server" },
};
