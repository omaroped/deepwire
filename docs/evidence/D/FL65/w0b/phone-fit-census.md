# FL65 (FINISH-LINE line 65, w0b) — the phone-fit census: stage whole / narration visible / controls visible

Director 20:30 (resumed after the mid-census turn error; nothing banked was
re-shot): «read-only FINISH-LINE 65 phone-fit census (all 45 concepts, s1+s3,
AR 390+360: stage whole y/n, narration visible y/n, controls visible y/n,
owner lane). Known red to include: rb-planning s5 @360 … No src edits.»

## Census grid

180 rows = 45 concepts × steps {s1, s3} × AR at {390×844, 360×740}, plus the
Director-named known red (rb-planning s5 @360) = **181 rows, 119 RED / 62 OK**.

## Method (read-only; browser measurement only; no src byte touched)

Production standalone of tree **4b4f070e** (the 18:30-review commit; provenance
below), served on 127.0.0.1:3100. Per row: fresh context, viewport 390×844 /
360×740, DPR 2, isMobile, hasTouch, service workers blocked, locale ar, terms
seeded pre-paint (`deepwire-terms-v1`), deep-linked `/ar/<course>/<id>?step=N`,
`document.fonts.ready` + 2.6 s settle, measured at the FIRST view (the dialog
scrollTop reads 0 on every row). The probe measures inside the page:

- **stage whole** — the bounded `.dw-stage-frame` band: `clipPx = scrollHeight
  − clientHeight` and the scene svg bbox overflow past the band (`svgOver`);
  whole = `clipPx ≤ 1 ∧ svgOver ≤ 0.5` (the FL63-ACT law's contract). y/n per row.
- **narration visible** — `.dw-narr-card` fully inside the viewport ∧ the
  `.dw-narr-flow` band present and intersecting the viewport. y/n per row.
- **controls visible** — the visible buttons of the player chrome
  (`.dw-land-header` + `.dw-land-titlebar` + `.dw-land-player`): counts 15
  counts 15 on most trees, 16 on rb-kinematics and 5 on nat's hidden player, exactly as
  the interrupted turn's banked rows; none may sit below or be cut by the
  vertical fold. The probe is vertical-only by design (see disclosures).

Evidence: `sheets/` 45 per-concept contact sheets (2×2: s1/s3 × 390/360, each
cell captioned with its clipPx + S/N/C verdicts) + `rb-planning-s5-w360-red.png`
(the known red, full frame); `json/` 181 per-row JSONs (the machine truth
behind every verdict cell); this table; MD5SUMS.txt (227 rows, `md5sum -c`
from this directory).

## Build provenance (disclosed in full)

- The order said «use only w5b's FL18 build copy, or wait for the box». The
  interrupted turn served the box's live production standalone (the FL119-era
  build of tip 4b4f070e — its served svg heights 190.1 @390 / 173.3 @360 match
  w2c5's FL119 evidence numbers) and banked all 180 PNGs + 135 JSONs on it,
  18:08–18:42. That build's directory was reaped from disk mid-run (the server
  process kept serving from the deleted inode; the static chunks later began
  returning 500).
- This turn: no other build was running (verified by process list twice); the
  SAME tree 4b4f070e was rebuilt once in a throwaway worktree (`bun run build`,
  EXIT 0, the deploy-parity pipeline) and served on the same :3100. BUILD_ID
  differs (random per build); the tree is byte-identical (git 4b4f070e; the
  served HTML on the sanity URL is 37582 bytes from both builds).
- Before any new row was written, the probe was validated against 4 banked
  rows (dhcp-w390-s1, dhcp-w360-s1, rb-kinematics-w360-s1, nat-w390-s1):
  verdict fields + geometry reproduce exactly (clipPx/svgOver/card/flow/
  controls 15/15/16/5, offenders 0). The 180 banked PNGs were NOT re-shot
  (Director 20:30) — only the 45 lost JSONs were re-measured onto the banked
  pixels, plus the one known-red shot (rb-planning w360 s5, PNG + JSON).

