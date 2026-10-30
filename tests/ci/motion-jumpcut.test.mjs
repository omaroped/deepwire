/*
 * FL2 — FINISH-LINE §2 box 2 (w6): «Changing a step never jump-cuts
 * (DIRECTOR.md §7). A 6-frame strip proves it for each course.»
 *
 * The law enforces the §7 T2 leave/enter CONTRACT at the stage boundary,
 * on the real standalone build at 390×844 DPR2 touch, for one specimen
 * per course (networking/dns, robotics/rb-kinematics — the D3 morph
 * specimen, python/py-loops — the §8 model concept), for NEXT and PREV
 * (T5 back = reverse):
 *
 *   1. LEAVE: within one frame of the step change a leave layer exists
 *      holding the PREVIOUS step's committed content — same root tag as
 *      the pre-click stage child, height within 15 % of it (a stale or
 *      mis-sized clone ghosts nothing and fails) — and its computed
 *      opacity decays MONOTONICALLY from ≥ 0.6 across the 200 ms leave
 *      budget to ≤ 0.15 (or the layer is emptied).
 *   2. ENTER: the live layer starts ≤ 0.5 and reaches ≥ 0.85 by 350 ms.
 *   3. PAUSE (html[data-paused]) and REDUCE (prefers-reduced-motion):
 *      the same step change completes INSTANTLY — ghost gone and live
 *      layer ≥ 0.9 within 60 ms — motion stops, navigation survives
 *      (the accepted D21 arrival-exception contract).
 *
 * Why a mechanism contract and not a pixel-similarity test: two pixel
 * detectors were calibrated first (changed-cell jump-fraction, then the
 * similarity-cliff / vanish-gap on screencast frame sequences) and both
 * provably cannot separate the defect from a benign artifact — the
 * step-change commit blocks the main thread ~100 ms, so delivered
 * frames straddle the commit and a WORKING crossfade shows the same
 * single-step similarity collapse as a cut (full s-paths for both
 * builds are recorded in docs/evidence/D/FL2/recon.json and the commit
 * history). The mechanism here IS the §7 T2 requirement; the
 * human-visible proof rides the per-course 6-frame strips (shot from
 * the same build) in docs/evidence/D/FL2/ — old content present at
 * +40 ms, mid-dissolve at +153 ms (ghost over entering step), settled
 * by +500 ms.
 *
 * RED-first record: on tip 8aaeb8de (before StepCrossfade) there is NO
 * leave layer at all — every live check fails at clause 1; the full RED
 * outputs are lawtest-red.txt. The anti-vacuous selftest (synthetic
 * stage) runs first: a correct ghost passes; no-ghost, wrong-sized
 * clone and instant-freeze scenarios must all FAIL.
 *
 * Run: node tests/ci/motion-jumpcut.test.mjs   (builds via the shared
 * standalone harness; ~1–2 min)
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let failures = 0;
const ok = (m) => console.log(`  ✓ ${m}`);
const bad = (m) => { console.log(`  ✗ ${m}`); failures++; };

/* ---------- the probe: sample ghost/host opacity per rAF ---------- */
const PROBE_SRC = `
(async ({ label }) => {
  const gh = document.querySelector('.dw-step-ghost');
  const host = document.querySelector('.dw-stage-step');
  if (!host) return { error: 'no stage-boundary mechanism mounted (.dw-stage-step missing) — no leave/enter transition exists' };
  if (!gh) return { error: 'no leave layer (.dw-step-ghost missing) — the old step has nothing fading out' };
  const btn = [...document.querySelectorAll('button[aria-label]')]
    .find((b) => (b.getAttribute('aria-label') || '').includes(label));
  if (!btn) return { error: 'no ' + label + ' button' };
  const preKid = host.firstElementChild;
  const pre = {
    tag: preKid ? preKid.tagName : 'none',
    h: preKid ? Math.round(preKid.getBoundingClientRect().height) : 0,
    kids: host.childNodes.length,
  };
  const t0 = performance.now();
  btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const samples = [];
  await new Promise((res) => {
    const tick = () => {
      const kid = gh.firstElementChild;
      samples.push({
        t: Math.round(performance.now() - t0),
        ghostOp: +getComputedStyle(gh).opacity,
        ghostKids: gh.childElementCount,
        ghostH: kid ? Math.round(kid.getBoundingClientRect().height) : 0,
        hostOp: +getComputedStyle(host).opacity,
      });
      if (performance.now() - t0 < 420) requestAnimationFrame(tick); else res();
    };
    requestAnimationFrame(tick);
  });
  return { pre, samples };
})
`;

