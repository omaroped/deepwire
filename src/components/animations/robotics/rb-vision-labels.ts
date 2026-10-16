export interface VisionFlowLabels {
  title: string;
  hint?: string;
  nodes: Record<string, string>;
  nodeSubs?: Record<string, string>;
  edges?: Record<string, string>;
  summary?: { title: string; text: string };
}

export const RB_VISION_LABELS: Record<"ar" | "en", VisionFlowLabels> = {
  ar: {
    title: "من البكسلات إلى القرار",
    hint: "أربع محطات تحوّل شبكة أرقام إلى جملة يفهمها الروبوت",
    nodes: {
      pixels: "البكسلات",
      features: "حواف وملامح",
      detection: "التعرف",
      decision: "القرار",
    },
    nodeSubs: {
      pixels: "شبكة أرقام سطوع — عين بلا عقل",
      features: "أين يتغير السطوع؟ وأين الزوايا المميزة؟",
      detection: "صندوق باسم الشيء ودرجة ثقته: «أرى الكوب»",
      decision: "أمسك، تجنّب، أو تابع البحث",
    },
    edges: {
      "pixels>features": "شبكة الأرقام",
      "features>detection": "ملامح مطابقة",
      "detection>decision": "الاسم والثقة",
    },
    summary: {
      title: "عينٌ تحتاج عقلًا",
      text: "الكاميرا أرخص الحساسات وأغناها بالمعلومات، لكن البكسلات لا تصير معنى إلا عبر المحطات: حواف، ملامح، تعرف، قرار — والروبوت الجيد لا يثق بعينيه بلا تحقق",
    },
  },
  en: {
    title: "From pixels to decision",
    hint: "Four stations turn a grid of numbers into a sentence the robot understands",
    nodes: {
      pixels: "Pixels",
      features: "Edges & features",
      detection: "Detection",
      decision: "Decision",
    },
    nodeSubs: {
      pixels: "A grid of brightness numbers — an eye without a mind",
      features: "Where does brightness change? Where are the distinctive corners?",
      detection: "A box with the object's name and score: \"I see the cup\"",
      decision: "Grab, avoid, or keep searching",
    },
    edges: {
      "pixels>features": "the grid of numbers",
      "features>detection": "matched features",
      "detection>decision": "name and confidence",
    },
    summary: {
      title: "An eye needs a mind",
      text: "The camera is the cheapest, richest sensor — but pixels become meaning only through the stations: edges, features, detection, decision — and a good robot never trusts its eyes without verification",
    },
  },
};
