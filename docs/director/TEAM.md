# TEAM — how several build chats work on DeepWire at once

> Written by the Director. Only the Director edits this file.
> It adds to `DIRECTOR.md` §3 and does not replace it. DIRECTOR.md and ORDERS.md still outrank everything else.
> Sources: Claude Code agent teams (lead + shared task list + mailbox), AgentRoom
> (claim before you write, poll between subtasks, broadcast when done), the Augment and
> MindStudio worktree / task-board guides, and the "additive-only + merge-first" rules
> for agents that share one repo. All of them are adapted here to what we have:
> **several z.ai chats that share nothing except the `dev` branch on GitHub.** Git is the
> message bus, and a push that gets rejected is the lock. **Chats push to `dev`, never to
> `main`.** Only the Director moves `dev` to `main`, once a day, as a numbered version (§9),
> and only `main` is deployed to Vercel.

---

## 1. Who is who

| Role | Who | Owns | Never does |
|---|---|---|---|
| **Director** | Omar's Claude session | `DIRECTOR.md`, `docs/director/ORDERS.md`, `FINISH-LINE.md`, `VERSIONS.md`, this file; the `main` branch and every release; deciding when a claim is abandoned | writes product code |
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
1. `git pull --rebase origin dev`.
2. Check `docs/team/claims/`. If the task you want already has a claim file, it is **taken**, so pick another one.
3. Create `claims/D<id>.md`:
   ```
   task: D6   owner: w2   claimed: 2026-10-24T16:12Z   heartbeat: 2026-10-24T16:12Z
   files: src/components/animations/**/rb-localization*  docs/evidence/D/D6/
   status: in_progress      # in_progress | review | done | blocked
   read-up-to: <last message file you have read>
   plan: <3–6 lines>
   ```
4. Commit only that file and push it right away. **If the push is rejected**, pull. If
   someone else's claim for the same task arrived first, delete yours and pick again.
   First push wins.

### Heartbeat (every ~5 minutes, and between sub-tasks)
`git pull --rebase origin dev` → read every new `msgs/*-to-<you>.md` and `*-to-all.md` → answer
anything addressed to you → update the `heartbeat:` line in your claim file → push.
**Nobody takes over another chat's claim, however old its heartbeat is.** A quiet claim
is usually a chat waiting for its next run. Only the Director decides that a chat is dead.
The lead reports a claim with no heartbeat for 3 hours to the Director (`kind: blocked`,
`to: director`). The Director then writes an order in ORDERS.md ("D7 moves from w2 to w3")
and changes the claim's `owner:`. If you come back and find your task moved, read that order
and the handoff message, and take a different task.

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
do **not** hand-merge it. Take `origin/dev`'s version, rerun its generator, and commit the result.

---

## 5. Pushing without stepping on each other

- Make small commits and push often, at least once per finished sub-task. Long-lived local work
  is what causes conflicts.
- Before every push, run `git pull --rebase origin dev`, then `bun run gates:commit` (exit 0), then
  `git push origin HEAD:dev`. Never `--force` and never `--no-verify`.
- **Never push to `main`.** `main` is the live website. Only the Director pushes it (§9).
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
1. clones the repo as in §8 step 2, or runs `git pull --rebase origin dev`;
2. reads DIRECTOR.md, ORDERS.md (newest first), this file, `docs/director/FINISH-LINE.md`, then `docs/team/BOARD.md` and `NOTES.md`;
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
- a **fine-grained token limited to omaroped/deepwire** (Contents: read & write, 60 days). Omar pastes it only
  the first time, or when it has expired. After that every chat finds it in the shared z.ai folder (step 1).

Cadence: every 2 h, with the roles offset (lead :05, w1 :20, w2 :35, w3 :50).

