# CLOUD-STATE: finish-line work on cloud/finish

Each item: status (todo | doing | done | dropped) and proof (command + exit code, or reason).
Updated after every item. Previous main SHA is recorded in the PR as the rollback point.

PR: https://github.com/omaroped/deepwire/pull/4 (cloud/finish into int, draft).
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
- [doing] py-phone title-card air (11 rows on finish) and py-libraries line-phone overlaps — agent on branch fix/py-phone-current. 7e5884e4 and cb6b2e7f were made against the 028d986c base and do not apply to finish as-is.
- [doing] net-label-crossing / fl18 http-https step 1 and step 4 — agent on fix/net-labels-current; 302e6e39 geometry needs the pins at tests/ci/http-https-scene.test.mjs lines ~100/~106 changed, with a forced-defect run (Law changes).
- [doing] census py-dicts s4 phone (028d986c, reverted by 165995e8) — agent on fix/census-current; needs exit 0 with a non-zero concept count and a forced-defect exit 1.
- [doing] typography scanner, 137 findings — agent on fix/typography-current; narrow the false positives with forced-defect proof (Law changes).
- [doing] fl88-rtl-arrows-stepper intermittent page-load timeouts — agent on fix/fl88-flake; find the cause, 3 green runs, forced-defect exit 1.
- [todo] full sweep: every one of the 258 test:ci laws run on its own (scratchpad/slice/run-slices.sh) to get the complete red list; the chain itself stops at the first red.
- [todo] evidence refresh: D18, D19 perf budget, landscape, A11Y (after the fixes land, so evidence matches the shipped tree).
- [todo] FINISH-LINE ticks: 7 open boxes, law + evidence path each. Omar's phone test stays unticked.
- [todo] full gate on the merge commit: typecheck, lint, test:ci (every law runs), gates:fast — all exit 0.
- [todo] merge to main; confirm main CI green; revert PR at once if main goes red.
