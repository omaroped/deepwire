# VIEWED — FL2 (w6) — every image opened and read before this file was written

Strips are 6 frames (baseline + 5 screencast frames, ~390×~593 px each,
3×2 grid). Read at 100 % (zoomed crops via the frame sheets during the
calibration round). The committed strips are the deliverable set; the
calibration sheets and probe captures lived in /tmp and are not committed.

## Green strips (the fix, current build)

- `dns-step1-2-strip.png` (networking/dns, s1→s2, AR): baseline and +27 ms
  are the settled step 1 (browser→server, the example.com/93.184.216.34
  card). +157 ms is the CROSSFADE PROOF: the old content (query bar, both
  devices) at ≈ 50 % ghost opacity OVER the entering step (استعلام تكراري
  label + resolver row at ≈ 40 %) — both steps visible in one frame, no
  pop. +257 ms the ghost is gone and the step-2 furniture stands; +373/
  +472 ms the query chips and the explanation card stagger in. No frame
  shows the stage empty or the old content vanished in one step.
- `rb-kinematics-step1-2-strip.png` (robotics, s1→s2, AR): the kit arm is
  THE SAME persistent object in all six frames (T1 untouched by the
  wrapper). +44 ms old step (Meet card + bullets); +155 ms the Meet card at
  ≈ 40 % ghost over the entering step; +256–452 ms the new step settles.
  The arm never remounts, never snaps.
- `py-loops-step1-2-strip.png` (python, s1→s2, AR): +66 ms old step (for
  item in basket, item chip over the تم circle, the basket table);
  +149 ms the old scene ≈ 50 % ghost OVER range(5) + السطر التالي entering;
  +258–481 ms the new step settles (range(5) panel, then the explanation
  card). The basket table dissolves rather than vanishing.

## Red strips (`red/` — the pre-fix build, for contrast)

- `red/dns-step1-2-strip.png`: baseline = step 1 fully; +40 ms STILL step 1
  fully; +153 ms the step-1 content is GONE (the DWG frame empty) with the
  step-2 furniture only beginning to enter — the cut frame.
- `red/rb-kinematics-step1-2-strip.png`: baseline = the Meet card; +46 ms
  the card is GONE (empty stage, arm only) — the §7 morph's void-leave;
  +143/+259/+275 ms still empty; +677 ms the new narration finally fades
  in. ~600 ms of near-empty stage.
- `red/py-loops-step1-2-strip.png`: baseline = the full loop scene;
  +42 ms the ENTIRE scene gone (only the range(5) panel ghosting at ≈ 15 %);
  +142 ms the new step up. The cut between baseline and +42 ms.

## Law records

- `lawtest-red.txt` — the final law on the pre-fix build: selftest 4/4
  (the checker bites every defect shape), live 8/8 FAIL — «no stage-
  boundary mechanism mounted (.dw-stage-step missing) — no leave/enter
  transition exists» for every specimen × direction + PAUSED + REDUCE.
- `lawtest-green.txt` — the same law on the fixed build: selftest 4/4,
  live 8/8 «contract holds».
