/* D24 probe — what does nat@390 actually render? (the phoneHidden gate,
   ORDERS 10:20: "a phoneHidden scene … stays a Director note") */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const OUT = resolve("docs/evidence/D/D24-net-strip/nat");
mkdirSync(OUT, { recursive: true });
const server = await import("../tests/ci/standalone-server.mjs").then((m) => m.ensureStandaloneServer());
if (!server.up) { console.log("server down"); process.exit(1); }
const browser = await chromium.launch();

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" }),
  "deepwire-settings-v1": JSON.stringify({ state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }),
};

for (const loc of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, SEEDS);
  const page = await ctx.newPage();
  await page.goto(`${server.base}/${loc}/networking/nat?step=1`, { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(2600);
  const probe = await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button[aria-label]")].map((b) => b.getAttribute("aria-label"));
    const nextBtn = document.querySelector('button[aria-label="Next step"], button[aria-label="الخطوة التالية"]');
    const stage = document.querySelector(".dw-stage-frame");
    const stageBox = stage ? stage.getBoundingClientRect() : null;
    const bodyText = (document.body.innerText || "").split("\n").map((t) => t.trim()).filter(Boolean).slice(0, 24);
    return {
      url: location.href,
      nextBtnPresent: !!nextBtn,
      nextBtnVisible: nextBtn ? !!(nextBtn.offsetWidth || nextBtn.offsetHeight || nextBtn.getClientRects().length) : false,
      stagePresent: !!stage,
      stageBox: stageBox ? { x: Math.round(stageBox.x), y: Math.round(stageBox.y), w: Math.round(stageBox.width), h: Math.round(stageBox.height) } : null,
      ariaLabels: btn.slice(0, 12),
      textSample: bodyText,
    };
  });
  console.log(JSON.stringify(probe, null, 2));
  await page.screenshot({ path: resolve(OUT, `phonehidden-gate-390-${loc}.png`), fullPage: true });
  writeFileSync(resolve(OUT, `phonehidden-probe-390-${loc}.json`), JSON.stringify(probe, null, 2));
  await ctx.close();
}
await browser.close();
await server.stop();
console.log("probe done");
