/* RB-FRAMES — bilingual labels for the map archetype (AR truth, EN mirror).
   Interface mirrors MapLabels in ../archetypes/map: per-region
   name + one-line body, "from>to" → hop label, one takeaway. */
interface FramesMapLabels {
  title: string;
  hint?: string;
  regions: Record<string, { name: string; text?: string }>;
  hops?: Record<string, string>;
  takeaway?: string;
}

export const RB_FRAMES_LABELS: Record<"ar" | "en", FramesMapLabels> = {
  ar: {
    title: "الأطر المرجعية: شجرة التحويلات",
    hint: "نقطة واحدة — ثلاثة أطر — أجوبة مختلفة، وشجرة تجمعها كلها",
    regions: {
      world: {
        name: "الإطار العالمي",
        text: "المحاور الثابتة للغرفة أو الخريطة — الاتفاق المشترك الذي لا يتحرك",
      },
      base: {
        name: "إطار القاعدة",
        text: "محاور تركب جسم الروبوت نفسه وتسافر معه أينما ذهب",
      },
      camera: {
        name: "إطار الكاميرا",
        text: "محاور ترى العالم من عدسة الكاميرا — تدور وتتحرك مع رأس الروبوت",
      },
      ball: {
        name: "الكرة",
        text: "النقطة نفسها بلا إطار خاص — تُقاس داخل أي إطار تسألوا عنه",
      },
    },
    hops: {
      "world>base": "أين القاعدة بالنسبة للعالم؟",
      "base>camera": "أين الكاميرا بالنسبة للقاعدة؟",
      "camera>ball": "أين الكرة بالنسبة للكاميرا؟",
    },
    takeaway:
      "لا يوجد رقم «صحيح» واحد لموضع الكرة — كل قياس جواب عن سؤال «بِنسبة إلى مَن؟»، وشجرة التحويلات (TF) تصل بين الأجوبة: امشِ على الفروع وجمّع التحويلات فيصل لك أي إطار تريده",
  },
  en: {
    title: "Coordinate frames: the transform tree",
    hint: "One point — three frames — different answers, one tree joining them",
    regions: {
      world: {
        name: "World frame",
        text: "The fixed axes of the room or map — the shared convention that never moves",
      },
      base: {
        name: "Base frame",
        text: "Axes bolted to the robot's body, riding along wherever it goes",
      },
      camera: {
        name: "Camera frame",
        text: "Axes that see the world through the lens — they turn and travel with the robot's head",
      },
      ball: {
        name: "The ball",
        text: "The same point with no frame of its own — measured inside whichever frame you ask about",
      },
    },
    hops: {
      "world>base": "Where is the base relative to the world?",
      "base>camera": "Where is the camera relative to the base?",
      "camera>ball": "Where is the ball relative to the camera?",
    },
    takeaway:
      "There is no single correct number for the ball's position — every measurement answers: relative to whom? The transform tree (TF) connects the answers: walk the branches, collect the transforms, and any frame you want is yours",
  },
};
