/* ============================================================
   M60 / P01-AG03 — rb-architectures scene labels (bilingual contract)
   Every string the guided scene renders lives here; the .tsx
   carries geometry and motion only (Q5.4 literals law).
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
  procChip: string;
  processesMigrate: string;
  s3Payoff: string;
  s4Hint: string;
  serverChip: string;
  clientChip: string;
  serviceBoard: string;
  handshake: string;
  s5Hint: string;
  layerAvoid: string;
  layerWander: string;
  layerExplore: string;
  layerAvoidNote: string;
  layerWanderNote: string;
  layerExploreNote: string;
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
    whereMind: "أين العقل؟",
    s2Hint: "النمط الشبكي: كل جهاز بنظامه المستقل وحدوده الواضحة",
    nosChip: "NOS",
    ownOS: "نظام مستقل",
    clearBoundaries: "حدود واضحة — الرسائل تعبر القنوات المعلنة فقط",
    s3Hint: "النمط اللامركزي: نظام واحد منطقيًا يمتد فوق الأجهزة الثلاثة",
    dosChip: "DOS",
    oneLogicalOS: "نظام تشغيل واحد منطقيًا",
    procChip: "عملية",
    processesMigrate: "العمليات تسبح بين الأجهزة",
    s3Payoff: "أجهزة ثلاثة… وعقل واحد",
    s4Hint: "العميل والخادم: الروبوت يعرض لوحة خدماته والعميل يتصافح معه",
    serverChip: "خادم",
    clientChip: "عميل",
    serviceBoard: "لوحة الخدمات",
    handshake: "تصافح",
    s5Hint: "طبقات الإخضاع: القاع يعمل بلا كلل والأعلى يُخضِع عند الحاجة",
    layerAvoid: "تجنّب العوائق",
    layerWander: "التجوّل",
    layerExplore: "الاستكشاف",
    layerAvoidNote: "في العمل دائمًا",
    layerWanderNote: "عند الفراغ",
    layerExploreNote: "عندما يأمن الطريق",
    subsumption: "الإخضاع",
    higherSuppresses: "الطبقة الأعلى تُخضِع الأدنى",
  },
  en: {
    title: "Robot System Architectures",
    s1Hint: "a whole system across three places — where does the mind live?",
    robotBody: "the robot's body",
    labComputer: "the lab computer",
    controlRoom: "the control room",
    whereMind: "where's the mind?",
    s2Hint: "the network style: every machine keeps its own OS and clear boundaries",
    nosChip: "NOS",
    ownOS: "its own OS",
    clearBoundaries: "clear boundaries — messages cross only through declared channels",
    s3Hint: "the decentralized style: one logical OS stretched across all three machines",
    dosChip: "DOS",
    oneLogicalOS: "one logical operating system",
    procChip: "process",
    processesMigrate: "processes swim across machines",
    s3Payoff: "three machines — one mind",
    s4Hint: "client and server: the robot offers its service board and the client shakes hands",
    serverChip: "server",
    clientChip: "client",
    serviceBoard: "the service board",
    handshake: "handshake",
    s5Hint: "layers of subsumption: the bottom never rests, the higher suppresses when needed",
    layerAvoid: "avoid obstacles",
    layerWander: "wander",
    layerExplore: "explore",
    layerAvoidNote: "always on",
    layerWanderNote: "when idle",
    layerExploreNote: "when safe",
    subsumption: "subsumption",
    higherSuppresses: "the higher layer suppresses the lower",
  },
};
