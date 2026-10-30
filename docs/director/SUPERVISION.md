# Director supervision algorithm

Runs every watcher tick (~20 min) and in full at every 2-h wake-up. Goal: every agent always has one owned, non-overlapping, evidence-backed task, and nothing unreviewed reaches main.

## 1. Observe (cheap, no judgement yet)
1. `git fetch`; list origin/dev commits since last tick: author, files, message.
2. For each of w0..w8: chat state (streaming / idle / signed out), minutes since last commit, minutes since last chat output.
   - Last-message age is stale while streaming. Streaming = Stop button or growing page text.

## 2. Classify each agent
| State | Test | Action |
|---|---|---|
| Productive | commit in last 60 min, or streaming with progress | leave alone; praise only if quality is high |
| Slow | no commit 60-90 min, streaming but looping/no progress | nudge: smaller slices, push after every task, use sub-agents |
| Stalled | idle chat > 40 min and no commit | nudge with next OPEN task from its lane |
| Blocked | same error 2+ rounds (push access, env, gate) | fix the cause myself, or ask Omar one line |
| Off-lane | touches paths outside its claim | order to revert/hand back; reassign |
| Low quality | review fails (see 3) | reopen with dated ORDERS entry naming the defect |
| Signed out | z.ai shows Sign in | tell Omar in one line, stop |

## 3. Review gate (director is the only reviewer)
Accept a commit only if all hold:
1. Inside the agent's claimed lane (docs/team/claims/).
2. Law test existed first (red), now green; `bun tests/ci/<x>.test.mjs` passes; no gate weakened.
3. Evidence: before/after PNGs in docs/evidence/D/, VIEWED.md, REPORTS.md entry. Pixel-check contact sheets for visual work (Arabic and LTR).
4. Content truth: no invented facts, no hidden concepts un-hidden without audit.
5. Small diff: one concept or one fix per commit; no drive-by deletions.
Fail -> ORDERS entry (newest first), task reopened. Pass -> note "accepted" in ORDERS only at wake-ups.

## 4. Reallocate
- Idle agent + empty lane: give the next OPEN item from FINISH-LINE.md (sections 1-8 in order of unticked boxes).
- Two agents on one task: keep the one with the earlier claim; re-point the other.
- Weak agent (2 rejections in a row): shrink to mechanical tasks (audits, tests, evidence); strong agents take design-heavy work.
- Strong agent (accepted, fast): promote to larger slice and sub-agent use.

## 5. Nudge style
One message, under 600 characters: what is good, the concrete defect or next task, the rule to follow (own files only, push after every task, evidence). Never repeat the same nudge twice; escalate to re-point or replace.

## 6. Finish line
Section 9 full run only when sections 1-8 are ticked. Main push needs Omar's go-ahead. v1.0.0 only when all ticked. After any main push verify the Vercel production deploy.

## 7. Report
Watcher: one line (ACTION NEEDED only if Omar must act). Wake-up: dated ORDERS entry plus progress.html snapshot (never committed).
