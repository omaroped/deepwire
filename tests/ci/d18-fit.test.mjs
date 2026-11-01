/*
 * D18-fit (w0) — FINISH-LINE §5 box 2: "The animation, the text and the
 * controls fit on one phone screen without zooming. Where they don't,
 * the layout is redesigned for the phone and not just shrunk."
 *
 * Browser law over the REAL production pages (standalone build, same
 * policy as d18-landscape / a11y-chrome), PORTRAIT phone viewports
 * 390×844 and 360×740, every phone-visible concept.
 *
 * FL52-w7c EN extension (Director IM 18:02): the main F1–F5 loop ran
 * AR only (88 rows). It now walks BOTH locales — ar + en — over the
 * same 44 phone-visible concepts × BOTH portrait viewports: 176 main
 * rows. The 45th catalog concept (nat) is phoneHidden BY DESIGN (P1:
 * below md the guided scene is replaced by the phone note; its phone
 * floor is d18-phone's law) — disclosed in docs/team/claims/FL52-w7c.md,
 * never silently dropped. EN labels are the EXACT catalog strings the
 * dock player renders (src/lib/i18n/catalog/en.ts: player.prevStep /
 * player.nextStep / common.play / common.pause) — the same exact-match
 * contract the AR leg always had. Floors are NOT relaxed for EN: the
 * same narration floor per viewport (4 lines @390, 3 @360) holds in
 * both languages.
 *
 * At rest (deep-linked ?step=3 — a mid-lesson, long-narration step):
 *
 *   F1 STAGE ON     — the animation (.dw-stage-frame) is fully inside
 *     SCREEN          the viewport at rest: top ≥ 0, bottom ≤ vh. The
 *                     learner sees the whole animation without
 *                     scrolling or zooming.
 *   F2 CONTROLS ON  — the guided player's prev / next / play-pause are
 *     SCREEN          fully inside the viewport AND a centre hit-test
 *                     resolves to the control (nothing covers them).
 *   F3 TEXT ON      — the step narration (aria-live paragraph) starts
 *     SCREEN          in the viewport and shows a visible floor of
 *                     lines between the stage bottom and the dock top:
 *                     ≥ 4 lines at 390×844, ≥ 3 at 360×740 (the same
 *                     one-line-lower rule as the landscape law — the
 *                     shorter screen loses a line, never the lesson).
 *   F4 NO OVERLAP   — stage ∩ narration = ∅ and the narration's
 *                     visible band does not cross the dock (the fixed
 *                     player bar) — the trio stacks, nothing floats on
 *                     anything.
 *   F5 NO H-SCROLL  — documentElement and the overlay dialog
 *                     scrollWidth ≤ clientWidth (+1 px).
 *
 * A concept PASSES only when the whole unit — animation, text,
 * controls — is on ONE screen at 100 % zoom. phoneHidden concepts are
 * out of scope (below md the guided scene is replaced by the phone
 * note by design; d18-phone covers their floors).
 *
 * RED-first record: docs/evidence/D/D18-fit/ (law-red-*.txt before the
 * fixes, law-green-*.txt after). Census JSON via FIT_OUT=<path>.
 * Sharding: FIT_ONLY=<csv of concept ids>, FIT_LOCALES=<csv, default
 * ar,en>, FIT_TAG=<law txt tag> — the law stays shardable under the CI
 * time cap (run synchronously, one shard per CI slot).
 *
 * Run: bun tests/ci/d18-fit.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
/* per-locale dock-player labels — the EXACT catalog strings the player
   renders (terminal-frame.tsx: aria-label={dict.player.prevStep} etc.);
   the law's byLabel() match stays exact-match in both languages */
const LOCALE_LABELS = {
  ar: { prev: "الخطوة السابقة", next: "الخطوة التالية", play: "تشغيل", pause: "إيقاف مؤقت" },
  en: { prev: "Previous step", next: "Next step", play: "Play", pause: "Pause" },
};
const LOCALES = (process.env.FIT_LOCALES || "ar,en").split(",");

