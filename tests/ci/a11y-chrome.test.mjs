/*
 * A11Y CHROME LAW — live browser battery for FINISH-LINE §7 (w7, ORDERS
 * 01:05 Berlin Oct 30; AGENT-RULES R10.1/R10.2/R10.3/R10.6).
 *
 * Four gates, asserted on the real standalone build (env-skip when
 * chromium is unavailable — environment, not code):
 *
 *   1. KEYBOARD + VISIBLE FOCUS — on home /ar (1280 + 390): a 30-stop
 *      Tab walk never loses visible focus (computed outline ≥ 2px or a
 *      box-shadow ring on every stop) and reaches the header controls
 *      (theme, language, palette) plus a concept card.
 *   2. SCREEN READER — each animation has a text description that
 *      changes with the step: the guided narration is an aria-live
 *      region whose text changes via keyboard-only seeking (End/Home),
 *      at 1280 (ip-address) and 390 (py-functions); loop mode exposes a
 *      live description too, and the stage carries an accessible name.
 *   3. REDUCED MOTION — under prefers-reduced-motion: reduce the SMIL
 *      clock of a running ambient loop is FROZEN, zero CSS animations
 *      run, and the guided scene's framer-driven pulse is a still frame;
 *      the non-reduced control run proves the clocks really advance
 *      (the law is not vacuously green).
 *   4. CONTRAST — every visible chrome text node (outside scene SVGs,
 *      which gate-contrast.mjs owns) ≥ 4.5:1 — large text ≥ 3:1 — in
 *      paper AND terminal themes, on home and the concept overlay.
 *      DEBT RATCHET (R16.3): known text owned by an active lane
 *      (module accent badges — hotspot generated file) is declared
 *      below; undeclared failures fail the law.
 *
 *   Run: bun tests/ci/a11y-chrome.test.mjs
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let failures = 0;
let skipped = 0;
const expect = (name, cond) => {
  console.log(`${cond ? "✓" : "✗"} ${name}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

/* chrome-text contrast debt (R16.3): text → owner + the coordination msg.
 * Only shrink; the owner deletes the row when they land the fix. */
/* debt list EMPTY — the module-chip contrast debt closed at the source
 * (courses/networking/course.yaml accent #3e7cb1 → #3a76a9, 4.45:1 → 4.84:1
 * with the white chip text; gen:registry mechanical; owner announced
 * msgs/20261030T0750Z-w7-to-lead.md per Director 04:30 exact-diff path).
 * Ratchet only shrinks: 2 → 0. */
const CHROME_DEBT = [];
const CHROME_DEBT_MAX = 0;

const server = await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-a11y-shots-"));

/* ---------- in-page probes ---------- */

const focusProbe = () => {
  const a = document.activeElement;
  if (!a || a === document.body) return null;
  const cs = getComputedStyle(a);
  const r = a.getBoundingClientRect();
  return {
    tag: a.tagName.toLowerCase(),
    name: a.getAttribute("aria-label") || (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 30),
    ring:
      (cs.outlineStyle !== "none" && (parseFloat(cs.outlineWidth) || 0) >= 2) ||
      (cs.boxShadow !== "none" && cs.boxShadow.includes("var") === false && cs.boxShadow.length > 4),
    visible: r.width > 1 && r.height > 1,
  };
};

/* SMIL clocks present in the document (svg nodes that carry SMIL children) */
const smilTimes = () =>
  [...document.querySelectorAll("svg")]
    .filter((s) => s.querySelector("animate, animateMotion, animateTransform"))
    .map((s) => Math.round(s.getCurrentTime() * 1000) / 1000);

const runningCssAnimations = () =>
  document.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length;

/* inline framer opacity values inside the guided stage — computed style,
   because framer-motion v12 may drive opacity through WAAPI, not inline */
const stageOpacities = () => {
  const stage = document.querySelector("svg.dw-stage-svg");
  if (!stage) return null;
  const vals = [];
  for (const el of stage.querySelectorAll("rect,circle,path,ellipse,polygon,text,g")) {
    const o = +getComputedStyle(el).opacity;
    if (o < 0.999) vals.push(Math.round(o * 1000) / 1000);
  }
  return vals;
};

/* the reduce state must be a STILL FRAME, not a blank stage: count the
   scene shapes that actually render (opacity ≥ 0.2) */
