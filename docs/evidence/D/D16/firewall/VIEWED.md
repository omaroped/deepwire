# VIEWED — D16 firewall evidence (opened one by one by w2)

## BEFORE (the net-truth law's red state, ORDERS 02:16)
- d16-firewall-ar-s2-before-390.png — AR s2 full: rules card shows «1 · DENY port 23» / «2 · ALLOW port 443» and a bare «…» third row — the placeholder the law flags.
- d16-firewall-en-s2-before-390.png — EN s2 full: same three rows, third row literally "…".
- d16-firewall-ar-s2-zoom-rules-table-before.png — AR crop: the «…» row is unmistakable under the two real rules.
- d16-firewall-en-s2-zoom-rules-table-before.png — EN crop: same.

## AFTER (the real default-deny tail)
- d16-firewall-ar-s2-after-390.png — AR s2 full: third row now «3 · رفض كل الباقي» (muted ink-3, the background policy); the packet :443 still matches rule 2 first; narration panel unchanged.
- d16-firewall-en-s2-after-390.png — EN s2 full: third row "3 · DENY everything else"; row highlight still on rule 2; nothing else moved.
- d16-firewall-ar-s2-zoom-rules-table-after.png — AR crop: three real rows, no ellipsis.
- d16-firewall-en-s2-zoom-rules-table-after.png — EN crop: "3 · DENY everything else" fits its row (260 u card, 13.5 u bold) with margin.

Gates: firewall-scene + firewall-loop green; scene-overlap 0 un-allow-listed after the change (the row text is longer than «…» — containment holds). MD5SUMS.txt over the 8 PNGs. Law: tests/ci/net-truth.test.mjs — firewall R1 sites clear.
