# FINISH-LINE section A evidence (branch finish/a-label-crossings)

Production standalone build (`bun run build`), Chromium 1243, reduced motion, deviceScaleFactor 1.

## Laws
- `test-ci-run.tsv`: every test:ci law on 185ef25b with exit code and time (laws 1-121 serial, then a fresh build, then the rest in slices). Non-zero rows and what they are:
  - `py-phone-title-card-air` 1: py-dicts s4 AR 360, red on main 351063bf too; fixed by PR #7.
  - `d18-cap-occlusion` 124: the shell timeout (2400 s) under load, not a law verdict; rerun alone (see CLOUD-STATE).
  - `net-label-crossing` 1 and `fl18-net-3widths-label-crossing` 1: networking lessons this branch does not touch; rerun alone (see CLOUD-STATE).
- `laws/rb-label-crossing-full*.txt`: 15 robotics concepts x 1440/390/360 x ar+en, 0 finding rows.
- `laws/fl18-desktop-full-185ef25b.txt`: 45 concepts x 1440 x ar+en, 0 finding rows.
- `laws/fl18-desktop-python-before-fix.txt`, `laws/fl18-desktop-networking.txt`: the 1440 census before the Python fixes (35 python rows, networking 0).
- `laws/forced-defect-*.txt`: rb-ai VLA pill back on the name box -> rb-label-crossing exit 1; py-loops track through the stop letters -> fl18-desktop exit 1.
- `laws/stage-fit-all-python-390-main-red.txt`: the new stage-fit-all law on main, python@390: 162 red rows (py-oop, py-functions, py-sets, py-operators, py-lists, py-files, py-modules).

## Screenshots (looked at, one line each)
The PNGs are not committed: this repo stores PNGs in Git LFS and the LFS host was unreachable from the cloud session, so a commit would carry pointers with no objects. They are in the project files (finish-A/390, finish-A/1440) and can be re-taken from the commit with any 390/1440 browser.
390 (AR + EN):
- rb-safety s1: fenced arm on the floor, badges clear of the fence. s4: joint badge 1 above the warning ring, badge 2 between the rings, chips on top.
- rb-ai s4: model name and the VLA pill separated inside the card.
- py-loops s1/s4, py-conditions s4, py-dicts s2, py-files s3: code line + variables table on the stage, panel text below.
- rb-slam s4 (c5ae87d3): whole map and drifted outline on the sheet. s5 AR 390 / EN 360: title, the 3-cell table beside the map, whole map in the first view.
1440 (AR + EN):
- rb-safety s1/s2: arm on its pedestal ON the floor line, inside the fence / under the green collaboration arc (main drew it below the floor). s4: badges off the rings, legend chips under the arm's warning ring, title block clear.
- py-loops s1 wire stops at each bead; s2 bound line ends above "the bound is excluded"; s3 lamp name under the return arc; s4 track between the stops.
- py-conditions s2 grade cell holds its name and the stamped value; s4 ruler lanes stop at the code rows.
- py-dicts s2 jump line lands on the drawer edge; py-files s3 file lines below the fold, returns right of the routes; py-exceptions s4 error-lane label below the lane; py-libraries s5 check outside the verdict pill.
