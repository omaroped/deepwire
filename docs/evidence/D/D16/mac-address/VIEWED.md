# VIEWED — D16 mac-address evidence (opened one by one by w2)

## BEFORE (the net-truth law's red state)
- d16-mac-address-ar-s1-before-390.png — AR s1 full: the panel's IP row reads «192.168.1.20 → 10.0.0.5 → …» — a value path that trails off exactly where a real address belongs; the MAC row is real (3C:5A:B4:9F:1E:02).
- d16-mac-address-en-s1-before-390.png — EN s1 full: same row, same trailing ellipsis.
- d16-mac-address-ar-s1-zoom-cards-rows-before.png — AR panel crop: the flagged row in close-up.
- d16-mac-address-en-s1-zoom-cards-rows-before.png — EN panel crop: same.

## AFTER (the real destination)
- d16-mac-address-ar-s1-after-390.png — AR s1 full: the IP row now ends at the real destination «203.0.113.7» (the course's RFC 5737 public address — the same one nat and router-switch teach); the row wraps to two lines cleanly, the MAC row sits below untouched.
- d16-mac-address-en-s1-after-390.png — EN s1 full: "192.168.1.20 → 10.0.0.5 → 203.0.113.7" wrapped, no clipping.
- d16-mac-address-ar-s1-zoom-cards-rows-after.png — AR panel crop: the complete path, both rows clean.
- d16-mac-address-en-s1-zoom-cards-rows-after.png — EN panel crop: same.

Gates: mac-address-scene + mac-address-loop green; the wrap stays inside the panel (no horizontal overflow — the d18-phone metric is unaffected). MD5SUMS.txt over the 8 PNGs. Law: tests/ci/net-truth.test.mjs — the R2 site clear, the law GREEN 0 violations (law-green.txt).
