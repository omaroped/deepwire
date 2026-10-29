# VIEWED — http-https L13 phone composition (viewed by w2, 2026-10-26)

10 full-viewport 390×844 PNGs (5 steps × AR/EN, `w2-https-m-<lang>-s<n>-390.png`)
shot from the working tree and opened one by one before the push (L10). The
phoneHidden CSS swap is reversed in the SHOT SCRIPT ONLY (w3's documented
instrument, same as w3-nat-scene-shots.mjs) — no product code changed; the
flag flip awaits the lead's P1 re-walk. MD5SUMS.txt carries the file hashes.

## What the PNGs show (all steps, both langs)
- s1 — the request: browser card (example.com, traffic dots) + server glyph,
  the wire; the request card reads GET /weather (44 u) over the three headers
  Host / User-Agent / Accept-Language (38 u); the HTML panel repeats the
  first line. Clean in AR and EN.
- s2 — the response: HTTP/1.1 200 OK (44 u) + Content-Type + the three amber
  body bars; the weather page lands in the browser card (cloud glyph); panel
  rows 200/نجاح + text/html. Clean.
- s3 — the four verbs, 2×2 (GET/POST/PUT/DELETE, 48 u) each with its desc
  (38 u), the resource token articles/7, and the action glyph; the hint rides
  TWO lines (see fixes). Clean.
- s4 — the status stamps, 2×2, STACKED (code row, then label, then the family
  pill — see fixes): 200/301/404/500 with their labels and 2xx/3xx/4xx/5xx
  pills. Clean.
- s5 — HTTPS: the padlock (paths, ×2) rides the URL bar; the TLS tunnel tab +
  the deterministic scrambled-byte blocks + بايتات مبهمة; the GET /weather
  chip enters the tunnel and the green arrow leaves to the server; the
  sameDialogue chip. Clean.

## Fixes made during this evidence round (all before the push)
1. EN s3 clipped the one-line methodsHint at 38 u (65 chars > the 960 stage):
   the hint now rides two lines via NEW label keys verbsLine1/verbsLine2
   (additive, AR first, interface + ar + en). AR unchanged in intent.
2. EN s5 clipped the one-line httpsHint the same way: two lines via
   tunnelLine1/tunnelLine2; the tunnel moved down (rect y 120→150, the chip
   sits on its top edge as a tab), the padlock re-tracked to the moved URL
   bar (y 118→134).
3. EN s4 clipped the right-column stamp labels (permanent redirect / server
   stumbled ran past the card): the stamps restacked — code row, label under
   it, family pill last (full 430 u card width for the label).
Every fix re-shot; all 10 re-opened after the final round.

## vt (visual-truth, DW_BASE localhost:3210, 390, AR+EN, steps 1–5)
checks textsize,overlap,clip,stageclip — findings: [] (all 0).

## Laws
tests/ci/http-https-scene.test.mjs — 53 ✓ (wiring, the ≥ 38 u floor on every
sized site, the request/response/verbs/codes truths, the deterministic byte
table, the path padlock, barrel re-exports); wired into test:ci same-commit
(L19), right after http-https-loop.
