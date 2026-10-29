# VIEWED — DHCP L13 phone composition (audited, fixed, re-shot & viewed by g1, 2026-10-29)

10 full-viewport 390×844 PNGs (`w2-dhcp-m-<lang>-s<n>-390.png`, 5 steps × AR/EN)
and 10 zoom crops (`w2-dhcp-m-<lang>-s<n>-zoom-<name>.png`) shot from a fresh
production build (`bun run build`, standalone server on `:3215`) with
`phoneHidden: false` active in `courses/networking/concepts/dhcp/meta.yaml` (no
CSS override required). Every PNG and zoom crop was opened one by one with the
Read tool and inspected pixel by pixel before commit (L10, L23). MD5 hashes are
recorded in `MD5SUMS.txt`.

## Defects found during g1 audit and fixed before re-shoot
1. **s1 EN (`MStepGuest`) leader line touching `empty`:** In the original shot,
   the dashed leader line (`x1=700..x2=810`) ran into the left side (`"em"`) of
   `empty` (`anchor="end"` at `x=888`, width ~115 u → left edge ~773). Shortened
   to `x1=680..x2=755` so the leader line clears both `IP address` (`x=492`) and
   `empty` (`x=888`) with generous margin (`w2-dhcp-m-en-s1-zoom-id-card.png`).
2. **s5 (`MStepLease`) renewal chip touching wire:** Moved the renewal wire and
   endpoint devices from `y=472` to `y=482` and `renewAsk` chip to `y=442`
   (`h=54` → bottom `469`), giving 13 u vertical clearance above the dashed
   wire (`w2-dhcp-m-ar-s5-zoom-lease-renewal.png`, `w2-dhcp-m-en-s5-zoom-lease-renewal.png`).
3. **AR bidi isolation (`dhcp-labels.ts`):** Wrapped every embedded IP/DNS/Latin
   token in LRI…PDI (`\u2066…\u2069`) across `bundleAddress`, `bundleMask`,
   `bundleGateway`, `bundleDns`, `requestChip`, `ackChip`, and `leaseOfficial`
   so Arabic RTL prose never reorders dots, colons, or octets.

## What the PNGs and zoom crops prove (AR + EN, s1–s5, 390×844 + 360×800 check)
- **s1 (`w2-dhcp-m-ar-s1-390.png`, `w2-dhcp-m-en-s1-390.png` · zooms: `w2-dhcp-m-ar-s1-zoom-id-card.png`, `w2-dhcp-m-en-s1-zoom-id-card.png`):**
  Guest phone with Wi-Fi arcs on the left and the dashed identity card (`بطاقة الهوية` / `identity card`) on the right. All three rows (`عنوان IP` / `IP address`, `القناع` / `mask`, `الخادم` / `server`) and their `فارغ` / `empty` tags sit well inside the card; the shortened dashed leader (`x=680..755`) has clean whitespace on both sides. Panel carries `guestHint` and the question/answer pair. Zero overlap, zero clipping.
- **s2 (`w2-dhcp-m-ar-s2-390.png`, `w2-dhcp-m-en-s2-390.png` · zooms: `w2-dhcp-m-ar-s2-zoom-broadcast-header.png`, `w2-dhcp-m-en-s2-zoom-broadcast-header.png`):**
  DISCOVER broadcast cone from the phone to the DHCP server, `DISCOVER` pill centered above the cone, and the broadcast header card (`بثّ إلى 255.255.255.255` / `broadcast to 255.255.255.255`) showing `المصدر` / `Source` → `0.0.0.0` and `الوجهة` / `Destination` → `255.255.255.255`. Both addresses sit cleanly inside the card with wide horizontal separation from the row labels. Zero overlap, zero clipping.
- **s3 (`w2-dhcp-m-ar-s3-390.png`, `w2-dhcp-m-en-s3-390.png` · zooms: `w2-dhcp-m-ar-s3-zoom-offer-bundle.png`, `w2-dhcp-m-en-s3-zoom-offer-bundle.png`):**
  Unicast OFFER arrow from server to phone, `OFFER` pill clear of both the curve and the bundle card, and the five-row Offer bundle (`باقة العرض (Offer)` / `the Offer bundle`): `192.168.1.50`, `255.255.255.0`, `192.168.1.1`, `DNS: 8.8.8.8 · 1.1.1.1`, and `24 ساعة` / `24 hours`. Bidi isolation keeps all Arabic labels and IP octets in exact order; every row fits well inside its `680×34` pill. Zero overlap, zero clipping.
- **s4 (`w2-dhcp-m-ar-s4-390.png`, `w2-dhcp-m-en-s4-390.png` · zooms: `w2-dhcp-m-ar-s4-zoom-dora-stamp.png`, `w2-dhcp-m-en-s4-zoom-dora-stamp.png`):**
  Shared-timeline DORA causality (`t0=250 → t1=330 → t2=410`): `REQUEST · أقبل العرض` / `REQUEST · I accept` pill above the violet arrow, `ACK · الإيجار مثبّت` / `ACK · lease confirmed` pill on the return arrow, and the official lease stamp (`الإيجار رسمي: 192.168.1.50` / `Lease official: 192.168.1.50`) at the bottom with the green Check icon (`x=196`) well clear of the centered label (`x=490`). Zero overlap, zero clipping.
- **s5 (`w2-dhcp-m-ar-s5-390.png`, `w2-dhcp-m-en-s5-390.png` · zooms: `w2-dhcp-m-ar-s5-zoom-lease-renewal.png`, `w2-dhcp-m-en-s5-zoom-lease-renewal.png`):**
  24-hour lease card (`192.168.1.50`), `stepT`-driven draining bar with `T1 · منتصف المدة` / `T1 · halfway` above the midpoint, `0h` / `24h` endpoints below the bar, and `طلب تجديد هادئ` / `a quiet renewal request` pill (`y=442`) sitting cleanly above the dashed violet renewal wire (`y=482`) between phone and server. Panel carries `renewHint` and `poolReturn`. Zero overlap, zero clipping.

## Rendered font-size verification (390 px and 360 px viewports)
Measured in-browser via `getBoundingClientRect().height` across every `<svg text>`
and `.dw-m-panel` element on all 5 steps in AR and EN:
- **At 390×844:** minimum rendered text height = **13.38 px** (≥ 12 px law).
- **At 360×800:** minimum rendered text height = **12.19 px** (≥ 12 px law).

## Laws
- `tests/ci/dhcp-scene.test.mjs` — 66 assertions ✓ (wiring, ≥ 38 u floor across all 25 text sites, s1–s5 teaching truths, LRI…PDI bidi isolation on all 7 AR mixed labels, s1 leader-line clearance, s4 Check icon clearance, s5 renewal chip-to-wire clearance, `phoneHidden: false` in `meta.yaml` and `manifest.ts`, ≤ 400-line desktop budget, ≤ 160-char line cap).
- `tests/ci/scene-overlap.test.mjs` — 0 overlaps, 0 containment violations across all 15 networking phone scenes (AR + EN).
- `tests/ci/hidden-concepts.test.mjs` — `dhcp` un-hidden and verified in the networking phone-visible sequence (`ports` → `dhcp` → `tcp-udp` → `tls`).
