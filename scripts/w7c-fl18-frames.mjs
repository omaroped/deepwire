/* w7c FL18 AFTER-frames shooter — the arbitrated dns/dhcp classes.
   Evidence tooling only (the g1 w2-*-scene-shots / w5b verify / w3e refill
   shooter precedent): reuses the law's own server+browser harness, photographs
   the FIXED pages at the row widths for the VIEWED record. No src bytes.
   Jobs: W7C_JOBS="dns:2,dhcp:2,dhcp:4" (default all three). */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = join(process.cwd(), "docs", "evidence", "FL18", "frames-w7c-dns-dhcp");
mkdirSync(OUT, { recursive: true });

/* concept -> the row widths + stage heights (the law's VB set) */
const WIDTHS = { dns: [[390, 844], [360, 740]], dhcp: [[1440, 900]] };

const jobs = (process.env.W7C_JOBS || "dns:2,dhcp:2,dhcp:4")
  .split(",").map((s) => s.trim().split(":")).filter((p) => p.length === 2);

const server = await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.log("⊘ no browser — nothing shot"); process.exit(1); }
let n = 0;
for (const [id, step] of jobs) {
  for (const lang of ["ar", "en"]) {
    for (const [w, h] of WIDTHS[id]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
      const page = await ctx.newPage();
      const url = `${server.base}/${lang}/networking/${id}?step=${step}`;
      const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => null);
      if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
      await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
      /* fonts bounded (the ar@360 hang class — fallback-is-the-truth) */
      await page.evaluate(() => Promise.race([
        document.fonts ? document.fonts.ready : Promise.resolve(),
        new Promise((r) => setTimeout(r, 4000)),
      ])).catch(() => {});
      await page.waitForTimeout(2400); /* the law's settle */
      const file = join(OUT, `fl18net3w-${id}-s${step}-${lang}-${w}.png`);
      await page.screenshot({ path: file });
      console.log(`shot ${file}`);
      n++;
      await ctx.close();
    }
  }
}
await browser.close();
console.log(`w7c shooter: ${n} frame(s) in ${OUT}`);
process.exit(0);
