/* ============================================================
   M56 — rb-middleware scene labels (bilingual contract)
   ============================================================ */

export interface RbMiddlewareLabels {
  title: string;
  s1Hint: string;
  sensorsNode: string;
  perceptionNode: string;
  planningNode: string;
  controlNode: string;
  fourLangs: string;
  s2Hint: string;
  rosFabric: string;
  noDirectWires: string;
  s3Hint: string;
  topicLidar: string;
  topicMap: string;
  topicCmd: string;
  publish: string;
  subscribe: string;
  typedMessage: string;
  s4Hint: string;
  request: string;
  reply: string;
  serviceNode: string;
  navNode: string;
  s5Hint: string;
  realLidar: string;
  simLidar: string;
  swapChip: string;
  unaffected: string;
}

export const RB_MIDDLEWARE_SCENE_LABELS: Record<"ar" | "en", RbMiddlewareLabels> = {
  ar: {
    title: "الوسيط ROS",
    s1Hint: "أربع عائلات برمجية تتكلم أربع لغات — والأسلاك المباشرة بينها فوضى",
    sensorsNode: "المستشعرات",
    perceptionNode: "الإدراك",
    planningNode: "التخطيط",
    controlNode: "التحكم",
    fourLangs: "أربع لغات مختلفة",
    s2Hint: "طبقة الوسيط تتوسط الجميع كنسيج موحّد — وتختفي الأسلاك المباشرة",
    rosFabric: "نسيج ROS",
    noDirectWires: "لا أسلاك مباشرة بعد الآن",
    s3Hint: "المواضيع قنوات مسماة: الناشر يرسل، والمشترك يستقبل — برسائل ذات نوع",
    topicLidar: "/lidar",
    topicMap: "/map",
    topicCmd: "/cmd_vel",
    publish: "ناشر",
    subscribe: "مشترك",
    typedMessage: "رسالة نوعية",
    s4Hint: "الخدمة: طلب واحد ورد واحد — السائل ينتظر حتى يأتيه الجواب",
    request: "الطلب",
    reply: "الرد",
    serviceNode: "خادم الخدمة",
    navNode: "عقدة التنقل",
    s5Hint: "نستبدل عقدة الليدار الحقيقية بمحاكٍ على الموضوع نفسه — ولا أحد يلاحظ",
    realLidar: "ليدار حقيقي",
    simLidar: "محاكٍ",
    swapChip: "استبدال ساخر",
    unaffected: "الباقي لم يتأثر",
  },
  en: {
    title: "ROS Middleware",
    s1Hint: "four software families speaking four languages — and the direct wires between them are chaos",
    sensorsNode: "sensors",
    perceptionNode: "perception",
    planningNode: "planning",
    controlNode: "control",
    fourLangs: "four different languages",
    s2Hint: "the middleware layer mediates for everyone as one fabric — the direct wires vanish",
    rosFabric: "the ROS fabric",
    noDirectWires: "no more direct wires",
    s3Hint: "topics are named channels: publishers send, subscribers receive — with typed messages",
    topicLidar: "/lidar",
    topicMap: "/map",
    topicCmd: "/cmd_vel",
    publish: "publisher",
    subscribe: "subscriber",
    typedMessage: "a typed message",
    s4Hint: "the service: one request, one reply — the caller waits until the answer arrives",
    request: "the request",
    reply: "the reply",
    serviceNode: "the service server",
    navNode: "the navigation node",
    s5Hint: "we swap the real lidar node for a simulator on the same topic — nobody notices",
    realLidar: "real lidar",
    simLidar: "a simulator",
    swapChip: "hot swap",
    unaffected: "everyone else unaffected",
  },
};
