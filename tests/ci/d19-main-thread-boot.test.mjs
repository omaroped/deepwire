/*
 * D19 follow-up (d19fix) — perf-budget law for the lesson MAIN-THREAD BOOT.
 * Offline, deterministic: the RESULTS.md misses (py-lists 246 ms step-change
 * task; ~900 ms load-time scene boot) came from three structural costs, each
 * pinned here so a regression cannot return silently:
 *
 *   1. StepCrossfade deep-cloned the whole live stage INSIDE the commit's
 *      layout effects (on every step change and on every overlay commit
 *      >= 120 ms apart, i.e. ~8x/s during autoplay). Law: cloneNode lives in
 *      ONE function only (snapshot), snapshot() is never called straight from
 *      a layout effect (only from a timer task), and the refresh throttle is
 *      >= 400 ms.
 *   2. The overlay mounted DeepDive + QuizPanel (under the fold on phones)
 *      in the same React commit as the scene. Law: both are gated by
 *      useBelowFoldReady(), whose gate is open at first render on wide
 *      viewports (desktop unchanged) and opens in a later task on phones.
 *   3. NoteCard's wrap measurement mutated textContent per line just to read
 *      the same string (a forced layout each). Law: a line with no edge
 *      whitespace is measured in place.
 *
 * The live numbers (production build, 4x CPU, slow 4G) are recorded in
 * docs/evidence/D/sub/d19fix/; the judge below is the offline guard.
 * D19_SRC_REF=<git ref> reads the files from that ref (RED proof on HEAD~).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const REF = process.env.D19_SRC_REF || "";
const read = (rel) =>
  REF ? execFileSync("git", ["show", `${REF}:${rel}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }) : fs.readFileSync(path.join(ROOT, rel), "utf8");
const tryRead = (rel) => { try { return read(rel); } catch { return ""; } };

/* the body of every `useLayoutEffect(() => { ... })` call, brace-balanced */
function layoutEffectBodies(src) {
  const out = [];
  const re = /useLayoutEffect\(\s*\(\)\s*=>\s*\{/g;
  let m;
  while ((m = re.exec(src))) {
    let i = re.lastIndex, depth = 1;
    while (i < src.length && depth) { const c = src[i++]; if (c === "{") depth++; else if (c === "}") depth--; }
    out.push(src.slice(re.lastIndex, i));
  }
  return out;
}

export function judge(files) {
  const rows = [];
  const add = (name, ok) => rows.push([name, ok]);

  const sc = files.stepCrossfade;
  const bodies = layoutEffectBodies(sc);
  /* calls inside a setTimeout callback run in their own task — not the commit */
  const sync = bodies.map((b) => b.replace(/setTimeout\(\(\)\s*=>\s*\{[\s\S]*?\},\s*\w+\)/g, ""));
  const direct = sync.some((b) => /(^|[^\w.])snapshot\(\)/.test(b) || /cloneNode\(/.test(b));
  add("StepCrossfade: no layout effect clones the stage synchronously", bodies.length > 0 && !direct);
  add("StepCrossfade: cloneNode lives in ONE function", (sc.match(/cloneNode\(/g) || []).length === 1);
  const thr = Number((sc.match(/const STASH_REFRESH_MS\s*=\s*(\d+)/) || [])[1] || 0);
  add(`StepCrossfade: refresh throttle >= 400 ms (is ${thr})`, thr >= 400);

  const ov = files.overlay;
  add("overlay: DeepDive gated by useBelowFoldReady", /belowFoldReady\s*\?\s*<DeepDive/.test(ov) && /useBelowFoldReady\(\)/.test(ov));
  add("overlay: QuizPanel gated by useBelowFoldReady", /belowFoldReady\s*&&\s*quiz\s*\?/.test(ov));
  const hk = files.hook;
  add("hook: open at first render on wide viewports (desktop unchanged)", /!window\.matchMedia\(BELOW_FOLD_PHONE_QUERY\)\.matches/.test(hk));
  add("hook: phones open in a later task (idle callback / timer)", /requestIdleCallback/.test(hk) && /setTimeout/.test(hk));

  const nc = files.noteCard;
  add("NoteCard: fitting lines are measured in place (no per-line textContent write)", /text === original/.test(nc));
  return rows;
}

const FILES = {
  stepCrossfade: read("src/components/animations/step-crossfade.tsx"),
  overlay: read("src/components/concept/concept-overlay.tsx"),
  hook: tryRead("src/hooks/useBelowFoldReady.ts"),
  noteCard: read("src/components/animations/note-card.tsx"),
};

/* must-fail control: the judge has to flag the pre-fix shapes */
const BAD = {
  stepCrossfade: `const STASH_REFRESH_MS = 120; useLayoutEffect(() => { snapshot(); }, [k]); const snapshot = () => a.cloneNode(true);`,
  overlay: `<DeepDive content={c} /> {quiz ? <QuizPanel/> : null}`,
  hook: "",
  noteCard: `el.textContent = text; el.getComputedTextLength();`,
};
const control = judge(BAD);
let failures = 0;
if (control.filter(([, ok]) => !ok).length < 7) {
  console.log("x judge control: the pre-fix shapes were not all flagged");
  failures++;
} else console.log(`ok judge control flags the pre-fix shapes (${control.filter(([, ok]) => !ok).length}/${control.length})`);

for (const [name, ok] of judge(FILES)) {
  console.log(`${ok ? "ok" : "x "} ${name}`);
  if (!ok) failures++;
}
if (failures) { console.log(`\nx d19-main-thread-boot: ${failures} failure(s)`); process.exit(1); }
console.log("\nok d19-main-thread-boot: all rows hold");
