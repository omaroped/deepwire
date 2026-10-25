/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-pid/content.yaml (loop + narration):
   one full settle of the plant's cart — the step fires the error, P answers,
   D's anticipation prevents the swing, I cancels the lasting error. */
type LoopTexts = {
  ariaTitle: string;
  flagName: string;
  errLane: string;
  capBeat1: string;
  capBeat2: string;
  capBeat3: string;
};

export const RB_PID_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "استقرار كامل على مقبض واحد: خطوة تولّد الخطأ، فيستجيب التناسب ويكبح التفريق ويكمل التكامل، حتى تستقر العربة على الهدف",
    flagName: "الهدف",
    errLane: "الخطأ",
    capBeat1: "الخطأ وقود المُصحِّح",
    capBeat2: "الحدّس يمنع التذبذب",
    capBeat3: "التكامل يلغي الخطأ الدائم",
  },
  en: {
    ariaTitle:
      "one full settle on one clock: a step fires the error, P answers, D brakes the swing, I finishes the job — the cart settles on the target",
    flagName: "target",
    errLane: "error",
    capBeat1: "error is the corrector's fuel",
    capBeat2: "intuition forestalls the oscillation",
    capBeat3: "the integral cancels the lasting error",
  },
};

export const RB_PID_LOOP_LABELS = {
  ar: "دورة استقرار كاملة تتكرر: الخطوة تولّد الخطأ، التناسب يستجيب فورًا، الحدّس يمنع التذبذب، والتكامل يلغي الخطأ الدائم حتى تستقر العربة على الهدف",
  en: "One full settle cycle repeating: the step fires the error, the proportional term answers at once, the derivative intuition prevents the swing, and the integral cancels the lasting error until the cart settles on the target",
};
