/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-actuators/content.yaml (loop + narration). */
type LoopTexts = {
  ariaTitle: string;
  nameBrushed: string;
  nameBrushless: string;
  nameServo: string;
  capBrushed: string;
  capBrushless: string;
  capServo: string;
};

export const RB_ACTUATORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "ثلاث شخصيات محرك تتنفس بالتناوب على مدار الساعة: محرك بالفرش يدور بلا توقف، ومحرك بلا فرش يسرع ثم يستقر، وسيرفو يلتفت إلى الزاوية المطلوبة ويقف عندها بدقة",
    nameBrushed: "بالفرش",
    nameBrushless: "بلا فرش",
    nameServo: "سيرفو",
    capBrushed: "يدور بلا توقف",
    capBrushless: "يسرع ثم يستقر",
    capServo: "يقف عند الزاوية المطلوبة",
  },
  en: {
    ariaTitle: "Three motor personalities breathing in turn around the clock: the brushed one spins without stopping, the brushless one speeds up then settles, and the servo turns to the commanded angle and holds it precisely",
    nameBrushed: "brushed",
    nameBrushless: "brushless",
    nameServo: "servo",
    capBrushed: "spins without stopping",
    capBrushless: "speeds up, then settles",
    capServo: "holds the commanded angle",
  },
};

export const RB_ACTUATORS_LOOP_LABELS = {
  ar: "محركات ثلاثة تتنفس بالتناوب: محرك بالفرش يدور بلا توقف، ومحرك بلا فرش يسرع ثم يستقر، وسيرفو يلتفت إلى الزاوية المطلوبة ويقف عندها بدقة",
  en: "Three motors breathe in turn: the brushed one spins without stopping, the brushless one speeds up then settles, and the servo turns to the commanded angle and holds it precisely",
};
