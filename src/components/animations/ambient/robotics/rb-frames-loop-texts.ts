/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-frames/content.yaml
   (loop: + frames / tree narrations). */
type LoopTexts = {
  ariaTitle: string;
  world: string;
  base: string;
  camera: string;
  capFrames: string;
  capTree: string;
};

export const RB_FRAMES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "كرة ثابتة تعرض أرقامها على ثلاثة أطر بالتناوب بينما فروع شجرة التحويلات تضيء واحدًا بعد الآخر",
    world: "العالم",
    base: "القاعدة",
    camera: "الكاميرا",
    capFrames: "كرة واحدة، ثلاثة أجوبة",
    capTree: "الشجرة تجيب: الفرع يضيء بعد الفرع",
  },
  en: {
    ariaTitle:
      "A still ball reports its numbers through three frames in turn while the transform-tree branches light one after another",
    world: "world",
    base: "base",
    camera: "camera",
    capFrames: "one ball, three answers",
    capTree: "the tree answers: branch after branch lights up",
  },
};

export const RB_FRAMES_LOOP_LABELS = {
  ar: "نقطة واحدة تنعكس على ثلاثة أطر: أرقامها تتبدل بإطار بعد إطار بينما هي لا تتحرك، وفروع شجرة التحويلات تضيء واحدًا بعد الآخر",
  en: "One point mirrored across three frames: its numbers change frame by frame while the point never moves, and the transform-tree branches light one after another",
};
