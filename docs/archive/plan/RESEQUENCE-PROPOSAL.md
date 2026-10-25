# RESEQUENCE-PROPOSAL — post-Wave-10 order by learner impact

> ## 🤝 NEEDS-OMAR — the whole doc is a proposal; **approval is the done-when** (Q10.1)
> Nothing below executes until Omar approves or amends the order. On approval: transcribe the
> order into `docs/archive/plan/OPTIMIZATION-10-WAVES.md` as Wave 11+ rows (or a successor board), flip
> Q10.1 `NEEDS-OMAR → DONE`, and un-freeze only what the approved order names.
> Date: 2026-10-04 · Written by the optimization campaign (Wave 10, process closure).

## Context

Wave 10 closes `OPTIMIZATION-10-WAVES.md` (deploy hardening: Q9.1–Q9.5 + Q10.1–Q10.3). The
1,000-step plan (`DEEPWIRE-1000.md`) is now a historical reference — per its header note, active
execution lives in the 10-waves plan and the Q-board, and steps are superseded where covered by
Q/OPT rows. This proposal answers Q10.1 **without** re-numbering the historical plan: it orders
what comes AFTER Wave 10, learner impact first, infra second. Evidence base: the learner-visible
census in `Q-PROGRESS.md` (67 DONE → ≈ 46 % learner-visible; the next waves must move that ratio)
and the frozen ranges in the 1,000-step header (R2.2).

## Proposed order (top 5 candidates)

1. **Content depth for the weakest concepts** — rank courses/scenes by the QA + plausibility +
   contact-sheet reports, then deepen the weakest: more worked examples, better narration beats,
   fuller archetype data. Directly learner-visible; the highest-leverage use of authoring hours.
2. **Mobile experience completion** — finish the phone strategy: zero-overlap chrome on every
   remaining scene at 390 px, text-size floor ratchet to zero offenders, foldable/dock polish,
   touch targets ≥ 44 px everywhere. Extends O-P0 / Q4.x to full coverage.
3. **Performance budgets ratchet** — the OPTIMIZATION baseline flagged initial-route JS, home
   HTML doc, and font preload over budget. Turn each into a warn/fail budget gate, then ratchet
   down after every win (same mechanism as the file-size and worklog ratchets).
4. **Content pipeline velocity** — `ingest` CLI → course factory: archetype-driven skeleton to
   reviewed course in days; retire the `src/content` parity references left by Q7.4; make the
   plausibility + citation laws part of the happy path, not a finish line.
5. **i18n retirement of the dictionaries shim** — delete `src/lib/i18n/dictionaries.ts` once the
   lazy-chunk migration lands; single typed-catalog model (completes the ADR-0015 direction and
   removes the last sanctioned exemption in the file-size gate).

Order rationale: 1–2 are pure learner value; 3 protects it in production; 4 compounds every
future content hour; 5 pays down debt only after the learner-facing waves above are banked.

## What stays frozen (R2.2, until Omar sets a launch date)

All legal / ops / monitoring / runbook / drill steps; the W4/W6/W9/W10/W11 ranges of the
historical plan (device reality, tutor data & privacy, voice & narration, classroom & community,
company & launch). Un-freezing happens only by named amendment to this proposal.

## Done-when

Omar approves (or amends) this order. The approved order is transcribed into the 10-waves plan
as Wave 11+ rows with owners and done-whens, Q10.1 flips to DONE with the approving commit, and
any un-frozen range is reflected in the 1,000-step header note.
