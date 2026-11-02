/* ============================================================
   RB-PLANNING/TITLE-HINT — the title∩hint law (the FL18-desktop
   title∩hint class, Director order after the class-3 ACCEPT):
   the rb-planning scene TITLE box and the CameraStage pan/zoom
   HINT PILL never intersect on rb-planning s1–s5, in AR and EN,
   at 1440 — and when they separate they keep >= 4 px of air
   (the gh-pairs max-axis air convention).

   The defect (born RED on the pre-fix tree at 508e80d7): the
   scene title Lbl sits at scene (480, 30) — top-centre of the
   stage — while CameraStage's HintChip floats `absolute top-2
   start-1/2` (top-centre of the same frame): the chip's pill
   painted straight through «Path Planning» / «تخطيط المسار» on
   every step, both locales (the law-after rows put the title at
   page (648,205)/(657,205), exactly under the chip band).

   Probe: the stage svg text whose trimmed textContent equals the
   scene title, vs the first button carrying the pill text (the
   HintChip renders <button> after a 700 ms delay — the settle
   2400 ms covers it). RED if the two page rects intersect, or if
   the max-axis air between them is < 4 px. Selftest: an injected
   fake pill must FIRE overlapping, FIRE at 2 px air, stay SILENT
   far away (fake-first ordering, so the live page state cannot
   leak into the selftest verdicts).

   Birth catalog: frozen at the RED wip; keys may only shrink
   (the fl18-desktop ratchet pattern). Probe-error env noise is
   never frozen.

   Run: bun tests/ci/rb-planning-title-hint.test.mjs
   ============================================================ */
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const SETTLE_MS = 2400;  /* past the chip's 700 ms delay + entrance at reduce */
const HUNG_MS = 30_000;  /* per-op bound — skip, never stop (driver hygiene, verbatim) */
const FONTS_MS = 6_000;  /* in-page fonts.ready cap (fallback-is-the-truth) */
const STEPS = [1, 2, 3, 4, 5];
const OUT_DIR = process.env.TITLEHINT_OUT || mkdtempSync(join(tmpdir(), "dw-titlehint-out-"));
const SHOTS = process.env.TITLEHINT_SHOTS || mkdtempSync(join(tmpdir(), "dw-titlehint-shots-"));
mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SHOTS, { recursive: true });

const PAGES = [
  { lang: "ar", title: "تخطيط المسار", pill: "اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب" },
  { lang: "en", title: "Path Planning", pill: "Right-drag to pan · mouse wheel to zoom" },
];

/* bounded(op, label) — verbatim from the fl18-desktop driver. */
const bounded = (op, label) =>
  Promise.race([
    Promise.resolve(op).catch((e) => {
      console.log(`  [skip] ${label} failed: ${String(e).split("\n")[0].slice(0, 100)}`);
      return null;
    }),
    new Promise((res) => setTimeout(() => res({ __hung: true }), HUNG_MS)),
  ]);

/* closeHard(b, label) — verbatim from the fl18-desktop driver. */
const closeHard = async (b, label) => {
  if (!b) return;
  const r = await bounded(b.close().catch(() => {}), label);
  if (r && r.__hung) {
    console.log(`  [skip] ${label} hung — SIGKILL the browser process, disclosed`);
    try { b.process()?.kill("SIGKILL"); } catch {}
  }
};

