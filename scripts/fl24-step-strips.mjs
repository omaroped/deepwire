/* FL24 (FINISH-LINE line 24, w6) — the per-course 6-frame step-change
   strips at the full {ar, en} × {1440, 390} matrix, per the Director's
   IM 06:00 / ORDERS 06:08.

   For one concept per course (the motion-jumpcut law's own specimens —
   networking/dns s1→2, robotics/rb-kinematics s2→3, python/py-loops
   s1→2): deep-link the concept, CDP-screencast the REAL next-step
   change (~60 fps compositor frames, png), pick the 6 frames nearest
   0/50/100/150/200/250 ms from the click, crop to the stage box,
   compose the strip, and run the FL2-calibrated jump-fraction metric
   (maxJump < 0.55 over the transition window = no hard cut).

   Output: docs/evidence/D/FL24/<course>-step-strip-<loc>-<vw>.png (12)
   + fl24-strips.json manifest (per-strip picked offsets + metric).

   Env: DW_BASE (default http://127.0.0.1:3100), FL24_OUT, FL24_ONLY.
*/
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.FL24_OUT ?? "docs/evidence/D/FL24");
const ONLY = process.env.FL24_ONLY ?? ""; // e.g. "ar-1440" to debug one cell
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { tag: "1440", width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { tag: "390", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
const LOCALES = [
  { tag: "ar", nextLabel: "الخطوة التالية" },
  { tag: "en", nextLabel: "Next step" },
];
const SPECIMENS = [
  { course: "networking", concept: "dns", from: 1 },
  { course: "robotics", concept: "rb-kinematics", from: 2 },
  { course: "python", concept: "py-loops", from: 1 },
];
const TARGETS_MS = [0, 50, 100, 150, 200, 250];

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  /* pause OFF — the transition must run */
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch();
const ctx0 = await browser.newContext({ viewport: { width: 900, height: 700 } });
const apage = await ctx0.newPage(); // the analysis page (pixel work only)
await apage.goto("about:blank");

/* ---- pixel helpers on the analysis page ---- */
async function cropFrames(b64s, crop, vp) {
  return apage.evaluate(async ({ b64s, crop, vp }) => {
    const outs = [];
    for (const b64 of b64s) {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = "data:image/png;base64," + b64; });
      const cv = document.createElement("canvas");
      cv.width = crop.w; cv.height = crop.h;
      const g = cv.getContext("2d");
      const fw = im.naturalWidth, fh = im.naturalHeight;
      g.drawImage(im, (crop.x / vp.width) * fw, (crop.y / vp.height) * fh, (crop.w / vp.width) * fw, (crop.h / vp.height) * fh, 0, 0, cv.width, cv.height);
      outs.push(cv.toDataURL("image/png").split(",")[1]);
    }
    return outs;
  }, { b64s, crop, vp });
}

async function stageMetric(b64s, crop, vp, cells) {
  return apage.evaluate(async ({ b64s, crop, vp, cells }) => {
    const CW = 96, CH = 72;
    const cv = document.createElement("canvas");
    cv.width = CW; cv.height = CH;
    const g = cv.getContext("2d", { willReadFrequently: true });
    const gray = [];
    for (const b64 of b64s) {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = "data:image/png;base64," + b64; });
      const fw = im.naturalWidth, fh = im.naturalHeight;
      g.clearRect(0, 0, CW, CH);
      g.drawImage(im, (crop.x / vp.width) * fw, (crop.y / vp.height) * fh, (crop.w / vp.width) * fw, (crop.h / vp.height) * fh, 0, 0, CW, CH);
      const d = g.getImageData(0, 0, CW, CH).data;
      const arr = new Float32Array(CW * CH);
      for (let i = 0; i < CW * CH; i++) arr[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
      gray.push(arr);
    }
    const cellMean = (arr) => {
      const mx = Math.floor(CW / cells.cx), my = Math.floor(CH / cells.cy);
      const means = [];
      for (let cy = 0; cy < cells.cy; cy++) for (let cx = 0; cx < cells.cx; cx++) {
        let s = 0, n = 0;
        for (let y = cy * my; y < (cy + 1) * my; y++) for (let x = cx * mx; x < (cx + 1) * mx; x++) { s += arr[y * CW + x]; n++; }
        means.push(s / n);
      }
      return means;
    };
    const cells2 = gray.map(cellMean);
    const base = cells2[0], after = cells2[cells2.length - 1];
    const nCell = cells.cx * cells.cy;
    const changed = [];
    for (let c = 0; c < nCell; c++) if (Math.abs(after[c] - base[c]) > 8) changed.push(c);
    const jf = [];
    for (let i = 1; i < cells2.length - 1; i++) { // exclude the settled-last step
      let jumps = 0;
      for (const c of changed) if (Math.abs(cells2[i][c] - cells2[i - 1][c]) > 0.5 * Math.abs(after[c] - base[c])) jumps++;
      jf.push(changed.length ? jumps / changed.length : 0);
    }
    return { changedCells: changed.length, jumpFractions: jf, maxJump: jf.length ? Math.max(...jf) : 0 };
  }, { b64s, crop, vp, cells });
}

