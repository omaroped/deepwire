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
  /* D16: real header sizes + service ports (narration states the same) */
  tcpHeader: string;
  udpHeader: string;
  datagramHdr: string;
  portTags: [string, string, string, string, string, string];
  /* phone s4/s5: the datagram tags and the use-case names, per locale (the AR
     page showed "datagram 1" and "Video Stream" in English) */
  datagramTag: string;
  useHttp: string;
  useSsh: string;
  useMail: string;
  useVideo: string;
  useVoip: string;
  useGame: string;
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
    timeoutHint: "المهلة هي ثمن الموثوقية: انتظار قبل التكرار",
    lostNoRetry: "ضاعت ولن تُعاد",
    udpHint: "UDP يرسل باستمرار دون انتظار إشعارات الاستلام (ACK)",
    useCaseHint: "القاعدة: الكمال يختار TCP، والآنية تختار UDP",
    tcpHeader: "ترويسة TCP: 20 بايت",
    udpHeader: "ترويسة UDP: 8 بايت",
    datagramHdr: "ترويسة 8 بايت",
    portTags: ["TCP 443", "TCP 22", "TCP 25", "UDP 5004", "UDP 5060", "UDP 27015"],
    datagramTag: "مخطّط بيانات",
    useHttp: "\u2066HTTP/HTTPS\u2069",
    useSsh: "\u2066SSH\u2069",
    useMail: "البريد \u2066SMTP\u2069",
    useVideo: "بثّ الفيديو",
    useVoip: "المكالمات الصوتية",
    useGame: "الألعاب عبر الشبكة",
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
    lostNoRetry: "Lost — never resent",
    udpHint: "UDP streams continuously without waiting for acknowledgments",
    useCaseHint: "The rule: completeness chooses TCP, liveness chooses UDP",
    tcpHeader: "TCP header: 20 B",
    udpHeader: "UDP header: 8 B",
    datagramHdr: "8 B header",
    portTags: ["TCP 443", "TCP 22", "TCP 25", "UDP 5004", "UDP 5060", "UDP 27015"],
    datagramTag: "datagram",
    useHttp: "HTTP/HTTPS",
    useSsh: "SSH",
    useMail: "Email SMTP",
    useVideo: "Video Stream",
    useVoip: "VoIP Calls",
    useGame: "Online Gaming",
  },
};

