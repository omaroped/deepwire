/*
 * FL63 w6d — D20 dns PHONE FIT (Director IM 10:32, Berlin): the D20
 * scene-2 dns slice (w0b, b47b423a) found on the 390 frames:
 *
 *   (a) step 2's THIRD chain row («٣ ما عنوانه؟» / "3 What is its
 *       address?") is cut by the stage card's bottom edge while the
 *       caption promises three cards;
 *   (b) step 3's referral target (the .com server card) is cut by the
 *       stage card's bottom edge;
 *   (c) the FL63 chain readout «٣ ← ٢ ← ١» (the questionsValue row,
 *       the D20 shot-list S2 acceptance line) is drawn on NO 390
 *       frame — it lives in the teaching panel below the narration
 *       card's visible band, so the readout is never in the pixels.
 *
 * The contract pinned here, over the REAL production pages
 * (standalone build, same policy as d18-fit), /ar|en/networking/dns
 * ?step=2 and ?step=3, at 390×844 AND 360×740, AR+EN:
 *
 *   L-DNS-F1 ROWS INSIDE THE STAGE (390, the D20 finding surface):
 *     every chain row ([data-dw-dns-row]) is fully inside the stage
 *     frame's visible band at rest (frame.scrollTop === 0): bottom
 *     ≤ frame bottom − 2 px AND top ≥ frame top. The stage card's
 *     bottom edge cuts nothing of the query chain.
 *
 *   L-DNS-F2 READOUT DRAWN: the chain readout ([data-dw-dns-readout])
 *     is drawn ON THE STAGE (inside the stage frame's svg) —
 *       at 390: fully inside the visible band (−2 px air);
 *       at 360: present in the drawn tree (the band there is
 *         chrome-bounded — 165–269 u of the composition — and the
 *         rows scroll inside the bounded frame per the disclosed
 *         d18-fit regime; presence is the grow-only pin, never a
 *         scroll-state pin);
 *     THREE digit nodes in ONE system per language (AR Arabic-Indic
 *     built from code points via qNum, EN Western) in the accepted
 *     reading geometry: the AR visual order is ٣ ← ٢ ← ١ — ١ RIGHTMOST
 *     (the RTL reading start, arrows pointing the reading direction,
 *     the r2-pinned bidi convention); EN reads 1 → 2 → 3 leftmost-first.
 *
 *   L-DNS-F3 REFERRAL INSIDE THE STAGE (390): the referral's target
 *     node ([data-dw-dns-tld]) is fully inside the visible band
 *     (−2 px air) — the .com server card is never cut.
 *
 *   L-DNS-F4 RETURN PILL AIR (390, the w6d follow-up slice — the
 *     Director 16:20 acceptance carried my own two disclosed
 *     findings back as the next order): the s4 return pill
 *     ([data-dw-dns-return], the 93.184.216.34 chip) is fully
 *     inside the visible band with ≥ 4 px air below it — the
 *     accepted 90beb91a frames showed ~1 px (EN), a touch class.
 *
 *   L-DNS-F5 TTL CHIP AIR (390): the s5 TTL chip ([data-dw-dns-ttl],
 *     "TTL 3600s") is fully inside the visible band with ≥ 4 px air
 *     below it — the accepted frames showed it CUT by ~2 px (EN).
 *
 * Air floor 2 px: the r3 steppers precedent (the 2 px authored gap
 * reads as a touch; 3.6 px was RED there — here the floor is the
 * assert's own, stated, not inherited). Floor 4 px for F4/F5: the
 * Director's floor for this slice ("≥ 4 px air rows for both"),
 * born from the two disclosed findings themselves.
 *
 * Born RED (2026-11-02, on the marker-only tree): rows 2–3 and the
 * tld node cross the band at 390 (AR and EN), and the stage readout
 * does not exist — law-red.txt. The fix re-tiers the step-2 stage
 * (readout top line → hub → labels → re-pitched rows) and compresses
 * the step-3 referral chain — law-green.txt.
 *
 * F4/F5 born RED (2026-11-02, marker-only tree, pre-fix geometry):
 * the EN 390 band is 424 px (434.6 u at the 0.350 px/u rig scale) —
 * the s4 return pill bottoms at 423.1 px (0.9 px air) and the s5 TTL
 * chip's probe box at 429.4 px (cut 5.4 px; the frame-read disclosure
 * said ~2 px — the <g> union incl. the chip rect is the exact
 * instrument) — law-red-s4s5.txt (AR + all 360 presence rows PASS:
 * the EN band is the binding one). The fix lifts the whole s4 stack
 * 12 u (all internal gaps preserved; pill bottom 420 u = 5.1 px air)
 * and the s5 TTL chip 32 u (bottom 418 u = 5.8 px air) —
 * law-green-s4s5.txt.
 *
 * Sharding: DNS_FIT_ONLY=steps2,steps3,steps4,steps5 ·
 * DNS_FIT_LOCALES=ar,en · DNS_FIT_VPS=390,360 · AUDIT_BASE_URL
 * attaches to a running server.
 *
 * Run: bun tests/ci/dns-phone-fit.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const AIR = 2; /* px of air below the stage band's cut line (F1–F3) */
