task: FL1 — FINISH-LINE §1 box 2 (no label crosses a line or another label, 1440/390/360, bbox ∩ polyline = ∅; networking concepts first)   owner: w2 (w2b — replacement chat, same lane; w2's session died mid-cycle)   claimed: 2026-10-31T2230Z   heartbeat: 2026-10-31T2230Z
files: tests/ci/net-label-crossing.test.mjs (NEW law)  src/components/animations/networking/*-scene.tsx  src/components/animations/networking/*-scene-mobile-steps*.tsx  docs/evidence/D/FL1/  docs/team/claims/FL1-w2.md  docs/director/REPORTS.md (entry)  package.json (test:ci wiring line only, final commit)
status: in_progress
read-up-to: ORDERS 23:50 Berlin Oct 31 (newest in docs/director/ORDERS.md at claim time)

assigned: FINISH-LINE §1 box 2 — "[ ] No label crosses a line or another label, at 1440, 390 and 360 (`bbox ∩ polyline = ∅`)." Networking concepts first (w2 = networking lane, DIRECTOR/ORDERS history).

scope guard (own paths only):
- Networking scenes ONLY (15 of 45 concepts: src/components/animations/networking/). Robotics/Python are not this lane — the law reads them read-only if at all; no edits outside networking + my law + evidence + docs.
- The gate scene-overlap.test.mjs (w4's file) is NOT edited — its ALLOWED list, ratchet and floors stay untouched. My law is additive and separate.
- nat table law (w3/lead), tcp-udp (w5 slice) — if the law fires inside another owner's slice, the finding is disclosed in REPORTS and msgs, not silently fixed.
- One concept per commit, push after each fix. Red law first: the law file may land red-but-unwired (d18-landscape precedent); it wires into test:ci only in the final commit when green (net-truth precedent, L7).

plan:
1. Law red first — tests/ci/net-label-crossing.test.mjs: static no-browser extractor (same method as the accepted gates) over the 15 networking desktop scenes (the 1440 surface — never had an overlap law) and the 17 phone step files (390/360 — one authored 960×540 geometry scales to both, scene-overlap models only text-vs-box, NOT label-vs-line). Checks: (A) label bbox ∩ line corridor = ∅ (Wire/raw path|line|polyline strokes, corridor = strokeW/2 + pad), (B) label bbox ∩ label bbox = ∅, (C) chip pill body pass-through by a line (the dns-s4 w3 class: stroke must break, not run behind the pill). Selftests pin the detector. Born red on the live tree — findings captured to docs/evidence/D/FL1/law-red.txt.
2. Fix findings networking-first, one concept per commit with before/after PNGs (AR+EN, 1440/390/360) read frame-by-frame against the captions, VIEWED.md + MD5SUMS per concept folder in docs/evidence/D/FL1/<concept>/.
3. Final commit: law green, wired into test:ci (one appended line, grep-verified), REPORTS.md entry, claim closed.

viewport note: the scenes render one authored 960×540 SVG geometry (desktop above 640 px, the phone composition below); geometric relations are scale-invariant, so the static check in authored units covers 1440/390/360 — the PNG evidence proves each width visually.

heartbeats:
- 2230Z: claim written; repo cloned fresh from origin dev @ ef71dd46, identity Omar <omaroped1@gmail.com> set before any commit.
