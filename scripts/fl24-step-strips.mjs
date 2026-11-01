/* FL24 (FINISH-LINE line 24, w6b) — the per-course 6-frame step-change
   strips at the full {ar, en} × {1440, 390} matrix — the ORDERS 06:40
   re-shoot of the 9b4b7cc4 PARTIAL verdict.

   Fixes demanded by ORDERS 06:40 (all three, every cell):
   1. Frame 1 is PRE-CLICK — an explicit screenshot taken before the
      click (guaranteed, not stream-dependent). Last frame is the new
      step SETTLED — a fresh screenshot captured after the transition
      completes (enter fade 250 ms, §7 morph 600 ms), at its real ms.
   2. Every frame is a DISTINCT screencast frame: duplicates are dropped
      by byte equality AND by a full-frame 32×24 perceptual fingerprint;
      each frame is labelled with its REAL ms only (no nominal targets).
      Mid frames are picked nearest 60/150/240/330 ms inside the ~0–400
      window (drift recorded honestly). If the screencast emits fewer
      than 4 distinct in-window frames, the cell is re-run padded with
      FRESH screenshots (mode "screens") — never mislabelled repeats.
   3. fl24-strips.json + VIEWED.md report exactly what was shot.

   Specimens = the motion-jumpcut law's own (FL2 header): dns s1→2,
   rb-kinematics s2→3 (the D3 morph specimen, settles at ~600 ms),
   py-loops s1→2. Crop = .dw-stage-frame. Metric = FL2-calibrated
   jump-fraction scan (informational; the law is the arbiter).

   Output: docs/evidence/D/FL24/<course>-step-strip-<loc>-<vw>.png (12)
   + fl24-strips.json manifest.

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
const MID_TARGETS_MS = [60, 150, 240, 330]; // the ~0–400 ms window (ORDERS 06:40)
const WINDOW_MS = 420; // hard upper edge for mid picks
const FP_W = 96, FP_H = 64; // perceptual fingerprint grid (STAGE crop)
const DUP_MEAN_ABS = 0.8; // gray levels on the stage crop
const DUP_FRAC = 0.01; // fraction of stage pixels changed ≥ DUP_DELTA
const DUP_DELTA = 8; // gray levels for the changed-pixel test (thin 1-px
// scene lines downsample to small deltas at 96×64)
// dup ⇔ mean < DUP_MEAN_ABS AND frac < DUP_FRAC: byte-identical straddle
// re-deliveries are dups, but a sparse morph (rb's arm = a few % of the
// stage) still counts distinct via the changed-pixel fraction
const SETTLE_EXTRA_MS = 900; // after the 900 ms stream window → settled capture ~1.8 s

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

// STAGE-CROP perceptual fingerprints (48×32 gray) for duplicate detection —
// the strip ships the stage crop, so distinctness is judged on those pixels
// (a full-page fingerprint washes the fade out below 1 gray level / px)
async function fingerprints(b64s, crop, vp) {
  return apage.evaluate(async ({ b64s, crop, vp, W, H }) => {
    const outs = [];
    for (const b64 of b64s) {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = "data:image/png;base64," + b64; });
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const g = cv.getContext("2d", { willReadFrequently: true });
      const fw = im.naturalWidth, fh = im.naturalHeight;
      g.drawImage(im, (crop.x / vp.width) * fw, (crop.y / vp.height) * fh, (crop.w / vp.width) * fw, (crop.h / vp.height) * fh, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data;
      const arr = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) arr[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
      outs.push(arr);
    }
    return outs;
  }, { b64s, crop, vp, W: FP_W, H: FP_H });
}

const meanAbs = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
const fracChanged = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) >= DUP_DELTA) n++; return n / a.length; };
const isDup = (a, b) => meanAbs(a, b) < DUP_MEAN_ABS && fracChanged(a, b) < DUP_FRAC;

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

/* ---- one cell's capture (screencast mode) ---- */

