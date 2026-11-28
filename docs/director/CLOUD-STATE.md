# CLOUD-STATE: finish-line work on cloud/finish

Each item: status (todo | doing | done | dropped) and proof (command + exit code, or reason).
Updated after every item. Previous main SHA is recorded in the PR as the rollback point.

PR: https://github.com/omaroped/deepwire/pull/4 (cloud/finish into int, draft).
Release PR: https://github.com/omaroped/deepwire/pull/5 (int into main, opened from the Claude Code UI). It reports merge conflicts (mergeable_state dirty, 440 commits); resolve before the main merge.
Rollback: main `ed1f16e5b4c0373cf8820541c979da0509ac427c`, int `f1da136eb79948470cc79c0d459d16fca012139f`.

## Merged onto cloud/finish (this branch)
- [done] teaching-VPN AR Latin narration (ed80898a) — proof: teaching-text, ar-latin-census, course-content-parity exit 0 (agent run on 6eaac905 base)
- [done] subnetting label circle moved off 192.168.1.0/26 (6eaac905) — proof: net-label-crossing subnetting rows gone (agent run)
- [done] rb-kinematics phone viewBox law (9659e973) — proof: forced-overlap goes red (exit 1)
- [done] d18 text floor, py-exceptions/py-lists (63ea4d52) and rb see-think-act/planning/vision (6caa8dfb) — proof: d18-phone agent run 0 rows (on a branch that also carries these edits)
- [done] rtl-arrows AR firewall LTR glyphs replaced by إلى (0afcf1fb) — proof: rtl-arrows exit 0, course-content-parity exit 0 (agent run)
- [done] ip-address desktop octet-card literal coordinates (fc983348) — proof: scene-overlap-desktop exit 0 (agent run, 22 texts/5 boxes), scene-overlap exit 0
- [done] PR #4 updated with rollback SHAs and commit list — proof: `mcp__github__update_pull_request` returned the PR URL
- [done] VERSIONS.md toolchain table from package.json and bun.lock (019d2986) — proof: values read by `node -e require("./package.json")` and `grep bun.lock`; package.json version stays 0.9.1

## Open
- [done] wire py-d15c-panel, py-d15-panel-everywhere, rb-localization-phone-fit at the end of test:ci (4078cf33, pure append; pushed in 00d037a4) — proof: each run alone on a flock build of this tree: py-d15c-panel exit 0, py-d15-panel-everywhere exit 0 (300/300), rb-localization-phone-fit exit 0 (20 rows). A first run exited 1 on all three while the disk was full; rerun after freeing space. Note: py-d15c prints "0 red rows across 0 concepts"; the forced-defect proof that the census still fails is tracked under the census item.
- [done] disk freed: 19 finished agent worktrees removed with `git worktree remove` (34 GB free after, 51% used).
- [done] typecheck and lint on 6abba9a3 — proof: `bun run typecheck` exit 0; `bun run lint` exit 0 (0 errors, 11 warnings).
- [done] scan-smil and test:lazy — proof: `bun scripts/scan-smil.mjs` exit 0; `bun tests/lazy-registry.test.mjs` exit 0.
- [done] firewall AR tuples read right-to-left (0a55f6eb): LTR isolates around "src إلى dst" reversed the reading order; removed. AR row "conn 1" -> "اتصال 1" (ar-latin-census was red on 0afcf1fb). Law change in net-firewall-fields (see Law changes). Proof: net-firewall-fields 0, ar-latin-census 0, teaching-text 0, fl27-net-teaching 0, course-content-parity 0, gen:registry --check 0.
- [done] ip-address octet-arrival motion idea and motion-map re-key (88439d4d). gates:ci was red on `gate-motion-map: guided/ip-address unmapped motion.g#14` after fc983348. Proof: gate-motion-map 0; forced defect exit 1.

