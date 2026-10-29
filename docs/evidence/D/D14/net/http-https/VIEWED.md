# VIEWED — http-https L13 phone composition (audited, fixed, re-shot & viewed by g1, 2026-10-29)

10 full-viewport 390×844 PNGs (`w2-https-m-<lang>-s<n>-390.png`, 5 steps × AR/EN)
and 10 zoom crops (`w2-https-m-<lang>-s<n>-zoom-<name>.png`) shot from a fresh
production build (`bun run build`, standalone server on `:3215`) with
`phoneHidden: false` active in `courses/networking/concepts/http-https/meta.yaml`
(no CSS override required). Every PNG and zoom crop was opened one by one with
the Read tool and inspected pixel by pixel before commit (L10, L23). MD5 hashes
are recorded in `MD5SUMS.txt`.

## Defects found during g1 audit and fixed before re-shoot
1. **s1 & s2 (`MBrowser`) URL bar text overlapping traffic dots:** In the
   original `w=300` browser card, `example.com` (`fontSize=38`, `anchor="end"`)
   started at `x+47` and overprinted the yellow (`x+48`) and green (`x+70`)
   traffic dots. Widened `MBrowser` default to `w=340` (`h=162`) and placed the
   three dots at `x+22, x+40, x+58` (`r=5.5`, ending at `x+63.5`), leaving >40 u
   clear space before `example.com` (`w2-https-m-ar-s1-zoom-request-headers.png`,
   `w2-https-m-en-s1-zoom-request-headers.png`).
2. **s1 (`MStepRequest`) header line-height (ORDERS 12:07 L21):** Increased the
   request card height (`200 → 214`, `y=316..530`) and increased the vertical
   spacing of `Host: example.com`, `User-Agent: Firefox`, and `Accept-Language: ar`
   from `36 u` to `42 u` (`y={414 + i * 42}`) so the three header lines never
   touch each other (`w2-https-m-ar-s1-zoom-request-headers.png`,
   `w2-https-m-en-s1-zoom-request-headers.png`).
3. **s2 (`MStepResponse`) `bodyLabel` overprinting the weather card & cloud:**
   Previously `MBrowser` sat at `y=344..512` while `L.bodyLabel` (`الجسم: صفحة الطقس`
   / `body: the weather page`) sat at `y=496`, colliding with the cloud icon and
   overflowing left/right across the `MBrowser` border. Moved `MBrowser` to
   `x=310, y=320, w=340, h=150` (`y=320..470`) and placed `L.bodyLabel` at
   `y=504` cleanly below the browser card (`w2-https-m-ar-s2-zoom-weather-body.png`,
   `w2-https-m-en-s2-zoom-weather-body.png`).
4. **s3 (`MStepMethods`) `DELETE` vs `articles/7` & action glyph:** Placed the
   verb name (`x=v.x-190, y=v.y+18`) and `articles/7` (`x=v.x+190, y=v.y+18`)
   with wide horizontal separation across the `430 u` card, and shifted the
   action glyph box to `y=v.y+104, h=44` below `v.desc` (`y=v.y+70`)
   (`w2-https-m-ar-s3-zoom-verbs-grid.png`, `w2-https-m-en-s3-zoom-verbs-grid.png`).
5. **s4 (`MStepCodes`) family pill overflow:** Previously `4xx خطأ من طرفكم` /
   `4xx your side's error` and `5xx خطأ من الخادم` / `5xx server's error`
   overflowed past the right edge of the `width=300` pill in both AR and EN.
   Widened the family pill to `width=380` (`x=s.x-190`) and centered `s.family`
   at `x=s.x` (`anchor="middle"`) so all four family labels sit completely inside
   their pills with generous margin (`w2-https-m-ar-s4-zoom-family-pills.png`,
   `w2-https-m-en-s4-zoom-family-pills.png`).
6. **s5 (`MStepHttps`) padlock / `GET /weather` chip / `scrambled` border
   overlaps:** Set `showDots={false}` on the s5 `MBrowser` (`x=36, y=120, w=300, h=154`)
   so `MPadlock` (`x=64, y=134`) sits cleanly in the URL bar left of `example.com`
   without traffic dots underneath; moved the `GET /weather` chip to `x=186, y=322`
   below `MBrowser` (`bottom=274`) so it no longer covers the weather cloud; and
   lifted `L.scrambled` (`بايتات مبهمة` / `scrambled bytes`) from `y=314` to
   `y=294` so it sits cleanly inside the TLS tunnel rect (`bottom=330`) clear of
   the dashed violet border (`w2-https-m-ar-s5-zoom-https-tunnel.png`,
   `w2-https-m-en-s5-zoom-https-tunnel.png`).
