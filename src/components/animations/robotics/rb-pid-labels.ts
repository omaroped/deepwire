export interface PidFlowLabels {
  title: string;
  hint?: string;
  nodes: Record<string, string>;
  nodeSubs?: Record<string, string>;
  edges?: Record<string, string>;
  summary?: { title: string; text: string };
}

export const RB_PID_LABELS: Record<"ar" | "en", PidFlowLabels> = {
  ar: {
    title: "التحكم المغلق: الحلقة التي تصحّح نفسها",
    hint: "أربع خطوات، حلقة واحدة، تتكرر عشرات المرات في الثانية",
    nodes: {
      target: "الهدف",
      controller: "المتحكم PID",
      robot: "الروبوت",
      sensor: "الحساس",
    },
    nodeSubs: {
      target: "إلى أين أريد أن أصل؟",
      controller: "يقيس الفرق ويقرر التصحيح",
      robot: "ينفّذ الأمر: محرك، ذراع، عجلة",
      sensor: "يقيس الناتج الحقيقي ويعيده",
    },
    edges: {
      "target>controller": "القيمة المطلوبة",
      "controller>robot": "أمر التصحيح",
      "robot>sensor": "الحركة الفعلية",
      "sensor>controller": "القياس",
    },
    summary: {
      title: "لماذا الحلقة المغلقة؟",
      text: "الحلقة المفتوحة تنفّذ وتصمّ عن النتيجة؛ المغلقة تقيس الفرق بين المطلوب والواقع وتصحّحه باستمرار — وأشهر صيغة لهذا التصحيح هي PID",
    },
  },
  en: {
    title: "Closed loop: the circuit that corrects itself",
    hint: "Four cards, one loop, repeating dozens of times per second",
    nodes: {
      target: "Target",
      controller: "PID controller",
      robot: "Robot",
      sensor: "Sensor",
    },
    nodeSubs: {
      target: "Where do I want to be?",
      controller: "Measures the gap, decides the correction",
      robot: "Executes: motor, arm, wheel",
      sensor: "Measures the real result and feeds it back",
    },
    edges: {
      "target>controller": "setpoint",
      "controller>robot": "correction command",
      "robot>sensor": "actual motion",
      "sensor>controller": "measurement",
    },
    summary: {
      title: "Why closed loop?",
      text: "An open loop acts and never checks; a closed loop measures the gap between wanted and real and corrects it continuously — PID is the most famous recipe for that correction",
    },
  },
};
