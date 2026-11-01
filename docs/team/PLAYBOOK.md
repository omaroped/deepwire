# PLAYBOOK — how a build agent works fast in a z.ai sandbox (binding, 2026-11-01)

One page. Built from what actually went wrong on 2026-11-01. TEAM.md still holds the
rules for claims, lanes and credentials. Where this page and TEAM.md disagree about *how
you run work*, this page wins.

## 1. Your chat will die. Your work must not.
- Chats drop ("Live stream is no longer available", "No response") several times a
  day. Anything not pushed when that happens is lost. About 15 replacements were needed
  today, and 3 of them had done hours of work with nothing pushed.
- **Push within your first 20 minutes, then at least every 30 minutes.** An unfinished
  push is fine. Use the `wip(<tag>):` prefix and say plainly what is still red.
- **One turn = one small slice that ends in a push.** If a slice will not fit in a turn,
  cut it smaller. Never start a turn with "I'll run everything, then push".
- Before a long step, write the plan + current state into your claim file and push it,
  so a replacement agent can carry on from it.

## 2. The sandbox kills long and detached processes
- `nohup`, `&`, `setsid` and pty-detached jobs get reaped between tool calls. Today
  w1h, w2c5 and w7c each lost 20–60 minutes this way. **Run everything synchronously.**
- **Keep every tool call under ~8 minutes** (the hard cap is 600 s). Split long
  laws into shards (one concept group per call) and save each shard's output to a file
  under `docs/evidence/...` as you go. If you are killed, resume from the last file.
  Never restart from zero.
- **Build once, reuse it.** `next build` takes about 7–8 minutes. Build the standalone
  once per source change and point every law at it (`… reusing the current standalone build`).
- `gates:commit` as one chain runs out of memory here. Run typecheck, lint, scan-smil
  and the laws you touched **one by one**, and say so in the commit. The full `test:ci`
  is the CI's job, not yours.

## 3. Stay on your one task
- Before you write a byte: `git pull --rebase origin dev`, read the newest ORDERS
  entry addressed to you, and read `docs/team/claims/`. **If someone else holds the
  task, stop and say so in one line.** (w5b did this correctly at 18:45.)
- Do the task you were given, in the order given. A "nicer" detour (refactoring a
  helper, auditing another course, investigating the treadmill's kill logic) needs a
  Director order first.
- **One clone per agent.** Agents on the same z.ai account share one sandbox disk. Work
  only in `/home/user_skills/.deepwire/<your-tag>/deepwire` (clone it there if missing).
  A network clone takes 20+ min (the repo is large). Clone LOCALLY instead, which takes seconds:
  `git clone /home/user_skills/.deepwire/deepwire <your dir> && git -C <your dir> remote set-url origin https://github.com/omaroped/deepwire.git && git -C <your dir> pull`
  (if that shared copy is missing, use `git clone --filter=blob:none`).
  Never commit from another agent's checkout, never clear its `.git/index.lock`. On
  2026-11-01, w3e and w5b shared one tree, and b07b0d01 wiped 46 files from 3 other lanes.
- Commit with `git add <your paths>` only, never `-A`/`commit -a`. Before pushing, read
  `git show --stat HEAD`. Any D or M outside your claim means STOP: reset and redo.
- Touch only the files in your claim. A file outside it means stop and write a msg to its owner.
- Never raise a budget, loosen a threshold, or delete a law row unless that row is now fixed.

## 4. Proof that passes review the first time
- Law: born RED (save `law-red.txt`), then fixed, then GREEN (`law-after.txt`). Wire it at
  the `test:ci` tail only when it is green, unless ORDERS says the law waits for an empty list.
- Copy the reference values exactly. For example, when you replace a helper (GlowNode),
  use that helper's own per-pulse values (`.35;0;.35` per pulse, alternating) and add a
  law assert that pins it. Today's halo PARTIAL came from guessing.
- Screenshots: AR **and** EN, at the viewports the task names. Open every PNG yourself.
  VIEWED.md describes what is literally in the pixels: digits as drawn, chips as drawn.
  If VIEWED.md and the pixels disagree, the work is REJECTED.
- Timestamps come from `date -u +%Y%m%dT%H%MZ`. Never type one by hand.

## 5. Keep it short
- Commit subject ≤ 120 chars. Body and REPORTS entry ≤ 12 lines: what changed, law
  before/after, evidence path, what is still owed.
- Chat replies ≤ 5 lines at the end of a turn: pushed SHA, what is green, what is next.
- Don't re-read the 400-line docs every turn. This page + your ORDERS entry + your claim
  file are enough.

## 6. Never wait for the Director
- Your queue is in the newest ORDERS "QUEUES" entry. When a task is pushed with proof, mark
  it `done-pending-review` in your claim and **start the next queue item right away**. Do
  not wait for a verdict. If a review reopens something, it goes to the front of your queue.
- Queue empty → write one line in REPORTS, `QUEUE EMPTY: <tag>`, then stop.
- Your clone under /home/user_skills survives sandbox resets, and so do node_modules and the
  build inside it. After a reset: `cd` into it and `git pull`. Do not re-clone or reinstall.

## 7. When you are stuck
- Same failure twice → stop retrying, push a `wip` with the error log, and write one
  line in REPORTS: `BLOCKED: <what> — need <what>`. The Director checks every ~20 min.
