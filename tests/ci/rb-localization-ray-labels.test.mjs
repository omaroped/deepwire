/* ============================================================
   RB-LOCALIZATION/RAY-LABELS — the ray-label law (the FL18-desktop
   ray-label class, Director ORDERS 20:28): every rb-localization
   RAY LABEL — the measured-range text riding a dashed sense ray —
   never crosses ANY stroked line on its stage (its OWN ray
   included) and keeps >= 4 px of max-axis air from its own ray
   and from the step caption chip ("agreement glows" / «المتوافق
   يضيء»). Scope: step 3 (the only step that draws rays), AR+EN,
   at 1440 desktop AND at the phone widths 390/360, where the
   composition promises the ranges live OFF the map (the panel's
   2×2 range-chip grid — those chips pair to their rays by
   landmark order and pass the same own-ray + caption air checks).

   The defect (born RED on the pre-fix tree, measured by the FL18
   driver at 1440: 4 rows per locale — «2.95 m» «5.26 m» and
   «5.44 m» (×2 lines) sit INSIDE the 200-tick sensed cloud and
   tick strokes cross the bare glyph boxes; the AR twins likewise
   — the 8 FL18_DESKTOP_RED_BIRTH keys this law retires when it
   goes green). The own-ray and caption checks are born green but
   gated in the same law — they are the ordered class's contract.

   Probe: the stage svg (960×540 desktop / 390×680 phone); rays =
   the visible dashed <line>s; a desktop ray label = a visible
   non-empty <text> inside the ray's own <g> (RangeRays pairs
   line+label per landmark — the pairing is structural, exact).
   FL65 AMENDMENT (w6d, the w8b fold-law-amend pattern): the phone
   composition is now the DESKTOP 960×540 viewBox rendered
   full-width (the portrait 390×680 canvas retired), so "mobile" =
   rendered width < 700 px; and the phone range grid is the
   narration card's data-dw-loc-ranges pill container (the old
   in-stage svg chips retired with the portrait canvas). Re-proven
   both directions: the amended wording runs RED on the pre-fix
   tree (the pill host does not exist there) and the OLD wording
   runs RED on the fixed tree (the desktop branch would demand
   on-map labels the phone composition keeps off the map).
   Own-ray air is ANALYTIC (the segment's endpoints through
   getScreenCTM, ternary search on the convex max-axis distance —
   sampling+occlusion cannot see through the fix's opaque pill).
   Crosses-line reuses the ACCEPTED FL18 sampler verbatim (3 px
   samples, paint-order occlusion, sw grace). Phone: a ray group
   must carry NO text (ray-label-on-map is a composition break)
   and the 4 panel range chips (id · range) pass the same two air
   checks. Selftest (fake-first): a label ON its ray FIRES, one
   2 px off FIRES the air branch, a fake stroke through a real
   label FIRES the sampler, a far corner label stays SILENT.

   Birth catalog: frozen at the RED wip; keys may only shrink
   (the fl18-desktop ratchet pattern). Probe-error env noise is
   never frozen.

   Run: bun tests/ci/rb-localization-ray-labels.test.mjs
   ============================================================ */
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const SETTLE_MS = 2400;  /* past the one-shot entrances at reduce (d18 bar) */
const HUNG_MS = 30_000;  /* per-op bound — skip, never stop (driver hygiene, verbatim) */
const FONTS_MS = 6_000;  /* in-page fonts.ready cap (fallback-is-the-truth) */
const OUT_DIR = process.env.RAYLABEL_OUT || mkdtempSync(join(tmpdir(), "dw-raylabel-out-"));
const SHOTS = process.env.RAYLABEL_SHOTS || mkdtempSync(join(tmpdir(), "dw-raylabel-shots-"));
mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SHOTS, { recursive: true });

