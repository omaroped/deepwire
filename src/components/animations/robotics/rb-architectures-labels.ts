/* ============================================================
   M60 — rb-architectures scene labels (bilingual contract)
   ============================================================ */

export interface RbArchitecturesLabels {
  title: string;
  s1Hint: string;
  robotBody: string;
  labComputer: string;
  controlRoom: string;
  whereMind: string;
  s2Hint: string;
  nosChip: string;
  ownOS: string;
  clearBoundaries: string;
  s3Hint: string;
  dosChip: string;
  oneLogicalOS: string;
  processesMigrate: string;
  s4Hint: string;
  serverChip: string;
  clientChip: string;
  serviceBoard: string;
  handshake: string;
  s5Hint: string;
  layerAvoid: string;
  layerWander: string;
  layerExplore: string;
  subsumption: string;
  higherSuppresses: string;
}

export const RB_ARCHITECTURES_SCENE_LABELS: Record<"ar" | "en", RbArchitecturesLabels> = {
  ar: {
    title: "معمارية أنظمة الروبوت",
    s1Hint: "منظومة كاملة على ثلاثة أماكن — أين يقيم العقل؟",
    robotBody: "جسد الروبوت",
    labComputer: "حاسوب المختبر",
    controlRoom: "غرفة التحكم",
    whereMind: "أين يقيم العقل؟",
    s2Hint: "النمط الشبكي: كل جهاز بنظامه المستقل وحدوده الواضحة",
    nosChip: "NOS",
    ownOS: "نظام مستقل لكل جهاز",
    clearBoundaries: "حدود واضحة",
    s3Hint: "النمط اللامركزي: نظام واحد منطقيًا يمتد فوق الأجهزة الثلاثة",
    dosChip: "DOS",
    oneLogicalOS: "نظام تشغيل واحد منطقيًا",
    processesMigrate: "العمليات تسبح بين الأجهزة",
    s4Hint: "العميل والخادم: الروبوت يعرض لوحة خدماته والعميل يتصافح معه",
    serverChip: "خادم",
    clientChip: "عميل",
    serviceBoard: "لوحة الخدمات",
    handshake: "تصافح",
    s5Hint: "طبقات الإخضاع: القاع يعمل بلا كلل والأعلى يُخضِع عند الحاجة",
    layerAvoid: "تجنّب العوائق",
    layerWander: "التجوّل",
    layerExplore: "الاستكشاف",
    subsumption: "الإخضاع",
    higherSuppresses: "الطبقة الأعلى تُخضِع الأدنى",
  },
  en: {
    title: "Robot System Architectures",
    s1Hint: "a whole system across three places — where does the mind live?",
    robotBody: "the robot's body",
    labComputer: "the lab computer",
    controlRoom: "the control room",
    whereMind: "where does the mind live?",
    s2Hint: "the network style: every machine keeps its own OS and clear boundaries",
    nosChip: "NOS",
    ownOS: "each machine its own OS",
    clearBoundaries: "clear boundaries",
    s3Hint: "the decentralized style: one logical OS stretched across all three machines",
    dosChip: "DOS",
    oneLogicalOS: "one logical operating system",
    processesMigrate: "processes swim across machines",
    s4Hint: "client and server: the robot offers its service board and the client shakes hands",
    serverChip: "server",
    clientChip: "client",
    serviceBoard: "the service board",
    handshake: "handshake",
    s5Hint: "layers of subsumption: the bottom never rests, the higher suppresses when needed",
    layerAvoid: "avoid obstacles",
    layerWander: "wander",
    layerExplore: "explore",
    subsumption: "subsumption",
    higherSuppresses: "the higher layer suppresses the lower",
  },
};
