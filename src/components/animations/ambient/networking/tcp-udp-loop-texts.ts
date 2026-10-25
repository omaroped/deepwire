/* (ADR-0015 D4): extracted from tcp-udp-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): TCP_UDP_LOOP_T1 was an Arabic-only constant rendered
   in BOTH languages — the loop now routes the title through
   TCP_UDP_LOOP_TEXTS[lang]. SYN / SYN-ACK / ACK / TCP / UDP stay
   Latin protocol tokens (R6). TCP_UDP_LOOP_LABELS stays
   byte-identical for the eager registry. */
export const TCP_UDP_LOOP_LABELS = {
  ar: "المصافحة الثلاثية لـ TCP تتسلسل سببيًا ثم تدفّق حزم UDP بلا اتصال وإحداها تضيع",
  en: "TCP's three-way handshake chains causally, then UDP datagrams stream connectionless and one is lost",
};

export interface TcpUdpLoopTexts {
  t1: string;
}

export const TCP_UDP_LOOP_TEXTS: Record<"ar" | "en", TcpUdpLoopTexts> = {
  ar: { t1: "TCP مصافحة ثلاثية ثم تدفق، UDP بلا اتصال وإحدى حزمه تضيع" },
  en: { t1: "TCP handshakes in three steps then flows; UDP streams connectionless and loses one" },
};
