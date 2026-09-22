# Wave-2 retro (S286) — Production Foundation

## What landed (the honest ledger view)
- The deploy track: every artifact pre-built (env catalog + typed env, flags,
  version stamp, error UX, cache matrix, headers+CSP Report-Only, security
  gates, access policy, rollout plan) — the prod day is EXECUTION, not
  invention. That was the wave's design intent, achieved.
- The security posture: threat model → controls (rate limits, spend guard,
  honeypot, /audit gate, secrets scanner, disclosure policy) — all live or
  wired into gates:fast TODAY, not on prod day.
- Observability: the ONE log shape, /api/health, local-first diagnostics,
  the monitoring runbook with the honesty note (what we CANNOT see).

## What the wave got RIGHT
- Building the gates BEFORE the deploy: /api/health, secrets-in-bundle and
  live-verify exist in gates:fast now — the first prod deploy is watched by
  instruments that already ran a thousand times locally.
- The honest deferrals (S284/S285 prod-gated, S274/S241 sign-offs) recorded
  as gates, not as gaps to forget.

## What took longer / what to change for W3
- The S194→S197 chain: the checker caught three real bugs (sitemap form,
  robots gap, standalone-vs-vercel header split) — the fix-loop was real
  work; the lesson is the SAME as W1: first-contact catches are the product.
- Batched commits crept in under pressure (S246–S250) — caught, repaired,
  law re-recorded. W3 keeps one-step-one-commit from step one.
- The sandbox memory ceiling shaped the whole audit strategy (shards) —
  W3's audit-v2 design must assume a WEAK runner as the default, not the
  exception.
