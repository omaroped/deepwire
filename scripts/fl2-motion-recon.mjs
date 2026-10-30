/* FL2 (FINISH-LINE §2, w6) — step-change motion recon + 6-frame strips.
   Per course: deep-link a representative phone-visible concept at
   390×844 DPR2 touch, screencast REAL step changes (next button, player
   paused so timing is ours), measure frame-to-frame continuity with the
   changed-cell jump-fraction metric (see analyzeSeq), compose a 6-frame
   strip (baseline + 5 frames spanning the change window).

   Env:
     DW_BASE       standalone base (default http://127.0.0.1:3100)
     FL2_OUT       evidence dir (default docs/evidence/D/FL2)
     FL2_CONCEPTS  comma list course/concept (default the 3 specimens)
     FL2_TRANSES   step changes per concept (default 2)
     FL2_TAG       output file tag (default recon)
     FL2_SHOTS     1 = save per-frame PNGs to /tmp/fl2-frames (default 1)

   Metric (per transition): crop the stage region, grid it into cells,
   changed cell = |baseline-after| > 8; for each consecutive frame step i,
   jumpFraction_i = share of changed cells with |f_i - f_{i-1}| > 0.5*total_cell;
   hardCut = any step with jumpFraction > 0.55 (more than half of what
   changes, changed in a single frame step = a jump-cut). Self-contained:
   works for crossfades AND object morphs, flags the instant swap.
*/
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.FL2_OUT ?? "docs/evidence/D/FL2");
const TAG = process.env.FL2_TAG ?? "recon";
const SHOTS = process.env.FL2_SHOTS !== "0";
const TRANSES = Number(process.env.FL2_TRANSES ?? 2);
const CONCEPTS = (process.env.FL2_CONCEPTS ?? "networking/dns,robotics/rb-kinematics,python/py-loops")
  .split(",").map((s) => s.trim()).filter(Boolean);
const TMP = "/tmp/fl2-frames";
if (SHOTS) { mkdirSync(TMP, { recursive: true }); }
mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  /* pause OFF — the transition must RUN for the metric to see it */
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await ctx.addInitScript((seeds) => {
  for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v);
}, SEEDS);

/* the analysis page: one blank tab owns all pixel work (decode, crop,
   cell metric, strip composition) — the lesson page stays untouched */
const apage = await ctx.newPage();
await apage.goto("about:blank");

/* ---- pixel helpers, evaluated inside apage ---- */
async function stageGrid(b64s, crop, cells = { cx: 16, cy: 12 }) {
  return apage.evaluate(async ({ b64s, crop, cells }) => {
    const CW = 96, CH = 72;
    const cv = document.createElement("canvas");
    cv.width = CW; cv.height = CH;
    const g = cv.getContext("2d", { willReadFrequently: true });
    const imgs = [];
    for (const b64 of b64s) {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = "data:image/png;base64," + b64; });
      imgs.push(im);
    }
    /* per-image normalisation: the baseline page.screenshot is DPR2
       while screencast frames are DPR1 — scale the CSS-px crop rect by
       EACH image's own device size (one shared scale poisoned step 1) */
    const gray = imgs.map((im) => {
      const fw = im.naturalWidth, fh = im.naturalHeight;
      const isx = (crop.x / 390) * fw, isy = (crop.y / 844) * fh;
      const isw = (crop.w / 390) * fw, ish = (crop.h / 844) * fh;
      g.clearRect(0, 0, CW, CH);
      g.drawImage(im, isx, isy, isw, ish, 0, 0, CW, CH);
      const d = g.getImageData(0, 0, CW, CH).data;
      const out = new Float32Array(CW * CH);
      for (let i = 0; i < CW * CH; i++) out[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
      return out;
    });
    /* per-cell means */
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
    const cellSeq = gray.map(cellMean);
    const nCell = cells.cx * cells.cy;
    const base = cellSeq[0], after = cellSeq[cellSeq.length - 1];
    const total = new Float32Array(nCell);
    const changed = [];
    for (let c = 0; c < nCell; c++) {
      total[c] = Math.abs(after[c] - base[c]);
      if (total[c] > 8) changed.push(c);
    }
    const jumpFractions = [];
    const stepMeans = [];
    for (let i = 1; i < cellSeq.length; i++) {
      let jumps = 0, sum = 0;
      for (const c of changed) {
        const d = Math.abs(cellSeq[i][c] - cellSeq[i - 1][c]);
        if (d > 0.5 * total[c]) jumps++;
        sum += Math.min(1, d / total[c]);
      }
      jumpFractions.push(changed.length ? jumps / changed.length : 0);
      stepMeans.push(changed.length ? sum / changed.length : 0);
    }
    /* whole-frame consecutive diffs (diagnostic) */
    const frameDiffs = gray.map((a, i) => {
      if (i === 0) return 0;
      let s = 0; const b = gray[i - 1];
      for (let p = 0; p < a.length; p++) s += Math.abs(a[p] - b[p]);
      return s / a.length;
    });
    return { changedCells: changed.length, jumpFractions, stepMeans, frameDiffs };
  }, { b64s, crop, cells });
}

