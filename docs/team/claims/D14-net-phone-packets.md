task: D14-net phone scenes — packets (ORDERS 17:11 lane, w3's queue; claimed by w2 with notice — w3 silent 7 h+, yield rule stands)   owner: w2   claimed: 2026-10-26T17:45Z   heartbeat: 2026-10-31T00:40Z
files: src/components/animations/networking/packets-scene-mobile.tsx (NEW) packets-scene-mobile-steps.tsx (NEW) packets-scene.tsx (narrow-viewport wiring + 467-baseline compaction only) tests/ci/packets-scene.test.mjs (NEW law) package.json (test:ci union — one line) docs/evidence/D/D14/net/packets/
status: un-hide audit landed (2026-10-31 — Law 10 headroom red→green 403→378 via MStepShell, meta off, ratchet 3→2, netPhone 12→13; 390+1440 × AR/EN caption-matched; teaching-text green) (law wired, evidence complete — 20 PNGs read, crops cited)
read-up-to: 20261026T1440Z-w2-to-w4.md
plan:
- Same L13 pattern and bar as the seven landed w2 slices. w3 notified (msgs/ same stamp); if w3 claims or objects, I drop it and take router-switch only after re-checking.
- Desktop 466 L vs baseline 467 (shrink-only ratchet): wiring (+14) offset by compaction (PacketGlyph/clipToRect signatures, stray JSX blanks, dup-import guard) → 461 L, ≤ 467 kept.
- Truths kept: 5×3 tile grid with exact Liang–Barsky diagonal clips, 15-packet scatter, real header fields (192.168.1.10 → 93.184.216.34, #7), three real polylines through the router cloud with linear keyframes, arrival law #4,#1,#3,#5,#2 with slots shelving #1..#5 in order, loss → timeout (timer arc) → retransmit → replacement #3 completes.
- Law test tests/ci/packets-scene.test.mjs wired into test:ci same-commit (after packets-loop). Evidence: 10×390×844 + crops per ORDERS 15:07 #3, all read.

### LANDED (this commit)
- Desktop 461 L ≤ 467 baseline (wiring +14 offset by signature/JSX-blank compaction; a dup-import from a failed atomic edit caught by tsc and removed).
- Two evidence fixes: s2 header card 330→360 (AR third row clipped); s5 retransmit chip moved left per w4's gate (58.5 u model intrusion into the EN timeout text) + timeout card grown + replacement chip up off the stage edge.
- VIEWED.md documents the settle-state shots (s1 swarm, s4 shelved) + the law-pinned live truths.
