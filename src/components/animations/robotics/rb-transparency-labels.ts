/* ============================================================
   M58 — rb-transparency scene labels (bilingual contract)
   ============================================================ */

export interface RbTransparencyLabels {
  title: string;
  s1Hint: string;
  robotMachine: string;
  labMachine: string;
  cloudMachine: string;
  sensorsNode: string;
  plannerNode: string;
  dbNode: string;
  s2Hint: string;
  localCall: string;
  remoteCall: string;
  sameShape: string;
  s3Hint: string;
  logicalNames: string;
  addressesVanish: string;
  s4Hint: string;
  marshal: string;
  networkCrossing: string;
  unmarshal: string;
  s5Hint: string;
  latency: string;
  disconnect: string;
  brokenPromise: string;
  warning: string;
}

export const RB_TRANSPARENCY_SCENE_LABELS: Record<"ar" | "en", RbTransparencyLabels> = {
  ar: {
    title: "شفافية الأنظمة الموزعة",
    s1Hint: "منظومة واحدة ممدودة على ثلاثة أجهزة — والتوزيع خفي عن البرنامج",
    robotMachine: "حاسوب الروبوت",
    labMachine: "حاسوب المختبر",
    cloudMachine: "السحابة",
    sensorsNode: "عقدة المستشعرات",
    plannerNode: "عقدة المخطّط",
    dbNode: "قاعدة البيانات",
    s2Hint: "شفافية الوصول: الاستدعاء المحلي والبعيد بالشكل نفسه تمامًا",
    localCall: "استدعاء محلي",
    remoteCall: "استدعاء بعيد",
    sameShape: "الشكل نفسه",
    s3Hint: "شفافية الموقع: العناوين تتوارى ولا يبقى إلا الأسماء المنطقية",
    logicalNames: "أسماء منطقية",
    addressesVanish: "العناوين تتوارى",
    s4Hint: "خلف الكواليس: الاستدعاء يُحزم بايتات ويعبر الشبكة ثم يُفكّ",
    marshal: "تحزيم",
    networkCrossing: "عبور الشبكة",
    unmarshal: "تفكيك",
    s5Hint: "حدود الوعد: تأخير ثم انقطاع — والاستدعاء الذي بدا محليًا يسقط",
    latency: "تأخير",
    disconnect: "انقطاع",
    brokenPromise: "وعد مكسور",
    warning: "تحذير",
  },
  en: {
    title: "Transparency in Distributed Systems",
    s1Hint: "one system stretched across three machines — the distribution hidden from the program",
    robotMachine: "the robot's computer",
    labMachine: "the lab computer",
    cloudMachine: "the cloud",
    sensorsNode: "the sensors node",
    plannerNode: "the planner node",
    dbNode: "the database",
    s2Hint: "access transparency: the local call and the remote call share one exact shape",
    localCall: "a local call",
    remoteCall: "a remote call",
    sameShape: "the same shape",
    s3Hint: "location transparency: machine addresses vanish, only logical names remain",
    logicalNames: "logical names",
    addressesVanish: "addresses vanish",
    s4Hint: "backstage: the call is packed into bytes, crosses the network, is unpacked",
    marshal: "marshal",
    networkCrossing: "the network crossing",
    unmarshal: "unmarshal",
    s5Hint: "the limits of the promise: delay, then disconnection — the local-looking call falls",
    latency: "delay",
    disconnect: "disconnection",
    brokenPromise: "a broken promise",
    warning: "warning",
  },
};