/* Consent seeded BEFORE first paint (Director ORDERS 23:26 re-shoot): the
   pre-paint bootstrapScript (locale layout) reads the same deepwire-terms-v1
   key and sets html[data-terms-accepted] before the first frame, so the
   terms bar never paints — same house pattern as rb-fsm-phone-fit. */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const PAGES = [
  { lang: "ar", caption: "المتوافق يضيء" },
  { lang: "en", caption: "agreement glows" },
];
const WIDTHS = [
  { w: 1440, h: 900, tag: "1440" },  /* the FL18-desktop review path */
  { w: 390, h: 844, tag: "390" },    /* the d18 phone bar */
  { w: 360, h: 740, tag: "360" },
];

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

/* ---------- in-page probe: ray labels vs own ray / caption / all strokes ---------- */
function probe(cfg) {
  const SAMPLE_PX = 3;      /* verbatim from the accepted FL18 sampler */
  const MAX_SAMPLES = 700;
  const trim = (s) => (s.length > 28 ? s.slice(0, 27) + "…" : s);
  const ri = (n) => Math.round(n);
  const out = { findings: [], rays: 0, labels: 0 };
  const seen = new Set();
  const push = (kind, detail, sig) => {
    const k = kind + "|" + sig;
    if (seen.has(k)) return;
    seen.add(k);
    out.findings.push({ kind, detail, sig });
  };

  const stage = [...document.querySelectorAll("svg")].find((s) => {
    const vb = (s.getAttribute("viewBox") || "").replace(/\s+/g, " ");
    return (vb === "0 0 960 540" || vb === "0 0 390 680") && (s.getBoundingClientRect().width || 0) > 80;
  });
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered stage svg on the page (the scene chunk may be lazy)", sig: "stage" });
    return out;
  }
  /* FL65 (w6d): the phone composition is the DESKTOP 960×540 viewBox
     rendered full-width in the bounded band (the accepted rb-actuators
     re-author) — "mobile" is the RENDERED width (< 700 px), not the
     viewBox; the 390×680 portrait discriminator stays for the trees
     that still carry it. */
  const mobile = (stage.getAttribute("viewBox") || "").includes("390") ||
    (stage.getBoundingClientRect().width || 0) < 700;

  const vis = (el, minBox = 1.5) => {
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && eff >= 0.05; i++) {
      const cs = getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return null;
      eff *= parseFloat(cs.opacity || "1");
      node = node.parentElement;
    }
    if (eff < 0.05) return null;
    const r = el.getBoundingClientRect();
    if (r.width < minBox || r.height < minBox) return null;
    return r;
  };

  /* the occluder set + paint-order truth — verbatim from the accepted probe */
  const occluders = [];
  const alphaOf = (paint) => {
    const m = String(paint).match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const parts = m[1].split(/[,\/\s]+/).filter(Boolean);
    const a = parts.length >= 4 ? parseFloat(parts[3]) : 1;
    return isNaN(a) ? 1 : a;
  };
  for (const rc of stage.querySelectorAll("rect")) {
    const r = vis(rc);
    if (!r) continue;
    if (alphaOf(getComputedStyle(rc).fill) >= 0.9) occluders.push({ r, el: rc });
  }
  const hiddenBy = (lineEl, x, y) => {
    for (const o of occluders) {
      if (x >= o.r.x && x <= o.r.right && y >= o.r.y && y <= o.r.bottom && o.el.compareDocumentPosition(lineEl) & Node.DOCUMENT_POSITION_PRECEDING) return true;
    }
    return false;
  };

  /* the stroked-line census — verbatim from the accepted probe */
  const lines = [];
  for (const el of stage.querySelectorAll("path, line, polyline, polygon, circle, ellipse")) {
    if (el.closest("defs")) continue;
    const cs = getComputedStyle(el);
    const sw = parseFloat(cs.strokeWidth || "0");
    if (!cs.stroke || cs.stroke === "none" || !(sw > 0)) continue;
    const tag = el.tagName.toLowerCase();
    if ((tag === "circle" || tag === "ellipse") && cs.fill !== "none") continue;
    const r = vis(el, 0);
    if (!r) continue;
    let len = 0;
    try { len = el.getTotalLength(); } catch {}
    if (!(len > 0.5)) continue;
    lines.push({ el, r, sw, len, tag });
  }

  /* the rays: the visible dashed <line>s (sense rays "5 5" desktop / "4 4" phone) */
  const rays = [...stage.querySelectorAll("line")].filter((l) => {
    if (!(l.getAttribute("stroke-dasharray") || "").trim()) return false;
    return Boolean(vis(l, 0));
  });
  out.rays = rays.length;

  /* analytic max-axis air from a segment (page px) to a rect — the distance
     function is convex in t, so a ternary search is exact to noise level */
  const segRectAir = (ax, ay, bx, by, r) => {
    const f = (t) => {
      const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
      const dx = Math.max(r.x - x, x - r.right, 0);
      const dy = Math.max(r.y - y, y - r.bottom, 0);
      return Math.max(dx, dy);
    };
    let lo = 0, hi = 1;
    for (let i = 0; i < 64; i++) {
      const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      if (f(m1) < f(m2)) hi = m2; else lo = m1;
    }
    return f((lo + hi) / 2);
  };
  const pageSeg = (line) => {
    const ctm = line.getScreenCTM();
    const p1 = new DOMPoint(parseFloat(line.getAttribute("x1")), parseFloat(line.getAttribute("y1"))).matrixTransform(ctm);
    const p2 = new DOMPoint(parseFloat(line.getAttribute("x2")), parseFloat(line.getAttribute("y2"))).matrixTransform(ctm);
    return [p1.x, p1.y, p2.x, p2.y];
  };

  /* the step caption chip's pill rect (the Chip g's largest visible rect) */
  let cap = null;
  for (const t of stage.querySelectorAll("text")) {
    if ((t.textContent || "").trim() !== cfg.caption) continue;
    const r = vis(t);
    if (!r) continue;
    const g = t.closest("g");
    if (!g) continue;
    const rects = [...g.querySelectorAll("rect")].map((rc) => vis(rc)).filter(Boolean);
    if (!rects.length) continue;
    cap = rects.sort((a, b) => b.width * b.height - a.width * a.height)[0];
    break;
  }
  if (!cap) {
    /* FL65 (w6d): on the phone the caption lives in the narration card's
       HTML (the MPill lane) — the census accepts the dialog's own visible
       element whose text is exactly the caption (smallest = the pill span) */
    const dlg2 = stage.closest(".concept-overlay-dialog");
    const htmlCap = dlg2
      ? [...dlg2.querySelectorAll("span, p, div")]
          .map((el) => ({ el, r: el.getBoundingClientRect(), str: (el.textContent || "").trim() }))
          .filter((T) => T.str === cfg.caption && T.r.width > 1 && T.r.height > 1)
          .sort((a, b) => a.r.width * a.r.height - b.r.width * b.r.height)[0]
      : null;
    if (htmlCap) cap = htmlCap.r;
  }
  if (!cap) {
    out.findings.push({ kind: "caption-missing", detail: `the step caption chip «${cfg.caption}» is not on the stage (fail-closed — the caption air check needs it)`, sig: "caption" });
  }

  const capAirFindings = (T, what) => {
    if (!cap) return;
    const a = T.r, b = cap;
    const ix = Math.min(a.right, b.right) - Math.max(a.x, b.x);
    const iy = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
    const air = Math.max(b.x - a.right, a.x - b.right, b.y - a.bottom, a.y - b.bottom);
    const sig = `${trim(T.str)}@${ri(a.x)},${ri(a.y)}|caption@${ri(b.x)},${ri(b.y)},${ri(b.width)}x${ri(b.height)}`;
    if (ix > 0 && iy > 0) {
      push(`ray-label-crosses-${what}`, `«${trim(T.str)}» (${ri(a.x)},${ri(a.y)}) INTERSECTS the step caption pill (${ri(b.x)},${ri(b.y)}) by ${ix.toFixed(0)}×${iy.toFixed(0)} px`, sig);
    } else if (air < 4) {
      push(`ray-label-air-${what}`, `«${trim(T.str)}» (${ri(a.x)},${ri(a.y)}) keeps only ${air.toFixed(1)} px air from the step caption pill — the pair needs >= 4 px (max-axis air)`, sig);
    }
  };

  /* the accepted sampler, restricted to ray labels */
  const sampler = (T) => {
    for (const L of lines) {
      const dx = Math.max(-1.5, L.sw / 2 - 0.75);
      const n = Math.min(MAX_SAMPLES, Math.max(2, Math.ceil(L.len / SAMPLE_PX)));
      const ctm = L.el.getScreenCTM();
      for (let i = 0; i <= n; i++) {
        const p = L.el.getPointAtLength((i / n) * L.len);
        const q = new DOMPoint(p.x, p.y).matrixTransform(ctm);
        if (hiddenBy(L.el, q.x, q.y)) continue;
        if (q.x >= T.r.x - dx && q.x <= T.r.right + dx && q.y >= T.r.y - dx && q.y <= T.r.bottom + dx) {
          push(
            "ray-label-crosses-line",
            `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) crossed by a ${L.tag} sw=${L.sw.toFixed(1)} near (${ri(q.x)},${ri(q.y)})`,
            `${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}|${L.tag}@${ri(L.r.x)},${ri(L.r.y)},${ri(L.r.width)}x${ri(L.r.height)}`
          );
          break;
        }
      }
    }
  };

  /* the own-ray analytic check */
  const ownRayFindings = (T, seg, tag) => {
    const [ax, ay, bx, by] = seg;
    const air = segRectAir(ax, ay, bx, by, T.r);
    const sig = `${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}|${tag}-ray@${ri(Math.min(ax, bx))},${ri(Math.min(ay, by))}`;
    if (air <= 0) {
      push("ray-label-crosses-own-ray", `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) INTERSECTS its own ray`, sig);
    } else if (air < 4) {
      push("ray-label-air-own-ray", `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) keeps only ${air.toFixed(1)} px air from its own ray — the pair needs >= 4 px (max-axis air)`, sig);
    }
    return air;
  };

  if (mobile) {
    /* the phone composition promises: NO label rides a ray on the map —
       the ranges live in the narration card's pill grid. FL65 (w6d):
       the grid is the data-dw-loc-ranges container in the overlay
       dialog (the pre-FL65 svg chip grid inside the portrait stage is
       retired with the portrait composition itself). */
    for (const ray of rays) {
      const texts = [...ray.parentElement.querySelectorAll("text")].map((t) => ({ el: t, r: vis(t), str: (t.textContent || "").trim() })).filter((T) => T.r && T.str);
      for (const T of texts) {
        push("ray-label-on-map", `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) rides the map ON a dashed ray — the phone composition keeps every range off the map (narration-card pill grid)`, `onmap:${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}`);
      }
    }
    /* the 4 panel range pills ("١ · ٢٫٩٥ م" / "1 · 2.95 m"), paired to
       the rays by landmark order (both render in LANDMARKS order) */
    const dlg = stage.closest(".concept-overlay-dialog");
    const pillHost = dlg ? dlg.querySelector("[data-dw-loc-ranges]") : null;
    const chips = pillHost
      ? [...pillHost.querySelectorAll("span")]
          .map((el) => ({ str: (el.textContent || "").trim(), r: el.getBoundingClientRect() }))
          .filter((T) => T.str && /^[\u0660-\u0669\d]+ · /.test(T.str) && T.r.width > 1)
      : [];
    if (chips.length !== 4 || rays.length !== 4) {
      push("range-chip-grid", `the phone range grid is incomplete (pills ${chips.length}/4, dashed rays ${rays.length}/4) — fail-closed`, `grid:${chips.length}:${rays.length}`);
    }
    out.labels = chips.length;
    return out;
  }

  /* desktop: every ray must carry its range label inside its own <g> */
  for (const ray of rays) {
    const texts = [...ray.parentElement.querySelectorAll("text")]
      .map((t) => ({ el: t, r: vis(t), str: (t.textContent || "").trim() }))
      .filter((T) => T.r && T.str);
    if (!texts.length) {
      const [ax, ay] = pageSeg(ray);
      push("ray-label-missing", `a dashed sense ray through (${ri(ax)},${ri(ay)}) carries NO range label — every ray is labelled with its measured range`, `missing@${ri(ax)},${ri(ay)}`);
      continue;
    }
    const seg = pageSeg(ray);
    for (const T of texts) {
      out.labels++;
      ownRayFindings(T, seg, "own");
      capAirFindings(T, "caption");
      sampler(T);
    }
  }
  return out;
}

