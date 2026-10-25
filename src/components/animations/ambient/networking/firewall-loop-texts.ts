/* (ADR-0015 D4): extracted from firewall-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): FIREWALL_LOOP_T1 was an Arabic-only constant rendered
   in BOTH languages, and the chips were English literals ("ALLOW
   :443", "deny default", "FW", "LAN") on the Arabic page — the loop
   now routes its strings through FIREWALL_LOOP_TEXTS[lang]. The
   ":443" port token stays Latin (R6). FIREWALL_LOOP_LABELS stays
   byte-identical for the eager registry. */
export const FIREWALL_LOOP_LABELS = {
  ar: "أربع حزم تعبر الجدار: ما يطابق القائمة يعبر وما سواه يسقط في سلّة المنع",
  en: "Four packets meet the wall: matches pass, everything else drops into the deny bin",
};

export interface FirewallLoopTexts {
  t1: string;
  allow: string;
  deny: string;
  fw: string;
  lan: string;
}

export const FIREWALL_LOOP_TEXTS: Record<"ar" | "en", FirewallLoopTexts> = {
  ar: {
    t1: "حزم تصل جدار الحماية: المطابق للقائمة البيضاء يعبر والباقي يسقط في سلّة المنع",
    allow: "السماح :443",
    deny: "المنع افتراضيًا",
    fw: "الجدار",
    lan: "الشبكة المحلية",
  },
  en: {
    t1: "Packets meet the firewall: the whitelisted port passes, the rest drop into the deny bin",
    allow: "ALLOW :443",
    deny: "deny default",
    fw: "FW",
    lan: "LAN",
  },
};