## Law changes (each with a forced-defect run that exits 1)
- tests/ci/net-firewall-fields.test.mjs (0a55f6eb): the AR checks required the LTR arrow → inside Arabic strings, which contradicts rtl-arrows. They now require the same exact values joined by إلى, and no LTR isolate around the AR reply tuple. EN checks unchanged. Forced defects: AR narration port 52113 -> 52114 exit 1; AR connection-row port 443 -> 8443 exit 1.
- tests/motion/motion-map-baseline.json (88439d4d): regenerated; ids are positional, so unrolling the octet cards renumbered them. Tightens the ratchet 1242 -> 1057 known findings (mapped sources 96 -> 100). Forced defect: an unclaimed animated motion.g in the ip-address scene exits 1.

- tests/ci/http-https-scene.test.mjs (3801f010): pins follow the label-collision geometry. s1 header pitch `y={414 + i * 42}` -> `y={414 + i * 46}`; s4 family pill `y={s.y + 54}` -> `y={s.y + 72}` and its label `y={s.y + 79}` -> `y={s.y + 97}`. Why: the old geometry put the header rows and the code/description labels 2 px apart, which net-label-crossing flags. Forced defect: s4 pill rect back at y+54 makes http-https-scene exit 1.

- tests/ci/fl88-rtl-arrows-stepper.test.mjs (469e4b39): timing only, no assertion changed. The terms/settings seed runs via ctx.addInitScript before any page script (no seed-then-reload); readiness waits for the guided player buttons (state attached) instead of the first bare h2; the terms-accept click no longer swallows errors (two empty catches removed). Forced defect: an LTR → in the AR stepper label exits 1 (266 failures).

- scripts/scan-typography.mjs (f365c598): S349 ASCII-x no longer flags hex literals (0x…), HTTP class notation (2xx–5xx), identifiers (downsample2x2, l2x1) or anything inside a comment (string-aware masking). S348 allows Arabic-Indic digits inside an Arabic-locale string (a quoted string with Arabic letters, or digits and arrows only), matching R6 and ar-digits-boundary. Forced defects, run from a scratch root: real "tiles 2x2 grid" in a string exit 1; "٣ steps" (Arabic-Indic digit in a Latin string) exit 1. Allowed cases exit 0: pixel size in a comment, "class 2xx, hex 0x1301", "الخطوة ٣ من ٥".

- tests/ci/py-code-line.test.mjs (85e92a1f): the census can no longer PASS on zero judged cells. A page crash inside a cell is a red "crash" row instead of aborting the loop, and PASS needs judged cells == concepts x steps x viewports x locales (printed per viewport). No expectation or tolerance changed. Forced defect: the py-dicts s4 phone line set to `for k in user:` exits 1 (2 red rows).

