/* (ADR-0015 D4): extracted from tcp-udp-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* ---------- labels ---------- */

export interface TcpUdpLabels {
  /* D18-rtl (w0b): the lang key rides the labels tree — the phone
     compositions mirror the sequence direction per lang (the dhcp
     precedent: dhcp-labels.ts lang key + -ar steps file). */
  lang: "ar" | "en";
  title: string;
  tcpTraits: string;
  udpTraits: string;
  ordered: string;
  unordered: string;
  client: string;
  server: string;
  established: string;
  timeoutSilence: string;
  timeoutHint: string;
  lostNoRetry: string;
  udpHint: string;
  useCaseHint: string;
}

export const TCP_UDP_SCENE_LABELS: Record<"ar" | "en", TcpUdpLabels> = {
  ar: {
    lang: "ar",
    title: "TCP مقابل UDP",
    tcpTraits: "موثوق · مرتَّب · بطيء نسبيًا",
    udpTraits: "سريع · بلا اتصال · بلا ضمان",
    ordered: "الحزم تصل مرتَّبة ومضمونة",
    unordered: "الحزم مستقلة، قد تضيع",
    client: "العميل",
    server: "الخادم",
    established: "الاتصال ESTABLISHED ✓",
    timeoutSilence: "… صمت … لا إعادة إرسال قبل انتهاء المهلة",
    timeoutHint: "المهلة (Timeout) هي ثمن الموثوقية: انتظار قبل التكرار",
    lostNoRetry: "ضاعت — ولا إعادة إرسال",
    udpHint: "UDP يرسل باستمرار دون انتظار إشعارات الاستلام (ACK)",
    useCaseHint: "القاعدة: الكمال يختار TCP، والآنية تختار UDP",
  },
  en: {
    lang: "en",
    title: "TCP vs UDP",
    tcpTraits: "Reliable · ordered · slower",
    udpTraits: "Fast · connectionless · no guarantees",
    ordered: "Packets arrive ordered and guaranteed",
    unordered: "Datagrams are independent; may be lost",
    client: "Client",
    server: "Server",
    established: "Connection ESTABLISHED ✓",
    timeoutSilence: "… silence … no retransmit until the timeout expires",
    timeoutHint: "The timeout is the price of reliability: wait, then repeat",
    lostNoRetry: "Lost — and never retried",
    udpHint: "UDP streams continuously without waiting for acknowledgments",
    useCaseHint: "The rule: completeness chooses TCP, liveness chooses UDP",
  },
};

