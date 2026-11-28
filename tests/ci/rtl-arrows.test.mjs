/*
 * D18-rtl (w0) — FINISH-LINE §5 last box: "Arabic reads right to left
 * everywhere: arrows, steppers and progress bars too."
 *
 * Browser law over the REAL production pages (standalone build, same
 * policy as a11y-chrome / search-nav-browser), AR locale (dir=rtl) at
 * BOTH phone sizes from FINISH-LINE §5: 390×844 and 360×740, for every
 * phone-visible concept.
 *
 *   L1 STEPPER — the guided player's prev/next run right-to-left: the
 *      next-step control sits LEFT of the previous-step control, and
 *      both icons are mirrored (computed scale -1 / matrix(-1,...)).
 *   L2 PROGRESS — the segmented progress bar fills right-to-left: the
 *      step-1 segment is the RIGHTMOST segment, and every non-empty
 *      fill span anchors to its segment's RIGHT edge.
 *   L3 IN-SCENE COMPOSITION (grow-only ratchet) — pinned concepts must
 *      be composed right-to-left in AR on the phone: the start side of
 *      a horizontal sequence is the RIGHT side. Probes are numeric
 *      bboxes read from the live scene svg. The pin list ONLY GROWS:
 *      a concept may never be removed; adding one is the ratchet.
 *      Exempt by design (not reading-order surfaces): plot/world-space
 *      scenes (kinematics, frames, localization, planning, pid, ik),
 *      cycle diagrams (see-think-act triangle, fsm map), vertical
 *      chains (dns resolution, nat trunk, osi stack), and LTR code
 *      islands (python code panels, mac-address hex token).
 *   L4 AR TEXT-ARROW CENSUS (w6d, FL63) — GENERAL, every phone-visible
 *      concept, EVERY guided step (deep-link sweep 1..n), BOTH phone
 *      viewports, AR locale: no rendered LTR-pointing arrow glyph
 *      (→ ⇒ ⇨ ⇢ ▸ ▹ ▶) may appear in ANY text node of the lesson
 *      dialog unless it sits inside a declared LTR island (a
 *      data-dw-code ancestor — the same code-panel exemption L3
 *      documents). Arrows are NOT bidi-mirrored characters, so an LTR
 *      arrow in an RTL read points BACK at what the reader already
 *      read. The scan reads mounted DOM text (opacity-independent —
 *      late-stamping labels cannot dodge it). The glyph set ONLY
 *      GROWS (ratchet); the RTL-pointing set (← ◂ ◃ ◀ ⇐ ⇦ ⇠) is legal
 *      in AR. Stepper/progress chrome stays L1/L2; L4 is the
 *      in-content arrow leg of FINISH-LINE §5 line 63.
 *
 * RED-first record: docs/evidence/D/D18-rtl/ (law-red-*.txt before the
 * fixes, law-green-*.txt after); FL63 L4 record:
 * docs/evidence/D/FL63/ (law-red.txt with the nat + router-switch
 * rows, before/after AR PNGs, VIEWED.md).
 *
 * Run: bun tests/ci/rtl-arrows.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; RTL_ARROWS_OUT=<path>
 *      additionally writes the measured census JSON there.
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
const PREV = "الخطوة السابقة";
const NEXT = "الخطوة التالية";

/* ---------- L3 pin table — GROW ONLY (ratchet) ----------
 * Each pinned concept carries numeric probes on given steps:
 *   clientRightOfServer : the client device (data-dw-dhcp=client) bbox
 *                         centre sits RIGHT of the server device bbox
 *                         centre in AR (the RTL start side carries the
 *                         learner's device).
 *   numbersRightOfService : in the ports table, the port-number label
 *                         bbox centre sits RIGHT of the service label.
 *   startRightOfEnd:S|E@N : the rendered AR label S (the sequence's
 *                         start role, e.g. «العميل») bbox centre sits
 *                         RIGHT of label E's centre on step N — the
 *                         generic text-pair probe for scenes without
 *                         role markers (w0b, GAPS §5.4 L3 extension).
 * Probe history: the first red run also carried "wideCardLeft" (the
 * offer bundle card centre left of stage mid) — it was UNSATISFIABLE
 * (the card is symmetric: 110..850, centre = 480 = stage mid exactly,
 * so the mirrored card stays centred) and measured no defect; it was
 * replaced by clientRightOfServer at s3, which measures the real
 * asymmetry. Recorded here and in VIEWED.md — no assertion was ever
 * loosened to pass.
 * Adding a concept here requires its fix to have landed FIRST with
 * before/after PNGs; removing an entry is a gate weakening (R0.4). */
