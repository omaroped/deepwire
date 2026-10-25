/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/robotics/concepts/rb-ros/content.yaml (loop + narration).
   The node/topic names (/camera /planner /driver /image /cmd_vel) are Latin
   code tokens and stay literals in the component; the pipes' rates are the
   pinned REAL ROS 2 numbers (D13): /image 30 Hz, /cmd_vel 20 Hz. */
type LoopTexts = {
  ariaTitle: string;
  capDots: string;
  hzImage: string;
  hzCmd: string;
};

export const RB_ROS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle: "سلكان بين ثلاث عقد: صورة تجري من الكاميرا إلى المخطِّط، وأوامر سرعة تجري منه إلى المشغّل فتدور العجلة — ونقاط الرسائل لا تتوقف",
    capDots: "نقاط الرسائل لا تتوقف",
    hzImage: "٣٠ هرتز",
    hzCmd: "٢٠ هرتز",
  },
  en: {
    ariaTitle: "Two wires between three nodes: an image runs from the camera to the planner, speed commands run from it to the driver and the wheel turns — the message dots never stop",
    capDots: "the message dots never stop",
    hzImage: "30 Hz",
    hzCmd: "20 Hz",
  },
};

export const RB_ROS_LOOP_LABELS = {
  ar: "سلكان بين ثلاث عقد: الصورة تجري من الكاميرا إلى المخطِّط، وأوامر السرعة تجري منه إلى المشغّل فيتحرك الروبوت — ونقاط الرسائل لا تتوقف",
  en: "Two wires between three nodes: the image runs from the camera to the planner, speed commands run from it to the driver and the robot moves — the message dots never stop",
};
