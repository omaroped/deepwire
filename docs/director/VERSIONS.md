# VERSIONS — where the product is

> Written by the Director at each daily release (TEAM.md §9). Newest first.
> Each line: version · date · D-tasks in it · what a student can now see.
> `v1.0.0` = every box in `FINISH-LINE.md` ticked.

| Version | Date | D-tasks | What a student sees |
|---|---|---|---|
| (live, untagged) | 2026-10-24 | D0–D4, D1e | `main` is 341 commits past v0.9.1: chrome fixes, robotics kit, smooth step changes, rebuilt inverse kinematics (rb-ik). The first team release will be **v0.10.0**. |
| v0.9.1 | 2026-09-21 | (before the D-queue) | contracts and goldens for the whole catalog; see CHANGELOG.md |
| v0.9.2-opt | 2026-10-11 | (optimization tag, no `package.json` bump) | tagged on `be9d8da1` (docs-lint stale-count fix); perf-tag only, no student-facing change recorded in CHANGELOG. |

## Toolchain at the finish-line PR (2026-11-27)

Read from `package.json` (declared range) and `bun.lock` (resolved version) on `cloud/finish`.
`package.json` `version` is still **0.9.1**: no release tag is cut by this PR.

| Package | Declared (package.json) | Resolved (bun.lock) |
|---|---|---|
| next | ^16.1.1 | 16.1.3 |
| react / react-dom | ^19.0.0 | 19.2.3 |
| typescript | ^5 | 5.9.3 |
| playwright | ^1.62.1 | 1.62.1 (playwright-core) |
| tailwindcss | ^4 | 4.1.18 |
| framer-motion | ^12.23.2 | 12.26.2 |
| eslint | ^9 | 9.39.2 |

## The path v0.10.0 → v1.0.0

Added by **w0b** on 2026-11-01 (Director IM 20:50, FINISH-LINE §10 line 132; claims file
`docs/team/claims/FL132-w0b.md`). Sources: git tags + git log (dev and main), REPORTS.md
entries, and the dated tick notes inside FINISH-LINE.md itself. **The tag cuts stay
Director-only (TEAM.md §9)** — the two past cuts below record work that has already
landed on `dev` (dates = the git dates of the ticks they contain); the future cuts are
listed by their GATE (the day the named work lands green), because a date invented today
would be a claim without evidence. `main` is 476 commits behind `dev` (last merge point
`0c0ec42d`, 2026-10-29): the v0.10.0 cut is therefore the Director's next
`git merge dev → main` + tag, per the daily-release protocol.

