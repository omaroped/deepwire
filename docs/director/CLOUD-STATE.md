# CLOUD-STATE: finish-line work on cloud/finish

Each item: status (todo | doing | done | dropped) and proof (command + exit code, or reason).
Updated after every item. Previous main SHA is recorded in the PR as the rollback point.

## Merged onto cloud/finish (this branch)
- [done] teaching-VPN AR Latin narration (ed80898a) — proof: teaching-text, ar-latin-census, course-content-parity exit 0 (agent run on 6eaac905 base)
- [done] subnetting label circle moved off 192.168.1.0/26 (6eaac905) — proof: net-label-crossing subnetting rows gone (agent run)
- [done] rb-kinematics phone viewBox law (9659e973) — proof: forced-overlap goes red (exit 1)
- [done] d18 text floor, py-exceptions/py-lists (63ea4d52) and rb see-think-act/planning/vision (6caa8dfb) — proof: d18-phone agent run 0 rows (on a branch that also carries these edits)
- [done] rtl-arrows AR firewall LTR glyphs replaced by إلى (0afcf1fb) — proof: rtl-arrows exit 0, course-content-parity exit 0 (agent run)
- [done] ip-address desktop octet-card literal coordinates (fc983348) — proof: scene-overlap-desktop exit 0 (agent run, 22 texts/5 boxes), scene-overlap exit 0

## Open
- [todo] py-phone title-card air (11 rows on finish): 7e5884e4 was measured on the 028d986c base, not finish. Re-measure on this branch, then re-apply per py scene file.
- [todo] py-libraries line-phone overlaps: cb6b2e7f conflicts with finish; re-measure and re-apply.
- [todo] net-label-crossing / fl18 http-https step 1 and step 4 (302e6e39 geometry): breaks pins at tests/ci/http-https-scene.test.mjs lines 100/106. Decision: change the pins with a forced-defect run; listed under Law changes.
- [todo] census py-dicts s4 phone (028d986c, reverted by 165995e8): re-apply with clean exit 0 and forced-defect exit 1.
- [todo] typography scanner: 137 findings (113 ASCII-x false positives, Arabic-Indic digits). Narrow the scanner with a forced-defect proof, or retire with justification.
- [todo] fl88-rtl-arrows-stepper: intermittent page-load timeouts. Measure on an idle machine; fix the cause or the flake.
- [todo] wire py-d15c-panel, py-d15-panel-everywhere, rb-localization-phone-fit at the end of test:ci.
- [todo] evidence refresh: D18, D19 perf budget, landscape, A11Y.
- [todo] VERSIONS.md refresh from package.json and lockfile.
- [todo] FINISH-LINE ticks: 7 open boxes, law + evidence path each. Omar's phone test stays unticked.
- [todo] full gate on the merge commit: typecheck, lint, test:ci (every law runs), gates:fast — all exit 0.
- [todo] open PR into int with rollback SHA; merge to main; confirm main CI green.
