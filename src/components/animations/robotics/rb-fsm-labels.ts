export interface FsmLabels {
  title: string;
  hint?: string;
  states: Record<string, { name: string; text?: string }>;
  events?: Record<string, string>;
  takeaway?: string;
}

export const RB_FSM_LABELS: Record<"ar" | "en", FsmLabels> = {
  ar: {
    title: "سلوك الروبوت: حالات وانتقالات",
    hint: "حالة واحدة نشطة في كل لحظة — والأحداث هي ما يقلبها",
    states: {
      idle: {
        name: "خامل",
        text: "مستيقظ بلا مهمة: يستهلك أقل طاقة وينتظر الأمر",
      },
      patrol: {
        name: "دورية",
        text: "يتقدم في مساره الافتراضي وفحص الحساسات يعمل",
      },
      "obstacle-detected": {
        name: "حاجز مرصود",
        text: "قراءة حساس المسافة تقول: شيء يقطع الطريق",
      },
      avoid: {
        name: "تفادي",
        text: "ينحرف حتى يصفو الطريق أمامه",
      },
      resume: {
        name: "استئناف",
        text: "يعود بلطف إلى المسار المخطط ويلتقطه",
      },
    },
    events: {
      "idle>patrol": "بدء المهمة",
      "patrol>obstacle-detected": "الحساس يرى حاجزًا",
      "obstacle-detected>avoid": "أمر التفادي",
      "avoid>resume": "الطريق صار حرًا",
      "resume>patrol": "التقاط المسار",
      "patrol>idle": "انتهاء المهمة",
    },
    takeaway: "خريطة صريحة أسهل قراءةً وتصحيحًا من شرطية عملاقة — وما زال سؤال الروبوت واحدًا: ماذا أفعل الآن؟",
  },
  en: {
    title: "Robot behavior: states and transitions",
    hint: "Exactly one active state at any moment — events are what flip it",
    states: {
      idle: {
        name: "Idle",
        text: "Awake with no mission: minimal energy, waiting for the command",
      },
      patrol: {
        name: "Patrol",
        text: "Advancing along its planned route with sensors scanning",
      },
      "obstacle-detected": {
        name: "Obstacle detected",
        text: "The distance sensor reports: something blocks the path",
      },
      avoid: {
        name: "Avoid",
        text: "Swerving until the path ahead is clear",
      },
      resume: {
        name: "Resume",
        text: "Easing back onto the planned route and picking it up",
      },
    },
    events: {
      "idle>patrol": "mission start",
      "patrol>obstacle-detected": "sensor sees an obstacle",
      "obstacle-detected>avoid": "avoid command",
      "avoid>resume": "path clear",
      "resume>patrol": "route re-acquired",
      "patrol>idle": "mission complete",
    },
    takeaway: "An explicit map is easier to read and debug than a giant if/else — and the robot's question never changes: what do I do now?",
  },
};
