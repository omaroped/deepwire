# D15 py C (d15c) evidence

Law: `bun tests/ci/py-d15c-panel.test.mjs` (py-code-line census scoped to py-modules, py-libraries, py-files, py-exceptions, py-oop).
Final run (`law-final.txt`): only py-libraries s1 @390 is red (4 rows: line + vars, AR + EN). `law-after-files-oop.txt` is the earlier run.

Viewed frames (2x DPR 390x844, AR + EN, taken on the dev server):
- py-files: s2 EN, s3 AR, s4 AR, s5 EN. Highlight and values match the caption and the code line.
- py-oop: s1 EN, s2 EN (overlap found and fixed), s3 AR, s5 AR.
- py-libraries: s4 AR (hint lane is tight and the third variables row is below the bounded stage frame).
- 1440: py-oop s3 EN viewed (shared PyCodePanel + PyVarsTable). py-modules s3 captured.

Known gap: py-libraries s1 phone is a compact 390x230 scene pinned by tests/ci/py-libraries-s1-stage.test.mjs; a panel plus a table at 16 u does not fit without removing that law's geometry.