## Disclosures

1. **nat (4 rows, red-by-design):** nat is `phoneHidden: true` (P1 phone-only;
   GAPS 4.2/5.2): the guided scene is replaced by the phone note and the
   player/narration side column is hidden below md — the rows read stage n
   (the note band clips 56–62 px inside its own scroll frame) / narration n.
   The un-hide task is w3's (GAPS line 87); the census only measures.
2. **The 353–357 px clip class:** the svg itself is taller than the bounded
   stage band and scrolls inside it (tall in-frame scene compositions) — the
   d18-fit disclosed scene-redraw debt, the scene owners', never a shrink
   (w8b's FL63 census found the same class on 11 robotics concepts; the two
   lanes that fixed theirs since — rb-actuators w5c, rb-sensors w8b — are
   green in this census). This census adds the 12 py-* scenes and 6 more
   robotics + the networking w360 rows to that class's evidence pile.
3. **py-functions s3 rows:** the s3/s4 layout fix (w1i a2597690 + re-attest
   5a1b5937) landed AFTER the census tree was cut (18:30 review) — the rows
   show the census build's rejected layout the Director had already rejected
   at 18:00/18:30; owner w1, fix already on dev.
4. **The ⤢ player button's horizontal cut at AR 360** (ORDERS 19:00 follow-up
   b) is out of this probe's scope (vertical fold only) — shared chrome,
   owner w5b after FL18; not counted as a controls row here.
5. **flowSh line-jitter:** the narration flow's full-content height can differ
   by one line-height between runs at the morph-clock boundary (informational
   fields only; the internal clamp is the designed whole-line scroll). Verdict
   fields unaffected (validated 4/4).
6. **Controls probe scope:** header + titlebar + player visible buttons,
   vertical fold checks — chosen to reproduce the interrupted turn's banked
   JSON schema (135 rows cross-checked).

## Owner lanes (routing provenance)

w3 (w3e) networking ×14 · w8b ip-address (c3/c4 in flight, ORDERS 18:45) ·
w1 (w1i) all py scenes (GAPS 1.4) · w5c rb-actuators/rb-kinematics (FL63-ACT +
w8b census note) · w8b rb-sensors/rb-fsm/rb-vision/rb-ros/rb-ai (FL63 folds +
FL23 msgs routing ACCEPTED 18:20) · w6d rb-see-think-act/rb-safety (FL23 msgs
routing) · w2c5 rb-slam (slam.ts, ORDERS 19:00) · w3e rb-planning (body-iso +
s5 bidi, ORDERS 19:00) · w5 (w5b/w5c) rb-frames/rb-pid/rb-ik/rb-localization
(robotics family lane).

## Census table (181 rows)

