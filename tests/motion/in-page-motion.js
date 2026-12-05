/* ============================================================
   in-page-motion.js — Gate E (S302) in-page sampler + analyzers.

   Injected into the /audit probe page via page.evaluate() — the
   probe must be loaded with &live=1 so framer animations RUN.
   Must be a SELF-CONTAINED function: no imports, no closures, no
   module scope (Playwright serializes source only) — same contract
   as in-page-audit.js (M15).

   Measures REAL rendered motion of a guided scene at the browser's
   native frame rate (framer timeline + SMIL both ride the document
   clock), then classifies and analyzes per element.

   Mover classes (per element, over the sampled window):
     · translate-mover  — bbox-center travels ≥ staticTravel units
     · size-mover       — bbox dimensions change ≥ staticTravel units
                          (spinners around their own center live
                          here: center static, size oscillates — a
                          center-only tracker would mis-call them
                          static)
     · opacity-mover    — opacity spans ≥ opacitySpanMin with
                          static geometry
     · static           — none of the above while VISIBLE

   Detectors (v1, WARN):
     · velocity-spike (translate movers) — |v| > spikeRatio × median(v)
       outside the entrance/exit boundaries (first/last spikeEdgeFrames
       frames) and above the absolute noise floor;
     · direction-reversal (translate movers, ONE-SHOT only) — ≥
       reversalFlips dominant-axis sign flips after the quiet-velocity
       exclusion; ONE flip is a settle bounce (spring-declared).
       Periodic movers (≥ flipsPeriodic flips in the window) are
       loop-style choreography — Gates A–C own their quality — exempt;
     · overshoot (translate movers, one-shot only) — excursion past
       the rest pose (median of the final 10% of frames) on the
       approach side, > overshootRatio of travel;
     · declared-static — a claim carrier / SMIL-animated element
       classified static while visible ≥ staticWindowFraction of the
       window (the tombstone check at RUNTIME — Gate D proves the
       claim exists, this proves the motion does).

   Known v1 limitation (documented, deliberate): opacity-only movers
   get the static check but no spike/reversal/overshoot analysis —
   their SMIL keyTimes are the declared boundary set and Gate C
   covers their easing statically. Player-driven stepT ramps are
   monotonic by construction (seek/progress drivers cannot wobble).

   All geometry in STAGE VIEWBOX UNITS (getBoundingClientRect mapped
   through the stage's inverse screen CTM) so thresholds are
   resolution-independent, matching Gates A–D conventions.
   ============================================================ */

