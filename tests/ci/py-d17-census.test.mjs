/*
 * LAW — D17 census (d17p): python steps missing §8 items 4-6 = 0, FROM SOURCE.
 * Items 1-3 live in py-ss8-source. Here: every step carries في الواقع: / In real
 * life:, خطأ شائع: stands on >= 2 steps per concept, the last step carries
 * سؤال سريع: + الجواب / Quick check: + Answer. Selftest proves RED on a gap.
 *   Run: bun tests/ci/py-d17-census.test.mjs
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strictEq } from "./assert.mjs";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "src", "content", "python");
const M = {
  ar: ["في الواقع:", "خطأ شائع:", "سؤال سريع:", "الجواب"],
  en: ["In real life:", "Common mistake:", "Quick check:", "Answer"],
};
const census = (steps, loc) => {
  const [real, mis, quick, ans] = M[loc];
  const miss = [];
  steps.forEach((s, i) => {
    const n = s?.narration ?? "";
    if (!n.includes(real)) miss.push(`s${i + 1}:real`);
    if (i === steps.length - 1 && !(n.includes(quick) && n.includes(ans))) miss.push(`s${i + 1}:quick`);
  });
  if (steps.filter((s) => (s?.narration ?? "").includes(mis)).length < 2) miss.push("mistake<2");
  return miss;
};
const good = [
  { narration: "في الواقع: x. خطأ شائع: y" },
  { narration: "في الواقع: x. خطأ شائع: y. سؤال سريع: q الجواب: a" },
];
strictEq("selftest clean", census(good, "ar").join(), "");
strictEq("selftest real fires", census([{ narration: "خطأ شائع: y" }, good[1]], "ar").join(), "s1:real");
strictEq("selftest quick fires", census([good[0], { narration: "في الواقع: خطأ شائع:" }], "ar").join(), "s2:quick");
strictEq("selftest mistake fires", census([{ narration: "في الواقع:" }, { narration: "في الواقع: سؤال سريع: الجواب" }], "ar").join(), "mistake<2");

const files = readdirSync(SRC).filter((f) => f.startsWith("py-") && f.endsWith(".ts"));
strictEq("15 python concepts", files.length >= 15, true);
let total = 0;
for (const f of files) {
  const m = await import(join(SRC, f));
  const c = Object.values(m).find((x) => x?.meta?.id === f.replace(/\.ts$/, ""));
  for (const loc of ["ar", "en"]) {
    const miss = census(c.steps[loc], loc);
    if (miss.length) { console.error(`${c.meta.id} ${loc}: ${miss.join(", ")}`); total += miss.length; }
  }
}
if (total) { console.error(`py-d17-census: ${total} gaps in §8 items 4-6`); process.exit(1); }
console.log(`py-d17-census: ${files.length} concepts, steps missing §8 items 4-6 = 0 — PASS`);
