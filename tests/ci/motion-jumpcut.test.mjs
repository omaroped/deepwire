/*
 * FL2 — FINISH-LINE §2 box 2 (w6): «Changing a step never jump-cuts
 * (DIRECTOR.md §7). A 6-frame strip proves it for each course.»
 *
 * The law, at 390×844 DPR2 touch (the learner's phone), pause OFF, over
 * the REAL standalone build: one specimen per course
 * (networking/dns, robotics/rb-kinematics, python/py-loops — the D3
 * morph specimen and the §8 model concept among them), TWO real step
 * changes each — NEXT (s→s+1) and PREV (s→s-1, §7 T5 back = reverse) —
 * captured with a CDP screencast (frames as they paint, ~60 fps),
 * cropped to the stage region and measured with the similarity-cliff
 * metric:
 *
 *   grid the stage into 16×12 cells; a cell must TRANSITION when the
 *   settled state differs from the old one by > 8 grey levels.
 *   s(t) = how OLD the stage still looks — the mean over changing
 *   cells of 1 − |frame_t − frame_0| / total_cell, floored at 0.
 *   A §7-compliant leave (200 ms) decays s smoothly — ≈ 12 frames
 *   at 60 fps, ≤ 0.1 per step. A jump-cut collapses s in ONE frame
 *   step. The CLIFF — the largest single-step drop of s — is the
 *   discriminator: cliff > 0.35 = JUMP-CUT.
 *
 * Anti-vacuous: the same detector must FAIL a synthetic hard swap and
 * PASS a synthetic crossfade and a synthetic moving band (the morph
 * signature) before any live page is measured — the selftest runs
 * first and is part of the law.
 *
 * RED-first record: on tip b9d69298 every measured specimen failed
 * (cliff 0.54–0.88 vs ≤ 0.35; docs/evidence/D/FL2/lawtest-red.txt +
 * recon.json + one 6-frame strip per course showing old content
 * present at +40 ms and gone at +153 ms).
 *
 * Run: node tests/ci/motion-jumpcut.test.mjs   (builds via the shared
 * standalone harness; ~2–3 min)
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let failures = 0;
const ok = (m) => console.log(`  ✓ ${m}`);
const bad = (m) => { console.log(`  ✗ ${m}`); failures++; };

/* ---------- the metric, evaluated inside a browser page ---------- */
const ANALYZE_SRC = `
(async ({ b64s, crop, selftest }) => {
  const CW = 96, CH = 72;
  const load = (b64) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = 'data:image/png;base64,' + b64; });
  const imgs = [];
  for (const b64 of b64s) imgs.push(await load(b64));
  const g = document.createElement('canvas');
  g.width = CW; g.height = CH;
  const ctx = g.getContext('2d', { willReadFrequently: true });
  /* per-image normalisation: the crop rect is CSS px in a 390×844
     viewport, scaled by EACH image's own device size (baseline and
     screencast frames can differ in DPR) */
  const gray = imgs.map((im) => {
    const fw = im.naturalWidth, fh = im.naturalHeight;
    const sx = selftest ? 0 : (crop.x / 390) * fw, sy = selftest ? 0 : (crop.y / 844) * fh;
    const sw = selftest ? CW : (crop.w / 390) * fw, sh = selftest ? CH : (crop.h / 844) * fh;
    ctx.clearRect(0, 0, CW, CH);
    ctx.drawImage(im, sx, sy, sw, sh, 0, 0, CW, CH);
    const d = ctx.getImageData(0, 0, CW, CH).data;
    const out = new Float32Array(CW * CH);
    for (let i = 0; i < CW * CH; i++) out[i] = 0.299 * d[i*4] + 0.587 * d[i*4+1] + 0.114 * d[i*4+2];
    return out;
  });
  const CX = 16, CY = 12, mx = CW / CX, my = CH / CY;
  const cell = (arr) => {
    const m = [];
    for (let cy = 0; cy < CY; cy++) for (let cx = 0; cx < CX; cx++) {
      let s = 0;
      for (let y = cy*my; y < (cy+1)*my; y++) for (let x = cx*mx; x < (cx+1)*mx; x++) s += arr[y*CW + x];
      m.push(s / (mx*my));
    }
    return m;
  };
  const seq = gray.map(cell);
  const N = CX * CY, last = seq.length - 1;
  /* cells that must transition: the settled state differs from the old one */
  const changed = [];
  for (let c = 0; c < N; c++) if (Math.abs(seq[last][c] - seq[0][c]) > 8) changed.push(c);
  /* s(t) — how OLD the stage still looks: mean over changed cells of
     1 − |frame_t − frame_0| / total_cell, floored at 0. A leave fade
     decays it smoothly (≈12 frames over the 200 ms budget at 60 fps);
     a jump-cut collapses it in ONE frame step. The CLIFF — the largest
     single-step drop of s — is the discriminator. */
  const s = seq.map((st) => {
    let acc = 0;
    for (const c of changed) {
      const total = Math.abs(seq[last][c] - seq[0][c]);
      acc += Math.max(0, 1 - Math.abs(st[c] - seq[0][c]) / total);
    }
    return changed.length ? acc / changed.length : 1;
  });
  let cliff = 0, at = 0;
  for (let i = 1; i < s.length - 1; i++) { const d = s[i-1] - s[i]; if (d > cliff) { cliff = d; at = i; } }
  return { frames: seq.length, changedCells: changed.length, cliff: +cliff.toFixed(3), cliffAt: at,
           sPath: s.filter((_, i) => i % 4 === 0 || i === last).map(v => +v.toFixed(2)) };
})
`;

