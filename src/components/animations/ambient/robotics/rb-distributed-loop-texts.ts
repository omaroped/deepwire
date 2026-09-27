/* Q5.4 (ADR-0015 D4): extracted from rb-distributed-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* hop edges: a message dot travels each edge when its far end lights */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  news: string;
  gossipEveryoneEventually: string;
};

export const RB_DISTRIBUTED_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    news: "خبر",
    gossipEveryoneEventually: "الهمس: الجميع يعرف في النهاية",
  },
  en: {
    news: "news",
    gossipEveryoneEventually: "gossip: everyone eventually knows",
  },
};

export const RB_DISTRIBUTED_LOOP_LABELS = {
  ar: "خبر ينتقل قفزة جارٍ بعد جار حتى تعرفه المجموعة كلها — ثم ومضة إجماع وتبدأ الدورة من جديد",
  en: "News hops neighbor to neighbor until the whole team knows it — a consensus flash, and the cycle begins anew",
};

