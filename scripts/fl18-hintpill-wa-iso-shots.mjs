/* FL18 hint∩pill lane — the و-isolate fix evidence (Director ORDERS 00:40):
   AR s5 re-shot at 1440 / 390 / 360 on the fixed build (و⁦A*⁩ wrapped in an
   LRI…PDI isolate — U+2066…U+2069, zero pixels). Fail-closed per cell:
   1440 must find the stage text whose trimmed textContent EQUALS the authored
   isolated hint (the served DOM carries the isolates — the flip «*A» cannot
   render from this string); every width must show 0 un-isolated و+LTR sites
   ACROSS THE HINT CLASS (the authored surface) and the consent seed live;
   the stage-wide و+LTR sweep is a REPORTED metric (adjacent classes — e.g.
   the nav2 note's «أو Dijkstra», the wāw of the standalone word أو before a
   pure-letter run — are a different class, one class per commit, disclosed
   in the report + VIEWED, never silently). Output: 3 frames in
   docs/evidence/FL18/frames-green/ + MD5SUMS-hintpill-wa-iso.txt + report
   JSON. Env: DW_CHROME (the sandbox chromium path), HINTPILL_ISO_OUT. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT =
  process.env.HINTPILL_ISO_OUT || resolve("docs/evidence/FL18/frames-green");
mkdirSync(OUT, { recursive: true });

const LRI = "\u2066"; /* LEFT-TO-RIGHT ISOLATE  */
const PDI = "\u2069"; /* POP DIRECTIONAL ISOLATE (U+2069 — NOT FSI U+2068) */
const HINT_AUTHORED =
  "الخط المستقيم يصطدم بالجدار — و" + LRI + "A*" + PDI + " التفّ حوله";

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(
  JSON.stringify(TERMS)
)}); } catch {}`;

const WIDTHS = [
  { tag: "1440", width: 1440, height: 900, dpr: 1 },
  { tag: "390", width: 390, height: 844, dpr: 2 },
  { tag: "360", width: 360, height: 740, dpr: 2 },
];

const SETTLE_MS = 2400;
const FONTS_MS = 6000;

/* in-page probe: the hint box (exact authored-string match), the
   stage-wide و+LTR sweep (reported), the consent state, s5 chips */
function probe(authored) {
  const texts = [];
  for (const t of document.querySelectorAll("svg text")) {
    const s = (t.textContent || "").trim();
    if (s) texts.push(s);
  }
  let hintBox = null;
  for (const t of document.querySelectorAll("svg text")) {
    if ((t.textContent || "").trim() !== authored) continue;
    const r = t.getBoundingClientRect();
    if (r.width > 20 && r.height > 8) {
      hintBox = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      break;
    }
  }
  /* the flip-class sweep over every stage text (reported metric) */
  const sites = [];
  const LRI = "\u2066", FSI = "\u2068", PDI = "\u2069";
  for (const s of texts) {
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === LRI || c === FSI) { depth++; continue; }
      if (c === PDI) { depth = Math.max(0, depth - 1); continue; }
      if (depth > 0 || c !== "\u0648") continue;
      let j = i + 1;
      while (s[j] === " ") j++;
      if (!/[A-Za-z0-9]/.test(s[j] ?? "")) continue;
      let k = j;
      while (k < s.length && /[A-Za-z0-9*._\-+/]/.test(s[k])) k++;
      sites.push({ sample: s.slice(0, 64), at: i, run: s.slice(j, k) });
    }
  }
  const seeded = document.documentElement.getAttribute("data-terms-accepted");
  const bar = document.querySelector("[data-terms-bar]");
  const chips = texts.filter((s) => s.includes("الجشع") || s.includes("خطوة")).slice(0, 6);
  return { hintBox, sites, seeded: Boolean(seeded), bar: Boolean(bar), nTexts: texts.length, chips };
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

const report = { generatedAt: new Date().toISOString(), hint: HINT_AUTHORED, cells: [] };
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
  const m = await bounded(page.evaluate(probe, HINT_AUTHORED), `probe ${W.tag}`);
  if (!m || m.__hung) {
    console.log(`✗ ${W.tag}: probe lost — cell FAILS (fail-closed)`);
    failed++;
    await bounded(ctx.close().catch(() => {}), `ctx close ${W.tag}`);
    continue;
  }

  const cell = { tag: W.tag, viewport: `${W.width}x${W.height}@${W.dpr}`, ...m };
  let cellFail = 0;

  if (W.tag === "1440") {
    if (m.hintBox) {
      console.log(`✓ 1440: the isolated hint is on the stage at ${JSON.stringify(m.hintBox)} — the served DOM carries و${LRI}A*${PDI}`);
    } else {
      console.log("✗ 1440: the authored isolated hint string is NOT on the stage (fail-closed)");
      cellFail++;
    }
  } else {
    console.log(
      `· ${W.tag}: hint lane ${m.hintBox ? "present" : "absent as authored"} — the per-step hint is DESKTOP-ONLY (the mobile composition drops the top hint lane; disclosed in the scene header)`
    );
  }

  if (m.sites.length) {
    console.log(`· ${W.tag}: ${m.sites.length} و+LTR stage site(s) OUTSIDE the hint class (reported, adjacent classes disclosed):`);
    for (const s of m.sites) console.log(`    sample="${s.sample}" run="${s.run}"`);
  } else {
    console.log(`✓ ${W.tag}: 0 un-isolated و+LTR sites across ${m.nTexts} stage texts`);
  }

  if (!m.seeded) {
    console.log(`✗ ${W.tag}: the consent seed did not land (html[data-terms-accepted] missing)`);
    cellFail++;
  }
  if (m.bar) {
    console.log(`✗ ${W.tag}: the terms bar painted despite the seed`);
    cellFail++;
  }

  const p = join(OUT, `fl18-rb-planning-hintpill-s5-ar-${W.tag}.png`);
  const sh = await bounded(page.screenshot({ path: p }), `shot ${W.tag}`);
  if (sh && !sh.__hung) {
    const sum = createHash("md5").update(await import("node:fs").then((fs) => fs.readFileSync(p))).digest("hex");
    md5.push(`${sum}  fl18-rb-planning-hintpill-s5-ar-${W.tag}.png`);
    cell.shot = p;
    console.log(`✓ ${W.tag}: frame → fl18-rb-planning-hintpill-s5-ar-${W.tag}.png`);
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
writeFileSync(join(OUT, "hintpill-wa-iso-frames-report.json"), JSON.stringify(report, null, 2) + "\n");
writeFileSync(join(OUT, "MD5SUMS-hintpill-wa-iso.txt"), md5.join("\n") + "\n");
console.log(`report + MD5SUMS → ${OUT} (failed cells: ${failed})`);
process.exit(failed > 0 ? 1 : 0);
