# RAW-SOURCES — untracked upload/ provenance manifest (Q9.2, W2-b)

The files below remain in the **local working tree only** — they were removed
from the git index (`git rm -r --cached upload/`) and are covered by the
`upload/` rule in `.gitignore`, so fresh clones no longer materialize them.
Every one of them is provenance: its *content* already lives in tracked,
derived artifacts, listed per row. Nothing in `src/`, the build, or the
content pipeline reads these paths at runtime.

Do **not** re-add them to the index. If a raw source must return to the repo,
it must first be re-ingested into its derived home and this table updated.

| raw file (in `upload/`, on disk only) | type | content lives now |
|---|---|---|
| `DEEPWIRE-AGENT-PROMPT.md` | prompt / constitution source | distilled into `docs/plan/DEEPWIRE-1000.md` + `docs/plan/PROGRESS.md` ledger; stable rules live in `src/content/ledger-snapshot.ts` (pointer text only — see `public/ledger/LAWS.md`) |
| `DEEPWIRE-ARABIC-PLATFORM-PLAN.md` | plan source | same distillation target as above (`docs/plan/*`); referenced by name only in `ledger-snapshot.ts` |
| `DEEPWIRE-MASTER-PLAN.md` | plan source | same distillation target as above (`docs/plan/*`) |
| `Pasted Content_1789808910085.txt` | pasted transcript | superseded content ingested during the drones-course build (Q7.4 / opt-w8); see `courses/drones/course.yaml` |
| `Pasted Content_1789829368385.txt` | pasted transcript | superseded content ingested during the drones-course build (Q7.4 / opt-w8); see `courses/drones/course.yaml` |
| `drone-course-extracted/…p2.md` | Arabic course transcript (aero-dynamics) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); quote receipts for governed facts resolve against the on-disk corpus via `scripts/verify-sources.mjs` |
| `drone-course-extracted/…p2 1.md` | Arabic course transcript (aero-dynamics duplicate) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8) |
| `drone-course-extracted/…p3.md` | Arabic course transcript (electronics + motion system) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); facts receipt corpus (as p2) |
| `drone-course-extracted/…p4.md` | Arabic course transcript (electric power system) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); facts receipt corpus |
| `drone-course-extracted/…p5.md` | Arabic course transcript (control system) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); facts receipt corpus |
| `drone-course-extracted/…p6.md` | Arabic course transcript (comms + ground station) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); facts receipt corpus |
| `drone-course-extracted/…p7.md` | Arabic course transcript (course summary) | ingested into `courses/drones/` yaml (Q7.4 / opt-w8); facts receipt corpus |

Transcript filenames carry the full Arabic titles (they are long; only the
trailing `pN` discriminator is shown above). Original zip source:
`upload/كورس الطائرات المسيرة.zip` (untracked earlier in Q9.2, still on disk).

## Known follow-up (master's call)

`scripts/verify-sources.mjs` (wired into `gates:ci` via `gates:fast`) reads
`upload/drone-course-extracted/` from disk to resolve the 13 quote-backed
receipts in `facts/facts.json`. Locally this keeps working (files stay on
disk); **on a fresh clone the corpus is absent**, so that gate needs either a
vendored corpus copy under a tracked path or the receipts re-anchored to
`courses/drones/` — decision deliberately left to master, out of W2-b scope.
