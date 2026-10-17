/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-fsm/content.yaml (loop + narration). */
type LoopTexts = {
  ariaTitle: string;
  pillIdle: string;
  pillPatrol: string;
  pillObstacle: string;
  pillAvoid: string;
  pillResume: string;
  evStart: string;
  evObstacle: string;
  evAvoid: string;
  evClear: string;
  evDone: string;
};

export const RB_FSM_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "آلة حالات تتنفس: ضوء نشط يقفز بين خامل ودورية وحاجز مرصود وتفادي واستئناف، وأحداث مسمّاة تحمل كل قفزة على سهمها حتى تنغلق الدورة",
    pillIdle: "خامل",
    pillPatrol: "دورية",
    pillObstacle: "حاجز مرصود",
    pillAvoid: "تفادي",
    pillResume: "استئناف",
    evStart: "بدء المهمة",
    evObstacle: "حاجز!",
    evAvoid: "تفادي",
    evClear: "طريق صافٍ",
    evDone: "اكتملت",
  },
  en: {
    ariaTitle: "A state machine breathing: an active glow hops between idle, patrol, obstacle-detected, avoid and resume — named events carrying each jump along its arrow until the cycle closes",
    pillIdle: "idle",
    pillPatrol: "patrol",
    pillObstacle: "obstacle",
    pillAvoid: "avoid",
    pillResume: "resume",
    evStart: "mission start",
    evObstacle: "obstacle!",
    evAvoid: "avoid",
    evClear: "path clear",
    evDone: "done",
  },
};

export const RB_FSM_LOOP_LABELS = {
  ar: "ضوء نشط يقفز بين الحالات الخمس — خامل فدورية فحاجز مرصود فتفادي فاستئناف — وأحداث مسمّاة تحمل كل قفزة على سهمها حتى تنغلق الدورة",
  en: "An active glow hops between the five states — idle, patrol, obstacle-detected, avoid, resume — as named events carry each jump along its arrow until the cycle closes",
};