/* the contract, evaluated over the rAF samples. The COMMIT MARKER is
   the first sample where the leave layer exists (normal) or the stage
   starts changing (instant) — React's commit lands 8–100 ms after the
   click depending on load, so fixed offsets would judge the wrong
   frames; the budgets are measured FROM the marker. */
function judge(pre, samples, instant) {
  const errs = [];
  if (!samples || samples.length < 4) return ['fewer than 4 rAF samples captured'];
  if (instant) {
    const marker = samples.find((x) => x.ghostKids > 0 || x.hostOp < 0.9);
    if (!marker || marker.t > 150) return ['the step change never visibly committed within 150 ms'];
    const settled = samples.find((x) => x.t >= marker.t && (x.ghostKids === 0 || x.ghostOp <= 0.15) && x.hostOp >= 0.9);
    if (!settled || settled.t > marker.t + 60)
      errs.push(`under the instant contract the transition did not complete within ~60 ms of the commit (ghost/host still in flight at ${marker.t} ms)`);
    return errs;
  }
  const marker = samples.find((x) => x.ghostKids > 0);
  if (!marker || marker.t > 150)
    return ['no leave layer within 150 ms of the click (clause 1) — the old step vanished with nothing fading out'];
  if (marker.ghostOp < 0.6)
    errs.push(`leave layer starts at opacity ${marker.ghostOp} — the leave fade did not start from the settled old content`);
  if (pre.tag !== 'none' && marker.ghostH > 0 && Math.abs(marker.ghostH - pre.h) > 0.15 * pre.h)
    errs.push(`leave layer content is ${marker.ghostH} px vs the pre-click stage ${pre.h} px — a stale/mis-sized clone (ghosts the wrong composition)`);
  if (marker.hostOp > 0.5)
    errs.push(`live layer already at ${marker.hostOp} at the commit — the enter fade does not start`);
  /* monotone decay across the leave budget; the layer empties ≈ 200 ms */
  const window = samples.filter((x) => x.t >= marker.t && x.ghostKids > 0);
  for (let i = 1; i < window.length; i++)
    if (window[i].ghostOp > window[i - 1].ghostOp + 0.12)
      { errs.push(`leave opacity rose ${window[i-1].ghostOp}→${window[i].ghostOp} at ${window[i].t} ms — not a monotone fade`); break; }
  const gone = samples.find((x) => x.t >= marker.t && (x.ghostKids === 0 || x.ghostOp <= 0.15));
  if (!gone || gone.t > marker.t + 260)
    errs.push(`the leave layer was not empty (or ≤ 0.15) within 260 ms of the commit — the 200 ms leave budget is not honoured`);
  const hostSettled = samples.find((x) => x.t >= marker.t && x.hostOp >= 0.85);
  if (!hostSettled || hostSettled.t > marker.t + 320)
    errs.push(`live layer not ≥ 0.85 within 320 ms of the commit — the enter fade is too slow`);
  return errs;
}

console.log("FL2 — step changes never jump-cuts: the §7 T2 leave/enter contract");
console.log("— selftest: synthetic stage, the checker must bite every defect shape");

