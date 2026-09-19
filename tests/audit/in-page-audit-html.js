/* ============================================================
   Phase F — In-page HTML audit runner (labs).
   Injected via page.evaluate() — must be SELF-CONTAINED.

   Audits an HTML workbench root [data-audit-html-root]:
   1. BOUNDS  — visible SVG leaves (rect/circle/line/path/text…)
      with stroke expansion, visible-ink HTML text rects, and
      visual boxes (non-transparent bg or border) must stay
      inside the root rect (tol px).
   2. TEXT-OVERLAP — pairwise inked-text intersections larger
      than minW×minH px fail (HTML Range rects + SVG text).
   3. SETTLE — geometry must stabilize (no animating layout).

   Visible-ink law: a text node inside a clipping ancestor
   (overflow hidden/scroll/auto or ellipsis) is intersected with
   that ancestor's box — truncated text audits as its INKED
   extent, never its laid-out ghost.
   ============================================================ */

async function __runHtmlAudit(opts) {
  const o = Object.assign(
    { tol: 2, minOverlapW: 5, minOverlapH: 5, settleMs: 5000, pollMs: 110, stableNeeded: 3 },
    opts || {}
  );

  const result = { violations: [], stats: { elements: 0, texts: 0, settleMs: 0 } };

  const root = document.querySelector("[data-audit-html-root]");
  if (!root) return { ...result, fatal: "no [data-audit-html-root]" };

  await document.fonts.ready;

  /* ---------- helpers ---------- */

  const NON_RENDERED_PARENTS = new Set([
    "defs", "pattern", "marker", "clippath", "mask", "symbol",
    "lineargradient", "radialgradient", "filter",
  ]);
  const SVG_LEAF = new Set(["rect", "circle", "ellipse", "line", "polyline", "polygon", "path", "text", "image", "use"]);

  function describe(el) {
    const tag = el.tagName.toLowerCase();
    const cls = (el.getAttribute && el.getAttribute("class") || "").toString().split(/\s+/).filter(Boolean).join(".");
    const txt = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 26);
    let s = tag;
    if (cls) s += "." + cls;
    if (txt) s += ' "' + txt + '"';
    return s;
  }

  function effectiveVisibility(el) {
    let opacity = 1;
    let node = el;
    while (node && node.nodeType === 1) {
      const cs = node.ownerDocument.defaultView.getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") return 0;
      const op = parseFloat(cs.opacity);
      if (!Number.isNaN(op)) opacity *= op;
      if (opacity < 0.02) return 0;
      if (node === root) break;
      node = node.parentElement;
    }
    return opacity;
  }

  /* nearest clipping ancestor box (overflow hidden/clip/scroll/auto) */
  function clipBox(el) {
    let node = el.parentElement;
    while (node && node !== root.parentElement) {
      const cs = node.ownerDocument.defaultView.getComputedStyle(node);
      const ox = cs.overflowX, oy = cs.overflowY;
      const clips = ["hidden", "clip", "scroll", "auto"];
      if (clips.includes(ox) || clips.includes(oy)) {
        const r = node.getBoundingClientRect();
        return r;
      }
      if (node === root) break;
      node = node.parentElement;
    }
    return null;
  }

  function intersect(a, b) {
    const x = Math.max(a.left, b.left);
    const y = Math.max(a.top, b.top);
    const w = Math.min(a.left + a.width, b.left + b.width) - x;
    const h = Math.min(a.top + a.height, b.top + b.height) - y;
    if (w <= 0 || h <= 0) return null;
    return { left: x, top: y, width: w, height: h };
  }

  /* visible-ink rect of an HTML text node */
  function inkedTextRect(node) {
    const range = node.ownerDocument.createRange();
    range.selectNodeContents(node);
    const rects = range.getClientRects();
    let box = null;
    for (const r of rects) {
      if (r.width <= 0 && r.height <= 0) continue;
      const b = { left: r.left, top: r.top, width: r.width, height: r.height };
      box = box ? {
        left: Math.min(box.left, b.left),
        top: Math.min(box.top, b.top),
        width: Math.max(box.left + box.width, b.left + b.width) - Math.min(box.left, b.left),
        height: Math.max(box.top + box.height, b.top + b.height) - Math.min(box.top, b.top),
      } : b;
    }
    if (!box) return null;
    const clip = clipBox(node.parentElement);
    if (clip) {
      const cut = intersect(box, clip);
      if (!cut) return null;
      box = cut;
    }
    return box;
  }

  /* SVG leaf stroke half-width in px */
  function svgStrokeHalfPx(el) {
    const cs = getComputedStyle(el);
    if (!cs.stroke || cs.stroke === "none") return 0;
    const sw = parseFloat(cs.strokeWidth);
    if (Number.isNaN(sw) || sw <= 0) return 0;
    const ctm = el.getScreenCTM();
    if (!ctm) return 0;
    const det = Math.abs(ctm.a * ctm.d - ctm.b * ctm.c);
    return (sw / 2) * Math.sqrt(det);
  }

  /* ---------- collect ---------- */

  const rootRect = root.getBoundingClientRect();

  /* SVG leaves under root (any depth) */
  const svgLeaves = [];
  for (const svg of root.querySelectorAll("svg")) {
    for (const el of svg.querySelectorAll("*")) {
      const tag = el.tagName.toLowerCase();
      if (!SVG_LEAF.has(tag)) continue;
      let hidden = false;
      let node = el.parentElement;
      while (node && node !== svg) {
        if (NON_RENDERED_PARENTS.has(node.tagName.toLowerCase())) { hidden = true; break; }
        node = node.parentElement;
      }
      if (!hidden) svgLeaves.push(el);
    }
  }

  /* HTML text nodes under root (not inside svg) */
  const textNodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      if (!(n.textContent || "").trim()) return NodeFilter.FILTER_REJECT;
      let p = n.parentElement;
      while (p && p !== root) {
        if (p.tagName.toLowerCase() === "svg") return NodeFilter.FILTER_REJECT;
        p = p.parentElement;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  /* visual boxes: elements with bg or border (leaf-ish, skip svg internals) */
  const visualBoxes = [];
  for (const el of root.querySelectorAll("*")) {
    const tag = el.tagName.toLowerCase();
    if (tag === "svg" || tag === "script" || tag === "style") continue;
    if (el.closest("svg")) continue;
    const cs = getComputedStyle(el);
    const hasBg = cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
    const hasBorder = ["top", "right", "bottom", "left"].some((s) => parseFloat(cs.getPropertyValue("border-" + s + "-width")) > 0);
    if (!hasBg && !hasBorder) continue;
    if (effectiveVisibility(el) <= 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) continue;
    visualBoxes.push({ el, rect: r });
  }

  /* ---------- settle ---------- */

  function snapshot() {
    const parts = [];
    for (const el of svgLeaves) {
      if (effectiveVisibility(el) <= 0) { parts.push("h"); continue; }
      const r = el.getBoundingClientRect();
      parts.push(Math.round(r.left) + "," + Math.round(r.top) + "," + Math.round(r.width) + "," + Math.round(r.height));
    }
    for (const n of textNodes) {
      const b = inkedTextRect(n);
      parts.push(b ? Math.round(b.left) + "," + Math.round(b.top) + "," + Math.round(b.width) + "," + Math.round(b.height) : "h");
    }
    return parts.join("|");
  }

  const t0 = Date.now();
  let stable = 0;
  let last = snapshot();
  while (Date.now() - t0 < o.settleMs) {
    await new Promise((res) => setTimeout(res, o.pollMs));
    const snap = snapshot();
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
    result.violations.push({ type: "unsettled", detail: "lab geometry did not stabilize (animation clock not frozen?)" });
    return result;
  }

  /* ---------- bounds + overlap items ---------- */

  const textItems = []; /* {box, describe} — px coords */
  const boxItems = []; /* visual boxes for bounds only */

  for (const el of svgLeaves) {
    if (effectiveVisibility(el) <= 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 && r.height <= 0) continue;
    const shw = svgStrokeHalfPx(el);
    const box = { left: r.left - shw, top: r.top - shw, width: r.width + 2 * shw, height: r.height + 2 * shw };
    boxItems.push({ el, box });
    if (el.tagName.toLowerCase() === "text" && (el.textContent || "").trim()) {
      textItems.push({ box, describe: describe(el) });
    }
  }

  for (const n of textNodes) {
    if (effectiveVisibility(n.parentElement) <= 0) continue;
    const b = inkedTextRect(n);
    if (!b || (b.width <= 0 && b.height <= 0)) continue;
    textItems.push({
      box: b,
      describe: 'text "' + (n.textContent || "").trim().replace(/\s+/g, " ").slice(0, 24) + '"',
    });
  }

  for (const vb of visualBoxes) boxItems.push({ el: vb.el, box: vb.rect });

  result.stats.elements = boxItems.length;
  result.stats.texts = textItems.length;

  /* bounds */
  for (const it of boxItems) {
    const b = it.box;
    const overL = rootRect.left - o.tol - b.left;
    const overT = rootRect.top - o.tol - b.top;
    const overR = b.left + b.width - (rootRect.left + rootRect.width + o.tol);
    const overB = b.top + b.height - (rootRect.top + rootRect.height + o.tol);
    const worst = Math.max(overL, overT, overR, overB);
    if (worst > 0) {
      const side = overR === worst ? "right" : overL === worst ? "left" : overB === worst ? "bottom" : "top";
      result.violations.push({
        type: "bounds",
        element: describe(it.el),
        side,
        overflowPx: Math.round(worst * 10) / 10,
        bbox: {
          x: Math.round((b.left - rootRect.left) * 10) / 10,
          y: Math.round((b.top - rootRect.top) * 10) / 10,
          w: Math.round(b.width * 10) / 10,
          h: Math.round(b.height * 10) / 10,
        },
        limit: { w: Math.round(rootRect.width), h: Math.round(rootRect.height), tol: o.tol },
      });
    }
  }

  /* text overlap (pairwise) */
  for (let i = 0; i < textItems.length; i++) {
    for (let j = i + 1; j < textItems.length; j++) {
      const a = textItems[i].box;
      const b = textItems[j].box;
      const ix = Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left);
      const iy = Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top);
      if (ix > o.minOverlapW && iy > o.minOverlapH) {
        /* same text node nested pairs are inevitable (parent text + child) — skip identical rects */
        if (ix === a.width && iy === a.height && ix === b.width && iy === b.height) continue;
        result.violations.push({
          type: "text-overlap",
          element: textItems[i].describe,
          element2: textItems[j].describe,
          intersection: { w: Math.round(ix * 10) / 10, h: Math.round(iy * 10) / 10 },
        });
      }
    }
  }

  return result;
}

module.exports = __runHtmlAudit;
