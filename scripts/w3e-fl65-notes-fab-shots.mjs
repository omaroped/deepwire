/* FL65-w3e class-2 frames — the §8 notes unit clear of the fixed chrome
   (ORDERS 21:58): the notes surface at the READING REST (block:center —
   the pinned state the Director's evidence frame captured), AR+EN ×
   390/360 + 1440. Per-frame geometry: the unit header vs the sticky bar
   and note row 3 vs the lifted FAB band (the law's own measures).
   Output: docs/evidence/D/FL65/w3e/frames-notes/ + MD5SUMS + report. */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = resolve("docs/evidence/D/FL65/w3e/frames-notes");
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const CELLS = [
  { loc: "ar", vw: { width: 1440, height: 900 }, tag: "1440" },
  { loc: "en", vw: { width: 1440, height: 900 }, tag: "1440" },
  { loc: "ar", vw: { width: 390, height: 844 }, tag: "390" },
  { loc: "en", vw: { width: 390, height: 844 }, tag: "390" },
  { loc: "ar", vw: { width: 360, height: 740 }, tag: "360" },
  { loc: "en", vw: { width: 360, height: 740 }, tag: "360" },
];

const PROBE = () => {
  const dlg = document.querySelector(".concept-overlay-dialog");
  const fab = document.querySelector("[data-tutor-fab]");
  const bandTop = fab ? fab.getBoundingClientRect().top : null;
  const sec = document.getElementById("real-world");
  if (!dlg || !sec || bandTop == null) return { missing: true };
  const hdr = sec.querySelector("h2");
  const rows = sec.querySelectorAll("ol li");
  const row3 = rows[rows.length - 1];
  const chrome = dlg.querySelector(".dw-land-header");
  sec.scrollIntoView({ block: "center", behavior: "instant" });
  return new Promise((res) => {
    requestAnimationFrame(() => {
      const cB = chrome.getBoundingClientRect().bottom;
      const hT = hdr.getBoundingClientRect().top;
      const r3B = row3.getBoundingClientRect().bottom;
      res({
        chromeB: +cB.toFixed(1),
        hdrTop: +hT.toFixed(1),
        row3Bot: +r3B.toFixed(1),
        bandTop: +bandTop.toFixed(1),
        hdrAir: +(hT - cB).toFixed(1),
        bandAir: +(bandTop - r3B).toFixed(1),
        rows: rows.length,
      });
    });
  });
};

const server = await ensureStandaloneServer();
const browser = await launchChromium();
const report = [];
for (const c of CELLS) {
  const ctx = await browser.newContext({ viewport: c.vw, deviceScaleFactor: 2, isMobile: c.vw.width < 800, hasTouch: c.vw.width < 800, serviceWorkers: "block" });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  await page.goto(`${server.base}/${c.loc}/robotics/rb-planning?step=1`, { waitUntil: "load", timeout: 45000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2400);
  const geom = await page.evaluate(PROBE);
  await page.waitForTimeout(400);
  const file = join(OUT, `fl65-rb-planning-notes-${c.tag}-${c.loc}.png`);
  await page.screenshot({ path: file, fullPage: false });
  const md5 = createHash("md5").update(readFileSync(file)).digest("hex");
  report.push({ cell: `notes-${c.tag}-${c.loc}`, file: `fl65-rb-planning-notes-${c.tag}-${c.loc}.png`, md5, geom });
  console.log(`notes ${c.tag} ${c.loc}: hdrAir ${geom.hdrAir} bandAir ${geom.bandAir} (row3 ${geom.row3Bot} vs band ${geom.bandTop}) md5 ${md5.slice(0, 10)}`);
  await ctx.close();
}
writeFileSync(join(OUT, "frames-report.json"), JSON.stringify(report, null, 1) + "\n");
writeFileSync(join(OUT, "MD5SUMS.txt"), report.map((r) => `${r.md5}  ${r.file}`).join("\n") + "\n");
await browser.close();
await server.stop();
console.log("FRAMES DONE");
