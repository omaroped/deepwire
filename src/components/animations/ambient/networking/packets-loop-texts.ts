/* (ADR-0015 D4): extracted from packets-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): PACKETS_LOOP_T1 was an Arabic-only constant rendered in
   BOTH languages — the loop now routes the title through
   PACKETS_LOOP_TEXTS[lang] (the ip-address law). PACKETS_LOOP_LABELS
   stays byte-identical: the eager registry renders it as the desc. */
export const PACKETS_LOOP_LABELS = {
  ar: "قافلة حزم بعناوين ورؤوس ملونة تعبر موجِّهًا يضيء عند كل عبور، وأرقام الترتيب تكتمل واحدًا بعد الآخر",
  en: "A convoy of headered packets crossing a router that flashes on each pass, while sequence numbers fill in one by one",
};

export interface PacketsLoopTexts {
  t1: string;
}

export const PACKETS_LOOP_TEXTS: Record<"ar" | "en", PacketsLoopTexts> = {
  ar: { t1: "قافلة حزم تعبر موجِّهًا يضيء عند كل عبور" },
  en: { t1: "A packet convoy crossing a router that lights up on each pass" },
};
