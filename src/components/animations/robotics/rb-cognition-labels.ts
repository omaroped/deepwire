/* ============================================================
   M55 — rb-cognition scene labels (bilingual contract)
   ============================================================ */

export interface RbCognitionLabels {
  title: string;
  s1Hint: string;
  s1Question: string;
  goalA: string;
  goalB: string;
  goalC: string;
  s2Hint: string;
  bfsChip: string;
  s2Note: string;
  cellsUnit: string;
  s3Hint: string;
  astarChip: string;
  s3Note: string;
  heuristic: string;
  s4Hint: string;
  s4Stop: string;
  planner: string;
  reactive: string;
  slowChip: string;
  fastChip: string;
  s5Hint: string;
  root: string;
  sequence: string;
  selector: string;
  condition: string;
  action: string;
  condClear: string;
  actPlan: string;
  actGo: string;
  actStop: string;
  onFail: string;
}

export const RB_COGNITION_SCENE_LABELS: Record<"ar" | "en", RbCognitionLabels> = {
  ar: {
    title: "الإدراك العالي والتخطيط",
    s1Hint: "الروبوت يعرف موقعه — وتتقدّم أمامه ثلاثة أهداف ممكنة",
    s1Question: "ماذا أفعل الآن؟",
    goalA: "هدف أ",
    goalB: "هدف ب",
    goalC: "هدف ج",
    s2Hint: "العقل التأمّلي: يفتّش كل المسارات الممكنة — موجة تكتسح الخريطة كلها",
    bfsChip: "بحث شامل",
    s2Note: "يصل إلى الجواب لكنه يدفع ثمن كل خلية استكشفها بلا داعٍ.",
    cellsUnit: "خلية",
    s3Hint: "دالة التقدير توجّه البحث: الخط اللامع يسحبه نحو الهدف فلا تُستكشف إلا المنطقة الواعدة",
    astarChip: "A*",
    s3Note: "الوعد نفسه بكسر من كلفة الاستكشاف — التقدير يقطع الطريق.",
    heuristic: "خط التقدير",
    s4Hint: "منعكسات السلامة: صندوق ساقط يفاجئ الروبوت — الطبقة الانفعالية تنكفئ فورًا",
    s4Stop: "توقّف فوري",
    planner: "الطبقة التخطيطية",
    reactive: "الطبقة الانفعالية",
    slowChip: "بطيئة: خرائط ومسارات",
    fastChip: "فورية: قاعدة واحدة",
    s5Hint: "شجرة السلوك: تسلسل واختيار — وعند فشل الشرط ينشط البديل",
    root: "الجذر",
    sequence: "تسلسل →",
    selector: "اختيار ؟",
    condition: "شرط",
    action: "فعل",
    condClear: "الطريق خالٍ؟",
    actPlan: "احسب المسار",
    actGo: "نفّذ",
    actStop: "توقّف وانتظر",
    onFail: "فشل الشرط → البديل",
  },
  en: {
    title: "Cognition & Planning",
    s1Hint: "the robot knows its pose — and three candidate goals glow ahead of it",
    s1Question: "What do I do now?",
    goalA: "goal A",
    goalB: "goal B",
    goalC: "goal C",
    s2Hint: "the deliberative mind: it searches every possible path — a wavefront flooding the whole map",
    bfsChip: "exhaustive",
    s2Note: "It reaches the answer but pays for every cell it explored for nothing.",
    cellsUnit: "cells",
    s3Hint: "the heuristic aims the search: the glowing line pulls it toward the goal — only the promising region is explored",
    astarChip: "A*",
    s3Note: "The same answer for a fraction of the cost — the estimate cuts the road.",
    heuristic: "heuristic line",
    s4Hint: "safety reflexes: a fallen crate surprises the robot — the reactive layer fires instantly",
    s4Stop: "stop at once",
    planner: "the planning layer",
    reactive: "the reactive layer",
    slowChip: "slow: maps and paths",
    fastChip: "instant: one rule",
    s5Hint: "the behavior tree: sequence and selector — when the condition fails, the fallback fires",
    root: "root",
    sequence: "sequence →",
    selector: "selector ?",
    condition: "condition",
    action: "action",
    condClear: "path clear?",
    actPlan: "compute path",
    actGo: "execute",
    actStop: "stop and wait",
    onFail: "condition failed → fallback",
  },
};
