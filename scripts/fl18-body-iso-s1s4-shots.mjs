/* FL18 body-isolate lane II — the s1–s4 AR bodies + the §8 note rows
   (Director IM ORDERS 20:00): the bare-A* class the 5ce2f0d2 commit
   disclosed (s2 «وA*»/«هي A*», s3 «لـ A*», the §8 «في الواقع» realWorld
   note rows) plus the same scrambling class's math/decimal/period runs
   («f = g + h», «g = 1», «h = 17», «f = 18», «g = 10», «h = 10», «f = 20»,
   «11 + 7 = 18», «0.5», «h.», «h = 0.», «24.», «12.») now rides LRI…PDI
   isolates (U+2066…U+2069, zero pixels) in all three content mirrors.
   Shot AR s1–s4 (?step=N) + the concept page's #real-world section at
   390 / 360 (DPR 2) on the fixed build. Fail-closed per cell: the served
   DOM text MUST carry the isolated byte form of every expected token for
   that surface and ZERO un-isolated LTR-after-Arabic runs may remain (the
   bodyLtrSites walk, law-identical); the consent seed must land pre-paint
   with no terms bar; the frame scrolls the first isolated token into view
   before shooting (honest scroll, no layout change).
   Output: 10 frames in docs/evidence/FL18/frames-green/ +
   MD5SUMS-body-iso-s1s4.txt + body-iso-s1s4-frames-report.json.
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

/* the five served surfaces: the s1–s4 AR bodies (the step narration cards,
   probed by their stable teaching markers) + the §8 note rows (the
   concept page's #real-world section, rows 0+2) — tokens = the isolated
   LTR runs each surface must carry (the birth-catalog tokens, minus the
   s5 body the previous commit already pinned) */
const CELLS = [
  { id: "s1", step: 1, markers: ["جداران محجوران", "خطأ شائع"], tokens: ["0.5"] },
  { id: "s2", step: 2, markers: ["طبقةً بعد طبقة", "خطأ شائع"], tokens: ["f = g + h", "h.", "g = 1", "h = 17", "f = 18", "g = 10", "h = 10", "f = 20", "A*", "h = 0."] },
  { id: "s3", step: 3, markers: ["الفتحتين الوحيدتين", "خطأ شائع"], tokens: ["11 + 7 = 18", "24.", "A*"] },
  { id: "s4", step: 4, markers: ["شريط الرحلة", "خطأ شائع"], tokens: ["12.", "0.5"] },
  { id: "notes", step: 0, markers: ["حزمة التنقل", "الألعاب الإلكترونية"], tokens: ["A*"] },
];

/* in-page probe: the served surface (the deepest element whose text
   carries the cell's markers), the law-identical bodyLtrSites sweep over
   it, the isolated-token asserts, the consent state, and a Range rect for
   the first isolated token (its x/width prove the LTR paint order) */
function probe(cfg) {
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
  /* PAINTED text only: the notes surface's sr-only a11y row labels
     («الحقيقة 1: » — visually hidden, spoken in logical order by screen
     readers, never painted) must not enter the VISUAL sweep; the law's
     strings carry no such glue. Disclosed here, per the law's visual
     contract (the sweep judges what paints). */
  function paintText(el) {
    const out = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        let p = n.parentElement;
        while (p && p !== el.parentElement) {
          if (p.classList && p.classList.contains("sr-only")) return NodeFilter.FILTER_REJECT;
          p = p.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walk.nextNode())) out.push(n.textContent);
    return out.join("");
  }
  let bodyText = null, bodyRect = null;
  for (const el of document.querySelectorAll("body *")) {
    const t = paintText(el);
    if (cfg.markers.every((m) => t.includes(m)) && t.length < 6000) {
      const r = el.getBoundingClientRect();
      if (r.width > 40 && r.height > 8 && (!bodyRect || r.width * r.height < bodyRect.w * bodyRect.h)) {
        bodyRect = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
        bodyText = t;
      }
    }
  }
  const sites = bodyText ? bodyLtrSites(bodyText) : [{ at: -1, run: "BODY-NOT-FOUND" }];
  const isolated = {};
  if (bodyText) for (const tok of cfg.tokens) isolated[tok] = bodyText.split(LRI + tok + PDI).length - 1;
  const seeded = document.documentElement.getAttribute("data-terms-accepted");
  const bar = document.querySelector("[data-terms-bar]");
  /* scroll the FIRST isolated token's text node into view (honest scroll)
     and measure its Range rect — left<right proves the LTR island paint */
  let glyphRect = null;
  if (bodyText) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const tok = cfg.tokens[0];
      const idx = (node.textContent || "").indexOf(LRI + tok + PDI);
      if (idx < 0) continue;
      const el = node.parentElement;
      if (el) el.scrollIntoView({ block: "center", inline: "nearest" });
      try {
        const r = document.createRange();
        r.setStart(node, idx + 1); r.setEnd(node, idx + 1 + tok.length + 1);
        const rr = r.getBoundingClientRect();
        glyphRect = { token: tok, x: Math.round(rr.x), y: Math.round(rr.y), w: Math.round(rr.width), h: Math.round(rr.height) };
      } catch {}
      break;
    }
  }
  return { bodyRect, sites, isolated, seeded: Boolean(seeded), bar: Boolean(bar), glyphRect, bodyLen: bodyText ? bodyText.length : 0 };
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

