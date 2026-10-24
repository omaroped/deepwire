# TEAM — how several build chats work on DeepWire at once

> Written by the Director. Only the Director edits this file.
> It adds to `DIRECTOR.md` §3 and does not replace it. DIRECTOR.md and ORDERS.md still outrank everything else.
> Sources: Claude Code agent teams (lead + shared task list + mailbox), AgentRoom
> (claim before you write, poll between subtasks, broadcast when done), the Augment and
> MindStudio worktree / task-board guides, and the "additive-only + merge-first" rules
> for agents that share one repo. All of them are adapted here to what we have:
> **several z.ai chats that share nothing except `origin/main`.** Git is the message
> bus, and a push that gets rejected is the lock.

---

## 1. Who is who

| Role | Who | Owns | Never does |
|---|---|---|---|
| **Director** | Omar's Claude session | `DIRECTOR.md`, `docs/director/ORDERS.md`, this file | writes product code |
| **Coordinator** (`lead`) | the main z.ai chat (the one that did D0–D4) | `docs/team/BOARD.md`, `docs/team/NOTES.md`, the §9 status cells, `docs/director/REPORTS.md`, the **hotspot files** (§4) | sits on a claim it isn't working on; overrides an ORDERS entry |
| **Worker** (`w1`, `w2`, …) | any other z.ai chat Omar opens and gives a token to | the task it has claimed, and only that task's files | edits another worker's files or a hotspot file |
| **Sub-agent** | a helper spawned *inside* one chat | the part its parent chat hands it | pushes, claims, or posts to `docs/team/` (the parent chat does all of that) |

**Sub-agents (every chat):** spawn as many parallel sub-agents as your environment
allows, **up to 10**. Split each D-task the same way every time, in this order:
1. **scene** (stage, drag, geometry);
2. **loop** (`?mode=loop`, one clock, CI law);
3. **teaching text + quiz** (AR first, then EN);
4. **phone composition** (390);
5. **tests / CI laws**;
6. **evidence** (screenshots and strips).

The parent chat runs the gates, merges the sub-agents' results into one coherent change,
and pushes. Two sub-agents never edit the same file at the same time.

---

## 2. The shared board (git is the bus)

```
docs/team/
  BOARD.md            ← lead only: lanes, who has what, the order of play
  NOTES.md            ← lead only: decisions, contracts, "why we did X" (append, newest first)
  claims/<TASK>.md    ← one file per claimed task; only its owner edits it
  msgs/<UTC>-<from>-to-<to>.md   ← one file per message, never edited after it is pushed
```

Every message gets its own new file, so no two chats ever edit the same line and pushes
never conflict. Name a message `msgs/20261024T1612Z-w2-to-lead.md`; use `to-all` for a
broadcast. Keep it to 10 lines or fewer, in this shape:

```
from: w2   to: lead   re: D6
kind: info | question | request-hotspot-change | handoff | done | blocked
<what you did / need, with file paths and commit shas>
```

### Claiming a task (the lock)
1. `git pull --rebase origin main`.
2. Check `docs/team/claims/`. If the task you want already has a claim file, it is **taken**, so pick another one.
3. Create `claims/D<id>.md`:
   ```
   task: D6   owner: w2   claimed: 2026-10-24T16:12Z   heartbeat: 2026-10-24T16:12Z
   files: src/components/animations/**/rb-localization*  docs/evidence/D/D6/
   status: in_progress      # in_progress | review | done | blocked
   plan: <3–6 lines>
   ```
4. Commit only that file and push it right away. **If the push is rejected**, pull. If
   someone else's claim for the same task arrived first, delete yours and pick again.
   First push wins.

### Heartbeat (every ~5 minutes, and between sub-tasks)
`git pull --rebase` → read every new `msgs/*-to-<you>.md` and `*-to-all.md` → answer
anything addressed to you → update the `heartbeat:` line in your claim file → push.
A claim with no heartbeat for **30 minutes** is stale, and the lead may reassign it. Stale
means stale: if you come back and find your task reassigned, read the handoff message and
take a different task.

### Finishing a task
1. Set your claim to `status: review`.
2. Write the REPORTS-shaped entry (DIRECTOR.md §3 template) **at the bottom of your
   claim file**, not in REPORTS.md.
3. Send `kind: done` to the lead.
4. The lead checks it, copies the entry to the top of REPORTS.md, marks §9 DONE, and sets the claim to `done`.
5. The Director then reviews it as before, in ORDERS.md.

---

## 3. Lanes: what can run at the same time

- **D5–D13 are independent** (one concept per task, with its own scene, loop, texts and evidence),
  so workers claim them **lowest number first**.
- **D14–D18** are sweeps that touch many files. Only the lead schedules them, and it splits them
  into per-concept or per-course claims (`D15-py-loops`, `D16-nat`, …) so they can run in parallel too.
- **D19–D20** run last, by the lead alone, after everything else is DONE.
- An order in ORDERS.md about a specific task goes to whoever holds that task's claim. The
  lead forwards it as a message if the holder may have missed it.

---

## 4. Hotspot files: one owner (the lead)

Only the lead edits these files directly:
- `src/components/animations/robotics/rb-kit/**` (the shared kit);
- the i18n dictionaries (`src/lib/i18n/catalog/ar.ts` / `en.ts`);
- `tests/audit/concept-manifest.json`, `tests/motion/motion-map-baseline.json` and other generated baselines;
- `package.json` scripts / `test:ci` wiring, `DIRECTOR.md` §9 status cells, `docs/director/REPORTS.md`.

