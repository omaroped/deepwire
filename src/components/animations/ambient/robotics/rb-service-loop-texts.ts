/* Q5.4 (ADR-0015 D4): extracted from rb-service-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theServiceRound: string;
};

export const RB_SERVICE_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theServiceRound: "جولة الخدمة",
  },
  en: {
    theServiceRound: "the service round",
  },
};

export const RB_SERVICE_LOOP_LABELS = {
  ar: "عربة خدمة تجوب محطاتها: البيت فالمستشفى فالفندق فالمزرعة، تتوقف عند كل محطة ثم تواصل دورتها",
  en: "A service cart on its rounds — home, hospital, hotel, farm — pausing at every station before rolling on",
};

export const STATIONS = [
  { x: 165, y: 150, ar: "المنزل", en: "home", frac: 75 / 720 },
  { x: 390, y: 180, ar: "المستشفى", en: "hospital", frac: 330 / 720 },
  { x: 240, y: 210, ar: "الفندق", en: "hotel", frac: 510 / 720 },
  { x: 90, y: 180, ar: "المزرعة", en: "farm", frac: 660 / 720 },
];
