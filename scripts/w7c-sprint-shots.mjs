/* w7c SPRINT 16:58 shooter — the served evidence frames from ONE
   standalone build (the g1/w5b/w3e + my FL18 shooter precedent):
   (1) dhcp s2 AFTER the symmetric-cone fix (ar+en x 1440 row width
       + 390/360 regression),
   (2) D13 rb-see-think-act verification (s1+s5, ar+en, 390x844),
   (3) D13 rb-ai verification (s3/s4/s5 — the D17-named steps,
       ar+en, 390x844).
   Evidence tooling only: reuses the law harness's server+browser
   (standalone-server.mjs, the DW_CHROME fallback convention). No src bytes. */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT_FL18 = join(process.cwd(), "docs", "evidence", "FL18", "frames-w7c-sprint");
const OUT_STA = join(process.cwd(), "docs", "evidence", "D", "D13", "see-think-act-verify-w7c", "frames");
const OUT_AI = join(process.cwd(), "docs", "evidence", "D", "D13", "ai-verify-w7c", "frames");
for (const d of [OUT_FL18, OUT_STA, OUT_AI]) mkdirSync(d, { recursive: true });

/* [course, concept, step, lang, w, h, outdir, name] */
const JOBS = [
  ...["ar", "en"].flatMap((lang) => [
    ["networking", "dhcp", 2, lang, 1440, 900, OUT_FL18, `dhcp-s2-sym-${lang}-1440`],
    ["networking", "dhcp", 2, lang, 390, 844, OUT_FL18, `dhcp-s2-sym-${lang}-390`],
    ["networking", "dhcp", 2, lang, 360, 740, OUT_FL18, `dhcp-s2-sym-${lang}-360`],
    ["robotics", "rb-see-think-act", 1, lang, 390, 844, OUT_STA, `sta-verify-s1-${lang}-390`],
    ["robotics", "rb-see-think-act", 5, lang, 390, 844, OUT_STA, `sta-verify-s5-${lang}-390`],
    ["robotics", "rb-ai", 3, lang, 390, 844, OUT_AI, `ai-verify-s3-${lang}-390`],
    ["robotics", "rb-ai", 4, lang, 390, 844, OUT_AI, `ai-verify-s4-${lang}-390`],
    ["robotics", "rb-ai", 5, lang, 390, 844, OUT_AI, `ai-verify-s5-${lang}-390`],
  ]),
];

const server = await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.log("⊘ no browser — nothing shot"); process.exit(1); }
let n = 0;
for (const [course, id, step, lang, w, h, outdir, name] of JOBS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const url = `${server.base}/${lang}/${course}/${id}?step=${step}`;
  const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => null);
  if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
  await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
  /* fonts bounded (the ar@360 hang class — fallback-is-the-truth) */
  await page.evaluate(() => Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, 4000)),
  ])).catch(() => {});
  await page.waitForTimeout(2400); /* the law's settle */
  const file = join(outdir, `${name}.png`);
  await page.screenshot({ path: file });
  console.log(`shot ${file}`);
  n++;
  await ctx.close();
}
await browser.close();
console.log(`w7c sprint shooter: ${n} frame(s)`);
process.exit(0);
