# Pull Request — gates, evidence, checklist

> Title MUST match `^(feat|fix|docs|diet|gates|ci|perf|content|chore|test)(\(.+\))?: S\d+(a|b)?: .+`
> (conventional type + step id, imperative, ≤ 72 chars, no trailing period).

## Gates run (tick what ran; `gates:fast` is the floor, `gates:full` at wave exits)

- [ ] `bun run lint` + `bun run typecheck`
- [ ] `bun scripts/docs-lint.mjs` (docs/src touched?)
- [ ] `bun run contracts` (scene/contract touched?)
- [ ] `bun run audit` slice or full (scene/ambient touched?)
- [ ] `bun scripts/measure-initial-js.mjs` (bundle-adjacent touched?)
- [ ] `gates:full` (wave exit only)

## Evidence

- link/quote the gate output and the commit SHA it proves (ADR-0001: a report without a
  SHA is not evidence). Screenshots/VLM frames for visual changes.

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
