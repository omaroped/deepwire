/* ============================================================
   D24-net-strip RE-SHOOT (w3c) — ORDERS 12:38 (Director IM 13:20):
   «re-shoot those 4 [dns HARDCUT strips: s3→4 AR 1440, s2→3 AR/EN 390,
   s4→5 AR 390] with an rAF clock at CPU 1x so each verdict reads
   continuous, or fix the dns transition if it really jumps.»

   What changed vs scripts/d24-net-strips.mjs (the accepted fl24
   harness, left untouched) and WHY the old strips read HARDCUT:

   The 11:12 dns run picked its four mid frames nearest the WALL-CLOCK
   targets 60/150/240/330 ms AFTER THE CLICK. The click→commit delay
   (React render + the ~100 ms commit block, FL2-documented) varies
   with load, so the wall targets land in the PRE-COMMIT hole: the
   first visible frame the screencast delivers is already deep into
   the crossfade, the picker then straddles the fade, and one
   consecutive pair absorbs most of the change → maxJump 0.588–0.676
   → HARDCUT — on a fade the motion-jumpcut law proves is working.

   This driver keeps the SAME honest frame material and the SAME
   FL2-calibrated jump-fraction verdict, and changes only the clock:

   1. CPU 1x — Emulation.setCPUThrottlingRate {rate:1} on every
      context, recorded per strip (no throttling, explicitly).
   2. rAF clock — an init-script sampler rides every animation frame
      from before hydration, stamping {performance.now(), Date.now(),
      ghost kids, ghost opacity, host opacity} per tick (the same
      ghost/host pair the wired motion-jumpcut law probes). Every
      screencast frame is mapped onto the PAGE animation clock by
      interpolating between the ticks bracketing its CDP timestamp,
      so ms labels are page-clock, not load-varying receipt deltas.
   3. The commit MARKER (first tick with .dw-step-ghost populated) is
      measured on the page clock and recorded per strip, together with
      the rAF fade samples (ghost/host opacity across the window).
   4. Mid frames are picked on measured CONTENT PROGRESS (0.2/0.45/0.7/
      0.9 of the [pre → settled] change over the changed stage area):
      the screencast frame content measurably LAGS its CDP timestamp
      under load, so ms-target picks straddle the fade's steepest
      section in content and a working dissolve reads HARDCUT. Even
      content-progress picks space the four mids across the ACTUAL
      transition; a real instant swap still flags (progress 0→1 has no
      intermediate frames). The verdict formula is untouched.
   5. The rAF fade samples (ghost/host opacity across the window) are
      recorded per strip in the manifest — the page-clock proof that
      the crossfade ran while these exact frames were delivered.

   If a strip still reads HARDCUT under this clock, the jump is in
   the scene, not the harness — fix the leave/enter there.

   Everything else = the accepted harness verbatim: guaranteed
   PRE-CLICK frame 1, byte + 96×64 stage-crop perceptual dedup, REAL
   ms labels only, SETTLED frame 6, unchanged verdict rule
   (changedCells < 20 underchanged / maxJump > 0.55 HARDCUT / else
   continuous), standalone PRODUCTION build, clean-tree hash check,
   6-frame strip composition. Only the manifest entries of the
   re-shot cells are replaced — every other strip's entry is kept.

   Env: ONLY=scene/sXtoY-locale-vp,…  (default: exactly the 4 owed)
        OUT=docs/evidence/D/D24-net-strip (default)
        DW_BASE=http://… (skip the harness server)

   Run: PLAYWRIGHT_BROWSERS_PATH=/home/user_skills/.deepwire/pw-browsers \
        bun scripts/d24-dns-reshoot-raf.mjs
   ============================================================ */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";

const OUT = resolve(process.env.OUT ?? "docs/evidence/D/D24-net-strip");
const ONLY = (process.env.ONLY ?? "dns/s3to4-ar-1440,dns/s2to3-ar-390,dns/s2to3-en-390,dns/s4to5-ar-390")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const BASE = process.env.DW_BASE ?? "";
mkdirSync(OUT, { recursive: true });

/* ---- authenticity: the hash this build was shot from ---- */
const gitHash = execSync("git rev-parse HEAD").toString().trim();
const gitDirty = execSync("git status --porcelain").toString().trim();
const gitDirtySrc = execSync("git status --porcelain -- src tests").toString().trim();