/* ---------- synthetic selftest patterns (drawn in-page) ---------- */
const SYNTH_SRC = `
(pattern) => {
  /* 96×72 canvas, pattern: checker | stripes | blob — deliberately
     cell-different from each other */
  const cv = document.createElement('canvas');
  cv.width = 96; cv.height = 72;
  const g = cv.getContext('2d');
  if (pattern === 'checker') {
    for (let y = 0; y < 72; y += 12) for (let x = 0; x < 96; x += 12) {
      g.fillStyle = ((x/12 + y/12) % 2) ? '#111' : '#eee';
      g.fillRect(x, y, 12, 12);
    }
  } else if (pattern === 'stripes') {
    for (let x = 0; x < 96; x += 16) { g.fillStyle = '#333'; g.fillRect(x, 0, 8, 72); }
    g.fillStyle = '#ddd'; g.fillRect(0, 0, 96, 72); g.fillStyle = '#333';
    for (let x = 4; x < 96; x += 16) g.fillRect(x, 0, 8, 72);
  } else {
    g.fillStyle = '#ddd'; g.fillRect(0, 0, 96, 72);
    g.fillStyle = '#222'; g.beginPath(); g.arc(30, 36, 22, 0, 7); g.fill();
  }
  return cv.toDataURL('image/png').split(',')[1];
}
`;

const blend = `
({ a, b, t }) => {
  const cv = document.createElement('canvas');
  cv.width = 96; cv.height = 72;
  const g = cv.getContext('2d');
  const ia = new Image(), ib = new Image();
  return new Promise((res) => {
    let n = 0;
    const done = () => {
      if (++n < 2) return;
      g.globalAlpha = 1; g.drawImage(ia, 0, 0);
      g.globalAlpha = t; g.drawImage(ib, 0, 0);
      res(cv.toDataURL('image/png').split(',')[1]);
    };
    ia.onload = done; ib.onload = done;
    ia.src = 'data:image/png;base64,' + a; ib.src = 'data:image/png;base64,' + b;
  });
}
`;

const run = (page, src, arg) => page.evaluate(new Function(`return (${src})`)(), arg);

async function analyze(page, b64s, crop, selftest = false) {
  return run(page, ANALYZE_SRC, { b64s, crop, selftest });
}

console.log("FL2 — step changes never jump-cuts (FINISH-LINE §2 / §7)");
console.log("— selftest: the detector must bite a hard cut and pass gradual motion");

{
  const browser = await launchChromium();
  if (!browser) { console.log("  ⊘ no chromium — environment not code (the source-level laws still ran)"); process.exit(0); }
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto("about:blank");

  const patA = await run(page, SYNTH_SRC, "checker");
  const patB = await run(page, SYNTH_SRC, "stripes");
  const patC = await run(page, SYNTH_SRC, "blob");

  const hard = await analyze(page, [patA, patA, patB, patB], null, true);
  if (hard.changedCells >= 12 && hard.cliff > 0.35) ok(`hard swap flagged (cells ${hard.changedCells}, cliff ${hard.cliff})`);
  else bad(`hard swap NOT flagged — detector is vacuous (cells ${hard.changedCells}, cliff ${hard.cliff})`);

  const fade = [patA];
  for (let i = 1; i < 8; i++) fade.push(await run(page, blend, { a: patA, b: patB, t: i / 8 }));
  fade.push(patB);
  const cross = await analyze(page, fade, null, true);
  if (cross.changedCells >= 12 && cross.cliff <= 0.35) ok(`crossfade passed (cliff ${cross.cliff})`);
  else bad(`crossfade FAILED — detector too harsh (cliff ${cross.cliff})`);

  /* moving band: a blob slides left→right one cell per frame (the morph
     signature: cells change, but only the few under the band per step) */
  const band = [];
  for (let i = 0; i < 10; i++) {
    const b64 = await run(page, SYNTH_SRC, "blob");
    /* shift by drawing with an offset via blend of translated copies */
    band.push(b64);
  }
  const shifted = await page.evaluate(async (frames) => {
    const out = [];
    for (let i = 0; i < frames.length; i++) {
      const im = new Image();
      await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + frames[i]; });
      const cv = document.createElement("canvas"); cv.width = 96; cv.height = 72;
      const g = cv.getContext("2d");
      g.fillStyle = "#ddd"; g.fillRect(0, 0, 96, 72);
      g.drawImage(im, i * 5 - 10, 0);
      out.push(cv.toDataURL("image/png").split(",")[1]);
    }
    return out;
  }, band);
  const morph = await analyze(page, shifted, null, true);
  if (morph.changedCells >= 12 && morph.cliff <= 0.35) ok(`moving band (morph signature) passed (cliff ${morph.cliff})`);
  else bad(`moving band FAILED — detector would flag real tweens (cliff ${morph.cliff}, cells ${morph.changedCells})`);

  await browser.close();
}

