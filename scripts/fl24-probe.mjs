/* FL24 probe: dump step buttons + stage boxes for given cells. */
import { chromium } from "playwright";

const BASE = "http://127.0.0.1:3100";
const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" }),
  "deepwire-settings-v1": JSON.stringify({ state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }),
};
const CELLS = [
  { loc: "ar", vp: { tag: "390", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
  { loc: "ar", vp: { tag: "1440", width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false } },
];
const url = (loc, c) => `${BASE}/${loc}/${c.course}/${c.concept}?step=${c.from}`;
const SPECS = [
  { course: "networking", concept: "dns", from: 1 },
  { course: "robotics", concept: "rb-kinematics", from: 2 },
  { course: "python", concept: "py-loops", from: 1 },
];

const browser = await chromium.launch();
for (const cell of CELLS) {
  for (const sp of SPECS) {
    const ctx = await browser.newContext({ viewport: { width: cell.vp.width, height: cell.vp.height }, deviceScaleFactor: cell.vp.deviceScaleFactor, isMobile: cell.vp.isMobile, hasTouch: cell.vp.hasTouch });
    await ctx.addInitScript((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, SEEDS);
    const page = await ctx.newPage();
    try {
      await page.goto(url(cell.loc, sp), { waitUntil: "networkidle", timeout: 45000 });
      await page.waitForTimeout(2600);
      const info = await page.evaluate(() => {
        const btns = [...document.querySelectorAll("button")].map((b) => b.getAttribute("aria-label")).filter((l) => l && /التالي|Next|السابق|Previous/.test(l));
        const frames = [...document.querySelectorAll(".dw-stage-frame")].map((el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), vis: cs.display !== "none" && cs.visibility !== "hidden" && r.width > 1 };
        });
        const steps = [...document.querySelectorAll(".dw-stage-step")].length;
        const ghosts = [...document.querySelectorAll(".dw-step-ghost")].length;
        return { btns, frames, steps, ghosts };
      });
      console.log(`${cell.loc}-${cell.vp.tag} ${sp.course}/${sp.concept}:`, JSON.stringify(info));
    } catch (e) {
      console.log(`${cell.loc}-${cell.vp.tag} ${sp.course}/${sp.concept}: ERROR ${String(e).split("\n")[0].slice(0, 120)}`);
    }
    await ctx.close();
  }
}
await browser.close();
process.exit(0);