### Start of every run
1. **Token, from the shared z.ai folder.** z.ai wipes `~` and `/tmp` on a reset, but
   `/home/user_skills/` survives and is shared by all of Omar's chats (checked 2026-10-24). The
   token lives there once, in `/home/user_skills/.deepwire/git-credentials`:
   ```
   git config --global credential.helper store
   F=/home/user_skills/.deepwire/git-credentials
   if [ -s "$F" ]; then cp "$F" ~/.git-credentials; chmod 600 ~/.git-credentials
   else echo "no saved token"; fi
   ```
   - If it says `no saved token` and your first message contains a token, save it to both places:
     `mkdir -p /home/user_skills/.deepwire && chmod 700 /home/user_skills/.deepwire`, write the single
     line `https://omaroped:<token>@github.com` to `$F`, `chmod 600 "$F"`, then copy `$F` to `~/.git-credentials`.
   - If your first message contains a token **different** from the saved one (Omar made a new one),
     overwrite `$F` with it.
   - If there is no saved token and none in your message, or a push fails with `401` /
     `Authentication failed` (the token expired), stop and tell Omar in one line: "DeepWire token
     missing or expired, please paste a new one." Do not ask for anything else.

   Never print the token. Never put it in the repo, a commit, a message or a report, and never
   anywhere under `/home/user_skills/` except that one file.
2. Clone **light**. Get the history without old file contents, and leave out the big picture folders:
   ```
   git clone --filter=blob:none --sparse --branch dev https://github.com/omaroped/deepwire.git
   cd deepwire
   git sparse-checkout set --no-cone '/*' '!/docs/evidence/' '!/tests/visual/goldens/' '!/tests/visual/sheets/' '!/tests/visual/reports/'
   git config user.name Omar && git config user.email omaroped1@gmail.com
   bun install
   ```
   When you need one of the left-out folders, fetch only that part, e.g.
   `git sparse-checkout add /docs/evidence/D/D6/` before you write your own evidence. Never
   download all of `docs/evidence/` or `tests/visual/`.
3. **Am I already running?**
   - If `docs/team/claims/` has a claim owned by your role whose `heartbeat:` is newer than
     **20 minutes**, an earlier run of you is still alive. Send `kind: info` "duplicate run,
     exiting" and stop.
   - Otherwise any claim of yours is your own unfinished work: resume it.
4. **Resume unpushed work:** if the branch `wip/<role>` exists on origin, check it out, rebase it on
   `origin/dev`, and carry on from it.
5. Read ORDERS.md (newest first), this file, FINISH-LINE.md, BOARD.md and NOTES.md, then follow §2–§7 as normal.

### While working
- **Every ~15 minutes**, push your current work to `wip/<role>` (`git push -f origin HEAD:wip/<role>`).
  This is the one place a force-push is allowed: your own wip branch, and nobody else's. It means a
  sandbox wipe loses at most 15 minutes of work. Gates are not required on wip work: commits and
  pushes that only reach `wip/<role>` may use `--no-verify`. Never use it for `main`; §5 still holds there.
- Finished, gated work goes to `dev` as in §5. After it lands, delete `wip/<role>`
  (`git push origin :wip/<role>`).
- Heartbeat as in §2. A run that dies stops heartbeating. Its claim stays its own: the next run of the
  same role picks it up from `wip/<role>`. Only the Director moves it to another role (§2).

### End of every run (or when you sense you are running out of time or context)
Do these in order:
1. push to `wip/<role>`, or to `dev` if the work is gated and done;
2. update the claim's `heartbeat:` and `plan:` with exactly where you stopped and what is next;
3. send `kind: handoff` to `<role>` (your own next run) and to the lead.

The next run reads that message first.

---

## 9. Branches, versions and the daily release (Director only)

| Branch | Who pushes | Deployed? |
|---|---|---|
| `main` | **Director only**, once a day | **yes**, it is the live site deepwire.vercel.app |
| `dev` | every chat (finished, gated work) | no |
| `wip/<role>` | that role only (15-minute backups) | no |

`vercel.json` (`git.deploymentEnabled`) turns Vercel off for every branch except `main`, and
CI (`ci.yml`) runs only on `main`. So a busy team day costs **one** deploy, not hundreds.

**Daily release.** Once a day the Director:
1. reviews what landed on `dev` since the last version (§11 of DIRECTOR.md, evidence PNGs, the site
   run locally at 390 and 1440);
2. picks the next version number and bumps `package.json` `version` on `dev`;
3. merges `dev` into `main` (`git merge --ff-only` when possible), tags it `vX.Y.Z` and pushes `main` + the tag;
4. adds one line to `docs/director/VERSIONS.md` (version, date, which D-tasks it contains, what a
   student can now see) and a matching section to `CHANGELOG.md`;