const AIR4 = 4; /* px floor for the F4/F5 rows — the Director's floor for this slice */

const LOCALES = (process.env.DNS_FIT_LOCALES || "ar,en").split(",");
const VPS = (process.env.DNS_FIT_VPS || "390,360").split(",").map((s) => (s === "390" ? { w: 390, h: 844 } : { w: 360, h: 740 }));
const STEPS = (process.env.DNS_FIT_ONLY || "steps2,steps3,steps4,steps5").split(",").map((s) => Number(s.replace("steps", "")));

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ dns-phone-fit browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    console.log("⊘ standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const redRows = [];

    const MEASURE = () => {
      const frame = document.querySelector(".dw-stage-frame");
      if (!frame) return { missing: true };
      /* the readout must live INSIDE the stage frame's drawn tree */
      const readout = frame.querySelector("[data-dw-dns-readout]");
      const rows = [...frame.querySelectorAll("[data-dw-dns-row]")];
      const tld = frame.querySelector("[data-dw-dns-tld]");
      const ret = frame.querySelector("[data-dw-dns-return]");
      const ttl = frame.querySelector("[data-dw-dns-ttl]");
      const fr = frame.getBoundingClientRect();
      const boxOf = (el) => {
        const r = el.getBoundingClientRect();
        return { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1), r: +r.right.toFixed(1) };
      };
      const digits = readout
        ? [...readout.querySelectorAll("text")].map((t) => {
            const r = t.getBoundingClientRect();
            return { txt: (t.textContent || "").trim(), cx: +(r.left + r.width / 2).toFixed(1), t: +r.top.toFixed(1), b: +r.bottom.toFixed(1) };
          })
        : [];
      return {
        missing: false,
        scrollTop: frame.scrollTop,
        frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1) },
        rows: rows.map((g) => ({ n: g.getAttribute("data-dw-dns-row"), box: boxOf(g) })),
        tld: tld ? boxOf(tld) : null,
        ret: ret ? boxOf(ret) : null,
        ttl: ttl ? boxOf(ttl) : null,
        readout: readout ? { box: boxOf(readout), digits } : null,
      };
    };

    for (const lang of LOCALES) {
      for (const vp of VPS) {
        for (const step of STEPS) {
          const cell = `${lang}-${vp.w}x${vp.h}-s${step}`;
          const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
          await ctx.addInitScript(SEED);
          const page = await ctx.newPage();
          try {
            await page.goto(`${BASE}/${lang}/networking/dns?step=${step}`, { waitUntil: "load", timeout: 60000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
            await page.waitForSelector(".dw-stage-frame [data-dw-dns-row], .dw-stage-frame [data-dw-dns-tld], .dw-stage-frame [data-dw-dns-return], .dw-stage-frame [data-dw-dns-ttl]", { timeout: 30000 });
            /* read 1 warms the layout (entrance delays ≤ 0.62 s); the
               verdict is the SECOND read — the d18-fit idiom */
            await page.waitForTimeout(2400);
            await page.evaluate(MEASURE);
            await page.waitForTimeout(600);
            const m = await page.evaluate(MEASURE);
            if (m.missing) {
              failures++;
              redRows.push(`${cell}: the stage frame is missing`);
              await ctx.close();
              continue;
            }

            /* ---- F1 rows inside the band (390) / drawn (360) ---- */
            if (vp.w === 390) {
              expect(`${cell}: the frame is at rest (scrollTop 0)`, m.scrollTop === 0, `scrollTop=${m.scrollTop}`);
              for (const r of m.rows) {
                const ok = r.box.b <= m.frame.b - AIR && r.box.t >= m.frame.t;
                expect(`${cell}: chain row ${r.n} fits the stage band (−${AIR} px air)`, ok,
                  `bottom ${r.box.b} vs band ${m.frame.b}`);
                if (!ok) redRows.push(`${cell}: row ${r.n} bottom ${r.box.b} crosses band ${m.frame.b}`);
              }
            } else {
              expect(`${cell}: the chain rows are drawn in the stage tree`, step !== 2 || m.rows.length === 3, `rows=${m.rows.length}`);
              if (step === 2 && m.rows.length !== 3) redRows.push(`${cell}: rows drawn ${m.rows.length} ≠ 3`);
            }

            /* ---- F2 the readout drawn on the stage (step 2's teaching
               line — the D20 shot-list S2 acceptance; step 3 draws the
               referral chain, no readout) ---- */
            if (step === 2) {
            const ro = m.readout;
            const roExists = !!ro && ro.digits.length === 3;
            expect(`${cell}: the chain readout is drawn ON THE STAGE (3 digit nodes)`, roExists,
              ro ? `digits=${ro.digits.length}` : "readout missing");
            if (!roExists) redRows.push(`${cell}: the stage readout is ${ro ? `drawn with ${ro.digits.length} digits` : "missing"}`);
            if (roExists) {
              const isAR = lang === "ar";
              const an = /^[\u0660-\u0669]+$/;
              const west = /^[0-9]+$/;
              const sysOk = ro.digits.every((d) => (isAR ? an.test(d.txt) : west.test(d.txt)));
              expect(`${cell}: the readout digits are ONE system (${isAR ? "Arabic-Indic" : "Western"})`, sysOk,
                ro.digits.map((d) => d.txt).join(","));
              if (!sysOk) redRows.push(`${cell}: readout digit system ${ro.digits.map((d) => d.txt).join(",")}`);
              /* the accepted reading geometry: AR ١ RIGHTMOST (the RTL
                 reading start) — visual left→right ٣ ٢ ١; EN 1 leftmost */
              const [a, b, c] = ro.digits.slice().sort((x, y) => x.cx - y.cx);
              const orderOk = isAR ? (a.txt === "\u0663" && b.txt === "\u0662" && c.txt === "\u0661") : (a.txt === "1" && b.txt === "2" && c.txt === "3");
              expect(`${cell}: the readout reads ${isAR ? "٣ ← ٢ ← ١ (١ rightmost)" : "1 → 2 → 3 (1 leftmost)"}`, orderOk,
                ro.digits.map((d) => `${d.txt}@${d.cx}`).join(" "));
              if (!orderOk) redRows.push(`${cell}: readout visual order ${ro.digits.map((d) => d.txt).join(",")}`);
              if (vp.w === 390) {
                const vis = ro.box.b <= m.frame.b - AIR && ro.box.t >= m.frame.t;
                expect(`${cell}: the readout sits inside the visible band (−${AIR} px air)`, vis,
                  `bottom ${ro.box.b} vs band ${m.frame.b}`);
                if (!vis) redRows.push(`${cell}: readout bottom ${ro.box.b} crosses band ${m.frame.b}`);
              }
            }
            }

            /* ---- F4 the return pill ≥ 4 px air (390) / drawn (360) ---- */
            if (step === 4) {
              if (vp.w === 390) {
                const ok = m.ret && m.ret.b <= m.frame.b - AIR4 && m.ret.t >= m.frame.t;
                expect(`${cell}: the return pill fits the stage band (−${AIR4} px air)`, ok,
                  m.ret ? `bottom ${m.ret.b} vs band ${m.frame.b}` : "return node missing");
                if (!ok) redRows.push(`${cell}: return-pill bottom ${m.ret ? m.ret.b : "none"} vs band ${m.frame.b}`);
              } else {
                expect(`${cell}: the return pill is drawn in the stage tree`, !!m.ret, "return node missing");
                if (!m.ret) redRows.push(`${cell}: the return node is missing`);
              }
            }

            /* ---- F5 the TTL chip ≥ 4 px air (390) / drawn (360) ---- */
            if (step === 5) {
              if (vp.w === 390) {
                const ok = m.ttl && m.ttl.b <= m.frame.b - AIR4 && m.ttl.t >= m.frame.t;
                expect(`${cell}: the TTL chip fits the stage band (−${AIR4} px air)`, ok,
                  m.ttl ? `bottom ${m.ttl.b} vs band ${m.frame.b}` : "ttl node missing");
                if (!ok) redRows.push(`${cell}: ttl-chip bottom ${m.ttl ? m.ttl.b : "none"} vs band ${m.frame.b}`);
              } else {
                expect(`${cell}: the TTL chip is drawn in the stage tree`, !!m.ttl, "ttl node missing");
                if (!m.ttl) redRows.push(`${cell}: the ttl node is missing`);
              }
            }

            /* ---- F3 the referral target inside the band (390) ---- */
            if (step === 3) {
              if (vp.w === 390) {
                const ok = m.tld && m.tld.b <= m.frame.b - AIR && m.tld.t >= m.frame.t;
                expect(`${cell}: the referral target (.com server) fits the stage band (−${AIR} px air)`, ok,
                  m.tld ? `bottom ${m.tld.b} vs band ${m.frame.b}` : "tld node missing");
                if (!ok) redRows.push(`${cell}: tld bottom ${m.tld ? m.tld.b : "none"} crosses band ${m.frame.b}`);
              } else {
                expect(`${cell}: the referral target is drawn in the stage tree`, !!m.tld, "tld node missing");
                if (!m.tld) redRows.push(`${cell}: the tld node is missing`);
              }
            }
          } catch (e) {
            failures++;
            redRows.push(`${cell}: ${String(e).slice(0, 120)}`);
            console.log(`✗ ${cell}: ${String(e).slice(0, 120)}`);
          }
          await ctx.close();
        }
      }
    }

    const tag = process.env.DNS_FIT_TAG || "run";
    const outDir = path.join(repo, "docs", "evidence", "D", "FL63", "dns-fit");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, `law-${tag}.txt`), `# dns-phone-fit ${tag} — ${new Date().toISOString()}\nlocales: ${LOCALES.join("+")} vps: ${VPS.map((v) => v.w).join("/")} steps: ${STEPS.join("/")}\nfailures: ${failures}\n${redRows.join("\n")}\n`);
    console.log(`\nfailures: ${failures} (law-${tag}.txt written)`);
  }
  await browser.close();
  if (server.stop) await server.stop();
}
process.exit(failures > 0 ? 1 : 0);
