task: FL1-w8 — FINISH-LINE §1 box 2, robotics half: the rb-label-crossing law on w2c's net-label-crossing model (e4a0c030), born RED unwired, then fix the hits one concept per commit   owner: w8   claimed: 2026-11-01T0555Z   heartbeat: 2026-11-01T1030Z
files: tests/ci/rb-label-crossing.test.mjs (NEW)  src/components/animations/robotics/*.tsx (+ rb-kit/*.tsx only if a hit lives there)  docs/evidence/D/FL1-rb/ (law-red-*.txt/json, <concept>/before|after PNGs, VIEWED.md, MD5SUMS)  docs/director/REPORTS.md (entry)  package.json (ONLY in the final wiring commit, once green — the law goes at the END of test:ci per ORDERS 07:27)  this claim  docs/team/msgs/20261101T*-w8-*.md
basis:
- ORDERS Nov 1 05:42 IM (Director): "Next order, FINISH-LINE line 18, robotics half: build tests/ci/rb-label-crossing.test.mjs on w2c's net-label-crossing model (e4a0c030), with label bbox vs polyline and label vs label, AR+EN at 1440/390/360 over the robotics corpus. Born RED, unwired. Then fix the hits in rb-kit/robotics scenes, one concept per commit. Before/after PNGs read against captions, VIEWED.md, REPORTS. Wire it once green."
- ORDERS Nov 1 07:27 IM (Director): "Stop bisecting. Launch a fresh browser for each viewport pass and close it after, put a 30 s timeout with logged errors on each goto/screenshot, and skip a hung state rather than stopping the run. Push the failing rows as evidence, then the fixes with after PNGs (AR+EN) and VIEWED.md, the law wired at the END of test:ci. Pull --rebase, no force."
- FINISH-LINE §1 box 2 (line 18): "No label crosses a line or another label, at 1440, 390 and 360 (`bbox ∩ polyline = ∅`)." — unticked; the networking half is w2/w2c's (net-label-crossing, e4a0c030); this claim is the robotics half.
- GAPS.md 1.2 (PARTIAL): "Robotics has per-concept pieces (rb-frames, rb-slam, rb-planning-loop, rb-ik-plots, rb-safety) but no shared `bbox ∩ polyline = ∅` law. Nothing runs at 360 or 1440." — this lane is the shared measured law.
claim check (nobody else holds it):
- FL1-w2.md / FL1-w2c.md are the NETWORKING corpus (course "networking", 15 of 45 concepts) — different corpus, different file (tests/ci/net-label-crossing.test.mjs). No overlap.
- RB1/RB2/RB3-w5 are w5's boxes (box 1 remainder, motion-map, rb-fsm s3 edge) — not box 2. No claim file mentions rb-label-crossing or the robotics label-crossing corpus (searched docs/team/claims/ 2026-11-01T0555Z and re-checked 0735Z).
- w5's rb-sta option-a fix (4f724cea) is w5's file (rb-sta.test.mjs) — not touched here.
plan:
1. RED: tests/ci/rb-label-crossing.test.mjs — a faithful port of w2c's measured model to the robotics corpus (course "robotics", 15 of 45 concepts, step counts derived from getContentRecord at runtime — 14x5 steps + rb-kinematicsx6): standalone production build + chromium, reduced motion, fonts ready, every guided step deep-linked (?step=N), a FRESH browser per viewport pass closed after (ORDERS 07:27), one retry on a missing stage. Checks per the Director's naming: A label bbox ∩ stroke corridor (occlusion-aware — paint-order truth) and B label bbox ∩ label bbox. The C/D pill classes stay w2c's networking-law scope; disclosed, not silently dropped — A still catches any stroke through a pill's LABEL. Selftest first (injected wire-through-label + label pair fire; the occluded stroke stays silent). Every goto/fonts/probe/screenshot op is bounded at 30 s with logged errors; a hung op is logged, its page SKIPPED (browser relaunched), and the skip count is disclosed in the run summary — the run never stops on a wedged state (ORDERS 07:27). Ratchet: RB_RED_BIRTH frozen from the birth catalog, may only shrink. NOT wired into test:ci until the list is empty (net-label-crossing precedent).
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

### FL1-w8 state — 2026-11-01T1457Z (w8, round 3 pushed: rb-vision 18 → 0)

DONE + PUSHED (dev): rb-vision driven to 0 — ONE class: the mobile portrait title
(«الرؤية الحاسوبية»/"Computer Vision", authored at (195,30), bbox top ≈17.4 u) was pierced by
stage.tsx BlueprintFrame's top centerline tick (x=w/2, y 6→18, sw 1.5) on EVERY step at
390+360. Fix (scene-side only, rb-vision-scene-mobile.tsx): the header stack rides down as one
composition — title 30→34, hint ys 53/74/95→58/79/100 (2-line 59/81→64/86, 1-line 62→67; same
21 u rhythm), s1/s2 pills 122→127 (pill outline is a sw-1.6 corridor for the law). No shared
chrome touched, no threshold moved, ratchet silent (counts only shrink). Post-fix: 0 rows on
every slice; the union of runs covers all 30 pages (the twice-hung ar@390 s2 page scanned
clean via RB_STEP=2 RB_VW=390). Evidence: 16 before + 16 after PNGs (AR+EN × 390+360 × s1+s4,
full + header crops) read into VIEWED.md round 3, banner-free (consent seeded FLAT
{version,hash,acceptedAt} per ORDERS 10:34; the birth set's 7 same-named before-frames
re-shot banner-free from the stash-rebuilt pre-fix tree, e25ca51c originals in git history);
MD5SUMS; REPORTS 1520Z.

ALSO (ORDERS 10:37 owed item): law-red-rows-rb-safety-390.json regenerated (13 rows) + reproof
log — it measures a birth-catalog GAP: the frozen catalog holds only rb-safety@390's addendum
keys (s5 ×3); the s0–s4-era rows (the SAME title class + the «١»/«٢» circle class) were lost
in the 97741dc0 remap; 10 keys read ratchet-NEW today. Disclosed in VIEWED.md; frozen list
NOT edited; self-heals at the rb-safety round.

REMAINING (ascending): rb-ros 20, rb-pid 31, rb-ik 45, rb-ai 55, rb-safety 62, rb-planning 75,
rb-kinematics 133, rb-localization 137, rb-frames 171. rb-actuators 46 is w5's per ORDERS
10:37 (its msg 1249Z); rb-fsm clean (w5). rb-see-think-act 0 (bc0d90b1; the ORDERS 10:37
"re-run rb-ai/kinematics/safety, show no NEW rows vs birth" debt is folded into those rounds'
own fix verifications — each round re-runs its concept at 1440/390/360 and reads the ratchet).
Then: full-corpus green pass → wire at the END of test:ci (JSON.parse discipline) → push.

NOTES for the next turn: same shooter (/home/z/fl1-work/fl1rb-shots.mjs this session — /tmp
is wiped between sessions; env knobs SHOT_CONCEPT/SHOT_STEPS/SHOT_VWS/SHOT_LANGS); the
before/after stash dance works (stash → build → shoot before → pop → build); rb-ros's title
class is already visible in its mobile file (rb-ros-scene-mobile.tsx:130, title at (195,30) —
same one-line header-stack pattern, but run the law FIRST and read ITS rows, never fix from
analogy).
