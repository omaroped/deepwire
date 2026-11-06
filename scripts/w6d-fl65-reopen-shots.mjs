/* w6d FL65 reopen shooter — the AR+EN frames for one reopened python
   concept (argv[2] = concept id, argv[3] = comma step list, argv[4] =
   short tag): AR+EN × 390+360 × the ordered steps, full-viewport, from
   ONE standalone build of the fixed tree. Evidence tooling only: the
   law harness's server+browser conventions (standalone-server.mjs,
   AUDIT_BASE_URL, consent seeded before paint). No src bytes. */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = process.argv[2];
const STEPS = (process.argv[3] || "1").split(",").map(Number);
const SHORT = process.argv[4] || CONCEPT;
if (!CONCEPT) {
  console.log("usage: bun scripts/w6d-fl65-reopen-shots.mjs <concept> <steps> <short>");
  process.exit(1);
}
const OUT = join(process.cwd(), "docs", "evidence", "D", "FL65", "w6d-reopens", SHORT, "frames");
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* [lang, w, h, step] — 2 langs × 2 widths × the ordered steps */
const JOBS = ["ar", "en"].flatMap((lang) =>
  [[390, 844], [360, 740]].flatMap(([w, h]) =>
    STEPS.map((step) => [lang, w, h, step]),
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
  const url = `${server.base}/${lang}/python/${CONCEPT}?step=${step}`;
  const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(() => null);
  if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
  await page.waitForSelector('[role="dialog"]', { timeout: 20000 }).catch(() => {});
  /* fonts bounded (the ar@360 hang class — fallback-is-the-truth) */
  await page.evaluate(() => Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, 6000)),
  ])).catch(() => {});
  await page.waitForTimeout(2600); /* the settle */
  const file = join(OUT, `${SHORT}-reopen-${w}-${lang}-s${step}.png`);
  await page.screenshot({ path: file });
  console.log(`shot ${file}`);
  n++;
  await ctx.close();
}
console.log(`${n} frames → ${OUT}`);
await browser.close();
process.exit(0);
