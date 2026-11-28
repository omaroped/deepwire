/* FL65-w3e class-1 frames — the rb-planning phone stage fix (ORDERS
   21:58): AR+EN × 1440 (s1, the desktop regression proof — the desktop
   scene is byte-untouched) + 390/360 (s1 + s5, the fixed stage; s5 =
   the Director-named known red). Consent seeded pre-paint, fonts
   settled, per-frame geometry read from the served DOM (the
   rb-planning-phone-fit law's own measures) and stated in VIEWED.
   Output: docs/evidence/D/FL65/w3e/frames/ + MD5SUMS + frames-report.json. */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = resolve("docs/evidence/D/FL65/w3e/frames");
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const CELLS = [
  { loc: "ar", vw: { width: 1440, height: 900 }, step: 1, tag: "s1-1440" },
  { loc: "en", vw: { width: 1440, height: 900 }, step: 1, tag: "s1-1440" },
  { loc: "ar", vw: { width: 390, height: 844 }, step: 1, tag: "s1-390" },
  { loc: "en", vw: { width: 390, height: 844 }, step: 1, tag: "s1-390" },
  { loc: "ar", vw: { width: 360, height: 740 }, step: 1, tag: "s1-360" },
  { loc: "en", vw: { width: 360, height: 740 }, step: 1, tag: "s1-360" },
  { loc: "ar", vw: { width: 390, height: 844 }, step: 5, tag: "s5-390" },
  { loc: "en", vw: { width: 390, height: 844 }, step: 5, tag: "s5-390" },
  { loc: "ar", vw: { width: 360, height: 740 }, step: 5, tag: "s5-360" },
  { loc: "en", vw: { width: 360, height: 740 }, step: 5, tag: "s5-360" },
];

const GEOM = () => {
  const frame = document.querySelector(".dw-stage-frame");
  const svg = frame ? frame.querySelector("svg") : null;
  if (!frame || !svg) return { noStage: true };
  const fr = frame.getBoundingClientRect();
  const sr = svg.getBoundingClientRect();
  return {
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    svgH: +sr.height.toFixed(1),
    frameW: +fr.width.toFixed(1),
  };
};

const server = await ensureStandaloneServer();
const browser = await launchChromium();
const report = [];
for (const c of CELLS) {
  const ctx = await browser.newContext({ viewport: c.vw, deviceScaleFactor: 2, isMobile: c.vw.width < 800, hasTouch: c.vw.width < 800, serviceWorkers: "block" });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  await page.goto(`${server.base}/${c.loc}/robotics/rb-planning?step=${c.step}`, { waitUntil: "load", timeout: 45000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2400);
  const geom = await page.evaluate(GEOM);
  const file = join(OUT, `fl65-rb-planning-${c.tag}-${c.loc}.png`);
  await page.screenshot({ path: file, fullPage: false });
  const md5 = createHash("md5").update(readFileSync(file)).digest("hex");
  report.push({ cell: `${c.tag}-${c.loc}`, file: `fl65-rb-planning-${c.tag}-${c.loc}.png`, md5, geom });
  console.log(`${c.tag} ${c.loc}: clip ${geom.clipPx} svgOver ${geom.svgOver} svgH ${geom.svgH} md5 ${md5.slice(0, 10)}`);
  await ctx.close();
}
writeFileSync(join(OUT, "frames-report.json"), JSON.stringify(report, null, 1) + "\n");
const sums = report.map((r) => `${r.md5}  ${r.file}`).join("\n") + "\n";
writeFileSync(join(OUT, "MD5SUMS.txt"), sums);
await browser.close();
await server.stop();
console.log("FRAMES DONE");