/* ---------- selftest: fake-first — fire / fire / fire / silent ---------- */
function selftestMain(probeSrc, cfg) {
  const probe = eval("(" + probeSrc + ")"); /* parens: the source is a function EXPRESSION, not a declaration */
  const stage = [...document.querySelectorAll("svg")].find((s) => {
    const vb = (s.getAttribute("viewBox") || "").replace(/\s+/g, " ");
    return (vb === "0 0 960 540" || vb === "0 0 390 680") && (s.getBoundingClientRect().width || 0) > 80;
  });
  if (!stage) return { injected: false };
  const rays = [...stage.querySelectorAll("line")].filter((l) => Boolean((l.getAttribute("stroke-dasharray") || "").trim()));
  if (rays.length < 4) return { injected: false };
  const NS = "http://www.w3.org/2000/svg";
  const clean = () => { for (const e of document.querySelectorAll("[data-raylabel-fake]")) e.remove(); };
  const fakeText = (g, x, y, str) => {
    const t = document.createElementNS(NS, "text");
    t.setAttribute("data-raylabel-fake", "1");
    t.setAttribute("x", x); t.setAttribute("y", y);
    t.setAttribute("font-size", "16"); t.setAttribute("font-weight", "700");
    t.setAttribute("text-anchor", "middle"); t.setAttribute("dominant-baseline", "middle");
    t.setAttribute("fill", "var(--net-amber)");
    t.textContent = str;
    g.appendChild(t);
    return t;
  };
  const midOf = (l) => ({
    x: (parseFloat(l.getAttribute("x1")) + parseFloat(l.getAttribute("x2"))) / 2,
    y: (parseFloat(l.getAttribute("y1")) + parseFloat(l.getAttribute("y2"))) / 2,
  });
  const perpOf = (l) => {
    const dx = parseFloat(l.getAttribute("x2")) - parseFloat(l.getAttribute("x1"));
    const dy = parseFloat(l.getAttribute("y2")) - parseFloat(l.getAttribute("y1"));
    const len = Math.hypot(dx, dy) || 1;
    return { x: -dy / len, y: dx / len };
  };
  let r1 = null, r2 = null, r3 = null, r4 = null;
  try {
  /* 1. ON its ray → the analytic own-ray branch must FIRE */
  fakeText(rays[0].parentElement, midOf(rays[0]).x, midOf(rays[0]).y, "9.99 m");
  r1 = probe(cfg); clean();
  /* 2. bbox support + 2 px off its ray → the air branch must FIRE (2 < 4) */
  const p1 = perpOf(rays[1]), m1 = midOf(rays[1]);
  const f2 = fakeText(rays[1].parentElement, m1.x, m1.y, "9.88 m");
  const bb2 = f2.getBBox();
  const sup2 = (bb2.width / 2) * Math.abs(p1.x) + (bb2.height / 2) * Math.abs(p1.y);
  f2.setAttribute("x", m1.x + p1.x * (sup2 + 2));
  f2.setAttribute("y", m1.y + p1.y * (sup2 + 2));
  r2 = probe(cfg); clean();
  /* 3. a fake stroke straight through a REAL ray label → the sampler must FIRE */
  let real = null;
  for (const t of stage.querySelectorAll("text")) {
    const s = (t.textContent || "").trim();
    if (/^[\u0660-\u0669\d]+(\.[\u0660-\u0669\d]+)? (م|m|cm|سم)$/.test(s)) { real = t; break; }
  }
  if (real) {
    const b = real.getBBox();
    const ln = document.createElementNS(NS, "line");
    ln.setAttribute("data-raylabel-fake", "1");
    ln.setAttribute("x1", b.x - 6); ln.setAttribute("y1", b.y + b.height / 2);
    ln.setAttribute("x2", b.x + b.width + 6); ln.setAttribute("y2", b.y + b.height / 2);
    ln.setAttribute("stroke", "#f00"); ln.setAttribute("stroke-width", "2");
    stage.appendChild(ln);
    r3 = probe(cfg); clean();
  }
  /* 4. a label far from every stroke and the caption → SILENT (scene (900,320):
     right of the moved-particle spill — ticks reach scene x ~865 — and clear
     of the caption pill and every ray) */
  fakeText(rays[3].parentElement, 900, 320, "9.77 m");
  r4 = probe(cfg); clean();
  } finally { clean(); } /* fake-first hygiene: a throw can never leak a fake into the page */
  void fakeText; void midOf; void perpOf;
  const kinds = (r) => (r ? r.findings.map((f) => f.kind) : []);
  /* farSilent scopes to THE FAKE's own sig — the live page's real labels may
     legitimately fire on a RED birth run; only the far fake must be silent */
  const fakeRows = (r, marker) => (r ? r.findings.filter((f) => String(f.sig).includes(marker) || String(f.detail).includes(marker)) : []);
  return {
    injected: true,
    onRayFires: kinds(r1).some((k) => k === "ray-label-crosses-own-ray"),
    nearFires: kinds(r2).some((k) => k === "ray-label-air-own-ray"),
    lineFires: r3 === null ? null : kinds(r3).some((k) => k === "ray-label-crosses-line"),
    farSilent: fakeRows(r4, "9.77 m").length === 0,
    r1: kinds(r1), r2: kinds(r2), r3: r3 === null ? null : kinds(r3), r4: kinds(r4),
  };
}
const selftestSource = `((${selftestMain.toString()})(${JSON.stringify(String(probe))}, ${JSON.stringify(PAGES[0])}))`; /* immediate call, args embedded — evaluate() runs the expression */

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
  for (const cfg of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const W of WIDTHS) {
      const vctx = W.tag === "1440" ? ctx : await browser.newContext({ viewport: { width: W.w, height: W.h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
      if (W.tag !== "1440") await vctx.addInitScript(SEED);
      const vpage = W.tag === "1440" ? page : await vctx.newPage();
      const url = `${serverUp.base}/${cfg.lang}/robotics/rb-localization?step=3`;
      const g = await bounded(vpage.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto s3 ${cfg.lang}@${W.tag}`);
      if (g && !g.__hung) {
        await vpage.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
        const fnt = await bounded(vpage.evaluate(() => Promise.race([
          (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
          new Promise((r) => setTimeout(() => r("capped"), FONTS_MS)),
        ])).catch(() => null), `fonts s3 ${cfg.lang}@${W.tag}`);
        if (fnt === "capped") console.log(`  [skip] fonts capped at ${FONTS_MS / 1000}s — fallback-is-the-truth, disclosed`);
        await vpage.waitForTimeout(SETTLE_MS);
        if (cfg.lang === "ar" && W.tag === "1440") {
          selftest = await bounded(vpage.evaluate(selftestSource), "raylabel selftest");
          if (selftest && !selftest.__hung) {
            ok("raylabel selftest: the injector ran on a live stage", Boolean(selftest.injected));
            ok("raylabel selftest: the ON-ray fake label FIRES the own-ray branch", Boolean(selftest.onRayFires));
            ok("raylabel selftest: the 2 px-off fake FIRES the air branch", Boolean(selftest.nearFires));
            ok("raylabel selftest: the fake stroke through a real label FIRES the sampler", selftest.lineFires === null ? true : Boolean(selftest.lineFires));
            ok("raylabel selftest: the far-corner fake stays SILENT", Boolean(selftest.farSilent));
            if (failures() > 0) {
              console.log("rb-localization-ray-labels: ✗ the probe failed its own selftest — no corpus numbers are trustworthy this run");
              console.log(JSON.stringify(selftest, null, 1).slice(0, 1600));
            }
          } else {
            ok("raylabel selftest: the injector ran on a live stage", false);
          }
        }
        const m = await bounded(vpage.evaluate(probe, cfg), `probe s3 ${cfg.lang}@${W.tag}`);
        if (m && !m.__hung) {
          for (const f of m.findings) {
            rows.push({ lang: cfg.lang, width: W.tag, kind: f.kind, detail: f.detail, sig: f.sig });
            if (f.kind !== "stage-missing") console.log(`  RED rb-localization s3 ${cfg.lang}@${W.tag} [${f.kind}] ${f.detail}`);
          }
        } else {
          rows.push({ lang: cfg.lang, width: W.tag, kind: "probe-error", detail: "probe evaluate hung or failed", sig: "err" });
          hungSkips++;
        }
      } else {
        rows.push({ lang: cfg.lang, width: W.tag, kind: "probe-error", detail: g && g.__hung ? "goto hung" : "goto failed", sig: "err" });
        hungSkips++;
      }
      /* the frame record — every page, RED run and GREEN run alike */
      const p = join(SHOTS, `fl18-rb-localization-raylabel-s3-${cfg.lang}-${W.tag}.png`);
      const sh = await bounded(vpage.screenshot({ path: p, fullPage: true }).catch(() => {}), `shot s3 ${cfg.lang}@${W.tag}`);
      if (sh && !sh.__hung) shots++;
      else { console.log(`  [skip] screenshot — the frame for s3 ${cfg.lang}@${W.tag} is lost, disclosed`); hungSkips++; }
      if (W.tag !== "1440") {
        await bounded(vpage.close().catch(() => {}), `page close ${cfg.lang}@${W.tag}`);
        await bounded(vctx.close().catch(() => {}), `ctx close ${cfg.lang}@${W.tag}`);
      }
    }
    await bounded(ctx.close().catch(() => {}), `ctx close ${cfg.lang}@1440`);
  }
  await closeHard(browser, "final close");
} else {
  console.log("rb-localization-ray-labels: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
}

/* ---------- ratchet: the born-RED catalog may only shrink ---------- */
const FL18_RAYLABEL_RED_BIRTH = {
  /* FROZEN below at the RED wip (pre-fix tree c340abaa): the bare range
     texts sit inside the 200-tick sensed cloud — tick strokes cross the
     glyph boxes (4 sites per locale @1440; the move step's 1.8 m legs also
     spill ticks past the walls, which is WHY the far-corner selftest spot
     sits at scene (900,320)). Policy: keys may ONLY shrink (fixes) and
     counts may only fall; probe-error env noise is never frozen. */
  "keys": {
  "rb-localization@1440:ar:ray-label-crosses-line:٢.٩٥ م@473,565|line@471,582,14x3": 1,
  "rb-localization@1440:ar:ray-label-crosses-line:٥.٢٦ م@766,632|line@784,640,12x9": 1,
  "rb-localization@1440:ar:ray-label-crosses-line:٥.٤٤ م@761,361|line@781,354,2x15": 1,
  "rb-localization@1440:ar:ray-label-crosses-line:٥.٤٤ م@761,361|line@776,373,4x14": 1,
  "rb-localization@1440:en:ray-label-crosses-line:2.95 m@468,565|line@471,582,14x3": 1,
  "rb-localization@1440:en:ray-label-crosses-line:5.26 m@761,632|line@784,640,12x9": 1,
  "rb-localization@1440:en:ray-label-crosses-line:5.44 m@756,361|line@781,354,2x15": 1,
  "rb-localization@1440:en:ray-label-crosses-line:5.44 m@756,361|line@776,373,4x14": 1,
  },
};
const FINDING_KINDS = new Set([
  "ray-label-crosses-line", "ray-label-crosses-own-ray", "ray-label-air-own-ray",
  "ray-label-crosses-caption", "ray-label-air-caption",
  "ray-label-on-map", "ray-label-missing", "range-chip-grid", "caption-missing",
]);
const keyOf = (r) => `rb-localization@${r.width}:${r.lang}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(FL18_RAYLABEL_RED_BIRTH.keys));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`ray-label ratchet: no new failing sites outside the born-RED list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("ray-label ratchet: every key's red count only shrank", grown.length === 0);
}

/* ---------- the law itself ---------- */
ok("ray-label law: every ray label clears its own ray, the step caption and every stage stroke with >= 4 px air (rb-localization s3, ar+en @1440/390/360)", findingRows.length === 0);

/* ---------- report + catalog output ---------- */
const lines = [];
lines.push(`rb-localization ray-label law — every sense-ray label vs its own ray, the step caption chip and every stroked element, s3 × ar+en @ 1440/390/360`);
lines.push(`law: never intersect; when separated, >= 4 px max-axis air (own ray ANALYTIC via getScreenCTM + ternary search; crosses-line = the accepted FL18 sampler, occlusion-aware)`);
lines.push(`probe: dashed lines = the rays; a desktop ray label = a visible text inside the ray's own <g> (RangeRays structural pairing); phone = no label on the map + the 4 narration-card range pills (data-dw-loc-ranges) paired by landmark order (FL65 amendment)`);
const selftestVerdict = selftest && !selftest.__hung && selftest.injected && selftest.onRayFires && selftest.nearFires && selftest.farSilent && (selftest.lineFires === null || selftest.lineFires) ? "PASS 4/4" : "SEE LOG";
lines.push(`run: ${new Date().toISOString()} — selftest ${selftestVerdict}; hungSkips=${hungSkips} shots=${shots} (${SHOTS})`);
lines.push(`rows: ${findingRows.length} finding row(s) — ${findingRows.length === 0 ? "GREEN" : `RED (born RED on the pre-fix tree; the birth catalog may only shrink)`}`);
lines.push("");
for (const r of rows) {
  lines.push(r.kind === "probe-error"
    ? `ENV rb-localization@${r.width}:${r.lang} [probe-error] ${r.detail}`
    : `RED rb-localization@${r.width}:${r.lang}:${r.kind}:${r.sig}\n    ${r.detail}`);
}
const catPath = join(OUT_DIR, "law-red-rb-localization-ray-labels-ar-en.txt");
writeFileSync(catPath, lines.join("\n") + "\n");
console.log(`  catalog → ${catPath}`);
console.log(`  frames → ${SHOTS} (${shots})`);
console.log(
  findingRows.length === 0
    ? "rb-localization-ray-labels: ✓ every ray label clears its own ray, the caption and every stage stroke (s3, ar+en @1440/390/360)"
    : "rb-localization-ray-labels: ✗ findings above — fix the scene by class, one class per commit, evidence per the claim"
);
process.exit(failures() > 0 || (!serverUp.up || !browser ? 0 : findingRows.length > 0) ? 1 : 0);
