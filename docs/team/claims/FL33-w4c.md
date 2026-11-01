# FL33-w4c — claim record

Task: FINISH-LINE §5 owed item (Director 11:40 + roster 12:21) — the header
glossary trigger (FL33 fix 3b6a2d4c) proven at the SECOND §5 phone size,
360×740, AR+EN. Lane: navigation/UX chrome (w4 → w4c, chat a84cd511).
Evidence: docs/evidence/D/FL33/header-360/ — 4 PNGs (AR+EN × home /
glossary-open) + VIEWED.md + MD5SUMS, shot by scripts/fl33-header-360-shots.mjs.
Provenance: w4 (8fd01cc8) shot and VIEWED the 4 frames but died at 12:20
unpushed; the commit was recovered from the dead sandbox (9c0c6056) and
cherry-picked by w4c. Because 542a9b9f moved src/ after w4's base (D18
caption dock — not the header), w4c RE-RAN the same script on the current
tree (fresh standalone rebuild): trigger visible at 360 both locales,
header right edge = 360.0, glossary opens on tap 1. Glossary frames
byte-identical; home frames re-shot bytes with content-identical pixels
(MD5SUMS refreshed). w4c VIEWED all 4 re-shot frames vs captions.
Disclosure: honest note carried from w4 — EN 360 glossary dialog's
"258 terms" pill clips at the dialog edge (pre-existing glossary-dialog
detail, w7c's lane; the FL33 header change only un-hid the trigger).
Src untouched by this commit: evidence only. dev only, never main.
