/* ============================================================
   RB-KIT specimen texts — the typed labels tree for the
   specimen page (ADR-0015 D4: the .tsx renders by reference).
   ============================================================ */

export interface RbKitSpecimenLabels {
  title: string;
  sub: string;
  a: string;
  b: string;
  c: string;
  d: string;
}

export const SPECIMEN_TEXTS: Record<"ar" | "en", RbKitSpecimenLabels> = {
  ar: {
    title: "عيّنة عدة الروبوتات المشتركة",
    sub: "الذراع والروبوت وعناصر العالم كلها من rb-kit — وحدات SI، صعود المحور y، زوايا عكس عقارب الساعة من +x.",
    a: "أ · الذراع — ٦ أوضاع مفصلية (الزوايا نسبية للضلع السابق)",
    b: "ب · الروبوت — أشعة ليدار حقيقية + مخروط رؤية + أثر + هالة عدم يقين",
    c: "ج · الغرفة وشبكة الإشغال والمعالم المرقّمة",
    d: "د · المنظر الجانبي + منسّقات الوحدات (R4)",
  },
  en: {
    title: "Robotics kit specimen",
    sub: "Arm, robot and world primitives from rb-kit — SI units, y up, angles CCW from +x.",
    a: "A · ArmGlyph — 6 authored poses (relative joint angles)",
    b: "B · MobileRobotGlyph — real lidar rays, FOV, trail, 1σ ellipse",
    c: "C · Room, OccupancyGrid, numbered Landmarks",
    d: "D · Side view + the unit formatters (R4)",
  },
};