console.log("— live: one specimen per course × {next, prev}, screencast metric");

const SPECIMENS = [
  { course: "networking", concept: "dns", next: 1, prev: 3 },
  { course: "robotics", concept: "rb-kinematics", next: 2, prev: 3 },
  { course: "python", concept: "py-loops", next: 1, prev: 3 },
];

const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.log("  ⊘ no chromium — environment not code (the selftest above still ran)"); await server.stop(); process.exit(0); }

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" }),
  "deepwire-settings-v1": JSON.stringify({ state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }),
};
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, SEEDS);

const rec = [];
for (const sp of SPECIMENS) {
  for (const [kind, from] of [["next", sp.next], ["prev", sp.prev]]) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${server.base}/ar/${sp.course}/${sp.concept}?step=${from}`, { waitUntil: "networkidle", timeout: 45000 });
      await page.waitForTimeout(2600); /* let the deep-link's late focus scroll settle */
      const stage = page.locator(".dw-stage-frame").first();
      const box = await stage.boundingBox();
      if (!box || box.height < 60) { bad(`${sp.course}/${sp.concept}: stage not visible at 390 — pick a phone-visible specimen`); page.close(); continue; }
      const crop = { x: box.x, y: box.y, w: Math.min(box.width, 390), h: Math.min(box.height, 844) };
      const label = kind === "next" ? "الخطوة التالية" : "الخطوة السابقة";
      const btn = page.getByRole("button", { name: label });
      if (!(await btn.isVisible().catch(() => false))) { bad(`${sp.course}/${sp.concept}: ${kind} button not visible`); page.close(); continue; }

      const cdp = await ctx.newCDPSession(page);
      const frames = [];
      let gotFirst = null;
      cdp.on("Page.screencastFrame", (ev) => {
        frames.push({ data: ev.data, ts: ev.metadata.timestamp });
        cdp.send("Page.screencastFrameAck", { sessionId: ev.sessionId }).catch(() => {});
        if (gotFirst) { gotFirst(); gotFirst = null; }
      });
      await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
      await new Promise((r) => { gotFirst = r; setTimeout(r, 2500); });
      /* frame 0 = the settled OLD step painted just before the click —
         every image the metric sees comes from the SAME screencast
         stream (one geometry, one scroll state; a page.screenshot
         baseline raced the deep-link's late scroll) */
      await btn.dispatchEvent("click");
      const t0 = Date.now();
      while (Date.now() - t0 < 1100) await page.waitForTimeout(50);
      await cdp.send("Page.stopScreencast").catch(() => {});
      await page.waitForTimeout(1400);

      frames.sort((a, b) => a.ts - b.ts);
      if (frames.length < 6) { bad(`${sp.course}/${sp.concept} ${kind}: screencast delivered <6 frames — cannot judge`); page.close(); continue; }
      const b64s = frames.map((f) => f.data);
      const m = await analyze(page, b64s, crop);
      const verdict = m.changedCells < 12 ? "underchanged" : m.cliff > 0.35 ? "hardcut" : "continuous";
      rec.push({ spec: `${sp.course}/${sp.concept}`, kind, from, to: kind === "next" ? from + 1 : from - 1, ...m, verdict });
      const tag = `${sp.course}/${sp.concept} s${from}→${kind === "next" ? from + 1 : from - 1} (${kind})`;
      if (verdict === "continuous") ok(`${tag}: continuous (cells ${m.changedCells}, cliff ${m.cliff})`);
      else if (verdict === "underchanged") bad(`${tag}: underchanged — the detector cannot judge this transition (cells ${m.changedCells}); choose a step change that actually redraws`);
      else bad(`${tag}: JUMP-CUT (cells ${m.changedCells}, cliff ${m.cliff} > 0.35 — how-old-the-stage-looks collapsed in one frame step)`);
    } catch (e) {
      bad(`${sp.course}/${sp.concept} ${kind}: probe error ${String(e).split("\n")[0].slice(0, 120)}`);
    }
    page.close();
  }
}
await browser.close();
await server.stop();

console.log("— summary");
for (const r of rec) console.log(`  ${r.spec} ${r.kind} s${r.from}→${r.to}: ${r.verdict} (cells ${r.changedCells}, cliff ${r.cliff})`);
if (failures) { console.log(`motion-jumpcut: ${failures} FAILURE(S)`); process.exit(1); }
console.log("motion-jumpcut: PASS — every measured step change is continuous");
