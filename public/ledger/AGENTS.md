# DEEPWIRE عربي — Agent Handbook

> **DIRECTOR FIRST (2026-10-23):** [`DIRECTOR.md`](DIRECTOR.md) outranks the Q-track below.
> Work the D-queue (§9) and report in `docs/director/REPORTS.md`.
>
> **Q-TRACK FIRST.** The binding plan is `docs/quality/EXECUTION-PLAN.md` (Q-track);
> it supersedes `docs/archive/plan/DEEPWIRE-1000.md` until Q10. Binding rules: `docs/AGENT-RULES.md`.
> Progress: `docs/plan/Q-PROGRESS.md` (the only progress file, R2.5) ·
> Findings: `docs/plan/Q-DISCOVERED.md` · Inspector verdicts: `docs/quality/INSPECTIONS.md`.
>
> The Arabic-first, RTL-native, animation-driven learning platform.
> Split per master plan S045: stable rules live in LAWS.md, milestone history in LEDGER.md.
> **NUMBER POLICY:** live catalog/gate figures live ONLY in `docs/STATUS.generated.md`
> (generated — never hand-type them). LEDGER rows are historical records.

## Git Commit Author Policy (Mandatory for Vercel CD)

> **CRITICAL**: Every agent working in this repository MUST set:
> ```bash
> git config user.name "Omar"
> git config user.email "omaroped1@gmail.com"
> ```
> **Why**: DeepWire's automated Vercel production deployment runs on the owner's Hobby plan. Vercel Hobby tier strictly blocks deployments from unverified/external commit author emails (such as `z@container` or non-owner emails) under its *"Hobby teams do not support collaboration"* rule. Committing with `omaroped1@gmail.com` ensures 100% autonomous, unblocked CI/CD on every push.

## Read

- **`LAWS.md`** — the engineering constitution: stack, folder map, Three Laws of
  Precision, persistence keys, content/ambient/launch/beta/playground/visual-fidelity
  laws. The tutor prompt consumes these (via `scripts/sync-ledger.mjs`).
- **`LEDGER.md`** — the milestone ledger M01→M95 (historical, as-of-completion counts).
- **`worklog.md`** — full multi-agent session records.
- **`docs/archive/plan/DEEPWIRE-1000.md`** — the 1,000-step master program ·
  **`docs/plan/PROGRESS.md`** — step ledger · **`docs/plan/DISCOVERED.md`** — findings ·
  **`docs/plan/MISTAKES.md`** — defect classes permanently closed.
- Constitution: `upload/DEEPWIRE-AGENT-PROMPT.md` · Original plan: `upload/DEEPWIRE-ARABIC-PLATFORM-PLAN.md`
- Public mirror: `/ledger/AGENTS.md` (this file) + `/ledger/LAWS.md` + `/ledger/LEDGER.md`.

## The Three Laws of Precision (non-negotiable)

1. NO FALSE GEOMETRY — joints on true pivots, nothing stabs through floors, IK math before shipping.
2. NO UNREADABLE LABELS — horizontal, ≥12px (titles ≥16px), contrast ≥4.5:1, never clipped.
3. NO MEANINGLESS MOTION — every moving element maps to a named concept.

- **Read first (animation work):** docs/animation-playbook.md — the motion constitution (S287). A new scene starts there, not at the keyboard.

## Universal Multi-Agent Protocol v4 (owner-mandated 2026-10-01)

Owner adopted Protocol v4. In force: checked areas **1 CODE QUALITY, 2 UI,
3 UX, 4 FRONT END, 5 BACK END, 6 FUNCTIONALITY, 7 ANIMATION, 16 TESTING** —
work ONLY there; findings in unchecked areas go to `OPEN_QUESTIONS.md` as
suggestions. Capacity ramp (B2): measure first, start MASTER +
VIEWER-ANALYZER + 3 workers, grow +3 only while every margin holds (≥15%
CPU/RAM free, 5GB disk, zero rate-limit errors); never destroy work when
scaling. Phase budget: 400 agent-phases ÷ team size; stages 1–10 keep their
shares. Every animation change ships an ANIMATION SPEC; every UI element
lives in the element inventory and needs VIEWER-ANALYZER ACCEPT before merge.
Read: `docs/archive/plan/ULTIMATE-VERSION.md` (ambition, metrics, 80-phase plan) ·
`OPEN_QUESTIONS.md` (cross-area suggestions) · capacity line reported every phase.
