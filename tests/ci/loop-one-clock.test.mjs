/*
 * LOOP-ONE-CLOCK — FL23 (FINISH-LINE §2 line 23, D14, DIRECTOR.md §6):
 * "Every ?mode=loop shows its whole idea in one cycle, driven by one clock."
 *
 *   Run: bun tests/ci/loop-one-clock.test.mjs
 *
 * The law, over EVERY concept that has an ambient loop (the 45 entries of
 * AMBIENT_REGISTRY in src/generated/eager-registry.ts — adding a concept
 * adds it to this law automatically):
 *
 *   A  ONE PERIOD COVERS ALL STEPS — the loop's file set states exactly ONE
 *      period: every `const DUR` definition across the set (main file +
 *      <name>-* siblings) must carry the SAME value expression (the stated
 *      lockstep copy in the samples module is the repo pattern), and 0
 *      definitions are a row. The phases of the idea (Timed windows,
 *      keyTimes) are fractions of that one period, so one period spans the
 *      whole idea by construction — nothing is scheduled on a second rhythm.
 *
 *   B  EVERY ANIMATED PART SHARES ONE CLOCK — every SMIL clock site in the
 *      file set (dur= on <animate>/<animateMotion>/<animateTransform>) AND
 *      every clock-carrying helper call site (Timed, Ripple, PhaseDot,
 *      GlowNode, FlowDot, Wire2 — each renders its own dur={`${dur}s`})
 *      must reference exactly the one DUR identifier:
 *        dur={DUR}        or        dur={ `${DUR}s` }
 *      A seconds literal (dur="2s"), a bare number (dur={3}), a helper site
 *      with no dur at all (its default clock), or any other identifier
 *      (a second clock like ROTOR_LAP_S) is a row — that part animates on
 *      its own rhythm and the loop's one period no longer covers it.
 *      Comment prose is stripped line-preserving before matching; begin=
 *      phase lags are allowed (same period is still one clock).
 *
 *   C  NO JS CLOCKS — no setInterval / setTimeout / requestAnimationFrame /
 *      performance.now / Date.now in any loop file (SMIL-only per the
 *      ambient engine contract).
 *
 *   D  PULSE PAIRS MOVE IN STEP — a circle whose r pulses must carry an
 *      opacity that alternates with the SAME beat (the GlowNode contract:
 *      the halo dips once per r peak). A values list with duplicated seam
 *      values ("…;.35;.35;…") flats a segment and halves the dip rate,
 *      leaving the halo out of phase with its own core (Director 19:58:
 *      the converted halos' ".35;0;.35;.35;…" = 3 dips vs 4 pulses).
 *      Assert: for every circle block holding BOTH an r animate and an
 *      opacity animate (plain values lists), rises/falls/dips must match
 *      1:1 across the pair and no adjacent values may be equal.
 *
 * Fail-closed: a concept whose Loop import cannot be resolved, a missing
 * file, or an enumeration that is not exactly the 45 registry concepts
 * are rows — the law never passes on missing data.
 *
 * Born RED on the pre-fix tree: 15 off-clock rows across 7 robotics loops
 * (docs/evidence/D/D14/one-clock/law-red.txt). Wired at the END of test:ci
 * only once green (the standing discipline).
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const regPath = join(root, "src", "generated", "eager-registry.ts");
const reg = readFileSync(regPath, "utf8");

/* ---------- enumerate the concepts in loop mode ---------- */

const ambStart = reg.indexOf("export const AMBIENT_REGISTRY");
ok("registry: AMBIENT_REGISTRY block found", ambStart !== -1);
const ambBlock = reg.slice(ambStart, reg.indexOf("};", ambStart));
const concepts = [...ambBlock.matchAll(/"([a-z0-9-]+)":\s*{\s*Loop:\s*([A-Za-z0-9_]+)/g)]
  .map((m) => ({ id: m[1], comp: m[2] }));
ok(`registry: 45 concepts in loop mode (got ${concepts.length})`, concepts.length === 45);

/* component → source file, from the eager registry's own imports */
const imports = [...reg.matchAll(/import\s*{\s*([^}]+?)\s*}\s*from\s*"@\/([^"]+)"/g)];
const compFile = new Map();
for (const m of imports) {
  for (const name of m[1].split(",").map((s) => s.trim()).filter(Boolean)) {
    if (!compFile.has(name)) compFile.set(name, m[2]);
  }
}

/* ---------- helpers ---------- */

/** strip comments LINE-PRESERVING (header prose like `dur="32s"` in a
 *  header must never become a row; reported lines stay editor-true) */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/^[ \t]*\/\/.*$/gm, (m) => m.replace(/[^\n]/g, " "));
}

/** the only two clock expressions the law accepts */
const ONE_CLOCK = (expr) => expr === "DUR" || expr === "`${DUR}s`";
const WANT = "want dur={DUR} or dur={\`${DUR}s\`}";

