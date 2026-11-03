/* ============================================================
   RB-PLANNING/HINT-PILL — the per-step hint ∩ pill law (the EN
   hint-clip class the title∩hint commit 41ba35cd disclosed and
   Director ORDERS 20:28 ordered proven "with a law, not by eye"):
   the rb-planning PER-STEP HINT Lbl (svg, scene (742, 30), the
   ink-2 caption line above the room) and the CameraStage pan/zoom
   HINT PILL never intersect on s1–s5, AR+EN @1440 — and when
   separated they keep >= 4 px of max-axis air.

   The defect (born RED on the pre-fix tree): the long EN hints
   run left into the pill's band and the pill's right edge paints
   over the string's tail words — s3-en loses «the » and s5-en
   loses «the » (~30–45 px, visible in the 41ba35cd frames);
   the short-step EN hints separate but keep only ~1–3 px of air.

   Probe: the stage svg text whose trimmed textContent equals the
   step's hint string, vs the first button carrying the pill text
   (the HintChip <button>, delay 700 ms < settle 2400 ms). RED if
   the two page rects intersect, or if the max-axis air between
   them is < 4 px. Selftest: an injected fake pill must FIRE
   overlapping, FIRE at 2 px air, stay SILENT far away (fake-first
   ordering, so the live page state cannot leak into the verdicts).

   The bidi-isolate row (Director ORDERS 00:40, born RED on the
   2c87db6f tree): an LTR token directly after the clitic و must
   ride an LRI…PDI isolate — the un-isolated «وA*» renders
   «*A» because the trailing * is a neutral between L and R and the
   UBA resolves it to the paragraph (RTL) level, laying it LEFT of
   the A. wawLtrSites() walks each authored AR hint tracking isolate
   depth (LRI opens, PDI closes — the strict contract; legacy
   embeds do not count) and flags every و (+ optional spaces — the
   old stray-space form counts too) that opens an LTR run outside
   every isolate. The scan is STATIC and env-independent: the probe
   above already pins stage text == the authored string (hint-missing
   fires on any drift), so a labels-tree regression cannot hide
   behind the law's copy.

   Birth catalog: frozen at the RED wip; keys may only shrink
   (the fl18-desktop ratchet pattern). Probe-error env noise is
   never frozen.

   Run: bun tests/ci/rb-planning-hint-pill.test.mjs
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
const OUT_DIR = process.env.HINTPILL_OUT || mkdtempSync(join(tmpdir(), "dw-hintpill-out-"));
const SHOTS = process.env.HINTPILL_SHOTS || mkdtempSync(join(tmpdir(), "dw-hintpill-shots-"));
mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SHOTS, { recursive: true });

/* Consent seeded BEFORE first paint (house pattern, as rb-fsm-phone-fit and
   the ray-labels law ship it): the pre-paint bootstrapScript reads the same
   deepwire-terms-v1 key and sets html[data-terms-accepted] before the first
   frame, so the terms bar never paints on the law's frames. */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const LRI = "\u2066"; /* LEFT-TO-RIGHT ISOLATE — opens the protected run  */
const FSI = "\u2068"; /* FIRST-STRONG ISOLATE — isolates too (kept out  */
                       /* of the data: the ordered contract is LRI…PDI) */
const PDI = "\u2069"; /* POP DIRECTIONAL ISOLATE — closes any isolate     */

/* wawLtrSites(s): every un-isolated LTR run that و opens. Depth walk:
   LRI/FSI push, PDI pops (max(0,·) — malformed data can never crash
   the law); inside an isolate nothing is flagged; a و at depth 0 whose
   next grapheme (spaces skipped — the old «و A» stray-space form
   counts too) starts [A-Za-z0-9] opens a run that swallows the
   word-ish tail [A-Za-z0-9*._\-+/] (the operand with its asterisk). */
function wawLtrSites(s) {
  const sites = [];
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === LRI) { depth++; continue; }
    if (c === PDI) { depth = Math.max(0, depth - 1); continue; }
    if (c === FSI) { depth++; continue; } /* FSI isolates too — conservatively protected */
    if (depth > 0 || c !== "\u0648") continue;
    let j = i + 1;
    while (s[j] === " ") j++;
    if (!/[A-Za-z0-9]/.test(s[j] ?? "")) continue;
    let k = j;
    while (k < s.length && /[A-Za-z0-9*._\-+/]/.test(s[k])) k++;
    sites.push({ at: i, run: s.slice(j, k) });
  }
  return sites;
}