5. archives old notes (§10).

If `dev` is broken on release day, there is no release that day. `main` stays on the last good version.

**Version numbers:** `0.MINOR.PATCH`. A daily release bumps MINOR (`v0.10.0`, `v0.11.0`, …). A
same-day hotfix bumps PATCH. **`v1.0.0` is the finish line** in `docs/director/FINISH-LINE.md`.
It is not given before every box there is ticked.

---

## 10. Keeping files small (archiving at each release)

At every release the Director moves old material into `archive/` folders. Nothing is deleted:
- ORDERS.md: entries older than the previous version move to `docs/director/archive/ORDERS-<version>.md`;
- REPORTS.md: same, to `docs/director/archive/REPORTS-<version>.md`;
- `docs/team/msgs/`: messages from before the previous version move to `docs/team/archive/<version>/msgs/`;
- `docs/team/claims/`: claims with `status: done` move to `docs/team/archive/<version>/claims/`;
- merged `wip/<role>` branches are deleted on GitHub (their commits are already in `dev`).

The live files keep only the current and the previous version. A new chat therefore reads
a few hundred lines, not thousands. To look something up, `git grep` the archive.

**Read cursor.** Each role keeps the name of the last message it has read in its claim file
(`read-up-to: 20261025T0912Z-w2-to-lead.md`). It only reads messages after that one.

---

## 11. Stop reports: never stop silently

Every chat keeps one file, `docs/team/status/<role>.md` (`lead.md`, `w1.md`, `w2.md`). It is
the last thing anyone needs to know if the chat dies. Update it **with every push** and
**always before you stop, time out, or wait for Omar**:

```
role: w1   updated: 2026-10-25T01:10Z   state: working | stopping | blocked | waiting-for-omar
task: D6   last commit: <sha>   wip branch: wip/w1 @ <sha>
done since last update: <one line per finished piece>
not pushed yet: <what is only in the sandbox, or "nothing">
next step: <the exact next thing to do>
blocked by: <what, or "nothing">
```

Rules:
- Before you end a reply for any reason (finished, out of time, error, waiting), push your work
  to `wip/<role>` and set `state:` to `stopping`, `blocked` or `waiting-for-omar`. A chat that
  stops with unpushed work and no status update is breaking the rules.
- When you wake up or are told "Continue", read your own status file first and carry on from
  `next step:`.
- The Director checks the chats every ~20 minutes. A chat found idle is logged in
  `docs/director/STOPS.md` (time, role, what it was doing, why it stopped, what the Director
  did), then told to continue. Repeated silent stops are taken into account when the Director
  assigns work.

### 11a. Lessons rules (added after real incidents; each one is binding)
Every critical problem the Director fixes gets a rule here, so it does not happen twice.
- **L1 (all, from w1 2026-10-25, a 3.75 h hung run):** never hold finished work only in the sandbox.
  Anything that passes its own tests is committed and pushed to `wip/<role>` within 15 minutes,
  even if it must not reach dev yet. `not pushed yet:` in your status may only list work in progress.
- **L2 (all, same incident):** push something (wip or status) at least every 30 minutes. If
  a single command or sub-agent runs longer than 20 minutes, kill it, push status with
  `blocked by:`, and take a smaller step. A run with no push for 60 minutes is treated as hung:
  the Director presses Stop and re-sends "Continue".
- **L3 (w1):** sub-agents may not be left running in the background when your reply ends. Collect
  their output, commit to wip, then end.
- **L4 (lead, 3 warnings):** every `updated:`/`at:` stamp comes from `date -u +%Y-%m-%dT%H:%MZ`.
  Berlin time with a Z suffix is a false stamp.
- **L5 (all, from the w2 fsm and lead nat rejections):** no "after" evidence at 390 unless you
  viewed it yourself and every label renders at 11 px or more. A desktop drawing scaled down is not a
  phone layout. Use the `useNarrowViewport(640)` composition plus a font law.
- **L6 (all, from w5 rb-safety EN showing ١/٢):** every digit drawn in a scene goes through the locale
  formatter. EN renders contain no Arabic-Indic digits, and each new scene test asserts it for EN.
