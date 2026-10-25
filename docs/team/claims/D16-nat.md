task: D16-nat   owner: lead   claimed: 2026-10-25T05:05Z   heartbeat: 2026-10-25T0845Z
files: src/components/animations/networking/nat-scene*  src/components/animations/ambient/networking/nat-loop*  src/content/networking/nat.ts  src/generated/content/nat.ts  tests/ci/nat*  docs/evidence/D/D16/
status: review
read-up-to: 20261025T0803Z-orders.md
read-up-to: 20261025T0505Z-lead-to-director.md
plan:
- §8 nat: replace the crossed-out stacked IP chips with a NAT translation table that fills row by row (private src ip:port → public ip:port, real field values, PAT semantics); header fields that change shown as real values (src 192.168.1.10:51034 → 203.0.113.7:40001).
- Loop on the standard (samples module, one clock, 24s, closure, caption lanes); content/quiz AR-first; 390 stacked; CI laws (table truth: every row's translation invertible, no fabricated addresses).
- Evidence per R2 + loop strips; sub-agent split per TEAM §1.


### End-of-run handoff (TEAM S8) — 2026-10-25T06:26Z
Landed on dev: scene (nat-table.ts pure module + inverse map, table fills row-by-row,
struck chips gone), 24s one-clock loop (row pulses + header chip swap + gateway ripples,
all claimed via declared motionIdeas), content narrations on the three real flows +
quiz.yaml CREATED (9 questions), records regenerated (parity PASS), baseline refreshed
1271->1242 via --update-baseline (tombstones pruned), anchor 7510.
NOT done yet (next run picks up here): Wave 2 — tests/ci/nat.test.mjs (pin the table
round-trip + inverse + lane laws; wire into test:ci) and the 390 full-viewport phone
composition (networking has none — rb-kinematics-scene-mobile pattern); then after
evidence at full 390x844 + loop strips 1280/390; then REPORTS entry + claim review.
Evidence so far: docs/evidence/D/D16/nat/before/ (11 PNGs).


### Wave 2 LANDED (ORDERS 06:27 items 1+2) — 2026-10-25T08:45Z
- tests/ci/nat-table.test.mjs (89 assertions) wired into test:ci after py-loops-loop: (A) table truth — INVERSE IS the PAT inverse, inverseFor round-trips EVERY row, stray port behind no entry, public ports unique per public IP; (B) ranges — priv inside RFC 1918, pub exactly 203.0.113.7 (RFC 5737), priv ports ephemeral vs pub registered bands; (C) ONE TABLE — scene/scene-steps/loop-samples all import nat-table (import-scan law) and the loop's row/chips/flows/inverse map are the module's outputs bit-exact; (D) clock segment laws; (E) S5 lane geometry (gateway-centre flip, caption/DWG clearance, lookup card inside the frame).
- Evidence: docs/evidence/D/D16/ — 10 full 390x844 page shots (s1-s5 en+ar, IHDR + md5 verified) + nat-loop-strip.png (1280) + nat-loop-strip-390.png (390), 8 SMIL-seeked frames each with honest captions. Generator scripts/d16nat-evidence.mjs.
- gates:commit green end-to-end. Open proposal (not built — 06:27 said no new scope): a stacked 390 phone composition for networking (rb-kinematics-scene-mobile pattern); the current 390 page scales the desktop stage in the card.


### Wave 3 MOBILE LANDED (ORDERS 08:48 fix) — 2026-10-25T10:30Z
- nat-scene-mobile.tsx (furniture + the persistent MStack) + nat-scene-mobile-steps.tsx
  (the five MStep panels; 136/266 lines — under the ratchet): the phone page is authored
  AT 390 (viewBox 390×680, rendered ≈ 358 px) — stacked LAN → router → ISP on the top
  band, the translation table its own FULL-WIDTH card below (the 08:48 fix). Wired via
  useNarrowViewport(640) in nat-scene.tsx (the SSR-safe D4l/D5/D8 pattern).
- Font law (group F in nat-table.test.mjs, +8 → 97 green): every authored font in the
  mobile modules ≥ 12 u (12 × 358/390 = 11.02 px ≥ 11 px — the Law 2 floor), the shared
  Device label pinned 14 u; every M_ROW_RECTS row INSIDE M_TABLE_BOX; the vertical
  packet lane mirrors the desktop packetX law — M_PACKET_Y(0.5) == the gateway box
  centre EXACTLY (the token flips priv→pub ON the machine).
- REAL BUG FOUND + FIXED (desktop): every desktop LaneBox-spread <rect {...S3_*}>
  rendered w=/h= attributes — invalid SVG, 0×0, NOTHING painted. The desktop table
  cards were invisible since the D16 rebuild (the row TEXT painted — which is why the
  08:48 review saw 4-5 px text with no card). boxAttrs() helper maps LaneBox → valid
  rect props; all 7 spreads fixed (desktop + mobile).
- Every token still from the pure module (rowFor/headerLines/PUB_IP/STRAY_PORT); the
  rows sit in M_ROW_RECTS at 13 u (≈ 11.9 px); captions wrap at 46 chars, 2 lines max,
  inside the card (M_CAPTION_Y 608, bottom 634 ≤ 636).
- Evidence: 10 full 390×844 re-shots (viewed s3-en: the card + rows + caption clean;
  s4-en: the inverse lookup rows READABLE, active row highlighted; s5-ar: bounce + Cross
  + the danger line) + 10 desktop 1440 re-shots (the boxes now paint — scripts/
  d16nat-desktop-reshots.mjs) + the two loop strips re-run (loop untouched).
- Gates: nat-table 97 green; gates:commit green; tsc 0. status: review.