const RTL_SCENE_PINS = [
  { id: "dhcp", probes: ["clientRightOfServer@2", "clientRightOfServer@3"] },
  { id: "ports", probes: ["numbersRightOfService@3"] },
  /* w0b (GAPS §5.4 L3 extension): tcp-udp's s2/s3/s4 sequence
     diagrams hard-code the client LEFT (cx=120) — the dhcp class.
     The pin lands WITH its fix (tcp-udp-scene-mobile-steps-ar.tsx,
     the dhcp/ports AR-mirror shape) — born red first
     (law-red-rtl-tcp-udp.txt). The next ratchet growth (vpn,
     firewall, http-https verb table) is published in the claim. */
  {
    id: "tcp-udp",
    probes: [
      "startRightOfEnd:العميل|الخادم@2",
      "startRightOfEnd:العميل|الخادم@3",
      "startRightOfEnd:العميل|الخادم@4",
    ],
  },
  /* w4d (FL47, ORDERS 13:17 "Next: FL47"): the published next ratchet
     growth (tcp-udp claim note + GAPS §5.4), one concept per commit.
     vpn: the learner's device «جهازكم» sits LEFT of the internal server
     (s1) and of the gateway «بوابة VPN» (s3) on the pre-fix tree — the
     LTR start side (law-red-rtl-vpn.txt). Each pin lands WITH its AR
     mirror variant (vpn-scene-mobile-steps-ar.tsx). */
  {
    id: "vpn",
    probes: ["startRightOfEnd:جهازكم|خادم داخلي@1", "startRightOfEnd:جهازكم|بوابة VPN@3"],
  },
  /* w4d (FL47 commit 2): the internal network «الشبكة الداخلية» sits
     LEFT of «الإنترنت» on the pre-fix tree — the wall's outgoing
     request (طلب خارج) flows left→right, the LTR direction (the
     published "طلب خارج left-flowing" defect). Lands WITH its AR
     mirror (firewall-scene-mobile-steps-ar.tsx). */
  {
    id: "firewall",
    probes: ["startRightOfEnd:الشبكة الداخلية|الإنترنت@1"],
  },
  /* w4d (FL47 commit 3): http-https — the browser «المتصفح» sits LEFT
     of «الخادم» (s1, the LTR request direction), and the verb (s3)
     and status-code (s4) 2×2 grids read LTR column order — GET/200
     top-LEFT where Arabic reads the first card top-RIGHT (the
     published "verb table (LTR column order)" defect). Land WITH the
     AR mirror (http-https-scene-mobile-steps-ar.tsx). */
  {
    id: "http-https",
    probes: ["startRightOfEnd:المتصفح|الخادم@1", "startRightOfEnd:GET|POST@3", "startRightOfEnd:200|301@4"],
  },
  /* w6d (FL63): the s2 MAC table mirrored (router-switch-scene-mobile-
     steps-ar.tsx) — the source MAC sits RIGHT of the destination port
     in AR (the row reads MAC → ← → port right-to-left), the L4
     census rows router-switch@2. The probe reads the data-dw-rtl
     start/end markers the AR variant renders on the row labels. */
  { id: "router-switch", probes: ["markerRightOfMarker@2"] },
];

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));

