/* ============================================================
   Rb-ai loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from courses/robotics/concepts/rb-ai/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capScripted: string;
  capRL: string;
  capTransfer: string;
  capVLA: string;
  command: string;
};

export const RB_AI_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "شريط زمني يجري على مدار الدورة: ذراع مبرمجة على خط الإنتاج، فتدريب بالمكافأة داخل المحاكاة، فنقل المهارة إلى الواقع، ثم نموذج واحد يدمج الصورة واللغة والحركة",
    capScripted: "ذراع مبرمجة: كل حركة مكتوبة سلفًا",
    capRL: "تدريب بالمكافأة داخل المحاكاة",
    capTransfer: "المهارة تنتقل من المحاكاة إلى الحديد",
    capVLA: "نموذج واحد: صورة وأمر لغوي يصبحان حركة",
    command: "أحضر الكوب الأزرق",
  },
  en: {
    ariaTitle:
      "A running timeline around the cycle: a scripted arm on the production line, reward training in simulation, the skill moving to the real world, then one model merging image, language and motion",
    capScripted: "scripted arm: every motion pre-written",
    capRL: "training by reward in simulation",
    capTransfer: "the skill moves from sim to metal",
    capVLA: "one model: image + command become motion",
    command: "bring the blue cup",
  },
};

export const RB_AI_LOOP_LABELS = {
  ar: "شريط زمني يجري: ذراع مبرمجة تعمل على خط الإنتاج، فشبكة تتدرب في المحاكاة بالمكافأة، فتُنقل المهارة إلى الروبوت الحقيقي، ثم نموذج واحد يستقبل صورة وأمرًا لغويًا فيتحرك",
  en: "A timeline runs: a scripted arm working the production line, then a network training in simulation by reward, then the skill moves onto the real robot, then one model takes an image and a language command and moves",
};