/* ---------- in-page probe: title box vs hint pill ---------- */
function probe(cfg) {
  const ri = (n) => Math.round(n);
  const out = { findings: [] };
  const stage = [...document.querySelectorAll("svg")].find(
    (s) => (s.getAttribute("viewBox") || "").replace(/\s+/g, " ") === "0 0 960 540" &&
           (s.getBoundingClientRect().width || 0) > 80
  );
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered 960x540 stage svg on the page (the scene chunk may be lazy)", sig: "stage" });
    return out;
  }
  let T = null;
  for (const t of stage.querySelectorAll("text")) {
    if ((t.textContent || "").trim() !== cfg.title) continue;
    const r = t.getBoundingClientRect();
    if (r.width > 20 && r.height > 8) { T = r; break; }
  }
  if (!T) {
    out.findings.push({ kind: "title-missing", detail: `scene title «${cfg.title}» not found on the stage`, sig: "title-missing" });
    return out;
  }
  let P = null;
  for (const b of document.querySelectorAll("button")) {
    const s = (b.textContent || "").trim();
    if (!s.includes(cfg.pill)) continue;
    const r = b.getBoundingClientRect();
    if (r.width > 40 && r.height > 12) { P = { r, str: s }; break; }
  }
  if (!P) {
    out.findings.push({ kind: "pill-missing", detail: "the pan/zoom hint pill is not rendered at settle time (chip delay 700 ms < settle 2400 ms — the chrome regressed or was dismissed)", sig: "pill-missing" });
    return out;
  }
  const a = T, b = P.r;
  const ix = Math.min(a.right, b.right) - Math.max(a.x, b.x);
  const iy = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
  const air = Math.max(b.x - a.right, a.x - b.right, b.y - a.bottom, a.y - b.bottom);
  const sig = `${cfg.title}@${ri(a.x)},${ri(a.y)}|pill@${ri(b.x)},${ri(b.y)},${ri(b.width)}x${ri(b.height)}`;
  if (ix > 0 && iy > 0) {
    out.findings.push({ kind: "title-hint-intersect", detail: `title «${cfg.title}» (${ri(a.x)},${ri(a.y)}) ${ri(a.width)}x${ri(a.height)} INTERSECTS the hint pill (${ri(b.x)},${ri(b.y)}) ${ri(b.width)}x${ri(b.height)} by ${ix.toFixed(0)}×${iy.toFixed(0)} px`, sig });
  } else if (air < 4) {
    out.findings.push({ kind: "title-hint-air", detail: `title «${cfg.title}» keeps only ${air.toFixed(1)} px air from the hint pill — the pair needs >= 4 px (max-axis air)`, sig });
  }
  return out;
}