A worker that needs one of them changed sends `kind: request-hotspot-change` with the exact diff.
**Additive-only** rules apply:
- a new kit helper goes into a **new file** that the lead then re-exports;
- a worker never changes an existing kit signature;
- a worker never "fixes" a kit bug in place.

**Generated files** (the manifest, the motion-map ratchet): when a rebase conflicts on one of them,
do **not** hand-merge it. Take `origin/main`'s version, rerun its generator, and commit the result.

---

## 5. Pushing without stepping on each other

- Make small commits and push often, at least once per finished sub-task. Long-lived local work
  is what causes conflicts.
- Before every push, run `git pull --rebase origin main`, then `bun run gates:commit` (exit 0), then push.
  Never `--force` and never `--no-verify`.
- If the rebase brings in another chat's change that breaks your build, do not revert their commit.
  Send a message to the lead and the author.
- All the old laws still hold for every chat:
  - author `Omar <omaroped1@gmail.com>`;
  - R7: never weaken a test;
  - before/after PNGs;
  - no Google;
  - no drones;
  - no tokens in any file, message or commit.

---

## 6. The lead's own loop (every ~5 minutes)

1. Pull. Read every new message and claim change.
2. **Conflict check:**
   - two claims whose `files:` overlap;
   - a worker touching a hotspot;
   - two concepts drifting apart on a shared convention (angle direction, units, colours, label lanes).

   Resolve it with a `to-all` message and a line in NOTES.md.
3. **Unblock:** answer questions, apply the hotspot changes workers requested (one commit each),
   regenerate the manifest/baselines after merges, and reassign stale claims.
4. **Accept:** fold `review` claims into REPORTS.md and §9 as described in §2.
5. Rewrite BOARD.md: one table with task, owner, status, last heartbeat and next task.
6. Keep working on your own claimed task between rounds. The lead may hold one claim at a time.

NOTES.md is the team's memory. Write a decision there (a convention, a contract, the answer to
a question someone asked twice) the moment you make it, so a new chat can join by reading
BOARD.md and NOTES.md alone.

---

## 7. A new chat joins

Normally a chat is a scheduled run (§8). If Omar opens one by hand, he gives it the token himself, and its first message names it
(`You are w3`). From then on it:
1. clones the repo or `git pull --rebase origin main`;
2. reads DIRECTOR.md, ORDERS.md (newest first), this file, then `docs/team/BOARD.md` and `NOTES.md`;
3. sends `kind: info` "w3 online" to the lead;
4. claims the lowest unclaimed OPEN task it is allowed to take (§3);
5. runs the heartbeat until the queue is empty. If it times out, it starts again at step 1 when it wakes up.

---

## 8. Disposable runs (z.ai schedules) — nothing lives in the chat

z.ai wipes a chat's sandbox without warning: the clone, `~/.git-credentials` and any
unpushed work all disappear, and the chat cannot wake itself up. So **no chat is precious**.
Every run is a fresh, scheduled z.ai task that rebuilds itself from git, works, and leaves
everything in git before it can vanish. The repo is the only memory.

**Who runs it:** Omar creates one z.ai Scheduled task per role (`lead`, `w1`, `w2`, `w3`, …).
Each task's prompt carries:
- the role name;
- the start-of-run block below;
- a **fine-grained token limited to omaroped/deepwire** (Contents: read & write, short expiry), pasted by Omar.

Cadence: every 2 h, with the roles offset (lead :05, w1 :20, w2 :35, w3 :50).

### Start of every run
1. `git config --global credential.helper store`, then write the token from the prompt to
   `~/.git-credentials` (chmod 600). Never echo it, never put it in the repo, a commit, a
   message or a report.
2. Clone `https://github.com/omaroped/deepwire.git`, set the author to `Omar <omaroped1@gmail.com>`, then `bun install`.
3. **Am I already running?**
   - If `docs/team/claims/` has a claim owned by your role whose `heartbeat:` is newer than
     **20 minutes**, an earlier run of you is still alive. Send `kind: info` "duplicate run,
     exiting" and stop.
   - Otherwise any claim of yours is your own unfinished work: resume it.
4. **Resume unpushed work:** if the branch `wip/<role>` exists on origin, check it out, rebase it on
   `origin/main`, and carry on from it.
5. Read ORDERS.md (newest first), this file, BOARD.md and NOTES.md, then follow §2–§7 as normal.

### While working
- **Every ~15 minutes**, push your current work to `wip/<role>` (`git push -f origin HEAD:wip/<role>`).
  This is the one place a force-push is allowed: your own wip branch, and nobody else's. It means a
  sandbox wipe loses at most 15 minutes of work. Gates are not required on wip work: commits and
  pushes that only reach `wip/<role>` may use `--no-verify`. Never use it for `main`; §5 still holds there.
- Finished, gated work goes to `main` as in §5. After it lands, delete `wip/<role>`
  (`git push origin :wip/<role>`).
- Heartbeat as in §2. A run that dies stops heartbeating, and its claim goes stale after 30 minutes.
  The next run of the same role picks it up from `wip/<role>`.

### End of every run (or when you sense you are running out of time or context)
Do these in order:
1. push to `wip/<role>`, or to `main` if the work is gated and done;
2. update the claim's `heartbeat:` and `plan:` with exactly where you stopped and what is next;
3. send `kind: handoff` to `<role>` (your own next run) and to the lead.

The next run reads that message first.
