# ADR-0002: docs number policy — one producer per figure, lint the rest

- **Status:** ACCEPTED (agent, per S027–S028; master-plan reference: its "ADR-012" slot —
  this is the same decision, numbered in this repo's ADR sequence)
- **Date:** 2026-09-19

## Context — the "45-rot"

The catalog grew 45 → 62 concepts; the prose did not. When the master plan was written,
stale hand-typed counts were live in at least: `docs/architecture.md` ("45 animated
concepts"), `.github/workflows/ci.yml` ("2340-state audit" — the pre-drones state space),
`src/app/sitemap.ts` header ("45 pages" while the code emitted 62), and platform
component headers. The platform report claimed "310 quiz questions"; the real bank sum
on the day of this ADR is **298** (D-007) — a hand-typed aggregate that no producer ever
computed. Every one of these is F38 ("hand-typed counts in docs rot") with a body count.

Numbers in prose rot because they have no producer — someone typed them once and the
truth moved on. Docs that must be hand-synced with code WILL drift; the only question is
whether a machine catches the drift.

## Decision

1. **One producer per figure.** Every headline number (concepts, quiz questions,
   contracts, goldens, audit states/violations, JS KB) is computed by
   `scripts/collect-counts.ts` from its source of truth and written to `docs/counts.json`.
   Derived numbers are computed, never restated.
2. **One renderer.** `scripts/gen-status.ts` turns `counts.json` into
   `docs/STATUS.generated.md`; it regenerates byte-identically (S021 check). Prose docs
   link to STATUS instead of typing figures.
3. **A linter with visible escape hatches.** `scripts/docs-lint.mjs` scans docs/src/.github
   for count-shaped claims whose value contradicts the producer. Every error message
   teaches the fix (regenerate → reference STATUS → or add a justified allowlist row).
   Allowlist rows carry reasons; an allowlist without a reason is debt, not policy.
4. **Code fences and module-scoped lines are not claims.** Examples inside ``` fences are
   exempt; lines with an explicit subset qualifier ("in this module") are exempt.
5. **Fixtures prove the gate can fail.** `bun test tests/docs-lint-fixture.test.mjs`
   (S028): a stale doc must fail with the teaching message; a fenced doc must pass.
6. **Wire-in:** docs-lint joins `gates:fast` (S057) so a stale count cannot commit quietly.

## Consequences

- Positive: docs stay true by construction; historical ledgers stay historical (allowlisted
  with reasons) instead of being silently rewritten; the "310-style" rot story becomes
  impossible to recommit.
- Negative: a new figure means touching the producer first — friction that is the point.
- Revisit trigger: if allowlist rows exceed ~10 or cover live docs, the policy is leaking;
  re-examine instead of expanding the list.

## Fixture evidence

- stale fixture (45 concepts / 310 questions): exit **1** with teaching message ✅
- fenced fixture (correct numbers in a code fence): exit **0** ✅
