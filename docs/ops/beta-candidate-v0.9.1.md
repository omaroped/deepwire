# Beta-Candidate Memo — DeepWire v0.9.1 (S176)

> One page. The document you hand an expert panel: every claim names the gate
> that produces it, the non-claims are stated as plainly as the claims, and the
> risks are ranked by what could actually hurt a learner. Writing this made
> due-diligence-readiness a *property* of the repo, not an event.

## What v0.9.1 claims (claim → its gate)

| # | Claim | The gate that holds it | Receipt |
|---|---|---|---|
| 1 | Every one of the 62 concepts teaches what its contract says it teaches | `bun run contracts` — 62/62 concepts, 517/517 clauses verified against the live rendered scenes | `tests/contracts/reports/` (LATEST in LEDGER M96; canonical row S177) |
| 2 | Every animation is deterministic and seam-free (loop = the manifest-declared full cycle, no SMIL cuts) | `scan-smil` 0 findings / 364 elements + deterministic audit 8,928 states, 0 violations | `tests/audit/reports/canonical/701205c/` |
| 3 | Every visual state is pinned: 2,232 goldens (62 dirs × 9 frames), regression = 0 drift at the AA noise floor | `visual-goldens-lint` + `visual-regress` (pinned renderer, skip-is-honest, governed promote only) | `tests/visual/reports/` |
| 4 | Numbers spoken by scenes come from one source (cell voltage, 2:1 thrust, 60×Ah÷A, GHz bands) — a drifted literal fails the build | `scan-course-numbers` (R1 self-derivation, R2 literal ban, R3 ±5% near-miss) in `gates:fast` | `src/lib/course-constants` + scanner |
| 5 | The UI does not rot silently: docs cannot drift from tools (convergence check), counts cannot be hand-typed (docs-lint + README tokens + freshness gate) | `docs-lint` (incl. S172 flag convergence) + `readme:tokens` + `git diff --exit-code` leg | `gates:fast` green end-to-end |
| 6 | Arabic-first RTL correctness: Tajawal/IBM Plex stack, BiDi isolation for Latin tokens, zero letter-spacing law — enforced by the animation laws docs the scenes are linted against | `scan-smil` + geometry clauses in contracts (textOrder/textPresent per step) | `docs/animation-laws.md` |

## What v0.9.1 does NOT claim (read this before trusting the claims)

1. **No field truth exists.** Zero classroom sessions, zero learner telemetry
   beyond local analytics, zero external review. Every claim above is
   machine-verified *internal consistency*, not pedagogical efficacy.
2. **Not accessibility-audited.** WCAG 2.2 push is W5 (`a11y-rtl-v1`). The
   terminal theme clears AA on data text (M82 receipts); the full audit
   (screen readers, keyboard-only, reduced motion) has not run.
3. **No production deployment.** The audit certifies localhost. Vercel, CSP,
   headers, and `live-verify` are W2 (`beta-ready-0`) — S187+.
4. **Drones content rights are unresolved** (S046, launch blocker). The
   concepts derive from an instructor's transcript; the rights record is a
   template awaiting the human. No public launch until it closes.
5. **The tutor speaks from a stub in previews** (S160 cost law). Tutor evals
   are W6; nothing here claims conversational quality.
6. **Quiz banks are starter-grade** in places: shape law enforced (301
   questions, 5/concept), editorial depth pass is W5/W7.

## Top-5 risks (ranked by learner impact)

1. **Content-rights stop (S046).** If permission for the drones transcript
   archive does not materialize, 17 of 62 concepts cannot ship publicly — the
   launch math changes from "ready" to "3 modules + a hole".
2. **Golden set staleness under churn.** 2,232 PNGs are the strength and the
   liability: every UI change re-baselines frames. The governance (D-023 law,
   PROMOTIONS.md, drift-rate ritual) contains it, but a lazy month of
   `--tag unexplained`-adjacent habits would quietly hollow the gate.
3. **The `py-libraries` storyboard fallback.** 61/62 bespoke guided scenes;
   the one fallback is honest but stylistically different — a learner hitting
   it experiences a different product. W3 closes it or the plan must.
4. **Single-machine CI reality.** The 9-job factory runs in one sandbox; the
   two-machine proof and required-checks wiring wait on the remote (S041).
   Until then, "CI blocks merge" is documented, not demonstrated.
5. **Arabic typography on low-end Android.** The font stack is open-license
   and law-constrained, but real-device rendering (fallback chains, BiDi in
   system webviews) has only been exercised in emulation (M93 matrix).

## The one-sentence verdict

v0.9.1 is a **machine-verified, internally consistent learning platform with
no external evidence yet** — the gates make it hard to break; only humans in
classrooms can make it *proven*.