7. **AR bidi isolation (`http-https-labels.ts`):** Wrapped embedded Latin/path
   tokens in LRI…PDI (`\u2066…\u2069`) across `title`, `resource`, `family2..5`,
   `httpsHint`, `tunnelLine1`, `tunnelLabel`, and `sameDialogue`.

## What the PNGs and zoom crops prove (AR + EN, s1–s5, 390×844 + 360×800 check)
- **s1 (`w2-https-m-ar-s1-390.png`, `w2-https-m-en-s1-390.png` · zooms: `w2-https-m-ar-s1-zoom-request-headers.png`, `w2-https-m-en-s1-zoom-request-headers.png`):**
  Browser card (`example.com` well clear of the 3 traffic dots) connected to the server glyph; below, the request card shows `GET /weather` over `Host: example.com`, `User-Agent: Firefox`, and `Accept-Language: ar` with 42 u vertical line spacing. Zero overlap, zero clipping.
- **s2 (`w2-https-m-ar-s2-390.png`, `w2-https-m-en-s2-390.png` · zooms: `w2-https-m-ar-s2-zoom-weather-body.png`, `w2-https-m-en-s2-zoom-weather-body.png`):**
  Response card (`HTTP/1.1 200 OK` + `Content-Type: text/html` + 3 streaming body bars) above the `MBrowser` weather card, with `الجسم: صفحة الطقس` / `body: the weather page` centered cleanly below the browser border. Zero overlap, zero clipping.
- **s3 (`w2-https-m-ar-s3-390.png`, `w2-https-m-en-s3-390.png` · zooms: `w2-https-m-ar-s3-zoom-verbs-grid.png`, `w2-https-m-en-s3-zoom-verbs-grid.png`):**
  Two-line top hint over the 2×2 verb cards (`GET`, `POST`, `PUT`, `DELETE`). Every verb title clears `articles/7` on the top row, and every description clears the bottom-right action glyph box. Zero overlap, zero clipping.
- **s4 (`w2-https-m-ar-s4-390.png`, `w2-https-m-en-s4-390.png` · zooms: `w2-https-m-ar-s4-zoom-family-pills.png`, `w2-https-m-en-s4-zoom-family-pills.png`):**
  2×2 status stamps (`200`, `301`, `404`, `500`), each stacked with its status label and a `380 u` family pill (`2xx`, `3xx`, `4xx`, `5xx`). All four family labels fit completely inside their pills in both AR and EN. Zero overlap, zero clipping.
- **s5 (`w2-https-m-ar-s5-390.png`, `w2-https-m-en-s5-390.png` · zooms: `w2-https-m-ar-s5-zoom-https-tunnel.png`, `w2-https-m-en-s5-zoom-https-tunnel.png`):**
  Green padlock in the browser URL bar left of `example.com`, weather cloud unobstructed inside the browser, `GET /weather` pill below the browser feeding into the `نفق TLS` / `TLS tunnel` card with deterministic scrambled byte blocks and `بايتات مبهمة` / `scrambled bytes` well inside the dashed border, green arrow to the server, and `HTTPS: الحوار نفسه، مغلقًا` / `HTTPS: the same dialogue, sealed` pill below. Zero overlap, zero clipping.

## Rendered font-size verification (390 px and 360 px viewports)
Measured in-browser via `getBoundingClientRect().height` across every `<svg text>`
on all 5 steps in AR and EN:
- **At 390×844:** minimum rendered SVG text height = **18.00 px** (panel text ≥ 12 px; ≥ 12 px law).
- **At 360×800:** minimum rendered SVG text height = **15.00 px** (panel text ≥ 12 px; ≥ 12 px law).

## Laws
- `tests/ci/http-https-scene.test.mjs` — 73 assertions ✓ (wiring, ≥ 38 u floor across all 25 text sites, s1–s5 teaching truths, LRI…PDI bidi isolation on all 10 AR mixed labels, `MBrowser` URL-vs-dots clearance, s1 42 u header line spacing, s2 `bodyLabel` clearance below `MBrowser`, s3 verb-vs-`articles/7` clearance, s4 380 u family pill containment, s5 padlock/`GET /weather`/`scrambled` containment, `phoneHidden: false` in `meta.yaml` and `manifest.ts`, ≤ 400-line desktop budget, ≤ 160-char line cap).
- `tests/ci/scene-overlap.test.mjs` — 0 overlap or containment findings on `http-https` across all 5 steps in AR and EN.
- `tests/ci/hidden-concepts.test.mjs` — `http-https` un-hidden (`10` phone-hidden concepts remaining; networking phone-visible sequence now `5`: `ports` → `dhcp` → `tcp-udp` → `http-https` → `tls`).