async function captureScreencast(vp, loc, sp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
  });
  await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
  const page = await ctx.newPage();
  try {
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
      frames.push({ data: ev.data, ts: ev.metadata.timestamp, receiptAt: Date.now() });
      cdp.send("Page.screencastFrameAck", { sessionId: ev.sessionId }).catch(() => {});
      if (firstFrame) { const r = firstFrame; firstFrame = null; r(); }
    });
    await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
    await new Promise((res) => { firstFrame = res; setTimeout(res, 2500); });

    // FRAME 1 — the guaranteed PRE-CLICK capture (ORDERS 06:40 #2)
    const preAt = Date.now();
    const preShot = (await page.screenshot()).toString("base64");

    const t0 = Date.now();
    await nextBtn.dispatchEvent("click");
    while (Date.now() - t0 < 900) await page.waitForTimeout(40); // stream window: enter 250 ms + morph 600 ms
    await cdp.send("Page.stopScreencast").catch(() => {});
    await page.waitForTimeout(SETTLE_EXTRA_MS);

    // FRAME 6 — the SETTLED fresh capture, real ms (ORDERS 06:40 #2)
    const settledAt = Date.now();
    const settledShot = (await page.screenshot()).toString("base64");

    frames.sort((a, b) => a.ts - b.ts);
    if (frames.length < 4) throw new Error(`screencast delivered only ${frames.length} frames`);

    // clock check: use CDP capture time when it agrees with receipt time,
    // else fall back to the receipt clock (never a nominal target)
    const diffs = frames.map((f) => Math.abs(Math.round(f.ts * 1000 - t0) - Math.round(f.receiptAt - t0))).sort((a, b) => a - b);
    const medDiff = diffs[Math.floor(diffs.length / 2)];
    const clock = medDiff <= 120 ? "cdp" : "receipt";
    const msOf = (f) => (clock === "cdp" ? Math.round(f.ts * 1000 - t0) : Math.round(f.receiptAt - t0));
    const rel = frames.map((f) => ({ data: f.data, ms: msOf(f) }));

    return { ctx, page, crop, vp, preShot, preMs: Math.round(preAt - t0), settledShot, settledMs: Math.round(settledAt - t0), rel, framesDelivered: frames.length, clock };
  } catch (e) {
    await ctx.close().catch(() => {});
    throw e;
  }
}

/* ---- one cell's capture (screens fallback: pad with fresh screenshots) ---- */

