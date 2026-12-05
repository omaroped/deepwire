# FINISH-d1cc8733: section A laws on the rebased tree

Tree: finish/a-label-crossings rebased on main 35bfdcf5 (after PR #11 phone sweep and PR #7). The src tip is d1cc8733. Production standalone build, DW_CHROME = chromium-1243.

| law | exit | rows | log |
|---|---|---|---|
| stage-fit-all (390x844 + 360x740, AR+EN, every concept and step) | 0 | 0 red, 904/904 states judged | stage-fit-all.txt |
| rb-label-crossing (15 robotics concepts, 1440/390/360, AR+EN) | 0 | 0 | rb-label-crossing.txt |
| fl18-desktop-label-crossing (45 concepts, 1440, AR+EN) | 0 | 0 | fl18-desktop-label-crossing.txt |

The forced-defect runs (exit 1) are in ../FINISH-185ef25b/laws/: forced-defect-rb-label-crossing.txt and forced-defect-fl18-desktop.txt. stage-fit-all-python-390-main-red.txt is stage-fit-all exiting 1 on main 351063bf, which still had the real overflow.

The 390 and 1440 screenshots are not committed, because the LFS host is blocked from the cloud. They are in the project files under finish-A/390 and finish-A/1440.