const PAGES = [
  {
    lang: "ar",
    pill: "اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب",
    hints: {
      1: "الخريطة معروفة كاملة — لماذا لا نمشي مستقيمًا؟",
      2: "الحدّ الأمامي يغمر الشبكة: f = g + h يختار",
      3: "البنفسجي هو جواب A*: أقل عدد خطوات يصل الهدف",
      4: "الروبوت يجري على مسار A* خطوة خطوة",
      5: "الخط المستقيم يصطدم بالجدار — و⁦A*⁩ التفّ حوله",
    },
  },
  {
    lang: "en",
    pill: "Right-drag to pan · mouse wheel to zoom",
    hints: {
      1: "the map is fully known — why not walk straight?",
      2: "the frontier floods the grid — f = g + h picks next",
      3: "violet is A*'s answer: fewest steps to the goal",
      4: "the robot drives the A* path, one cell at a time",
      5: "the straight line slams into wall B — A* went around",
    },
  },
];

/* ---------- bidi-isolate pre-flight: the authored AR hints ----------
   Static and env-independent (no browser needed to fail): any و +
   un-isolated LTR run in the authored strings is a row. */
const bidiRows = [];
for (const cfgBase of PAGES) {
  if (cfgBase.lang !== "ar") continue;
  for (const n of STEPS) {
    for (const site of wawLtrSites(cfgBase.hints[n] ?? "")) {
      bidiRows.push({
        lang: cfgBase.lang,
        step: n,
        kind: "bidi-waw-ltr-unisolated",
        detail: `authored AR s${n} hint carries the LTR run «${site.run}» directly after و (offset ${site.at}) with NO LRI…PDI isolate — the UBA resolves the trailing neutral to the RTL level and the operand renders flipped («*A» class); wrap it و${LRI}…${PDI}`,
        sig: `waw@${site.at}+token=${site.run}`,
      });
    }
  }
}
for (const r of bidiRows) console.log(`  RED rb-planning s${r.step} ${r.lang} [${r.kind}] ${r.detail}`);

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

/* ---------- in-page probe: per-step hint box vs hint pill ---------- */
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
    if ((t.textContent || "").trim() !== cfg.hint) continue;
    const r = t.getBoundingClientRect();
    if (r.width > 20 && r.height > 8) { T = r; break; }
  }
  if (!T) {
    out.findings.push({ kind: "hint-missing", detail: `the step hint «${cfg.hint}» is not on the stage (fail-closed)`, sig: "hint-missing" });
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
  const sig = `${cfg.hint}@${ri(a.x)},${ri(a.y)}|pill@${ri(b.x)},${ri(b.y)},${ri(b.width)}x${ri(b.height)}`;
  if (ix > 0 && iy > 0) {
    out.findings.push({ kind: "hint-pill-intersect", detail: `step hint «${cfg.hint}» (${ri(a.x)},${ri(a.y)}) ${ri(a.width)}x${ri(a.height)} INTERSECTS the pan/zoom pill (${ri(b.x)},${ri(b.y)}) ${ri(b.width)}x${ri(b.height)} by ${ix.toFixed(0)}×${iy.toFixed(0)} px — the pill paints over the hint's tail words`, sig });
  } else if (air < 4) {
    out.findings.push({ kind: "hint-pill-air", detail: `step hint «${cfg.hint}» keeps only ${air.toFixed(1)} px air from the pan/zoom pill — the pair needs >= 4 px (max-axis air)`, sig });
  }
  return out;
}

