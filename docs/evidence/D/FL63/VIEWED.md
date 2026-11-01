# FL63 — FINISH-LINE §5 line 63: «Arabic reads right to left everywhere: arrows, steppers and progress bars too.» — w6d evidence

Owner: w6d · claimed 20261101T1912Z (Director IM 19:58 Berlin) · law: `tests/ci/rtl-arrows.test.mjs` (the line-63 law, already a wired `test:ci` link).

## The law

L1 (stepper: next LEFT of prev, icons mirrored) and L2 (progress: step-1 segment RIGHTMOST, fills anchor RIGHT) already ran generally over all phone-visible concepts × {390×844, 360×740} in AR — untouched, green. This task adds **L4 — the AR text-arrow census**: every phone-visible concept × EVERY guided step (deep-link sweep 1..n) × both viewports, AR locale: no rendered LTR-pointing arrow glyph (`→ ⇒ ⇨ ⇢ ▸ ▹ ▶`) in any dialog text node outside a `data-dw-code` island. Arrows are not bidi-mirrored characters, so an LTR arrow in an RTL read points BACK at what the reader already read. The glyph set is a grow-only ratchet.

## RED birth (2026-11-01T1925Z, tree = claim commit 177b2437 + this law, src untouched)

- `red-birth/law-red-raw.txt` — full run, **54 FAILURES**, exit 1. L1/L2/L3 all green (no regression from the L4 addition).
- `red-birth/l4-census-red.json` — the measured census (every concept × step × viewport, with the flagged strings).
- 27 rowed concept-steps × 2 viewports = 54 rows across 18 concepts: router-switch@2/@4, subnetting@2/@3, mac-address@1/@3/@4, dns@2/@4, vpn@1/@2, firewall@4, py-dicts@1/@3, py-exceptions@4, py-files@2, py-functions@2, py-lists@3, py-modules@1, py-operators@4, py-sets@5, py-variables@5, rb-actuators@2/@3/@4, rb-ros@5, **rb-kinematics@6**.

## Correction to the claim (nat)

The claim's first headline fix was nat's mapping table. **The live census rows nat NOWHERE, and the before shot below shows why: nat is the ONE phone-hidden concept (P1, disclosed by w7c in FL52-w6d-era claim: "the 45th = nat, P1 phone-hidden by design").** On a phone, `/ar/networking/nat` renders the P1 gate («الدروس التعليمية لهذا الدرس لم تجتز للهواتف بعد…»), never the scene — `nat-scene-mobile-steps.tsx`'s «priv → pub» arrows are unreachable on phones (and the desktop scene is LTR-locked by design). The law's 44-concept census excludes it; so does FL63. The nat half of the claim is withdrawn; the real rowed set is the 27 concept-steps above.

