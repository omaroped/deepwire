/*
 * PY-CODE-PANEL — the D15 shared-code-panel laws (§8: the code panel
 * with the current line highlighted + the variables table that
 * advances with the step, Python-Tutor style).
 *
 *   Run: bun tests/ci/py-code-panel.test.mjs
 *
 * Laws:
 *   L1  the shared component exists and exports BOTH pieces
 *       (PyCodePanel + PyVarsTable) — the kits' per-concept copies
 *       are retired as adoption proceeds;
 *   L2  the highlight bar is PAINTED BEFORE the code rows (paint
 *       order is the contract: the bar sits under the glyphs) and
 *       the panel carries the data-dw-code contract attribute;
 *   L3  the component file carries NO bilingual literals — every
 *       prose string (titles, captions) arrives through props
 *       (the AR-first law cuts the shared machinery hardest);
 *   L4  the adoption ledger: every concept below must import the
 *       shared panel in its DESKTOP scene (mobile compositions are
 *       w1's lane and are not required here) — py-loops is the §8
 *       model and must always be first in the list;
 *   L5  the variables table marks the write that just happened
 *       (the fresh edge marker exists in the source).
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const panelPath = join(root, "src", "components", "animations", "python", "py-code-panel.tsx");
const sceneDir = join(root, "src", "components", "animations", "python");

ok("panel module exists", existsSync(panelPath));
const panel = readFileSync(panelPath, "utf8");

/* ---------- L1: both exports ---------- */
ok("exports PyCodePanel", /export function PyCodePanel\(/.test(panel));
ok("exports PyVarsTable", /export function PyVarsTable\(/.test(panel));

/* ---------- L2: paint order + contract ---------- */
const barIdx = panel.indexOf('data-dw-code="true"');
const rowsIdx = panel.indexOf("lines.map(");
const bgIdx = panel.indexOf("<rect x={x} y={y} width={w} height={h} rx={10} fill=\"var(--panel)\"");
ok("panel root carries data-dw-code", barIdx > -1);
ok("highlight bar painted BEFORE the rows (paint order)", panel.indexOf("motion.rect") > -1 && panel.indexOf("motion.rect") < rowsIdx);
ok("panel bg painted before the bar (bg → bar → text)", bgIdx > -1 && bgIdx < panel.indexOf("motion.rect"));

/* ---------- L3: no bilingual literals in the machinery ---------- */
const arabic = panel.match(/[\u0600-\u06FF]/);
ok(`no Arabic literals in the shared panel (found: ${arabic ? "YES" : "none"})`, !arabic);

/* ---------- L4: the adoption ledger ---------- */
const ADOPTED = ["py-loops", "py-functions", "py-lists", "py-dicts", "py-sets", "py-conditions", "py-tuples", "py-libraries", "py-files", "py-variables", "py-types", "py-modules", "py-oop", "py-exceptions"];
for (const c of ADOPTED) {
  const scene = join(sceneDir, `${c}-scene.tsx`);
  ok(`${c}: desktop scene imports the shared panel`, existsSync(scene) && readFileSync(scene, "utf8").includes('from "./py-code-panel"'));
}
/* py-loops must stay the §8 model — it uses BOTH pieces */
const loopsScene = readFileSync(join(sceneDir, "py-loops-scene.tsx"), "utf8");
ok("py-loops uses BOTH the panel and the variables table", loopsScene.includes("<PyCodePanel") && loopsScene.includes("<PyVarsTable"));

/* ---------- L5: the fresh-write marker ---------- */
ok("vars table marks the fresh write (green edge marker)", panel.includes("r.fresh") && panel.includes("var(--net-green)"));

process.exit(failures() === 0 ? 0 : 1);
