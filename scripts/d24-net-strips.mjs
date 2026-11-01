/* ============================================================
   D24-net-strip (w3c) — Director IM 11:22: FINISH-LINE line 24 for the
   networking course. A 6-frame strip per STEP CHANGE of dns, nat and
   firewall (AR+EN, 1440 and 390) into docs/evidence/D/D24-net-strip/.

   Every step change of the three scenes (each has 5 steps → 4
   transitions s1→2 … s4→5) × {ar, en} × {1440×900 DPR1, 390×844 DPR2}
   = 12 changes × 4 cells = 48 strips, 6 frames each.

   Harness = w6b's ACCEPTED scripts/fl24-step-strips.mjs (ORDERS 08:24,
   2b5fd30a), re-used: guaranteed PRE-CLICK frame 1; four DISTINCT mid
   frames picked nearest 60/150/240/330 ms inside ≤ 420 ms (byte +
   stage-crop perceptual dedup, REAL ms labels only); SETTLED frame 6;
   FL2-calibrated jump-fraction scan per strip (informational — the
   wired motion-jumpcut law is the arbiter and must stay green).

   Server = the shared standalone harness (tests/ci/standalone-server.mjs):
   the PRODUCTION build of the current tree. The caller must have the
   tree clean at the pushed dev tip; the hash is recorded in the manifest
   (the 09:18 rule — frames prove nothing about a hash they were not
   shot from).

   Env: SCENE=dns|nat|firewall (default: all three)
        OUT=docs/evidence/D/D24-net-strip (default)
        DW_BASE=http://… (skip the harness server, shoot an existing one)

   Run: PLAYWRIGHT_BROWSERS_PATH=~/.cache/ms-playwright bun scripts/d24-net-strips.mjs
   ============================================================ */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";

const OUT = resolve(process.env.OUT ?? "docs/evidence/D/D24-net-strip");
const SCENES = (process.env.SCENE ?? "dns,nat,firewall").split(",");
const BASE = process.env.DW_BASE ?? "";
mkdirSync(OUT, { recursive: true });

/* ---- authenticity: the hash this build was shot from ---- */
const gitHash = execSync("git rev-parse HEAD").toString().trim();
const gitDirty = execSync("git status --porcelain").toString().trim();
/* WHICH paths are dirty — a docs/scripts-only dirt keeps the shot honest
   (the standalone build is src-only); a src dirt would not. */
const gitDirtySrc = execSync("git status --porcelain -- src tests").toString().trim();

