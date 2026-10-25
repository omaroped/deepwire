/* ============================================================
   Rb-actuators loop texts (AR truth + EN mirror, picked once per mount)
   The loop meaning is the three-signal cycle the samples replay
   on ONE 24 s clock: the PWM duty drives the wheel's speed, the
   servo pulse width sets the arm's angle, the counted stepper
   pulses turn the ×40 dial — then the count clears and the cycle
   lives again. Captions are the THREE Timed windows the component
   renders (AR first; EN mirrors). RB_ACTUATORS_LOOP_LABELS stays
   the registry desc export (lazy/eager registries read it — keep
   the name).
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  nameDc: string;
  nameServo: string;
  nameStepper: string;
  magLabel: string;
  capDc: string;
  capServo: string;
  capStepper: string;
};

export const RB_ACTUATORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "حلقة الإشارات الثلاث إلى الأبد: واجب تشغيل موجة PWM يتنفس من الصفر إلى ذروته ثم إلى الصفر فيلفّ العجلة بسرعته، ونبضة السيرفو تقفز بين 500 و1500 و2500 µs فيلتفت الذراع إلى الزاوية ويثبت، وخمس نبضات ستيبر تُعدّ فيكمل قرص ×40 دورة كاملة، ثم يُصفَّر العدّ وتعيش الدورة",
    nameDc: "تيار مستمر",
    nameServo: "سيرفو",
    nameStepper: "ستيبر",
    magLabel: "×40 تكبير",
    capDc: "واجب التشغيل يحرّك السرعة",
    capServo: "عرض النبضة يضبط الزاوية",
    capStepper: "النبضات تُعدّ فتحدد الموضع",
  },
  en: {
    ariaTitle:
      "The three-signal loop forever: a PWM duty breathes from zero to its peak and back, spinning the wheel at its speed; the servo pulse jumps between 500, 1500 and 2500 µs and the arm turns to the angle and settles; five stepper pulses are counted into one full ×40 dial turn — then the count clears and the cycle lives again",
    nameDc: "DC",
    nameServo: "servo",
    nameStepper: "stepper",
    magLabel: "×40 zoom",
    capDc: "the duty drives the speed",
    capServo: "the pulse width sets the angle",
    capStepper: "pulses are counted into position",
  },
};

export const RB_ACTUATORS_LOOP_LABELS = {
  ar: "واجب التشغيل يحرّك سرعة العجلة، وعرض النبضة يضبط زاوية السيرفو، ونبضات الستيبر تُعدّ فتدور القرص — ثلاث إشارات على ساعة واحدة",
  en: "the duty drives the wheel's speed, the pulse width sets the servo's angle, the stepper's pulses are counted into turns — three signals on one clock",
};
