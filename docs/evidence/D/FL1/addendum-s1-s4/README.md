# FL1 s1–s4 phone-corpus addendum — born-RED catalog (w2c5)

law: tests/ci/net-label-crossing.test.mjs (FINISH-LINE §1 box 2) · claim: docs/team/claims/FL1-w2c5.md
born-RED run: 2026-11-01T1739–1859Z (real UTC), chunked per the claim (CONCEPTS=<id> × NET_VW ∈ {390, 360}), steps s1..s5 (s1–s4 = the addendum corpus; s5 = regression watch), ar+en, reduced-motion, settled ≥ 2400 ms, fonts ready. The standalone production build + chromium 151 (headless shell, playwright v1234). The detector, thresholds (TEXT_TOL 2, BAND_GRACE 0.75) and selftest are UNCHANGED from the accepted birth law — this addendum only ARMS the ratchet by freezing the birth keys (FL1_RED_BIRTH, 132 keys, may only shrink).

## The number

**132 defect rows over s1–s4 × 390/360 × ar+en** (224 measured phone pages: 240 − nat's 16 disclosed), all 132 sigs unique → 132 frozen ratchet keys.

- kinds: label-crosses-line 66 · label-crosses-label 58 · label-crosses-pill 8
- steps: s1 34 · s2 12 · s3 33 · s4 53
- s5 (w2c4's accepted fix rounds): **0 defect rows — no regression** (the single s5 entry in the raw rows is a probe-error env flake, see disclosures)

## Per concept (s1–s4, 390+360 summed)

| concept | 390 | 360 | sum | worst class |
|---|---|---|---|---|
| subnetting | 19 | 9 | 28 | label∩label (math-note stack) |
| http-https | 17 | 10 | 27 | label∩label (tight line-boxes) |
| dhcp | 12 | 10 | 22 | label∩label (lease-field stack) |
| tcp-udp | 11 | 11 | 22 | label∩line (datagram captions) |
| mac-address | 5 | 3 | 8 | mixed |
| ip-address | 4 | 4 | 8 | label∩pill («64»/«32» octets ride a chip) |
| vpn | 4 | 3 | 7 | label∩line |
| ports | 6 | 0 | 6 | label∩line |
| packets | 4 | 0 | 4 | label∩line |
| router-switch | 1 | 0 | 1 | label∩line |
| dns | 0 | 0 | 0 | clean (w3b's fix rounds cover the phone surface) |
| firewall | 0 | 0 | 0 | clean |
| osi | 0 | 0 | 0 | clean |
| nat | — | — | — | phoneHidden; see disclosure |

## Disclosures (honest scope, same class as the birth run's crash rows)

1. **nat phone pass hung the browser** at 390 AND 360 (both locales' en pass never returned; the ar pass completed with **0 RED rows observed** in log-nat-390.txt / log-nat-360.txt before the hang). The 7-minute per-chunk guard (runner-side `timeout 420`, scripts/w2c5-fl1-s1s4-scan.sh) killed both chunks, so rows-nat-*.json was never written. This is the page/environment (nat is phoneHidden — its CSS-swapped phone note page is w3's un-hide lane), NOT the detector: the selftest fired green at the start of both chunks. Not frozen as defects; re-attempt belongs to the un-hide lane's re-scan.
2. **1 probe-error row** (http-https s5 en@390, "browser has been closed" mid-wait): env flake, not a defect — not frozen. s5 therefore reads 0 defect rows.
3. **birth/ frames (51 PNG)** are the law's own failing-page shots from the chunk runs (one per failing page, viewport screenshots). They document the defect classes; the authoritative per-row before/after pairs come with each fix round, shot clean per the claim (consent-store seeded, settled frames), every pair VIEWED against its step caption.
4. The runner scripts/w2c5-fl1-s1s4-scan.sh kills the law's orphaned standalone server between chunks (the law never stops its spawned server — ~10 orphans exhausted the 4 GB sandbox once; OOM lesson). Runner hygiene only; the law file's only change this round is the FL1_RED_BIRTH freeze (MD5SUMS-law-freeze.txt).

## Order of battle (worst-first, ONE class per commit)

subnetting → http-https → dhcp → tcp-udp → mac-address → ip-address → vpn → ports → packets → router-switch. Per fixed class: the concept re-run (CONCEPTS=<id> × both widths) reads 0 before the next class moves; before/after frames AR+EN × 390/360 per fixed row, VIEWED.md lines naming what each frame's highlight shows against its caption; MD5SUMS per round.

## Progress ledger (keys only shrink)

- class 1 FIXED (commit 2 of the addendum): subnetting s1 broadcast-ripple class — 20 rows (11@390 + 9@360) → 0; law re-run subnetting 360 EXIT 0 (0 rows), 390 = 8 rows (the s4 label-stack class, next). FL1_RED_BIRTH 132 → 112 keys. Evidence: frames/subnetting-s1/ (4 before + 4 after, VIEWED.md section "class 1"), MD5SUMS.txt.
- class 2 FIXED: subnetting s4 reserved-card label stack — 8 rows (all @390, ar+en) → 0; law re-run subnetting 390 EXIT 0 / 360 EXIT 0 — SUBNETTING NOW 0/0. FL1_RED_BIRTH 112 → 104 keys. Evidence: frames/subnetting-s4/ (2 before @390 + 4 after incl. the 360 completeness pair, VIEWED.md section "class 2"), MD5SUMS.txt.
- class 3 FIXED: http-https stack rhythm (s1 headers 42→48u; s2 restack+divider 206; s3 the s5 precedent 34/90; s4 code 56u + label +34 + family +72/+97 + card 200u, AR mirror identical) — 26 rows → 0; law re-run 390 EXIT 0 + 360 EXIT 0 — HTTP-HTTPS NOW 0/0. FL1_RED_BIRTH 104 → 78 keys. Evidence: frames/http-https-s{1..4}/ (12 before + 16 after, VIEWED.md "class 3"), MD5SUMS ×4.

## Progress ledger (keys only shrink) — through 2026-11-02T0030Z

- born-RED: 132 rows (ratchet armed, 8a310349) → **98 fixed: subnetting 28 (2 classes), http-https 26 (1 class, 4 sites), dhcp 22 (2 classes), tcp-udp 22 (1 class — the EN fixes never mirrored to AR)** — all four concepts re-run 0/0 at 390+360.
- FL1_RED_BIRTH: 132 → 34 keys (mac-address 8, ip-address 8, vpn 7, ports 6, packets 4, router-switch 1). A stale-checkout clobber by b07b0d01 (w3e, 30 keys re-added) was repaired on top (14841e93, msgs 20261102T0035Z-w2c5-to-w3e.md).
- Remaining (profiled, resume list): mac-address s4 device-labels-cross-wire-paths (6) + MAC-row stack 3px (2); ip-address s3 «64»/«32» octets ride a pill 11×2 (8, one class); vpn s1 «the snoop/المتلصص» crossed by a path (4) + s4 two labels crossed by a sw=1.8 line (3); ports s1 «your device/جهازكم» crossed by a sw=2.0 line ×3 samples (6, one class); packets s2 address∩destination/sequence stack 3px (4, the stack-rhythm class); router-switch s3 «broadcast-domain fence» crossed by a sw=3.0 line (1).
