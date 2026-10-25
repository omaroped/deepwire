/* (ADR-0015 D4 + D16 loop rebuild) loop texts — AR truth + EN mirror,
   picked once per mount. Grounded in the nat guided scene's story
   (§8: NAT rewriting `src 192.168.1.10:51034 → 203.0.113.7:40001`
   with the translation table row as the idea): the private packet
   leaves the host, the gateway rewrites the source and records the
   row, the rewritten packet crosses out, and the reply returns
   through the SAME row's inverse lookup. Code tokens
   (192.168.1.10:51034, 203.0.113.7:40001) stay Latin in the samples
   module — never in prose. */
type LoopTexts = {
  ariaTitle: string;
  hostName: string;
  srvName: string;
  colInside: string;
  colOutside: string;
  capBeat1: string;
  capBeat2: string;
  capBeat3: string;
};

export const NAT_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "دورة NAT كاملة على ساعة واحدة: الحزمة الخاصة تغادر الجهاز، فتنبض صف الترجمة وتُستبدل الهوية المصدرية، وتعبر الحزمة العامة إلى الخادم، ويعود الرد بالبحث العكسي في الصف نفسه",
    hostName: "المضيف",
    srvName: "الخادم",
    colInside: "داخل",
    colOutside: "عام",
    capBeat1: "الحزمة الخاصة تتجه إلى البوابة",
    capBeat2: "يُستبدل المصدر ويُسجّل الصف",
    capBeat3: "الرد يعود عبر الصف نفسه",
  },
  en: {
    ariaTitle:
      "one full NAT cycle on one clock: the private packet leaves the host, the translation row lights and the source is rewritten, the public packet crosses to the server, and the reply returns through the same row's inverse lookup",
    hostName: "host",
    srvName: "server",
    colInside: "inside",
    colOutside: "public",
    capBeat1: "the private packet rides to the gateway",
    capBeat2: "the source is rewritten and the row recorded",
    capBeat3: "the reply returns through the same row",
  },
};

export const NAT_LOOP_LABELS = {
  ar: "دورة NAT تتكرر: حزمة خاصة تغادر الجهاز فتنبض صف الترجمة وتُستبدل الهوية المصدرية، تعبر الحزمة العامة إلى الخادم، ويعود الرد بالبحث العكسي عبر الصف نفسه",
  en: "The NAT cycle repeating: a private packet leaves the host, the translation row lights as the source is rewritten, the public packet crosses to the server, and the reply returns through the same row's inverse lookup",
};
