export interface AiTimelineLabels {
  title: string;
  hint?: string;
  /** era id → short heading + wrapped description (≤3 rows at w 184) */
  eras: Record<string, { label: string; text: string }>;
  /** caption for the dimension line spanning the whole range */
  span?: string;
  /** final-beat callout (bottom band) */
  summary?: { title: string; text: string };
}

export const RB_AI_LABELS: Record<"ar" | "en", AiTimelineLabels> = {
  ar: {
    title: "من البرمجة إلى التعلم: عقل الروبوت يتغير",
    hint: "أربع محطات: أوامر مكتوبة، تجربة ومكافأة، محاكاة تنقل مهارتها، ثم نموذج واحد لكثير من المهام",
    eras: {
      scripted: {
        label: "روبوتات مبرمجة",
        text: "أونيميت على خط جنرال موتورز: كل حركة مكتوبة سلفًا، والذكاء ثابت كورقة أوامر",
      },
      rl: {
        label: "التعلم المعزز",
        text: "الشبكة تتدرب في المحاكاة بالتجربة والمكافأة حتى تتشكل سياسة حركة",
      },
      sim2real: {
        label: "من المحاكاة إلى الواقع",
        text: "مهارة تُبنى في عالم مزيف ثم تنقل إلى يد حقيقية — تدريب آمن وسريع",
      },
      vla: {
        label: "الرؤية-اللغة-العمل",
        text: "نموذج واحد يأخذ الصورة والأمر اللغوي فيُخرج حركة — روبوت واحد ومهام كثيرة",
      },
    },
    span: "من ذراع تُبرمج مرة واحدة إلى روبوت يتدرب طوال عمره",
    summary: {
      title: "ماذا تغيّر؟",
      text: "في الماضي برمجنا كل مهمة على حدة؛ اليوم يتدرب الروبوت في المحاكاة ثم يعمّم — والتحديات البحثية الكبرى في الذكاء المجسّد تدور حول النماذج الأساسية",
    },
  },
  en: {
    title: "From programming to learning: the robot brain changes",
    hint: "Four stations: written commands, trial and reward, a simulation that hands over its skill, then one model for many tasks",
    eras: {
      scripted: {
        label: "Scripted robots",
        text: "Unimate on the GM line: every motion pre-written, intelligence fixed like a sheet of orders",
      },
      rl: {
        label: "Reinforcement learning",
        text: "The network trains in simulation by trial and reward until a motion policy forms",
      },
      sim2real: {
        label: "Sim-to-real",
        text: "A skill built in a fake world, then moved onto a real hand — safe, fast training",
      },
      vla: {
        label: "Vision-Language-Action",
        text: "One model takes the image and the language command and emits motion — one robot, many tasks",
      },
    },
    span: "From an arm programmed once to a robot that trains all its life",
    summary: {
      title: "What changed?",
      text: "We used to program every task separately; today the robot trains in simulation and generalizes — and the big embodied-AI research challenges now revolve around foundation models",
    },
  },
};
