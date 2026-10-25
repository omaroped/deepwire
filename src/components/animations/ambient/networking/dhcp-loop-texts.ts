/* (ADR-0015 D4): extracted from dhcp-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): DHCP_LOOP_T1 was an Arabic-only constant rendered in
   BOTH languages, and the chips were English literals ("CLIENT",
   "24h") on the Arabic page — the loop now routes its strings through
   DHCP_LOOP_TEXTS[lang]. "DHCP" and the DORA letters stay Latin
   protocol tokens (R6). DHCP_LOOP_LABELS stays byte-identical for
   the eager registry. */
export const DHCP_LOOP_LABELS = {
  ar: "دورة DORA كاملة: اكتشاف فعرض فطلب فإقرار بين العميل والخادم، ثم يمتلئ شريط الإيجار",
  en: "A full DORA cycle: D, O, R and A chain causally between client and server, then the lease bar fills",
};

export interface DhcpLoopTexts {
  t1: string;
  client: string;
  server: string;
  lease: string;
}

export const DHCP_LOOP_TEXTS: Record<"ar" | "en", DhcpLoopTexts> = {
  ar: { t1: "دورة DORA: اكتشاف فعرض فطلب فإقرار، ثم يمتلئ شريط الإيجار", client: "العميل", server: "DHCP", lease: "24 ساعة" },
  en: { t1: "The DORA cycle: discover, offer, request, acknowledge — then the lease bar fills", client: "CLIENT", server: "DHCP", lease: "24h" },
};