async function __runMotion(opts) {
  const o = Object.assign(
    {
      sampleMs: 2200, staticTravel: 0.5, staticWindowFraction: 0.4,
      opacitySpanMin: 0.15, spikeRatio: 3, spikeFloor: 150,
      spikeEdgeFrames: 3, flipsPeriodic: 4, reversalFlips: 2,
      reversalQuiet: 15, overshootRatio: 0.04, minAnalyzeTravel: 4, minArea: 2, maxTracked: 300,
    },
    opts || {}
  );

  /* ---------- calibration (Gate E, WARN phase) ---------- */
  const SAMPLE_MS = o.sampleMs;
  const STATIC_TRAVEL = o.staticTravel;
  const STATIC_WINDOW_FRACTION = o.staticWindowFraction;
  const OPACITY_SPAN = o.opacitySpanMin;
  const SPIKE_RATIO = o.spikeRatio;
  const SPIKE_FLOOR = o.spikeFloor;
  const SPIKE_EDGE_FRAMES = o.spikeEdgeFrames;
  const FLIPS_PERIODIC = o.flipsPeriodic;
  const REVERSAL_FLIPS = o.reversalFlips;
  const REVERSAL_QUIET = o.reversalQuiet;
  const OVERSHOOT_RATIO = o.overshootRatio;
  const MIN_ANALYZE_TRAVEL = o.minAnalyzeTravel;
  const MIN_AREA = o.minArea;
  const MAX_TRACKED = o.maxTracked;
  const SKIP_TAGS = /^(animate|animatetransform|animatemotion|set|defs|clippath|lineargradient|radialgradient|filter|pattern|style|title|desc)$/;

  const result = { fatal: null, sampledAt: new Date().toISOString(), findings: [], perElement: [] };

  /* ---------- locate stage ---------- */
  const root = document.querySelector("[data-audit-root]");
  const stage = root && root.querySelector(":scope > svg");
  if (!stage) return Object.assign(result, { fatal: "no stage svg under audit root" });
  const vb = stage.viewBox && stage.viewBox.baseVal;
  const VB_W = vb && vb.width ? vb.width : 960;
  const VB_H = vb && vb.height ? vb.height : 540;

  /* ---------- census: what is DECLARED to move ---------- */
  const declared = new Set();
  for (const el of stage.querySelectorAll("[data-motion-map]")) declared.add(el);
  for (const a of stage.querySelectorAll("animate, animateTransform, animateMotion, set")) {
    if (a.parentElement) declared.add(a.parentElement);
  }

  /* ---------- candidates: leaves + declared carriers ----------
     Unclaimed GROUPS are excluded: a group's union bbox center moves
     as its staggered children arrive, conflating the children's
     choreography with the group's own (the group is animated only if
     declared — claim carrier or SMIL parent — or is itself a leaf). */
  const LEAF = /^(rect|circle|ellipse|line|polyline|polygon|path|text|image|use|foreignobject)$/;
  const cands = [];
  for (const el of stage.querySelectorAll("*")) {
    const tag = el.tagName.toLowerCase();
    if (SKIP_TAGS.test(tag)) continue;
    if (el.closest("defs")) continue;
    const isSubject = LEAF.test(tag) || declared.has(el);
    if (!isSubject) continue;
    const b = el.getBoundingClientRect();
    if (b.width * b.height < MIN_AREA) continue;
    /* looping-SMIL lineage: the element inherits motion from an
       ancestor with animateMotion or an indefinite repeat — a wrap
       around the loop path is DECLARED choreography (Gates A/B own
       seam quality), never a one-shot defect */
    const looping = (function hasLoop(n) {
      /* case-SAFE walk: SVG attribute selectors are case-sensitive, so
         [repeatcount] never matched repeatCount — this walk checks
         getAttribute directly, from the subject's own children up
         through every ancestor's children within the stage */
      for (let a = n; a && a !== stage; a = a.parentElement) {
        for (const ch of a.children) {
          const t = ch.tagName;
          if (t === "animateMotion") return true;
          if ((t === "animate" || t === "animateTransform") && String(ch.getAttribute("repeatCount") || "").toLowerCase() === "indefinite") return true;
        }
      }
      return false;
    })(el);
    cands.push({ el, area: b.width * b.height, looping });
  }
  cands.sort((a, b) => b.area - a.area);
  const tracked = cands.slice(0, MAX_TRACKED);

  /* ---------- determinism prelude (fonts, not animation) ----------
     A mid-window font swap shifts text bboxes and reads as teleports
     and overshoots (the S308 lesson). Unlike the capture settle we do
     NOT wait for animation rest — the transition IS the measurement —
     but the font metrics must be final before t0. */
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
  } catch (e) { /* headless: proceed, fonts are typically local */ }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  /* ---------- sample at native fps ---------- */
  const series = tracked.map((t) => ({ el: t.el, looping: t.looping, xs: [], ys: [], ws: [], hs: [], os: [] }));
  const t0 = performance.now();

  await new Promise((resolve) => {
    function frame(now) {
      const ctm = stage.getScreenCTM();
      const m = (ctm || stage.getScreenCTM()).inverse();
      for (const s of series) {
        const b = s.el.getBoundingClientRect();
        if (!b.width && !b.height) {
          s.xs.push(NaN); s.ys.push(NaN); s.ws.push(NaN); s.hs.push(NaN); s.os.push(0);
          continue;
        }
        const p = stage.createSVGPoint();
        p.x = (b.left + b.right) / 2;
        p.y = (b.top + b.bottom) / 2;
        const q = p.matrixTransform(m);
        s.xs.push(q.x); s.ys.push(q.y);
        const bl = stage.createSVGPoint();
        bl.x = b.left; bl.y = b.top;
        const tl = bl.matrixTransform(m);
        s.ws.push(Math.abs(q.x - tl.x));
        s.hs.push(Math.abs(q.y - tl.y));
        s.os.push(parseFloat(getComputedStyle(s.el).opacity) || 0);
      }
      if (now - t0 < SAMPLE_MS) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });

  /* ---------- classify + analyze ---------- */
  const frames = series[0] ? series[0].xs.length : 0;
  const fps = frames / (SAMPLE_MS / 1000);
  result.frames = frames;
  result.fps = Math.round(fps);
  result.tracked = series.length;
  result.dims = { VB_W, VB_H };

  for (const s of series) {
    const n = s.xs.length;
    if (n < 10) continue;
    const xs = s.xs.filter(Number.isFinite);
    const ys = s.ys.filter(Number.isFinite);
    if (xs.length < 10) continue;
    const claim = s.el.getAttribute ? s.el.getAttribute("data-motion-map") : null;
    const id = claim || `${s.el.tagName.toLowerCase()}@${shortPath(s.el)}`;
    const isDeclared = declared.has(s.el);
    const visibleFrac = visibleFraction(s.os);

    const centerTravel = Math.max(maxSpan(xs), maxSpan(ys));
    const sizeSpan = Math.max(maxSpan(s.ws.filter(Number.isFinite)), maxSpan(s.hs.filter(Number.isFinite)));
    const opSpan = maxSpan(s.os);
    const row = { id, declared: isDeclared, centerTravel: r2(centerTravel), sizeSpan: r2(sizeSpan), opacitySpan: r2(opSpan) };

    /* static vs mover */
    if (centerTravel < STATIC_TRAVEL && sizeSpan < STATIC_TRAVEL && opSpan < OPACITY_SPAN) {
      if (isDeclared && visibleFrac >= STATIC_WINDOW_FRACTION) {
        result.findings.push({
          type: "declared-static", element: id, claim: claim || null,
          detail: `travel ${r2(centerTravel)}u, size ${r2(sizeSpan)}u, opacity ${r2(opSpan)} over the window while visible ≥ ${STATIC_WINDOW_FRACTION * 100}% of it`,
        });
        row.flags = ["declared-static"];
      }
      result.perElement.push(row);
      continue;
    }

    if (s.looping) {
      row.periodic = true; /* loop-lineage choreography — Gates A–C own it */
      result.perElement.push(row);
      continue;
    }

    /* One-shot behavioral detectors (spike / reversal / overshoot) run on
       the DECLARED motion surface only — claim carriers and SMIL-animated
       elements. Unclaimed movers are the Gate D annotation worklist: the
       ratchet baseline carries them as mapping debt, and measuring their
       free-form choreography here produced only artifacts (group-union
       drift, font reflow, off-stage helpers) — see the WARN-phase triage
       in the worklog. Telemetry (travel/spans) is still recorded. */
    const behavioral = isDeclared;
    if (centerTravel >= STATIC_TRAVEL && behavioral) {
      /* --- translate mover: spikes, one-shot reversal, overshoot --- */
      const vs = velocitySeries(s.xs, s.ys, fps, n);
      const med = median(vs.filter((v) => v > 0.5));
      for (let i = SPIKE_EDGE_FRAMES; i < vs.length - SPIKE_EDGE_FRAMES; i++) {
        if (vs[i] > SPIKE_FLOOR && med > 0 && vs[i] > SPIKE_RATIO * med) {
          /* teleport discriminator: a DEFECT vanishes right after (one-
             frame displacement discontinuity — layout snap, keyed
             remount); a declared tween continues (staggered ease-out
             onsets peak at their first frames and decay over many) */
          const after = (vs[i + 1] || 0) + (vs[i + 2] || 0);
          if (after > 0.5 * vs[i]) continue; /* tween-shaped — declared */
          result.findings.push({
            type: "velocity-spike", element: id, claim: claim || null,
            detail: `v=${r2(vs[i])} u/s vs median ${r2(med)} u/s at frame ${i}/${vs.length}, then drops to ${r2(after)} — teleport-shaped`,
          });
          row.flags = [...(row.flags || []), "velocity-spike"];
          break; /* one spike report per element per state */
        }
      }

      const axisX = maxSpan(xs) >= maxSpan(ys);
      const pos = axisX ? xs : ys;
      /* one-shot analysis needs a MEANINGFUL travel scale — below
         MIN_ANALYZE_TRAVEL the dominant axis is subpixel rendering
         jitter (font rasterization during opacity fades) and every
         flip/overshoot readout is noise, not choreography */
      if (maxSpan(pos) >= MIN_ANALYZE_TRAVEL) {
        const flips = countFlips(pos, fps);
        if (flips < FLIPS_PERIODIC) {
          if (flips >= REVERSAL_FLIPS) {
            result.findings.push({
              type: "direction-reversal", element: id, claim: claim || null,
              detail: `${flips} sign flips on the dominant axis of a one-shot (≥${REVERSAL_FLIPS} = flip-flop)`,
            });
            row.flags = [...(row.flags || []), "direction-reversal"];
          }
          const overPct = overshootPct(pos);
          if (overPct > OVERSHOOT_RATIO) {
            result.findings.push({
              type: "overshoot", element: id, claim: claim || null,
              detail: `${(overPct * 100).toFixed(1)}% of travel beyond the rest pose (> ${OVERSHOOT_RATIO * 100}%)`,
            });
            row.flags = [...(row.flags || []), "overshoot"];
          }
        } else {
          row.periodic = true; /* loop-style choreography — Gates A–C own it */
        }
      }
    }

    result.perElement.push(row);
  }

/* ---------- tiny stats (inside the self-contained scope) ---------- */
function velocitySeries(xs, ys, fps, n) {
  const vs = [];
  for (let i = 1; i < n; i++) {
    if (!Number.isFinite(xs[i]) || !Number.isFinite(xs[i - 1])) { vs.push(0); continue; }
    vs.push(Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]) * fps);
  }
  return vs;
}
function countFlips(pos, fps) {
  const dir = [];
  for (let i = 1; i < pos.length; i++) {
    const d = pos[i] - pos[i - 1];
    if (Math.abs(d) * fps < 15) continue; /* mirrors REVERSAL_QUIET */
    dir.push(Math.sign(d));
  }
  let flips = 0;
  for (let i = 1; i < dir.length; i++) if (dir[i] !== dir[i - 1]) flips++;
  return flips;
}
function overshootPct(pos) {
  const k = Math.max(1, Math.floor(pos.length * 0.1));
  const tail = pos.slice(pos.length - k);
  const travel = Math.abs(maxArr(pos) - minArr(pos)) || 1;
  /* The rest pose is the tail median only when the tail has settled.
     A mover still travelling when the window ends (py-loops' linear
     magnifier sweep) has a moving tail whose median trails the last
     position, so a monotone sweep used to read as overshoot. Then the
     rest is the LAST sample instead: a monotone sweep has its extreme
     there (0 %), while a mover that went past and is coming back still
     shows the excursion beyond where it is now. */
  const settled = maxSpan(tail) / travel <= 0.02;
  const rest = settled ? median(tail) : pos[pos.length - 1];
  const rising = pos[0] < rest; /* approached the rest from below? */
  const over = rising ? maxArr(pos) - rest : rest - minArr(pos);
  return Math.max(0, over) / travel;
}
function maxSpan(a) { return a.length ? maxArr(a) - minArr(a) : 0; }
function minArr(a) { let m = Infinity; for (const v of a) if (v < m) m = v; return m; }
function maxArr(a) { let m = -Infinity; for (const v of a) if (v > m) m = v; return m; }
function median(a) {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
}
function visibleFraction(os) {
  if (!os.length) return 0;
  let vis = 0;
  for (const o of os) if (o > 0.05) vis++;
  return vis / os.length;
}
function r2(v) { return Math.round(v * 100) / 100; }
function shortPath(el) {
  const parts = [];
  let cur = el, i = 0;
  while (cur && cur.tagName && i < 4) { parts.unshift(cur.tagName.toLowerCase()); cur = cur.parentElement; i++; }
  return parts.join(">");
}

  return result;
}

module.exports = __runMotion;
