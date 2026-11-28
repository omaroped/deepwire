# Lane fix Report — port 3104, branch agy/fix

Worktree: `/home/omar/Desktop/Daily activities/deepwire-agy/fix`  
Base commit: `a2dfc539a` (dev)  

---

## Completed Items

### Item 1 — `tests/ci/py-lists-scene-phone.test.mjs` ReferenceError repair
- **Problem**: `tests/ci/py-lists-scene-phone.test.mjs` crashed with `ReferenceError: mobStepsSrc is not defined` at line ~53.
- **Fix**: Added `const mobStepsSrc = readFileSync(join(ROOT, PY, "py-lists-scene-mobile-steps.tsx"), "utf8");` next to the other `readFileSync` lines in `tests/ci/py-lists-scene-phone.test.mjs`. No other lines changed.
- **Commit SHA**: `b7a56faeb`
- **RED Proof**: [`docs/evidence/D/agy/fix/item1-red.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item1-red.txt)
- **GREEN Proof**: [`docs/evidence/D/agy/fix/item1-green.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item1-green.txt)

---

### Item 2 — `tests/ci/scene-overlap.test.mjs`, mac-address `MStepLocal` [ar]: label lanBox pokes 5.8u out of rect@36,64 888x284
- **Problem**: `lanBox` label in Arabic ("الشبكة المحلية") poked 5.8u above the top of `rect@36,64 888x284` because its authored center was `y=84` with `size={38}` (top rendered boundary `84 - 25.84 = 58.16 < 64`).
- **Fix by layout**:
  - Re-positioned `lanBox` from `y=84` to `y=90` inside `src/components/animations/networking/mac-address-scene-mobile-steps.tsx` so top boundary is `90 - 25.84 = 64.16 > 64` (top poke = 0).
  - Adjusted the switch-table card from `y=108, h=163` (bottom 271) to `y=114, h=157` (bottom 271) and `switchTable` title `y=139` to `y=142` so Law 7b (`lanBoxY + 22 < cardY`, `90 + 22 = 112 < 114`) and Law 7c/7d (wire corridor clearance and row gaps) all pass cleanly without adding any allowlist entry.
- **Commit SHA**: `74d60e71e`
- **RED Proof**: [`docs/evidence/D/agy/fix/item2-red.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item2-red.txt)
- **GREEN Proof**: [`docs/evidence/D/agy/fix/item2-green.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item2-green.txt)
- **Frames**: [`docs/evidence/D/agy/fix/item2/`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item2/)
  - `mac-address-ar-390x844.png`
  - `mac-address-ar-360x740.png`
  - `mac-address-ar-1440x900.png`
  - `mac-address-en-390x844.png`
  - `mac-address-en-360x740.png`
  - `mac-address-en-1440x900.png`
  - Visual verification: Viewed in both AR and EN at 390, 360, and 1440 (2x DPR). LanBox title is completely inside the dashed LAN boundary; switch table rows are crisp with no overlap; member rows and wires clear each other; panels populated.

---

### Item 3 — `scene-overlap`, vpn `MStepMap` [ar]: label remoteAccess breaks the pill of Chip@370,176 by 17.4u
- **Problem**: Arabic label "نفق الوصول البعيد" measures 325.4u wide. Under `CHIP_PAD = 22`, required pill width is 347.4u, but the authored chip had `w={330}`, breaking the pill contract by 17.4u.
- **Fix by layout**:
  - Author width `w={360}` on `Chip` in `src/components/animations/networking/vpn-scene-mobile-steps.tsx` (centered at `x={370}` inside `rect@60,140 540x72`, maintaining 22.2u margin to laptop on the left and 50u margin to container edge on the right).
  - Mirrored `w={360}` into `src/components/animations/networking/vpn-scene-mobile-steps-ar.tsx` for the native Arabic render.
- **Commit SHA**: `65998fcc3`
- **RED Proof**: [`docs/evidence/D/agy/fix/item3-red.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item3-red.txt)
- **GREEN Proof**: [`docs/evidence/D/agy/fix/item3-green.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item3-green.txt)
- **Frames**: [`docs/evidence/D/agy/fix/item3/`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/item3/)
  - `vpn-ar-390x844.png`
  - `vpn-ar-360x740.png`
  - `vpn-ar-1440x900.png`
  - `vpn-en-390x844.png`
  - `vpn-en-360x740.png`
  - `vpn-en-1440x900.png`
  - Visual verification: Viewed in both AR and EN at 390, 360, and 1440 (2x DPR). Purple remote access pill fully encloses Arabic text with generous padding; container nests laptop and pill without edge clipping; amber site-to-site pill and branch office cards clear; panel populated.

---

### Item 4 — Verification, Evidence & Remaining Reds Census
- **Frames commit SHA**: `f7b1e3b26`
- **Full `bun run test:ci` last 15 lines**: Saved to [`docs/evidence/D/agy/fix/final-test-ci.txt`](file:///home/omar/Desktop/Daily%20activities/deepwire-agy/fix/docs/evidence/D/agy/fix/final-test-ci.txt).
- **Census of remaining reds outside Items 1–3**:
  1. `tests/ci/rb-ik-plots.test.mjs` (stops the `test:ci` chain):
     - `rb-ik rb-ik-scene-mobile.tsx: formula line carries the LRI...PDI isolate (or rides the render wrap)` (7 formula lines missing isolates).
  2. `tests/ci/scene-overlap.test.mjs`:
     - `dhcp MStepOffer [en]`: `«Dot@160,320» sits on rect@110,246 740×290 (12×12u)` and `rect@140,299 680×42 (12×12u)`.
     - `mac-address MStepLocal [en]`: `«Dot@470,326»` and `«Dot@770,326»` sit on `rect@36,64 888×284 (17×17u)` (un-allow-listed due to pre-existing dot y shift 310 → 326).
  3. Pre-existing networking barrel tests (from commit `5bbfc6e4` DWG header pattern):
     - `tests/ci/mac-address-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/dns-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/dhcp-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/firewall-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/http-https-scene.test.mjs`: `the barrel carries the DWG tag`, `s1: header lines (Host, User-Agent, Accept-Language) use 42 u vertical step`, `s4: family pill is 380 u wide with centered label`
     - `tests/ci/tcp-udp-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/vpn-scene.test.mjs`: `the barrel carries the DWG tag`
     - `tests/ci/tls-scene.test.mjs`: `the barrel carries the DWG tag`
