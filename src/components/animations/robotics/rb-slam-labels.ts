export interface SlamMapLabels {
  title: string;
  hint?: string;
  /** region id → name + one-line body */
  regions: Record<string, { name: string; text?: string }>;
  /** "from>to" → hop label */
  hops?: Record<string, string>;
  takeaway?: string;
}

export const RB_SLAM_LABELS: Record<"ar" | "en", SlamMapLabels> = {
  ar: {
    title: "SLAM: الخريطة والموقع في آنٍ واحد",
    hint: "أربع محطات، مروحة ترسم بلا توقف، وقيدٌ يشدّ كل شيء في النهاية",
    regions: {
      start: {
        name: "نقطة البداية",
        text: "ورقة بيضاء وروبوت لا يعرف المكان ولا نفسه فيه",
      },
      hallway: {
        name: "الممر الأول",
        text: "المروحة الليزرية ترسم الجدران، والوضعية تتحدّث مع كل مسحة",
      },
      rooms: {
        name: "الغرف الداخلية",
        text: "الخريطة تكبر، والانحراف الصغير يتراكم في الذاكرة",
      },
      return: {
        name: "مكان مألوف",
        text: "الروبوت يتعرف على طريق قديم — هنا تقفل الحلقة",
      },
    },
    hops: {
      "start>hallway": "أول مسح: خطوط الجدران تتكوّن",
      "hallway>rooms": "الخريطة تكبر والانحراف يتسلل",
      "rooms>return": "مظهر مألوف: التعرف يولّد قيدًا",
      "return>start": "إغلاق الحلقة: القيد يشدّ الخريطة فتستقيم",
    },
    takeaway: "خريطة بلا موقع بلا فائدة، وموقع بلا خريطة مستحيل — SLAM يحل الاثنين معًا ويقفل الحلقة حين يعود إلى حيث بدأ",
  },
  en: {
    title: "SLAM: the map and the pose, together",
    hint: "Four stations, a fan that never stops painting, and one constraint that pulls it all tight",
    regions: {
      start: {
        name: "Starting point",
        text: "A blank sheet and a robot that knows neither the place nor itself in it",
      },
      hallway: {
        name: "The first corridor",
        text: "The laser fan paints the walls; the pose updates with every sweep",
      },
      rooms: {
        name: "The inner rooms",
        text: "The map grows, and the small drift piles up in memory",
      },
      return: {
        name: "A familiar place",
        text: "The robot recognizes an old route — this is where the loop closes",
      },
    },
    hops: {
      "start>hallway": "first sweep: wall strokes take shape",
      "hallway>rooms": "the map grows and drift creeps in",
      "rooms>return": "a familiar look: recognition spawns a constraint",
      "return>start": "loop closure: the constraint pulls the map straight",
    },
    takeaway: "A map without a pose is useless; a pose without a map is impossible — SLAM solves both at once and closes the loop when it returns to where it began",
  },
};
