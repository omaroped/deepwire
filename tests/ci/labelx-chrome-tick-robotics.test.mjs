/*
 * LABELX CHROME-TICK LAW — the shared-chrome slice of the label-crossing
 * FINISH-LINE for the ROBOTICS corpus. The census (w5c, REPORTS 2242Z,
 * docs/evidence/D/LABELX/w5c/) catalogued the top-centre crosshair tick
 * class at 374 rows fleet-wide — 129 robotics + 245 python — every row a
 * scene TITLE riding the BlueprintFrame top tick band (stage.tsx, the
 * chrome owner's file). THIS lane owns the chrome side: the law banks the
 * robotics rows RED, the chrome fix retires them.
 *
 * Scope (the census's robotics tick rows + the upstream-fixed canary):
 *   rb-ik 20, rb-kinematics 24 (6 steps), rb-localization 20, rb-pid 20,
 *   rb-ros 20, rb-safety 20 (= 124 live on the pre-fix tip) + rb-actuators
 *   (its 5 census rows were retired scene-side by w5c's class-A title
 *   lift — kept here as the no-resurrection canary). 3 widths x ar+en x
 *   every step. The 245 python rows retire as a side effect of the same
 *   chrome element (disclosed; no python bytes are touched).
 *
 * The probe: the fl18 hit math VERBATIM (tests/ci/labelx-robotics-class-a
 * .test.mjs ← the LABELX census runner ← fl18 ← w3e ← w2c's e4a0c030) —
 * sample the stroke at ~3 px, a finding when a sample lands inside a
 * visible text bbox (dx = max(-1.5, sw/2 - 0.75)). Instead of walking
 * every stroke it walks ONLY the four chrome ticks, found by the
 * data-dw-chrome-tick handle (stage.tsx) — so the law banks exactly the
 * chrome class and never another lane's rows. Fail-closed: a missing
 * stage, a missing/incomplete tick group or a probe error is a red row,
 * never a pass (anti-hide: a removed tick cannot go green).
 *
 * BORN RED on the pre-fix tree (the bank rides in
 * docs/evidence/D/LABELX/w5b/), GREEN after the chrome fix, wired as a
 * strict test:ci tail append.
 *
 *   LABELX_LAW_WIDTHS=360,390 bun tests/ci/labelx-chrome-tick-robotics.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const CONCEPTS = [
  { course: "robotics", id: "rb-actuators", steps: 5 },
  { course: "robotics", id: "rb-ik", steps: 5 },
  { course: "robotics", id: "rb-kinematics", steps: 6 },
  { course: "robotics", id: "rb-localization", steps: 5 },
  { course: "robotics", id: "rb-pid", steps: 5 },
  { course: "robotics", id: "rb-ros", steps: 5 },
  { course: "robotics", id: "rb-safety", steps: 5 },
];
const ALL_WIDTHS = [
  { tag: 1440, w: 1440, h: 900 },
  { tag: 390, w: 390, h: 844 },
  { tag: 360, w: 360, h: 740 },
];
const shard = (process.env.LABELX_LAW_WIDTHS || "")
  .split(",").map((s) => parseInt(s.trim(), 10)).filter(Boolean);
const WIDTHS = shard.length ? ALL_WIDTHS.filter((W) => shard.includes(W.tag)) : ALL_WIDTHS;
const shardC = (process.env.LABELX_LAW_CONCEPTS || "")
  .split(",").map((s) => s.trim()).filter(Boolean);
const CONCEPTS_RUN = shardC.length ? CONCEPTS.filter((c) => shardC.includes(c.id)) : CONCEPTS;
const shardS = (process.env.LABELX_LAW_STEPS || "")
  .split(",").map((s) => parseInt(s.trim(), 10)).filter(Boolean);
const shardL = (process.env.LABELX_LAW_LANGS || "")
  .split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = ["ar", "en"];
const LANGS_RUN = shardL.length ? LANGS.filter((l) => shardL.includes(l)) : LANGS;
const SETTLE_MS = 2400;

async function closeHard(browser) {
  try { await browser?.close(); } catch {}
}

let failures = 0;
const lines = [];
const serverUp = await ensureStandaloneServer();
if (!serverUp?.up) { console.error("law: the standalone server is down — fail-closed"); process.exit(1); }
let browser = await launchChromium();
if (!browser) { console.error("law: chromium not launchable — fail-closed"); process.exit(1); }

for (const W of WIDTHS) {
  for (const lang of LANGS_RUN) {
    let ctx = await browser.newContext({ viewport: { width: W.w, height: W.h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    let page = await ctx.newPage();
    for (const c of CONCEPTS_RUN) {
      for (let n = 1; n <= c.steps; n++) {
        if (shardS.length && !shardS.includes(n)) continue;
        const url = serverUp.base + "/" + lang + "/" + c.course + "/" + c.id + "?step=" + n;
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
          await page.evaluate(() => Promise.race([
            (document.fonts ? document.fonts.ready : Promise.resolve()),
            new Promise((r) => setTimeout(r, 6000)),
          ])).catch(() => {});
          await page.waitForTimeout(SETTLE_MS);
          let m = await page.evaluate(PROBE);
          if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
            await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
            await page.waitForTimeout(SETTLE_MS + 800);
            m = await page.evaluate(PROBE);
          }
          console.error(`· ${c.id} s${n} ${lang}@${W.tag} ${m.findings.length} row(s)`);
          for (const f of m.findings) {
            failures++;
            lines.push((f.kind === "stage-missing" ? "STAGE-MISSING" : f.kind === "tick-group-missing" ? "TICK-GROUP-MISSING" : "RED") + " " + c.course + "/" + c.id + " s" + n + " " + lang + "@" + W.tag + " [" + f.kind + "] " + f.detail);
          }
        } catch (e) {
          failures++;
          lines.push("ENV-FAIL " + c.course + "/" + c.id + " s" + n + " " + lang + "@" + W.tag + ": " + String(e).split("\n")[0].slice(0, 120));
        }
      }
    }
    await ctx.close().catch(() => {});
    await closeHard(browser);
    browser = await launchChromium();
    if (!browser) { console.error("law: chromium died between passes — fail-closed"); process.exit(1); }
  }
}
await closeHard(browser);
await serverUp.stop();

const out = process.env.LABELX_LAW_OUT || null;
const report = "LABELX chrome-tick law (" + WIDTHS.map((W) => W.tag).join("/") + " x " + (shardC.length ? shardC.join("+") : "all-7") + (shardS.length ? " s" + shardS.join(",") : "") + (shardL.length ? " " + shardL.join("+") : "") + ") — " + failures + " failure row(s)\n" + lines.join("\n") + "\n";
if (out) {
  const fs = await import("fs");
  const path = await import("path");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, report);
}
console.log(report);
console.log(failures === 0 ? "law: GREEN — 0 rows, exit 0" : "law: RED — " + failures + " row(s), exit 1");
process.exit(failures === 0 ? 0 : 1);

/* ===== the probe — the fl18 hit math VERBATIM (labelx-robotics-class-a), scoped to the chrome ticks ===== */
function PROBE() {
  const SAMPLE_PX = 3;
  const MAX_SAMPLES = 700;
  const trim = (s) => (s.length > 28 ? s.slice(0, 27) + "…" : s);
  const ri = (n) => Math.round(n);
  const out = { texts: 0, ticks: 0, findings: [] };
  const seen = new Set();
  const push = (kind, detail, sig) => {
    const k = kind + "|" + sig;
    if (seen.has(k)) return;
    seen.add(k);
    out.findings.push({ kind, detail, sig });
  };
  /* the scene stage = the big AUTHOR canvas on the page. The accepted
     stage viewBoxes were the BlueprintFrame desktop 960x540 and the
     390x680 phone canvas; the FL65 MStage re-authors added the 390-wide
     phone bands (rb-ik / rb-ros at 390x228, chrome-less by design). A
     fixed allow-list goes stale on every accepted band re-author — the
     GATES-FAST w5b bank caught exactly that (deterministic STAGE-MISSING
     on the accepted bands, born RED). Size-gated instead: a scene stage
     is >= 300x200 viewBox units and renders > 80 px (icons/chips are far
     smaller). Fail-closed unchanged: no candidate = STAGE-MISSING red. */
  const isStageVb = (vb) => {
    const m = /^(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/.exec(vb);
    if (!m) return false;
    return Number(m[3]) - Number(m[1]) >= 300 && Number(m[4]) - Number(m[2]) >= 200;
  };
  const stages = [...document.querySelectorAll("svg")].filter((s) => isStageVb((s.getAttribute("viewBox") || "").replace(/\s+/g, " ")));
  const stage = stages.find((s) => (s.getBoundingClientRect().width || 0) > 80);
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered stage svg on the page (the scene chunk may be lazy — the driver retries once)", sig: "stage" });
    return out;
  }

  const vis = (el, minBox = 1.5) => {
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && eff >= 0.05; i++) {
      const cs = getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return null;
      eff *= parseFloat(cs.opacity || "1");
      node = node.parentElement;
    }
    if (eff < 0.05) return null;
    const r = el.getBoundingClientRect();
    if (r.width < minBox || r.height < minBox) return null;
    return r;
  };

  const texts = [];
  for (const t of stage.querySelectorAll("text")) {
    const r = vis(t);
    if (!r) continue;
    const str = (t.textContent || "").trim();
    if (!str) continue;
    texts.push({ el: t, r, str });
  }
  out.texts = texts.length;

  const ticks = [...stage.querySelectorAll("g[data-dw-chrome-tick] > line")];
  out.ticks = ticks.length;
  /* the chrome tick group exists only on the BlueprintFrame stages (the
     Scene class dw-stage-svg). The phone MStage compositions (the accepted
     FL65 re-authors) render their own chrome-less stage wrapper — there
     the chrome tick class is vacuously clean, NOT a missing tick. A
     dw-stage-svg stage with anything but the 4 ticks is a red (anti-hide). */
  const isChromeStage = (stage.getAttribute("class") || "").includes("dw-stage-svg");
  if (isChromeStage && ticks.length !== 4) {
    out.findings.push({ kind: "tick-group-missing", detail: "the chrome tick group holds " + ticks.length + " line(s), expected 4 — a tick was removed or the handle moved", sig: "tick-group" });
    return out;
  }
  if (!isChromeStage && ticks.length !== 0) {
    out.findings.push({ kind: "tick-group-missing", detail: "ticks found outside the chrome stage class (" + ticks.length + ") — the handle moved", sig: "tick-group" });
    return out;
  }
  if (ticks.length === 0) return out;

  const pts = (el, len) => {
    const n = Math.min(MAX_SAMPLES, Math.max(2, Math.ceil(len / SAMPLE_PX)));
    const ctm = el.getScreenCTM();
    const arr = [];
    for (let i = 0; i <= n; i++) {
      const p = el.getPointAtLength((i / n) * len);
      const q = new DOMPoint(p.x, p.y).matrixTransform(ctm);
      arr.push({ x: q.x, y: q.y, t: i / n });
    }
    return arr;
  };
  const hit = (x, y, r, dx) => x >= r.x - dx && x <= r.right + dx && y >= r.y - dx && y <= r.bottom + dx;

  for (const L of ticks) {
    const cs = getComputedStyle(L);
    const sw = parseFloat(cs.strokeWidth || "0");
    if (!cs.stroke || cs.stroke === "none" || !(sw > 0)) {
      out.findings.push({ kind: "tick-group-missing", detail: "a chrome tick renders unstroked (sw=" + sw + ") — the tick is visually gone", sig: "tick-unstroked" });
      continue;
    }
    const r = vis(L, 0);
    if (!r) {
      out.findings.push({ kind: "tick-group-missing", detail: "a chrome tick is not visible (display/visibility/opacity chain)", sig: "tick-invisible" });
      continue;
    }
    let len = 0;
    try { len = L.getTotalLength(); } catch {}
    if (!(len > 0.5)) {
      out.findings.push({ kind: "tick-group-missing", detail: "a chrome tick has zero length — the tick is visually gone", sig: "tick-zero" });
      continue;
    }
    const dx = Math.max(-1.5, sw / 2 - 0.75);
    for (const s of pts(L, len)) {
      for (const T of texts) {
        if (hit(s.x, s.y, T.r, dx)) {
          push(
            "tick-crosses-label",
            `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) crossed by the chrome tick sw=${sw.toFixed(1)} near (${ri(s.x)},${ri(s.y)})`,
            `${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}|tick@${ri(r.x)},${ri(r.y)},${ri(r.width)}x${ri(r.height)}`
          );
        }
      }
    }
  }

  return out;}
