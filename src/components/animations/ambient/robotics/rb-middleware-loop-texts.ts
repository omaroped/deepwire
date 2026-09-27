/* Q5.4 (ADR-0015 D4): extracted from rb-middleware-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  publisher: string;
  subA: string;
  subB: string;
  oneTopicEvery: string;
};

export const RB_MIDDLEWARE_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    publisher: "ناشر",
    subA: "مشترك أ",
    subB: "مشترك ب",
    oneTopicEvery: "موضوع واحد يصل كل المشتركين",
  },
  en: {
    publisher: "publisher",
    subA: "sub A",
    subB: "sub B",
    oneTopicEvery: "one topic, every subscriber",
  },
};

export const RB_MIDDLEWARE_LOOP_LABELS = {
  ar: "رسائل الناشر تركب ناقل الموضوع وتمسّ كل مشترك لحظة مرورها به — دون أن يعرف الناشر من هناك",
  en: "The publisher's messages ride the topic bus, tapping every subscriber as they pass — the publisher never knows who is there",
};

