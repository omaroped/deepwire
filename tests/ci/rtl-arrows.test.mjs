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
 *
 * RED-first record: docs/evidence/D/D18-rtl/ (law-red-*.txt before the
 * fixes, law-green-*.txt after).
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
 * Each pinned concept carries numeric probes on a given step:
 *   phoneRightOfServer : the client device (data-dw-dhcp=client) bbox
 *                        centre sits RIGHT of the server device bbox
 *                        centre in AR.
 *   wideCardLeft       : the offer bundle card (data-dw-dhcp=
 *                        offer-card) has its centre LEFT of the stage
 *                        mid (the card reads from the right edge).
 *   numbersRightOfService : in the ports table, the port-number label
 *                        bbox centre sits RIGHT of the service label.
 * Adding a concept here requires its fix to have landed FIRST with
 * before/after PNGs; removing an entry is a gate weakening (R0.4). */
const RTL_SCENE_PINS = [
  { id: "dhcp", probes: ["phoneRightOfServer", "wideCardLeft"] },
  { id: "ports", probes: ["numbersRightOfService"] },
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
        for (const probe of pin.probes) {
          const step = probe === "phoneRightOfServer" ? 2 : 3;
          try {
            await page.goto(`${BASE}/ar/${course}/${pin.id}?step=${step}`, { waitUntil: "load", timeout: 30000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
            await page.waitForTimeout(700);
            const m = await page.evaluate((probeName) => {
              const dlg = document.querySelector('[role="dialog"]');
              /* the STAGE svg is the 960×540 one — the dialog also holds
                 lucide icon svgs (pause, close, globe…) that must not win */
              const svg = [...dlg.querySelectorAll("svg")].find((s) =>
                (s.getAttribute("viewBox") || "").startsWith("0 0 960 540"));
              if (!svg) return { err: "no-svg" };
              const svb = svg.getBoundingClientRect();
              const texts = [...svg.querySelectorAll("text")].map((t) => ({ t: (t.textContent || "").trim(), b: t.getBoundingClientRect() }));
              if (probeName === "phoneRightOfServer") {
                const client = dlg.querySelector('[data-dw-dhcp="client"]');
                const server = dlg.querySelector('[data-dw-dhcp="server"]');
                if (!client || !server) return { err: "no-dhcp-roles" };
                const cb = client.getBoundingClientRect(), sb2 = server.getBoundingClientRect();
                return { phoneCx: +(cb.x + cb.width / 2).toFixed(1), serverCx: +(sb2.x + sb2.width / 2).toFixed(1) };
              }
              if (probeName === "wideCardLeft") {
                const card = dlg.querySelector('[data-dw-dhcp="offer-card"]');
                if (!card) return { err: "no-card" };
                const cb = card.getBoundingClientRect();
                return { cardCx: +(cb.x + cb.width / 2).toFixed(1), mid: +svb.left.toFixed(1) + svb.width / 2 };
              }
              if (probeName === "numbersRightOfService") {
                const num = texts.find((x) => /^80$|^443$|^53$|^22$/.test(x.t));
                const svc = texts.find((x) => /^HTTP$|^HTTPS$|^DNS$|^SSH$/.test(x.t));
                if (!num || !svc) return { err: "no-row-labels", n: texts.map((x) => x.t).slice(0, 12) };
                return { numCx: +(num.b.x + num.b.width / 2).toFixed(1), svcCx: +(svc.b.x + svc.b.width / 2).toFixed(1) };
              }
              return { err: "unknown-probe" };
            }, probe);
            if (m.err) {
              expect(`L3 ${vp.width} ${pin.id}/${probe}: probe readable`, false, m.err);
            } else if (probe === "phoneRightOfServer") {
              expect(`L3 ${vp.width} ${pin.id}: client RIGHT of server (rtl start side)`, m.phoneCx > m.serverCx, `phone=${m.phoneCx} server=${m.serverCx}`);
            } else if (probe === "wideCardLeft") {
              expect(`L3 ${vp.width} ${pin.id}: offer card centred LEFT (rtl)`, m.cardCx < m.mid, `cardCx=${m.cardCx} mid=${m.mid.toFixed(1)}`);
            } else if (probe === "numbersRightOfService") {
              expect(`L3 ${vp.width} ${pin.id}: port number RIGHT of service (rtl)`, m.numCx > m.svcCx, `num=${m.numCx} svc=${m.svcCx}`);
            }
          } catch (e) {
            expect(`L3 ${vp.width} ${pin.id}/${probe}: page loads`, false, String(e).slice(0, 100));
          }
        }
      }
      await ctx.close();
    }

    if (process.env.RTL_ARROWS_OUT) {
      fs.mkdirSync(path.dirname(process.env.RTL_ARROWS_OUT), { recursive: true });
      fs.writeFileSync(process.env.RTL_ARROWS_OUT, JSON.stringify(census, null, 1));
    }
    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 && skipped === 0 ? "rtl-arrows: PASS" : failures === 0 ? `rtl-arrows: PASS (${skipped} skipped)` : `rtl-arrows: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