## Process notes
- Sweep 1 (scratchpad/sweep1) is INVALID from law #122 on: I edited src/ in the same worktree while it ran, so the law helper rebuilt under it and the browser laws failed in 2-4 s. Stopped by PID (6998 tree). Laws #1-#121 ran on the unchanged tree. Next sweeps run in a worktree that is not edited while they run.
- [done] py-phone title-card air and py-libraries overlaps (97d7fce0, 6b0d4454, a060a10b; geometry only, no law change) — proof on a flock build of this tree: py-phone-title-card-air 0, py-libraries-line-phone 0, py-libraries-vars-table-fit 0, scene-overlap 0, d18-phone 0, py-d15b-panel 0, py-d15c-panel 0, py-d15-panel-everywhere 0, py-conditions/dicts/exceptions/files/functions/libraries/lists-scene-phone all 0.
- [done] net-label-crossing / fl18 http-https step 1 and step 4 (768e77aa geometry, 3801f010 pins) — proof on the agent's build: net-label-crossing 0, fl18-net-3widths-label-crossing 0, http-https-scene 0, scene-overlap 0; on this tree http-https-scene 0. Browser label laws re-checked by the next full sweep.
- [done] census py-dicts s4 phone (b1a1b7f9 re-applies 028d986c; 85e92a1f harness fix: a crashed page is a red row, and PASS needs every cell judged) — proof on a flock build: clean `bun tests/ci/py-code-line.test.mjs` exit 0, coverage 300/300 cells judged (1440px: 15 concepts, 390px: 15 concepts); forced defect (py-dicts s4 phone line `for k in user:`) exit 1, 2 red rows; py-dicts-jump-vars-fit exit 0. The "0 red rows across 0 concepts" line counts concepts WITH red rows; the new coverage line proves the census judged cells.
- [done] typography scanner (f365c598, from c380f6c3) — the 156 "NEW" findings were false positives against a stale 25-entry baseline. Proof on this tree: `node scripts/scan-typography.mjs` exit 0 (0 known, 0 new); ar-digits-boundary exit 0; lint 0. Dropped: fix/typography-current 8932ac6a (converted AR Arabic-Indic digits to Western). I asked for that and it was wrong: R6 is "one digit system: Arabic-Indic" for Arabic, and ar-digits-boundary L4 pins it; on 8932ac6a that law exits 1 ("Western digit in an AR label"). Not merged.
- [done] main merged into cloud/finish (9c0172a2): main's 2 commits (1cf43ec7 logo, ed1f16e5 hero ambients); one conflict, header.tsx imports, both kept. Proof: typecheck 0, lint 0, gate-motion-map 0, scan-smil 0, gen:registry --check 0, scan-file-size 0; brand assets identical to main. Browser laws on the merged tree (flock build): chrome-locale 0, scene-overlap 0, scene-overlap-desktop 0, a11y-chrome 0, home-two-taps 0, lang-toggle 0, terms-pageerror 0, d18-phone 0.
- [done] fl88-rtl-arrows-stepper intermittent 120 s stall (469e4b39, from 49addce3) — root cause: the loader waited for the first bare "h2" to be visible, and after hydration the hidden narration h2 at 390px could come first. Proof on a flock build of this tree: run A exit 0, run B exit 0 (0 failures, 2 skipped, 45 concepts x 1440/390/360); agent run 1 exit 0 (1670 checks); forced defect (an LTR → in the AR stepOf label in src/lib/i18n/catalog/ar.ts) exit 1 with 266 failures; source restored (0 src diffs).
- [doing] full sweep: every one of the 258 test:ci laws run on its own (scratchpad/slice/run-slices.sh) to get the complete red list; the chain itself stops at the first red. Sweep 2 on a frozen worktree at 822f309b: 258 ran, 231 exit 0, 27 exit 1 (scratchpad/sweep2/summary.txt). 18 of the 27 (#122-#159) failed in 2-3 s on `Unable to acquire lock at .next/lock`: two parallel laws both tried the helper's rebuild. That is a sweep artefact (test:ci runs laws one at a time). All 27 are being rerun one at a time (scratchpad/rerun2).
- [done] rb-sta-band-cuts red on the full chain (s1 phone feedback plate, 3.6 px air < 4): 6caa8dfb raised the plate text 34 -> 38 u for the d18 12 px floor without growing the plate. Plate 16..338 x 404..526 -> 8..346 x 396..536 (geometry only, no law change). Proof on a flock build: rb-sta-band-cuts 0, d18-phone 0, scene-overlap 0. First full chain on 279258c0: typecheck 0, lint 0, test:ci 1 (this law); rerun pending.
- [todo] evidence refresh: D18, D19 perf budget, landscape, A11Y (after the fixes land, so evidence matches the shipped tree).
- [todo] FINISH-LINE ticks: 7 open boxes, law + evidence path each. Omar's phone test stays unticked.
- [todo] full gate on the merge commit: typecheck, lint, test:ci (every law runs), gates:fast — all exit 0.
- [todo] merge to main; confirm main CI green; revert PR at once if main goes red.
