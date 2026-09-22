# ADR-0012 — field data for the beta (S241)

* S241 · status: WAITING-HUMAN sign-off (recommendation: Option 2) · decider: 🤝

## Context

The beta needs the truth about real devices (LCP/INP/CLS/TTFB on networks we
do not control). Options, with costs:

| option | privacy | cost | truth |
|---|---|---|---|
| 1. none | perfect | free | blind — the beta learns nothing about perf |
| 2. Vercel Web Analytics (cookieless) | good (no cookies, aggregated) | free tier 2.5k events | page-level vitals, no per-session diagnosis |
| 3. own web-vitals beacon → /api/vitals → logs | best (self-controlled, local-first consistent) | one route + log volume | full attribution, retention under OUR policy |
| 4. commercial RUM (Sentry etc.) | third-party processor | $$ + DPA + consent center | richest, heaviest obligations |

## Recommendation

**Option 3** at beta start (beacon → structured log lines, S244's format),
**revisit Option 2** only if log volume hurts. Rationale: matches the
zero-telemetry brand while giving the W4 performance work real numbers; the
beacon ships behind a feature flag (S266) with an explicit opt-in — the
user's CONSENT is the design, not a buried default.
