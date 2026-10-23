/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-ik/content.yaml
   (loop: + two / unreachable narrations). */
type LoopTexts = {
  ariaTitle: string;
  capChase: string;
  capFlip: string;
  capEdge: string;
  capSingular: string;
};

export const RB_IK_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "ذراع بمفصلين تطارد هدفًا متنقّلًا: مرفق لأعلى فمرفق لأسفل، وتبسط مستقيمة عند حافة النطاق",
    capChase: "الحلّال يتعقّب الهدف المتنقّل",
    capFlip: "مرفق لأعلى أو لأسفل — حلّان متكافئان",
    capEdge: "خارج النطاق: لا حلّ موجود",
    capSingular: "تفرد",
  },
  en: {
    ariaTitle:
      "A two-joint arm chases a roaming target: elbow up, elbow down, snapping straight at the reach edge",
    capChase: "the solver tracks the roaming target",
    capFlip: "elbow up or elbow down — two equal answers",
    capEdge: "beyond reach: no solution exists",
    capSingular: "singular",
  },
};

export const RB_IK_LOOP_LABELS = {
  ar: "ذراع بمفصلين تطارد نقطةَ هدف تتنقّل في المشهد: تتأرجح بين مرفقٍ لأعلى ومرفقٍ لأسفل، وتبسط مستقيمة عند حافة النطاق ثم تعود للمطاردة",
  en: "A two-joint arm chases a roaming target point: it flips between elbow-up and elbow-down, snaps straight at the reach edge, then resumes the chase",
};
