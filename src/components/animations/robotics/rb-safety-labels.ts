export interface SafetyCompareLabels {
  title: string;
  hint?: string;
  sideA: string;
  sideB: string;
  /** item id → name + one-line body */
  items: Record<string, { name: string; text: string }>;
  verdict?: string;
}

export const RB_SAFETY_LABELS: Record<"ar" | "en", SafetyCompareLabels> = {
  ar: {
    title: "الروبوت التعاوني في مواجهة الذراع الصناعية",
    hint: "الذراع نفسها تقريبًا، وفلسفة سلامة مختلفة تمامًا",
    sideA: "الروبوت التعاوني (Cobot)",
    sideB: "الذراع الصناعية",
    items: {
      "cobot-force": {
        name: "حدود قوة في المفاصل",
        text: "تتوقف لحظة اللمس غير المتوقع — قوة وضغط مقننة بالمعايير",
      },
      "cobot-fenceless": {
        name: "بلا سياج",
        text: "تعمل في مساحة العمل نفسها مع العامل، كتفًا بكتف",
      },
      "cobot-teach": {
        name: "التعلم بالتوجيه اليدوي",
        text: "تمسكها باليد وتحركها على المسار — هكذا عُلّم باكستر",
      },
      "arm-speed": {
        name: "سرعة وقوة عاليتان",
        text: "حمولات أثقل وسرعات أعلى بكثير من أي إنسان",
      },
      "arm-cage": {
        name: "خلف السياج",
        text: "حاجز مادي وأقفال تُبقي البشر خارج منطقة العمل",
      },
      "arm-stop": {
        name: "أي دخول يعني التوقف",
        text: "لا تلامس مطلقًا؛ الأقفال والمستشعرات تحرس المنطقة",
      },
    },
    verdict: "السلامة صفة للتطبيق كله لا للروبوت: ISO 10218 وTS 15066 يفرضان حدود القوة بالتصميم ومراقبة السرعة والمسافة عند التعايش",
  },
  en: {
    title: "The collaborative robot vs the industrial arm",
    hint: "Nearly the same arm, a completely different safety philosophy",
    sideA: "Collaborative robot (cobot)",
    sideB: "Industrial arm",
    items: {
      "cobot-force": {
        name: "Force limits in the joints",
        text: "Stops at the first unexpected touch — force and pressure rated by the standards",
      },
      "cobot-fenceless": {
        name: "No fence",
        text: "Works in the same workspace as the operator, shoulder to shoulder",
      },
      "cobot-teach": {
        name: "Hand-guided teaching",
        text: "Hold it by hand and move it along the path — the way Baxter was taught",
      },
      "arm-speed": {
        name: "High speed and strength",
        text: "Heavier payloads and far higher speeds than any human",
      },
      "arm-cage": {
        name: "Behind the fence",
        text: "A physical barrier and locks keep humans out of the work zone",
      },
      "arm-stop": {
        name: "Any entry means a stop",
        text: "Never touched at all; locks and sensors guard the zone",
      },
    },
    verdict: "Safety is a property of the whole application, not the robot: ISO 10218 and TS 15066 mandate force limits by design and speed-and-separation monitoring for coexistence",
  },
};
