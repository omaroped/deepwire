/* (ADR-0015 D4): extracted from module-ambient.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
export const NETWORKING_AMBIENT_LABELS = {
  ar: "حزم البيانات تعبر الشبكة من الجهاز إلى الخادم عبر الموجِّه",
  en: "Data packets crossing the network from device to server via the router",
};

export const ROBOTICS_AMBIENT_LABELS = {
  ar: "ذراع مفصلية ثلاثية المفاصل تنفذ دورة التقاط والوضع بسلام",
  en: "A three-joint arm running a smooth pick-and-place cycle",
};

export const PYTHON_AMBIENT_LABELS = {
  ar: "أسطر بايثون تُنفَّذ سطرًا سطرًا مع مؤشر تقييم متحرك",
  en: "Python lines executing one by one under a moving evaluation caret",
};

export const MODULE_AMBIENT_T1 = "حزم تعبر الشبكة بين جهازين عبر موجِّه";

export const MODULE_AMBIENT_T2 = "جهاز";

export const MODULE_AMBIENT_T3 = "خادم";

export const MODULE_AMBIENT_T4 = "ذراع مفصلية تنفذ دورة التقاط ووضع";

export const MODULE_AMBIENT_T5 = "أسطر برمجية تُنفَّذ سطرًا سطرًا";

export const MODULE_AMBIENT_T6 = "كوادكوبتر يتحرك والمراوح تدور بمحاور متعاكسة";


/* Hero node captions (networking ambient) — Arabic truth + EN mirror. */
export const NET_NODE_LABELS = {
  ar: { device: "جهاز", router: "موجِّه", server: "خادم" },
  en: { device: "Device", router: "Router", server: "Server" },
};