/* ---------- selftest: fake pill must fire / fire / stay silent ---------- */
function selftestMain(probeSrc, cfg) {
  const probe = eval("(" + probeSrc + ")");
  const stage = [...document.querySelectorAll("svg")].find(
    (s) => (s.getAttribute("viewBox") || "").replace(/\s+/g, " ") === "0 0 960 540" && (s.getBoundingClientRect().width || 0) > 80
  );
  if (!stage) return { injected: false };
  let T = null;
  for (const t of stage.querySelectorAll("text")) {
    if ((t.textContent || "").trim() !== cfg.hint) continue;
    const r = t.getBoundingClientRect();
    if (r.width > 20 && r.height > 8) { T = r; break; }
  }
  if (!T) return { injected: false };
  const clean = () => { for (const e of document.querySelectorAll("[data-hintpill-fake]")) e.remove(); };
  const mk = (x, y) => {
    const b = document.createElement("button");
    b.textContent = cfg.pill;
    b.setAttribute("data-hintpill-fake", "1");
    b.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:260px;height:26px;z-index:99999;`;
    document.body.insertBefore(b, document.body.firstChild);
    return b;
  };
  let r1 = null, r2 = null, r3 = null;
  try {
    mk(T.x + 8, T.y + 2);               /* 1. ON the hint → intersect must FIRE   */
    r1 = probe(cfg); clean();
    mk(T.x + 8, T.y - 28);              /* 2. 2 px above → air branch must FIRE    */
    r2 = probe(cfg); clean();
    mk(16, window.innerHeight - 60);    /* 3. far corner → SILENT                  */
    r3 = probe(cfg); clean();
  } finally { clean(); }
  const kinds = (r) => (r ? r.findings.map((f) => f.kind) : []);
  return {
    injected: true,
    intersectFires: kinds(r1).some((k) => k === "hint-pill-intersect"),
    airFires: kinds(r2).some((k) => k === "hint-pill-air"),
    farSilent: (r3 ? r3.findings : []).filter((f) => String(f.sig).includes(cfg.hint)).length === 0,
    r1: kinds(r1), r2: kinds(r2), r3: kinds(r3),
  };
}
const selftestSource = `((${selftestMain.toString()})(${JSON.stringify(String(probe))}, ${JSON.stringify({ lang: "en", pill: PAGES[1].pill, hint: PAGES[1].hints[1] })}))`;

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
  for (const cfgBase of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const n of STEPS) {
      const cfg = { lang: cfgBase.lang, pill: cfgBase.pill, hint: cfgBase.hints[n] };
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
          selftest = await bounded(page.evaluate(selftestSource), "hintpill selftest");
          if (selftest && !selftest.__hung) {
            ok("hintpill selftest: the injector ran on a live stage", Boolean(selftest.injected));
            ok("hintpill selftest: the injected ON-hint pill FIRES", Boolean(selftest.intersectFires));
            ok("hintpill selftest: the 2 px-air pill FIRES the air branch", Boolean(selftest.airFires));
            ok("hintpill selftest: the far pill stays SILENT", Boolean(selftest.farSilent));
            if (failures() > 0) {
              console.log("rb-planning-hint-pill: ✗ the probe failed its own selftest — no corpus numbers are trustworthy this run");
              console.log(JSON.stringify(selftest, null, 1).slice(0, 1600));
            }
          } else {
            ok("hintpill selftest: the injector ran on a live stage", false);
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
      const p = join(SHOTS, `fl18-rb-planning-hintpill-s${n}-${cfg.lang}-1440.png`);
      const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot s${n} ${cfg.lang}@1440`);
      if (sh && !sh.__hung) shots++;
      else { console.log(`  [skip] screenshot — the frame for s${n} ${cfg.lang}@1440 is lost, disclosed`); hungSkips++; }
    }
    await bounded(ctx.close().catch(() => {}), `ctx close ${cfgBase.lang}`);
  }
  await closeHard(browser, "final close");
} else {
  console.log("rb-planning-hint-pill: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
}

/* ---------- ratchet: the born-RED catalog may only shrink ---------- */
const FL18_HINTPILL_RED_BIRTH = {
  /* FROZEN below at the RED wip (pre-fix tree 159293f5): the per-step hint
     Lbl at scene (742,30) centered runs its LEFT edge into the pill's right
     edge on the long EN hints (s1/s2 by 2 px, s5 by 16 px — the pill paints
     over the leading words incl. s5's «the ») and keeps only 3.2 px air on
     s4; s3-en measures 4+ px (the 41ba35cd frame-read 'the '-loss there
     does not reproduce at bbox precision — disclosed); AR whole. Policy:
     keys may ONLY shrink (fixes) and counts may only fall; probe-error env
     noise is never frozen. */
  "keys": {
  "rb-planning@1440:en:s1:hint-pill-intersect:the map is fully known — why not walk straight?@843,210|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s2:hint-pill-intersect:the frontier floods the grid — f = g + h picks next@842,210|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s4:hint-pill-air:the robot drives the A* path, one cell at a time@848,210|pill@596,196,249x26": 1,
  "rb-planning@1440:en:s5:hint-pill-intersect:the straight line slams into wall B — A* went around@829,210|pill@596,196,249x26": 1,
  },
};
const FINDING_KINDS = new Set(["hint-pill-intersect", "hint-pill-air"]);
const keyOf = (r) => `rb-planning@1440:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(FL18_HINTPILL_RED_BIRTH.keys));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`hint∩pill ratchet: no new failing sites outside the born-RED list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("hint∩pill ratchet: every key's red count only shrank", grown.length === 0);
}