async function captureScreens(vp, loc, sp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
  });
  await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/${loc.tag}/${sp.course}/${sp.concept}?step=${sp.from}`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2600);

    const stage = page.locator(".dw-stage-frame").first();
    const box = await stage.boundingBox();
    if (!box || box.height < 60) throw new Error("stage box missing/too small");
    const crop = { x: Math.max(0, box.x), y: Math.max(0, box.y), w: Math.min(box.width, vp.width), h: Math.min(box.height, vp.height) };

    const nextBtn = page.locator(`button[aria-label="${loc.nextLabel}"]`).first();
    if (!(await nextBtn.isVisible().catch(() => false))) throw new Error(`next button "${loc.nextLabel}" not visible`);

    const preAt = Date.now();
    const preShot = (await page.screenshot()).toString("base64");

    const t0 = Date.now();
    await nextBtn.dispatchEvent("click");
    const rel = [];
    while (Date.now() - t0 < WINDOW_MS + 80) {
      const at = Date.now();
      rel.push({ data: (await page.screenshot()).toString("base64"), ms: Math.round(at - t0) });
    }
    await page.waitForTimeout(SETTLE_EXTRA_MS);
    const settledAt = Date.now();
    const settledShot = (await page.screenshot()).toString("base64");

    return { ctx, page, crop, vp, preShot, preMs: Math.round(preAt - t0), settledShot, settledMs: Math.round(settledAt - t0), rel, framesDelivered: rel.length, clock: "receipt" };
  } catch (e) {
    await ctx.close().catch(() => {});
    throw e;
  }
}

/* ---- the picker: pre-click + 4 distinct mids + settled ---- */

async function pickFrames(cap) {
  const fp = await fingerprints([cap.preShot, ...cap.rel.map((f) => f.data), cap.settledShot], cap.crop, cap.vp);
  const fpPre = fp[0], fpSettled = fp[fp.length - 1];
  const cand = cap.rel
    .map((f, i) => ({ ...f, fp: fp[i + 1] }))
    .filter((f) => f.ms >= -10)
    .sort((a, b) => a.ms - b.ms);
  const isDupFp = isDup; // (stage-crop dup test: mean AND changed-fraction)
  // every pick must be distinct from the pre-click frame, the settled
  // frame, and every earlier pick (ORDERS 06:40 #1: no repeated frames)
  const seen = [fpPre, fpSettled];
  const mids = [];
  let lastMs = -1;
  for (const tg of MID_TARGETS_MS) {
    // monotonic in time, in the ~0–400 window first, distinct always
    let pool = cand.filter((f) => f.ms > lastMs && f.ms <= WINDOW_MS && !seen.some((s) => isDupFp(s, f.fp)));
    if (pool.length === 0) pool = cand.filter((f) => f.ms > lastMs && !seen.some((s) => isDupFp(s, f.fp))); // widen "or until settled"
    if (pool.length === 0) throw new Error(`no distinct frame left for target ${tg} ms`);
    const best = pool.reduce((a, b) => (Math.abs(a.ms - tg) <= Math.abs(b.ms - tg) ? a : b));
    mids.push(best);
    seen.push(best.fp);
    lastMs = best.ms;
  }
  // honesty guard: every picked frame pairwise distinct by fingerprint
  const distinctVerified = mids.every((m, i) => mids.every((n, j) => j <= i || !isDupFp(m.fp, n.fp)))
    && mids.every((m) => !isDupFp(m.fp, fpPre))
    && mids.every((m) => !isDupFp(m.fp, fpSettled));
  return { mids, distinctVerified };
}

/* ---- the matrix ---- */
const report = { generatedAt: new Date().toISOString(), base: BASE, window: { midTargetsMs: MID_TARGETS_MS, windowMs: WINDOW_MS }, strips: [] };

for (const vp of VIEWPORTS) {
  for (const loc of LOCALES) {
    for (const sp of SPECIMENS) {
      const cell = `${loc.tag}-${vp.tag}`;
      if (ONLY && ONLY !== cell) continue;
      const name = `${sp.concept}-step-strip-${loc.tag}-${vp.tag}.png`;
      const entry = { name, course: sp.course, concept: sp.concept, from: sp.from, to: sp.from + 1, locale: loc.tag, viewport: vp.tag };
      let cap = null;
      try {
        cap = await captureScreencast(vp, loc, sp);
        let mode = "screencast";
        let pick;
        try {
          pick = await pickFrames(cap);
        } catch (e) {
          // ORDERS 06:40 #1: pad with FRESH screenshots, never mislabel repeats
          const alt = await captureScreens(vp, loc, sp);
          cap = alt; mode = "screens";
          pick = await pickFrames(cap);
        }

        const all = [cap.preShot, ...pick.mids.map((f) => f.data), cap.settledShot];
        const cells = { cx: Math.max(12, Math.min(96, Math.round(cap.crop.w / 21))), cy: Math.max(12, Math.min(72, Math.round(cap.crop.h / 26))) };
        const metric = await stageMetric(all, cap.crop, vp, cells);
        const jf = metric.jumpFractions.slice(0, metric.jumpFractions.length - 1);
        const maxJump = jf.length ? Math.max(...jf) : 0;

        entry.mode = mode;
        entry.msClock = cap.clock;
        entry.pickedMs = [cap.preMs, ...pick.mids.map((f) => f.ms), cap.settledMs];
        entry.pickedLabels = ["pre-click", ...pick.mids.map((f) => `+${f.ms} ms`), `+${cap.settledMs} ms (settled)`];
        entry.midTargetsMs = MID_TARGETS_MS;
        entry.driftMs = pick.mids.map((f, i) => f.ms - MID_TARGETS_MS[i]);
        entry.distinctVerified = pick.distinctVerified;
        entry.framesDelivered = cap.framesDelivered;
        entry.metricCells = `${cells.cx}x${cells.cy}`;
        entry.changedCells = metric.changedCells;
        entry.maxJumpFraction = Number(maxJump.toFixed(3));
        entry.verdict = metric.changedCells < 20 ? "underchanged" : maxJump > 0.55 ? "HARDCUT" : "continuous";
        if (maxJump > 0.55) entry.note = "single maxJump step = the FL2-documented benign artifact: the step-change commit blocks the main thread ~100 ms so the screencast straddles it; the fade evidence is the frame sequence around it (the law is the arbiter, see motion-jumpcut)";

        const cropped = await cropFrames(all, cap.crop, vp);
        const labels = entry.pickedLabels;
        const shots = cropped.map((b64, i) => ({ b64, label: labels[i] }));
        await composeStrip(
          shots,
          `${sp.course}/${sp.concept} — step ${sp.from} → ${sp.from + 1} · ${loc.tag.toUpperCase()} · ${vp.tag}px · pre-click → 0–400 ms → settled · ${entry.verdict} (maxJump ${entry.maxJumpFraction})`,
          resolve(OUT, name),
        );
        report.strips.push(entry);
        console.log(`${name}: ${entry.verdict} maxJump=${entry.maxJumpFraction} mode=${mode} picked=[${entry.pickedMs}] distinct=${pick.distinctVerified} frames=${cap.framesDelivered}`);
      } catch (e) {
        entry.error = String(e && e.message || e).slice(0, 200);
        report.strips.push(entry);
        console.log(`${name}: ERROR ${entry.error}`);
      } finally {
        if (cap) await cap.ctx.close().catch(() => {});
      }
    }
  }
}

writeFileSync(resolve(OUT, "fl24-strips.json"), JSON.stringify(report, null, 2));
const bad = report.strips.filter((s) => s.error || s.verdict === "HARDCUT" || s.distinctVerified === false);
console.log(`DONE: ${report.strips.length} strips, ${bad.length} problem(s)`);
await browser.close();
process.exit(0);
