# http-https unroll evidence — P0b-unroll scene 5 (ORDERS 2026-10-30 02:50, w4)

The http-https scene file is UNTOUCHED in this unroll — all 11 resolutions
are gate-side (round-4: bare L.* array ELEMENTS bind verbatim — the request
card's header rows [L.hostRow, L.agentRow, L.langRow].map; the strict
positions + helper forms resolve the rest). Zero-diff proof: `git diff
HEAD -- src/components/animations/networking/http-https-scene-mobile-steps.tsx`
is empty at this commit.

This directory holds the post-unroll AFTER set: 10 shots (s1–s5 AR+EN,
390×844, IHDR+md5) via scripts/d14scene-unroll-shots.mjs
(SHOT_CONCEPT=http-https, SHOT_TAG=unroll).

w4 VIEWED contact-sheet-unroll.png (2098×1870) at 100% — s1 the request card
(GET /weather + the three header rows), s2 the response (HTTP/1.1 200 OK,
content-type, body), s3 the four verb cards (GET/POST/PUT/DELETE), s4 the
status stamps (200/301/404/500 + the 2xx/3xx/4xx/5xx split), s5 the TLS
envelope (scrambled bytes → HTTPS) — all clean at AR and EN, no dev overlay,
no error boundary, panel text inside the cards.

BEFORE-reference caveat (recorded honestly): http-https's accepted landing
evidence is w2's DPR-2 capture set (w2-https-m-<loc>-s<n>-390.png, 780×1688),
a different shape than these native-DPR 390 shots — a resampled pixel diff
against it reads 8–10% whole-frame (sub-agent measurement) and is RESAMPLE
noise + build-age, NOT a geometry signal. The authoritative before/after
proof for this unroll is the empty git diff on the scene file plus the
gate's red-before selftest (the opaque-rows fixture restores the
honest-skip shape and the extractor refuses it — skipped > 0 — while the
live scene holds 0).

---

# http-https — DESKTOP FIX: the s3 methodsHint clears the server device (w4, 2026-11-01, ORDERS 04:40 / FINISH-LINE line 18)

Every PNG below was opened one by one at capture time (the Read tool), not
taken on faith. MD5s in MD5SUMS-s3desk-before.txt / MD5SUMS-s3desk-after.txt.
Captured on a local `next dev -p 3210` server of the working tree (before =
dev tip ba850be5 + the scene file stashed = the true pre-fix y=100 state;
after = the fix tree y=82) via scripts/w4-net-desktop-shots.mjs (adapted
from the Director-ACCEPTED w3b-fw-dns-shots capture contract: deep-link
?step=N, transport pause, settle budget; 1440×900 dsf-1).

NOTE ON ?step SEMANTICS (caught by reading the frames, the reason the first
shot batch was deleted): the route's ?step= is 1-BASED (concept-overlay's
initialStepIndex = N−1). The s3 StepMethods composition is ?step=3 — the
first batch (?step=2) captured StepResponse and was read (pager «2/5»,
narration «الرد»), found wrong, deleted, and re-shot.

## The finding and the fix
scene-overlap-desktop (w4, born red ORDERS 02:40): «L:methodsHint» intrudes
38.7×11.6u (EN) / 38.7×12.5u (AR) into Device:server@480,120. The hint Lbl
at (480,100) size 14 (box halfH 0.62·14 EN / 0.68·14 AR, symmetric on the
baseline) met the server's hhTop·0.9 box top at y=97.05. Fix: the hint rides
y=82 — box [73.3, 90.7] EN / [72.5, 91.5] AR — clearing the title's box
(y2 66.4 EN / 67.6 AR) by ≥ 4.9u and the server top by ≥ 5.5u in BOTH
locales. Gate: the live pin retired into a red-before fixture (y 82 → 100
must fire EN+AR, exact rects) + green-after (live StepMethods zero, both
locales). Desktop gate failures 4 → 2 (tls w4 + subnetting w2b remain).
Zero ALLOWED entries.

## Frames (before / after, AR + EN, 1440×900, ?step=3)
- w4-http-https-ar-s3-s3desk-before-1440.png: AR frame, pager «3/5»,
  narration «أفعال الطلب». Caption verified against http-https-labels.ts AR
  («أفعال الطلب — كل فعل تصرف مختلف على المورد نفسه»). THE DEFECT VISIBLE:
  the server glyph (الخادم) sits ON the hint, cutting through «تصرف مختلف».
- w4-http-https-ar-s3-zoom-hint-server-s3desk-before-1440.png: stage-coord
  zoom (330,40 360×170) — the glyph box rides the hint's mid-line.
- w4-http-https-en-s3-s3desk-before-1440.png: EN mirror, pager 3/5,
  narration "The request verbs", hint "the request verbs — each a different
  action on the same resource" — the glyph cuts through "different".
- w4-http-https-en-s3-zoom-hint-server-s3desk-before-1440.png: EN zoom, the
  glyph ON the hint's baseline row.
- w4-http-https-ar-s3-s3desk-after-1440.png: AR fixed — the hint reads
  whole and complete; the server sits below it on the counter line. The
  four verb cards, their glyphs and «articles/7» strings are pixel-where-
  they-were (the only delta is the hint row).
- w4-http-https-ar-s3-zoom-hint-server-s3desk-after-1440.png: AR zoom — a
  clean gap between the hint's box and the glyph's top.
- w4-http-https-en-s3-zoom-hint-server-s3desk-after-1440.png: EN zoom —
  "each a different action" fully readable, glyph below the text band.
- w4-http-https-en-s3-s3desk-after-1440.png: EN fixed frame — hint clean,
  GET/POST/PUT/DELETE unchanged, narration "The request verbs" 3/5.

Frame-pair deltas: the hint row moves up 18 stage-units; nothing else moves
(read side-by-side, both locales). Red-before proof also pinned in-gate
(selftest fixture y 82 → 100 fires EN+AR).
