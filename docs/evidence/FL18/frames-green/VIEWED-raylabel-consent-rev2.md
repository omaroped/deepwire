# VIEWED — FL18 rb-localization ray-label frames, consent-seeded re-shoot (rev 2)

Director ORDERS 23:26 item 1 — the 6 ray-label GREEN frames re-shot with
consent seeded BEFORE first paint, so the terms bar never paints.

Provenance: w3e clone pulled --rebase to tip `536a28c3`; fresh standalone
production build of THIS tree (`bun run build`, BUILD_ID `dMo2X3zcT090MasblbZMD`,
22:38Z); law `tests/ci/rb-localization-ray-labels.test.mjs` with the new house
SEED (`TERMS` const + `ctx.addInitScript(SEED)` on the 1440 context and every
phone context — the layout's pre-paint bootstrapScript reads
`deepwire-terms-v1` and sets `html[data-terms-accepted]` before the first
frame, so `globals.css` hides the bar from the very first paint; the same
pattern `rb-fsm-phone-fit` ships). Run: **exit 0 — selftest 4/4, 0 finding
rows @ ar+en × 1440/390/360, ratchet PASS** (the 8 birth keys stay retired);
catalog = `docs/evidence/FL18/law-after-rb-localization-ray-labels-ar-en.txt`
(re-run). Frames replaced in place in `frames-green/`;
`MD5SUMS-raylabel-consent-rev2.txt` covers all 6.

Every frame opened and read literally (rev-1 reads + what the seed changed):

## ar+en @1440 — the four range pills ride OFF their rays, and the bar is gone
- `fl18-rb-localization-raylabel-s3-en-1440.png`, `fl18-rb-localization-raylabel-s3-ar-1440.png`
- The four range pills «5.44 m» «3.55 m» «2.95 m» «5.26 m» (en) /
  «٥.٤٤ م» «٣.٥٥ م» «٢.٩٥ م» «٥.٢٦ م» (ar) each sit in their opaque
  card pill OFF its dashed ray — NO purple tick touches any glyph (the
  ticks stop at the pill edges); the 159293f5 fix state, unchanged by the
  seed (the banner never moved the stage — it is fixed at the viewport
  bottom and only reserved body padding-bottom).
- Caption chip «agreement glows» / «المتوافق يضيء» clear at its corner;
  hint, title, beacons ١٢٣٤, robot, DWG RBT-09 caption undisturbed.
- WHAT THE SEED CHANGED, read literally: the old «By continuing you accept
  the Terms & Privacy Policy [OK]» band and the empty paper reserve it
  forced below the fold are GONE (en-1440 full page is now 1592 px tall,
  ar-1440 1275 px — the rev-1 frames were ~1600 with the bar + reserve);
  the «Share feedback BETA» chip and the «AI tutor» FAB are visible again
  (`data-terms` no longer hides them) — the honest served state after
  acceptance. NO bar pixels anywhere on either frame.

## ar+en @390 — phone composition unchanged, now bar-free
- `fl18-rb-localization-raylabel-s3-ar-390.png`, `fl18-rb-localization-raylabel-s3-en-390.png`
- Map carries NO range text (the composition promise): four beacons, four
  dashed rays, the sensed cloud, the robot; caption chip «المتوافق يضيء» /
  «agreement glows» under the map. Below: the teaching panel head
  «المعالم تصوّت بالمسافات» / «Landmarks vote with ranges» with 3/5 and the
  narration card («الفكرة: الروبوت الحقيقي يقيس بعده عن المعلمات، وكل جسيم
  يُسأل: لو كنتَ أنت المكان، ماذا كنتَ سترى؟…» / «The idea: the true robot
  measures its distance to the landmarks, and every particle is asked: If
  you were the place, what would you see?…»), then the progress strip and
  the player bar (1x · 3/5 · replay · skip · play).
- The 4 range chips («١ · ٢٫٩٥ م» … / «1 · 2.95 m» …) live in the stage
  svg's own panel band (svg y 524/570 of the 390×680 box) — below the stage
  window's fold on the phone, so they do not PAINT in these frames; the law
  measures them analytically at those svg positions (same as the born-state
  read «the ranges live off the map»). The fixed terms bar that used to
  overlap mid-frame in the rev-1 fullPage capture (the 159293f5 disclosure)
  cannot exist with the seed — every frame is bar-free.

## ar+en @360 — same composition, tighter, bar-free
- `fl18-rb-localization-raylabel-s3-ar-360.png`, `fl18-rb-localization-raylabel-s3-en-360.png`
- Same reads as 390: map label-free, caption chip clear, panel head
  «المعالم تصوّت بالمسافات» / «Landmarks vote with ranges» + 3/5 + the
  narration card (ar full-width lines; en wraps to 3 lines ending «If you
  were the place.»), progress strip + player bar. NO terms bar.

Verdict: the 6 frames now show the GREEN law state with the consent
bar absent from the very first paint — the Director's re-shoot condition
is met. No src change in this item (the +9-line SEED in the law driver is
harness-only; the probe, selftest and ratchet are untouched).