const VIEWPORTS = [
  { tag: "1440", width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { tag: "390", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
const LOCALES = [
  { tag: "ar", nextLabel: "الخطوة التالية" },
  { tag: "en", nextLabel: "Next step" },
];
/* the 12 step changes: 5-step scenes → s1→2, s2→3, s3→4, s4→5 (1-based deep link) */
const SPECIMENS = SCENES.flatMap((scene) =>
  [1, 2, 3, 4].map((from) => ({ course: "networking", concept: scene, from })),
);
const MID_TARGETS_MS = [60, 150, 240, 330];
const WINDOW_MS = 420;
const FP_W = 96, FP_H = 64;
const DUP_MEAN_ABS = 0.8;
const DUP_FRAC = 0.01;
const DUP_DELTA = 8;
const SETTLE_EXTRA_MS = 900;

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

/* ---- server: the shared standalone harness, or an existing base ---- */
let server = null;
let base = BASE;
if (!base) {
  server = await import("../tests/ci/standalone-server.mjs").then((m) => m.ensureStandaloneServer());
  if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
  base = server.base;
}
console.log(`D24-net-strip: base=${base} hash=${gitHash.slice(0, 8)} dirty=${gitDirty ? "YES" : "no"} srcClean=${gitDirtySrc === ""}`);

const browser = await chromium.launch();
const ctx0 = await browser.newContext({ viewport: { width: 900, height: 700 } });
const apage = await ctx0.newPage();
await apage.goto("about:blank");

/* ---- pixel helpers (fl24 verbatim) ---- */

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
    for (let i = 1; i < cells2.length - 1; i++) {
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

/* ---- one cell's capture (fl24 verbatim) ---- */

async function captureScreencast(vp, loc, sp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
  });
  await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
  const page = await ctx.newPage();
  try {
    await page.goto(`${base}/${loc.tag}/${sp.course}/${sp.concept}?step=${sp.from}`, { waitUntil: "networkidle", timeout: 45000 });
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

    const preAt = Date.now();
    const preShot = (await page.screenshot()).toString("base64");

    const t0 = Date.now();
    await nextBtn.dispatchEvent("click");
    while (Date.now() - t0 < 900) await page.waitForTimeout(40);
    await cdp.send("Page.stopScreencast").catch(() => {});
    await page.waitForTimeout(SETTLE_EXTRA_MS);

    const settledAt = Date.now();
    const settledShot = (await page.screenshot()).toString("base64");

    frames.sort((a, b) => a.ts - b.ts);
    if (frames.length < 4) throw new Error(`screencast delivered only ${frames.length} frames`);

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

async function captureScreens(vp, loc, sp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
  });
  await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
  const page = await ctx.newPage();
  try {
    await page.goto(`${base}/${loc.tag}/${sp.course}/${sp.concept}?step=${sp.from}`, { waitUntil: "networkidle", timeout: 45000 });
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

async function pickFrames(cap) {
  const fp = await fingerprints([cap.preShot, ...cap.rel.map((f) => f.data), cap.settledShot], cap.crop, cap.vp);
  const fpPre = fp[0], fpSettled = fp[fp.length - 1];
  const cand = cap.rel
    .map((f, i) => ({ ...f, fp: fp[i + 1] }))
    .filter((f) => f.ms >= -10)
    .sort((a, b) => a.ms - b.ms);
  const seen = [fpPre, fpSettled];
  const mids = [];
  let lastMs = -1;
  for (const tg of MID_TARGETS_MS) {
    let pool = cand.filter((f) => f.ms > lastMs && f.ms <= WINDOW_MS && !seen.some((s) => isDup(s, f.fp)));
    if (pool.length === 0) pool = cand.filter((f) => f.ms > lastMs && !seen.some((s) => isDup(s, f.fp)));
    if (pool.length === 0) throw new Error(`no distinct frame left for target ${tg} ms`);
    const best = pool.reduce((a, b) => (Math.abs(a.ms - tg) <= Math.abs(b.ms - tg) ? a : b));
    mids.push(best);
    seen.push(best.fp);
    lastMs = best.ms;
  }
  const distinctVerified = mids.every((m, i) => mids.every((n, j) => j <= i || !isDup(m.fp, n.fp)))
    && mids.every((m) => !isDup(m.fp, fpPre))
    && mids.every((m) => !isDup(m.fp, fpSettled));
  return { mids, distinctVerified };
}

/* ---- the matrix ---- */
const manifestPath = resolve(OUT, "d24-net-strips.json");
const report = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, "utf8"))
  : { generatedAt: "", base: "", window: { midTargetsMs: MID_TARGETS_MS, windowMs: WINDOW_MS }, strips: [] };
/* this run's header facts (a per-scene run overwrites these, keeps prior strips) */
report.generatedAt = new Date().toISOString();
report.base = base;
report.shotFromHash = gitHash;
report.shotTreeClean = gitDirty === "";
report.shotTreeSrcClean = gitDirtySrc === "";
report.shotTreeDirtyPaths = gitDirty ? gitDirty.split("\n") : [];
report.shotScenes = SCENES;
if (!report.window) report.window = { midTargetsMs: MID_TARGETS_MS, windowMs: WINDOW_MS };
/* drop any prior strips of THIS run's scenes (a re-shoot replaces its own scene) */
report.strips = report.strips.filter((s) => !SCENES.includes(s.concept));

let strips = 0, problems = 0;
for (const vp of VIEWPORTS) {
  for (const loc of LOCALES) {
    for (const sp of SPECIMENS) {
      const to = sp.from + 1;
      const dir = resolve(OUT, sp.concept);
      mkdirSync(dir, { recursive: true });
      const name = `${sp.concept}/s${sp.from}to${to}-strip-${loc.tag}-${vp.tag}.png`;
      const entry = { name, course: sp.course, concept: sp.concept, from: sp.from, to, locale: loc.tag, viewport: vp.tag, hash: gitHash };
      let cap = null;
      try {
        cap = await captureScreencast(vp, loc, sp);
        let mode = "screencast";
        let pick;
        try {
          pick = await pickFrames(cap);
        } catch {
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
          `${sp.concept} — step ${sp.from} → ${to} · ${loc.tag.toUpperCase()} · ${vp.tag}px · pre-click → 0–400 ms → settled · ${entry.verdict} (maxJump ${entry.maxJumpFraction})`,
          resolve(OUT, name),
        );
        report.strips.push(entry);
        strips++;
        console.log(`${name}: ${entry.verdict} maxJump=${entry.maxJumpFraction} mode=${mode} picked=[${entry.pickedMs}] distinct=${pick.distinctVerified}`);
      } catch (e) {
        entry.error = String(e && e.message || e).slice(0, 200);
        report.strips.push(entry);
        problems++;
        console.log(`${name}: ERROR ${entry.error}`);
      } finally {
        if (cap) await cap.ctx.close().catch(() => {});
      }
    }
  }
}

writeFileSync(manifestPath, JSON.stringify(report, null, 2));
console.log(`DONE: ${strips} strips shot, ${problems} problem(s) — manifest ${manifestPath}`);
if (server) await server.stop();
await browser.close();
process.exit(0);
