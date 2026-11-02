# D15-line — py-conditions VIEWED (w1i)

The census oracle for this concept: s1 line `if score >= 90:` + table
score=95 (fresh) · s2 `grade = "ممتاز"` + score=95, grade="ممتاز" (fresh)
· s3 `grade = "جيد"` + score=85, grade="جيد" (fresh) · s4
`badge = "نجم"` + logged_in=True, score=95, badge="نجم" (fresh) · s5
`label = "ناجح" if score >= 60 else "راسب"` + score=72, label="ناجح"
(fresh). Census run twice on this tip: born RED 20/20 rows
(before/rows-red.json — every 390 state, line + vars, AR and EN alike;
desktop was already green from the earlier D15 adoption rounds) → GREEN
0 after the fix (`PY_CODE_LINE_ONLY=py-conditions`, 0 rows on the final
build, exit 0). The phone-only round stays on the D14-py 390×680 canvas
(w7c's FL52 redraw has not reached py-conditions yet — canvas + bounds
law untouched). Desktop files untouched (git diff empty on
py-conditions-scene.tsx / -ternary.tsx; the 1440 after-frame shows the
accepted desktop treatment unchanged).

## Frames opened personally (14, one line each — read against the step's caption)

### before (the born-RED 390 states; the failing-state shots the census itself took)

- before/py-conditions-s1-ar-390 — the lamp question «score >= 90» with
  the fork arms below; NO code panel, NO bar, NO variables table
  anywhere on the stage.
- before/py-conditions-s3-en-390 — "the chain of checks" gates with the
  X valve on the if row; no bar, no table.
- before/py-conditions-s5-ar-390 — the wrapped 2-row ternary island
  «label = "ناجح" / if score >= 60 else "راسب»" above the relay; no
  panel, no bar, no table.

### after (the fix on the 390×680 canvas; all 10 read)

- after/py-conditions-s1-ar-390 — panel `score = 95` / `if score >= 90:`
  with the bar ON the if row, top-left; «المتغيرات» beside it: score 95
  with the green fresh edge; the lamp (green bulb + «score >= 90» face)
  and the junction below — the whole at-rest crop clean, no clipping.
- after/py-conditions-s1-en-390 — same in EN: bar on `if score >= 90:`,
  variables score 95 (fresh), hint "the question fork: the lamp is
  evaluated — true or false?".
- after/py-conditions-s2-ar-390 — the full 5-row program in the panel
  (score = 95 / if score >= 90: / grade = "ممتاز" / else : / grade =
  "جيد"), the bar ON `grade = "ممتاز"`, the else rows dimmed; table
  right: score 95 and grade "ممتاز" (fresh edge); the red leap ribbon
  leaves the panel toward the grade cell below the crop.
- after/py-conditions-s2-en-390 — same in EN: bar on the taken body
  `grade = "ممتاز"`, variables score 95 / grade "ممتاز" (fresh), hint
  "two branches, no third: one indented block runs, the other is leapt
  over".
- after/py-conditions-s3-ar-390 — table top-left: score 85, grade "جيد"
  (fresh edge); gate 1 dimmed with the red X on `if score >= 90:`,
  gate 2's green glow entering the crop; the accepted panel (bar on
  `grade = "جيد"`) sits below the at-rest crop — its bar is machine-read
  by the census in both samples and shown whole in the 1440 frame.
- after/py-conditions-s3-en-390 — same in EN: variables score 85 /
  grade "جيد" (fresh), gate 1 rejected with the cross, hint "the chain
  of checks: if, elif, else — the first fails, the second passes".
- after/py-conditions-s4-ar-390 — the indented nested program in the
  panel (if logged_in: / if score >= 90: / badge = "نجم" / else : /
  badge = "لا شيء"), the bar ON `badge = "نجم"` (the dive settles on
  the badge row); table right: logged_in True, score 95, badge "نجم"
  (fresh edge); the ladder rows + «الإزاحة» ruler below.
- after/py-conditions-s4-en-390 — same in EN: bar on `badge = "نجم"`,
  variables logged_in True / score 95 / badge "نجم" (fresh), hint "a
  condition within a condition: deeper indentation opens a deeper
  block".
- after/py-conditions-s5-ar-390 — FULL-width panel: `score = 72` then
  the WHOLE ternary in ONE row `label = "ناجح" if score >= 60 else
  "راسب"` with the bar ON it (the old wrapped 2-row island retired —
  the statement is one line of Python and the bar needs the whole
  line); table below: score 72, label "ناجح" (fresh edge); the lamp
  enters at the crop edge.
- after/py-conditions-s5-en-390 — same in EN: bar on the whole ternary
  row, variables score 72 / label "ناجح" (fresh), hint "choosing in one
  line: label = \"pass\" if score >= 60 else \"fail\"".

### after at 1440 (desktop spot-check)

- after/py-conditions-s2-ar-1440 — the accepted desktop treatment
  unchanged: numbered 5-row panel with the bar on `grade = "ممتاز"`,
  the grade cell docked with the stamp, table score 95 / grade
  "ممتاز" (fresh), the leap ribbon and both branch chips — desktop
  files untouched this round.
