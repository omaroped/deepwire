# Pull Request — gates, evidence, checklist

> Title MUST match `^(feat|fix|docs|diet|gates|ci|perf|content|chore|test)(\(.+\))?: S\d+(a|b)?: .+`
> (conventional type + step id, imperative, ≤ 72 chars, no trailing period).

## Screenshots (AR/EN × 390px + 1440px) — REQUIRED when src/components/** changed

> Enforced by the `visual-truth / evidence-rule` job (Q2.9, AGENT-RULES R5.1).
> Attach contact sheets (`bun run review:sheet <concept>`) or link the CI
> `review-sheets` artifact. State what a learner sees differently.

- [ ] AR 390px:
- [ ] EN 390px:
- [ ] AR 1440px:
- [ ] EN 1440px:

## Gates run (tick what ran; `gates:fast` is the floor, `gates:full` at wave exits)

- [ ] `bun run lint` + `bun run typecheck`
- [ ] `bun scripts/docs-lint.mjs` (docs/src touched?)
- [ ] `bun run contracts` (scene/contract touched?)
- [ ] `bun run audit` slice or full (scene/ambient touched?)
- [ ] `bun scripts/measure-initial-js.mjs` (bundle-adjacent touched?)
- [ ] `gates:full` (wave exit only)

## Review the preview, not the diff (S162)

- [ ] Behavior judged on the PREVIEW URL first (what it does), then the code (how it was done).
- [ ] The deployment is what ships — a green build of the branch is not a green preview
      (env, headers and edge behavior differ; the preview smoke asserts the stub tutor, S160).

## Evidence

- link/quote the gate output and the commit SHA it proves (ADR-0001: a report without a
  SHA is not evidence). Screenshots/VLM frames for visual changes.

## Visual drift review rubric (if goldens drifted — review the WALL, not the diff numbers)

The wall (`node scripts/montage.mjs --base=<base-dir> --head=<head-dir> --out=<sheet-dir>`,
one sheet per concept, per-frame INDEX badges) is the review artifact. Walk every drifted
frame and classify:

- [ ] **Label shift only** — text moved within its band, geometry intact → low severity
- [ ] **Layout break** — overlap, clipping, out-of-bounds, missing element → must fix, never promote
- [ ] **Theme parity** — did the change render in BOTH paper and terminal? (a change in one
      theme only is a token/selector bug, not a design)
- [ ] **Language coherence** — did AR and EN both change coherently? (EN-only or AR-only drift
      in shared geometry means the scene diverged from the RTL/LTR twin)
- [ ] **Cross-theme element tracking** — did the same element move in both themes? (an element
      moving in one theme only is a layout coincidence, not a designed change)

**Graduated approval:** drift caused by the shared toolkit (`shared.tsx`, `kit/`, animation
primitives, render pipeline) = **2 approvals** (it touches every concept); leaf-scene content
= **1 approval**. The approval counts the REVIEWED WALL FRAMES, cited by sheet + frame index.

**Promotion:** every promoted frame needs a row in `tests/visual/PROMOTIONS.md` (S114) with a
tag — `intended-change | toolkit-change | dependency-update`. `unexplained` = the PR fails.

## Scene checklist (if a guided scene or ambient loop changed)

- [ ] 960×540 stage, no element out of bounds at any audited state
- [ ] no text overlap (≥ 5×5 px intersection = violation)
- [ ] AR + EN both audited; labels stay inside their note bands
- [ ] no meaningless motion — every animation teaches (Animation Playbook, Appendix A)
- [ ] SMIL laws intact (`bun scripts/scan-smil.mjs`)

## RTL / Arabic check (if copy or layout changed)

- [ ] logical CSS properties only (no left/right); BiDi isolation for Latin tokens
- [ ] zero letter-spacing on Arabic; line-height laws hold
- [ ] both languages re-read aloud for flow, not just absence of errors

## A11y check (if interactive surface changed)

- [ ] keyboard path exists and is mirror-ordered for RTL
- [ ] focus visible; no auto-playing motion without a pause control (WCAG 2.2.2)
- [ ] contrast tokens unchanged

## Docs updated (the docs-true law)

- [ ] `bun scripts/collect-counts.ts && bun scripts/gen-status.ts` re-run if a figure moved
- [ ] no hand-typed counts (`docs-lint` enforces)