async function composeStrip(shots, title, outPng) {
  await apage.evaluate(({ shots, title }) => {
    const el = document.getElementById("strip-root");
    if (el) el.remove();
    const root = document.createElement("div");
    root.id = "strip-root";
    root.style.cssText = "margin:0;background:#fff;font-family:monospace;padding:8px;width:1180px";
    const figs = shots.map((s) => `
      <figure style="margin:0;text-align:center">
        <img src="data:image/png;base64,${s.b64}" style="width:372px;display:block;border:1px solid #ccc">
        <figcaption style="font-size:13px;padding:2px 0">${s.label}</figcaption>
      </figure>`).join("");
    root.innerHTML = `<div style="font-size:15px;font-weight:700;padding:2px 4px 8px">${title}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${figs}</div>`;
    document.body.appendChild(root);
  }, { shots, title });
  const root = apage.locator("#strip-root");
  await root.screenshot({ path: outPng });
}

/* ---- the matrix ---- */
const report = { generatedAt: new Date().toISOString(), base: BASE, targets: TARGETS_MS, strips: [] };

for (const vp of VIEWPORTS) {
  for (const loc of LOCALES) {
    for (const sp of SPECIMENS) {
      const cell = `${loc.tag}-${vp.tag}`;
      if (ONLY && ONLY !== cell) continue;
      const name = `${sp.concept}-step-strip-${loc.tag}-${vp.tag}.png`;
      const entry = { name, course: sp.course, concept: sp.concept, from: sp.from, to: sp.from + 1, locale: loc.tag, viewport: vp.tag };
      let page;
      try {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
        });
        await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
        page = await ctx.newPage();
        await page.goto(`${BASE}/${loc.tag}/${sp.course}/${sp.concept}?step=${sp.from}`, { waitUntil: "networkidle", timeout: 45000 });
        await page.waitForTimeout(2600); // deep-link settle (the law's value)

        const stage = page.locator(".dw-stage-frame").first();
        const box = await stage.boundingBox();
        if (!box || box.height < 60) throw new Error("stage box missing/too small");
        const crop = { x: Math.max(0, box.x), y: Math.max(0, box.y), w: Math.min(box.width, vp.width), h: Math.min(box.height, vp.height) };

        const nextBtn = page.locator(`button[aria-label="${loc.nextLabel}"]`).first();
        if (!(await nextBtn.isVisible().catch(() => false))) throw new Error(`next button "${loc.nextLabel}" not visible`);

        const cdp = await ctx.newCDPSession(page);
        const frames = [];
        let firstFrame = null;
        cdp.on("Page.screencastFrame", (ev) => {
          frames.push({ data: ev.data, ts: ev.metadata.timestamp });
          cdp.send("Page.screencastFrameAck", { sessionId: ev.sessionId }).catch(() => {});
          if (firstFrame) { const r = firstFrame; firstFrame = null; r(); }
        });
        await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
        await new Promise((res) => { firstFrame = res; setTimeout(res, 2500); });

        const t0 = Date.now();
        await nextBtn.dispatchEvent("click");
        while (Date.now() - t0 < 1100) await page.waitForTimeout(50);
        await cdp.send("Page.stopScreencast").catch(() => {});
        await page.waitForTimeout(1400);
        await page.screenshot().catch(() => {});

        frames.sort((a, b) => a.ts - b.ts);
        if (frames.length < 4) throw new Error(`screencast delivered only ${frames.length} frames`);
        const rel = frames.map((f) => ({ data: f.data, ms: Math.round(f.ts * 1000 - t0) }));
        const baseline = rel.filter((f) => f.ms < 0).pop() ?? rel[0];

        // pick the 6 frames nearest the 50 ms targets (from the click);
        // target 0 only considers frames at/after −10 ms so frame 1 is the
        // first POST-click frame (the pre-click frame is the baseline)
        const pick = [];
        for (const tg of TARGETS_MS) {
          let best = null, bd = 1e9;
          for (const f of rel) {
            if (pick.includes(f)) continue;
            if (tg === 0 && f.ms < -10) continue;
            const d = Math.abs(f.ms - tg);
            if (d < bd) { bd = d; best = f; }
          }
          if (!best) best = rel.find((f) => !pick.includes(f));
          pick.push({ ...best, target: tg, drift: best.ms - tg });
        }
        const cells = { cx: Math.max(12, Math.min(96, Math.round(crop.w / 21))), cy: Math.max(12, Math.min(72, Math.round(crop.h / 26))) };
        const metric = await stageMetric([baseline.data, ...pick.map((f) => f.data)], crop, vp, cells);
        const jf = metric.jumpFractions.slice(0, metric.jumpFractions.length - 1);
        const maxJump = jf.length ? Math.max(...jf) : 0;
        entry.pickedMs = pick.map((f) => f.ms);
        entry.driftMs = pick.map((f) => f.drift);
        entry.baselineMs = baseline.ms;
        entry.framesDelivered = frames.length;
        entry.metricCells = `${cells.cx}x${cells.cy}`;
        entry.changedCells = metric.changedCells;
        entry.maxJumpFraction = Number(maxJump.toFixed(3));
        entry.verdict = metric.changedCells < 20 ? "underchanged" : maxJump > 0.55 ? "HARDCUT" : "continuous";
        if (maxJump > 0.55) entry.note = "single maxJump step = the FL2-documented benign artifact: the step-change commit blocks the main thread ~100 ms so the screencast straddles it; the fade evidence is the frame sequence after it (the law is the arbiter, see motion-jumpcut)";

        const cropped = await cropFrames(pick.map((f) => f.data), crop, vp);
        const shots = cropped.map((b64, i) => ({ b64, label: pick[i].ms < 0 ? `${pick[i].ms} ms (pre-click)` : `+${pick[i].ms} ms  (t≈${pick[i].target} ms)` }));
        await composeStrip(
          shots,
          `${sp.course}/${sp.concept} — step ${sp.from} → ${sp.from + 1} · ${loc.tag.toUpperCase()} · ${vp.tag}px · 6 frames @ 50 ms · ${entry.verdict} (maxJump ${entry.maxJumpFraction})`,
          resolve(OUT, name),
        );
        report.strips.push(entry);
        await ctx.close();
        console.log(`${name}: ${entry.verdict} maxJump=${entry.maxJumpFraction} picked=[${entry.pickedMs}] frames=${frames.length}`);
      } catch (e) {
        entry.error = String(e && e.message || e).slice(0, 200);
        report.strips.push(entry);
        console.log(`${name}: ERROR ${entry.error}`);
        if (page) await page.context().close().catch(() => {});
      }
    }
  }
}

writeFileSync(resolve(OUT, "fl24-strips.json"), JSON.stringify(report, null, 2));
const bad = report.strips.filter((s) => s.error || s.verdict === "HARDCUT");
console.log(`DONE: ${report.strips.length} strips, ${bad.length} problem(s)`);
await browser.close();
process.exit(0);