const stageVisibleShapes = () => {
  const stage = document.querySelector("svg.dw-stage-svg");
  if (!stage) return -1;
  let n = 0;
  for (const el of stage.querySelectorAll("rect,circle,path,ellipse,polygon,text")) {
    if (+getComputedStyle(el).opacity >= 0.2) n++;
  }
  return n;
};

/* visible chrome text nodes with their WCAG ratio against the blended
   effective background; scene SVG text belongs to gate-contrast.mjs.
   Fully self-contained — Playwright serializes this function into the page. */
const contrastSample = () => {
  const parseColor = (c) => {
    const m = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null;
  };
  const lum = (r, g, b) => {
    const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratioOf = (a, b) => {
    const L1 = lum(...a), L2 = lum(...b);
    return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  };
  const out = { samples: [], skippedGradient: 0 };
  const els = [...document.querySelectorAll("body *")].filter((el) => {
    if (/^(script|style|noscript|meta|link)$/i.test(el.tagName)) return false;
    if (el.closest("svg")) return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false;
    if (!el.getClientRects().length) return false;
    return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
  });
  for (const el of els) {
    const cs = getComputedStyle(el);
    const fg = parseColor(cs.color);
    if (!fg) continue;
    let chain = [];
    let n = el;
    let guard = 0;
    let gradient = false;
    while (n && guard++ < 40) {
      const c = getComputedStyle(n);
      if (c.backgroundImage && c.backgroundImage !== "none") {
        gradient = true;
        break;
      }
      const bg = parseColor(c.backgroundColor);
      if (bg) {
        chain.push(bg);
        if (bg[3] >= 1) break;
      }
      n = n.parentElement;
    }
    if (gradient) { out.skippedGradient++; continue; }
    if (!chain.length) continue;
    let eff = chain[chain.length - 1].slice(0, 3).concat(1);
    for (let i = chain.length - 2; i >= 0; i--) {
      const over = chain[i];
      const a = over[3];
      eff = eff.map((c, i2) => (i2 < 3 ? over[i2] * a + c * (1 - a) : 1));
    }
    const size = parseFloat(cs.fontSize);
    const bold = +cs.fontWeight >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const r = ratioOf(fg.slice(0, 3), eff.slice(0, 3));
    out.samples.push({
      text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40),
      ratio: Math.round(r * 100) / 100,
      min: large ? 3 : 4.5,
      size,
    });
  }
  return out;
};

const browser = await launchChromium();

/* the concept overlay lazy-loads its chunk — on a cold rebuild 2 s is not
   guaranteed; wait for the real thing instead of sleeping (flake fix) */
