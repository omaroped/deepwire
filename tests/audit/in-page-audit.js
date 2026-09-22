/* ============================================================
   M15 — In-page deterministic audit runner.

   Injected into the /audit probe page via page.evaluate().
   Must be a SELF-CONTAINED function: no imports, no closures,
   no module scope (Playwright serializes source only).

   Audits (all geometry in viewBox units of the stage svg):
   1. BOUNDS  — every visible leaf renderable (rect, circle,
      ellipse, line, polyline, polygon, path, text, image, use),
      including stroke expansion (computed stroke-width × CTM
      determinant ratio — exact for uniform scales, conservative
      for non-uniform), must lie inside
      [-tol, W+tol] × [-tol, H+tol]   (tol default 2).
   2. TEXT-OVERLAP — pairwise intersections of visible <text>
      bboxes larger than minW × minH viewBox units (default 5×5)
      fail.
   3. SETTLE — framer-motion entrance springs must settle before
      measuring (N identical consecutive geometry snapshots);
      timeout is reported as a violation (fail loud, never flaky).

   Determinism:
   - fonts: waits document.fonts.ready
   - SMIL:  stage.pauseAnimations() + stage.setCurrentTime(phase)
   - React props: fixed by the probe route (step, stepT)
   ============================================================ */

async function __runAudit(opts) {
  const o = Object.assign(
    { mode: "guided", phase: 0, tol: 2, minOverlapW: 5, minOverlapH: 5, settleMs: 5000, pollMs: 110, stableNeeded: 3 },
    opts || {}
  );

  const result = { violations: [], stats: { elements: 0, texts: 0, settleMs: 0, phase: o.phase } };

  /* ---------- helpers (all inner-scope, no outer refs) ---------- */

  function describe(el) {
    const tag = el.tagName.toLowerCase();
    const cls = (el.getAttribute("class") || "").split(/\s+/).filter(Boolean).join(".");
    const txt = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28);
    const d = el.getAttribute("d");
    const id = el.getAttribute("id") || "";
    let s = tag;
    if (id) s += "#" + id;
    if (cls) s += "." + cls;
    if (txt) s += ' "' + txt + '"';
    else if (d) s += " d=" + d.slice(0, 24);
    return s;
  }

  const NON_RENDERED_PARENTS = new Set([
    "defs", "pattern", "marker", "clippath", "mask", "symbol",
    "lineargradient", "radialgradient", "filter",
  ]);
  /* foreignObject content IS rendered — audited for bounds via the
     fo box itself, and its HTML text via exact Range inked rects. */
  const RENDERABLE = new Set([
    "rect", "circle", "ellipse", "line", "polyline", "polygon",
    "path", "text", "image", "use", "foreignobject",
  ]);

  function inNonRenderedContainer(el, svg) {
    let node = el.parentElement;
    while (node && node !== svg) {
      if (NON_RENDERED_PARENTS.has(node.tagName.toLowerCase())) return true;
      node = node.parentElement;
    }
    return false;
  }

  /* effective opacity multiplied up the ancestor chain; 0 if hidden */
  function effectiveVisibility(el, svg) {
    let opacity = 1;
    let node = el;
    while (node && node.nodeType === 1) {
      const cs = node.ownerDocument.defaultView.getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") return 0;
      const op = parseFloat(cs.opacity);
      if (!Number.isNaN(op)) opacity *= op;
      if (opacity < 0.02) return 0;
      if (node === svg) break;
      node = node.parentElement;
    }
    return opacity;
  }

  function isRenderableLeaf(el, svg) {
    const tag = el.tagName.toLowerCase();
    if (!RENDERABLE.has(tag)) return false;
    if (tag === "tspan") return false;
    if (inNonRenderedContainer(el, svg)) return false;
    return true;
  }

  /* exact inked bbox of every text node inside a foreignObject
     (HTML layout — measured with the Range API, no guessing) */
  function foTextRects(fo, svg) {
    const out = [];
    const walker = fo.ownerDocument.createTreeWalker(fo, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!(node.textContent || "").trim()) continue;
      const range = fo.ownerDocument.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      if (r.width <= 0 && r.height <= 0) continue;
      out.push({ node, rect: r });
    }
    return out;
  }

  /* ---------- locate stage ---------- */

  const root = document.querySelector("[data-audit-root]");
  if (!root) return { ...result, fatal: "no [data-audit-root]" };
  const stage = root.querySelector(":scope > svg");
  if (!stage) return { ...result, fatal: "no stage svg under audit root" };

  const vb = stage.viewBox && stage.viewBox.baseVal;
  const VB_W = vb && vb.width ? vb.width : parseFloat(stage.getAttribute("viewBox").split(/\s+/)[2]);
  const VB_H = vb && vb.height ? vb.height : parseFloat(stage.getAttribute("viewBox").split(/\s+/)[3]);
  if (!VB_W || !VB_H) return { ...result, fatal: "stage svg has no viewBox" };

  await document.fonts.ready;

  /* ---------- deterministic SMIL clock ---------- */
  try {
    stage.pauseAnimations();
    stage.setCurrentTime(o.phase || 0);
  } catch (e) {
    /* no SMIL timeline — fine */
  }

  /* ---------- fast-forward finite WAAPI animations (S163 triage, run-3) ----------
     framer-motion drives delayed entrance tweens via WAAPI. A delayed
     element is STABLE at its initial pose for the whole delay window, so
     the settle poll below (3 identical snapshots) exits before the
     transition even starts, and the screenshot catches it mid-flight at
     machine-timing-dependent poses — 17 frames drifted on the runner with
     IDENTICAL pixel counts across runs (deterministic difference, not
     noise): dhcp/rb-service guided-4, py-functions/py-lists guided-2,
     py-exceptions guided-3, rb-transparency guided-2, packets guided-0.
     finish() jumps every finite animation to its final keyframe (the
     one-shot pulse → hold law's end state), so settle reads the pose the
     scene actually rests at. Infinite animations are the D-022 class —
     finish() throws on them; caught and ignored (settle then fails loud
     via the unsettled violation, never flaky). */
  try {
    for (const a of document.getAnimations()) {
      try {
        if (a.playState !== "finished") a.finish();
      } catch (e) {
        /* infinite or non-finishable — the D-022 class, settle fails loud */
      }
    }
  } catch (e) {
    /* getAnimations unavailable — legacy path, settle-only determinism */
  }

  /* ---------- collect elements ---------- */

  const all = Array.from(stage.querySelectorAll("*"));
  const leaves = all.filter((el) => isRenderableLeaf(el, stage));

  /* ---------- settle detection (framer-motion springs) ---------- */

  function geometrySnapshot() {
    const parts = [];
    for (const el of leaves) {
      const vis = effectiveVisibility(el, stage);
      if (vis <= 0) {
        parts.push("hidden");
        continue;
      }
      const r = el.getBoundingClientRect();
      /* S111 triage: geometry alone cannot see an OPACITY fade — a card
         fading out has identical getBoundingClientRect at every moment,
         so settle passed while the fade was mid-flight and captures were
         nondeterministic (5 solo runs → 5 distinct hashes on py-loops
         guided-4). Quantized opacity joins the snapshot so settle waits
         for fades to FINISH, not just springs to stop moving. */
      parts.push(Math.round(r.left * 10) + "," + Math.round(r.top * 10) + "," + Math.round(r.width * 10) + "," + Math.round(r.height * 10) + ";o" + Math.round(vis * 100));
    }
    return parts.join("|");
  }

  const t0 = Date.now();
  let stable = 0;
  let last = geometrySnapshot();
  while (Date.now() - t0 < o.settleMs) {
    await new Promise((res) => setTimeout(res, o.pollMs));
    const snap = geometrySnapshot();
    if (snap === last) {
      stable++;
      if (stable >= o.stableNeeded) break;
    } else {
      stable = 0;
      last = snap;
    }
  }
  result.stats.settleMs = Date.now() - t0;
  if (stable < o.stableNeeded) {
    result.violations.push({
      type: "unsettled",
      detail: `geometry did not stabilize within ${o.settleMs}ms (framer-motion spring still moving or perpetual SMIL not paused)`,
    });
    return result;
  }

  /* ---------- measurement in viewBox units ---------- */

  const svgRect = stage.getBoundingClientRect();
  const scale = svgRect.width / VB_W; /* uniform: width:100%, height:auto preserves ratio */

  const svgCTM = stage.getScreenCTM();
  const detSvg = Math.abs(svgCTM.a * svgCTM.d - svgCTM.b * svgCTM.c);
  const sqrtDetSvg = Math.sqrt(detSvg); /* screen px per viewBox unit (both axes) */

  function toVB(clientRect) {
    return {
      x: (clientRect.left - svgRect.left) / scale,
      y: (clientRect.top - svgRect.top) / scale,
      w: clientRect.width / scale,
      h: clientRect.height / scale,
    };
  }

  function strokeHalfWidthVB(el) {
    const cs = getComputedStyle(el);
    if (!cs.stroke || cs.stroke === "none") return 0;
    const sw = parseFloat(cs.strokeWidth);
    if (Number.isNaN(sw) || sw <= 0) return 0;
    const ctm = el.getScreenCTM();
    if (!ctm) return 0;
    const detEl = Math.abs(ctm.a * ctm.d - ctm.b * ctm.c);
    /* stroke width is in element-local units; convert to viewBox units */
    const elPerVB = Math.sqrt(detEl) / sqrtDetSvg;
    return (sw / 2) * elPerVB;
  }

  const items = [];
  for (const el of leaves) {
    const vis = effectiveVisibility(el, stage);
    if (vis <= 0) continue;
    const cr = el.getBoundingClientRect();
    if (cr.width <= 0 && cr.height <= 0) continue; /* zero-size geometry (e.g. point lines) */
    const box = toVB(cr);
    const shw = strokeHalfWidthVB(el);
    if (shw > 0) {
      box.x -= shw;
      box.y -= shw;
      box.w += 2 * shw;
      box.h += 2 * shw;
    }
    items.push({ el, box, vis, isText: el.tagName.toLowerCase() === "text" });
  }

  /* foreignObject: its HTML text nodes audited for overlap with
     exact Range inked rects (blind-spot fix — rb-origins pillars) */
  const foTextItems = [];
  for (const it of items) {
    if (it.el.tagName.toLowerCase() !== "foreignobject") continue;
    const walker = document.createTreeWalker(it.el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!(node.textContent || "").trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      if (r.width <= 0 && r.height <= 0) continue;
      foTextItems.push({
        box: toVB(r),
        describe: 'fo-text "' + (node.textContent || "").trim().slice(0, 24) + '"',
      });
    }
  }
  result.stats.elements = items.length + foTextItems.length;
  result.stats.texts = items.filter((i) => i.isText).length + foTextItems.length;

  /* ---------- 1. bounds audit ---------- */

  for (const it of items) {
    const b = it.box;
    const overL = -o.tol - b.x;
    const overT = -o.tol - b.y;
    const overR = b.x + b.w - (VB_W + o.tol);
    const overB = b.y + b.h - (VB_H + o.tol);
    const worst = Math.max(overL, overT, overR, overB);
    if (worst > 0) {
      const side = overR === worst ? "right" : overL === worst ? "left" : overB === worst ? "bottom" : "top";
      result.violations.push({
        type: "bounds",
        element: describe(it.el),
        side,
        overflowPx: Math.round(worst * 10) / 10,
        bbox: { x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10, w: Math.round(b.w * 10) / 10, h: Math.round(b.h * 10) / 10 },
        limit: { w: VB_W, h: VB_H, tol: o.tol },
      });
    }
  }

  /* ---------- 2. text-overlap audit ---------- */

  const texts = [];
  for (const it of items) {
    if (it.isText && (it.el.textContent || "").trim().length > 0) {
      texts.push({ box: it.box, describe: describe(it.el) });
    }
  }
  for (const ft of foTextItems) texts.push(ft);
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i].box;
      const b = texts[j].box;
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix > o.minOverlapW && iy > o.minOverlapH) {
        result.violations.push({
          type: "text-overlap",
          element: texts[i].describe,
          element2: texts[j].describe,
          intersection: { w: Math.round(ix * 10) / 10, h: Math.round(iy * 10) / 10 },
          bboxA: { x: Math.round(a.x * 10) / 10, y: Math.round(a.y * 10) / 10, w: Math.round(a.w * 10) / 10, h: Math.round(a.h * 10) / 10 },
          bboxB: { x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10, w: Math.round(b.w * 10) / 10, h: Math.round(b.h * 10) / 10 },
        });
      }
    }
  }

  return result;
}

module.exports = __runAudit;
