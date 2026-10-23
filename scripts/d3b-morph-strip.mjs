/* D3b — morph evidence REDO (Director review 15:14): the strip must PROVE
   the 600 ms §7 morph instead of hoping wall-clock capture lands near the
   grid. The page clock (performance.now + the rAF timestamp) is mocked from
   this script and stepped in exact +100 ms increments from the press, so
   every frame renders the morph at exactly t = 0,100,200,300,400,500 ms.
   Two strips: forward 2→3 (T1/T2) and back 3→2 (T5 back = reverse).
   Each tile is the stage element at native width (asserted ≥ 640 px),
   cropped to the stage — no blank canvas margins.
   The app ships no evidence hook: only this script touches the clock.
   Usage: bun run build && bun run start &  then  node scripts/d3b-morph-strip.mjs */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D3b");
const TMP = resolve(".next/tmp-d3b-frames");
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

const FRAME_MS = [0, 100, 200, 300, 400, 500];
const STAGE_SEL = 'svg[viewBox="0 0 960 540"]';
const NEXT = "الخطوة التالية";
const PREV = "الخطوة السابقة";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

/* the clock shim: __dwClock(ms) freezes the JS clock at ms; __dwClock(null)
   restores real time. The morph tick receives the frozen value as its rAF
   timestamp, so (now - startedAt) is exactly what this script sets. */
await ctx.addInitScript(() => {
  const realNow = performance.now.bind(performance);
  const realRaf = window.requestAnimationFrame.bind(window);
  let frozen = null;
  performance.now = () => (frozen !== null ? frozen : realNow());
  window.requestAnimationFrame = (cb) => realRaf((ts) => cb(frozen !== null ? frozen : ts));
  window.__dwClock = (ms) => { frozen = ms; };
});
const page = await ctx.newPage();

async function dismissTerms() {
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) {
    await accept.click();
    await page.waitForTimeout(300);
  }
}

async function settleStill(url, name) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await dismissTerms();
  const stage = page.locator(STAGE_SEL).first();
  await stage.screenshot({ path: resolve(OUT, name) });
  return stage;
}

/* one morph strip: arm the frozen clock at BASE, press, step +100 ms per
   frame, unfreeze, let the morph settle for the "after" still */
async function morphStrip(stage, buttonName, tag, url) {
  const base = 73000; /* arbitrary frozen origin for the press */
  const frames = [];
  for (let i = 0; i < FRAME_MS.length; i++) {
    if (i === 0) {
      await page.evaluate((ms) => window.__dwClock(ms), base);
      await page.getByRole("button", { name: buttonName }).dispatchEvent("click");
    } else {
      await page.evaluate((ms) => window.__dwClock(ms), base + FRAME_MS[i]);
    }
    await page.waitForTimeout(90); /* let a real compositor frame commit */
    const f = resolve(TMP, `${tag}-frame-${i}.png`);
    await stage.screenshot({ path: f });
    frames.push({ f, ms: FRAME_MS[i] });
  }
  await page.evaluate(() => window.__dwClock(null)); /* resume → settle */
  await page.waitForTimeout(1400);
  return frames;
}

async function composeStrip(frames, tag, caption) {
  const box = await page.locator(STAGE_SEL).first().boundingBox();
  if (!box || box.width < 640) {
    throw new Error(`stage too narrow for the ≥640 px rule: ${box?.width}`);
  }
  const tileW = Math.round(box.width);
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const cells = frames
    .map(
      (x, i) =>
        `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${tileW}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0 8px">frame ${i + 1} · press +${x.ms} ms</figcaption></figure>`
    )
    .join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(3,${tileW}px);gap:4px;padding:6px">
${cells}
</div>
<p style="padding:0 8px;max-width:${tileW * 3 + 24}px">${caption}</p>
</body></html>`;
  writeFileSync(resolve(TMP, `${tag}.html`), html);
  const p2 = await ctx.newPage();
  await p2.setViewportSize({ width: tileW * 3 + 24, height: 900 });
  await p2.goto(`file://${resolve(TMP, `${tag}.html`)}`, { waitUntil: "networkidle" });
  await p2.screenshot({ path: resolve(OUT, `${tag}.png`), fullPage: true });
  await p2.close();
  console.log(`${tag}: ${frames.length} tiles @ ${tileW}px, t = ${frames.map((x) => x.ms).join("/")}`);
}

/* ---------- forward strip: step 2 → 3 (T1 morph, T2 leave/enter) ---------- */
let stage = await settleStill(`${BASE}/ar/robotics/rb-kinematics?step=2`, "rb-kinematics-s2-before.png");
const fwd = await morphStrip(stage, NEXT, "rb-kinematics-morph-fwd-2to3-strip");
await stage.screenshot({ path: resolve(OUT, "rb-kinematics-s3-after.png") });
await composeStrip(
  fwd,
  "rb-kinematics-morph-fwd-2to3-strip",
  "rb-kinematics · step 2 → 3 (DOF → FK chain) · the 600 ms §7 morph clock-driven from the press: frames at exactly +0…+500 ms. The arm is ONE persistent object (T1) — base tweens 250→520 px; the leaving step fades across the first 200 ms (T2); the FK step mounts only after settle and then plays its own intro.",
);

/* ---------- back strip: step 3 → 2 (T5 back = reverse) ---------- */
stage = await settleStill(`${BASE}/ar/robotics/rb-kinematics?step=3`, "rb-kinematics-s3-before.png");
const back = await morphStrip(stage, PREV, "rb-kinematics-morph-back-3to2-strip");
await stage.screenshot({ path: resolve(OUT, "rb-kinematics-s2-after-back.png") });
await composeStrip(
  back,
  "rb-kinematics-morph-back-3to2-strip",
  "rb-kinematics · step 3 → 2 (T5 back = reverse) · the SAME 600 ms tween run backwards from the press: the arm glides 520→250 px through the identical anchors; the outgoing FK step fades in the first 200 ms and the DOF step mounts after settle.",
);

await browser.close();
console.log("D3b strips composed in docs/evidence/D/D3b/");