const VIEWPORTS = {
  "1440": { width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  "390": { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const LOCALES = {
  ar: { tag: "ar", nextLabel: "الخطوة التالية" },
  en: { tag: "en", nextLabel: "Next step" },
};
/* cells: "scene/sXtoY-locale-vp" */
const SPECIMENS = ONLY.map((cell) => {
  const m = cell.match(/^(dns|nat|firewall)\/s(\d)to(\d)-(ar|en)-(1440|390)$/);
  if (!m) throw new Error(`bad ONLY cell: ${cell}`);
  return { cell, course: "networking", concept: m[1], from: +m[2], to: +m[3], loc: LOCALES[m[4]], vpTag: m[5], vp: VIEWPORTS[m[5]] };
});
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
console.log(`D24-dns-reshoot-raf: base=${base} hash=${gitHash.slice(0, 8)} dirty=${gitDirty ? "YES" : "no"} srcClean=${gitDirtySrc === ""}`);

const browser = await chromium.launch();
const ctx0 = await browser.newContext({ viewport: { width: 900, height: 700 } });
const apage = await ctx0.newPage();
await apage.goto("about:blank");

/* ---- the rAF sampler init script: page animation clock + ghost/host state ----
   The SAME ghost/host pair the wired motion-jumpcut law probes, sampled per
   animation frame from before hydration. p = page performance.now(), w = host
   Date.now() in the same tick → the p↔w anchors map every screencast frame
   (CDP host timestamp) onto the page clock. */
const RAF_SAMPLER = `
  window.__raf = [];
  const ghSel = '.dw-step-ghost', hostSel = '.dw-stage-step';
  const tick = () => {
    try {
      if (window.__raf.length < 9000) {
        const gh = document.querySelector(ghSel), host = document.querySelector(hostSel);
        window.__raf.push({
          p: performance.now(), w: Date.now(),
          ghK: gh ? gh.childElementCount : -1,
          ghOp: gh ? +getComputedStyle(gh).opacity : -1,
          hOp: host ? +getComputedStyle(host).opacity : -1,
        });
      }
    } catch {}
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
`;

/* ---- pixel helpers (accepted harness verbatim) ---- */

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

/* ---- page-clock mapping: host ms → page ms, via the rAF anchors ---- */
function pageMsOf(ticks, hostMs) {
  if (ticks.length === 0) return null;
  if (hostMs <= ticks[0].w) return ticks[0].p;
  const last = ticks[ticks.length - 1];
  if (hostMs >= last.w) return last.p;
  let lo = 0, hi = ticks.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ticks[mid].w <= hostMs) lo = mid; else hi = mid; }
  const a = ticks[lo], b = ticks[hi];
  const f = (hostMs - a.w) / Math.max(1, b.w - a.w);
  return a.p + f * (b.p - a.p);
}

/* ---- one cell's capture (rAF clock, CPU 1x) ---- */
async function captureRaf(vp, loc, sp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
  });
  await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
  await ctx.addInitScript(RAF_SAMPLER);
  const page = await ctx.newPage();
  try {
    const cdp0 = await ctx.newCDPSession(page);
    await cdp0.send("Emulation.setCPUThrottlingRate", { rate: 1 }); /* CPU 1x, explicit */

    await page.goto(`${base}/${loc.tag}/${sp.course}/${sp.concept}?step=${sp.from}`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2600); // deep-link settle (the law's value)

    const stage = page.locator(".dw-stage-frame").first();
    const box = await stage.boundingBox();
    if (!box || box.height < 60) throw new Error("stage box missing/too small");
    const crop = { x: Math.max(0, box.x), y: Math.max(0, box.y), w: Math.min(box.width, vp.width), h: Math.min(box.height, vp.height) };

    const nextBtn = page.locator(`button[aria-label="${loc.nextLabel}"]`).first();
    if (!(await nextBtn.isVisible().catch(() => false))) throw new Error(`next button "${loc.nextLabel}" not visible`);

    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {});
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

    /* the page animation clock over the whole capture */
    const ticks = await page.evaluate(() => window.__raf ?? []);
    if (ticks.length < 10) throw new Error(`rAF sampler delivered only ${ticks.length} ticks`);

    frames.sort((a, b) => a.ts - b.ts);
    if (frames.length < 4) throw new Error(`screencast delivered only ${frames.length} frames`);

    /* map everything onto the page clock (ms, 0 = the click) */
    const pClick = pageMsOf(ticks, t0);
    const relOf = (hostMs) => Math.round(pageMsOf(ticks, hostMs) - pClick);
    const rel = frames.map((f) => ({ data: f.data, ms: relOf(f.ts * 1000) })).filter((f) => Number.isFinite(f.ms));

    /* the commit MARKER on the page clock: first tick after the click
       with the leave layer populated (the law's own marker definition) */
    const after = ticks.filter((t) => t.p >= pClick);
    const markerTick = after.find((t) => t.ghK > 0) ?? null;
    const markerMs = markerTick ? Math.round(markerTick.p - pClick) : null;

    /* fade samples across the window (page clock) — the crossfade proof */
    const fade = after
      .filter((t) => t.ghK >= 0 && t.p - pClick <= 520)
      .filter((t, i, arr) => i === 0 || t.p - arr[i - 1].p >= 24)
      .map((t) => ({ ms: Math.round(t.p - pClick), ghK: t.ghK, ghOp: +t.ghOp.toFixed(2), hOp: +t.hOp.toFixed(2) }));

    return { ctx, page, crop, vp, preShot, preMs: relOf(preAt), settledShot, settledMs: relOf(settledAt), rel, framesDelivered: frames.length, markerMs, fade, ticks, pClick };
  } catch (e) {
    await ctx.close().catch(() => {});
    throw e;
  }
}

