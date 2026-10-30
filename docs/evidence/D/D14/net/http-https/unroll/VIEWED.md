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
