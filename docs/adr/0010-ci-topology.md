# ADR-0010 — CI topology: the job graph and its revisit triggers

- Status: ACCEPTED
- Date: 2026-09-22
- Context step: S167

## Decision

HYBRID topology (all-hosted today, self-hosted nightly when S154 lands):

```mermaid
graph LR
  PR[push / PR] --> B[build + smoke + strategy]
  B --> ART[build-standalone artifact]
  ART --> C[contracts ×4 modules]
  ART --> S[scanners]
  ART --> A1[audit shard 1/4] & A2[2/4] & A3[3/4] & A4[4/4]
  A1 & A2 & A3 & A4 --> M[audit-merge + slice-proof]
  ART --> L[labs 184 states]
  ART --> O[offline PWA + CPython]
  ART --> BB[bundle budget ±deltas]
  ART --> V[visual: slice on PR / full on main]
  C & S & A1 & A2 & A3 & A4 & M & L & O & BB & V --> SUM[summary bot + S152 responder]
  SUM --> N[nightly: same graph on schedule + visual-contract on the pinned runner]
```

| option | cost/PR | determinism | verdict |
|---|---|---|---|
| all-hosted matrix | ≈25 min wall, minutes billed | hosted fleet drifts (fonts/rasterizer) | good enough for PRs; goldens re-baselined against the RUNNER image |
| self-hosted everything | $20-40/mo + ops | perfect | overkill for PR volume today |
| hybrid (chosen) | hosted PRs, pinned runner owns visual-contract nightly | perfect where it matters (ADR-0008) | best cost/determinism ratio |

## Revisit triggers (ADRs without them fossilize into dogma)

- catalog ×1.5 (93+ concepts): re-shard the audit matrix (4 → 6) and
  re-price the hosted nightly vs the runner.
- hosted-minute bill > $25/mo for two consecutive months: move the nightly
  to the runner permanently.
- a single visual drift traced to HOSTED fleet drift: accelerate S154.

## Addendum (S205, 2026-09-21) — the deploy-verify workflow

`.github/workflows/deploy-verify.yml` joins the fleet as a SEPARATE workflow,
deliberately OUTSIDE the guarded ci.yml graph: it is bound to deploys
(`deployment_status`), not to PRs/nightly. Jobs: `wire-truth` = live-verify
(9 wire checks, S194–S198) + parity smoke (S204) against the deployed URL,
evidence uploaded per deployment SHA. Same action pins (S141), root
`permissions: contents: read`. Until the remote exists (S041) the file is
inert and the two scripts run by hand from the deploy runbook.