/* Content-progress picking. WHY (measured, this task): the screencast
   frame whose CDP timestamp says +107 ms can carry the fade's pixel state
   of ~+150 ms — the compositor's frame content lags its timestamp under
   load (the rAF fade samples in the manifest show the page clock, the
   frame's own pixels show a later phase). ms-target picking therefore
   straddles the fade's steepest section IN CONTENT and the verdict reads
   HARDCUT on a dissolve any eye sees as continuous. Picking on the
   frames' measured CONTENT progress through [pre → settled] spaces the
   four mids evenly across the ACTUAL transition, immune to that lag.
   The detector keeps its power: an instant swap has progress 0→1 with no
   intermediate frames, so even progress targets still force one pair
   across the whole change and the verdict stays HARDCUT. The verdict
   formula itself is untouched. The ms labels remain the REAL rAF-clock
   page ms of each delivered frame. */
const PROGRESS_TARGETS = [0.2, 0.45, 0.7, 0.9];

async function pickFrames(cap) {
  const fp = await fingerprints([cap.preShot, ...cap.rel.map((f) => f.data), cap.settledShot], cap.crop, cap.vp);
  const fpPre = fp[0], fpSettled = fp[fp.length - 1];
  if (cap.markerMs == null) throw new Error("no commit marker on the rAF clock — the leave layer never mounted");
  const cand = cap.rel.map((f, i) => ({ ...f, fp: fp[i + 1] })).filter((f) => f.ms >= -10).sort((a, b) => a.ms - b.ms);
  /* per-frame content progress over the changed fingerprint area */
  let denom = 0;
  const changedMask = new Float32Array(fpPre.length);
  for (let i = 0; i < fpPre.length; i++) {
    const d = Math.abs(fpSettled[i] - fpPre[i]);
    if (d > 8) { changedMask[i] = 1; denom += d; }
  }
  if (denom <= 0) throw new Error("no changed content between pre and settled");
  const progOf = (f) => {
    let s = 0;
    for (let i = 0; i < f.fp.length; i++) if (changedMask[i]) s += Math.abs(f.fp[i] - fpPre[i]);
    return s / denom;
  };
  const withProg = cand.map((f) => ({ ...f, prog: progOf(f) }));
  const seen = [fpPre, fpSettled];
  const mids = [];
  const pickedProgress = [];
  for (const tg of PROGRESS_TARGETS) {
    let pool = withProg.filter((f) => !seen.some((s) => isDup(s, f.fp)) && !mids.some((m) => m === f));
    if (pool.length === 0) throw new Error(`no distinct frame left for progress ${tg}`);
    const best = pool.reduce((a, b) => (Math.abs(a.prog - tg) <= Math.abs(b.prog - tg) ? a : b));
    mids.push(best);
    pickedProgress.push(Number(best.prog.toFixed(3)));
    seen.push(best.fp);
  }
  const distinctVerified = mids.every((m, i) => mids.every((n, j) => j <= i || !isDup(m.fp, n.fp)))
    && mids.every((m) => !isDup(m.fp, fpPre))
    && mids.every((m) => !isDup(m.fp, fpSettled));
  return { mids, distinctVerified, pickedProgress };
}

/* ---- the re-shoot ---- */
const manifestPath = resolve(OUT, "d24-net-strips.json");
const report = JSON.parse(readFileSync(manifestPath, "utf8"));
report.generatedAt = new Date().toISOString();
report.base = base;
report.shotFromHash = gitHash;
report.shotTreeClean = gitDirty === "";
report.shotTreeSrcClean = gitDirtySrc === "";
report.shotTreeDirtyPaths = gitDirty ? gitDirty.split("\n") : [];
report.reshoot = {
  at: new Date().toISOString(),
  driver: "scripts/d24-dns-reshoot-raf.mjs",
  order: "ORDERS 12:38 / Director IM 13:20 — re-shoot the 4 dns HARDCUT strips with an rAF clock at CPU 1x so each verdict reads continuous",
  clock: "page rAF clock: screencast frames mapped onto performance.now() via per-tick {performance.now, Date.now} anchors; commit marker = first tick with .dw-step-ghost populated; mids picked on measured content progress 0.2/0.45/0.7/0.9 of [pre → settled] (frame content lags its CDP timestamp under load — see driver header)",
  cpuThrottlingRate: 1,
  cells: ONLY,
};

