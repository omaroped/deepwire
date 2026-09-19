/* ============================================================
   M59 — rb-scaling scene labels (bilingual contract)
   ============================================================ */

export interface RbScalingLabels {
  title: string;
  s1Hint: string;
  oneRobotChip: string;
  twoNodes: string;
  calmTraffic: string;
  s2Hint: string;
  robotsCount: string;
  messagesCount: string;
  quadraticGrowth: string;
  s3Hint: string;
  discoveryStorm: string;
  helloCalls: string;
  s4Hint: string;
  rawClouds: string;
  compressed: string;
  bandwidthChoke: string;
  s5Hint: string;
  coordinator: string;
  queueGrows: string;
  bottleneck: string;
}

export const RB_SCALING_SCENE_LABELS: Record<"ar" | "en", RbScalingLabels> = {
  ar: {
    title: "قابلية التوسع",
    s1Hint: "روبوت واحد وعقدتان — كل شيء يعمل بهدوء",
    oneRobotChip: "روبوت 1",
    twoNodes: "عقدتان",
    calmTraffic: "رسائل قليلة تسيل براحة",
    s2Hint: "ثم جاء الألف — ورسائل كل وافد جديد تضاف إلى الموجود",
    robotsCount: "الروبوتات",
    messagesCount: "الرسائل/ث",
    quadraticGrowth: "النمو تربيعي",
    s3Hint: "عنق الزجاجة الأول: التعارف — نداءات التحيّة تملأ السماء",
    discoveryStorm: "عاصفة التعارف",
    helloCalls: "نداءات التحيّة",
    s4Hint: "عنق الزجاجة الثاني: النطاق — سحابة ليدار خام كاملة من كل روبوت",
    rawClouds: "سحاب خام كامل",
    compressed: "مضغوطة",
    bandwidthChoke: "النطاق يختنق",
    s5Hint: "عنق الزجاجة الثالث: منسّق واحد — وطابور الطلبات يطول",
    coordinator: "المنسّق الوحيد",
    queueGrows: "الطابور يطول",
    bottleneck: "عنق الزجاجة",
  },
  en: {
    title: "Scalability",
    s1Hint: "one robot, two nodes — everything flows calmly",
    oneRobotChip: "1 robot",
    twoNodes: "two nodes",
    calmTraffic: "a few messages, at ease",
    s2Hint: "then came the thousand — each newcomer's messages pile onto the rest",
    robotsCount: "robots",
    messagesCount: "msgs/sec",
    quadraticGrowth: "quadratic growth",
    s3Hint: "bottleneck one: the meet-and-greet — hello calls fill the sky",
    discoveryStorm: "the discovery storm",
    helloCalls: "hello calls",
    s4Hint: "bottleneck two: the bandwidth — a full raw lidar cloud from every robot",
    rawClouds: "full raw clouds",
    compressed: "compressed",
    bandwidthChoke: "the bandwidth chokes",
    s5Hint: "bottleneck three: one coordinator — and the request queue grows",
    coordinator: "the lone coordinator",
    queueGrows: "the queue grows",
    bottleneck: "the bottleneck",
  },
};
