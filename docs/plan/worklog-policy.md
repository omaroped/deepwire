# Worklog policy (Q9.5)

> **The law:** `worklog.md` is an **append-only** ledger of per-task summaries.
> One entry per Task ID. Entries open with a `---` line followed by a `Task ID:` line.
> Summaries stay inside the **≤ 15-line discipline** (Task ID / Agent / Task / a few
> Work Log bullets / Stage Summary). The ledger is never rewritten, trimmed, or
> reordered — history is evidence.

## Gate

`scripts/check-worklog.mjs` — wired into `gates:ci` (after the file-size ratchet).

Reality re-baseline, 2026-10-04: the ledger already holds **101 entries at ~270 KB**, so
the original "< 30 KB" budget (written when the ledger was young) cannot be met
retroactively. The gate enforces **forward-looking ratchets** instead of the historical
number:

| check | threshold | verdict |
|---|---|---|
| working-tree deletions in `worklog.md` (git diff vs HEAD) | any deleted line | **FAIL** — append-only violation |
| file size | ≥ 500 KB | **FAIL** — hard cap |
| file size | ≥ 200 KB | WARN — rotation due (exit 0) |
| last entry | > 25 lines (incl. `---` opener) | **FAIL** — tripwire |
| last entry | > 15 lines | WARN — trim future summaries (≤ 15 remains the law) |
| last entry shape | `---` then `Task ID:` | **FAIL** if the opener is missing |

Historical entries are **grandfathered**: three legacy `## Session summary` blocks
predate the delimiter law and are not re-judged. The gate only judges the newest entry
plus the file-level laws.

## Rotation policy (when > 100 KB)

Trigger: file size crosses **100 KB** (currently met — rotation is **pending**; a WARN
reminds every `gates:ci` run until it happens). Rotation is the **orchestrator's** act,
never an agent's routine edit:

1. Create `docs/worklog-archive-N.md` (N = 1, 2, …) containing the entries being retired,
   oldest first, verbatim.
2. Rewrite `worklog.md` to keep only the **last 20 entries** plus a one-line pointer at
   the top: `> Rotated history: docs/worklog-archive-N.md (…N-1…).`
3. Commit the archive + shrink as **one dedicated commit** (`worklog: rotate to archive-N`),
   running the gate in rotation mode: `node scripts/check-worklog.mjs --allow-rotation`.
   Rotation mode skips the append-only check but **refuses** unless the result is below
   **150 KB** — a rotation that doesn't shrink is rejected.
4. Ratchet the constants in `scripts/check-worklog.mjs` down after each rotation:

   | rotation | WARN_AT | FAIL_AT |
   |---|---|---|
   | now | 200 KB | 500 KB |
   | after rotation 1 | 100 KB | 250 KB |
   | after rotation 2 | 60 KB | 150 KB |
   | steady state | 40 KB | 80 KB |

   The ratchet is hand-edited with the rotation commit — no magic; the numbers stay
   visible in the script header, where every agent can read them.

## Why not the original "< 30 KB" gate?

An unmeetable gate trains everyone to route around it. The honest version: keep the
append-only and summary-length laws strict (they scale with *behavior*, not history),
ratchet the size cap as the backlog is archived, and make the rotation procedure — the
only legal way to shrink the file — loud, documented, and itself gated.
