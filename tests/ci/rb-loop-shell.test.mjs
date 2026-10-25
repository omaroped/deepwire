/*
 * RB-LOOP-SHELL — the ONE text-scale law for every ambient loop
 * (ORDERS 17:25 "the shared 480×270 loop shell" + the 18:23 review
 * next step; R7: the behaviour change ships with a law that is red
 * on the pre-shell tree and green after).
 *
 *   Run: bun tests/ci/rb-loop-shell.test.mjs
 *
 * The shell: ALbl/AChip (the render boundary EVERY ambient label
 * passes) clamp the authored size to LOOP_FLOOR_U at narrow
 * viewports, so no loop can leak a sub-12 px label at 390 — the vt
 * textsize threshold — no matter what a caller writes:
 *
 *   480 u stage ≈ 340 px at 390  →  scale ≈ 0.706
 *   LOOP_FLOOR_U 17 u × 0.706  =  12.0 px  ≥  12 px  (the vt bar)
 *
 * Labels already ≥ 17 u pass through untouched, so the accepted
 * ≥16 u laws (rb-ros, rb-safety, rb-vision, rb-ai) keep rendering
 * exactly as reviewed.
 *
 * The three laws here:
 *   L1  the shell floor is defined and wired into BOTH render
 *       paths (the string path through MixedLbl and the element
 *       path through Lbl), chips included;
 *   L2  no loop file keeps a LOCAL scale copy — the nine
 *       `useNarrowViewport(520)` + `const fs = (u) => u * 1.42`
 *       duplicates are gone (red on the pre-shell tree: all nine
 *       carried the copy);
 *   L3  every authored size in a loop file (main + sub-component
 *       files) is ≥ 10 u — the pre-shell 8.5 u beacon digits are
 *       the red-before case; anything below the floor is the
 *       shell's job, never a literal.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const loopDir = join(root, "src", "components", "animations", "ambient", "robotics");
const shellPath = join(root, "src", "components", "animations", "ambient", "shared.tsx");

const shell = readFileSync(shellPath, "utf8");

/* ---------- L1: the floor exists and is wired ---------- */

ok("shell: LOOP_NARROW_MAX = 520 is defined", /export const LOOP_NARROW_MAX = 520;/.test(shell));
ok("shell: LOOP_FLOOR_U = 17 is defined", /export const LOOP_FLOOR_U = 17;/.test(shell));

/* the render-boundary clamp — BOTH branches of ALbl (string →
   MixedLbl, element children → Lbl) and AChip must receive the
   floored size, not the raw authored one. Match the exact
   expressions, so a rename that silently drops the clamp fails. */
ok("shell: ALbl clamps the string path (MixedLbl size)", /const sizeU = narrow \? Math\.max\(size, LOOP_FLOOR_U\) : size;/.test(shell) && /size=\{sizeU\}/.test(shell));
ok("shell: ALbl clamps the element path (Lbl size)", /<Lbl x=\{x\} y=\{y\} size=\{sizeU\}/.test(shell));
ok("shell: AChip clamps and measures at the floored size", /const fs = narrow \? Math\.max\(fontSize, LOOP_FLOOR_U\) : fontSize;/.test(shell) && /useMeasuredTextWidth\(label, fs, 500, true\)/.test(shell) && /size=\{fs\}/.test(shell));

/* the arithmetic, spelled out: the floor must clear the vt bar at
   390 on the phone-scaled stage (recompute here, never trust the
   comment). 340 px is the measured 390 card width minus padding. */
const scale390 = 340 / 480;
const floorPx = 17 * scale390;
ok(`shell: floor renders ≥ 12 px at 390 (${floorPx.toFixed(2)} px)`, floorPx >= 12);

/* ---------- L2: no local scale copies in any loop file ---------- */

const loopFiles = readdirSync(loopDir).filter((f) => f.startsWith("rb-") && (f.endsWith("-loop.tsx") || /^rb-.*-loop-[a-z-]+\.tsx$/.test(f)));
ok(`loop files found (${loopFiles.length} = 15 main loops + 4 sub-component files)`, loopFiles.length >= 19);

const offenders = [];
for (const f of loopFiles) {
  const src = readFileSync(join(loopDir, f), "utf8");
  if (/import \{ useNarrowViewport \} from "@\/hooks\/useNarrowViewport"/.test(src)) offenders.push(`${f}: imports useNarrowViewport`);
  if (/const fs = \(u: number\) =>/.test(src)) offenders.push(`${f}: local fs definition`);
  if (/useNarrowViewport\(520\)/.test(src)) offenders.push(`${f}: local narrow dance`);
}
ok(`no loop keeps a local scale copy (offenders: ${offenders.length === 0 ? "0" : offenders.join("; ")})`, offenders.length === 0);

/* the shell hook is the ONLY narrow source — loops that need the
   flag for position tweaks import useLoopNarrow from the shell */
const ikSrc = readFileSync(join(loopDir, "rb-ik-loop.tsx"), "utf8");
const kinSrc = readFileSync(join(loopDir, "rb-kinematics-loop.tsx"), "utf8");
ok("rb-ik uses the shell's useLoopNarrow (position tweaks only)", /const small = useLoopNarrow\(\);/.test(ikSrc));
ok("rb-kinematics uses the shell's useLoopNarrow", /const small = useLoopNarrow\(\);/.test(kinSrc));

/* ---------- L3: authored sizes never dip below 10 u ---------- */

const tiny = [];
for (const f of loopFiles) {
  const src = readFileSync(join(loopDir, f), "utf8");
  for (const m of src.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)) {
    const v = Number(m[1]);
    if (v < 10) tiny.push(`${f}: ${v}`);
  }
}
ok(`every authored loop size ≥ 10 u (below: ${tiny.length === 0 ? "none" : tiny.join(", ")})`, tiny.length === 0);

process.exit(failures() === 0 ? 0 : 1);
