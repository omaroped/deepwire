/* Q5.4 (ADR-0015 D4): extracted from rb-architectures-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  client: string;
  server: string;
  clientServer: string;
  subsumption: string;
};

export const RB_ARCHITECTURES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    client: "عميل",
    server: "خادم",
    clientServer: "عميل وخادم",
    subsumption: "طبقات الإخضع",
  },
  en: {
    client: "client",
    server: "server",
    clientServer: "client & server",
    subsumption: "subsumption",
  },
};

export const RB_ARCHITECTURES_LOOP_LABELS = {
  ar: "نمطان يتناوبان: عميل يتصافح مع خادم الروبوت وخدماته، ثم طبقات الإخضع تنبض من القاع إلى الأعلى",
  en: "Two patterns alternate: a client shaking hands with the robot's service board, then the subsumption layers pulsing bottom-up",
};

export const RB_ARCHITECTURES_STACKS = [
  { y: 216, c: "var(--danger)", ar: "تجنّب", en: "avoid" },
  { y: 168, c: "var(--net-amber)", ar: "تجوال", en: "wander" },
  { y: 120, c: "var(--net-green)", ar: "استكشاف", en: "explore" },
];
