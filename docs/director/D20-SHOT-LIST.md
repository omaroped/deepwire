# D20 — Shot list (production table for the walkthrough take)

> Companion to `docs/director/D20-WALKTHROUGH-SCRIPT.md`. Spec: DIRECTOR.md §9 D20 —
> 2–3 min WebM (local, no external service, §10), one concept per course, AR, 390 viewport.
> Viewport for EVERY shot: 390×844, DPR 2, locale ar, light theme, portrait.

## Capture rig

- Browser: chromium, headless capture via Playwright `video: on` (VP9 WebM out, local file).
- Build: prefer the standalone production build (pixel-clean, no dev overlay — the w5c
  evidence convention); fallback: dev server, and the dev indicator visibility is
  disclosed in VIEWED.
- One browser context for the whole take (cookies/PWA state continuous); fresh context
  per attempt.
- `?step=N` deep links are BORN PAUSED (stepT = 0) — deterministic first frame; use them
  only as rehearsal targets, on camera navigate by taps so the two-tap claim shows.
- RTL: the whole chrome is AR-first; the progress bar's step-1 fill anchors RIGHT (the
  L77-pinned chrome) — expected in-frame, do not "fix" it.

## Shots

| # | Time | Route (rehearsal entry) | Actions on camera | Must be visible (acceptance) | Fail-safe |
|---|------|--------------------------|-------------------|------------------------------|-----------|
| S1 | 0:00–0:22 | `/ar` | 3 s idle on home; tap search; type «شبكات» char-by-char; clear | 3 course cards (الشبكات/الروبوتات/بايثون); search results narrow live while typing | If search overlay hides the cards, re-attempt with shorter query |
| S2 | 0:22–1:02 | `/ar/networking/dns` (rehearsal `?step=2`) | 2 taps: course card → concept card; `التالي` to step 2; ~10 s play; `السابق` then `التالي` | panel «٣ ← ٢ ← ١» Arabic-Indic, ← pointing LEFT, ١ rightmost; stage rows ١/٢; progress: step-1 segment filled, RIGHT-anchored | If animation stutters, hold on the paused step-2 frame 4 s longer; the readout is the teaching, the motion is a bonus |
| S3 | 1:02–1:47 | `/ar/robotics/rb-see-think-act` | home → 2 taps; 8 s loop; drag target to a new corner; release; 12 s hold on re-plan + drive; one more short drag | the robot visibly re-targets and drives after release; See/Think/Act captions in AR; the drag obeys the finger | If touch-drag is flaky in the rig, use mouse-drag; disclose input method in VIEWED |
| S4 | 1:47–2:22 | `/ar/python/py-variables` (rehearsal `?step=5`) | home → 2 taps; `التالي` taps to the live-table step; tap x/y steppers; hold on the result | running code line with the bar on the running statement; live vars table rows x, y update on tap; x+y readout matches the table | If the table falls below the fold at rest, scroll once inside the stage band and disclose; the table IS the shot |
| S5 | 2:22–2:50 | continue to py-variables quiz | advance to the end; deliberately tap a wrong answer; 4 s hold on the explanation; tap the correct one; 3 s on home/course grid | wrong answer shows an inline explanation (why it is wrong); correct answer accepted; final frame returns to the courses | If the quiz flow needs an extra tap to reveal the explanation, take it — hold on the explanation regardless |

## Compliance + evidence plan

- §10: fully local capture, no external CDN/font/service in the frame; WebM committed to
  the repo (target ≤ budgets.json file caps — check before add; if over, re-encode VP9
  CRF down, disclose the re-encode).
- Evidence dir `docs/evidence/D/D20/`: final `walkthrough-390-ar.webm` + `MD5SUMS.txt`
  + `VIEWED.md` (every segment opened, literal per-frame lines, chrome strings quoted
  from the pixels — the ORDERS 22:30 rule) + takes log (attempts per shot).
- Process after the take: REPORTS entry + `docs/team/claims/D20-w0b.md`; FINISH-LINE 145
  and the D20 status cell tick ONLY when recording + release notes both exist and the
  Director reviews (the row: "file exists; I review").
- Deliberately out of scope for the take: keyboard/SR demo and dark mode (claims live in
  the notes, not provable in 3 min of portrait video) — disclosed here so their absence
  on camera is a decision, not an omission.
