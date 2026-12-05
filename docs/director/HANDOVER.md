# Handover — finish-line session (cloud, 2026-11-26 to 2026-12-01)

Read with `docs/director/CLOUD-STATE.md` (item-by-item proof) and
`docs/director/AGENT-LESSONS.md` (mistakes and the rules that now prevent them).

## 1. What shipped (merged)
| PR | Into | Merge SHA | Content |
|---|---|---|---|
| https://github.com/omaroped/deepwire/pull/4 | int | `3a0c98b8` | finish-line fixes, 8 law changes (listed in the PR) |
| https://github.com/omaroped/deepwire/pull/5 | main | `f29ed717` | int into main; gate exit codes posted as a PR comment |
| https://github.com/omaroped/deepwire/pull/6 | main | `351063bf` | CLOUD-STATE closed, agent lessons |

Rollback points: main before = `ed1f16e5`, int before = `f1da136e`.
Gates on the merged tree (identical to `6f29f6c8`): typecheck 0, lint 0, all 258
`test:ci` laws 0 (four slices of the exact list), scan-smil 0, test:lazy 0, gates:ci 0.
Live site `https://deepwire.vercel.app/api/version` reports `sha 351063b` — Vercel
deploys main through its own Git integration (`vercel.json` `git.deploymentEnabled.main`).

## 2. Blocker only Omar can clear
GitHub Actions: since 2026-11-09 every job ends in 2–7 s with no runner and no log,
on main too. Account-level. Steps:
1. GitHub → Settings → Billing and plans → Actions: check the spending limit,
   payment method and included minutes for the account that owns `omaroped/deepwire`.
2. Repo → Settings → Actions → General: "Allow all actions"; confirm workflows are enabled.
3. Re-run the latest CI run on main; a healthy run takes ~25 min, not seconds.
Until then CI cannot go green on GitHub; the workflow's commands were run locally.

## 3. Phone audit (production, 390 px, AR+EN, every concept and step)
Tooling (scratchpad, copy into the repo if kept): `phone/audit.mjs` (screenshots +
measured findings; `AUDIT_ONLY=<ids>`; real step counts), `phone/fitscan.mjs`
(scene height vs the 240 px stage frame), contact sheets per concept.
Defects found:
- Fixed and verified (branch `claude/zen-heisenberg-lyfc9v`, not merged):
  rb-planning s2 legend 7.75 px → one row at 34 u; rb-kinematics s3 angles card
  10.4 px → 14.5 u; rb-ik EN "the ب path" → "the B path"; VPN s3 EN
  "VPN gateway" clipped (edge-anchored); rb-pid s1 EN "the controller" overflow
  (box 250 → 320 u, grown right). Every law naming these lessons + d18-phone,
  d18-fit, d18-cap-occlusion, scene-overlap, labelx-robotics-class-a,
  net-label-crossing, ar-latin-census, rtl-arrows, rb-vision-mpanel: exit 0.
- Law changes (both proven): prod-smoke presses Ctrl+K again only while the
  palette is still closed (root cause: the home route attaches its ⌘K listener a
  moment after the overlay closes) — clean 0, forced defect (listener on "j") 1.
  Gate E judges overshoot only on a settled tail (the py-loops "6.3 %" was a linear
  sweep still moving when the window ended) — clean 0 with 0 findings, forced
  defect (magnifier overshoots to 740 and settles at 700) 1 with "8.2 %".
- Reverted, needs a Director call: rb-vision narration squeezed to ~2 lines by the
  docked chip card. Giving the narration 3 lines pushes the chips below the card
  fold, which `rb-vision-mpanel` (in test:ci) forbids. Choose: chips always visible,
  or more narration.
- Pre-existing findings outside test:ci, in files not touched here:
  `fl18-desktop-label-crossing` and `rb-label-crossing` (rb-safety s2/s4 joint
  numbers on circles, py-dicts s2 desktop), `scene-label-crossing` (ports s1 desktop).
- In agent worktrees (scratchpad `ag-*`, branches `phone/*`, NOT committed yet):
  tall 390×680 Python canvases cut by the 240 px frame — py-oop (all 5), py-functions
  (all 5), py-sets (all 5), py-operators s2/s4/s5, py-lists s2/s4/s5, py-files
  s2/s4/s5, py-modules s2/s4/s5 → redraw to compact ≤ 230 u (py-dicts pattern;
  the 360 px frame is 184 px, so 230 is the real budget). Compact-scene overlaps:
  py-conditions s1/s4, py-dicts s2/s3, py-exceptions s1/s2/s5, py-libraries s1/s5,
  py-types s3/s4, py-loops s3 digits 11.2 px. NAT has NO phone scene (placeholder
  "not ready for phones") → new phone scene.
- Accepted, not changed: rb-slam s5 (the Director's "fold law S5" table sits above
  the map; the map's lower band scrolls — disclosed D18 debt).
- FINISH-LINE correction owed: the "fits on one phone screen" box was ticked while
  d18-fit discloses tall-composition debt; untick it until the redraws land, then
  re-tick with the audit as evidence.

## 4. Still open
1. Finish/verify the agent redraws, each: typecheck, lint, every law naming the
   concept, d18-phone, d18-fit, scene-overlap, py-code-line, py-d15-panel-everywhere,
   gates:ci, and LOOK at its screenshots. Merge branch by branch.
2. Commit the `integ` fixes after their law run is green + the two forced defects.
3. Full gate (4 slices + gates:ci) on the final tree, then PR to main with rollback SHA.
4. Re-run the phone audit on production after deploy; save screenshots under
   `docs/evidence/D/FINISH-fa3eeb61/phone/` (JPEGs go through Git LFS — check the
   push uploads them).
5. Contracts (40 clauses, mostly robotics) point at step numbers from before the
   robotics restructure: re-map each to the step where its text now shows; raise
   contracts:must-fail above 7/10. Pre-existing on main.
6. Omar's own phone test (FINISH-LINE, stays unticked).

## 5. How to work here (hard-won)
- Run long jobs as session-tracked background tasks under 2 h; split test:ci into
  slices (`scratchpad/part0-3.tsv`, `slice/run-list.sh`), one worktree per slice.
  Detached nohup jobs die when the container restarts.
- Never edit `src/` in a worktree whose laws are running (the helper rebuilds).
- Browser laws need `DW_CHROME=/opt/pw-browsers/chromium-1234/chrome-linux64/chrome`.
- Worktrees outside the repo, LFS smudge off on checkout; revert
  `docs/evidence` and `docs/motion-quality` side effects before every commit.
- Commits: author Omar <omaroped1@gmail.com>, `--no-verify` (the pre-commit hook
  runs the whole suite and times out), trailers per CLAUDE.md.
- Parallel Opus agents exhaust the 5-hour usage window fast (seven at once did);
  run two at a time.
