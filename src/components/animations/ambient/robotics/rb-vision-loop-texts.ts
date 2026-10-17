/* ============================================================
   Rb-vision loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-vision/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capEnter: string;
  capPixels: string;
  capEdges: string;
  capFeatures: string;
  capVerdict: string;
  boxLabel: string;
};

export const RB_VISION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "رحلة إطار واحد: بكسلات فحواف مضيئة فملامح تتطابق فصندوق تعرّف ثم سهم القرار — ثم يأتي إطار جديد وتبدأ الدورة من جديد",
    capEnter: "إطار جديد يدخل",
    capPixels: "شبكة البكسلات تمتلئ",
    capEdges: "الحواف تتوهج حيث يقفز السطوع",
    capFeatures: "الملامح تتطابق مع المرجع",
    capVerdict: "الصندوق يلتقط الكوب فيُطلَق القرار",
    boxLabel: "كوب · 0.9",
  },
  en: {
    ariaTitle:
      "One frame's journey: pixels, then glowing edges, then matching features, then a detection box, then the decision arrow — then a new frame arrives and the cycle begins again",
    capEnter: "a new frame enters",
    capPixels: "the pixel grid fills",
    capEdges: "edges glow where brightness jumps",
    capFeatures: "features match the reference",
    capVerdict: "the box snaps — the decision fires",
    boxLabel: "cup · 0.9",
  },
};

export const RB_VISION_LOOP_LABELS = {
  ar: "صورة تدخل: بكسلات، فحواف مضيئة، فملامح تُطابق، فصندوق تعرّف يحتضن الكوب، ثم يُطلَق سهم القرار — وتتكرر الدورة مع كل إطار جديد",
  en: "A frame enters: pixels, then glowing edges, then matching features, then a detection box embracing the cup, then the decision arrow fires — and the cycle repeats with every new frame",
};