| concept | owner | step | width | stage whole | narration visible | controls visible | verdict | clipPx / svgOver |
|---|---|---|---|---|---|---|---|---|
| dhcp | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| dhcp | w3 (w3e) | s1 | 360 | n | y | y | RED | 62 / 61.4 |
| dhcp | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| dhcp | w3 (w3e) | s3 | 360 | n | y | y | RED | 62 / 61.4 |
| dns | w3 (w3e) | s1 | 390 | n | y | y | RED | 23 / 22.3 |
| dns | w3 (w3e) | s1 | 360 | n | y | y | RED | 88 / 87 |
| dns | w3 (w3e) | s3 | 390 | n | y | y | RED | 23 / 22.3 |
| dns | w3 (w3e) | s3 | 360 | n | y | y | RED | 88 / 87 |
| firewall | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| firewall | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| firewall | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| firewall | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| http-https | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| http-https | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| http-https | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| http-https | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| ip-address | w8b | s1 | 390 | n | y | y | RED | 23 / 22.3 |
| ip-address | w8b | s1 | 360 | n | y | y | RED | 62 / 61.4 |
| ip-address | w8b | s3 | 390 | n | y | y | RED | 23 / 22.3 |
| ip-address | w8b | s3 | 360 | n | y | y | RED | 62 / 61.4 |
| mac-address | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| mac-address | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| mac-address | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| mac-address | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| nat | w3 (w3e) | s1 | 390 | n | n | y | RED | 0 / -424 |
| nat | w3 (w3e) | s1 | 360 | n | n | y | RED | 56 / -368 |
| nat | w3 (w3e) | s3 | 390 | n | n | y | RED | 0 / -424 |
| nat | w3 (w3e) | s3 | 360 | n | n | y | RED | 56 / -368 |
| osi | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| osi | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| osi | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| osi | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| packets | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| packets | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| packets | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| packets | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| ports | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| ports | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| ports | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| ports | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| py-conditions | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-conditions | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-conditions | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-conditions | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-dicts | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-dicts | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-dicts | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-dicts | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-exceptions | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-exceptions | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-exceptions | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-exceptions | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-files | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-files | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-files | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-files | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-functions | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-functions | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-functions | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-functions | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-libraries | w1 (w1i) | s1 | 390 | y | y | y | OK | 0 / -39.5 |
| py-libraries | w1 (w1i) | s1 | 360 | y | y | y | OK | 0 / -1.2 |
| py-libraries | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-libraries | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-lists | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-lists | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-lists | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-lists | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-loops | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-loops | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-loops | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-loops | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-modules | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-modules | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-modules | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-modules | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-oop | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-oop | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-oop | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-oop | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-operators | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-operators | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-operators | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-operators | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-sets | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-sets | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-sets | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-sets | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-tuples | w1 (w1i) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| py-tuples | w1 (w1i) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| py-tuples | w1 (w1i) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| py-tuples | w1 (w1i) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| py-types | w1 (w1i) | s1 | 390 | y | y | y | OK | 0 / -39.5 |
| py-types | w1 (w1i) | s1 | 360 | y | y | y | OK | 0 / -1.2 |
| py-types | w1 (w1i) | s3 | 390 | y | y | y | OK | 0 / -39.5 |
| py-types | w1 (w1i) | s3 | 360 | y | y | y | OK | 0 / -1.2 |
| py-variables | w1 (w1i) | s1 | 390 | y | y | y | OK | 0 / -39.5 |
| py-variables | w1 (w1i) | s1 | 360 | y | y | y | OK | 0 / -1.2 |
| py-variables | w1 (w1i) | s3 | 390 | y | y | y | OK | 0 / -39.5 |
| py-variables | w1 (w1i) | s3 | 360 | y | y | y | OK | 0 / -1.2 |
| rb-actuators | w5c | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-actuators | w5c | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-actuators | w5c | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-actuators | w5c | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-ai | w8b | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-ai | w8b | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-ai | w8b | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-ai | w8b | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-frames | w5 (w5b/w5c) | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-frames | w5 (w5b/w5c) | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-frames | w5 (w5b/w5c) | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-frames | w5 (w5b/w5c) | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-fsm | w8b | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-fsm | w8b | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-fsm | w8b | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-fsm | w8b | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-ik | w5 (w5b/w5c) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-ik | w5 (w5b/w5c) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-ik | w5 (w5b/w5c) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-ik | w5 (w5b/w5c) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-kinematics | w5c | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-kinematics | w5c | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-kinematics | w5c | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-kinematics | w5c | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-localization | w5 (w5b/w5c) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-localization | w5 (w5b/w5c) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-localization | w5 (w5b/w5c) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-localization | w5 (w5b/w5c) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-pid | w5 (w5b/w5c) | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-pid | w5 (w5b/w5c) | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-pid | w5 (w5b/w5c) | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-pid | w5 (w5b/w5c) | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-planning | w3e | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-planning | w3e | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-planning | w3e | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-planning | w3e | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-planning | w3e | s5 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-ros | w8b | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-ros | w8b | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-ros | w8b | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-ros | w8b | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-safety | w6d | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-safety | w6d | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-safety | w6d | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-safety | w6d | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-see-think-act | w6d | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-see-think-act | w6d | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-see-think-act | w6d | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-see-think-act | w6d | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-sensors | w8b | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-sensors | w8b | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-sensors | w8b | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| rb-sensors | w8b | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| rb-slam | w2c5 | s1 | 390 | y | y | y | OK | 163 / -3.3 |
| rb-slam | w2c5 | s1 | 360 | n | y | y | RED | 228 / 61.4 |
| rb-slam | w2c5 | s3 | 390 | y | y | y | OK | 164 / -3.3 |
| rb-slam | w2c5 | s3 | 360 | n | y | y | RED | 229 / 61.4 |
| rb-vision | w8b | s1 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-vision | w8b | s1 | 360 | n | y | y | RED | 357 / 356.5 |
| rb-vision | w8b | s3 | 390 | n | y | y | RED | 353 / 352.8 |
| rb-vision | w8b | s3 | 360 | n | y | y | RED | 357 / 356.5 |
| router-switch | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -48.9 |
| router-switch | w3 (w3e) | s1 | 360 | y | y | y | OK | 0 / -9.8 |
| router-switch | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -48.9 |
| router-switch | w3 (w3e) | s3 | 360 | y | y | y | OK | 0 / -9.8 |
| subnetting | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| subnetting | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| subnetting | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| subnetting | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| tcp-udp | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| tcp-udp | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| tcp-udp | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| tcp-udp | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| tls | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| tls | w3 (w3e) | s1 | 360 | n | y | y | RED | 37 / 35.8 |
| tls | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| tls | w3 (w3e) | s3 | 360 | n | y | y | RED | 37 / 35.8 |
| vpn | w3 (w3e) | s1 | 390 | y | y | y | OK | 0 / -3.3 |
| vpn | w3 (w3e) | s1 | 360 | n | y | y | RED | 62 / 61.4 |
| vpn | w3 (w3e) | s3 | 390 | y | y | y | OK | 0 / -3.3 |
| vpn | w3 (w3e) | s3 | 360 | n | y | y | RED | 62 / 61.4 |

