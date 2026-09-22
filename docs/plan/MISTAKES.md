# MISTAKES — defect classes permanently closed (S040)

> Protocol §0.6: a gate fails → root-cause → fix code → add the missing detector →
> add a row here. A defect class without a detector is a countdown, not a fix.
> Seeded from master-plan Appendix B (each row verified against this repo's state)
> plus the session's own incidents. Sources: † report · Ext external review ·
> Generic common failure · LOCAL observed in this repo.

## Permanent classes (from Appendix B — verified against the repo)

| # | Defect class | Source | Root cause | Permanent prevention | Verified here |
|---|---|---|---|---|---|
| 1 | SMIL `values`/`keyTimes` length mismatch | † | hand-authored parallel arrays | Law-0 static check (S293) · velocity gate (S296) | scanners exist (`scan-smil.mjs`); v2 gates land W3 |
| 2 | Direction-blind primitive | † | primitive assumed horizontal | toolkit goldens in 4 directions (S406) | W3 |
| 3 | Audit window shorter than true loop period | † | fixed window | S294/S295 | W3; today's runner already does full-period |
| 4 | Hand-maintained concept list corrupted/stale | † | duplicated source of truth | manifest-driven discovery · S058 | ✅ runner auto-discovers from manifest (verified today) |
| 5 | Low-contrast text fills | † | tokens chosen by eye | runtime contrast gate (S298) | W3 |
| 6 | `backdrop-filter`/`transform` re-anchors `fixed` | † | containing-block trap | overlay E2E (S779) | W8 |
| 7 | Overflow visible only at keyTime edges | † | sparse sampling | keyTime-edge + dense grid (S293/S314) | W3; runner samples stepT 0/.25/.5/.75/1 + loop phases today |
| 8 | SWC orphan temp crash | † | toolchain bug | scanner in CI (S128) | scanner exists; CI wiring is W1 |
| 9 | Docs/comments drift ("45" vs 62) | †/Ext | hand-typed numbers | count producer + docs-lint (S022/S027) | ✅ landed today — caught quiz 310→298 on first run (D-007) |
| 10 | Untracked reports / evidence not tied to a tree | † | no evidence policy | ADR-0001 + canonical/<sha> (S012–S013) | ✅ policy applied today |
| 11 | Gates cover a subset; headline says "proven" | † | no coverage matrix | gate-matrix --strict (S178) | ✅ matrix exists (S020) — honestly red today |
| 12 | Uncommitted work at risk | † | no session discipline | session guard (S059) · drills | S059 pending; drill R3 proved recovery works |
| 13 | Storyboard fallback instead of bespoke | † | unfinished scene | census exception registry (S123) | py-libraries documented as deliberate (gate-matrix 🌐) |
| 14 | Agent grades its own homework | † | shared blind spots | mutation tests (S310), human rounds (S319) | W1/W3 |
| 15 | Template rigidity ≠ quality | † | schema uniformity | reading-time model (S371) | W7 |
| 16 | Numbers duplicated across scene/content/quiz | † | no single source | course-constants + readoutEquals (S075–S077) | W1 (the 28.5/28.57 case is live) |
| 17 | Certifying a different artifact than production serves | † | localhost vs Vercel | parity smoke (S204) · live-verify (S194) | W2 — today's D-008 was a local version of this class (audit hit :3000 not :3100) |

## Session incidents (LOCAL — new rows)

| # | Incident | Root cause | Detector / prevention added |
|---|---|---|---|
| L1 | ~106 untracked evidence dirs deleted by a cleanup glob (`audit-2026*` matched everything) | careless glob + untracked evidence = no git safety net | S003 tarball restored byte-identical (D-006); rule: no globs under `tests/audit/reports/` — `git clean -n` preview or exact printed dir only |
| L2 | Pre-commit `eslint .` OOM'd linting vendored `public/monaco` bundles | lint surface never scoped to first-party code | eslint `ignores` now exclude vendored/transfer dirs; gate runtime 25 s (L2 fixed, verified) |
| L3 | Canonical audit ran against `:3000` (dev) — convention is `:3100` (prod build) — then lost the server to memory pressure | runner default never matched convention; no resource isolation during audits | D-008; explicit `AUDIT_BASE_URL=http://localhost:3100` law for canonical runs; no lint/build during audits |
| L4 | Transfer zip carried no `.git` — 48 commits of history unrecoverable | repo moved as files, not as a repo (D-001) | postmortem near-loss-2026-09.md; `git bundle` is the default transport going forward; S001 ritual includes `test -d .git` |
| L5 | scan-smil "failures" on first drones exposure — 2 of 11 were instrument blindness (3-component rotate values; the law's own opacity-window escape unimplemented), 9 were real unhidden seam cuts | the scanner implemented only clause 1 of the seam law; drones files had never faced the scanner | instrument aligned with all three law clauses + mutation fixture (planted violation still fails, lawful patterns pass); the 9 real ones → D-010 → W3 worklist |
| L6 | S073 landed with a plan-file tick but no PROGRESS.md row — the two ledgers disagreed in both directions (18 VERIFIED steps also unticked in the plan) | ticking and ledger rows were done in separate sessions without a final cross-check | reconciliation commit (tick-steps.py one-off + S073 row + honest BUILD-STATUS marker); rule: every step closes with BOTH the tick and the ledger row in the same commit |
| L7 | The S294 ledger claimed gate-period was "JSX template-literal aware" — git history proves `durOf` was born single-param and NEVER resolved `dur={\`${DUR}s\`}` (228×) or `dur={DUR}` (71×): the gate compared stray literal durs' LCM against the declaration while blind to the main cycles. 11 of the 18 "W3 worklist" findings were instrument artifacts (2s cycles that legitimately tile 12s); corollary: the begin+dur folding into the LCM computed a number that is no element's period, making staggered begins unsatisfiable | ledger claim written from intention, not from the diff; ratchet string-identity then masked still-real findings (radio-link 44.2) as "known" after recalibration | instrument claims are now verified by running the detector against a form-census (`grep -hoE 'dur=\{[^}]*\}'` before committing "aware"); after ANY instrument fix the baseline is REGENERATED and re-triaged in full — the fresh-delta view is never the worklist; recalibrated gate resolves literal+numeric-brace+DUR-brace+DUR-template durs, LCM = durs only (begins are phase → Gate B), DUR itself checked on the S360 0.25s grid | detector: gate-period form-census audit (this commit) |
