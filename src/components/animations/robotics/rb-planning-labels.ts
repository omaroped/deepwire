export interface PlanningMapLabels {
  title: string;
  hint?: string;
  /** region id → name + one-line body */
  regions: Record<string, { name: string; text?: string }>;
  /** "from>to" → hop label */
  hops?: Record<string, string>;
  takeaway?: string;
}

export const RB_PLANNING_LABELS: Record<"ar" | "en", PlanningMapLabels> = {
  ar: {
    title: "تخطيط المسار: موجة تبحث عن طريق",
    hint: "موجة تغمر الشبكة حول المعوّقات، ثم مسار يُقرأ عكسيًا ويُصقل",
    regions: {
      start: {
        name: "الانطلاق",
        text: "الروبوت هنا، والهدف بعيد خلف المعوّقات",
      },
      wave: {
        name: "موجة التكلفة",
        text: "تقفز من خلية إلى جيرانها وتحمل عدّاد الخطوات",
      },
      obstacles: {
        name: "المعوّقات",
        text: "خلايا محرّمة توقف الموجة فتلتفّ حولها",
      },
      goal: {
        name: "الهدف",
        text: "تصلها الموجة، فيرد المسار عكسيًا ثم يُصقل",
      },
    },
    hops: {
      "start>wave": "الموجة تنطلق وتغمر الخلايا",
      "wave>obstacles": "الجدران تحرّم وتجبر على الالتفاف",
      "obstacles>goal": "أول قطرة تبلغ الهدف",
      "goal>start": "قراءة عكسية للتيار ثم صقل المسار",
    },
    takeaway: "الموجة تغمر، المسار يُقرأ خلفها ويُصقل — وأقصر طريق ليس دائمًا أفضل طريق",
  },
  en: {
    title: "Path planning: a wave hunting for a way",
    hint: "A wave floods the grid around the obstacles, then the path is read back and smoothed",
    regions: {
      start: {
        name: "The start",
        text: "The robot is here, and the goal is far behind the obstacles",
      },
      wave: {
        name: "The cost wave",
        text: "It hops from cell to neighbors carrying a step counter",
      },
      obstacles: {
        name: "The obstacles",
        text: "Forbidden cells stop the wave, so it bends around them",
      },
      goal: {
        name: "The goal",
        text: "The wave touches it, and the path returns backwards to be smoothed",
      },
    },
    hops: {
      "start>wave": "the wave bursts out and floods the cells",
      "wave>obstacles": "walls forbid and force the detour",
      "obstacles>goal": "the first drop reaches the goal",
      "goal>start": "read against the current, then smooth the path",
    },
    takeaway: "The wave floods, the path is read behind it and smoothed — and the shortest path is not always the best path",
  },
};