const waitForStage = async (page) => {
  await page.waitForSelector("svg.dw-stage-svg", { timeout: 30_000 }).catch(() => {});
};
const waitForLive = async (page) => {
  await page.waitForSelector('[aria-live="polite"]', { timeout: 30_000 }).catch(() => {});
};
try {
  expect("the standalone production server is up", server.up);
  if (!server.up) {
    console.log("SERVER LOG TAIL:", server.logs.join("").split("\n").slice(-15).join("\n"));
  } else if (!browser) {
    skip("chromium unavailable in this environment — the a11y chrome law is a browser law");
  } else {
    /* ============ 1. KEYBOARD + VISIBLE FOCUS ============
       Director 02:40 (acceptance follow-up): the phone law must hold at
       360×740 as well as 390, and the walk must hold in BOTH themes — the
       ring token flips with data-theme, so terminal gets its own walk. */
    const walkPage = async (page, width, theme) => {
      await page.goto(`${server.base}/ar`, { waitUntil: "load", timeout: 45_000 });
      await page.waitForTimeout(1200);
      if (theme === "terminal") {
        await page.evaluate(() => { document.documentElement.dataset.theme = "terminal"; });
        await page.waitForTimeout(350);
      }
      const stops = [];
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press("Tab");
        const probe = await page.evaluate(focusProbe);
        if (!probe) break;
        stops.push(probe);
      }
      return stops;
    };
    const assertWalk = (stops, width, theme) => {
      const t = theme === "terminal" ? "/terminal" : "";
      expect(`@${width}${t}: keyboard Tab walk reaches ≥ 10 real controls (got ${stops.length})`, stops.length >= 10);
      const noRing = stops.filter((s) => !s.ring);
      expect(`@${width}${t}: every tab stop shows a visible focus indicator (violations: ${noRing.length})`, noRing.length === 0);
      if (noRing.length) console.log("   no-ring stops:", JSON.stringify(noRing.slice(0, 4)));
      const names = stops.map((s) => s.name).join(" | ");
      expect(`@${width}${t}: theme toggle reached`, /تبديل المظهر|المظهر/.test(names));
      expect(`@${width}${t}: language toggle reached`, /English|العربية/.test(names));
      expect(`@${width}${t}: a concept card CTA reached (start learning)`, stops.some((s) => /ابدؤوا|ابدأ|تعلم|Start|Learn/i.test(s.name || "")));
    };
    for (const width of [1280, 390, 360]) {
      const ctx = await browser.newContext({ viewport: { width, height: width === 1280 ? 900 : 740 } });
      const page = await ctx.newPage();
      const stops = await walkPage(page, width, "paper");
      assertWalk(stops, width, "paper");
      await page.screenshot({ path: join(shotsDir, `a11y-focus-walk-${width}.png`) });
      if (width === 360) {
        /* both themes on the smallest phone: same walk under terminal.
           The walk restarts from the top of a fresh load (walkPage) —
           continuing from the paper walk's 30th stop made the result
           depend on how many controls the page has: with the Dec 2026
           footer links the home has 31 stops, so the old continuation hit
           the document end after 1 stop and failed with "got 1". */
        const stopsT = await walkPage(page, width, "terminal");
        assertWalk(stopsT, width, "terminal");
        await page.screenshot({ path: join(shotsDir, `a11y-focus-walk-${width}-terminal.png`) });
      }
      await ctx.close();
    }

    /* ============ 2. SCREEN READER: step description changes ============
       Phone law at 390 AND 360 (Director 02:40). */
    for (const [path, width] of [["/ar/networking/ip-address", 1280], ["/en/python/py-functions", 1280], ["/ar/python/py-functions", 390], ["/ar/python/py-functions", 360]]) {
      const ctx = await browser.newContext({ viewport: { width, height: width === 1280 ? 900 : 740 } });
      const page = await ctx.newPage();
      await page.goto(`${server.base}${path}`, { waitUntil: "load", timeout: 45_000 });
      await waitForLive(page);
      await page.waitForTimeout(1800);
      const liveCount = await page.locator('[aria-live="polite"]').count();
      expect(`${path}@${width}: a polite live region exists for the guided narration`, liveCount >= 1);
      const live = page.locator('[aria-live="polite"]').first();
      const t1 = ((await live.textContent()) || "").trim();
      expect(`${path}@${width}: step description is non-empty`, t1.length > 10);
      await page.keyboard.press("End"); // overlay keyboard map — seek last step
      await page.waitForTimeout(700);
      const t2 = ((await live.textContent()) || "").trim();
      expect(`${path}@${width}: description CHANGES with the step (End)`, t2.length > 10 && t2 !== t1);
      await page.keyboard.press("Home");
      await page.waitForTimeout(700);
      const t3 = ((await live.textContent()) || "").trim();
      expect(`${path}@${width}: description returns with Home`, t3 === t1);
      const stageNamed = await page.evaluate(() => {
        const s = document.querySelector("svg.dw-stage-svg");
        return s ? (s.getAttribute("aria-label") || "").length > 0 : true; // phone-note pages have no stage svg
      });
      expect(`${path}@${width}: the stage carries an accessible name`, stageNamed);

      /* SR double-read (ORDERS 03:15 — w6 landed the CSS, w7 adds the law):
         the server-rendered crawler brief (.concept-seo) must LEAVE the
         accessibility tree while the lesson overlay dialog is open, so a
         screen reader never reads the same lesson twice (pre-overlay it
         stays readable). visibility:hidden drops the subtree from AT. */
      const briefState = await page.evaluate(() => {
        const brief = document.querySelector(".concept-seo");
        const dialog = document.querySelector(".concept-overlay-dialog[role=\"dialog\"]");
        return {
          dialogOpen: Boolean(dialog),
          briefThere: Boolean(brief),
          briefHidden: brief ? getComputedStyle(brief).visibility === "hidden" : false,
        };
      });
      expect(`${path}@${width}: the lesson overlay dialog is open`, briefState.dialogOpen);
      expect(`${path}@${width}: crawler brief is rendered but hidden from AT while the dialog is open`, briefState.briefThere && briefState.briefHidden);
      await page.screenshot({ path: join(shotsDir, `a11y-sr-${path.replace(/[^a-z]+/gi, "-")}-${width}.png`) });

      /* anti-vacuous: delete the hiding rule in-page — the brief must
         RE-ENTER the accessibility tree, proving this assertion would
         catch a regression (if w6's rule were dropped, this law is RED). */
      const unhidden = await page.evaluate(() => {
        for (const sheet of document.styleSheets) {
          let rules; try { rules = sheet.cssRules; } catch { continue; }
          for (let i = rules.length - 1; i >= 0; i--) {
            const r = rules[i];
            if (r.selectorText && r.selectorText.includes("concept-seo") && r.style && r.style.visibility === "hidden") {
              sheet.deleteRule(i);
              return true;
            }
          }
        }
        return false;
      });
      const briefBack = unhidden && (await page.evaluate(() => {
        const b = document.querySelector(".concept-seo");
        return Boolean(b) && getComputedStyle(b).visibility !== "hidden";
      }));
      expect(`${path}@${width}: anti-vacuous — deleting the hiding rule re-exposes the brief`, briefBack);
      await ctx.close();
    }

    /* loop mode: live description + named ambient animation */
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(`${server.base}/ar/networking/ip-address?mode=loop`, { waitUntil: "load", timeout: 45_000 });
      await waitForStage(page);
      await page.waitForTimeout(1800);
      const loopLive = await page.evaluate(() => {
        const p = document.querySelector('[aria-live="polite"]');
        const amb = document.querySelector("svg.amb-anim");
        return { live: p ? (p.textContent || "").trim() : null, ambNamed: amb ? (amb.getAttribute("aria-label") || "").length > 0 : false };
      });
      expect("loop mode: the loop description is a live region with text", Boolean(loopLive.live && loopLive.live.length > 10));
      expect("loop mode: the ambient animation carries an accessible name", loopLive.ambNamed);

      /* ============ 3. REDUCED MOTION (loop SMIL) ============ */
      const smil1 = await page.evaluate(smilTimes);
      await page.waitForTimeout(1000);
      const smil2 = await page.evaluate(smilTimes);
      const advanced = smil2.some((t, i) => t > (smil1[i] ?? 0));
      expect("control (no reduce): the ambient SMIL clock ADVANCES — the reduce law is not vacuous", advanced);

      const rctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
      const rpage = await rctx.newPage();
      await rpage.goto(`${server.base}/ar/networking/ip-address?mode=loop`, { waitUntil: "load", timeout: 45_000 });
      await waitForStage(rpage);
      await rpage.waitForTimeout(1500);
      const rt1 = await rpage.evaluate(smilTimes);
      await rpage.waitForTimeout(1000);
      const rt2 = await rpage.evaluate(smilTimes);
      const frozen = rt1.length > 0 && rt1.every((t, i) => t === rt2[i]);
      expect(`reduce: every SMIL clock frozen (${rt1.length} clocks)`, frozen);
      const runCss = await rpage.evaluate(runningCssAnimations);
      expect(`reduce: zero running CSS animations (got ${runCss})`, runCss === 0);
      await rpage.screenshot({ path: join(shotsDir, "a11y-reduce-loop.png") });

      /* framer pulse — guided still frame under reduce (py-functions s4).
         "Still frames, not broken pages": the scene must also stay VISIBLE.
         NOTE: reached KEYBOARD-ONLY, never via ?step= — a deep-linked
         ?step≥2 currently crashes the merged build (usePlayer progress memo
         loops an empty memoSteps while the lazy chunk loads; w8's NAV lane
         owns the fix — msgs 20261030T0107Z) and the a11y lane must not
         depend on a broken door when the keyboard path is the point. */
      const prevLabel = "الخطوة السابقة";
      await rpage.goto(`${server.base}/ar/python/py-functions`, { waitUntil: "load", timeout: 45_000 });
      await waitForStage(rpage);
      await rpage.waitForTimeout(1500);
      await rpage.keyboard.press("End"); // → last step (index 4, StepDoc)
      await rpage.waitForTimeout(600);
      const prevBtn = rpage.locator(`button[aria-label="${prevLabel}"]`).first();
      await prevBtn.focus();
      await rpage.keyboard.press("Enter"); // → index 3, the StepScope pulse
      await rpage.waitForTimeout(1200);
      const op1 = await rpage.evaluate(stageOpacities);
      await rpage.waitForTimeout(1100);
      const op2 = await rpage.evaluate(stageOpacities);
      expect(
        `reduce: guided scene framer opacity is a still frame (${(op1 || []).length} sub-1 values)`,
        Array.isArray(op1) && op1.length > 0 && JSON.stringify(op1) === JSON.stringify(op2)
      );
      const visibleShapes = await rpage.evaluate(stageVisibleShapes);
      expect(`reduce: the still frame is a rendered scene, not a blank stage (${visibleShapes} shapes)`, visibleShapes >= 15);
      const rrunCss = await rpage.evaluate(runningCssAnimations);
      expect(`reduce (guided): zero running CSS animations (got ${rrunCss})`, rrunCss === 0);
      await rpage.screenshot({ path: join(shotsDir, "a11y-reduce-guided.png") });
      await rctx.close();

      /* anti-vacuous: the pulse really oscillates without reduce */
      await page.goto(`${server.base}/ar/python/py-functions`, { waitUntil: "load", timeout: 45_000 });
      await waitForStage(page);
      await page.waitForTimeout(1500);
      await page.keyboard.press("End");
      await page.waitForTimeout(600);
      const prevBtn2 = page.locator(`button[aria-label="${prevLabel}"]`).first();
      await prevBtn2.focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(1200);
      const n1 = await page.evaluate(stageOpacities);
      await page.waitForTimeout(1100);
      const n2 = await page.evaluate(stageOpacities);
      expect(
        "control (no reduce): the framer pulse really oscillates — reduce law is not vacuous",
        Array.isArray(n1) && n1.length > 0 && JSON.stringify(n1) !== JSON.stringify(n2)
      );
      await ctx.close();
    }

    /* ============ 4. CONTRAST — chrome text, both themes ============ */
    const contrastFailures = [];
    let debtHits = 0;
    for (const [path, width] of [["/ar", 1280], ["/en", 1280], ["/ar", 390], ["/ar", 360], ["/ar/networking/ip-address", 1280]]) {
      const ctx = await browser.newContext({ viewport: { width, height: width === 1280 ? 900 : 740 } });
      const page = await ctx.newPage();
      await page.goto(`${server.base}${path}`, { waitUntil: "load", timeout: 45_000 });
      await waitForStage(page); // the overlay lazy-loads its chunk
      await page.waitForTimeout(1800);
      for (const theme of ["paper", "terminal"]) {
        await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
        await page.waitForTimeout(350);
        const sample = await page.evaluate(contrastSample);
        for (const s of sample.samples) {
          if (s.ratio < s.min) {
            const debt = CHROME_DEBT.find((d) => d.re.test(s.text));
            if (debt) { debtHits++; continue; }
            contrastFailures.push({ path, theme, width, ...s });
          }
        }
        if (theme === "terminal") {
          await page.screenshot({ path: join(shotsDir, `a11y-contrast-${path.replace(/[^a-z]+/gi, "-")}-${width}.png`) });
        }
      }
      await ctx.close();
    }
    expect(
      `chrome text contrast ≥ 4.5:1 (large ≥ 3:1) in paper AND terminal — undeclared failures: ${contrastFailures.length}`,
      contrastFailures.length === 0
    );
    for (const f of contrastFailures.slice(0, 12)) {
      console.log(`   ✗ ${f.path}@${f.width}/${f.theme}: "${f.text}" ${f.ratio}:1 (min ${f.min}, ${f.size}px)`);
    }
    expect(`declared chrome-debt hits ≤ ${CHROME_DEBT_MAX} (got ${debtHits}) — ratchet only shrinks`, debtHits <= CHROME_DEBT_MAX);
    if (server.up) console.log(`shots: ${shotsDir}`);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
}

const label = `a11y chrome law: ${failures === 0 ? "PASS" : `${failures} FAILURES`}${skipped ? ` (${skipped} env-skip)` : ""}`;
console.log(label);
process.exit(failures === 0 ? 0 : 1);
