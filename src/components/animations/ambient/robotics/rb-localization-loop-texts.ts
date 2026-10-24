/* (ADR-0015 D4) rb-localization loop texts — AR truth + EN mirror,
   picked once per mount; the component renders by reference and the
   .tsx carries no literals (the texts law).
   Grounded in DIRECTOR §5 rb-localization (the Loop paragraph): the
   filter cycle runs forever, converges every cycle, and the robot is
   kidnapped every fourth cycle so the cloud re-spreads. The four
   captions name the four chapters — one per 8 s cycle: the move that
   scatters the cloud, the sensing that weighs it, the resampling
   that tightens it, and the kidnap that resets it. */
type LoopTexts = {
  ariaTitle: string;
  capMove: string;
  capSense: string;
  capRes: string;
  capKid: string;
};

export const RB_LOCALIZATION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "فلتر الجسيمات الحقيقي في غرفة بأربع معالم: السحابة تتحرك فترصد فتُعاد الاشتقاق حتى تتقارب على موقع الروبوت، ويُختطف الروبوت في كل دورة رابعة فتعيد السحابة الانتشار",
    capMove: "الحركة تبعثر السحابة",
    capSense: "الرصد يزن الجسيمات",
    capRes: "إعادة الاشتقاق تقربها",
    capKid: "اختُطف الروبوت — تعيد السحابة الانتشار",
  },
  en: {
    ariaTitle:
      "The real particle filter in a four-landmark room: the cloud moves, senses and resamples until it converges on the robot's pose; every fourth cycle the robot is kidnapped and the cloud re-spreads",
    capMove: "motion scatters the cloud",
    capSense: "sensing weighs the particles",
    capRes: "resampling tightens it",
    capKid: "robot kidnapped — the cloud re-spreads",
  },
};

export const RB_LOCALIZATION_LOOP_LABELS = {
  ar: "فلتر الجسيمات الحقيقي يعمل بلا توقف: الحركة تبعثر السحابة، الرصد يزن جسيماتها، إعادة الاشتقاق تقرّبها من موقع الروبوت — ويُختطف الروبوت في كل دورة رابعة فتعيد السحابة الانتشار من جديد",
  en: "The real particle filter running forever: motion scatters the cloud, sensing weighs its particles, resampling tightens them onto the robot's pose — and every fourth cycle the robot is kidnapped and the cloud re-spreads",
};
