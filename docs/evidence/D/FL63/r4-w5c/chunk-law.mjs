/*
 * w5c FL63 r4 — chunked re-run of tests/ci/rtl-arrows.test.mjs (the law
 * file itself is READ-ONLY, w6d's lane). This driver copies the law's
 * three census phases VERBATIM (L1/L2 chrome, L3 pins, L4 sweep) and
 * adds only: PHASE/VP/FROM/TO chunking + per-chunk JSON resume, because
 * this sandbox reaps every background process at the tool-call boundary
 * and the whole law needs ~14 min > the 600 s single-call cap.
 * Measurement logic is byte-identical; the single-process full run for
 * the line-63 tick remains w6d's protocol (FL63-w6d.md).
 */
import fs from "node:fs";
import { launchChromium } from "file:///home/user_skills/.deepwire/w5c/deepwire/tests/ci/standalone-server.mjs";

const repo = "/home/user_skills/.deepwire/w5c/deepwire";
const { CONCEPT_SEEDS } = await import("file://" + repo + "/src/content/seeds.ts");
const { isPhoneHidden } = await import("file://" + repo + "/src/content/modules.ts");

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const PREV = "الخطوة السابقة";
const NEXT = "الخطوة التالية";

const BASE = process.env.AUDIT_BASE_URL.replace(/\/+$/, "");
const PHASE = process.env.PHASE; // chrome | pins | l4
const OUT = process.env.OUT;
const VP = process.env.VP ? +process.env.VP : null;
const FROM = +(process.env.FROM || 0);
const TO = +(process.env.TO || Number.MAX_SAFE_INTEGER);

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));
const browser = await launchChromium();
if (!browser) { console.log("✗ no chromium"); process.exit(1); }

/* ---------- copied verbatim from the law: RTL_SCENE_PINS ---------- */
const RTL_SCENE_PINS = JSON.parse(fs.readFileSync("/tmp/w5c-r4/pins.json", "utf8"));

if (PHASE === "chrome") {
  const census = {};
  for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    const rows = [];
    census[vp.width] = rows;
    for (const id of ids) {
      const course = CONCEPT_SEEDS[id].module;
      try {
        await page.goto(`${BASE}/ar/${course}/${id}?step=3`, { waitUntil: "load", timeout: 30000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
        await page.waitForTimeout(700);
        const m = await page.evaluate(({ PREV, NEXT }) => {
          const dlg = document.querySelector('[role="dialog"]');
          const q = (label) =>
            [...dlg.querySelectorAll("button")].find((b) => (b.getAttribute("aria-label") || "").trim() === label);
          const out = { id: location.pathname };
          const prev = q(PREV), next = q(NEXT);
          if (!prev || !next) { out.err = "no-stepper"; return out; }
          const pb = prev.getBoundingClientRect(), nb = next.getBoundingClientRect();
          const iconState = (b) => {
            const svg = b.querySelector("svg");
            if (!svg) return "no-icon";
            const cs = getComputedStyle(svg);
            return `${cs.scale}|${cs.transform}`;
          };
          out.stepper = {
            nextLeft: +nb.left.toFixed(1), prevLeft: +pb.left.toFixed(1),
            prevIcon: iconState(prev), nextIcon: iconState(next),
          };
          const group = [...dlg.querySelectorAll('[role="group"]')].find((g) => g.querySelectorAll("button").length >= 3);
          if (!group) { out.progress = null; return out; }
          const sEls = [...group.querySelectorAll("button")];
          const segs = sEls.map((s) => s.getBoundingClientRect());
          const fills = sEls.map((s) => {
            const f = s.querySelector("span");
            if (!f) return null;
            const fb = f.getBoundingClientRect(), sb = s.getBoundingClientRect();
            const w = +fb.width.toFixed(1);
            if (w < 0.5) return { w };
            return { w, anchorRight: Math.abs(fb.right - sb.right) <= 1.5, anchorLeft: Math.abs(fb.left - sb.left) <= 1.5 };
          });
          out.progress = {
            n: sEls.length,
            firstL: +segs[0].left.toFixed(1), lastL: +segs[segs.length - 1].left.toFixed(1),
            fills,
          };
          return out;
        }, { PREV, NEXT });
        rows.push({ id, ...m });
      } catch (e) {
        rows.push({ id, err: String(e).slice(0, 120) });
      }
    }
    await ctx.close();
  }
  fs.writeFileSync(OUT, JSON.stringify(census, null, 1));
  console.log(`chrome census done: 390=${census[390].length} 360=${census[360].length}`);
}

if (PHASE === "pins") {
  const results = [];
  for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const pin of RTL_SCENE_PINS) {
      const course = CONCEPT_SEEDS[pin.id].module;
      for (const probeSpec of pin.probes) {
        const [probeAndArgs, stepStr] = probeSpec.split("@");
        const step = +stepStr;
        const colon = probeAndArgs.indexOf(":");
        const probeName = colon === -1 ? probeAndArgs : probeAndArgs.slice(0, colon);
        const probeArgs = colon === -1 ? null : probeAndArgs.slice(colon + 1);
        const probe = probeAndArgs;
        try {
          await page.goto(`${BASE}/ar/${course}/${pin.id}?step=${step}`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(700);
          const m = await page.evaluate(({ probeName, probeArgs }) => {
            const dlg = document.querySelector('[role="dialog"]');
            const svg = [...dlg.querySelectorAll("svg")].find((s) =>
              (s.getAttribute("viewBox") || "").startsWith("0 0 960 540"));
            if (!svg) return { err: "no-svg" };
            const svb = svg.getBoundingClientRect();
            const texts = [...svg.querySelectorAll("text")].map((t) => ({ t: (t.textContent || "").trim(), b: t.getBoundingClientRect() }));
            if (probeName === "clientRightOfServer") {
              const client = dlg.querySelector('[data-dw-dhcp="client"]');
              const server = dlg.querySelector('[data-dw-dhcp="server"]');
              if (!client || !server) return { err: "no-dhcp-roles" };
              const cb = client.getBoundingClientRect(), sb2 = server.getBoundingClientRect();
              return { phoneCx: +(cb.x + cb.width / 2).toFixed(1), serverCx: +(sb2.x + sb2.width / 2).toFixed(1) };
            }
            if (probeName === "numbersRightOfService") {
              const num = texts.find((x) => /^80$|^443$|^53$|^22$/.test(x.t));
              const svc = texts.find((x) => /^HTTP$|^HTTPS$|^DNS$|^SSH$/.test(x.t));
              if (!num || !svc) return { err: "no-row-labels", n: texts.map((x) => x.t).slice(0, 12) };
              return { numCx: +(num.b.x + num.b.width / 2).toFixed(1), svcCx: +(svc.b.x + svc.b.width / 2).toFixed(1) };
            }
            if (probeName === "markerRightOfMarker") {
              const sm = dlg.querySelector('[data-dw-rtl="start"]');
              const em = dlg.querySelector('[data-dw-rtl="end"]');
              if (!sm || !em) return { err: "no-rtl-markers" };
              const sb = sm.getBoundingClientRect(), eb = em.getBoundingClientRect();
              return { startCx: +(sb.x + sb.width / 2).toFixed(1), endCx: +(eb.x + eb.width / 2).toFixed(1) };
            }
            if (probeArgs) {
              const [startLbl, endLbl] = probeArgs.split("|");
              const st = texts.find((x) => x.t === startLbl);
              const en = texts.find((x) => x.t === endLbl);
              if (!st || !en) return { err: "no-role-labels", want: [startLbl, endLbl], n: texts.map((x) => x.t).slice(0, 14) };
              return { startCx: +(st.b.x + st.b.width / 2).toFixed(1), endCx: +(en.b.x + en.b.width / 2).toFixed(1) };
            }
            return { err: "unknown-probe" };
          }, { probeName, probeArgs });
          results.push({ vp: vp.width, id: pin.id, probe, step, m });
        } catch (e) {
          results.push({ vp: vp.width, id: pin.id, probe, step, err: String(e).slice(0, 100) });
        }
      }
    }
    await ctx.close();
  }
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
  console.log(`pins done: ${results.length}`);
}

