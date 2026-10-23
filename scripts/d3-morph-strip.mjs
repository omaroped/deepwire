/* D3 — rb-kinematics step-morph strip (Director §9 D3): a 6-frame
   strip of ONE step change (frames ≈ every 100 ms while the 600 ms
   morph runs), composed into one PNG. Also drops settled stills of
   the two steps as context.
   Usage: node scripts/d3-morph-strip.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D3");
const TMP = resolve(".next/tmp-d3-frames");
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

/* deep link to step 3 (index 2) — a fresh mount renders static (no morph) */
await page.goto(`${BASE}/ar/robotics/rb-kinematics?step=2`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const stage = page.locator('svg[viewBox="0 0 960 540"]').first();
/* dismiss the terms bar if it is up */
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) {
  await accept.click();
  await page.waitForTimeout(300);
}
await stage.screenshot({ path: resolve(OUT, "rb-kinematics-s2-before.png") });

/* warm the screenshot pipeline so frame 0 lands near t=0 */
await stage.screenshot({ path: resolve(TMP, "warmup.png") });

/* fire the step change and grab 6 frames ≈ every 100 ms */
const t0 = Date.now();
/* dispatch (no actionability wait) so frame 0 lands near t=0 */
await page.getByRole("button", { name: "الخطوة التالية" }).dispatchEvent("click");
const frames = [];
for (let i = 0; i < 6; i++) {
  const f = resolve(TMP, `frame-${i}.png`);
  await stage.screenshot({ path: f });
  frames.push({ f, ms: Date.now() - t0 });
}
console.log("frame times(ms):", frames.map((x) => x.ms).join(", "));
await page.waitForTimeout(1400);
await stage.screenshot({ path: resolve(OUT, "rb-kinematics-s3-after.png") });

/* compose the strip: 6 frames in a row with elapsed-ms captions */
const { readFileSync } = await import("node:fs");
const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
const imgs = frames.map((x) => b64(x.f));
const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:flex;gap:4px;padding:6px">
${frames
  .map(
    (x, i) =>
      `<figure style="margin:0;text-align:center"><img src="${imgs[i]}" style="width:318px;display:block"><figcaption>frame ${i + 1} · +${x.ms} ms</figcaption></figure>`
  )
  .join("\n")}
</div>
<p style="padding:0 8px">rb-kinematics · step 2 → 3 (DOF → FK) · the 600 ms §7 morph: the arm is ONE persistent object — its base tweens 250→520 px while the leaving overlays fade (200 ms) and the entering step mounts after settle (its own FK sweep then runs on the step clock).</p>
</body></html>`;
writeFileSync(resolve(TMP, "strip.html"), html);
const page2 = await ctx.newPage();
await page2.goto(`file://${resolve(TMP, "strip.html")}`, { waitUntil: "networkidle" });
await page2.screenshot({ path: resolve(OUT, "rb-kinematics-morph-strip.png"), fullPage: true });
console.log("strip composed");
await browser.close();