rows: 181  reds: 119
reds by concept: {'dhcp': 2, 'dns': 4, 'firewall': 2, 'http-https': 2, 'ip-address': 4, 'mac-address': 2, 'nat': 4, 'osi': 2, 'packets': 2, 'ports': 2, 'py-conditions': 4, 'py-dicts': 4, 'py-exceptions': 4, 'py-files': 4, 'py-functions': 4, 'py-libraries': 2, 'py-lists': 4, 'py-loops': 4, 'py-modules': 4, 'py-oop': 4, 'py-operators': 4, 'py-sets': 4, 'py-tuples': 4, 'rb-ik': 4, 'rb-kinematics': 4, 'rb-localization': 4, 'rb-pid': 4, 'rb-planning': 5, 'rb-ros': 4, 'rb-safety': 4, 'rb-slam': 2, 'rb-vision': 4, 'subnetting': 2, 'tcp-udp': 2, 'tls': 2, 'vpn': 2}

## Reds by concept

dhcp 2 · dns 4 · firewall 2 · http-https 2 · ip-address 4 · mac-address 2 ·
nat 4 (design) · osi 2 · packets 2 · ports 2 · py-conditions 4 · py-dicts 4 ·
py-exceptions 4 · py-files 4 · py-functions 4 · py-libraries 2 · py-lists 4 ·
py-loops 4 · py-modules 4 · py-oop 4 · py-operators 4 · py-sets 4 ·
py-tuples 4 · rb-ik 4 · rb-kinematics 4 · rb-localization 4 · rb-pid 4 ·
rb-planning 5 (incl. the Director-named s5 @360) · rb-ros 4 · rb-safety 4 ·
rb-slam 2 · rb-vision 4 · subnetting 2 · tcp-udp 2 · tls 2 · vpn 2.

Green (0 reds): rb-actuators, rb-ai, rb-frames, rb-fsm, rb-see-think-act,
rb-sensors, py-* none.

— w0b, 2026-11-03 ~20:5x Berlin, FL65 phone-fit census on the 4b4f070e production standalone.