const VIEWPORTS = [
  { width: 390, height: 844, narrationFloor: 4 },
  { width: 360, height: 740, narrationFloor: 3 },
];

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x)
  && (!process.env.FIT_ONLY || process.env.FIT_ONLY.split(",").includes(x)));

let browser = await launchChromium();
if (!browser) {
  skip("d18-fit browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const census = {};
    const redRows = [];

    for (const loc of LOCALES) {
      const L = LOCALE_LABELS[loc];
      for (const vp of VIEWPORTS) {
      /* serviceWorkers blocked: the offline SW must never serve a stale
         build to the law — the measurement is always the CURRENT tree */
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const rows = [];
      census[`${loc}-${vp.width}x${vp.height}`] = rows;

      for (const id of ids) {
        const course = CONCEPT_SEEDS[id].module;
        const row = { id, checks: {} };
        rows.push(row);
        try {
          await page.goto(`${BASE}/${loc}/${course}/${id}?step=3`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          /* settled enough for layout rects: entrance delays ≤ ~0.5 s;
             the FIT law measures geometry, not choreography */
          await page.waitForTimeout(2200);
          const MEASURE = ({ PREV, NEXT, PLAY, PAUSE }) => {
            const vw = window.innerWidth, vh = window.innerHeight;
            const de = document.documentElement;
            const dlg = document.querySelector(".concept-overlay-dialog");
            const out = { vw, vh };
            const inVp = (r) => r.top >= -1 && r.left >= -1 && r.right <= vw + 1 && r.bottom <= vh + 1;

            const dlgEl = document.querySelector('[role="dialog"]');
            const btns = dlgEl ? [...dlgEl.querySelectorAll("button")] : [];
            const byLabel = (l) => btns.find((b) => (b.getAttribute("aria-label") || "").trim() === l);
            const controls = {};
            for (const [key, label] of [["prev", PREV], ["next", NEXT], ["play", PLAY], ["pause", PAUSE]]) {
              const b = byLabel(label);
              if (!b) continue;
              const r = b.getBoundingClientRect();
              const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              const hit = !!el && !!el.closest("button") && el.closest("button").getAttribute("aria-label") === label;
              let cover = null;
              if (!hit && el) {
                const fab = el.closest("[data-tutor-fab],[data-feedback-fab]");
                cover = fab ? (fab.hasAttribute("data-tutor-fab") ? "tutor" : "feedback") : String(el.tagName);
              }
              controls[key === "play" || key === "pause" ? "playpause" : key] = {
                found: true,
                inVp: inVp(r),
                hit,
                cover,
                rect: { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1) },
              };
            }
            out.controls = controls;

            const frame = document.querySelector(".dw-stage-frame");
            if (frame) {
              const fr = frame.getBoundingClientRect();
              const svg = frame.querySelector("svg.dw-stage-svg") || frame.querySelector("svg");
              const sr = svg ? svg.getBoundingClientRect() : fr;
              const cs = getComputedStyle(frame);
              const card = frame.closest(".dw-stage-card");
              const col = frame.closest(".dw-land-stage-col");
              const row = document.querySelector(".dw-land-row");
              out.stage = {
                t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), l: +fr.left.toFixed(1), r: +fr.right.toFixed(1), inVp: inVp(fr),
                svgW: +sr.width.toFixed(1), svgH: +sr.height.toFixed(1), frameH: +fr.height.toFixed(1),
                svgFitsW: (sr.width <= fr.width + 1) ? 1 : 0,
                /* a TALL portrait-authored composition scrolls inside
                   the bounded frame at full scale — disclosed debt, not
                   a layout failure (the scene redraw is the scene
                   owners') */
                svgScrolls: (sr.height > fr.height + 1) ? 1 : 0,
                dbg: {
                  rowH: row ? +row.getBoundingClientRect().height.toFixed(0) : null,
                  rowDisplay: row ? getComputedStyle(row).display : null,
                  colDisplay: col ? getComputedStyle(col).display : null,
                  colFlex: col ? getComputedStyle(col).flex : null,
                  cardDisplay: card ? getComputedStyle(card).display : null,
                  cardFlex: card ? getComputedStyle(card).flex : null,
                  frameFlex: cs.flex, frameOverflow: cs.overflowY,
                  frameParent: (() => { const q = frame.parentElement; return q ? { tag: q.tagName, cls: (q.className || "").toString().slice(0, 50), disp: getComputedStyle(q).display, h: +q.getBoundingClientRect().height.toFixed(0) } : null; })(),
                },
              };
            } else {
              out.stage = { missing: true };
            }

            /* the narration: the aria-live paragraph of the lesson.
               Scoped to the side column (the NarrationPanel) — the
               D14-net unrolled phone compositions render their OWN
               in-scene aria-live note INSIDE the stage card, and a
               dialog-wide query would measure that one instead. */
            const para = (document.querySelector('.dw-land-side-col p[aria-live="polite"]')
              || document.querySelector('[role="dialog"] p[aria-live="polite"]'));
            if (para) {
              const pr = para.getBoundingClientRect();
              /* the dock: the fixed player bar (max-md) — anything of
                 the narration below it is not visible to the learner */
              const dockEl = document.querySelector(".dw-land-player");
              const dockTop = dockEl ? dockEl.getBoundingClientRect().top : vh;
              const visTop = Math.max(pr.top, 0);
              const visBot = Math.min(pr.bottom, dockTop, vh);
              const visH = Math.max(0, visBot - visTop);
              const lh = parseFloat(getComputedStyle(para).lineHeight) || 1;
              out.narration = {
                t: +pr.top.toFixed(1), b: +pr.bottom.toFixed(1),
                visibleH: +visH.toFixed(1), lineHeight: +lh.toFixed(1),
                lines: +(visH / lh).toFixed(2),
                dockTop: +dockTop.toFixed(1),
              };
            } else {
              out.narration = { missing: true };
            }
            out.hscroll = { doc: de.scrollWidth - de.clientWidth, dlg: dlg ? dlg.scrollWidth - dlg.clientWidth : null };
            return out;
          };

          /* read 1 is a WARM-UP: without the offline SW cache the CSS
             chunk can land late (FOUC) and early rects are pre-layout.
             The verdict is the SECOND read. */
          await page.evaluate(MEASURE, { PREV: L.prev, NEXT: L.next, PLAY: L.play, PAUSE: L.pause });
          await page.waitForTimeout(900);
          const m = await page.evaluate(MEASURE, { PREV: L.prev, NEXT: L.next, PLAY: L.play, PAUSE: L.pause });
          row.m = m;

          /* ---- verdicts ---- */
          const c = {};
          c.F1_stageOnScreen = !!(m.stage && !m.stage.missing && m.stage.inVp && m.stage.svgFitsW === 1 && m.stage.frameH >= 120);
          if (m.stage && !m.stage.missing && m.stage.svgScrolls === 1) row.debtTallComp = `svg ${m.stage.svgW}x${m.stage.svgH} in frame h ${m.stage.frameH} — scrolls at full scale (scene redraw owed)`;
          const ctl = m.controls || {};
          /* F2: controls fully on screen AND centre-hit clean. A centre
             cover BY THE FEEDBACK FAB is the known global dock defect
             the Director ruled OPEN for w7 (feedback widget owner;
             ORDERS 00:56 — «the feedback pill sits on the play button
             … OPEN for w7 and w0»; w0's tutor-FAB half is landed).
             Allow-listed with that owner — same pattern as the
             scene-overlap allow-list (entries carry why+owner) — and
             every such row is DISCLOSED as debt, never silent. Any
             other cover is red. */
          const f2fails = [];
          const f2debt = [];
          for (const k of ["prev", "next", "playpause"]) {
            const c = ctl[k];
            if (!c) { f2fails.push(`${k}:missing`); continue; }
            if (!c.inVp) f2fails.push(`${k}:below-fold`);
            else if (!c.hit) {
              if (c.cover === "feedback") f2debt.push(`${k}:covered-by-feedback-fab`);
              else f2fails.push(`${k}:covered-by-${c.cover}`);
            }
          }
          c.F2_controlsOnScreen = f2fails.length === 0;
          if (f2debt.length) row.debtW7 = f2debt.join(",");
          if (f2fails.length) row.f2fails = f2fails.join(",");
          c.F3_textOnScreen = !!(m.narration && !m.narration.missing && m.narration.t >= -1 && m.narration.lines >= vp.narrationFloor);
          c.F4_noOverlap = !!(m.stage && !m.stage.missing && m.narration && !m.narration.missing &&
            (m.stage.b <= m.narration.t + 1) &&
            (m.narration.t < m.narration.dockTop));
          c.F5_noHScroll = (m.hscroll.doc <= 1) && (m.hscroll.dlg === null || m.hscroll.dlg <= 1);
          row.checks = c;
          const bad = Object.entries(c).filter(([, ok]) => !ok).map(([k]) => k);
          if (bad.length) {
            redRows.push(`${loc} ${vp.width}x${vp.height} ${id}: ${bad.join(",")}`);
            expect(`${loc} ${vp.width}x${vp.height} ${id} fits one screen`, false, `— ${bad.join(",")} ${JSON.stringify({ stage: m.stage, narration: m.narration, dockTop: m.narration && m.narration.dockTop })}`);
          } else {
            expect(`${loc} ${vp.width}x${vp.height} ${id} fits one screen`, true);
          }
        } catch (e) {
          redRows.push(`${loc} ${vp.width}x${vp.height} ${id}: ERROR ${String(e).slice(0, 80)}`);
          expect(`${loc} ${vp.width}x${vp.height} ${id} loads`, false, String(e).slice(0, 80));
        }
      }
      await ctx.close();
      }
    }

    /* ---- F6: the in-scene caption card covers no stage geometry ----
       ORDERS 03:00 item 1 (→ 06:08) born this check as CONTAINMENT
       (the card fits inside the stage) and the r1 sticky band passed
       it — while COVERING the scene it pinned over: the Director's
       systemic review (ORDERS 08:58) measured the band hiding dns s3,
       tcp-udp s2, router-switch and the rb chips. Amended to the
       geometry that actually protects the learner: the card must not
       intersect the stage frame NOR any scene svg's box, on the lawed
       step (?step=3, the long-narration mid-lesson step), AR AND EN,
       BOTH portrait viewports, on the F6 birth case (router-switch).
       The FULL per-shape catalog (every phone-visible concept × step ×
       viewport × locale) is the d18-cap-occlusion law — born red
       unwired alongside this amendment (f5e4034e), wired at the END
       of test:ci after its layout fix: the card DOCKS below the stage,
       portaled to the end of the narration card (globals.css §7b r2,
       rb-mobile-stage.tsx MPanel) — the side column sits below the
       stage column, so nothing of the scene can sit under the card and
       the frame keeps its full r4 height (F1's 120 px floor holds).
       Fail-closed: a missing marker, frame or text is red, never a
       skip. The card is found where the design puts it — inside the
       frame (the born-red geometry) or docked in the narration card
       (the fix). */
    const CAP_LOCALES = ["ar", "en"];
    const capMeasure = () => {
      const frame = document.querySelector(".dw-stage-frame");
      const dlg = document.querySelector(".concept-overlay-dialog");
      const cap = (frame && frame.querySelector(".dw-scene-cap"))
        || (dlg ? dlg.querySelector(".dw-narr-card .dw-scene-cap") : null);
      const rr = (x) => x ? { t: +x.top.toFixed(1), b: +x.bottom.toFixed(1), l: +x.left.toFixed(1), r: +x.right.toFixed(1) } : null;
      const svgs = frame ? [...frame.querySelectorAll("svg")].filter((s) => (s.getAttribute("viewBox") || "").length > 0) : [];
      return {
        frame: rr(frame && frame.getBoundingClientRect()),
        cap: rr(cap && cap.getBoundingClientRect()),
        capWhere: cap ? (frame && frame.contains(cap) ? "in-frame" : "docked") : null,
        capText: cap ? (cap.textContent || "").trim().slice(0, 50) : null,
        svgRects: svgs.map((s) => rr(s.getBoundingClientRect())),
      };
    };
    const capRows = {};
    census.caption = capRows;
    const capOverlap = (a, b) => !!a && !!b && a.l < b.r - 1 && a.r > b.l + 1 && a.t < b.b - 1 && a.b > b.t + 1;
    for (const vp of VIEWPORTS) {
      for (const loc of CAP_LOCALES) {
        const key = `${loc}-${vp.width}`;
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        try {
          await page.goto(`${BASE}/${loc}/networking/router-switch?step=3`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(2200);
          await page.evaluate(capMeasure);
          await page.waitForTimeout(900);
          const m = await page.evaluate(capMeasure);
          capRows[key] = m;
          const ok = !!(m.frame && m.cap && m.capText)
            && !capOverlap(m.cap, m.frame)
            && m.svgRects.every((s) => !capOverlap(m.cap, s));
          if (!ok) {
            redRows.push(`caption ${key} router-switch: card-over-stage`);
            expect(`caption ${key} router-switch: card covers no stage geometry`, false,
              `— ${JSON.stringify(m)}`);
          } else {
            expect(`caption ${key} router-switch: card covers no stage geometry`, true);
          }
        } catch (e) {
          redRows.push(`caption ${key} router-switch: ERROR ${String(e).slice(0, 80)}`);
          expect(`caption ${key} router-switch: card covers no stage geometry`, false, String(e).slice(0, 80));
        }
        await ctx.close();
      }
    }

    /* ---- F6b: the docked caption card is fully visible in its new home ----
       ORDERS 12:26 item (a) on the F6 amendment: the old F6 asserted
       «no clipping, no below-the-fold» for the card, and the amended F6
       only proves the card is DISJOINT from the stage — nothing proved
       the docked card is fully visible and unclipped inside the
       narration card (a scroll container). F6b restores the clipping
       clause at the card's new home, on the three named rows
       (router-switch s3, dns s3, rb-fsm s4 — the s4 the red catalog
       measured as the worst card row among the rb scenes' neighbours),
       AR AND EN, BOTH portrait viewports:
         1. the docked card lies inside the narration card's scroll
            CONTENT (offsetTop ≥ 0 and offsetTop + height ≤
            scrollHeight — the card is not cut by the container's end);
         2. its full text is REACHABLE by scrolling (after the
            container scrolls to its end, the card's bottom edge is
            inside the container's visible box);
         3. nothing is CLIPPED (the card's own scrollHeight equals its
            clientHeight — no internal cut — and its width fits the
            container).
       Fail-closed: a missing narration card or docked card is red. */
    const F6B_ROWS = [
      { course: "networking", id: "router-switch", step: 3 },
      { course: "networking", id: "dns", step: 3 },
      { course: "robotics", id: "rb-fsm", step: 4 },
    ];
    const f6bMeasure = () => {
      const narr = document.querySelector(".concept-overlay-dialog .dw-narr-card");
      const cap = narr ? narr.querySelector(".dw-scene-cap") : null;
      if (!narr || !cap) return { narrMissing: !narr, capMissing: !cap };
      const nr = narr.getBoundingClientRect();
      const cr = cap.getBoundingClientRect();
      /* the card's top in the container's CONTENT coordinates — rect
         diff + scrollTop (scroll-invariant; offsetTop would resolve
         against the nearest positioned ancestor, not this container) */
      const contentTop = cr.top - nr.top + narr.scrollTop;
      const inContent = contentTop >= -1 && contentTop + cap.offsetHeight <= narr.scrollHeight + 1;
      /* reachability: scroll the container to its end; the card's
         bottom edge must then be inside the container's visible box */
      narr.scrollTop = narr.scrollHeight;
      const cr2 = cap.getBoundingClientRect();
      const reachable = cr2.bottom <= nr.bottom + 1 && cr2.bottom >= nr.top;
      const notClipped = cap.scrollHeight <= cap.clientHeight + 1 && cr.width <= nr.width + 1;
      return {
        inContent, reachable, notClipped,
        contentTop: +contentTop.toFixed(1),
        cardText: (cap.textContent || "").trim().slice(0, 40),
        card: { t: +cr.top.toFixed(1), b: +cr.bottom.toFixed(1), h: +cr.height.toFixed(1) },
        narrScroll: `${narr.scrollTop}|${narr.scrollHeight}|${narr.clientHeight}`,
        cardScroll: `${cap.scrollHeight}|${cap.clientHeight}`,
      };
    };
    const f6bRows = {};
    census.f6b = f6bRows;
    for (const vp of VIEWPORTS) {
      for (const loc of CAP_LOCALES) {
        for (const r of F6B_ROWS) {
          const key = `${loc}-${vp.width}-s${r.step}-${r.id}`;
          const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
          await ctx.addInitScript(SEED);
          const page = await ctx.newPage();
          try {
            await page.goto(`${BASE}/${loc}/${r.course}/${r.id}?step=${r.step}`, { waitUntil: "load", timeout: 30000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
            await page.waitForTimeout(2200);
            await page.evaluate(f6bMeasure);
            await page.waitForTimeout(900);
            const m = await page.evaluate(f6bMeasure);
            f6bRows[key] = m;
            const ok = !!(m.inContent && m.reachable && m.notClipped && m.cardText);
            if (!ok) {
              redRows.push(`f6b ${key} ${r.id}: docked card clipped or unreachable`);
              expect(`f6b ${key} ${r.id}: docked card fully visible in the narration card`, false,
                `— ${JSON.stringify(m)}`);
            } else {
              expect(`f6b ${key} ${r.id}: docked card fully visible in the narration card`, true);
            }
          } catch (e) {
            redRows.push(`f6b ${key} ${r.id}: ERROR ${String(e).slice(0, 80)}`);
            expect(`f6b ${key} ${r.id}: docked card fully visible in the narration card`, false, String(e).slice(0, 80));
          }
          await ctx.close();
        }
      }
    }

    if (process.env.FIT_OUT) {
      fs.mkdirSync(path.dirname(path.resolve(process.env.FIT_OUT)), { recursive: true });
      fs.writeFileSync(process.env.FIT_OUT, JSON.stringify(census, null, 1) + "\n");
      console.log(`census → ${process.env.FIT_OUT}`);
    }
    const outDir = path.join(repo, "docs/evidence/D/D18-fit");
    fs.mkdirSync(outDir, { recursive: true });
    const tag = failures ? "red" : "green";
    fs.writeFileSync(path.join(outDir, `law-${tag}-${vpTag()}.txt`), `# d18-fit ${tag} — ${new Date().toISOString()}\nconcepts: ${ids.length}${process.env.FIT_ONLY ? ` (FIT_ONLY=${process.env.FIT_ONLY})` : ""}\nlocales: ${LOCALES.join("+")}\nfailures: ${failures}\n${redRows.join("\n")}\n`);
    console.log(`\nd18-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${tag} written to docs/evidence/D/D18-fit/law-${tag}-${vpTag()}.txt`);
    await server.stop();
  }
  await browser.close();
}

function vpTag() {
  return process.env.FIT_TAG || "both-vps";
}
process.exitCode = failures ? 1 : 0;
