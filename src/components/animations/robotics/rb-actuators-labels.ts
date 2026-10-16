export interface ActuatorsCompareLabels {
  title: string;
  hint?: string;
  sideA: string;
  sideB: string;
  items: Record<string, { name: string; text: string }>;
  verdict?: string;
}

export const RB_ACTUATORS_LABELS: Record<"ar" | "en", ActuatorsCompareLabels> = {
  ar: {
    title: "ثلاث عائلات من المحركات",
    hint: "عائلتان تدوران بلا حدود، وعائلة واحدة تهدف بالزاوية — اختر حسب مهمتك",
    sideA: "عائلة الدوران الحر",
    sideB: "عائلة التوجيه الدقيق",
    items: {
      brushed: {
        name: "تيار مستمر بالفرش",
        text: "رخيص وبسيط يقوده سلكان؛ الفرش الفحمية تبدّل التيار وتتهالك مع الزمن",
      },
      brushless: {
        name: "بلا فرش",
        text: "أقوى وأكفأ وأطول عمرًا؛ يحتاج مضبوطًا إلكترونيًا (ESC) يبدّل التيار بدل الفرش",
      },
      servo: {
        name: "سيرفو",
        text: "علبة تروس وتغذية راجعة داخلية: تأمرك بالزاوية فيقف عندها بدقة",
      },
    },
    verdict: "لا محرك أفضل مطلقًا؛ لكل مهمة عائلتها — والروبوت الحقيقي يمزج الثلاثة",
  },
  en: {
    title: "Three motor families",
    hint: "Two families spin freely, one aims by angle — choose by your mission",
    sideA: "The free-spin family",
    sideB: "The precise-aim family",
    items: {
      brushed: {
        name: "Brushed DC",
        text: "Cheap and simple, driven by two wires; the carbon brushes switch the current and wear out over time",
      },
      brushless: {
        name: "Brushless",
        text: "Stronger, more efficient, longer-lived; it needs an electronic speed controller (ESC) to switch current in the brushes' place",
      },
      servo: {
        name: "Servo",
        text: "A gearbox plus internal feedback: command it by angle and it holds that angle precisely",
      },
    },
    verdict: "No motor is universally best; every mission has its family — a real robot mixes all three",
  },
};
