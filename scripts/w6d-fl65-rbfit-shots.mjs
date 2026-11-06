/* w6d FL65 phone-fit shooter — the AFTER frames for one robotics concept
   (argv[2] = rb-sensors | rb-actuators): AR+EN × 390+360 × s1..s5 = 20
   frames from ONE standalone build of the fixed tree, full-viewport
   (the one-screen-fit story: stage band + narration card + player).
   Evidence tooling only: reuses the law harness's server+browser
   (standalone-server.mjs, the DW_CHROME fallback convention, the
   AUDIT_BASE_URL convention the laws accept). No src bytes. Consent
   seeded before paint (the census contract). */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = process.argv[2];
const KNOWN = { "rb-sensors": ["sensors", "frames-sensors"], "rb-actuators": ["actuators", "frames-actuators"] };
if (!KNOWN[CONCEPT]) {
  console.log("usage: bun scripts/w6d-fl65-rbfit-shots.mjs rb-sensors|rb-actuators");
  process.exit(1);
}
const [short, dir] = KNOWN[CONCEPT];
const OUT = join(process.cwd(), "docs", "evidence", "D", "FL65-RBFIT", dir);
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* [lang, w, h, step] — 2 langs × 2 widths × 5 steps */
const JOBS = ["ar", "en"].flatMap((lang) =>
  [[390, 844], [360, 740]].flatMap(([w, h]) =>
    [1, 2, 3, 4, 5].map((step) => [lang, w, h, step]),
  ),
);

const server = process.env.AUDIT_BASE_URL
  ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, "") }
  : await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.log("⊘ no browser — nothing shot"); process.exit(1); }
let n = 0;
for (const [lang, w, h, step] of JOBS) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const url = `${server.base}/${lang}/robotics/${CONCEPT}?step=${step}`;
  const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(() => null);
  if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
  await page.waitForSelector('[role="dialog"]', { timeout: 20000 }).catch(() => {});
  /* fonts bounded (the ar@360 hang class — fallback-is-the-truth) */
  await page.evaluate(() => Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, 6000)),
  ])).catch(() => {});
  await page.waitForTimeout(2600); /* the settle */
  const file = join(OUT, `${short}-fit-${w}-${lang}-s${step}.png`);
  await page.screenshot({ path: file });
  console.log(`shot ${file}`);
  n++;
  await ctx.close();
}
await browser.close();
console.log(`w6d ${CONCEPT} phone-fit shooter: ${n} frame(s)`);
process.exit(0);
