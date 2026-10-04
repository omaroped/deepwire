# Repo diet — Q9.1 + Q9.2 (pack 327 MB → target)

- **Task:** W10-P10.1-A · Wave 10 deploy hardening
- **Agent:** A (read-only git analysis + policy prep; NO git write commands run)
- **Status:** READY-FOR-STAGING (orchestrator executes `git rm --cached`) + NEEDS-OMAR (§5 history rewrite, force-push decision)
- **Scope guard:** `git rm --cached` only ever removes files from the **index** — working-tree files stay on disk. No `git build`, no servers, no history rewrite was run here.

---

## 1. Census (measured 2026-10-04, all read-only)

### 1.1 Headline numbers

| metric | value |
|---|---|
| `git count-objects -vH` size-pack | **327.53 MiB** (11,638 in-pack objects; task brief said 294 MB — grew ~33 MB since) |
| tracked files (tip) | 6,198 |
| tip tree size (`du -cb` of `git ls-files`) | **400 MB** |
| largest binary classes at tip | png 4,126 f / 105 MB · webm 40 f / 26 MB · wasm 8.3 MB · zip 2.4 MB |
| woff2 / woff / pdf / mp4 / jpg tracked at tip | **0 files** (LFS rules for them are pure future-proofing) |

### 1.2 Per-directory tracked totals (tip)

| dir | files | bytes | note |
|---|---|---|---|
| `tests/visual/goldens/` | 2,232 | **125 MB** | 62 concepts × 36 frames; largest single golden 153 KB |
| `docs/evidence/` | 849 | **112 MB** | `sheets/` 291 f / 41.9 MB is the canonical home; older per-wave dirs (Q5.4 12.4 MB, Q4.7 10.5 MB, Q4.6 9.5 MB, Q3.2 6.9 MB, Q4.8 6.3 MB…) hold the rest |
| `tests/visual/.det-w1/` + `.det-w4/` | 1,104 | **67.4 MB** | one-time determinism-proof captures (commit `ad46bf0`, Sep 21). **Zero references** in scripts/docs/tests → §3 optional untrack |
| `tests/visual/reports/` + `sheets/` | 247 | 20.6 MB | actively written by capture scripts; `reports/floor1..5.json` referenced by `noise-floor.json` → followup only (§3) |
| `docs/qa/` | 56 | 38 MB | 4 big q57 sheets (13.1 MB) + motion-review before/after webms (~918 KB each) |
| `public/` | 61 | 26 MB | pyodide wasm 8.6 MB + stdlib 2.4 MB, monaco workers 7.0+6.7+2.4 MB — vendored, single-version, **never LFS** |
| `upload/` | 14 | 4.0 MB | see §2 |
| `courses/` | 190 | 865 KB | text YAML — fine, keep |
| `public/brand/` | 5 | 112 KB | favicon/og icons — fine, keep |
| `src/` | 583 | 5.0 MB | code — fine |

### 1.3 History by top-level dir (all blobs ever)

`tests/` 216.6 MB · `docs/` 191.4 MB · `public/` 35.4 MB · `src/` 17.0 MB · `worklog.md` 13.1 MB · `upload/` 11.8 MB. The pack bloat driver is **golden/evidence churn**: every re-certification commit adds ~125 MB of new PNG blobs while the superseded versions stay in history forever. Dedup note: `docs/evidence/sheets/*` and `docs/evidence/Q4.7/sheets/*` share identical blob hashes (verified `d0721b6e…`), so cross-path duplication costs nothing in the pack.

---

## 2. Q9.2 — `upload/` raw vs manifest split

`upload/` tracked today = 14 files / 4.0 MB. Classification:

| class | files | decision |
|---|---|---|
| **RAW source** | `upload/ChatGPT Image Sep 4, 2026, 02_12_21 PM.png` (2.68 MB) | **untrack** (stays on disk) |
| **RAW source** | `upload/كورس الطائرات المسيرة.zip` (51 KB — already extracted into the tracked corpus MDs) | **untrack** (stays on disk) |
| **MANIFEST (keep)** | `upload/DEEPWIRE-AGENT-PROMPT.md` (6 KB) — constitution, referenced from `src/content/ledger-snapshot.ts` | keep tracked |
| **MANIFEST (keep)** | `upload/DEEPWIRE-ARABIC-PLATFORM-PLAN.md` (738 KB) · `upload/DEEPWIRE-MASTER-PLAN.md` (293 KB) | keep tracked |
| **MANIFEST (keep)** | `upload/Pasted Content_1789808910085.txt` (53 KB) · `upload/Pasted Content_1789829368385.txt` (148 KB) | keep tracked |
| **MANIFEST/SOURCE (keep — CI-critical)** | `upload/drone-course-extracted/*.md` (7 files, ~180 KB) — `scripts/verify-sources.mjs` reads this corpus in `gates:ci`; untracking would break CI | keep tracked |
| already untracked+ignored | `upload/workspace-deepwire-extracted/` (contains `.env` — confirmed NOT tracked ✓), `upload/peers/` (capture scratch), `upload/standalone-*.log` | no action |

### 2.1 Exact orchestrator commands

```bash
# primary (Q9.2 mandate — 2 paths, ~2.7 MB tip):
git rm --cached --ignore-unmatch --pathspec-from-file=docs/plan/q92-rm-cached.txt

# recommended follow-up (§3 — 1,104 paths, 67.4 MB tip):
git rm -r --cached --ignore-unmatch --pathspec-from-file=docs/plan/q92-rm-cached-optional.txt
```

Pathspec files ship in-repo (`docs/plan/q92-rm-cached.txt`, `…-optional.txt` — no comments inside, they are raw pathspecs). `.gitignore` gains the `upload/*.png|jpg|jpeg|webm|mp4|pdf|zip|7z|tar|tar.gz` + `upload/raw/` block (Q9.2 header comment) so the raw files never come back.

### 2.2 What this does and does NOT do

- ✓ future clones stop materializing the raws; churn on `upload/` stops
- ✗ pack size **unchanged** until the §5 history rewrite (blobs remain reachable from history)
- ✓ working tree untouched — both files remain on disk for local reference

---

## 3. Optional extras (recommended, orchestrator's call)

1. **`tests/visual/.det-w1/` + `.det-w4/`** (67.4 MB tip): one-time S111/S105 determinism-triage captures, last touched in `ad46bf0`, zero refs in `scripts/ src/ tests/ package.json .github`. The triage conclusion lives in the commit message; frames are superseded by `goldens/`. Untrack via the `-optional` pathspec file above. (History rewrite drops them entirely — §5 step 0.)
2. **`tests/visual/reports/`** (185 timestamped `capture-current-*.json`, ~7 MB): same "routine runs rotate locally" class as `tests/audit/reports/*` (ADR-0001) — but `noise-floor.json` references `reports/floor1..5.json` and CI uploads the dir as an artifact. Suggested followup pattern: ignore `tests/visual/reports/capture-*.json` + `regress-check-*.json`, keep `floor*.json`. **NOT executed here — needs its own pass.**
3. **`tests/visual/sheets/`** (62 montage PNGs): generated by `scripts/montage.mjs` (default OUT dir). Candidate for untrack+ignore. NOT executed here.

---

## 4. Q9.1 — LFS forward policy (`.gitattributes`, already edited)

Semantics (documented in the file header too): **attributes apply on a file's NEXT commit.** All 6,198 tracked PNGs/webms stay plain git until each is modified and re-committed — this file alone changes zero bytes of history. Forward fix only; the big win needs §5.

Policy as shipped:

- LFS filters: `*.png *.jpg *.jpeg *.webp *.webm *.mp4 *.woff *.woff2 *.pdf` — covers the churn classes (goldens aside) plus future-proofing for fonts/PDFs (0 tracked today).
- **Goldens exemption (active line, ADR-0003 preserved):** `tests/visual/goldens/** -filter=lfs …`. Decision + math in §6. Last-pattern-wins overrides the global `*.png` rule.
- **Never-LFS:** `public/pyodide/**` (wasm/zip), `public/monaco/**` (vendored js), `*.db` — single-version, deploy-critical, no pattern matches them anyway → deploys never touch LFS.
- **Hard machine requirement:** committing a matching binary without `git-lfs` installed fails (`external filter 'git-lfs clean' failed`). **This sandbox has no git-lfs** → orchestrator stages text files only from here. GitHub Actions runners ship git-lfs preinstalled.
- **CI followup:** once any LFS-tracked file exists at tip, `actions/checkout@v4` (8+ pinned sites in `ci.yml`) needs `with: lfs: true` or jobs will read pointer files. No gate reads non-golden binaries today (goldens exempt ✓), so this is required before Option 1/2 migration, not before staging.

---

## 5. History rewrite runbook — NEEDS-OMAR (force-push decision)

The 327 MB pack cannot shrink from the working tree; blobs live in history. Rewrite rewrites every commit SHA → **requires fresh backup, coordination, and force-push**. Run on Omar's machine with `git lfs` installed (sandbox must NOT run this). Expected outcomes measured from census:

| path | git pack after | LFS sidecar | clone behavior |
|---|---|---|---|
| **Option 1 — max diet** (goldens → LFS too; delete the `.gitattributes` exemption) | **~15–20 MB** ✓ matches Q9.1's "fresh clone < 60 MB" | ~350–400 MB of unique historical binaries | `git clone` tiny; LFS objects fetch on demand |
| **Option 2 — ADR-0003 kept** (exemption stays; goldens never leave git) | ~130–140 MB (goldens tip versions + text) | ~230–250 MB | clone carries 125 MB goldens; gate hermetic |
| **Option 3 — no LFS, pure strip** (BFG only) | ~290–300 MB (tip binaries ~330 MB remain in-repo) | none | barely a diet — **not recommended alone** |