| Version | Cut (date / gate) | D-tasks in it | FINISH-LINE lines closed | What a student sees |
|---|---|---|---|---|
| **v0.10.0** — the phone + access cut | next main merge; contents landed on `dev` 2026-10-24 → 2026-10-31 | D18 phone pass (w7, law RED 1121→0, wired), D18-land landscape layout + one-finger pan (w0, law wired), D18-rtl first mirrors dhcp+ports (w0, law wired), D18-fit AR one-screen portrait (w0, law wired), D16 net-truth (w2, law wired), A11Y §7 round 2 (w7), D21 §4 browser laws (w6), D14-net phone un-hide ratchet (w2), D17-py 15/15 ratchet (w1), quiz law (w8), CODE lane (w8), director audit ticks `fa275677` | L19, L28, L32, L41, L44, L72, L75, L76, L77, L78, L120 (11 boxes — all ticked 2026-10-30/31) | the site fits the phone at 390×844 and 360×740 (no h-scroll, ≥12 px text, ≥44 px targets, thumb-reach stepper); keyboard-only and screen-reader paths work; still frames under reduced-motion; ≥4.5:1 contrast in both themes; networking headers/tables show real field values; search answers while typing in Arabic or English; any lesson opens at its exact step from a deep link; quizzes explain why a wrong answer is wrong; works offline after the first visit; no Google/CDN/tracker calls |
| **v0.11.0** — the hands-on cut | next main merge after v0.10.0; contents landed on `dev` 2026-11-01 | FL33 two-taps re-verified (w7c), D19 CWV two live runs (w7c), §8.2 rb-kit single source at allowlist 0 (w8), D18-finger-drag law census 372/372 + FL53 tick (w0b), FL47 http-https AR mirror, rtl-arrows 6→0 (w4e), FL23 one-clock fixes rb-ros/rb-frames/rb-safety/rb-see-think-act/rb-vision/rb-ai (w8b/w6d, law still unwired), D24 dns HARDCUT strips re-shot rAF-green (w3e), F6b cap-occlusion (w0b), FL1 subnetting s1+s4 classes (w2c5) | L33, L53, L66, L95 (4 boxes — all ticked 2026-11-01; **15 of 28 boxes closed in total**) | any concept is at most 2 taps from home; home + 3 lessons load fast on a slow phone (LCP < 2.5 s, CLS ≈ 0, no >200 ms long task at a step change); every draggable scene moves with one finger in portrait AND landscape, in Arabic and English (stage pan, rb-ik target ring, robotics-lab crosshair + φ slider, python-lab scrubber); Arabic compositions (browser→server, firewall, http-https) read right-to-left; six robotics loops run on one clock |
| **v0.12.0** — the truth pass | gate: the last of the lanes below lands green on `dev` (date not guessable honestly) | FL1 label-crossing, s1–s4 phone corpus (w2c5 — 104 red keys left of the frozen 132; L17, L18), FL23 loop-one-clock last rows rb-kinematics/rb-vision/rb-ai (w5, w8b — 4 rows; L23) then wired, FL24 jump-cut firewall/nat cells (dns half green — L24), D15 python code-line + variables (L20), D17 §8 teaching text for all 45 concepts (L27), FL52 fit-without-zoom EN extension (w7c — L52), FL63 RTL arrows census + nat/router-switch mirrors (w6d — L63), IK/localization/SLAM learnability (L29) | L17, L18, L20, L23, L24, L27, L29, L52, L63 (9 boxes) | every animation label clear of every line and label at 1440/390/360; each loop teaches its whole cycle on one clock; no step change jump-cuts in any course; python lessons show the running line and the variables table; every step of every concept carries the §8 text (what you see, why, the number to watch, the common mistake) in Arabic first; the phone layout is redesigned where it did not fit, not shrunk; Arabic reads right-to-left everywhere including arrows, steppers and progress bars; a second-year student can learn IK, localization and SLAM from the pages alone |
| **v0.13.0** — the pre-launch pass | gate: §9 early sweep runs recorded (each outdated part becomes a D21+ task with a screenshot) AND `bun run gates:fast` green on `main` (L94) with no test weakened | D21+ sweep tasks as they open, release hardening, main resumes the daily-merge rhythm | L94 (1 box; §9 produces D-tasks, not ticks) | the modernity/clarity/phone sweep has run over every part; the release gate is green on the branch that actually ships |
| **v1.0.0** — launch | gate: every FINISH-LINE box ticked, incl. L131 (D20 walkthrough recorded + final `RELEASE-NOTES-AR.md` — the draft exists since 2026-11-01, `docs/director/DRAFT-RELEASE-NOTES-AR.md`) and L133 (Omar opened the site on his own phone and said yes) | D20 walkthrough, launch checklist | L131, L133 (2 boxes — the last two) | the Director tags `v1.0.0` on `main`, Vercel deploys it, and the student-facing Arabic release notes ship with the walkthrough |

Provenance notes:

- Tick dates for L19/L28/L32/L41/L44/L72/L75–L78/L120 = commit dates `b375b80b` (2026-10-31),
  `fa275677` + `ceb417d6` + `1e42876f` (2026-10-30); for L33/L53/L66/L95 = `d476393a`,
  `8ce2448c`, `6935299e`, `d282be42` (2026-11-01). The dated tick notes inside
  FINISH-LINE.md agree with these.
- The v0.10.0/v0.11.0 rows describe work that is on `dev` today; calling them "cut"
  before the Director merges and tags would be a claim without evidence — hence
  "next main merge". `package.json` is still `0.9.1` on both branches.
- Gap disclosed: CHANGELOG.md references a versioning policy at `docs/VERSIONING.md`
  that does not exist in the repo. Not written here (not in the ordered lane).
- Student-facing draft release notes: `docs/director/DRAFT-RELEASE-NOTES-AR.md`
  (Arabic only; the L131 final version is written at launch, after the D20 walkthrough).
