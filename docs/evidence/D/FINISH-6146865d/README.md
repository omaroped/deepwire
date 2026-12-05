# FINISH-6146865d: four gates on the PR #12 head, rebased on main 19d80e47

Tree: finish/a-label-crossings at 6146865d, rebased on main 19d80e47 (PRs #7, #11, #13 and #8 merged). The PR merges with a merge commit, so the merge commit's tree is this tree plus this evidence folder.

| gate | exit |
|---|---|
| typecheck | 0 |
| lint | 0 (0 errors) |
| scan-smil | 0 |
| test:lazy | 0 |
| test:ci | 262 of 262 laws exit 0 (gates.tsv) |
| gates:ci | 0 (gates-ci-tail.txt) |

How it ran: production standalone build, DW_CHROME = chromium-1243. Laws 1-121 ran serially before the build, because some of them regenerate src samples. The rest ran in two parallel slices. stage-fit-all and d18-cap-occlusion each went past the 40-minute per-law cap when they ran beside other laws, with no failing row when stopped. Both reran with no cap and exit 0; those are the rows marked "solo, no cap". gates:ci ran in a clean second worktree at the same SHA.

stage-fit-all: 0 red rows, 904/904 states judged (stage-fit-all.txt).
