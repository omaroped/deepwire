# ADR-0004: the engineering ledger — `public/ledger/` and the tutor prompt

- **Status:** PROPOSED — agent verification + recommendation; human decides (🤝 S049, WAITING-HUMAN)
- **Date:** 2026-09-19

## The two claims, verified

1. **The engineering ledger ships on the live site.** The build script
   (`package.json → build`) runs `cp AGENTS.md public/ledger/AGENTS.md` before `next
   build`, and the build copies `public/` into the standalone output. Anyone can fetch
   `https://<site>/ledger/AGENTS.md` — the full 36 KB engineering ledger: every
   milestone, gate number, internal naming, and the multi-agent work conventions.
   *Claim TRUE.*

2. **The tutor prompt carries the full ledger on every request.** `/api/explain`
   imports `LEDGER_SNAPSHOT` (auto-generated from AGENTS.md by `scripts/sync-ledger.mjs`
   into `src/content/ledger-snapshot.ts`) and prepends it to the model context on every
   call. Cost: ~36 KB of prompt tokens per request. Latency: real. Leak surface: the
   ledger describes gates, audits, and internal decisions in English to anyone who asks
   the tutor the right way. *Claim TRUE.*

## Options

| option | effect |
|---|---|
| keep both as-is | transparency as a feature; every tutor request pays ledger tokens; internals fully disclosed |
| **trim the ledger to LAWS for both surfaces** | tutor gets stable rules (<300 lines, S045's split) — cheaper prompts, no milestone archaeology; `/ledger/` serves LAWS only |
| server-side only (drop the public file) | ledger stops shipping; tutor keeps its cost; loses the deliberate-transparency story |
| keep public file, slim tutor prompt | transparency stays; prompt cost drops — two consumers, two artifacts |

## Recommendation (agent)

Adopt **option 4 now, option 2's LAWS file as its input** (they are S045's AGENTS split
anyway): `/ledger/` serves LAWS + a LEDGER summary page (transparency, minus
operationally sensitive details); the tutor prompt embeds **LAWS only** — the tutor
needs the platform's laws and vocabulary, not the milestone history, and every request
should not pay for 36 KB of archaeology. Verify with the W6 red-team (S577) whether any
LAWS content still leaks operationally sensitive material.

## Consequences

- Positive: tutor cost/latency drop immediately; the public surface stops disclosing
  internal gate arithmetic; transparency keeps a deliberate, reviewed shape.
- Negative: two artifacts to keep in sync (mitigated: `sync-ledger.mjs` generates both;
  S058's generated-files-current check covers them).
- Revisit trigger: W6 privacy work (consent centre, DSAR) or the first tutor cost bill.

## Approval

- [ ] **Gorg sign-off** (human): ______ · date: ______
- Until then: no change shipped (the claims are recorded, the fix is W2/W6 work).
