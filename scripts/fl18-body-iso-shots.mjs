/* FL18 body-isolate lane — the s5 BODY worked-example fix evidence
   (Director IM ORDERS adf1af60 14:3x): the s5 AR BODY narration's verdict-
   chip worked example «A*: 24 خطوة» (plus the four bare «A*» tokens in the
   same body) now rides LRI…PDI isolates (U+2066…U+2069, zero pixels) in all
   three content mirrors. Re-shot AR s5 at 390 / 360 (DPR 2) on the fixed
   build. Fail-closed per cell: the served DOM narration MUST carry the
   isolated byte form («\u2066A*: 24\u2069 خطوة») and ZERO un-isolated
   LTR-after-Arabic runs may remain in the served body (the bodyLtrSites
   walk, law-identical); the consent seed must land pre-paint with no terms
   bar. The 1440 hint-pill lane is the hint law's surface (unchanged there).
   Output: 2 frames in docs/evidence/FL18/frames-green/ +
   MD5SUMS-body-iso.txt + body-iso-frames-report.json.
   Env: DW_CHROME (the sandbox chromium path). */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT =
  process.env.BODY_ISO_OUT || resolve("docs/evidence/FL18/frames-green");
mkdirSync(OUT, { recursive: true });

const LRI = "\u2066";
const PDI = "\u2069";
/* the exact isolated byte form the served body must carry */
const CHIP_ISOLATED = "«" + LRI + "A*: 24" + PDI + " خطوة»";

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(
  JSON.stringify(TERMS)
)}); } catch {}`;

const WIDTHS = [
  { tag: "390", width: 390, height: 844, dpr: 2 },
  { tag: "360", width: 360, height: 740, dpr: 2 },
];

const SETTLE_MS = 2400;
const FONTS_MS = 6000;

/* in-page probe: the served s5 AR body (the narration card), the
   law-identical bodyLtrSites sweep over it, the consent state */
function probe(chip) {
  const LRI = "\u2066", FSI = "\u2068", PDI = "\u2069";
  const ARABIC = /[\u0600-\u06FF]/;
  const NEUT = new Set(["*", ":", ".", ",", "/", "+", "=", "-", "(", ")", "\u00B7"]);
  function bodyLtrSites(s) {
    const sites = [];
    let depth = 0, k = 0;
    while (k < s.length) {
      const c = s[k];
      if (c === LRI || c === FSI) { depth++; k++; continue; }
      if (c === PDI) { depth = Math.max(0, depth - 1); k++; continue; }
      if (depth > 0 || !/[A-Za-z0-9]/.test(c)) { k++; continue; }
      let b = k - 1;
      while (b >= 0 && (s[b] === " " || s[b] === "\u00AB" || s[b] === "\u00BB")) b--;
      const afterArabic = b >= 0 && ARABIC.test(s[b]);
      let e = k, neutrals = 0;
      while (e < s.length) {
        const ch = s[e];
        if (/[A-Za-z0-9]/.test(ch)) { e++; continue; }
        if (NEUT.has(ch)) { neutrals++; e++; continue; }
        if (ch === " ") {
          let j = e;
          while (s[j] === " ") j++;
          if (j < s.length && (/[A-Za-z0-9]/.test(s[j]) || NEUT.has(s[j]))) { e = j; continue; }
        }
        break;
      }
      const run = s.slice(k, e);
      if (afterArabic && neutrals > 0) sites.push({ at: k, run });
      k = Math.max(e, k + 1);
    }
    return sites;
  }
  /* the served body: the deepest element whose text carries the chip */
  let bodyText = null, bodyRect = null;
  for (const el of document.querySelectorAll("body *")) {
    const t = el.textContent || "";
    if (t.includes("الجشع") && t.includes("خطأ شائع") && t.length > 400 && t.length < 4000) {
      const r = el.getBoundingClientRect();
      if (r.width > 40 && r.height > 8 && (!bodyRect || r.height * r.width < bodyRect.w * bodyRect.h)) {
        bodyRect = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
        bodyText = t;
      }
    }
  }
  const hasIsolated = bodyText ? bodyText.includes(chip) : false;
  const sites = bodyText ? bodyLtrSites(bodyText) : [{ at: -1, run: "BODY-NOT-FOUND" }];
  const seeded = document.documentElement.getAttribute("data-terms-accepted");
  const bar = document.querySelector("[data-terms-bar]");
  /* the rendered chip's client rects per glyph cluster, for the pixel read:
     isolate wrapping cannot be seen on canvas — measure the DOM span order
     via a Range over the first occurrence */
  let glyphOrder = null;
  if (bodyText && hasIsolated) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const idx = (node.textContent || "").indexOf(chip);
      if (idx < 0) continue;
      const r = document.createRange();
      const at = idx + 1; /* past the guillemet, onto the LRI */
      try {
        r.setStart(node, at + 1); r.setEnd(node, at + 1 + 1 + 6); /* A*: 24 inside the isolates */
        const rr = r.getBoundingClientRect();
        glyphOrder = { aStarTo24: { x: Math.round(rr.x), y: Math.round(rr.y), w: Math.round(rr.width), h: Math.round(rr.height) } };
      } catch {}
      break;
    }
  }
  return { bodyRect, hasIsolated, sites, seeded: Boolean(seeded), bar: Boolean(bar), glyphOrder, bodyLen: bodyText ? bodyText.length : 0 };
}

const bounded = (op, label) =>
  Promise.race([
    Promise.resolve(op).catch((e) => {
      console.log(`  [skip] ${label} failed: ${String(e).split("\n")[0].slice(0, 100)}`);
      return null;
    }),
    new Promise((res) => setTimeout(() => res({ __hung: true }), 30000)),
  ]);

const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ the standalone production server is not up — no evidence");
  process.exit(1);
}
const browser = await launchChromium();
if (!browser) {
  console.log("✗ chromium not launchable — no evidence (environment, disclosed)");
  process.exit(1);
}

const report = { generatedAt: new Date().toISOString(), chip: CHIP_ISOLATED, cells: [] };
const md5 = [];
let failed = 0;

for (const W of WIDTHS) {
  const ctx = await browser.newContext({
    viewport: { width: W.width, height: W.height },
    reducedMotion: "reduce",
    deviceScaleFactor: W.dpr,
  });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const url = `${server.base}/ar/robotics/rb-planning?step=5`;
  const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }), `goto ${W.tag}`);
  if (!g || g.__hung) {
    console.log(`✗ ${W.tag}: goto lost — cell FAILS (fail-closed)`);
    failed++;
    await bounded(ctx.close().catch(() => {}), `ctx close ${W.tag}`);
    continue;
  }
  await page.waitForSelector("svg", { timeout: 30000 }).catch(() => {});
  const fnt = await bounded(
    page.evaluate((cap) =>
      Promise.race([
        document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none"),
        new Promise((r) => setTimeout(() => r("capped"), cap)),
      ]), FONTS_MS
    ),
    `fonts ${W.tag}`
  );
  if (fnt === "capped") console.log(`  [skip] fonts capped at ${FONTS_MS / 1000}s — fallback-is-the-truth, disclosed`);
  await page.waitForTimeout(SETTLE_MS);
  const m = await bounded(page.evaluate(probe, CHIP_ISOLATED), `probe ${W.tag}`);
  if (!m || m.__hung) {
    console.log(`✗ ${W.tag}: probe lost — cell FAILS (fail-closed)`);
    failed++;
    await bounded(ctx.close().catch(() => {}), `ctx close ${W.tag}`);
    continue;
  }

  const cell = { tag: W.tag, viewport: `${W.width}x${W.height}@${W.dpr}`, ...m };
  let cellFail = 0;

  if (m.hasIsolated) {
    console.log(`✓ ${W.tag}: the served body carries the isolated chip ${JSON.stringify(m.chip ? m.chip : CHIP_ISOLATED)} (body ${m.bodyLen} chars at ${JSON.stringify(m.bodyRect)})`);
  } else {
    console.log(`✗ ${W.tag}: the served body does NOT carry the isolated chip form (fail-closed)`);
    cellFail++;
  }
  if (m.sites.length === 0) {
    console.log(`✓ ${W.tag}: 0 un-isolated LTR-after-Arabic runs in the served body (law-identical sweep)`);
  } else {
    console.log(`✗ ${W.tag}: ${m.sites.length} un-isolated run(s) remain in the served body:`);
    for (const s of m.sites) console.log(`    at ${s.at} run="${s.run}"`);
    cellFail++;
  }
  if (!m.seeded) {
    console.log(`✗ ${W.tag}: the consent seed did not land (html[data-terms-accepted] missing)`);
    cellFail++;
  }
  if (m.bar) {
    console.log(`✗ ${W.tag}: the terms bar painted despite the seed`);
    cellFail++;
  }

  const p = join(OUT, `fl18-rb-planning-body-iso-s5-ar-${W.tag}.png`);
  const sh = await bounded(page.screenshot({ path: p }), `shot ${W.tag}`);
  if (sh && !sh.__hung) {
    const sum = createHash("md5").update(readFileSync(p)).digest("hex");
    md5.push(`${sum}  fl18-rb-planning-body-iso-s5-ar-${W.tag}.png`);
    cell.shot = p;
    console.log(`✓ ${W.tag}: frame → fl18-rb-planning-body-iso-s5-ar-${W.tag}.png`);
  } else {
    console.log(`✗ ${W.tag}: screenshot lost — cell FAILS (fail-closed)`);
    cellFail++;
  }

  cell.fail = cellFail;
  failed += cellFail;
  report.cells.push(cell);
  await bounded(ctx.close().catch(() => {}), `ctx close ${W.tag}`);
}

await bounded(browser.close().catch(() => {}), "browser close");
await server.stop();

report.failed = failed;
writeFileSync(join(OUT, "body-iso-frames-report.json"), JSON.stringify(report, null, 2) + "\n");
writeFileSync(join(OUT, "MD5SUMS-body-iso.txt"), md5.join("\n") + "\n");
console.log(`report + MD5SUMS → ${OUT} (failed cells: ${failed})`);
process.exit(failed > 0 ? 1 : 0);