{
  const browser = await launchChromium();
  if (!browser) { console.log("  ⊘ no chromium — environment not code"); process.exit(0); }
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();

  const buildPage = (mode) => {
    /* a miniature stage: .dw-step-ghost + .dw-stage-step with a click
       handler that reproduces each scenario's transition shape */
    const ghostBehavior = {
      good: `g.style.animation='gf 200ms ease-out forwards'; g.innerHTML='<svg id="c"></svg>'; setTimeout(()=>{g.classList.remove('on'); g.innerHTML='';},200); h.style.animation='hf 250ms ease-out';`,
      noghost: `h.style.animation='hf 250ms ease-out';`,
      wrongsize: `g.style.animation='gf 200ms ease-out forwards'; g.innerHTML='<svg id="c" style="height:60px"></svg>'; setTimeout(()=>{g.classList.remove('on'); g.innerHTML='';},200); h.style.animation='hf 250ms ease-out';`,
      freeze: `g.classList.add('on'); g.innerHTML='<svg id="c"></svg>';`, /* stays at opacity 1 forever */
      rise: `g.style.animation='gf 200ms ease-out forwards'; g.innerHTML='<svg id="c"></svg>'; h.style.animation='hf 250ms ease-out'; h.animate([{opacity:0.2},{opacity:1}],{duration:250,fill:'forwards'});`,
    }[mode];
    const html = `<html><head><style>
      #g{position:absolute;inset:0;opacity:0;pointer-events:none}
      #g.on{opacity:1}
      @keyframes gf{from{opacity:1}to{opacity:0}}
      @keyframes hf{from{opacity:0}to{opacity:1}}
      #h{height:300px}
      #c{height:290px;width:100%;display:block;background:#333}
    </style></head><body>
      <div style="position:relative;height:300px">
        <div id="h" class="dw-stage-step"><svg id="orig" style="height:290px;width:100%;display:block;background:#555"></svg></div>
        <div id="g" class="dw-step-ghost"></div>
      </div>
      <button aria-label="next"></button>
      <script>
        document.querySelector('button').addEventListener('click', () => {
          const g = document.getElementById('g'), h = document.getElementById('h');
          ${ghostBehavior}
        });
      </script>
    </body></html>`;
    return "data:text/html;charset=utf-8," + encodeURIComponent(html);
  };

  const scenarios = [
    ["good crossfade passes", "good", false, 0],
    ["missing leave layer FAILS", "noghost", false, 1],
    ["mis-sized clone FAILS", "wrongsize", false, 1],
    ["frozen ghost FAILS (instant contract)", "freeze", true, 1],
  ];
  for (const [name, mode, instant, expectFails] of scenarios) {
    await page.goto(buildPage(mode));
    await page.waitForTimeout(150);
    const out = await page.evaluate(new Function(`return (${PROBE_SRC})`)(), { label: "next" });
    const errs = out.error ? [out.error] : judge(out.pre, out.samples, instant);
    if (errs.length === expectFails || (expectFails === 0 && errs.length === 0)) ok(`${name} (${errs.length === 0 ? "clean" : errs.length + " defect(s) caught"})`);
    else bad(`${name}: expected ${expectFails} failure(s), got ${errs.length}${errs.length ? " — " + errs[0] : ""}`);
  }
  await browser.close();
}

console.log("— live: one specimen per course × {next, prev} × {run, paused, reduce-spot}");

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
const SEEDS_PAUSED = {
  ...SEEDS,
  "deepwire-settings-v1": JSON.stringify({ state: { paused: true, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }),
};

async function liveCheck(base, sp, kind, from, seeds, instant, emulateReduce = false) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    reducedMotion: emulateReduce ? "reduce" : "no-preference",
  });
  await ctx.addInitScript((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, seeds);
  const page = await ctx.newPage();
  try {
    await page.goto(`${base}/ar/${sp.course}/${sp.concept}?step=${from}`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2600); /* the deep-link's late focus scroll settles */
    const label = kind === "next" ? "الخطوة التالية" : "الخطوة السابقة";
    const out = await page.evaluate(new Function(`return (${PROBE_SRC})`)(), { label });
    if (out.error) return [out.error];
    return judge(out.pre, out.samples, instant);
  } catch (e) {
    return [`probe error: ${String(e).split("\n")[0].slice(0, 120)}`];
  } finally {
    await ctx.close();
  }
}

const checks = [];
for (const sp of SPECIMENS) {
  for (const [kind, from] of [["next", sp.next], ["prev", sp.prev]]) {
    checks.push({ sp, kind, from, seeds: SEEDS, instant: false, reduce: false, tag: `${sp.course}/${sp.concept} ${kind} s${from}` });
  }
}
checks.push({ sp: SPECIMENS[0], kind: "next", from: 1, seeds: SEEDS_PAUSED, instant: true, reduce: false, tag: "networking/dns next s1 PAUSED" });
checks.push({ sp: SPECIMENS[1], kind: "next", from: 2, seeds: SEEDS, instant: true, reduce: true, tag: "robotics/rb-kinematics next s2 REDUCE" });

for (const c of checks) {
  const errs = await liveCheck(server.base, c.sp, c.kind, c.from, c.seeds, c.instant, c.reduce);
  if (errs.length === 0) ok(`${c.tag}: contract holds`);
  else errs.forEach((e) => bad(`${c.tag}: ${e}`));
}

await browser.close();
await server.stop();
console.log("— summary");
if (failures) { console.log(`motion-jumpcut: ${failures} FAILURE(S)`); process.exit(1); }
console.log("motion-jumpcut: PASS — the leave/enter contract holds everywhere");