const report = { generatedAt: new Date().toISOString(), surfaces: CELLS.map((c) => c.id), cells: [] };
const md5 = [];
let failed = 0;

for (const W of WIDTHS) {
  for (const CELL of CELLS) {
    const ctx = await browser.newContext({
      viewport: { width: W.width, height: W.height },
      reducedMotion: "reduce",
      deviceScaleFactor: W.dpr,
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    const url = `${server.base}/ar/robotics/rb-planning${CELL.step ? `?step=${CELL.step}` : ""}`;
    const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }), `goto ${CELL.id}-${W.tag}`);
    if (!g || g.__hung) {
      console.log(`✗ ${CELL.id}-${W.tag}: goto lost — cell FAILS (fail-closed)`);
      failed++;
      await bounded(ctx.close().catch(() => {}), `ctx close ${CELL.id}-${W.tag}`);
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
      `fonts ${CELL.id}-${W.tag}`
    );
    if (fnt === "capped") console.log(`  [skip] fonts capped at ${FONTS_MS / 1000}s — fallback-is-the-truth, disclosed`);
    await page.waitForTimeout(SETTLE_MS);
    const m = await bounded(page.evaluate(probe, CELL), `probe ${CELL.id}-${W.tag}`);
    if (!m || m.__hung) {
      console.log(`✗ ${CELL.id}-${W.tag}: probe lost — cell FAILS (fail-closed)`);
      failed++;
      await bounded(ctx.close().catch(() => {}), `ctx close ${CELL.id}-${W.tag}`);
      continue;
    }
    /* the scrollIntoView inside the probe moved the page — re-settle so
       the whileInView section animations land before the pixel read */
    await page.waitForTimeout(900);

    const cell = { id: CELL.id, tag: W.tag, viewport: `${W.width}x${W.height}@${W.dpr}`, url: CELL.step ? `?step=${CELL.step}` : "(concept page)", ...m };
    let cellFail = 0;

    const missing = Object.entries(m.isolated || {}).filter(([, n]) => n < 1).map(([t]) => t);
    if (m.isolated && missing.length === 0) {
      console.log(`✓ ${CELL.id}-${W.tag}: the served surface carries every isolated token (${Object.keys(m.isolated).length} pinned, body ${m.bodyLen} chars at ${JSON.stringify(m.bodyRect)})`);
    } else {
      console.log(`✗ ${CELL.id}-${W.tag}: isolated token(s) MISSING from the served surface: ${JSON.stringify(missing)} (fail-closed)`);
      cellFail++;
    }
    if (m.sites.length === 0) {
      console.log(`✓ ${CELL.id}-${W.tag}: 0 un-isolated LTR-after-Arabic runs in the served surface (law-identical sweep)`);
    } else {
      console.log(`✗ ${CELL.id}-${W.tag}: ${m.sites.length} un-isolated run(s) remain in the served surface:`);
      for (const s of m.sites) console.log(`    at ${s.at} run="${s.run}"`);
      cellFail++;
    }
    if (m.glyphRect && m.glyphRect.w > 0) {
      console.log(`✓ ${CELL.id}-${W.tag}: the first isolated token «${m.glyphRect.token}» paints as an LTR island (rect ${JSON.stringify(m.glyphRect)})`);
    } else {
      console.log(`✗ ${CELL.id}-${W.tag}: no measurable rect for the first isolated token (fail-closed)`);
      cellFail++;
    }
    if (!m.seeded) {
      console.log(`✗ ${CELL.id}-${W.tag}: the consent seed did not land (html[data-terms-accepted] missing)`);
      cellFail++;
    }
    if (m.bar) {
      console.log(`✗ ${CELL.id}-${W.tag}: the terms bar painted despite the seed`);
      cellFail++;
    }

    const p = join(OUT, `fl18-rb-planning-body-iso-${CELL.id}-ar-${W.tag}.png`);
    const sh = await bounded(page.screenshot({ path: p }), `shot ${CELL.id}-${W.tag}`);
    if (sh && !sh.__hung) {
      const sum = createHash("md5").update(readFileSync(p)).digest("hex");
      md5.push(`${sum}  fl18-rb-planning-body-iso-${CELL.id}-ar-${W.tag}.png`);
      cell.shot = p;
      console.log(`✓ ${CELL.id}-${W.tag}: frame → fl18-rb-planning-body-iso-${CELL.id}-ar-${W.tag}.png`);
    } else {
      console.log(`✗ ${CELL.id}-${W.tag}: screenshot lost — cell FAILS (fail-closed)`);
      cellFail++;
    }

    cell.fail = cellFail;
    failed += cellFail;
    report.cells.push(cell);
    await bounded(ctx.close().catch(() => {}), `ctx close ${CELL.id}-${W.tag}`);
  }
}

await bounded(browser.close().catch(() => {}), "browser close");
await server.stop();

report.failed = failed;
writeFileSync(join(OUT, "body-iso-s1s4-frames-report.json"), JSON.stringify(report, null, 2) + "\n");
writeFileSync(join(OUT, "MD5SUMS-body-iso-s1s4.txt"), md5.join("\n") + "\n");
console.log(`report + MD5SUMS → ${OUT} (failed cells: ${failed})`);
process.exit(failed > 0 ? 1 : 0);
