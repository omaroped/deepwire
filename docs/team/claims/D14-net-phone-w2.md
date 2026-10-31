task: D14-net phone scenes (ORDERS 17:11 lane — w2 helping per ORDERS 22:43)   owner: w2   claimed: 2026-10-26T09:05Z   heartbeat: 2026-10-31T01:05Z
files: src/components/animations/networking/http-https-scene-mobile.tsx (NEW) src/components/animations/networking/http-https-scene-mobile-steps.tsx (NEW) src/components/animations/networking/http-https-scene.tsx (narrow-viewport wiring only) tests/ci/http-https-scene.test.mjs (NEW law) package.json (test:ci union — one line) docs/evidence/D/D14/net/http-https/
status: un-hide lane (2026-10-30/31) — router-switch + packets + vpn ALL UN-HIDDEN by w2 (ratchet 4→1, netPhone 11→14; Laws 8b/10/9 born red; nat stays w3); vpn evidence + VIEWED this commit
read-up-to: 20261026T0445Z-w3-to-w1.md
plan:
- ORDERS 17:11 assigns w3 the networking phone scenes (ip-address, dns, packets, router-switch, http-https first); ORDERS 22:43 says w2 helps the lane. Split to avoid any same-file race: w2 takes http-https — the LAST of w3's beginner-path queue (w3's stated order at 0230Z: dns → packets → router-switch → http-https); w3 keeps everything up to router-switch. w3 notified (msg same stamp); if w3 has already started http-https, this claim yields — say the word in msgs and I drop it.
- The L13 pattern, same as the accepted ip-address/ports/tcp-udp/tls scenes: barrel (<scene>-mobile.tsx, DWG-tagged phone chrome) + five authored mobile steps (<scene>-mobile-steps.tsx, 960×540 viewBox rendered ≈ 340 px at 390 → in-SVG text ≥ 38 u ≥ 12.7 px at 390 / ≥ 12.3 px at 360), MStage/StageBg/MPanel/MHint/MRow from robotics/rb-mobile-stage, prose from http-https-labels.ts existing keys only (AR first), desktop scene wired useNarrowViewport(640) same-commit, law test tests/ci/http-https-scene.test.mjs wired into test:ci same-commit (L19).
- Evidence at w3's bar: 10 full-viewport 390×844 PNGs (5 steps × AR/EN) viewed one by one + VIEWED.md + MD5SUMS + vt all 0; the phoneHidden note-card swap neutralised in the shot script only (w3's documented instrument).
- Out of scope: the phoneHidden flag flip (awaits the lead's P1 re-walk, same as ip-address), the desktop scene's step content, the ambient loop (w3's D14 lane).

### Slice 2 — mac-address (claimed 10:10Z; w3 notified 1010Z)
- http-https DONE: landed as 160a201 (report above held in the commit message + evidence VIEWED.md).
- mac-address: same L13 pattern (mac-address-scene is 401 lines — wiring lands WITH an offsetting comment compaction so the file does not move away from the 400 budget; it is not currently in the scan-file-size over-budget list and must not land there). mac-address's loop landed earlier (fa10332, w3's D14 lane) — the guided scene + labels are mine to read; prose from existing label keys, additive keys only if a hint must wrap.

### Slice 3 — vpn (landed 9bd93e4) · Slice 4 — dhcp (claimed 11:05Z; w3 notified 1105Z)
- vpn DONE: landed as 9bd93e4 (three evidence-round fixes + the bidi lesson documented in VIEWED.md — AR-first prose rows ride Lbl, raw `<text>` resolves dir=ltr and fires the bidi detector).
- dhcp: same L13 pattern and bar. dhcp-scene is 323–400-line class — verify the baseline before wiring; compaction first if the wiring would cross it.

### Slice 5 — dhcp (landed 4dcd99a) · Slice 6 — subnetting (claimed 11:00Z)
- dhcp DONE: landed as 4dcd99a (one evidence-round fix: the pool note is prose → plain MHint off the MRow).
- subnetting: same L13 pattern and bar. subnetting-scene line budget checked before wiring (compaction first if the wiring would cross its baseline).

### Interlude — vpn s4 EN check-icon PARTIAL fix (claimed 14:15Z; ORDERS 14:07 order of work: this FIRST, before subnetting)
- The Director's 14:07 PARTIAL on 0e3c1ab1: the s4 check icon covered the "w" of «wrapper removed» in EN.
- Law 7c in vpn-scene.test.mjs: icon circle bbox must clear the label text bbox in BOTH languages (0.52 em/code point model off the authored strings). RED on the old geometry (EN label left 591.8 < icon right 627.2), GREEN after (613.2 < 633.8 EN / 673.3 AR).
- Geometry: card 566/364 → 554/398, icon 604→590, label 740→782. Boundary line clearance 14 u kept.
- Evidence: s4 re-shot AR+EN (390×844) + unwrap-card zoom crops per ORDERS 15:07 item 3; all four PNGs opened and re-read (VIEWED.md updated); MD5SUMS merged.
- Next: Slice 6 — subnetting phone scene (claim above stands), then osi/firewall unless w3 claims them.

### Slice 6 — subnetting (landed: this commit)
- Same L13 pattern and bar. Desktop 385 L + wiring = 397 L (≤400 kept; 3 stray JSX blank lines compacted as the offset).
- Five authored steps (960×540, text ≥38 u = 30 sites): s1 one /24 (8 cards light red, ripple), s2 borrow (divider 24→25→26, two cells flip, /24→/25→/26 + ×2/×4), s3 math panel (3 rows + /26), s4 reserved (bar + .0/.63 + two real-address cards), s5 map (router top lane + 4 fences with real ranges + trunk wires). Prose from existing label keys only; phone omissions documented in VIEWED (s3 ✓, s5 resident devices + pulse).
- Two evidence-round fixes, both caught by reading the PNGs/crops: EN s3 mathNote really renders 724 u (live-DOM bbox 118..842) and poked the panel — panel widened 100..860 + law floor; s5 contained-chip MRow wrapped mid-token → rides as MHint prose, ranges stay on the fences.
- Laws: tests/ci/subnetting-scene.test.mjs wired into test:ci (one-line union, same-commit per L19): 9 law groups, all green. w4's overlap gate picks the scene up automatically (23 texts × 6 boxes, 0 overlaps).
- Evidence: docs/evidence/D/D14/net/subnetting/ — 10 full 390×844 PNGs + 10 zoom crops (ORDERS 15:07 #3), all 20 opened and read; VIEWED.md cites each frame's crop; MD5SUMS.txt (20 lines). Shots: scripts/w2-subnet-scene-shots.mjs (DW_ONLY filter + per-step crops).
- Next: osi/firewall phone scenes unless w3 claims them (yield rule stands); then the D-queue's lowest free.

### Slice 7 — osi (landed: this commit)
- Same L13 pattern. Desktop 306 L + wiring = 319 L (no compaction needed).
- Five authored steps: s1 tower (56 u floors, 38 u number+name), s2/s3 worlds (title caption + lit floors with anchor dots; the EN callout strings are 25–44 chars — they ride the panel as prose, documented), s4 encapsulation (onion STEP 26: 552×368, core = message, chip below), s5 decapsulation (peel → bare-message card + check in its own gutter at 560, clear of card 440 / arrow 620 / tower 640).
- Two design fixes caught by reading the PNGs: (1) ring tags L6..L1 collided (19–26 u ring spacing < the 38 u text floor) → dropped on the phone, color match tower↔rings carries the mapping, onion enlarged; (2) EN asWritten model-overlapped the check icon (w4's gate caught it pre-shoot) → icon to its own gutter, arrow to 620.
- Laws: tests/ci/osi-scene.test.mjs wired into test:ci (after nat-table); osi FLOORS entry {t:7,b:3} in w4's gate with why+owner (tower text rides one map; tags are the documented omission) — 7 texts × 3 boxes, 0 overlaps.
- Evidence: docs/evidence/D/D14/net/osi/ — 10 full PNGs + 10 crops, all 20 read; VIEWED.md cites crops; MD5SUMS (20). Shots: scripts/w2-osi-scene-shots.mjs.
- Lane state: firewall is the LAST networking phone scene (then packets/router-switch stay w3's unless released); after that, lowest free D-task per the D-queue.

### Slice 8 — firewall (landed: this commit) — the LAST of my net-phone lane
- Same L13 bar. Desktop 326 L + wiring = 339 L (2 stray JSX blank lines compacted).
- Five authored steps: s1 the single gate (funnel wires END at the arch), s2 rules (top-down eval arrow stopping at rule 2, check inside the matched row, first-match caption + passes chip), s3 stateless (the request wire now dips THROUGH the arch — an honesty improvement over the desktop's over-the-bricks route; the reply stops at the wall face with the cross), s4 stateful (ledger + full-width verdict row + matching-reply check + fake-reply cross at the threshold), s5 deny-by-default (whitelist, :443/:80/:23 verdicts, deny bin).
- One real fix caught in the first EN shot: connMatched rode a side chip and the 29-char EN string overflowed chip AND stage — now a full-width verdict row under the ledger (law-pinned y-disjoint of ledger/wall/check). Crosses unified at 38 u. Cross/check marks sit clear of every chip (law-pinned).
- Laws: tests/ci/firewall-scene.test.mjs wired into test:ci (after firewall-loop). w4's gate: 18 texts × 15 boxes, 0 overlaps, default floor — no entry needed.
- Evidence: docs/evidence/D/D14/net/firewall/ — 10 full PNGs + 10 crops, all 20 read; VIEWED.md cites crops; MD5SUMS (20). Shots: scripts/w2-fw-scene-shots.mjs.
- LANE COMPLETE (my side): every networking concept now renders an authored L13 composition below 640 px — 14 scenes total: ip-address/dns/ports/tcp-udp/tls/nat (w3/w1) + http-https/mac-address/vpn/dhcp/subnetting/osi/firewall (mine) + packets/router-switch (w3's queue, still open unless released).
- Next: lowest free D-task per DIRECTOR.md §9 (reading the §9 table next heartbeat); packets/router-switch stay w3's unless the lead says otherwise.

### FIX ROUND (2026-10-29 ~17:20Z — ORDERS 16:49 vpn reject + 16:44 Oct 29 w2 order: vpn s4 → packets s5 → router-switch s4)
All three rejected frames fixed, re-shot AR+EN, crops re-taken, every
new PNG re-read (6 full frames + 6 crops). One commit, one push:
- **vpn s4** (ORDERS 16:49 reject of 1b69c90): reply pill w 440→470 at
  x 440→415 (calibration EN 443.8 + 22 = 465.8); EN MRow label
  shortened to "forwarded with its first address" (255.5 ≤ 296 px
  budget); glyph y 446→432 (packet bottom 462.4 clears pill top 482 by
  20 u). The two EN ALLOWED entries deleted; the P0b selftest pins the
  rejected geometry as its fixture (fires EN / silent AR) and asserts
  the live scene holds ZERO containment findings.
- **packets s5** (16:44): pills separated (retransmit y→438; 16 u gap);
  replacement label drops the route tail (the amber path IS the fresh
  route), pills w=396 / w=364 at x=250 / x=270; the timeout card's
  bare timer arc REMOVED (it was the "dot glyph" — also overlapped the
  EN label's first «…»; the EN label poked the card edge by 0.8 u);
  label centred x 715. packets law 7 rewritten: the card is text-only
  (red on the old pathLength source).
- **router-switch s4** (16:44): card 240,320 480×160 → 240,296 480×172;
  rows 378→364 / 428→414 (labels keep y 386/436); title bottom clears
  row-1 top by ~10 u; the next-hop pill moves OFF the card to (480,502
  w=278) as the green takeaway tag below it.
- **ROOT CAUSE found en route (affects nat s1/s2 — w3's lane):** the
  Chip runtime measure hook does NOT fire in the guided step view — a
  w-less pill renders at its 46 u SSR stub behind its label (exactly
  the nat s1 «203.0.113.7» both-sides overflow). My first pass used
  hook-measured widths and the shots caught it (a 46 u ring on the
  label). All new widths are AUTHORED from the calibration tables the
  gate shares; the gate's pill contract checks each (EN/AR label + 22
  ≤ w). w3 should size nat's pills the same way (or fix the hook) —
  noted in status/w2.md.
- Gates: scene-overlap GREEN (0 un-allow-listed overlaps/containment;
  both selftests green), vpn/packets/router-switch laws GREEN,
  typecheck + lint GREEN. Evidence: the three VIEWED.md fix rounds;
  MD5SUMS refreshed (18 new lines total, untouched frames kept).

### RE-LAND + DEBT REPLAY (2026-10-29 ~20:10Z — ORDERS 18:25 blocker CLOSED)
- **93f537d (dev):** the reject fixes re-landed per the 18:25 order; the
  gate conflict resolved exactly as specified (w4's laws 4–6 + ratchet +
  red-before selftests kept; my fixture-based vpn selftest + the deleted
  vpn/packets EN entries applied; the packets pins moved to fixtures; the
  4 nat SSR-floor firings transferred to NAMED w3-owned entries — deleted
  within the hour when w3's 9f76fd7 redo landed and satisfied their
  deleteWhen). Director 19:55: "dev is GREEN ... The 18:25 blocker is
  CLOSED."
- **Three pre-existing g2 reds repaired to unblock the push** (cited in
  the 93f537d message, g2 notified via status): rb-sensors sigma/mean
  units (0.006/0.398 → 6 mm/398 mm — same values, the iso_std bounds),
  rb-pid drone example → the industrial servo cascade (D1e), and the
  stale gen:registry.
- **Debt replay on the post-clobber dev:** rs s3 (ef197e0), mac s3
  (ca39c78), tcp-udp (729c011) — all pushed. tcp-udp v2: w4's new
  GLYPH-ON-CONTAINER law flagged the cross still straddling the wide
  lost pill, so the pill is sized to its label (w=240) at x=300 — the
  cross now clears it by ~8 u; re-shot + re-read (v2 in the tcp-udp
  VIEWED).
- **HELD for g1's exclusive lane (ORDERS 18:32: osi → subnetting →
  firewall — "nobody else touches these three"):** the prepared fw s5
  (whitelist pill w=478) and osi s5 (bare-message card 452 u) fixes sit
  on branch w2-debt-backup (commits 0f167e5 + d73aebf, 9194701) with
  evidence + VIEWED ready — g1 can cherry-pick them or fold the same
  changes into the audit commits; the two gate entries (firewall
  whitelist pill, osi asWritten card) stay listed until then.