if (PHASE === "l4") {
  const LTR_GLYPHS = "→⇒⇨⇢▸▹▶";
  const ctx = await browser.newContext({ viewport: { width: VP, height: VP === 390 ? 844 : 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const rows = [];
  const slice = ids.slice(FROM, TO);
  for (const id of slice) {
    const course = CONCEPT_SEEDS[id].module;
    try {
      await page.goto(`${BASE}/ar/${course}/${id}?step=1`, { waitUntil: "load", timeout: 30000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
      await page.waitForTimeout(700);
      const n = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        const group = [...dlg.querySelectorAll('[role="group"]')].find((g) => g.querySelectorAll("button").length >= 3);
        return group ? group.querySelectorAll("button").length : 0;
      });
      for (let st = 1; st <= n; st++) {
        if (st > 1) {
          await page.goto(`${BASE}/ar/${course}/${id}?step=${st}`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(700);
        }
        const hits = await page.evaluate((GLYPHS) => {
          const dlg = document.querySelector('[role="dialog"]');
          const walker = document.createTreeWalker(dlg, NodeFilter.SHOW_TEXT);
          const out = [];
          while (walker.nextNode()) {
            const s = walker.currentNode.textContent || "";
            const glyph = [...s].find((ch) => GLYPHS.includes(ch));
            if (!glyph) continue;
            const el = walker.currentNode.parentElement;
            if (el && el.closest("[data-dw-code]")) continue;
            out.push({ glyph, text: s.trim().slice(0, 60) });
          }
          return out;
        }, LTR_GLYPHS);
        rows.push({ id, step: st, hits });
      }
    } catch (e) {
      rows.push({ id, err: String(e).slice(0, 120) });
    }
  }
  await ctx.close();
  fs.writeFileSync(OUT, JSON.stringify(rows, null, 1));
  console.log(`l4 ${VP} [${FROM},${TO}) done: ${rows.length} step-rows, hits=${rows.filter(r => r.hits && r.hits.length).length}`);
}
await browser.close();
