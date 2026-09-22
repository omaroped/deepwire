/* ============================================================
   S266 — feature flags: the ONE registry.
 *
 * Server-resolved (env + S265's typed env), delivered to the
 * client as a single /api-config payload shape. A flag that is
 * not here does not exist (the S191 catalog law again).
 * Edge Config is the W2+ upgrade path — the read site is the
 * same function, so the swap costs nothing downstream.
 * ============================================================ */

import { env } from "@/lib/env";

export interface FeatureFlags {
  /** the AI tutor (the S160 stub law previews it off) */
  tutor: boolean;
  /** the beta feedback widget (M95) */
  feedback: boolean;
  /** the labs (python/monaco heavy surfaces) */
  labs: boolean;
  /** the S241 opt-in field-data beacon */
  rumOptIn: boolean;
  /** the drones course visibility (rides S046 rights until closed) */
  dronesCourse: boolean;
}

const preview = process.env.VERCEL_ENV === "preview";

export function resolveFlags(): FeatureFlags {
  return {
    /* S160 COST LAW: previews never talk to the paid provider */
    tutor: preview ? hasFlag("TUTOR_FORCE_ON") && env.TUTOR_PROVIDER !== "zai" : true,
    feedback: hasFlag("FEATURE_FEEDBACK_OFF") ? false : true,
    labs: hasFlag("FEATURE_LABS_OFF") ? false : true,
    rumOptIn: false, // ships with the S241 beacon decision
    dronesCourse: hasFlag("FEATURE_DRONES_OFF") ? false : true,
  };
}

function hasFlag(name: string): boolean {
  return process.env[name] === "1" || process.env[name] === "true";
}