/* ---------- ratchet 2: the و-isolate birth catalog (shrink-only) ---------- */
const FL18_WAW_ISO_RED_BIRTH = {
  /* FROZEN at the pre-fix tree (2c87db6f + the 0987fa3a pull): the s5-ar
     hint «… — وA* التفّ حوله» carries the bare LTR operand after the
     clitic و — the served 1440 frame renders «*A» (Director ORDERS
     00:40). Policy: keys may ONLY shrink (fixes); counts may only
     fall; the scanner's offsets are authored-string indices, so the
     key is stable under any rebuild. */
  "keys": {
    "rb-planning:ar:s5:bidi-waw-ltr-unisolated:waw@30+token=A*": 1,
  },
};
const wawKeyOf = (r) => `rb-planning:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
{
  const seenNow = new Map();
  for (const r of bidiRows) seenNow.set(wawKeyOf(r), (seenNow.get(wawKeyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !(k in FL18_WAW_ISO_RED_BIRTH.keys));
  const grown = Object.entries(FL18_WAW_ISO_RED_BIRTH.keys).filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`و-isolate ratchet: no un-isolated LTR-after-و site outside the born-RED list (${Object.keys(FL18_WAW_ISO_RED_BIRTH.keys).length} key)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 8)) console.log(`  NEW ${k}`);
  ok("و-isolate ratchet: every key's red count only shrank", grown.length === 0);
}

/* ---------- the law itself ---------- */
ok("hint∩pill law: the per-step hint box and the pan/zoom pill never intersect and keep >= 4 px air (rb-planning s1–s5, ar+en @1440)", findingRows.length === 0);
/* the bidi row is env-independent — it gates even when the browser
   phase is env-skipped (the static layer cannot hide behind an env) */
ok("bidi law: every LTR token after و in the AR hints rides an LRI…PDI isolate (rb-planning s1–s5 authored strings)", bidiRows.length === 0);

/* ---------- report + catalog output ---------- */
const lines = [];
lines.push(`rb-planning hint∩pill law — the per-step hint Lbl vs the CameraStage pan/zoom pill, s1–s5 × ar+en @ 1440x900`);
lines.push(`law: never intersect; when separated, >= 4 px max-axis air (the gh-pairs convention)`);
lines.push(`probe: stage svg text == the step's hint string vs the first button carrying the pill text (HintChip, top-2 centred, delay 700 ms < settle 2400 ms)`);
const selftestVerdict = selftest && !selftest.__hung && selftest.injected && selftest.intersectFires && selftest.airFires && selftest.farSilent ? "PASS 3/3" : "SEE LOG";
lines.push(`run: ${new Date().toISOString()} — selftest ${selftestVerdict}; hungSkips=${hungSkips} shots=${shots} (${SHOTS})`);
lines.push(`rows: ${findingRows.length} hint∩pill finding row(s) — ${findingRows.length === 0 ? "GREEN" : `RED (born RED on the pre-fix tree; the birth catalog may only shrink)`}`);
lines.push(`bidi rows: ${bidiRows.length} و-isolate row(s) — ${bidiRows.length === 0 ? "GREEN (every LTR token after و rides an LRI…PDI isolate)" : "RED (the UBA flips an un-isolated operand; wrap it و\u2066…\u2068)"}`);
lines.push("");
for (const r of rows) {
  lines.push(r.kind === "probe-error"
    ? `ENV rb-planning@1440:${r.lang}:s${r.step} [probe-error] ${r.detail}`
    : `RED rb-planning@1440:${r.lang}:s${r.step}:${r.kind}:${r.sig}\n    ${r.detail}`);
}
for (const r of bidiRows) {
  lines.push(`RED rb-planning:${r.lang}:s${r.step}:${r.kind}:${r.sig}\n    ${r.detail}`);
}
const catPath = join(OUT_DIR, "law-red-rb-planning-hint-pill-ar-en.txt"); /* name kept: the catalog carries both classes */
writeFileSync(catPath, lines.join("\n") + "\n");
console.log(`  catalog → ${catPath}`);
console.log(`  frames → ${SHOTS} (${shots})`);
console.log(
  findingRows.length === 0 && bidiRows.length === 0
    ? "rb-planning-hint-pill: ✓ hint ∩ pan/zoom pill = ∅ and air >= 4 px on every scanned 1440 frame; every LTR token after و isolated"
    : "rb-planning-hint-pill: ✗ findings above — fix the scene by class, one class per commit, evidence per the claim"
);
const redNow = findingRows.length > 0 || bidiRows.length > 0;
process.exit(failures() > 0 || (!serverUp.up || !browser ? 0 : redNow) ? 1 : 0);