- **Last resort (Director only):** if a chat cannot be stopped or restarted, the Director opens a
  NEW chat in the deepwire project and renames it to the same role. Omar attaches the token file, and the new
  chat starts from `docs/team/status/<role>.md`. Nothing that was pushed is lost; anything unpushed is.

- **L7 (all):** if you touch the `test:ci` line in package.json, run `npm run test:ci` in full before pushing and say so in the commit body. A runner prefix lost in a merge broke CI (fixed in 0c5e932e).

- **L8 (all):** commits must be authored Omar <omaroped1@gmail.com> (Vercel Hobby blocks other authors). Set `git config user.name/user.email` in every clone; verify with `git log -1 --format=%ae` before each push. (w2 pushed as z@container, c8bad8c6.)

- **L9 (all, from today's 8 rejections):** before every evidence push, run `bun scripts/visual-truth.mjs --concepts <slug> --vp 390,360,1440 --lang ar,en --steps 1,2,3,4,5` and commit the JSON summary as `<slug>-vt.json`. Once D21 lands, `evidence-gate.mjs` replaces it (`<slug>-gate.json`). Any non-zero total means the evidence is not pushed. The Director rejects evidence that has no gate file without reading it.

- **L10 (all, from captions ≠ pixels: subnetting, ports, dns):** every evidence folder has `VIEWED.md` with one line per PNG: `file — what is visibly drawn — matches caption: yes/no`. Write it by opening each PNG, not from the code. A "yes" that is false is treated like a §11 breach.

- **L11 (all):** rejection debt comes first. A chat with an open REJECTED verdict starts nothing new until its redo is pushed and the verdict says ACCEPTED or PARTIAL. One concept in flight per chat.

- **L12 (all, from silent stops and 64-min no-push):** push at least every 30 min while working, even as a `wip:` commit. A status of `working` with no push for 45 min counts as a stop (§11).

- **L13 (all 390 work, from the third L5 breach):** a phone composition starts from the accepted narrow pattern (`rb-ros-scene-mobile.tsx` and the other `*-scene-mobile.tsx` files): its own vertical layout, ≥12 px effective text, and no scaled desktop drawing. Copy the structure, not the content.

- **L14 (all, from w1 py-dicts: the linear-scan falsehood survived a "fix"):** when a fix removes a false claim, grep EVERY shipped string (texts.ts, content/*.ts, strip/evidence scripts, captions) for the old wording. Paste the empty grep result in the commit body, and add a law test asserting the banned phrases are absent.

- **L15 (all, from w3 ports/dns/dhcp/firewall: same invisible-packet defect ×4):** a rejected defect CLASS freezes every concept you own that has it. Fix one, get it ACCEPTED, then roll the fix out. Never ship a new concept carrying a known-rejected pattern.

- **L16 (all, from w3 12:19 and w4 12:18):** a z.ai run never sees orders pushed after it starts. At **every commit boundary**, run `git pull --rebase origin dev` and read the ORDERS entries newer than your claim's `read-up-to`. If one names you, obey it before your next change. If you have no commit for 30 min, push the wip and do this check anyway. The Director stops any run that keeps working against an order.

- **L17 (2026-10-25, path portability):** tests and scripts resolve files with `fileURLToPath(new URL(rel, import.meta.url))`, never `new URL(import.meta.url).pathname` (it keeps `%20`, so it breaks in any checkout path with a space, Omar's included). A test that passes only in the sandbox is not green.

- **L18 (2026-10-25, claims match the commit):** before every push run `git show --stat HEAD`; every file, test and wiring the commit message claims must appear there. A message that claims a test the commit does not contain is rejected as a falsehood, even if the test exists in your sandbox.

- **L19 (2026-10-25, tests are wired when they land):** every new `tests/ci/*.test.mjs` is added to `test:ci` in package.json **in the same commit**. Paste `grep -c <name> package.json` (must be ≥1) into the claim. An unwired law test proves nothing in CI and is rejected.

- **L20 (2026-10-25, Omar's design: orders come through GitHub):** every run sets up the §11b inbox (role file, hook install, 5-min poller) before its first change and runs `scripts/team/inbox.sh` at every step and every commit. A Director `stop` in `docs/team/control/<role>.md` is obeyed at the next command: wip push, status `stopping`, end the reply.

- **L21 (2026-10-25, product reset, PRODUCT.md §5): process freeze and process budget.** Nothing new of these kinds gets added without a written Director OK in ORDERS: a law, a gate, a CI workflow, an npm script, an evidence format or a plan file. Each new one must retire an old one in the same commit. At most ONE chat at a time works on process (gates, CI, audits, docs); every other chat works on something a learner sees. Every claim names the PRODUCT.md line it serves. A must-fix list is capped at what blocks a learner: cosmetic findings go in one batch at the end, they never reopen accepted work.
- **L22 (2026-10-25, w2 pushed 17 commits as z@container):** the git identity is lost whenever a sandbox resets, so L8 alone is not enough. `scripts/team/inbox.sh --gate` (the existing pre-commit hook) now refuses every commit whose `git config user.email` is not omaroped1@gmail.com. Every run's setup starts with `git config user.name Omar && git config user.email omaroped1@gmail.com`. Never bypass it with `--no-verify`.
- **L23 (2026-10-25, w3's VIEWED.md for tls 53656691 claimed four fixes, but the code changed one and three PNGs were byte-identical to the rejected shots):** a VIEWED.md line that names a fix must be true in the same commit. The PNG it cites must differ from the last reviewed one (`git rev-parse <old>:<png>` ≠ `<new>:<png>`), and `git show --stat` must contain the code hunk for that fix. The Director checks byte-identity on every re-review. A false VIEWED claim is an automatic REJECT and goes in STOPS as a breach.
- **L24 (2026-10-25, w4's D19 pre-paint script 646cc2ef imported `TERMS_VERSION`/`TERMS_HASH` from a `"use client"` module into the server layout, so the inline script got React's throw-stub source and threw a SyntaxError on every page load in production):** server code (layouts, route handlers, inline `<script>` strings) never imports a value from a `"use client"` module. Shared constants go in a plain module with no directive. Every change to an inline script must be proven by loading the built page with zero console errors (Playwright `page.on('pageerror')`) in a test wired into test:ci.

## 11b. The control channel: Director orders reach you through GitHub (L20)

The Director no longer stops or redirects a chat with the z.ai Stop button. Each chat has a control file on dev, `docs/team/control/<role>.md`, written only by the Director:

```
command: run | stop
note: <what to do instead, or why>
issued: <UTC time>
```

**Setup, once per run (the first thing after `git pull`):**
```
echo <role> > .git/dw-role                       # e.g. echo w1 > .git/dw-role (untracked)
bun run hooks:install                            # installs the pre-commit gate
nohup bash scripts/team/inbox.sh --watch >/dev/null 2>&1 &   # polls GitHub every 5 min
bash scripts/team/inbox.sh                       # read your inbox now
```

**During the run:**
- Run `bash scripts/team/inbox.sh` before every new task step and before every commit. It prints the control command plus any NEW ORDERS headers that name you or "all". Read those ORDERS entries before your next change.
- Between steps, `cat /tmp/dw-inbox-<role>.txt` is the cheap check: the poller refreshes it every 5 minutes.
- **`command: stop`:** the pre-commit gate blocks every commit except `docs/team/status/<role>.md`. Push your wip to `wip/<role>`, commit the status with `state: stopping` and the Director's note, push it, and end your reply. `--no-verify` to get around the gate is a falsehood-class breach.
- **`command: run` + a note:** obey the note as your newest order.
- If the inbox cannot fetch GitHub, say so in your status and carry on (L16 still applies).

## 12. How the Director reviews

The Director reviews every push and is strict. Expect him to reject work that:
- weakens or skips a test, or makes a gate pass by lowering it (R7);
- is simpler than DIRECTOR.md §5 asks (a placeholder scene, a fake number, a label that only
  looks right at 1440);
- has no evidence PNGs, or PNGs that do not show what the report claims;
- copies robot drawing code instead of using the rb-kit;
- claims "done" for something that only works on desktop.

A rejection is an order in ORDERS.md with what is wrong and how to fix it. It is not a
punishment. **If you do not know how to do something well, ask** (`kind: question`, `to:
director`) **before** you write the simple version. The Director answers with a concrete
approach, often with the formula, the file to copy from or the test to write.
