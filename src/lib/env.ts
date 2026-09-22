/* ============================================================
   S265 — typed environment: ONE place reads process.env.
 *
 * zod validates the shape; the module fails FAST in production
 * (VERCEL=1) and warns in dev. Consumers import `env` — never
 * process.env directly — so the S191 catalog gains a compiler
 * level: an env var that does not exist here does not exist.
 *
 * Server-only by design: /api routes, next.config, tooling.
 * Client bundles must NOT import this (NEXT_PUBLIC_* are inlined
 * at build time; they are typed here for the S192 guard only).
 * ============================================================ */

import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  VERCEL: z.string().optional(),

  /* the tutor: provider choice + the spend guard ceiling (S227) */
  TUTOR_PROVIDER: z.enum(["zai", "stub"]).default("zai"),
  TUTOR_DAILY_TOKEN_CAP: z.coerce.number().int().positive().default(400_000),

  /* the audit gate (S231): unset outside production = route open */
  AUDIT_TOKEN: z.string().min(8).optional(),

  /* tooling (never read by the app; typed for scripts' sake) */
  AUDIT_BASE_URL: z.string().url().default("http://localhost:3000"),
  SLICE_CAP: z.coerce.number().int().positive().default(24),
});

const publicSchema = z.object({
  /* S192 — inlined at build time; the next.config guard hard-fails a
     Vercel build missing it. Here it is optional so LOCAL builds warn. */
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

const parsed = serverSchema.safeParse(process.env);
const parsedPublic = publicSchema.safeParse(process.env);

const errors: string[] = [];
if (!parsed.success) errors.push(`server env: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
if (!parsedPublic.success) errors.push(`public env: ${parsedPublic.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);

const isProdDeploy = process.env.VERCEL === "1";

if (errors.length && isProdDeploy) {
  throw new Error(`S265 env validation FAILED (prod deploy must fail fast):\n  ${errors.join("\n  ")}`);
}
if (errors.length && process.env.NODE_ENV !== "test") {
  console.warn(`S265 env warnings (dev continues):\n  ${errors.join("\n  ")}`);
}

export const env = {
  ...(parsedPublic.data ?? {}),
  ...(parsed.data ?? {}),
  /** S192/S265 — the resolved site URL with the dev fallback applied */
  resolvedSiteUrl: parsedPublic.data?.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as z.infer<typeof serverSchema> & z.infer<typeof publicSchema> & { resolvedSiteUrl: string };

export type Env = typeof env;
