/* ============================================================
   M12.4 — Module registry & phase structure
   The 45 canonical concept IDs + Arabic titles (Appendix A).
   IDs are declared ONCE here; everything else derives from them.
   ============================================================ */

import type { ModuleId, Difficulty } from "./types";

export interface PhaseDef {
  id: string;
  title: string;
  titleEn: string;
  conceptIds: string[];
}

export interface ModuleDef {
  id: ModuleId;
  title: string;
  titleEn: string;
  /** CSS variable name for the module accent — never a raw hex */
  accentVar: string;
  icon: "network" | "bot" | "code" | "plane";
  phases: PhaseDef[];
}

export const MODULES: Record<ModuleId, ModuleDef> = {
  networking: {
    id: "networking",
    title: "الشبكات",
    titleEn: "Networking",
    accentVar: "--mod-networking",
    icon: "network",
    phases: [
      {
        id: "basics",
        title: "الأساسيات",
        titleEn: "The Basics",
        conceptIds: ["ip-address", "dns", "ports", "mac-address", "packets"],
      },
      {
        id: "addressing",
        title: "العناوين والبنية",
        titleEn: "Addressing & Structure",
        conceptIds: ["nat", "dhcp", "osi", "subnetting", "router-switch"],
      },
      {
        id: "transport",
        title: "النقل والويب",
        titleEn: "Transport & The Web",
        conceptIds: ["tcp-udp", "http-https", "tls", "firewall", "vpn"],
      },
    ],
  },
  robotics: {
    id: "robotics",
    title: "الروبوتات",
    titleEn: "Robotics",
    accentVar: "--mod-robotics",
    icon: "bot",
    phases: [
      {
        id: "roots",
        title: "الجذور",
        titleEn: "Roots",
        conceptIds: ["rb-origins", "rb-laws", "rb-industrial", "rb-timeline", "rb-service"],
      },
      {
        id: "loop",
        title: "الحلقة",
        titleEn: "The Loop",
        conceptIds: [
          "rb-questions",
          "rb-see-think-act",
          "rb-perception",
          "rb-localization",
          "rb-cognition",
        ],
      },
      {
        id: "distributed",
        title: "الأنظمة الموزعة",
        titleEn: "Distributed Systems",
        conceptIds: [
          "rb-middleware",
          "rb-distributed",
          "rb-transparency",
          "rb-scaling",
          "rb-architectures",
        ],
      },
    ],
  },
  python: {
    id: "python",
    title: "بايثون",
    titleEn: "Python",
    accentVar: "--mod-python",
    icon: "code",
    phases: [
      {
        id: "basics",
        title: "الأساسيات",
        titleEn: "Basics",
        conceptIds: ["py-variables", "py-types", "py-operators"],
      },
      {
        id: "control",
        title: "التحكم",
        titleEn: "Control Flow",
        conceptIds: ["py-conditions", "py-loops", "py-functions"],
      },
      {
        id: "data",
        title: "هياكل البيانات",
        titleEn: "Data Structures",
        conceptIds: ["py-lists", "py-dicts", "py-sets", "py-tuples"],
      },
      {
        id: "advanced",
        title: "المتقدم",
        titleEn: "Advanced",
        conceptIds: ["py-oop", "py-modules", "py-files", "py-exceptions", "py-libraries"],
      },
    ],
  },
/* ============================================================
   DRONES (كورس الطائرات المسيرة) — the course is an assembly
   manual: six phases follow the source course's own
   system-by-system build order, ending in a single capstone
   where the complete aircraft comes alive. NOT a flat 5×3
   grid: 2 + 3 + 3 + 3 + 3 + 3 = 17 concepts in this module.
   ============================================================ */
  drones: {
    id: "drones",
    title: "الطائرات المسيرة",
    titleEn: "Drones",
    accentVar: "--mod-drones",
    icon: "plane",
    phases: [
      {
        id: "families",
        title: "الطائرة وعائلاتها",
        titleEn: "The Aircraft & Its Families",
        conceptIds: ["dr-anatomy", "dr-types"],
      },
      {
        id: "aero",
        title: "ديناميكا الهواء",
        titleEn: "Air Dynamics",
        conceptIds: ["dr-quad-dynamics", "dr-four-forces", "dr-sky-conditions"],
      },
      {
        id: "propulsion",
        title: "نظام الدفع",
        titleEn: "The Propulsion System",
        conceptIds: ["dr-brushless", "dr-esc-pwm", "dr-propulsion-choice"],
      },
      {
        id: "power",
        title: "نظام الطاقة",
        titleEn: "The Power System",
        conceptIds: ["dr-battery", "dr-flight-time", "dr-power-grid"],
      },
      {
        id: "control",
        title: "نظام التحكم",
        titleEn: "The Control System",
        conceptIds: ["dr-flight-controller", "dr-rc-chain", "dr-control-modes"],
      },
      {
        id: "comms",
        title: "الاتصال والإقلاع",
        titleEn: "Comms & Takeoff",
        conceptIds: ["dr-radio-link", "dr-gcs", "dr-build-to-fly"],
      },
    ],
  },
};

export const MODULE_IDS: ModuleId[] = ["networking", "robotics", "python", "drones"];

/** Lightweight concept metadata (authored per concept in content files) */
export interface ConceptSeed {
  id: string;
  module: ModuleId;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  minutes: number;
  difficulty: Difficulty;
}

import { CONCEPT_SEEDS } from "./seeds";

export function moduleOfConcept(conceptId: string): ModuleDef | undefined {
  for (const m of MODULE_IDS) {
    if (MODULES[m].phases.some((p) => p.conceptIds.includes(conceptId))) return MODULES[m];
  }
  return undefined;
}

export function conceptSeed(conceptId: string): ConceptSeed | undefined {
  return CONCEPT_SEEDS[conceptId];
}

/** Q5.6 — concept id → owning course id (the URL [course] segment).
 *  Pure data lookup, safe in middleware/server/client alike. */
export function courseOfConcept(conceptId: string): ModuleId | undefined {
  return moduleOfConcept(conceptId)?.id;
}

/** canonical per-module concept sequence (phases in order, by registry order) */
export function moduleSequence(moduleId: ModuleId): string[] {
  return MODULES[moduleId].phases.flatMap((p) => p.conceptIds);
}

export function neighbors(moduleId: ModuleId, conceptId: string): { prev?: string; next?: string } {
  const seq = moduleSequence(moduleId);
  const i = seq.indexOf(conceptId);
  if (i === -1) return {};
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i < seq.length - 1 ? seq[i + 1] : undefined };
}
