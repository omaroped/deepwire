/* (ADR-0015 D4): extracted from py-oop-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference. */
/* (D14-py-d rebuild): the loop now shows ONE method call on ONE object
   per 24 s cycle — the object exists with its attributes, r1.speak() is
   called, the body runs on the object's own data (self), and battery
   100 stamps over to 90. Key names are kept (zero removals); values
   were re-authored for the rebuilt story and new keys were added
   additively. Code tokens stay Latin by convention and never enter
   prose labels (eslint literals law). */
type LoopTexts = {
  oneBlueprintMany: string;
  klass: string;
  attrsLine: string;
  objName: string;
  attrName: string;
  attrBattery: string;
  attrBatteryNew: string;
  attrBatteryCard: string;
  attrBatteryNewCard: string;
  callLine: string;
  speech: string;
};

/* Font law (Director 08:42): the card labels render at 16 u inside a
   120-wide card, and the card must stay ≤ 120 wide so the roll-out
   (belt end 415 + half-card 60) never leaves the 480 viewBox. The
   spaced truths "battery = 100" / "battery = 90" (13/12 chars) do
   not fit that honest width at 0.55 u/char, so the card renders the
   no-space code style below; the spaced originals stay as the
   canonical state change the law test pins. */
export const PY_OOP_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    oneBlueprintMany: "الطريقة تشتغل ببيانات الكائن نفسها فتغيّر حالته",
    klass: "class Robot:",
    attrsLine: "name · battery · speak()",
    objName: "r1",
    attrName: 'name = "r1"',
    attrBattery: "battery = 100",
    attrBatteryNew: "battery = 90",
    attrBatteryCard: "battery=100",
    attrBatteryNewCard: "battery=90",
    callLine: "r1.speak()",
    speech: "أهلاً! أنا r1",
  },
  en: {
    oneBlueprintMany: "the method runs on the object's own data and changes its state",
    klass: "class Robot:",
    attrsLine: "name · battery · speak()",
    objName: "r1",
    attrName: 'name = "r1"',
    attrBattery: "battery = 100",
    attrBatteryNew: "battery = 90",
    attrBatteryCard: "battery=100",
    attrBatteryNewCard: "battery=90",
    callLine: "r1.speak()",
    speech: "Hi! I'm r1",
  },
};

export const PY_OOP_LOOP_LABELS = {
  ar: "نداء واحد في كل دورة: الكائن يولد حاملًا خصائصه، تُستدعى طريقته فيهبط المكبس، ويشتغل الجسم ببياناته نفسها فينطق ثم تتغير بطاريته",
  en: "One call per cycle: the object is born carrying its attributes, its method is called and the press descends, the body runs on the object's own data, the object speaks, and its battery changes",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_OOP_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "نداء طريقة على كائن: الجسم يشتغل ببيانات الكائن نفسها ثم تتغير خاصيته",
  en: "A method call on an object: the body runs on the object's own data, then its attribute changes",
};
