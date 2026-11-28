# VIEWED — w7c SPRINT 16:58 item 1: dhcp s2 symmetric cone (Director IM 16:58: "scale BOTH halves of the broadcast cone the same way so it is symmetric again (no clamp of only the upper rays); re-shoot AR+EN")

Every frame below was OPENED AND READ literally (the pixels, not the filenames). Shooter: scripts/w7c-sprint-shots.mjs on the ONE standalone build of the sprint tip (BUILD_ID WgKe7z3Lfz9oBXIVc7sYo, 16:31Z; ps-checked free before it). 6 frames, md5 in ../MD5SUMS.txt (frames-w7c-sprint/*).

## BEFORE (banked, no new pixels needed)
- The born-RED record is the LAW + the 2052Z green frames it measured: tests/ci/dhcp-s2-cone.test.mjs exit 1 on the pre-fix tree — docs/evidence/FL18/w7c/dhcp-s2-sym/law-red.txt: B rows `r=170 upper offset 59.00 == lower offset 105.40 — false` and `r=240 upper offset 59.00 == lower offset 148.80 — false` (the Director's asymmetry, 2.52:1 at r=240), plus the A clamp rows and `C: the longest upper tip y=118.00 stays >= 121 — false` (the r=100 natural tip rode ABOVE the accepted air line). The 2052Z AFTER frames (w7c/dhcp-s2-green/) are the photographic record of that clamped state.

## AFTER (6 frames, all read)
- **dhcp-s2-sym-ar-1440.png** — AR @1440: the cone is SYMMETRIC again — three rays above the dashed axis mirror three below, equal vertical spread both sides; every tip stops short of the title + «كيف يسأل من لا يملك عنوانًا؟» hint band (clear air visible); the DISCOVER chip rides above the axis with the rays passing behind it as before; the broadcast card (بُثّ إلى 255.255.255.255 · المصدر 0.0.0.0 · الوجهة 255.255.255.255) untouched below. No label crosses a ray.
- **dhcp-s2-sym-en-1440.png** — EN @1440: same symmetric fan about the dashed axis; "how can the address-less ask? Broadcast to everyone — source all zeros" hint clear above every tip; the DISCOVER chip and the server device clean; the broadcast card (Source 0.0.0.0 / Destination 255.255.255.255) whole. No crossing.
- **dhcp-s2-sym-ar-390.png** — AR @390: the phone composition's mirrored mini stage shows the symmetric ray fan; DISCOVER chip + DHCP server + the broadcast header card render clean; narration card whole. No regression.
- **dhcp-s2-sym-en-390.png** — EN @390: same — the fan symmetric about the dotted axis in the mirrored stage; header card (broadcast to 255.255.255.255) clean; narration whole.
- **dhcp-s2-sym-ar-360.png** — AR @360: the mirrored stage crops at the band edge exactly as the phone composition always has (the pre-existing phone crop, not a crossing); the visible cone rays symmetric; DISCOVER chip whole; narration whole.
- **dhcp-s2-sym-en-360.png** — EN @360: same as its AR twin; the fan symmetric; no label/ray crossing anywhere on the frame.

Law state after the fix: tests/ci/dhcp-s2-cone.test.mjs GREEN 18/18 (law-green.txt: B rows 24.18==24.18, 41.11==41.11, 58.03==58.03; C 121.97 >= 121; D nesting 24.2 < 41.1 < 58.0) — wired at the test:ci tail (pure append, +38 chars). The fl18 label-crossing law re-run scoped to dhcp @1440 ar+en: exit 0, 0 finding rows, ratchet both lines PASS (fl18-dhcp-1440-green.txt) — the 6 retired dhcp s2 frozen keys STAY retired under the symmetric cone.