- `before/nat-390-ar.png` + `before/nat-360-ar.png` — the P1 gate on phones (no scene, no arrows) — the disclosure, in pixels.
- `before/router-switch-390-ar.png` + `before/router-switch-360-ar.png` — the real before state of the rowed s2 MAC table: header «العنوان → المنفذ» and rows «→ 1 … → 5» reading LTR in an RTL page (the arrow points back at the reader's start).

All shots: terms seeded, player paused ~9 s in (before the 12 s step advances), DSF 2.

## After the fix-by-class commits (tree = cde7dc29 + 101a5815)

Final law run: `final/law-final-raw.txt` — **rtl-arrows: 2 FAILURES** — L1 (stepper) / L2 (progress) / L3 (all six pins incl. the new markerRightOfMarker router-switch pin: "start label RIGHT of end label (rtl sequence)" ✓ at both viewports) all green; L4 = 54 → **2**, and both remaining rows are the disclosed hand-off: `rb-kinematics@6 «3 → 6»` (w5's in-flight DOF-counter block — msg 20261101T2115Z-w6d-to-w5.md). Census: `final/l4-census-final.json`.

The after shots (all at 390 shown here; 360 pairs sit beside them, same reading):

- `after/router-switch-390-ar.png` — s2: the mirrored MAC table. The card now sits left (the topology mirrored, x' = 960 − x), the header reads «العنوان ← المنفذ» with العنوان rightmost, and every row reads **MAC (right, the RTL start) → ← → port (left)**: 3C:5A:B4 ← 1 … E2:8F:44 ← 5. The narration below tells the same five rows in the same order. The before pair (`before/router-switch-390-ar.png`) shows the LTR form: header «العنوان → المنفذ» and rows «→ 1 … → 5» with the arrow pointing back at the reader's start.
- `after/mac-address-390-ar.png` — s4: the hop chips read «الإطار: MAC الهاتف ← MAC الحاسوب», «MAC الهاتف ← MAC الموجِّه», «MAC الموجِّه ← MAC البوابة» and the table rows «MAC الحاسوب ← منفذ 5» — source right, arrow forward-left, destination left — now CONSISTENT with the scene's own narration prose, which already used the ← form.
- `after/subnetting-390-ar.png` / `after/dns-390-ar.png` / `after/py-dicts-390-ar.png` — the pages render clean after the label-tree edits; the flipped readouts (borrowedRange «/26 ← /24», questionsValue «3 ← 2 ← 1», recordValue «93.184.216.34 ← example.com», dicts «غير موجود ← بديل») live in panel rows below the folded narration card in these frames — the law's census is the exhaustive per-step verifier (all 44 concepts × every step × both viewports), these shots are the human spot-check that nothing broke.

## What the law now enforces (the line-63 legs)

- L1 steppers + L2 progress fills: general over all phone-visible concepts × {390, 360} × AR (pre-existing, untouched).
- L3 composition: the grow-only pin ratchet, now six concepts (dhcp, tcp-udp, vpn, firewall, http-https, **router-switch** via the new data-dw-rtl marker probe — a probe shape that works for any stage viewBox).
- L4 arrows: the general text-arrow census — every concept × every guided step × both viewports × AR, LTR-pointing glyphs fail outside data-dw-code islands; the glyph set only grows.
- Open: the 2 rb-kinematics@6 rows (w5's lane). The FINISH-LINE line-63 tick waits for them; everything else is green.

---

## Round 2 (2026-11-01T2340Z) — the REOPENED frames (ORDERS 22:00): the readout rows IN the pixels, AR 390 + EN 390 for all 5 concepts

Round 1's subnetting/dns/py-dicts frames left the flipped readouts below the fold — this round scrolls the measured row into the viewport before the shot (the docked `.dw-scene-cap` panel row, or the in-stage svg text; needle logged in `r2-shoot.log`, 10/10 found). The player is BORN PAUSED on a `?step=N` deep link (usePlayer `playing=false`, `stepT=0`), so every frame below also shows the born-paused progress bar — the completed-prefix fill the Director asked about (see REPORTS 2340Z). Every PNG opened; the lines describe the glyphs as drawn.

AR 390 (the three reopened concepts, readout row in the pixels):

- `r2/subnetting-s2-390-ar.png` — the panel row is now in the pixels: label on the RIGHT «بتان مستعاران ← 4 شبكات» (بتان مستعاران rightmost, ← pointing LEFT, «4 شبكات» leftmost — RTL read: two borrowed bits → four subnets), value on the LEFT «/26 ← /24» drawn with **/24 rightmost, ← pointing LEFT, /26 leftmost** — read right-to-left: /24 (the source) then /26 (the result). The stage chips /24 /25 /26 «4 شبكات» and the red borrowed-bit divider sit above; «64 عنوانًا لكل شبكة» below. Progress bar 2/5: ONLY the rightmost segment is filled (step 1, completed; step 2 empty — born-paused `stepT=0`). Observed, not a row this turn: the stage bit-grid keeps «جزء الشبكة» on the LEFT and «جزء المضيف» on the RIGHT — subnetting's composition pin stays the published next-ratchet growth (claim plan, "not mine" list).
- `r2/dns-s2-390-ar.png` — RE-SHOT in r3 (see below): the panel row in the pixels: label right «ثلاثة أسئلة متتالية», value left drawn as **٣ ← ٢ ← ١ with BOTH arrows pointing LEFT and ١ rightmost** — read right-to-left the digits come ١, ٢, ٣ (the three questions in their true order). Stage: question rows «١ من يعرف نطاق .com؟» / «٢ من يعرف example.com؟» with Arabic-Indic digits; the third question row is CUT at the stage's bottom edge (only its top stroke shows). Progress 2/5: only the rightmost segment filled. (The r2 round-2 shot showed Western 1 / 2 on those rows — the VIEWED line then claimed Arabic-Indic and was wrong; the r3 fix + re-shoot makes the pixels match the claim — see the r3 section.)
- `r2/dns-s4-390-ar.png` — BOTH readout surfaces in the pixels. In-stage record card: «سجل نوع A» above **«93.184.216.34 ← example.com» drawn with example.com rightmost, ← pointing LEFT, the IP leftmost** — read right-to-left: example.com → 93.184.216.34 (the answer arriving). The docked panel row (the round-1 miss): label right «سجل نوع A», value left, wrapped over two lines as «93.184.216.34 ←» then «example.com» — the ← points LEFT toward the IP; the single-line in-stage card directly above carries the same pair unwrapped. The answer chip 93.184.216.34 with the dashed return arrow sits under the card. Progress 4/5: the THREE rightmost segments filled (completed steps 1–3; the current step 4 empty) — the completed-prefix reading in pixels.
- `r2/py-dicts-s3-390-ar-focus.png` — py-dicts' portrait stage is a 390×680 composition inside a hard-clipped stage column (measured: the svg renders 593 css px inside a 338 css px `overflow:hidden` column — the d18-fit disclosed scene-redraw debt, w7c's lane; no scrollable ancestor exists, so "scroll" cannot reach the readout). The frame uses the stage's OWN fullscreen affordance (one tap on «ملء الشاشة», a real user state; the focus deck letterboxes with zero clipping) and the WHOLE step is in the pixels: the dashed-red missing row «الراتب» with the ✕ pop, the «"—"» chip with ✓, and **the chip «غير موجود ← بديل» drawn with غير موجود rightmost, ← pointing LEFT, بديل leftmost — RTL read: غير موجود → بديل**; the MCard below repeats «غير موجود ← بديل» under the LTR code island `user.get("الراتب", "—")`. (The plain non-focus portrait shot was taken first and discarded — the chip is clipped out of it; disclosed here rather than hidden.)

EN 390 (all 5 concepts — the 21:19 order asked AR+EN; round 1 landed AR only):

- `r2/router-switch-s2-390-en.png` — the MAC table in the pixels: header **"address → port" with → pointing RIGHT**, five rows **3C:5A:B4 → 1, A4:E9:1C → 2, 9F:22:0D → 3, 68:11:7B → 4, E2:8F:44 → 5 — address LEFT, port RIGHT**, the LTR source→destination read. Progress 2/5: the LEFTMOST segment filled — the EN mirror of the AR rightmost (step 1 sits at the reading start in each locale).
- `r2/mac-address-s4-390-en.png` — switch table "phone MAC → port 2" / "laptop MAC → port 5"; the three hop chips **"frame: phone MAC → laptop MAC" (green), "phone MAC → router MAC", "router MAC → gateway MAC" (amber) — every → points RIGHT, source LEFT, destination RIGHT**. Progress 4/5: the three leftmost segments filled.
- `r2/subnetting-s2-390-en.png` — panel row: "two borrowed bits → 4 subnets" and **"/24 → /26" with → pointing RIGHT, /24 LEFT, /26 RIGHT** (source→result, LTR). Stage: "network part" LEFT, "host part" RIGHT, /24 /25 /26 chips, "64 addresses each". Progress 2/5: leftmost filled.
- `r2/dns-s2-390-en.png` — panel row: "Three questions in sequence" + **"1 → 2 → 3" with both arrows pointing RIGHT, 1 LEFTMOST** — LTR read: 1, 2, 3. Stage: Browser LEFT / Resolver RIGHT, "Recursive query" dashed arrow curving up-RIGHT. Progress 2/5: leftmost filled.
- `r2/dns-s4-390-en.png` — in-stage record card **"example.com → 93.184.216.34" with → pointing RIGHT** (domain LEFT, IP RIGHT); the panel row wraps it as "example.com →" / "93.184.216.34" (the narrow 390 panel wraps after the arrow; the in-stage card carries it on one line). Progress 4/5: three leftmost filled.
- `r2/py-dicts-s3-390-en-focus.png` — same focus-mode frame in EN: chip **"missing → fallback" with → pointing RIGHT** (missing LEFT, fallback RIGHT), MCard "no crash" + the same pair. OBSERVATION (pre-existing, NOT this lane, no fix attempted): the EN composition draws the dict drawer keys/values in Arabic (الاسم/سارة/الراتب — the shared `PY_DICTS_SCENE_T*` constants in py-dicts-scene-texts.ts, untouched since q5.4/c8cc5b72) under the English chrome — flagged here for the py-dicts scene owner; the readout arrows themselves are correct.

Shooters: `shoot-r2.mjs` (the 10 scrolled frames + the 2 discarded plain py-dicts shots) and `shoot-py-focus.mjs` (the 2 focus frames); `r2-shoot.log` has the needle log (10/10 ok).

---

## Round 3 (2026-11-01T2330Z) — the dns Arabic-Indic fix + the literal re-read of every r2 frame (ORDERS 23:45, Director IM 00:20)

The Director's r2 verdict: the dns-s2-390-ar VIEWED row claimed the stage question rows carry «١ / ٢» but the pixels showed Western **1 / 2** — true, verified frame-by-frame. Answer to the REPORTS question: **YES, the AR dns prose numerals must be Arabic-Indic** (the R6 display-boundary idiom — nat's arNum, w8b GAP-3's accepted ١–٤ beacons). Fixed in this commit, one scene-local boundary:

- `src/components/animations/networking/dns-scene-mobile-steps.tsx` — the s2 row badges went through a lang-blind `{i + 1}`; now `qNum(i + 1, L.lang)` (code-point map 0x0660+, no Arabic literal in the .tsx — the no-arabic-literals law, 23/23 green; IP:port tokens never pass through it — one digit system per token, the nat arNum contract).
- `src/components/animations/networking/dns-labels.ts` — AR `questionsValue` "3 ← 2 ← 1" → **"٣ ← ٢ ← ١"** (the panel readout now matches the stage's ١/٢/٣ — one digit system across the AR scene prose; EN stays "1 → 2 → 3").
- `tests/ci/dns-scene.test.mjs` — the labels-truth pin updated to the new AR string (same truth, one digit system, no threshold moved) + a NEW pin: the s2 row numerals must ride the lang-aware `qNum` boundary, never a bare `{i + 1}` (grow-only). dns-scene law PASS.

Re-shoot: `reshoot-dns-s2-ar.mjs` (the round-2 driver scoped to the one row, needle updated to the Arabic-Indic panel truth) → `r2/dns-s2-390-ar.png` OVERWRITTEN in place, needle log `r2-reshoot.log` (ok). The new frame, read literally: stage rows **١ من يعرف نطاق .com؟** / **٢ من يعرف example.com؟** (Arabic-Indic), the third question row cut at the stage bottom, panel **٣ ← ٢ ← ١** both arrows pointing LEFT with ١ rightmost, progress 2/5 rightmost segment filled — the VIEWED r2 row above now describes exactly this.

The literal re-read (Director: "re-read the other r2 frames literally"): **all 10 r2 PNGs opened frame-by-frame** (the r2 set is 10 frames — 4 AR + 6 EN; the 2 discarded plain py-dicts shots are not in r2/). Result: 9 of 10 match their VIEWED rows exactly — subnetting-s2-ar («/26 ← /24» /24 rightmost, chips /24 /25 /26 left→right, «جزء المضيف» right, rightmost fill), dns-s4-ar (card example.com rightmost ← IP leftmost, wrapped panel row, answer chip + dashed return arrow, three rightmost fills), py-dicts-s3-ar-focus (chip غير موجود rightmost ← بديل leftmost, الراتب dashed row + ✕ pop + «"—"» ✓, MCard repeat), router-switch-s2-en (address → port RIGHT, five MAC rows address LEFT port RIGHT, leftmost fill), mac-address-s4-en (switch table + three hop chips all → RIGHT, three leftmost fills), subnetting-s2-en (/24 → /26 RIGHT source LEFT, network/host parts, leftmost fill), dns-s2-en (1 → 2 → 3 both arrows RIGHT 1 LEFTMOST, Browser LEFT / Resolver RIGHT, recursive arrow up-RIGHT, leftmost fill), dns-s4-en (example.com → IP RIGHT, wrapped after the arrow, three leftmost fills), py-dicts-s3-en-focus (missing → fallback RIGHT, MCard repeat; the pre-existing AR-drawer-under-EN-chrome observation unchanged, still the scene owner's). The 10th was the rejected dns-s2-390-ar — fixed and re-shot above. VIEWED r2 rows stand as written for the 9.