/** extract the dur expression, template-literal aware */
const DUR_RE = /dur=\{(`[^`]*`|[^}]*)\}|dur="([^"]*)"/g;

/* clock-carrying helpers: each renders dur={`${dur}s`} internally, so
   the caller's dur prop IS the clock that part rides */
const HELPERS = ["Timed", "Ripple", "PhaseDot", "GlowNode", "FlowDot", "Wire2"];
const HELPER_TAG_RE = new RegExp(`<(${HELPERS.join("|")})\\b[^<>]*?(?:/>|>)`, "g");

const JS_CLOCK_RE = /\bsetInterval\b|\bsetTimeout\b|\brequestAnimationFrame\b|\bperformance\.now\b|\bDate\.now\b/;

const rel = (p) => p.replace(root + "/", "");

/* ---------- the per-concept scan ---------- */

let totalRows = 0;
const conceptsWithRows = [];

for (const { id, comp } of concepts) {
  let rows = 0;
  const fail = (label) => { ok(`${id}: ${label}`, false); rows++; };

  const imp = compFile.get(comp);
  if (!imp) { fail(`Loop component ${comp} not found in the registry imports`); conceptsWithRows.push(id); continue; }
  const main = join(root, "src", imp.replace(/^src\//, "") + ".tsx");
  if (!existsSync(main)) { fail(`main loop file missing: ${rel(main)}`); conceptsWithRows.push(id); continue; }

  /* the file set: main file + its <base>-* siblings (.ts AND .tsx — the
     samples/clock modules re-state the period in lockstep; the -loop-*
     sub-files carry SMIL of their own) */
  const dir = dirname(main);
  const base = basename(main, ".tsx");
  const files = [main, ...readdirSync(dir)
    .filter((f) => (f === `${base}.tsx` || f.startsWith(`${base}-`)) && (f.endsWith(".ts") || f.endsWith(".tsx")))
    .filter((f) => join(dir, f) !== main)
    .map((f) => join(dir, f))];

  const durDefExprs = new Set();
  let durSites = 0;

  for (const f of files) {
    if (!existsSync(f)) { fail(`file set entry missing: ${rel(f)}`); continue; }
    const src = stripComments(readFileSync(f, "utf8"));
    const lines = src.split("\n");

    /* B — every dur= site rides the one clock */
    lines.forEach((ln, i) => {
      for (const m of ln.matchAll(DUR_RE)) {
        durSites++;
        const expr = (m[1] !== undefined ? m[1] : `"${m[2]}"`).trim();
        if (!ONE_CLOCK(expr)) {
          fail(`${rel(f)}:${i + 1} rides its own clock — dur=${expr} (${WANT})`);
        }
      }
    });

    /* B — every clock-carrying helper call site carries a clock at all;
       a site with a WRONG dur is already rowed by the expr check above */
    for (const m of src.matchAll(HELPER_TAG_RE)) {
      const firstLine = src.slice(0, m.index).split("\n").length;
      if (!/dur=/.test(m[0])) {
        fail(`${rel(f)}:${firstLine} <${m[1]}> call site without any dur — it would ride its default clock, not the loop's period`);
      }
    }

    /* C — no JS clocks */
    lines.forEach((ln, i) => {
      if (JS_CLOCK_RE.test(ln)) {
        fail(`${rel(f)}:${i + 1} JS clock in a SMIL-only loop: ${ln.trim().slice(0, 70)}`);
      }
    });

    /* D — pulse pairs move in step (see the header): a circle whose r
       pulses must carry an opacity alternating with the same beat; a
       duplicated seam value flats a segment and halves the dip rate. */
    for (const m of src.matchAll(/<circle\b[^>]*[^/]>([\s\S]*?)<\/circle>/g)) {
      const block = m[1];
      const rV = block.match(/attributeName="r"\s+values="([^"]+)"/);
      const oV = block.match(/attributeName="opacity"\s+values="([^"]+)"/);
      if (!rV || !oV) continue;
      const rVals = rV[1].split(";").map(Number);
      const oVals = oV[1].split(";").map(Number);
      if (rVals.some(Number.isNaN) || oVals.some(Number.isNaN)) continue;
      const move = (vals) => {
        let up = 0, down = 0, dup = 0;
        for (let i = 1; i < vals.length; i++) {
          if (vals[i] > vals[i - 1]) up++;
          else if (vals[i] < vals[i - 1]) down++;
          else dup++;
        }
        return { up, down, dup };
      };
      const rm = move(rVals), om = move(oVals);
      if (om.dup > 0 || om.down !== rm.up || om.up !== rm.down) {
        const firstLine = src.slice(0, m.index).split("\n").length;
        fail(`${rel(f)}:${firstLine} halo opacity out of step with its r pulse — ${om.down} dips vs ${rm.up} pulse(s)${om.dup ? `, ${om.dup} duplicated seam value(s)` : ""} (opacity must alternate once per pulse)`);
      }
    }

    /* A — the period definitions across the set must state ONE value */
    for (const m of src.matchAll(/(?:export\s+)?const\s+DUR\s*=\s*([^;\n]+)/g)) {
      durDefExprs.add(m[1].trim());
    }
  }

  /* A — the one period, stated once (lockstep copies share the literal) */
  if (durDefExprs.size === 0) fail(`DUR is never defined in its file set (${files.length} files) — no stated period (L6)`);
  if (durDefExprs.size > 1) fail(`competing periods — const DUR defined as [${[...durDefExprs].join(" | ")}]`);

  if (rows === 0) {
    ok(`${id}: one period (${[...durDefExprs][0] ?? "?"}) covers ${durSites} clock site(s) across ${files.length} file(s) — one clock`, true);
  } else {
    console.log(`✗ ${id}: ${rows} off-clock row(s) across ${files.length} file(s), ${durSites} clock site(s)`);
    conceptsWithRows.push(id);
  }
  totalRows += rows;
}

/* ---------- the verdict ---------- */

console.log(`\nloop-one-clock: ${concepts.length} concepts in loop mode, ${conceptsWithRows.length} off-clock concept(s), ${totalRows} red row(s)`);
if (conceptsWithRows.length > 0) {
  console.log(`off-clock: ${conceptsWithRows.join(", ")}`);
}
process.exit(failures() === 0 ? 0 : 1);
