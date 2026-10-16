export interface SensorsAnatomyLabels {
  title: string;
  hint?: string;
  parts: Record<string, { name: string; text: string }>;
  takeaway?: string;
}

export const RB_SENSORS_LABELS: Record<"ar" | "en", SensorsAnatomyLabels> = {
  ar: {
    title: "حزمة الحساسات: جسدًا وعالمًا",
    hint: "حواس داخلية تقيس الروبوت نفسه، وحواس خارجية تقيس العالم",
    parts: {
      encoder: {
        name: "المُشفِّر (Proprioceptive)",
        text: "عدّاد نقرات على المفصل والعجلة: كل دورة تصير زاوية ومسافة",
      },
      imu: {
        name: "وحدة القياس بالقصور (Proprioceptive)",
        text: "جيروسكوب ومقياس تسارع: الاتزان والميل والدوران من الداخل",
      },
      camera: {
        name: "الكاميرا (Exteroceptive)",
        text: "العين التي تلتقط أغنى صورة — ولا ترى شيئًا في الظلام",
      },
      lidar: {
        name: "الليدار وفوق الصوتية (Exteroceptive)",
        text: "نبضات تقيس المسافة وترسم المحيط — والليدار ينزعج من الأسطح العاكسة",
      },
    },
    takeaway: "لا يوجد حساس كامل؛ لذلك تمزج الروبوتات الحقيقية حزمة كاملة بدل حساس واحد",
  },
  en: {
    title: "The sensor suite: body and world",
    hint: "Internal senses measure the robot itself, external senses measure the world",
    parts: {
      encoder: {
        name: "Encoder (proprioceptive)",
        text: "A tick counter on the joint and wheel: every rotation becomes angle and distance",
      },
      imu: {
        name: "IMU (proprioceptive)",
        text: "Gyroscope plus accelerometer: balance, tilt and rotation sensed from within",
      },
      camera: {
        name: "Camera (exteroceptive)",
        text: "The eye that captures the richest image — and sees nothing in the dark",
      },
      lidar: {
        name: "LiDAR & ultrasonic (exteroceptive)",
        text: "Pulses that measure distance and map surroundings — and LiDAR dislikes reflective surfaces",
      },
    },
    takeaway: "No sensor is complete; real robots fuse a whole suite instead of trusting one",
  },
};
