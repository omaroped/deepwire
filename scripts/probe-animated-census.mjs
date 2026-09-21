/* S111 triage step 4: full census of animated elements in the frame —
   what still moves after the freeze, and by what mechanism. */
import { chromium } from "playwright";
import { launchOptions, contextOptions } from "./render-env.mjs";

const URL = process.argv[2] ?? "http://localhost:3100/audit?scene=py-loops&lang=en&theme=terminal&mode=guided&step=4&stepT=0.5";
const runner = (await import("../tests/audit/in-page-audit.js")).default ?? (await import("../tests/audit/in-page-audit.js"));

const browser = await chromium.launch(launchOptions());
const ctx = await browser.newContext(contextOptions());
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
await page.evaluate(runner, { mode: "guided", phase: 0, tol: 2 });

const census = await page.evaluate(async () => {
  const stage = document.querySelector("[data-audit-root] > svg");
  const sr = stage.getBoundingClientRect();
  const out = [];
  for (const el of stage.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    const x = r.left - sr.left, y = r.top - sr.top;
    if (x > 260 || x < 180 || y > 420 || y < 300) continue;
    const anims = el.getAnimations ? el.getAnimations({ subtree: false }) : [];
    const cs = getComputedStyle(el);
    const moving = cs.animationName !== "none" || cs.transition !== "all 0s ease 0s" || anims.length > 0;
    if (!moving) continue;
    const detail = anims.map((a) => `${a.constructor.name}${a.playState ? ":" + a.playState : ""}`).join(",");
    out.push(`${el.tagName}.${String(el.getAttribute("class") ?? "").slice(0, 40)} @(${x.toFixed(0)},${y.toFixed(0)}) ${r.width.toFixed(0)}×${r.height.toFixed(0)} animName=${cs.animationName} anims=[${detail}] opacity=${cs.opacity}`);
  }
  return out;
});
console.log(census.join("\n") || "no CSS/WAAPI-animated elements in region");
await browser.close();
