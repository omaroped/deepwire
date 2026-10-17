/* ============================================================
   Rb-fsm scene labels (bilingual contract)
   AR truth from courses/robotics/concepts/rb-fsm/content.yaml;
   EN mirrors it. Every visible string lives here — the .tsx
   carries geometry only, zero text literals.
   ============================================================ */

export interface RbFsmLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  /* the five states */
  stIdle: string;
  stPatrol: string;
  stObstacle: string;
  stAvoid: string;
  stResume: string;
  /* the named events that ride the arrows */
  evStart: string;
  evSee: string;
  evAvoidCmd: string;
  evClear: string;
  evResume: string;
  evDone: string;
  /* step furniture */
  patrolPath: string;
  freezeChip: string;
  detourNote: string;
  footerChip: string;
}

export const RB_FSM_SCENE_LABELS: Record<"ar" | "en", RbFsmLabels> = {
  ar: {
    title: "آلات الحالة والسلوك",
    s1Hint: "خمس حالات على الخريطة — والروبوت يشغل واحدة فقط في كل لحظة",
    s2Hint: "يصل الأمر فيحدث أول انتقال: من «خامل» إلى «دورية» على المسار",
    s3Hint: "الحساس يرى حاجزًا — الحالة تنقلب فورًا إلى «حاجز مرصود»",
    s4Hint: "أمر التفادي ثم «الطريق صار حرًا» — فيلتقط مساره من جديد",
    s5Hint: "الخريطة تدور وحدها: حالة فحدث فحالة — حتى تُغلق المهمة",
    stIdle: "خامل",
    stPatrol: "دورية",
    stObstacle: "حاجز مرصود",
    stAvoid: "تفادي",
    stResume: "استئناف",
    evStart: "بدء المهمة",
    evSee: "الحساس يرى حاجزًا",
    evAvoidCmd: "أمر التفادي",
    evClear: "الطريق صار حرًا",
    evResume: "التقاط المسار",
    evDone: "انتهاء المهمة",
    patrolPath: "مسار الدورية",
    freezeChip: "يتجمّد: يستجيب لما الآن فقط",
    detourNote: "ينحرف حتى يصفو الطريق ثم يلتقط مساره",
    footerChip: "حالة واحدة في كل لحظة",
  },
  en: {
    title: "State Machines & Behavior",
    s1Hint: "five states on the map — the robot runs exactly one at any instant",
    s2Hint: "a command arrives and the first transition fires: idle to patrol, onto the route",
    s3Hint: "the sensor sees an obstacle — the state flips instantly to obstacle-detected",
    s4Hint: "the avoid command, then path-clear — it picks its route back up",
    s5Hint: "the map turns by itself: state, event, state — until the mission closes",
    stIdle: "Idle",
    stPatrol: "Patrol",
    stObstacle: "Obstacle detected",
    stAvoid: "Avoid",
    stResume: "Resume",
    evStart: "mission start",
    evSee: "sensor sees an obstacle",
    evAvoidCmd: "avoid command",
    evClear: "path clear",
    evResume: "route re-acquired",
    evDone: "mission complete",
    patrolPath: "patrol route",
    freezeChip: "frozen: it answers only now",
    detourNote: "it swerves until the path clears, then rejoins its route",
    footerChip: "one state at any instant",
  },
};
