# S160 — preview cost policy + the smoke-the-deployment wiring.

## The cost policy (one sentence, absolute)

**Previews never talk to a paid provider.** A preview deployment sets
`TUTOR_PROVIDER=stub` — the tutor serves its deterministic lesson fallback
(`offline: true`), which is exactly what the offline path ships, so the
preview exercises REAL behavior at ZERO marginal cost. Preview cost leaks
are real and silent: a paid provider on an open preview URL is a meter
that runs while you sleep.

## The wiring (rides VERCEL_PREVIEW_READY — WAITING-HUMAN with S041)

When the project has a git remote and Vercel is connected:

1. Vercel's `deploy` status feeds the workflow — the smoke job then tests
   the DEPLOYMENT URL (what a human will load), never the branch HEAD
   (what CI built). The two differ in env, headers, and edge behavior.
2. The preview smoke uses the SAME `smoke:prod` probes against the preview
   URL, asserting the tutor answers `offline: true` (proof the stub policy
   is actually on, not just documented).

The ready-guard keeps the graph inert until then:

- repo variable `VERCEL_PREVIEW_READY=true` enables the step
- the deployment URL arrives via `workflow_dispatch` input or the Vercel
  status webhook — never guessed from a branch name

## Enforcement

- `.env.example` documents `TUTOR_PROVIDER` with the preview default.
- The smoke test asserts the stub on previews (planned leg, S041).
- No secret paid key is EVER named in preview env vars (Vercel project
  settings split preview/production envs — the paid key lives in
  production only).
