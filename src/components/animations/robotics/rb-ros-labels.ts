export interface RosFlowLabels {
  title: string;
  hint?: string;
  nodes: Record<string, string>;
  nodeSubs?: Record<string, string>;
  edges?: Record<string, string>;
  summary?: { title: string; text: string };
}

export const RB_ROS_LABELS: Record<"ar" | "en", RosFlowLabels> = {
  ar: {
    title: "ROS 2: عقد تتكلم عبر أسلاك",
    hint: "ثلاث عقد وسلكان، والرسائل تجري عشرات المرات في الثانية",
    nodes: {
      camera: "عقدة الكاميرا",
      planner: "عقدة المخطِّط",
      driver: "عقدة المشغّل",
      robot: "الروبوت أو المحاكي",
    },
    nodeSubs: {
      camera: "الحساس ينشر ما يراه على موضوع",
      planner: "يقرأ الصور والخريطة ويحسب الطريق",
      driver: "يحوّل الأوامر إلى دوران عجلات",
      robot: "حديد حقيقي أو Gazebo أو Isaac — الكلام نفسه",
    },
    edges: {
      "camera>planner": "موضوع الصور",
      "planner>driver": "موضوع السرعة",
      "driver>robot": "أوامر التنفيذ",
    },
    summary: {
      title: "لماذا طبقة وسيطة؟",
      text: "الروبوت الحقيقي عشرات البرامج الصغيرة؛ ROS 2 ينظّم الكلام بينها بالمواضيع والخدمات والإجراءات وشجرة TF — ولأن العقد لا تفرق بين الحديد والمحاكي، صارت المحاكاة أولًا الطريق الطبيعي للتعلم",
    },
  },
  en: {
    title: "ROS 2: nodes talking over wires",
    hint: "Three nodes and two wires, with messages racing dozens of times per second",
    nodes: {
      camera: "Camera node",
      planner: "Planner node",
      driver: "Driver node",
      robot: "Robot or simulator",
    },
    nodeSubs: {
      camera: "The sensor publishes what it sees on a topic",
      planner: "Reads images and the map, computes the route",
      driver: "Turns commands into spinning wheels",
      robot: "Real metal or Gazebo or Isaac — same conversation",
    },
    edges: {
      "camera>planner": "images topic",
      "planner>driver": "speed topic",
      "driver>robot": "execution commands",
    },
    summary: {
      title: "Why middleware?",
      text: "A real robot is dozens of small programs; ROS 2 organizes their conversation with topics, services, actions and the TF tree — and because nodes cannot tell metal from simulator, simulation-first became the natural way to learn",
    },
  },
};
