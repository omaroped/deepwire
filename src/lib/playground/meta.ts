/* ============================================================
   Playground lab metadata (lightweight)
   Safe to import from the header/shell WITHOUT pulling any lab
   component code (Monaco/Pyodide stay out of the header bundle).
   The component registry lives separately in registry.tsx.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";
import type { LabId } from "@/lib/playground/types";

export type LabIcon = "network" | "bot" | "code";

export interface LabMeta {
  id: LabId;
  moduleId: "networking" | "robotics" | "python";
  title: Record<Lang, string>;
  tagline: Record<Lang, string>;
  icon: LabIcon;
  /** related curriculum concepts, deep-linking back into the overlay */
  related: string[];
}

export const LAB_METAS: LabMeta[] = [
  {
    id: "network",
    moduleId: "networking",
    icon: "network",
    title: { ar: "مختبر الشبكات", en: "Network Playground" },
    tagline: {
      ar: "ابنوا حزمة حقيقية بعنوان IP صحيح أو خاطئ، أرسلوها، وشاهدوا الموجّه يبحث في جدول التوجيه ويتخذ قراره بقاعدة أطول تطابق للبادئة، لا بمحاكاة شكلية.",
      en: "Build a real packet with a valid or broken IP, inject it onto the wire, and watch the router search its routing table and decide — longest-prefix-match logic, not a canned simulation.",
    },
    related: ["ip-address", "subnetting", "router-switch"],
  },
  {
    id: "python",
    moduleId: "python",
    icon: "code",
    title: { ar: "مختبر بايثون", en: "Python Playground" },
    tagline: {
      ar: "بايثون حقيقية تعمل داخل المتصفح (Pyodide/WASM) — لا مخرجات مصطنعة. تتبّعوا تنفيذ الكود سطرًا بسطر، وشاهدوا المكدّس والكومة والأسماء تتغيّر لحظة بلحظة.",
      en: "Real Python running in your browser (Pyodide/WASM) — no faked output. Step through your code line by line and watch the stack, heap, and names update live.",
    },
    related: ["py-variables", "py-functions", "py-oop"],
  },
  {
    id: "robotics",
    moduleId: "robotics",
    icon: "bot",
    title: { ar: "مختبر الروبوتات", en: "Robotics Playground" },
    tagline: {
      ar: "اسحبوا الهدف وشاهدوا ذراعًا ثلاثية المفاصل (3R) تحسب زوايا مفاصلها بقانون جيب التمام لتصل إليه بدقة — وهي الرياضيات نفسها التي نتحقق منها بأداة Python خارج المتصفح.",
      en: "Drag the target and watch a 3R arm compute its joint angles by the law of cosines to reach it exactly — the same math verified by a Python oracle outside the browser (no false geometry).",
    },
    related: ["rb-industrial", "rb-see-think-act", "rb-laws"],
  },
];

export function labMeta(id: LabId): LabMeta {
  const m = LAB_METAS.find((l) => l.id === id);
  if (!m) throw new Error(`unknown lab: ${id}`);
  return m;
}
