/* Q5.4 (ADR-0015 D4): extracted from dns-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const DNS_LOOP_LABELS = {
  ar: "حزمة الاستعلام تصعد الخادم الجذري فخادم .com فالخادم المرجعي، ثم تعود الإجابة خضراء",
  en: "The query packet climbs root, TLD and authoritative servers; the green answer returns",
};

export const DNS_LOOP_T1 = "سلسلة استعلام DNS تصعد إلى الخادم المرجعي وتعود بالإجابة";

export const DNS_LOOP_T2 = "الجذر";

export const DNS_LOOP_T3 = "المرجعي";

