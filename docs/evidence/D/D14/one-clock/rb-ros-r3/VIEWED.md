# VIEWED — FL23 loop-one-clock · halo-sync r3 (rb-ros) — the r1 hub halo had the same seam defect

Scope: Director 19:58's review covered rb-vision + rb-ai (3 halos). Inventorying every
converted halo for the new law rule D caught the SAME defect in my rb-ros r1 hub glow
(rb-ros-loop.tsx :158 block — the accepted r1 commit 7dd65d87): the halo opacity list
".35;0;.35;.35;0;.35;.35;0;.35" duplicated the seam value — 3 dips per 12 s period vs
the hub's 4 r pulses. rb-frames' two halos were checked and are CORRECT (already
alternating, ".35;0;.35;0;…" — no row). Disclosed and fixed in the same round: one value
list, ".35;0;.35;0;.35;0;.35;0;.35" — 4 dips in step with the 4 r peaks. Cores and halo
radius untouched.

The law (rule D): RED on the pre-fix tree flagged rb-ros:158 among the 4 rows; GREEN on
the fixed tree — rb-ros back to "✓ one period (12) covers 9 clock site(s) across 2
file(s) — one clock" (halo-sync-r2/law-*.txt).

Evidence: 4 after PNGs ({ar,en} × {1440,390}, ?mode=loop, single-session 3100 dev shots),
manifest fl23-rb-ros-r3-after-frames.json (**27 SMIL sites per cell — parity with r1/r2**;
values-only edit), MD5SUMS.txt, law red/after in halo-sync-r2/.

Opened by eye at 100 %: all 4 after frames — two pipes with their message-dot convoys
(the 30 Hz pipe visibly denser than the 20 Hz pipe), node chips, the wheel mid-spin, the
topic chips riding with their pinned rates; AR topic tokens keep the LTR islands («/image
· ٣٠ هرتز», «/cmd_vel · ٢٠ هرتز» — the slash leads, r2's fix holding); captions and desc
panels match. Nothing re-drawn; the hub sits behind the wheel in these frames — the
corrected rhythm is pinned by rule D and by the values themselves.

Disclosures: this closes the halo-sync defect across ALL of my converted halos
(rb-ros r1, rb-vision r1, rb-ai r1 ×2); rb-frames was verified correct and untouched.