let browser = await launchChromium();
if (!browser) {
  skip("rtl-arrows browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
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
          /* readiness: both stepper buttons are mounted (hydration can lag the
             dialog). A timeout falls through so the census records "no-stepper". */
          await page.waitForFunction(({ PREV, NEXT }) => {
            const dlg = document.querySelector('[role="dialog"]');
            if (!dlg) return false;
            const labels = [...dlg.querySelectorAll("button")].map((b) => (b.getAttribute("aria-label") || "").trim());
            return labels.includes(PREV) && labels.includes(NEXT);
          }, { PREV, NEXT }, { timeout: 15000 }).catch((e) => {
            if (e.name !== "TimeoutError") throw e;
            console.log(`  · ${id}: stepper buttons not mounted after 15 s`);
          });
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

    /* ---------- L1 + L2 verdicts ---------- */
    for (const w of [390, 360]) {
      const rows = census[w];
      expect(`L1 ${w}: census covers ${ids.length} phone-visible concepts`, rows.length === ids.length, `got ${rows.length}`);
      for (const r of rows) {
        if (r.err) { expect(`L1 ${w} ${r.id}: stepper reachable`, false, r.err); continue; }
        const orderOK = r.stepper.nextLeft < r.stepper.prevLeft - 8;
        const mirrored = (s) => /matrix\(-1,/.test(s) || /^-1(\.0)?\s/.test(s) || /^-1$/.test(s.split("|")[0]);
        const prevMir = mirrored(r.stepper.prevIcon), nextMir = mirrored(r.stepper.nextIcon);
        expect(`L1 ${w} ${r.id}: next LEFT of prev (rtl order)`, orderOK, `next=${r.stepper.nextLeft} prev=${r.stepper.prevLeft}`);
        expect(`L1 ${w} ${r.id}: prev+next icons mirrored`, prevMir && nextMir, `prev=${r.stepper.prevIcon} next=${r.stepper.nextIcon}`);
        const p = r.progress;
        if (!p) { expect(`L2 ${w} ${r.id}: progress group present`, false, "missing"); continue; }
        expect(`L2 ${w} ${r.id}: step-1 segment RIGHTMOST`, p.firstL > p.lastL + 8, `first=${p.firstL} last=${p.lastL}`);
        const badFill = p.fills.some((f) => f && f.w >= 0.5 && !f.anchorRight);
        expect(`L2 ${w} ${r.id}: fills anchor to the RIGHT edge`, !badFill, JSON.stringify(p.fills.filter((f) => f && f.w >= 0.5)));
      }
    }

    /* ---------- L3 in-scene composition pins ---------- */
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
              /* the STAGE svg is the 960×540 one — the dialog also holds
                 lucide icon svgs (pause, close, globe…) that must not win */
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
                /* FL63 — the AR variant wraps its start/end labels in
                   <g data-dw-rtl="start|end">; works for any stage
                   viewBox (the nat 390×680 class too, should a pin
                   ever need it) */
                const sm = dlg.querySelector('[data-dw-rtl="start"]');
                const em = dlg.querySelector('[data-dw-rtl="end"]');
                if (!sm || !em) return { err: "no-rtl-markers" };
                const sb = sm.getBoundingClientRect(), eb = em.getBoundingClientRect();
                return { startCx: +(sb.x + sb.width / 2).toFixed(1), endCx: +(eb.x + eb.width / 2).toFixed(1) };
              }
              if (probeArgs) {
                /* startRightOfEnd:<start>|<end> — the AR role labels are
                   rendered inside the stage svg (the MStage Lbl texts) */
                const [startLbl, endLbl] = probeArgs.split("|");
                const st = texts.find((x) => x.t === startLbl);
                const en = texts.find((x) => x.t === endLbl);
                if (!st || !en) return { err: "no-role-labels", want: [startLbl, endLbl], n: texts.map((x) => x.t).slice(0, 14) };
                return { startCx: +(st.b.x + st.b.width / 2).toFixed(1), endCx: +(en.b.x + en.b.width / 2).toFixed(1) };
              }
              return { err: "unknown-probe" };
            }, { probeName, probeArgs });
            if (m.err) {
              expect(`L3 ${vp.width} ${pin.id}/${probe}: probe readable`, false, m.err);
            } else if (probe === "clientRightOfServer") {
              expect(`L3 ${vp.width} ${pin.id}@${step}: client RIGHT of server (rtl start side)`, m.phoneCx > m.serverCx, `client=${m.phoneCx} server=${m.serverCx}`);
            } else if (probe === "numbersRightOfService") {
              expect(`L3 ${vp.width} ${pin.id}: port number RIGHT of service (rtl)`, m.numCx > m.svcCx, `num=${m.numCx} svc=${m.svcCx}`);
            } else if (probeName === "startRightOfEnd" || probeName === "markerRightOfMarker") {
              expect(`L3 ${vp.width} ${pin.id}@${step}: start label RIGHT of end label (rtl sequence)`, m.startCx > m.endCx, `start=${m.startCx} end=${m.endCx}`);
            }
          } catch (e) {
            expect(`L3 ${vp.width} ${pin.id}/${probe}: page loads`, false, String(e).slice(0, 100));
          }
        }
      }
      await ctx.close();
    }

    /* ---------- L4 AR text-arrow census (w6d, FL63) ----------
       GENERAL: every phone-visible concept × EVERY guided step
       (deep-link sweep 1..n, n read from the progress group) × BOTH
       viewports, AR locale. Row = a step whose dialog text carries an
       LTR-pointing arrow glyph outside a data-dw-code island. The scan
       reads mounted DOM text, so opacity-0 / late-stamping labels are
       still measured. Glyph set is a grow-only ratchet. */
    const LTR_GLYPHS = "→⇒⇨⇢▸▹▶";
    const l4 = {};
    for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const rows = [];
      l4[vp.width] = rows;
      for (const id of ids) {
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
    }
    for (const w of [390, 360]) {
      for (const r of l4[w]) {
        if (r.err) { expect(`L4 ${w} ${r.id}: step sweep loads`, false, r.err); continue; }
        expect(`L4 ${w} ${r.id}@${r.step}: no LTR arrow glyph in AR text outside a code island`, r.hits.length === 0, JSON.stringify(r.hits.slice(0, 3)));
      }
    }

    if (process.env.RTL_ARROWS_OUT) {
      fs.mkdirSync(path.dirname(process.env.RTL_ARROWS_OUT), { recursive: true });
      fs.writeFileSync(process.env.RTL_ARROWS_OUT, JSON.stringify({ ...census, l4 }, null, 1));
    }
    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 && skipped === 0 ? "rtl-arrows: PASS" : failures === 0 ? `rtl-arrows: PASS (${skipped} skipped)` : `rtl-arrows: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
