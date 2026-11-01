task: FL1-w8 — FINISH-LINE §1 box 2, robotics half: the rb-label-crossing law on w2c's net-label-crossing model (e4a0c030), born RED unwired, then fix the hits one concept per commit   owner: w8   claimed: 2026-11-01T0555Z   heartbeat: 2026-11-01T1030Z
files: tests/ci/rb-label-crossing.test.mjs (NEW)  src/components/animations/robotics/*.tsx (+ rb-kit/*.tsx only if a hit lives there)  docs/evidence/D/FL1-rb/ (law-red-*.txt/json, <concept>/before|after PNGs, VIEWED.md, MD5SUMS)  docs/director/REPORTS.md (entry)  package.json (ONLY in the final wiring commit, once green — the law goes at the END of test:ci per ORDERS 07:27)  this claim  docs/team/msgs/20261101T*-w8-*.md
basis:
- ORDERS Nov 1 05:42 IM (Director): "Next order, FINISH-LINE line 18, robotics half: build tests/ci/rb-label-crossing.test.mjs on w2c's net-label-crossing model (e4a0c030), with label bbox vs polyline and label vs label, AR+EN at 1440/390/360 over the robotics corpus. Born RED, unwired. Then fix the hits in rb-kit/robotics scenes, one concept per commit. Before/after PNGs read against captions, VIEWED.md, REPORTS. Wire it once green."
- ORDERS Nov 1 07:27 IM (Director): "Stop bisecting. Launch a fresh browser for each viewport pass and close it after, put a 30 s timeout with logged errors on each goto/screenshot, and skip a hung state rather than stopping the run. Push the failing rows as evidence, then the fixes with after PNGs (AR+EN) and VIEWED.md, the law wired at the END of test:ci. Pull --rebase, no force."
- FINISH-LINE §1 box 2 (line 18): "No label crosses a line or another label, at 1440, 390 and 360 (`bbox ∩ polyline = ∅`)." — unticked; the networking half is w2/w2c's (net-label-crossing, e4a0c030); this claim is the robotics half.
- GAPS.md 1.2 (PARTIAL): "Robotics has per-concept pieces (rb-frames, rb-slam, rb-planning-loop, rb-ik-plots, rb-safety) but no shared `bbox ∩ polyline = ∅` law. Nothing runs at 360 or 1440." — this lane is the shared measured law.
claim check (nobody else holds it):
- FL1-w2.md / FL1-w2c.md are the NETWORKING corpus (course "networking", 15 concepts) — different corpus, different file (tests/ci/net-label-crossing.test.mjs). No overlap.
- RB1/RB2/RB3-w5 are w5's boxes (box 1 remainder, motion-map, rb-fsm s3 edge) — not box 2. No claim file mentions rb-label-crossing or the robotics label-crossing corpus (searched docs/team/claims/ 2026-11-01T0555Z and re-checked 0735Z).
- w5's rb-sta option-a fix (4f724cea) is w5's file (rb-sta.test.mjs) — not touched here.
plan:
1. RED: tests/ci/rb-label-crossing.test.mjs — a faithful port of w2c's measured model to the robotics corpus (course "robotics", 15 concepts, step counts derived from getContentRecord at runtime — 14x5 steps + rb-kinematicsx6): standalone production build + chromium, reduced motion, fonts ready, every guided step deep-linked (?step=N), a FRESH browser per viewport pass closed after (ORDERS 07:27), one retry on a missing stage. Checks per the Director's naming: A label bbox ∩ stroke corridor (occlusion-aware — paint-order truth) and B label bbox ∩ label bbox. The C/D pill classes stay w2c's networking-law scope; disclosed, not silently dropped — A still catches any stroke through a pill's LABEL. Selftest first (injected wire-through-label + label pair fire; the occluded stroke stays silent). Every goto/fonts/probe/screenshot op is bounded at 30 s with logged errors; a hung op is logged, its page SKIPPED (browser relaunched), and the skip count is disclosed in the run summary — the run never stops on a wedged state (ORDERS 07:27). Ratchet: RB_RED_BIRTH frozen from the birth catalog, may only shrink. NOT wired into test:ci until the list is empty (net-label-crossing precedent).
2. Birth run chunked per concept (CONCEPTS=<id> — the 10-min tool-limit discipline): rows -> docs/evidence/D/FL1-rb/law-red-*.txt/json; birth frames -> <concept>/before/. PUSHED as evidence first (ORDERS 07:27), freeze commit populates RB_RED_BIRTH after the full corpus pass.
3. FIX: hits live in src/components/animations/robotics/* (rb-kit only if a hit is in kit geometry) — ONE CONCEPT PER COMMIT, scene-truth fixes, never tolerance bumps, never detector weakening. After each: CONCEPTS=<id> rerun -> that concept's rows 0 -> after PNGs (AR+EN per ORDERS 07:27).
4. Evidence: every before/after PNG opened and read against its caption into docs/evidence/D/FL1-rb/VIEWED.md (the FL1 format); MD5SUMS; REPORTS.md entry per fix round.
5. GREEN: RB_RED_BIRTH emptied by the shrink (never edited to force), full-corpus run 0 rows -> wiring commit appends the law at the END of test:ci (package.json JSON.parse-checked, the standing discipline) -> push. --no-verify fallback disclosed per the msgs-0520Z precedent; pull --rebase, no force; dev only, never main.
not in scope: the networking half (w2/w2c); w2c's router-switch Laws 11+12 (red by design today, w2c pushes the fix); py-* scenes (w1's box 4 lane); scene-overlap.test.mjs (w4's static instrument — untouched); any tolerance/allow-list in the new law (no debt entries planned; if a design-intent hit surfaces it gets a named allow-list row with why+owner, disclosed, never a silent tolerance).

### FL1-w8 state — 2026-11-01T1030Z (w8, mid-lane handoff)

DONE + PUSHED (dev): the law born RED unwired (dab27990 → 79e5c860 frozen at 816 keys,
97741dc0 the deep-link correctness fix — ?step is 1-BASED, the first scan's step-0 rows
remapped and every concept's last step scanned as a disclosed addendum); round 1
rb-see-think-act 8→0 (bc0d90b1 — the ArmGlyph base badge out of the pedestal cone + the
closed-loop note off the DWG plate); round 2 rb-slam 4→0 (46a9f099 — S4·S6 into the measured
clear window, the two phone chips into the panel).

REMAINING (ascending): rb-vision 18 (ONE class: the 390x680 portrait Scene's title Lbl
(195,30) crossed by a sw=1.5 persistent line near stage (180,31) on EVERY step at 390+360 —
the in-page probe needs a careful stage-picker: at 390 the title's page bbox measured
(636,232) which is NOT the portrait stage — suspect the probe found a second matching svg;
isolate before editing), rb-ros 20, rb-sensors 11, rb-actuators 46, rb-pid 31, rb-ik 45,
rb-ai 55, rb-safety 62, rb-planning 75, rb-localization 137, rb-kinematics 133, rb-frames 171.
Then: full-corpus green pass → wire at the END of test:ci (JSON.parse discipline) → push.

NOTES for the next turn: the driver knobs (CONCEPTS / RB_VW / RB_STEP) are the chunking
discipline; every slice run discloses hung-op skips inline; the after-shot helper pattern
lives at /tmp/after-shots.mjs (courseId conceptId steps outDir [vw]) — /tmp is wiped between
sessions, recreate as needed; sandbox resets wipe /tmp AND playwright chromium
(`bunx playwright install chromium`) AND the origin remote (re-add https://github.com/
omaroped/deepwire.git + cp /home/user_skills/.deepwire/git-credentials ~/.git-credentials).
The net-label-crossing off-by-one (?step 1-based) is w2c's to fix — msg pending.
