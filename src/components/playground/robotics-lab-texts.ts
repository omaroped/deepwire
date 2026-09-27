/* Q5.4 (ADR-0015 D4): extracted from robotics-lab.tsx —
   the sandbox spec's bilingual labels live here; the lab renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */

import type { SandboxSpec } from "@/lib/sandbox/types";

export const ROBOTICS_SPEC: SandboxSpec = {
  owner: "robotics-lab",
  params: [
    {
      id: "elbow",
      kind: "select",
      label: { ar: "وضع المرفق", en: "Elbow mode" },
      default: "up",
      options: [
        { value: "up", label: { ar: "مرفق أعلى", en: "Elbow up" } },
        { value: "down", label: { ar: "مرفق أسفل", en: "Elbow down" } },
      ],
    },
    {
      id: "phiMode",
      kind: "select",
      label: { ar: "زاوية القابض φ", en: "Gripper angle φ" },
      default: "auto",
      options: [
        { value: "auto", label: { ar: "تلقائية (شعاعية)", en: "Auto (radial)" } },
        { value: "manual", label: { ar: "يدوية", en: "Manual" } },
      ],
    },
    {
      id: "phiDeg",
      kind: "range",
      label: { ar: "φ (يدوية)", en: "φ (manual)" },
      default: 0,
      min: -180,
      max: 180,
      step: 5,
      unit: "°",
    },
  ],
};
