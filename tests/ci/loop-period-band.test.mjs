/*
 * LOOP-PERIOD-BAND — D14 (DIRECTOR.md §6 L6) for every networking and
 * robotics loop (Python loops are D15's):
 *
 *   Run: bun tests/ci/loop-period-band.test.mjs
 *
 *   A  the loop file set (main file + <name>-* siblings) declares at least
 *      one `const DUR = N`, and every declaration states the SAME N;
 *   B  N is between 20 and 40 (seconds);
 *   C  the main file header title (first 3 lines of the first comment) states that period as
 *      "N s" / "Ns", and states no other seconds period ("12s" left in a
 *      header after a retime is a lie).
 *
 * Fail-closed: too few loop files found is a row. Born RED on the pre-fix tree.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const base = join(root, "src", "components", "animations", "ambient");
/* Six robotics loops whose DUR is pinned EXACTLY by another lane's law
   (tests/ci/rb-d13.test.mjs DUR_PINNED, D13 package). D14 may not edit that
   law, so these rows are exempt ONLY while the pin exists: the row below
   asserts the pin still reads the same value, and fails the moment the pin is
   lifted (the exemption must then be deleted and the loop retimed). */
const PINNED = { "rb-fsm": 12, "rb-see-think-act": 9, "rb-safety": 12, "rb-ros": 12, "rb-vision": 12, "rb-ai": 12 };
const d13 = readFileSync(join(root, "tests", "ci", "rb-d13.test.mjs"), "utf8");
let loops = 0;
for (const course of ["networking", "robotics"]) {
  const dir = join(base, course);
  const files = readdirSync(dir).filter((f) => /\.tsx?$/.test(f));
  const mains = files.filter((f) => /-loop\.tsx$/.test(f));
  for (const main of mains) {
    loops++;
    const name = main.replace(/\.tsx$/, "");
    const set = files.filter((f) => f === main || (f.startsWith(name + "-") && !/texts\.ts$/.test(f)));
    const durs = [];
    for (const f of set) {
      const src = readFileSync(join(dir, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
      for (const m of src.matchAll(/\bconst DUR\s*=\s*(\d+(?:\.\d+)?)\s*;/g)) durs.push(Number(m[1]));
    }
    const label = `${course}/${name}`;
    ok(`${label}: declares a DUR`, durs.length > 0);
    ok(`${label}: one period across the file set (${durs.join(",")})`, new Set(durs).size === 1);
    const n = durs[0];
    const pinId = name.replace(/-loop$/, "");
    if (course === "robotics" && pinId in PINNED) {
      ok(`${label}: exempt only while rb-d13 pins DUR == ${n}`, n === PINNED[pinId] && d13.includes(`"${pinId}": ${n}`));
      continue;
    }
    ok(`${label}: period ${n} s in the 20-40 s band`, n >= 20 && n <= 40);
    const head = readFileSync(join(dir, main), "utf8").match(/\/\*[\s\S]*?\*\//)?.[0].split("\n").slice(0, 3).join(" ") ?? "";
    const stated = [...head.matchAll(/(?<![\w.])(\d+(?:\.\d+)?)\s?s\b/g)].map((m) => Number(m[1]));
    ok(`${label}: header states ${n} s`, stated.includes(n));
    ok(
      `${label}: header states no other period (${[...new Set(stated)].join(",")})`,
      stated.every((s) => s === n || s < 10),
    );
  }
}
ok("found the networking + robotics loops (>= 30)", loops >= 30);
process.exit(failures() === 0 ? 0 : 1);
