/* w6d labelx rb-kinematics shooter — the AFTER frames for the fixed tree:
   AR+EN × 1440/390/360 × s1..s6 = 36 frames at deviceScaleFactor 2
   (the ORDERS 07:40 frame contract), full viewport, one standalone build.
   Evidence tooling only: reuses the law harness (standalone-server.mjs,
   the DW_CHROME fallback convention). No src bytes. Consent seeded
   before paint (the census contract). Fonts bounded (the ar390 hang
   class — fallback-is-the-truth). */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = "rb-kinematics";
const OUT = join(process.cwd(), "docs", "evidence", "D", "LABELX", "w6d", "rb-kinematics", "frames");
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const SIZES = [
  { tag: 1440, w: 1440, h: 900, mobile: false },
  { tag: 390, w: 390, h: 844, mobile: true },
  { tag: 360, w: 360, h: 740, mobile: true },
];
const JOBS = ["ar", "en"].flatMap((lang) =>
  SIZES.flatMap(({ tag, w, h, mobile }) =>
    [1, 2, 3, 4, 5, 6].map((step) => ({ lang, tag, w, h, mobile, step })),
  ),
);

const server = process.env.AUDIT_BASE_URL
  ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, "") }
  : await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.log("⊘ no browser — nothing shot"); process.exit(1); }
let n = 0;
const shot = [];
for (const { lang, tag, w, h, mobile, step } of JOBS) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile,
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
    (document.fonts ? document.fonts.ready : Promise.resolve()),
    new Promise((r) => setTimeout(r, 6000)),
  ])).catch(() => {});
  await page.waitForTimeout(2600);
  const file = join(OUT, `after-rb-kinematics-s${step}-${lang}-${tag}.png`);
  await page.screenshot({ path: file, timeout: 30000 }).catch((e) => {
    console.log(`⊘ shot failed ${file}: ${String(e).split("\n")[0].slice(0, 80)}`);
  });
  if (!shot.includes(file)) shot.push(file);
  n++;
  await ctx.close().catch(() => {});
}
await browser.close().catch(() => {});
if (!process.env.AUDIT_BASE_URL) await server.stop().catch(() => {});
writeFileSync(join(OUT, "SHOTS.txt"), shot.map((f) => f.split("/").pop()).sort().join("\n") + "\n");
console.log(`shot ${n} jobs, ${shot.length} frames -> ${OUT}`);
