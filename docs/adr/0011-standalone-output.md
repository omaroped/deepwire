# ADR-0011 — `output: "standalone"` stays in next.config.ts

* S190 · status: accepted (2026-09-21) · decider: agent · consults: VERSIONING, ci topology ADR-0010

## Context

`next.config.ts` sets `output: "standalone"`. Vercel neither needs nor uses it
(its builder produces its own bundle). Removing it would simplify one line —
and break two consumers that DEPEND on it.

## Decision

Keep `output: "standalone"`.

1. The CI/visual pipeline serves the app through the standalone server
   (`PORT=3100 NODE_ENV=production node .next/standalone/server.js`) — the
   audit-freeze/contract/visual gates all pin `AUDIT_BASE_URL=:3100` (D-008
   law). It is the single way this repo runs a PRODUCTION-equivalent server
   locally and in CI.
2. The S062 release artifacts include a self-hostable `standalone/` bundle —
   the platform must not require Vercel to exist (sustainability, W11).

## Consequences

- The Vercel build produces its own output format; `vercel.json`'s
  `buildCommand` is the same `bun run build` either way — one source, two
  deploy surfaces, no divergence.
- `.next/standalone` is build-output, gitignored, rebuilt fresh per release
  (the ONE cache law, S158: evidence regenerates every run).