LFS free-tier math (why NEEDS-OMAR): GitHub free = **1 GB storage / 1 GB bandwidth per month**. Option 1 fits storage; every full LFS clone/pull burns ~350–400 MB → ~2–3 full clones/month before quota exhaustion (mid-milestone gate failure, exactly ADR-0003's objection). A paid plan or self-hosted/artifact storage lifts this.

```bash
# 0) prerequisites + backup (Omar's machine; NOT the sandbox)
git lfs install
git fetch origin && git switch main && git pull
git bundle create ../deepwire-pre-diet.bundle --all      # full restorable backup

# 0b) optional pre-strip of the §3 dirs (shrinks what LFS must hold):
git filter-repo --force --invert-paths \
  --path tests/visual/.det-w1 --path tests/visual/.det-w4

# 1) preview
git lfs migrate info --everything \
  --include="*.png,*.jpg,*.jpeg,*.webp,*.webm,*.mp4,*.woff,*.woff2,*.pdf" \
  --exclude="tests/visual/goldens/**"

# 2) rewrite — pick ONE:
# Option 1 (max diet; also delete the goldens exemption in .gitattributes first):
git lfs migrate import --everything \
  --include="*.png,*.jpg,*.jpeg,*.webp,*.webm,*.mp4,*.woff,*.woff2,*.pdf"
# Option 2 (ADR-0003 preserved):
git lfs migrate import --everything \
  --include="*.png,*.jpg,*.jpeg,*.webp,*.webm,*.mp4,*.woff,*.woff2,*.pdf" \
  --exclude="tests/visual/goldens/**"

# 3) verify
git count-objects -vH                                    # size-pack ≈ 15–20 MB (O1) / ≈ 130 MB (O2)
git clone --no-hardlinks . /tmp/diet-check && du -sh /tmp/diet-check/.git

# 4) push (DESTRUCTIVE — after every collaborator has pushed/pulled)
git lfs push --all origin main
git push --force --all origin
git push --force --tags origin
# 5) all machines re-clone; CI caches invalidate automatically on SHA change
```

BFG alternative (Option 3 class only — no history→LFS conversion): `java -jar bfg.jar --strip-blobs-bigger-than 512K` (HEAD files are protected by default), then `git reflog expire --expire=now --all && git gc --prune=now --aggressive`. Prefer `git lfs migrate import` for Options 1–2; prefer `git filter-repo` for path strips (BFG is fine for the size-based strip).

Recurring maintenance regardless of option: golden re-certs each add ~125 MB of new blobs. Rule: re-cert commits should be squash-landed where possible; re-run §5 periodically (e.g., each wave boundary) — the bundle-backup → migrate → force-push cycle.

---

## 6. Goldens policy note (decided + documented)

`tests/visual/goldens/` = 2,232 files / **125 MB** — **not** under the 20 MB "keep-in-git trivially" bar, but **under ADR-0003's revisit trigger** (>150 MB or >5,000 files). Decision: **keep in plain git, exempted from LFS** (active `.gitattributes` line), because:

1. ADR-0003 (PROPOSED→ ratify) already rejected LFS for goldens at this size; 125 MB hasn't crossed the 150 MB trigger.
2. The visual gate stays hermetic: clone → run, no LFS fetch, no quota failure mode for the gate.
3. Removing goldens from git is not on the table — they are the committed truth of the platform's look (ADR-0003 §Decision 1).

Revisit triggers stand; when crossed → separate `deepwire-goldens` repo with SHA-pinned fetch (ADR-0003 §Options) **before** burning LFS quota. If NEEDS-OMAR prefers Q9.1-as-written ("fresh clone < 60 MB" via LFS), Option 1 in §5 supersedes: delete the exemption line, add `lfs: true` to CI checkouts, accept the quota math.

---

## 7. Dependency scan — nothing in the build needs `upload/` raws ✓

`rg -l 'upload/' src scripts package.json`:

- `scripts/*capture*, p02-*, p07-*, sweep-*, dev-recycle.sh` → **write** scratch into `upload/peers/sweep/` (gitignored ✓, not needed by build)
- `scripts/verify-sources.mjs` → **reads** `upload/drone-course-extracted/` (corpus) — **stays tracked** ✓ (in `gates:ci`)
- `src/content/ledger-snapshot.ts` → text pointer to the plan/constitution MDs — **stay tracked** ✓
- **No `src/` runtime/build code reads any upload/ binary.** Untracking the PNG+zip is build-safe. `public/` is untouched by LFS rules → deploy-safe.

---

## 8. Risk notes

1. **Sandbox lacks git-lfs** — `.gitattributes` is safe to commit (plain text), but any *binary* commit from this sandbox after it lands will fail. Stage text only, or `bun pkg add -g git-lfs` first.
2. **rm --cached ≠ pack diet** — tip/checkout shrinks ~70 MB (with optional det dirs); the 327 MB pack only shrinks via §5 (NEEDS-OMAR).
3. **Force-push** rewrites every SHA; open PRs must be rebased, forks re-synced, backup bundle kept until verified.
4. **LFS quota** (1 GB store / 1 GB-mo bandwidth free) — Option 1 fits storage, bandwidth is the binding constraint; decide before migrating.
5. **CI** needs `lfs: true` on all 8+ `actions/checkout` steps *before* any LFS-filtered file lands at tip (goldens exempt today, so no immediate breakage).
6. **Pathspec files contain raw UTF-8** (Arabic filename + spaces) — `--pathspec-from-file` handles both; do not shell-interpolate them.
7. `upload/workspace-deepwire-extracted/.env` verified **never tracked**; `*.log`/`peers/` already ignored — no secret exposure in the diet changes.