/* ---------- selftest: fake pill must fire / fire / stay silent ---------- */
function selftestMain(probe) {
  const cfg = { title: "Path Planning", pill: "Right-drag to pan · mouse wheel to zoom" };
  const stage = [...document.querySelectorAll("svg")].find(
    (s) => (s.getAttribute("viewBox") || "").replace(/\s+/g, " ") === "0 0 960 540" && (s.getBoundingClientRect().width || 0) > 80
  );
  if (!stage) return { injected: false };
  let T = null;
  for (const t of stage.querySelectorAll("text")) {
    if ((t.textContent || "").trim() !== cfg.title) continue;
    const r = t.getBoundingClientRect();
    if (r.width > 20 && r.height > 8) { T = r; break; }
  }
  if (!T) return { injected: false };
  const clean = () => { for (const e of document.querySelectorAll("[data-titlehint-fake]")) e.remove(); };
  const mk = (x, y) => {
    const b = document.createElement("button");
    b.textContent = cfg.pill;
    b.setAttribute("data-titlehint-fake", "1");
    b.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:260px;height:26px;z-index:99999;`;
    document.body.insertBefore(b, document.body.firstChild);
    return b;
  };
  mk(T.x + 8, T.y + 2);               /* 1. ON the title → intersect must FIRE   */
  const r1 = probe(cfg); clean();
  mk(T.x + 8, T.y - 28);              /* 2. 2 px above → air branch must FIRE    */
  const r2 = probe(cfg); clean();
  mk(16, window.innerHeight - 60);    /* 3. far corner → SILENT                  */
  const r3 = probe(cfg); clean();
  return {
    injected: true,
    intersectFires: r1.findings.some((x) => x.kind === "title-hint-intersect"),
    airFires: r2.findings.some((x) => x.kind === "title-hint-air"),
    farSilent: r3.findings.length === 0,
    r1: r1.findings, r2: r2.findings, r3: r3.findings,
  };
}
const selftestSource = `(${selftestMain.toString()})(${probe.toString()})`;

/* ---------- driver ---------- */
const serverUp = await ensureStandaloneServer();
ok("the standalone production server is up", serverUp.up);
let browser = serverUp.up ? await launchChromium() : null;
ok("chromium is up", Boolean(browser));

const rows = [];
let shots = 0;
let hungSkips = 0;
let selftest = null;

if (serverUp.up && browser) {
  for (const cfg of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const n of STEPS) {
      const url = `${serverUp.base}/${cfg.lang}/robotics/rb-planning?step=${n}`;
      const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto s${n} ${cfg.lang}@1440`);
      if (g && !g.__hung) {
        await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
        const fnt = await bounded(page.evaluate(() => Promise.race([
          (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
          new Promise((r) => setTimeout(() => r("capped"), FONTS_MS)),
        ])).catch(() => null), `fonts s${n} ${cfg.lang}@1440`);
        if (fnt === "capped") console.log(`  [skip] fonts capped at ${FONTS_MS / 1000}s — fallback-is-the-truth, disclosed`);
        await page.waitForTimeout(SETTLE_MS);
        if (cfg.lang === "en" && n === 1) {
          selftest = await bounded(page.evaluate(selftestSource), "titlehint selftest");
          if (selftest && !selftest.__hung) {
            ok("titlehint selftest: the injector ran on a live stage", Boolean(selftest.injected));
            ok("titlehint selftest: the injected ON-title pill FIRES", Boolean(selftest.intersectFires));
            ok("titlehint selftest: the 2 px-air pill FIRES the air branch", Boolean(selftest.airFires));
            ok("titlehint selftest: the far pill stays SILENT", Boolean(selftest.farSilent));
            if (failures() > 0) {
              console.log("rb-planning-title-hint: ✗ the probe failed its own selftest — no corpus numbers are trustworthy this run");
              console.log(JSON.stringify({ r1: selftest.r1, r2: selftest.r2, r3: selftest.r3 }, null, 1).slice(0, 1600));
            }
          } else {
            ok("titlehint selftest: the injector ran on a live stage", false);
          }
        }
        const m = await bounded(page.evaluate(probe, cfg), `probe s${n} ${cfg.lang}@1440`);
        if (m && !m.__hung) {
          for (const f of m.findings) {
            rows.push({ lang: cfg.lang, step: n, kind: f.kind, detail: f.detail, sig: f.sig });
            if (f.kind !== "stage-missing") console.log(`  RED rb-planning s${n} ${cfg.lang}@1440 [${f.kind}] ${f.detail}`);
          }
        } else {
          rows.push({ lang: cfg.lang, step: n, kind: "probe-error", detail: "probe evaluate hung or failed", sig: "err" });
          hungSkips++;
        }
      } else {
        rows.push({ lang: cfg.lang, step: n, kind: "probe-error", detail: g && g.__hung ? "goto hung" : "goto failed", sig: "err" });
        hungSkips++;
      }
      /* the frame record — every page, RED run and GREEN run alike */
      const p = join(SHOTS, `fl18-rb-planning-titlehint-s${n}-${cfg.lang}-1440.png`);
      const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot s${n} ${cfg.lang}@1440`);
      if (sh && !sh.__hung) shots++;
      else { console.log(`  [skip] screenshot — the frame for s${n} ${cfg.lang}@1440 is lost, disclosed`); hungSkips++; }
    }
    await bounded(ctx.close().catch(() => {}), `ctx close ${cfg.lang}`);
  }
  await closeHard(browser, "final close");
} else {
  console.log("rb-planning-title-hint: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
}

/* ---------- ratchet: the born-RED catalog may only shrink ---------- */
const FL18_TITLEHINT_RED_BIRTH = {
  /* FROZEN at the RED wip (pre-fix tree 508e80d7): the title Lbl at scene
     (480,30) sits under the top-2 centred hint chip on every step, both
     locales — 10/10 pages intersect. Policy: keys may ONLY shrink (fixes)
     and counts may only fall; probe-error env noise is never frozen. */
  "keys": {
  "rb-planning@1440:ar:s1:title-hint-intersect:تخطيط المسار@657,205|pill@597,196,247x26": 1,
  "rb-planning@1440:ar:s2:title-hint-intersect:تخطيط المسار@657,205|pill@597,196,247x26": 1,
  "rb-planning@1440:ar:s3:title-hint-intersect:تخطيط المسار@657,205|pill@597,196,247x26": 1,
  "rb-planning@1440:ar:s4:title-hint-intersect:تخطيط المسار@657,205|pill@597,196,247x26": 1,
  "rb-planning@1440:ar:s5:title-hint-intersect:تخطيط المسار@657,205|pill@597,196,247x26": 1,
  "rb-planning@1440:en:s1:title-hint-intersect:Path Planning@648,205|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s2:title-hint-intersect:Path Planning@648,205|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s3:title-hint-intersect:Path Planning@648,205|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s4:title-hint-intersect:Path Planning@648,205|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s5:title-hint-intersect:Path Planning@648,205|pill@596,196,249x26": 1,
  },
};
const FINDING_KINDS = new Set(["title-hint-intersect", "title-hint-air"]);
const keyOf = (r) => `rb-planning@1440:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(FL18_TITLEHINT_RED_BIRTH.keys));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`title∩hint ratchet: no new failing sites outside the born-RED list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("title∩hint ratchet: every key's red count only shrank", grown.length === 0);
}

/* ---------- the law itself ---------- */
ok("title∩hint law: the title box and the hint pill never intersect and keep >= 4 px air (rb-planning s1–s5, ar+en @1440)", findingRows.length === 0);

/* ---------- report + catalog output ---------- */
const lines = [];
lines.push(`rb-planning title∩hint law — the scene title box vs the CameraStage pan/zoom hint pill, s1–s5 × ar+en @ 1440x900`);
lines.push(`law: never intersect; when separated, >= 4 px max-axis air (the gh-pairs convention)`);
lines.push(`probe: stage svg text == scene title vs the first button carrying the pill text (HintChip, top-2 centred, delay 700 ms < settle 2400 ms)`);
const selftestVerdict = selftest && !selftest.__hung && selftest.injected && selftest.intersectFires && selftest.airFires && selftest.farSilent ? "PASS 4/4" : "SEE LOG";
lines.push(`run: ${new Date().toISOString()} — selftest ${selftestVerdict}; hungSkips=${hungSkips} shots=${shots} (${SHOTS})`);
lines.push(`rows: ${findingRows.length} finding row(s) — ${findingRows.length === 0 ? "GREEN" : `RED (born RED on the pre-fix tree at 508e80d7; the birth catalog may only shrink)`}`);
lines.push("");
for (const r of rows) {
  lines.push(r.kind === "probe-error"
    ? `ENV rb-planning@1440:${r.lang}:s${r.step} [probe-error] ${r.detail}`
    : `RED rb-planning@1440:${r.lang}:s${r.step}:${r.kind}:${r.sig}\n    ${r.detail}`);
}
const catPath = join(OUT_DIR, "law-red-rb-planning-title-hint.txt");
writeFileSync(catPath, lines.join("\n") + "\n");
console.log(`  catalog → ${catPath}`);
console.log(`  frames → ${SHOTS} (${shots})`);
console.log(
  findingRows.length === 0
    ? "rb-planning-title-hint: ✓ title ∩ hint pill = ∅ and air >= 4 px on every scanned 1440 frame"
    : "rb-planning-title-hint: ✗ findings above — fix the scene by class, one class per commit, evidence per the claim"
);
process.exit(failures() > 0 || (!serverUp.up || !browser ? 0 : findingRows.length > 0) ? 1 : 0);