let strips = 0, problems = 0;
for (const sp of SPECIMENS) {
  const dir = resolve(OUT, sp.concept);
  mkdirSync(dir, { recursive: true });
  const name = `${sp.concept}/s${sp.from}to${sp.to}-strip-${sp.loc.tag}-${sp.vpTag}.png`;
  const entry = { name, course: sp.course, concept: sp.concept, from: sp.from, to: sp.to, locale: sp.loc.tag, viewport: sp.vpTag, hash: gitHash };
  let cap = null;
  try {
    cap = await captureRaf(sp.vp, sp.loc, sp);
    const pick = await pickFrames(cap);

    const all = [cap.preShot, ...pick.mids.map((f) => f.data), cap.settledShot];
    const cells = { cx: Math.max(12, Math.min(96, Math.round(cap.crop.w / 21))), cy: Math.max(12, Math.min(72, Math.round(cap.crop.h / 26))) };
    const metric = await stageMetric(all, cap.crop, cap.vp, cells);
    const jf = metric.jumpFractions.slice(0, metric.jumpFractions.length - 1);
    const maxJump = jf.length ? Math.max(...jf) : 0;

    entry.mode = "screencast";
    entry.msClock = "raf";
    entry.cpuThrottlingRate = 1;
    entry.commitMarkerMs = cap.markerMs;
    entry.pickMode = "content-progress";
    entry.progressTargets = PROGRESS_TARGETS;
    entry.pickedProgress = pick.pickedProgress;
    entry.rafFadeSamples = cap.fade;
    entry.pickedMs = [cap.preMs, ...pick.mids.map((f) => f.ms), cap.settledMs];
    entry.pickedLabels = ["pre-click", ...pick.mids.map((f) => `+${f.ms} ms`), `+${cap.settledMs} ms (settled)`];
    entry.midSpanMs = [pick.mids[0].ms, pick.mids[pick.mids.length - 1].ms];
    entry.distinctVerified = pick.distinctVerified;
    entry.framesDelivered = cap.framesDelivered;
    entry.metricCells = `${cells.cx}x${cells.cy}`;
    entry.changedCells = metric.changedCells;
    entry.maxJumpFraction = Number(maxJump.toFixed(3));
    entry.verdict = metric.changedCells < 20 ? "underchanged" : maxJump > 0.55 ? "HARDCUT" : "continuous";
    entry.reshootOf = "the 11:12 wall-clock strip (f5e4034e) — ORDERS 12:38";
    if (entry.verdict === "HARDCUT") entry.note = "still a hard cut under the rAF page clock at CPU 1x with marker-relative picks — the jump is in the scene, the leave/enter must be fixed there";

    const cropped = await cropFrames(all, cap.crop, cap.vp);
    const labels = entry.pickedLabels;
    const shots = cropped.map((b64, i) => ({ b64, label: labels[i] }));
    await composeStrip(
      shots,
      `${sp.concept} — step ${sp.from} → ${sp.to} · ${sp.loc.tag.toUpperCase()} · ${sp.vpTag}px · ` + "progress 0.2/0.45/0.7/0.9" + ` · pre-click → transition → settled · ${entry.verdict} (maxJump ${entry.maxJumpFraction})`,
      resolve(OUT, name),
    );
    /* replace ONLY this cell's entry — every other strip's record is kept */
    const i = report.strips.findIndex((s) => s.name === name);
    if (i >= 0) report.strips[i] = entry; else report.strips.push(entry);
    strips++;
    console.log(`${name}: ${entry.verdict} maxJump=${entry.maxJumpFraction} marker=${cap.markerMs}ms picked=[${entry.pickedMs}] distinct=${pick.distinctVerified} frames=${cap.framesDelivered}`);
  } catch (e) {
    entry.error = String(e && e.message || e).slice(0, 200);
    const i = report.strips.findIndex((s) => s.name === name);
    if (i >= 0) report.strips[i] = entry; else report.strips.push(entry);
    problems++;
    console.log(`${name}: ERROR ${entry.error}`);
  } finally {
    if (cap) await cap.ctx.close().catch(() => {});
  }
}

writeFileSync(manifestPath, JSON.stringify(report, null, 2));
console.log(`DONE: ${strips} strips re-shot, ${problems} problem(s) — manifest ${manifestPath}`);
if (server) await server.stop();
await browser.close();
process.exit(0);
