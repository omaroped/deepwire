/* ============================================================
   Rb-sensors loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-sensors/content.yaml `loop:` (w2
   re-declares it at merge); the three captions name the three
   beats of the 28 s cycle — approach → stop+read → back+restart.
   All captions ≤ 44 chars so the ×1.42 small-mode lane fits.
   Prose digits stay Western per the accepted D5/D7 voice; the
   STAGE readout digits are the kit's own (arDigits in AR) and
   live in the samples module, not here.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capApproach: string;
  capRead: string;
  capBack: string;
};

export const RB_SENSORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "روبوت يسوق في ممر نحو الحائط: أشعة الليدار تنزلق وقراءته تعدّ تنازليًا حتى يقف عند 0.40 م، ثم تُقاس المسافة نفسها ثماني مرات فتتوزع نقاطها حول الحقيقة، ويرجع الروبوت إلى بدايته لتقرأ الحساسات من جديد",
    capApproach: "الاقتراب: الليدار يعدّ المسافة إلى الحائط",
    capRead: "التوقف والقراءة: ثماني قراءات حول الحقيقة",
    capBack: "الرجوع: الوضعية الأولى تنتظر جولة جديدة",
  },
  en: {
    ariaTitle:
      "A rover drives a corridor toward the wall: the lidar rays glide and the reading counts down until it stops at 0.40 m, then the same distance is measured eight times with the dots scattering around the truth, and the rover backs up to the start for the sensors to read again",
    capApproach: "approach: the lidar counts down to the wall",
    capRead: "stop and read: eight readings around the truth",
    capBack: "back up: the start pose waits for a fresh pass",
  },
};

export const RB_SENSORS_LOOP_LABELS = {
  ar: "روبوت يسوق في ممر نحو الحائط وحواسّه الخارجية تعمل معًا: أشعة الليدار ترتد عن الحائط وقراءته تعدّ تنازليًا حتى يقف عند 0.40 م، والموجات فوق الصوتية تتنفس ضمن مخروطها الضيق، وزاوية رؤية الكاميرا تنزلق فتفقد المعلم قرب الجدار — ثم تُقاس المسافة نفسها ثماني مرات متتالية فتتجمع النقاط حول خط المسافة الحقيقية: القياس الواحد ليس هو الحقيقة. ويرجع الروبوت إلى وضعيته الأولى فتعود القراءات كلها إلى قيمها الأولى ويبدأ العد من جديد.",
  en: "A rover drives a corridor toward the wall while its external senses work together: the lidar rays bounce off the wall and the reading counts down until it halts at a 0.40 m gap, the ultrasonic cone breathes within its narrow 20-degree field, and the camera wedge glides past the landmark before losing it — then the same distance is measured eight times in a row and the dots cluster around the true-distance line: one reading is never the truth. The rover backs up to its start pose, every reading returns to its first value, and the count begins again.",
};
