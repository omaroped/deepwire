/*
 * PY-VARIABLES — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-variables-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyVariablesMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×230 Scene (FL52-w7c redraw, Director IM 22:00 — the old
 *    390×680 canvas scrolled inside the bounded stage frame; the
 *    redrawn canvas fits WHOLE at 360+390; y coords now pinned to
 *    0..230, a TIGHTER bound than the old 0..680); every authored
 *    Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone files carry NO inline bilingual
 *    strings — the typed PyVariablesLabels catalog rides through; the
 *    EN labels carry no Arabic-Indic digits.
 * D. THE UN-HIDE: py-variables is NOT phoneHidden in the generated
 *    manifest — its P1 row passes AR+EN at 390 (the 17:13 order: a
 *    concept loses the flag when its row passes). The shared count in
 *    hidden-concepts.test.mjs was updated in the same commit.
 * E. FILE BUDGET: every phone-lane file ≤ 400 lines (W6-P6.1), and the
 *    composition file keeps ≥ 20 lines of headroom under the cap
 *    (ORDERS 06:15 — it read exactly 400 once; the steps extraction
 *    py-variables-scene-mobile-steps.tsx is part of the same lane and
 *    obeys the same cap).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";
import { PY_VARIABLES_SCENE_LABELS } from "../../src/components/animations/python/py-variables-scene-texts.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-variables-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-variables-scene-mobile.tsx"), "utf8");
const stepsSrc = readFileSync(join(ROOT, PY, "py-variables-scene-mobile-steps.tsx"), "utf8");
const hiddenTestSrc = readFileSync(join(ROOT, "tests/ci/hidden-concepts.test.mjs"), "utf8");
/* the authored phone geometry lives across BOTH lane files since the
   06:15 steps extraction — the authored-at-phone laws scan the union */
const phoneSrc = `${mobSrc}\n${stepsSrc}`;

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyVariablesMobileScene"));

/* ============================================================
   B. authored at the phone (390×230 redraw, ≥16 u, coords in bounds)
   ============================================================ */

ok("the mobile composition renders the redrawn 390×230 Scene",
  mobSrc.includes("w={390}") && mobSrc.includes("h={230}"));
{
  const sizes = [...phoneSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...phoneSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...phoneSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...phoneSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the phone files import the typed labels (no inline catalog)",
  mobSrc.includes("py-variables-scene-texts") && stepsSrc.includes("py-variables-scene-texts")
  && !mobSrc.includes('"ar"') && !stepsSrc.includes('"ar"'));
ok("the composition imports the step geometry by reference (the 06:15 split)",
  mobSrc.includes("py-variables-scene-mobile-steps") && stepsSrc.includes("export function StepBox"));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_VARIABLES_SCENE_LABELS.en)) {
    ok(`py-variables EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide (behaviour + law updated in the same commit)
   ============================================================ */

{
  const me = GENERATED_CONCEPTS.find((c) => c.id === "py-variables");
  ok("py-variables is no longer phoneHidden (the P1 row passes at 390)",
    me && me.phoneHidden !== true);
  const flagged = GENERATED_CONCEPTS.filter((c) => c.phoneHidden === true).length;
  ok(`the shared hidden-concepts count law matches the manifest (${flagged} flagged)`,
    hiddenTestSrc.includes(`phoneHiddenIds.length === ${flagged}`) || hiddenTestSrc.includes(`=== ${flagged}`));
}

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-variables-scene.tsx", sceneSrc],
  ["py-variables-scene-mobile.tsx", mobSrc],
  ["py-variables-scene-mobile-steps.tsx", stepsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-variables file ${f} ≤ 400 lines (${n})`, n <= 400);
}
{
  const n = mobSrc.endsWith("\n") ? mobSrc.split("\n").length - 1 : mobSrc.split("\n").length;
  ok(`py-variables-scene-mobile.tsx keeps ≥20 lines of headroom under 400 (${n})`, n <= 380);
}

process.exit(failures() === 0 ? 0 : 1);
