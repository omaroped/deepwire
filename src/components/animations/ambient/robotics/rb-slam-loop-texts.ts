/* ============================================================
   Rb-slam loop texts (AR truth + EN mirror, picked once per mount)
   Loop meaning taken from rb-slam/content.yaml `loop:`; the four
   captions name the four beats of the 24 s cycle — explore →
   drift → closure → clear (the clear beat is MAP-CLEAR: the
   board wipes back to the unknown grid for a fresh run).
   ============================================================ */

type LoopTexts = {
  ariaTitle: string;
  capExplore: string;
  capDrift: string;
  capClosure: string;
  capClear: string;
};

export const RB_SLAM_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "روبوت يمسح شقة عبر عشر محطات فتتكوّن الخريطة خلفه، ثم يتسلل الانحراف فينحرف المسار المُعتقَد عن الحقيقة، وإغلاق الحلقة يُشدّ العُقَد فتستقيم الخريطة، وأخيرًا تُمسَح اللوحة لجولة جديدة",
    capExplore: "استكشاف: جولة المسح ترسم الخريطة",
    capDrift: "الانحراف: المسار المُعتقَد ينحرف عن الحقيقة",
    capClosure: "إغلاق الحلقة: تُشدّ العُقَد فتستقيم الخريطة",
    capClear: "تُمسَح اللوحة: شبكة المجهول تنتظر جولة جديدة",
  },
  en: {
    ariaTitle:
      "A rover scans an apartment through ten stations as the map fills behind it, drift bends the believed chain away from the truth, loop closure pulls the nodes tight and the map straightens, then the board clears for a fresh run",
    capExplore: "explore: the patrol scans, the map fills",
    capDrift: "drift: the believed chain bends off truth",
    capClosure: "loop closure snaps the graph straight",
    capClear: "map clear: the unknown grid waits again",
  },
};

export const RB_SLAM_LOOP_LABELS = {
  ar: "الروبوت يجوب الغرفة في جولة مسحٍ من عشر محطات فتتكوّن خريطتها خلفه، ثم يتسلل الانحراف فينحرف المسار المُعتقَد عن الجدران الحقيقية؛ إغلاق الحلقة يقيس العودة الحقيقية إلى البداية ويُشدّ العُقَد فتستقيم الخريطة، ثم تُمسَح اللوحة لتبدأ دورة جديدة من شبكة المجهول.",
  en: "The rover patrols ten scan stations and the map fills behind it; drift then bends the believed chain away from the true walls, loop closure measures the true return to the start and pulls the nodes tight until the map straightens, and the board clears for a fresh run from the unknown grid.",
};
