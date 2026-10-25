/* (ADR-0015 D4): extracted from tls-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): TLS_LOOP_T1 was an Arabic-only constant rendered in
   BOTH languages, and the endpoint chips were English literals
   ("client", "server") on the Arabic page — the loop now routes its
   strings through TLS_LOOP_TEXTS[lang]. The handshake message names
   (ClientHello, ServerHello + Certificate, Finished) and "1-RTT"
   stay Latin protocol tokens (R6). TLS_LOOP_LABELS stays
   byte-identical for the eager registry. */
export const TLS_LOOP_LABELS = {
  ar: "مصافحة TLS بثلاث رسائل متسلسلة سببيًا ثم بيانات مشفرة تعبر الطريق والقفل يظهر",
  en: "A three-message TLS handshake chained causally, then encrypted data crosses while the padlock shows",
};

export interface TlsLoopTexts {
  t1: string;
  client: string;
  server: string;
}

export const TLS_LOOP_TEXTS: Record<"ar" | "en", TlsLoopTexts> = {
  ar: { t1: "مصافحة TLS 1.3 بجولة واحدة ثم بيانات مشفرة تعبر الطريق", client: "العميل", server: "الخادم" },
  en: { t1: "The TLS 1.3 one-round-trip handshake, then encrypted data crosses the wire", client: "client", server: "server" },
};
