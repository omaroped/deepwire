# DeepWire docs index

> Reader: any agent or human opening `docs/`. Action: find the right file fast,
> know what is live vs archived. Top level is capped at ≤ 15 entries over time
> (AGENT-RULES R2.3); frozen material goes to `archive/`, nothing is deleted.
>
> **Commit style (Q0.6):** Conventional Commits, subject ≤ 72 chars — enforced
> by the commit-msg hook (`scripts/commit-msg-lint.sh`); template in
> `.gitmessage` (`git config commit.template .gitmessage`).

## Live — read first

| Entry | What it is |
|---|---|
| `../AGENTS.md` | Agent handbook entry point (Q-track first, author policy) |
| `../docs/AGENT-RULES.md` | **Binding rulebook** (R0–R20) for every task |
| `quality/EXECUTION-PLAN.md` | **The binding plan** (Q-track phases Q0–Q10) |
| `quality/AUDIT.md` | Independent audit the Q-track responds to |
| `quality/INSPECTIONS.md` | Inspector log (Antigravity IDE verdicts) |
| `plan/Q-PROGRESS.md` | The single Q-track progress file (R2.5) |
| `plan/Q-DISCOVERED.md` | Q-track findings / carried-debt table |

## Live — engineering references

| Entry | What it is |
|---|---|
| `architecture.md` | System architecture overview |
| `adr/` | Architecture decision records (≤ 1 page each, R15.4) |
| `animation-laws.md` / `animation-playbook.md` | Scene animation rules and playbook |
| `motion-quality-gates.md` | What each motion gate proves, how to run it |
| `testing.md` + `testing/` | Test strategy, store-versioning ceremony |
| `adding-a-module.md` | Scaffolder guide for a new module |
| `contracts-guide.md` | Semantic content contracts (run via `bun run contracts`) |
| `DEPLOY.md` | One-page deploy runbook: preflight → env → local verify → Vercel → live smoke → rollback |
| `checklists/` | Generated per-concept checklists (`checklists:gen`) |

## Generated — never hand-edit (R0 protocol §8)

| Entry | Written by |
|---|---|
| `STATUS.generated.md` | `status:gen` |
| `COVERAGE.md`, `counts.json` | `collect-counts.ts` |
| `drones-concepts.md` | `gen-drones-doc.ts` |
| `motion-map/` | `motion:map` |
| `motion-quality/` | `motion:quality` (nightly) |
| `sme-review/` | `review:gen` |
| `perf/` | perf gate baselines + drift reports (bundle-delta, drift-rate) |

## Archive — frozen until Omar sets a launch date (AGENT-RULES R2.2)

| Entry | Contents |
|---|---|
| `archive/legal/` | Legal drafts (terms, privacy, minors, imprint) |
| `archive/ops/` | Ops runbooks (deploy, key-rotation, HSTS, monitoring, branch protection) |
| `archive/security/` | Security drafts |
| `archive/privacy/` | Privacy ops drafts |
| `archive/postmortems/` | Retrospective / postmortem records |
| `archive/drills.md` | Incident-comms drill |
| `archive/citation-style.md`, `archive/VERSIONING.md` | Frozen style/versioning drafts |
