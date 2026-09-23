# DeepWire: Master Onboarding & Task Execution Briefing for New Agent
**Project:** DeepWire — Autonomous Interactive CS/Engineering Visualizer  
**Repository:** `https://github.com/omaroped/deepwire.git`  
**Branch:** `main`  
**Architecture Role:** Implementation Agent (The Coder)  
**Partner Agent:** Antigravity IDE (The Inspector / Quality Gatekeeper)

---

## 🛑 1. Core Operating Laws & Principles

Before writing any code, you MUST be aware of these strict project rules:

1. **Rule File:** Read [`docs/AGENT-RULES.md`](AGENT-RULES.md) — this is the non-negotiable law of the repository.
2. **Arabic-First Zero-Overlap Law:**
   - Arabic is the primary language (`dir="rtl"`). All scene layouts, notes, and chips must support RTL reading order with zero collision, overlap, or clipping in both Arabic and English.
   - Punctuation must never wrap or glue incorrectly to code tokens.
3. **Omar's Presentation Deck Mode (R22.1 / R22.3):**
   - Focus mode is a presentation deck: `Space` / `ArrowRight` advances step, `ArrowLeft` returns, `Esc` exits.
   - Stage is letterboxed to `100vw × 100vh` without scrollbars.
   - Camera dock has smooth spring dynamics (`stiffness: 160, damping: 26, mass: 0.9`).
4. **Strict Pre-Commit Gate Law:**
   - NEVER commit or push code that fails `bun run gates:commit`.
   - The gate verifies: `typecheck`, `eslint`, `scan-smil.mjs`, `test:lazy`, and 10 unit test suites.
   - Commit message subjects must be concise and strictly $\le 72$ characters.
   - Always commit using:
     ```bash
     git config user.name "Omar"
     git config user.email "omaroped1@gmail.com"
     ```

---

## 📊 2. Current Progress & Completed Phases

Everything listed below is already **completed, verified 100% green, and merged into `main`**:

* **Phase Q0 (Foundations):** Clean architecture, git hooks, commit templates. (DONE)
* **Phase Q1 (Critical Fixes):** Pause control rewrite, module chip localization, terms banner, touch hints, camera safe zones, tutor prompt diet. (DONE)
* **Omar-P0 & R22-P0:** Fullscreen presentation deck mode, letterbox containment, foldable animated spring camera dock. (DONE)
* **Phase Q2 (Visual Truth & Detector Machinery):** 6 automated detectors (clip, overlap, occlusion, chrome, textsize, bidi). (DONE)
* **Phase Q3.1 to Q3.6 (Typography & Primitives):**
  - Role tokens in `src/components/animations/typography.ts`.
  - Plex Sans & Plex Sans Arabic fonts.
  - Per-string direction via `textDir()`.
  - `SceneText` and `Code` primitive family (`Code`, `CodeTspan`, `MixedLbl`, `splitCodeTokens`).
  - Measured `Chip`, RTL-aware `Note` with mirrored accent bar, `SceneParagraph` replacing `<foreignObject>`. (DONE)
* **Q3.7a (Networking Scenes Migration):** All 15 networking scenes migrated, 93 direction violations fixed. (DONE, commit `a78b50b`)
* **Q3.7b (Robotics Scenes Migration):** All 14 robotics scenes migrated, 85 direction violations fixed. (DONE, commit `59b8d17`)

---

## 🎯 3. Your Immediate Task List (Start Here)

You are picking up work in **Phase Q3.7**:

### Task 1: Q3.7c — Python Module Scene Migration (DO THIS FIRST)
* **Target:** `src/components/animations/python/` (14 scenes).
* **Objective:**
  1. Sweep all Python scenes using the bidi detector or inspection scripts (`scripts/convert-raw-texts.py`).
  2. Convert raw `<text className="svg-lbl">` elements containing Arabic prose to `Lbl` or `MixedLbl`.
  3. Ensure code tokens (e.g. `append()`, `dict`, variables) are strictly isolated as LTR mono islands using `Code` or `CodeTspan`.
  4. Ensure `typecheck` and `bun run gates:commit` are 100% green.
  5. Commit and push:
     ```bash
     git commit -m "Q3.7c: python scenes to primitives"
     git push origin main
     ```

### Task 2: Q3.7d — Drones Module Scene Migration
* **Target:** `src/components/animations/drones/` (17 scenes).
* **Objective:**
  1. Migrate raw texts to `Lbl` / `MixedLbl` across drone animations.
  2. Run `bun run gates:commit`.
  3. Commit and push:
     ```bash
     git commit -m "Q3.7d: drones scenes to primitives"
     git push origin main
     ```

### Task 3: Q3.8 — Ambient Loops Migration
* **Target:** Migrate `ambText` captions across ambient loops to role-aware typography.
* Run `bun run gates:commit`.
* Commit and push.

### Task 4: Advance to Phase Q4
* Once Phase Q3 is complete, read [`docs/plan/Q-PROGRESS.md`](plan/Q-PROGRESS.md) and begin **Phase Q4: Layout Primitives & Responsiveness**.

---

## 🛠️ 4. Quick Shell Setup Commands for New Sandbox

When setting up your fresh environment:

```bash
# 1. Clone repository
git clone https://github.com/omaroped/deepwire.git
cd deepwire

# 2. Configure identity
git config user.name "Omar"
git config user.email "omaroped1@gmail.com"

# 3. Install dependencies
bun install
bunx playwright install chromium

# 4. Verify gate integrity (must pass before touching anything)
bun run gates:commit
```
