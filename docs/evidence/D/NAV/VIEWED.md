# NAV — what w8 viewed (FINISH-LINE §4, ORDERS 01:05 Oct 30)

Owner: w8. Captured live against `bun run dev` @ commit f25312cd
(viewer: headless Chromium via agent-browser). 390×844 = the phone law,
1440×900 = desktop. Every screenshot below was taken after actually
driving the surface (real clicks/typing, no mocks).

## Search — results WHILE typing, on a phone (§4.1)

Driven flow on the phone viewport: home → drawer (menu) → «البحث
والاختصارات» row → palette opens with the input auto-FOCUSED → typed
queries one keystroke set at a time; the list re-filtered on every
fill with no submit step. The input's live DOM carried
`inputmode="search" enterkeyhint="search" autocomplete="off"
autocorrect="off" autocapitalize="none" spellcheck="false"`.

| shot | typed | top results (as rendered) |
|---|---|---|
| search-390/01-typo-ar-persian-yeh.png | «المتغیرات» (Persian ی typo) | **المتغيرات** (concept, rank 1) + 6 of its key terms |
| search-390/02-typo-ar-ta-marbuta.png | «الشبكه» (ة→ه typo) | الشبكات (module) + عنوان IP / عنوان MAC / NAT concepts |
| search-390/03-typo-en-localizaton.png | `localizaton` (dropped i) | **تحديد الموقع / Localization** (rank 1) + its terms |
| search-390/04-typo-en-ip-adress.png | `ip adress` (phrase typo) | **عنوان IP** (rank 1) |
| search-1440/01-typo-en-localizaton.png | same at 1440 | same ranking on desktop |
| search-1440/02-typo-ar-persian-yeh.png | «المتغیرات» at 1440 | **المتغيرات** rank 1 |

Mid-typing check (no shot, read from the DOM): «الموج» →
«الموجِّه مقابل المبدِّل» rank 1 (prefix tier, results while typing).
Result tap-through: tapping «الحزم» in the results navigated to
`/ar/networking/packets`. Full-corpus filter latency canary in
tests/ci/search-nav.test.mjs: 20 passes over 303 values in 51 ms.

## Navigation — ≤ 2 taps from home (§4.2)

- search-390/05-drawer-concept-quicklist-2taps.png — the phone drawer
  now lists every course's concepts as straight links. Measured live:
  **35 rows visible** (45 − 10 phone-hidden, exactly the phone-visible
  census), row height **45 px** (≥ 44 px thumb law).
- Driven 2-tap path: home → menu (tap 1) → «الحركة العكسية» row
  (tap 2) → landed on `/ar/robotics/rb-ik` (h1 «الحركة العكسية»).
  Desktop keeps tab (1) → journey card (2); pinned by law test.

## Deep links — right step, no flash (§4.3)

| shot / check | URL | observed |
|---|---|---|
| deep-link-390/01-ar-rb-ik-step4.png | `/ar/robotics/rb-ik?step=4` | overlay opens on **step 4**: segments 1–3 filled 100 %, segment 4 at 0 %; narration heading «حين يختفي الحل» = rb-ik step 4 title; URL keeps `?step=4` |
| deep-link-1440/01-ar-rb-ik-step4.png | same at 1440 | same — step 4 |
| DOM check | `/ar/robotics/rb-ik?step=99` | clamped to the LAST step (segments 1–4 full, 5 at 0 %) |
| DOM check | `/ar/networking/ports?step=abc` | garbage → step 1, no crash |
| DOM check | `/en/robotics/rb-ik?step=2` | EN route: on step 2 (segments 2–5 empty) |
| DOM check | `/ar/networking/tcp-udp?mode=loop` | loop panel opens |

No-flash is structural: the deep-linked step seeds the player's
INITIAL index (usePlayer `initialStepIndex`), so the first render that
has steps is already on step N — the post-paint `useEffect` seek that
flashed step 1 is deleted (pinned: no `seekStep(initialStep` and no
`useEffect … if (initialStep` in concept-overlay.tsx).

## The crash this lane found and fixed

First live drive of `?step=4` hit the error boundary:
`TypeError: Cannot read properties of undefined (reading 'duration')`
in ConceptOverlay — the deep-linked initial index (3) indexed the
progress memo's accumulator into the still-EMPTY steps array
(the P01 empty-steps window). Fixed in usePlayer
(`Math.min(safeIndex, memoSteps.length)`) and pinned as a law
("usePlayer guards the empty-steps window against a deep-linked
initial index").

## The law test (red → green)

`tests/ci/search-nav.test.mjs`, wired into `test:ci` (append-only,
sanctioned by the 01:05 lane order). RED first — `red-run.log`
(gitignored, quoted here): committed alone in 73c75f1f with 10
failing assertions (`search-match module exists … ✗`, palette
matcher binding ✗, phone input attrs ✗, deep-link module ✗,
`parseStepParam` ✗, overlay post-paint seek ✗, `initialStepIndex` ✗,
dwFilter retirement ✗), exit 1. GREEN after the implementation:
**64 assertions, all ✓** (every concept by its AR name and by its EN
name, all 19 curated misspellings, all 79 derived one-letter typos,
2-tap data + source laws, deep-link grammar + no-flash laws).
Never weakened: the RED assertions are all still present and green.
