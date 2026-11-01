# VIEWED — rb-kinematics goldens (RB5-w5, ORDERS 15:00 round 2)

The 15:00 verdict: the guided goldens baked mid-reveal states (the matrix's
pinned stepT 0.5) that contradict the captions they sit under. Checked
frame-by-frame against each step's caption; the settled state (stepT 1) is
what the captions teach, so the matrix was re-pinned for this concept
(`GUIDED_TS_OVERRIDES = { "rb-kinematics": [1] }` in scripts/visual-matrix.mjs
— the flag route is refused by the matrix by design) and the 24 guided frames
re-captured under the restored pin (node v24.21.0, fingerprint 0/6;
standalone build fresh, 40/40 ok, 0 errors). Loop frames keep the pinned
mid-cycle fractions — loop mode's contract is the cycle itself (D14), and
the 15:00 order scoped the re-baseline to the guided set.

Per-frame verdicts (en/paper read at 100%; ar/terminal mirror the same
states — the scenes are locale/theme-parameterised, not separate layouts):

- guided-0 (Meet — static, no stepT): matches its caption ("the arm is a
  chain: link, joint, link…" / «الذراع سلسلة تتناوب فيها وصلة صلبة ومفصل…»).
  The base + three links + gripper all render; no reveal to settle. VERDICT:
  unchanged truth at either fraction.
- guided-1 (DOF count): the OLD frame froze the counter mid-count (٢) under
  the caption "…three arcs, so three DOF" («ثلاثة أقواس بزوايا 42° و52°
  و−38°» / "arcs at 42°, 52° and −38°"). SETTLED: the counter reads ٣ with
  the green check, and the three arc labels read 42° / 52° / −38° —
  digit-for-digit with the caption. VERDICT: fixed by the settle.
- guided-2 (FK): the caption gives the pose from 22°/36°/18° → the gripper
  at (0.63, 0.67) m. The settled frame carries the final pose + the metre
  readouts; the mid-flight frame was mid-motion. VERDICT: fixed by the
  settle.
- guided-3 (Chain/accumulation): the caption ends at the gripper settled at
  (0.37, 0.82) m with the terms accumulated. The settled frame shows the
  final accumulation. VERDICT: fixed by the settle.
- guided-4 (Workspace/reach): the caption ends at the 0.99 m ring with the
  in/out points judged. The settled frame draws the whole ring + both
  verdict points. VERDICT: fixed by the settle.
- guided-5 (Why six — the flagged frame): the OLD frame lit only x, y, R, P
  (4 of 6), left z and Y faded, and the DOF counter's digit was a BLANK ring
  under "3 → 6" — read against "position needs three numbers, orientation
  three more — six suffice". SETTLED: **all six chips lit** (x, y, z green;
  R, P, Y violet), the counter stamped **٦** under "3 → 6", and the verdict
  chip "six joints give position and orientation" + green check visible.
  VERDICT: fixed by the settle — the frame now matches its caption.
  (Observation, disclosed: the counter's digit renders in the scene's
  Arabic-Indic style in both locales — the scene's accepted bilingual digit
  treatment, unchanged by this round; the "3 → 6" bracket label is Latin.)

No scene bytes changed in this round — the scenes' settled states were
already the captions' truth; only the capture fraction moved. Evidence:
tests/visual/reports/capture-goldens-*.json (the 15:00-round run),
docs/evidence/D/RB5/pixel-identity-triage-round2.txt (the triage vs HEAD:
the guided deltas = this re-baseline + the round-1 stale refresh; the loop
deltas = the round-1 stale refresh only — loops are pixel-stable across
rounds). S104: exactly complete (45/45). Dev only, never main.