async function composeStrip(shots, title, outPng) {
  /* shots: [{b64, ms, label}] — crop to the stage box, 3-col grid */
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

/* crop the frame to the stage box for the strip figures */
async function cropFrames(b64s, crop) {
  return apage.evaluate(async ({ b64s, crop }) => {
    const outs = [];
    for (const b64 of b64s) {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = "data:image/png;base64," + b64; });
      const cv = document.createElement("canvas");
      cv.width = crop.w * 2; cv.height = crop.h * 2;
      const g = cv.getContext("2d");
      const fw = im.naturalWidth, fh = im.naturalHeight;
      g.drawImage(im, (crop.x / 390) * fw, (crop.y / 844) * fh, (crop.w / 390) * fw, (crop.h / 844) * fh, 0, 0, cv.width, cv.height);
      outs.push(cv.toDataURL("image/png").split(",")[1]);
    }
    return outs;
  }, { b64s, crop });
}

const report = { generatedAt: new Date().toISOString(), base: BASE, transes: TRANSES, perConcept: [] };

for (const spec of CONCEPTS) {
  const [course, concept] = spec.split("/");
  const page = await ctx.newPage();
  const entry = { course, concept, phoneVisible: true, transitions: [] };
  try {
    await page.goto(`${BASE}/ar/${course}/${concept}?step=1`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2600);
    const stage = page.locator(".dw-stage-frame").first();
    const box = await stage.boundingBox();
    if (!box || box.height < 60) { entry.phoneVisible = false; report.perConcept.push(entry); page.close(); continue; }
    const crop = { x: box.x, y: box.y, w: Math.min(box.width, 390), h: Math.min(box.height, 844) };

    const nextBtn = page.getByRole("button", { name: "الخطوة التالية" });
    if (!(await nextBtn.isVisible().catch(() => false))) {
      entry.error = "next button not visible";
      report.perConcept.push(entry); page.close(); continue;
    }

    for (let t = 0; t < TRANSES; t++) {
      const fromStep = t + 1, toStep = t + 2;
      const cdp = await ctx.newCDPSession(page);
      const frames = [];
      let firstFrame = null;
      cdp.on("Page.screencastFrame", (ev) => {
        frames.push({ data: ev.data, ts: ev.metadata.timestamp });
        cdp.send("Page.screencastFrameAck", { sessionId: ev.sessionId }).catch(() => {});
        if (firstFrame) firstFrame();
      });
      await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
      await new Promise((res) => { firstFrame = res; setTimeout(res, 2500); });
      /* frame 0 = the settled OLD step, painted just before the click —
         the baseline comes from the same screencast stream so every
         image the metric sees shares one geometry and one scroll state
         (a page.screenshot baseline raced the deep-link's late scroll) */
      const t0 = Date.now();
      await nextBtn.dispatchEvent("click");
      while (Date.now() - t0 < 1100) await page.waitForTimeout(60);
      await cdp.send("Page.stopScreencast").catch(() => {});
      await page.waitForTimeout(1400);
      await page.screenshot().catch(() => {});

      /* order frames; frame 0 is the pre-click baseline, the last frame
         is the settled new step (the transition is long over by +1.1 s) */
      frames.sort((a, b) => a.ts - b.ts);
      if (frames.length < 4) { entry.transitions.push({ from: fromStep, to: toStep, error: "screencast delivered <4 frames" }); continue; }
      const rel = frames.map((f) => ({ data: f.data, ms: Math.round((f.ts * 1000 - t0) /*s→ms approx*/), }));
      const b64s = rel.map((f) => f.data);
      const grid = await stageGrid(b64s, crop);
      /* verdict from the jump-fraction metric (baseline..screencast frames;
         the settled `after` frame anchors `total` but its step is excluded
         from the jump scan — the scan covers the real transition window) */
      const jf = grid.jumpFractions.slice(0, grid.jumpFractions.length - 1);
      const maxJump = jf.length ? Math.max(...jf) : 0;
      const verdict = grid.changedCells < 20 ? "underchanged" : maxJump > 0.55 ? "hardcut" : "continuous";

      const tr = {
        from: fromStep, to: toStep,
        frames: frames.length,
        relMs: [0, ...rel.map((f) => f.ms)],
        changedCells: grid.changedCells,
        jumpFractions: jf.map((x) => Number(x.toFixed(3))),
        stepMeans: grid.stepMeans.slice(0, grid.stepMeans.length - 1).map((x) => Number(x.toFixed(3))),
        maxStepMean: Number(Math.max(...grid.stepMeans.slice(0, grid.stepMeans.length - 1)).toFixed(3)),
        maxJumpFraction: Number(maxJump.toFixed(3)),
        frameDiffs: grid.frameDiffs.map((x) => Number(x.toFixed(2))),
        verdict,
      };

      if (SHOTS) {
        const dir = join(TMP, `${course}-${concept}-t${t + 1}`);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "baseline.png"), Buffer.from(rel[0].data, "base64"));
        rel.forEach((f, i) => writeFileSync(join(dir, `f${String(i).padStart(2, "0")}.png`), Buffer.from(f.data, "base64")));
        writeFileSync(join(dir, "after.png"), Buffer.from(rel[rel.length - 1].data, "base64"));
        writeFileSync(join(dir, "manifest.json"), JSON.stringify(tr, null, 2));
      }

      /* strip for transition 1 (the deliverable: baseline + 5 frames) */
      if (t === 0) {
        const span = rel.slice(1).filter((f) => f.ms <= 700);
        const pick = [];
        const targets = [40, 150, 260, 370, 480];
        for (const tg of targets) {
          let best = null, bd = 1e9;
          for (const f of span) { const d = Math.abs(f.ms - tg); if (d < bd) { bd = d; best = f; } }
          if (best && !pick.includes(best)) pick.push(best);
        }
        const shotsB64 = [rel[0].data, ...pick.map((f) => f.data)];
        const cropped = await cropFrames(shotsB64, crop);
        const msLabels = ["baseline", ...pick.map((f) => `+${Math.max(0, f.ms)} ms`)];
        const stripShots = cropped.map((b64, i) => ({ b64, label: `${course}/${concept} · ${msLabels[i]}` }));
        await composeStrip(
          stripShots,
          `${course}/${concept} — step ${fromStep} → ${toStep} (6 frames, 390×844 DPR2)`,
          resolve(OUT, `${concept}-step${fromStep}-${toStep}-strip.png`),
        );
        tr.strip = `${concept}-step${fromStep}-${toStep}-strip.png`;
        tr.stripMs = msLabels;
      }
      entry.transitions.push(tr);
    }
  } catch (e) {
    entry.error = String(e && e.message || e).slice(0, 300);
  }
  report.perConcept.push(entry);
  await page.close();
}

const outFile = resolve(OUT, `${TAG}.json`);
writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log("WROTE", outFile);
for (const pc of report.perConcept) {
  for (const tr of pc.transitions) {
    console.log(`${pc.course}/${pc.concept} s${tr.from}->s${tr.to}: ${tr.verdict} maxJump=${tr.maxJumpFraction} maxStepMean=${tr.maxStepMean} frames=${tr.frames} cells=${tr.changedCells}`);
  }
  if (pc.error) console.log(`${pc.course}/${pc.concept}: ERROR ${pc.error}`);
}
await browser.close();
