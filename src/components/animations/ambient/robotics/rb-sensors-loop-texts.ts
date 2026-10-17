/* ============================================================
   Rb-sensors loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-sensors/content.yaml `loop:`.
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  enc: string;
  imu: string;
  cam: string;
  lidar: string;
  capBody: string;
  capWorld: string;
};

export const RB_SENSORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "روبوت يقرأ العالم من كل الجهات: نقرات المُشفِّر وميل الـIMU ثم ومضة الكاميرا ومسح الليدار — أربع حواس تتنبض حول جسده بالتناوب",
    enc: "المُشفِّر",
    imu: "الـIMU",
    cam: "الكاميرا",
    lidar: "الليدار",
    capBody: "حواس الجسد تقرأ الروبوت نفسه",
    capWorld: "حواس العالم تقرأ كل اتجاه",
  },
  en: {
    ariaTitle:
      "A robot reading the world from every direction: encoder ticks and IMU tilt, then a camera flash and a LiDAR sweep — four senses pulsing around its body in turn",
    enc: "encoder",
    imu: "IMU",
    cam: "camera",
    lidar: "LiDAR",
    capBody: "the body's senses read the robot itself",
    capWorld: "the world's senses read every direction",
  },
};

export const RB_SENSORS_LOOP_LABELS = {
  ar: "جسد الروبوت في الوسط وأربع حواس تتنبض حوله بالتناوب: نقرات المُشفِّر، وميل الـIMU، وصورة الكاميرا، ومسح الليدار — والعالم يُقرأ من كل الجهات",
  en: "The robot's body at the center with four senses pulsing around it in turn: encoder ticks, IMU tilt, a camera frame, a LiDAR sweep — the world read from every direction",
};
