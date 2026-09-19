/* ============================================================
   M57 — rb-distributed scene labels (bilingual contract)
   ============================================================ */

export interface RbDistributedLabels {
  title: string;
  s1Hint: string;
  searchField: string;
  oneRobot: string;
  timerOut: string;
  s2Hint: string;
  message: string;
  linkBreaks: string;
  messageLost: string;
  s3Hint: string;
  serverHub: string;
  tasksFlow: string;
  serverDies: string;
  allFrozen: string;
  singlePoint: string;
  s4Hint: string;
  ruleCohesion: string;
  ruleSeparation: string;
  ruleAlignment: string;
  neighborsOnly: string;
  s5Hint: string;
  votesTravel: string;
  consensus: string;
  newLeader: string;
}

export const RB_DISTRIBUTED_SCENE_LABELS: Record<"ar" | "en", RbDistributedLabels> = {
  ar: {
    title: "الأنظمة الموزعة",
    s1Hint: "مهمة أكبر من روبوت واحد — والمؤقّت لا يرحم",
    searchField: "ساحة البحث",
    oneRobot: "روبوت واحد",
    timerOut: "انتهى الوقت",
    s2Hint: "قناة الكلام هشّة: الرسائل تسافر على الخطوط — والخطوط تنقطع",
    message: "رسالة",
    linkBreaks: "الخط ينقطع",
    messageLost: "رسالة ضائعة",
    s3Hint: "الخطة المركزية: خادم واحد يقود الجميع — وموته يجمّد الكل",
    serverHub: "الخادم المركزي",
    tasksFlow: "توزيع المهام",
    serverDies: "الخادم سقط!",
    allFrozen: "الجميع متجمّد",
    singlePoint: "نقطة فشل واحدة",
    s4Hint: "السرب بلا قائد: ثلاث قواعد محلية مع الجيران فقط",
    ruleCohesion: "اقترب من الجيران",
    ruleSeparation: "ابتعد عن التصادم",
    ruleAlignment: "واجه الاتجاه نفسه",
    neighborsOnly: "الجيران فقط — لا قائد",
    s5Hint: "بلوغ الإجماع: الأصوات تتنقل حتى تلتقي على قائد واحد",
    votesTravel: "الأصوات تتنقل",
    consensus: "إجماع",
    newLeader: "القائد الجديد",
  },
  en: {
    title: "Distributed Robot Systems",
    s1Hint: "a task bigger than one robot — and the timer shows no mercy",
    searchField: "the search field",
    oneRobot: "one robot",
    timerOut: "time up",
    s2Hint: "the talking channel is fragile: messages ride the links — and links break",
    message: "a message",
    linkBreaks: "the link breaks",
    messageLost: "a message lost",
    s3Hint: "the centralized plan: one server leads everyone — its death freezes all",
    serverHub: "the central server",
    tasksFlow: "tasks flow out",
    serverDies: "the server fell!",
    allFrozen: "everyone frozen",
    singlePoint: "a single point of failure",
    s4Hint: "the leaderless swarm: three local rules with neighbors only",
    ruleCohesion: "pull toward neighbors",
    ruleSeparation: "push away from collision",
    ruleAlignment: "face the same heading",
    neighborsOnly: "neighbors only — no leader",
    s5Hint: "reaching consensus: votes travel until they settle on one leader",
    votesTravel: "votes travel",
    consensus: "consensus",
    newLeader: "the new leader",
  },
};
