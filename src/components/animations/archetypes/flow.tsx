"use client";

/* ============================================================
   Q7.5 — FLOW archetype (fully rendered).

   Teaching shape: a pipeline — source → hops → sink (a DNS
   query, a CI build, a letter through the post). The concept
   authors the graph; the archetype owns ALL rendering law.

   Authoring contract
   ------------------
   GRAPH (locale-neutral, lives in a .ts data module):
     nodes: { id, x, y, w? }   x = card CENTER, y = card TOP,
                               w = card width (default 176).
                               Keep cards inside y 120..400 —
                               the bottom band belongs to the
                               summary note.
     edges: { from, to }       display order = author order =
                               step order.
   LABELS (bilingual tree, AR truth + EN mirror):
     title, hint?, nodes[id], nodeSubs[id]?, edges["from>to"]?,
     summary?{title,text} (keep ≤ 2 wrapped rows at w 380).

   Beat law (documented, deterministic):
   - node i is visible when step ≥ i; edge (a,b) when
     step ≥ max(idx(a), idx(b)); summary when step ≥ nodes.length.
     Steps beyond the beat count clamp to "everything shown".
   - stepT drives ONE packet along the NEWEST visible edge
     (pure function — scrub = scrub; no SMIL, no free clocks).

   Geometry law: orthogonal rounded routes (vertical-dominant
   edges leave the card bottom, horizontal-dominant leave the
   side), uniform grow-aware card heights (measured max fed
   back as minH — the rb-origins pillar law). Text only via
   prims; direction per string (geometry never mirrors).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Card, Wire, Chip, Note, Aura, modTextSafe } from "../shared";
import type { GuidedSceneProps } from "../entry-helpers";
import { SCENE_EASE as EASE } from "../motion";
import { ARCHETYPE_ACCENT, ArchetypeHeader, type ArchetypeTheme } from "./common";

const BEAT = 0.12;
const NODE_W_DEFAULT = 176;
/** pre-measure default; replaced by the measured max before paint */
const NODE_H_DEFAULT = 112;
const SUMMARY = { x: 330, y: 418, w: 380 };

/* ---------- declarative schema ---------- */

export interface FlowNodeSpec {
  id: string;
  /** card CENTER x */
  x: number;
  /** card TOP y */
  y: number;
  /** card width (default 176) */
  w?: number;
}
export interface FlowEdgeSpec {
  from: string;
  to: string;
}
export interface FlowGraph {
  nodes: FlowNodeSpec[];
  edges: FlowEdgeSpec[];
}
export interface FlowLabels {
  title: string;
  hint?: string;
  /** node id → card title (a missing id falls back to the id token) */
  nodes: Record<string, string>;
  /** node id → one-line body under the title */
  nodeSubs?: Record<string, string>;
  /** "from>to" → small tag chip riding the route midpoint */
  edges?: Record<string, string>;
  /** final-beat callout (bottom band) */
  summary?: { title: string; text: string };
}

/* ---------- routing math (pure, deterministic) ---------- */

type Pt = [number, number];
interface Route {
  d: string;
  pts: Pt[];
}

/** vertical-dominant route: leaves the source bottom, one horizontal channel */
function routeDown(x0: number, y0: number, x1: number, y1: number): Route {
  if (Math.abs(x1 - x0) < 2) return { d: `M ${x0} ${y0} L ${x1} ${y1}`, pts: [[x0, y0], [x1, y1]] };
  const my = (y0 + y1) / 2;
  if (Math.abs(y1 - y0) < 24 || Math.abs(x1 - x0) < 24)
    return { d: `M ${x0} ${y0} L ${x1} ${y1}`, pts: [[x0, y0], [x1, y1]] };
  const r = 10;
  const s = x1 >= x0 ? 1 : -1;
  const sy = y1 >= y0 ? 1 : -1;
  return {
    d:
      `M ${x0} ${y0} L ${x0} ${my - sy * r} Q ${x0} ${my} ${x0 + s * r} ${my} ` +
      `L ${x1 - s * r} ${my} Q ${x1} ${my} ${x1} ${my + sy * r} L ${x1} ${y1}`,
    pts: [[x0, y0], [x0, my], [x1, my], [x1, y1]],
  };
}

/** horizontal-dominant route: leaves the source side, one vertical channel */
function routeAcross(x0: number, y0: number, x1: number, y1: number): Route {
  if (Math.abs(y1 - y0) < 2) return { d: `M ${x0} ${y0} L ${x1} ${y1}`, pts: [[x0, y0], [x1, y1]] };
  const mx = (x0 + x1) / 2;
  if (Math.abs(x1 - x0) < 24 || Math.abs(y1 - y0) < 24)
    return { d: `M ${x0} ${y0} L ${x1} ${y1}`, pts: [[x0, y0], [x1, y1]] };
  const r = 10;
  const s = x1 >= x0 ? 1 : -1;
  const sy = y1 >= y0 ? 1 : -1;
  return {
    d:
      `M ${x0} ${y0} L ${mx - s * r} ${y0} Q ${mx} ${y0} ${mx} ${y0 + sy * r} ` +
      `L ${mx} ${y1 - sy * r} Q ${mx} ${y1} ${mx + s * r} ${y1} L ${x1} ${y1}`,
    pts: [[x0, y0], [mx, y0], [mx, y1], [x1, y1]],
  };
}

/** point at fraction t along the polyline (walk by length) */
function pointAt(pts: Pt[], t: number): Pt {
  const tt = Math.max(0, Math.min(1, t));
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let want = segs.reduce((a, b) => a + b, 0) * tt;
  for (let i = 0; i < segs.length; i++) {
    if (want <= segs[i] || i === segs.length - 1) {
      const f = segs[i] > 0 ? want / segs[i] : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    want -= segs[i];
  }
  return pts[pts.length - 1];
}

/* ---------- the bound scene ---------- */

export function makeFlowScene(
  graph: FlowGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<FlowLabels>> {
  const idx = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const accent = theme?.accentVar ?? ARCHETYPE_ACCENT;

  return function FlowScene({ step, stepT = 0, labels }: GuidedSceneProps<FlowLabels>) {
    /* grow-aware uniform card height (rb-origins pillar law) */
    const [measured, setMeasured] = React.useState<Record<string, number>>({});
    const allReported = graph.nodes.every((n) => measured[n.id] != null);
    const H = allReported ? Math.max(...graph.nodes.map((n) => measured[n.id])) : NODE_H_DEFAULT;
    const s = Math.max(0, step);

    const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
    const edges = graph.edges
      .map((e) => {
        const a = nodeById.get(e.from);
        const b = nodeById.get(e.to);
        if (!a || !b) return null;
        const maxIdx = Math.max(idx.get(e.from) ?? 0, idx.get(e.to) ?? 0);
        const vertical = b.y > a.y + H - 8;
        const route = vertical
          ? routeDown(a.x, a.y + H, b.x, b.y)
          : routeAcross(
              a.x + (b.x >= a.x ? 1 : -1) * ((a.w ?? NODE_W_DEFAULT) / 2),
              a.y + H / 2,
              b.x - (b.x >= a.x ? 1 : -1) * ((b.w ?? NODE_W_DEFAULT) / 2),
              b.y + H / 2
            );
        return { key: `${e.from}>${e.to}`, maxIdx, route };
      })
      .filter((e): e is NonNullable<typeof e> => e !== null);

    const newest = Math.min(s, Math.max(0, graph.nodes.length - 1));
    const packet = edges.find((e) => e.maxIdx === newest);
    const [px, py] = packet ? pointAt(packet.route.pts, stepT) : [0, 0];
    const summaryNote = labels.summary;
    /* M85.1 mitigation: no ?. / ?? inside JSX props — extract first */
    const summaryTitle = summaryNote?.title;
    const summaryText = summaryNote?.text ?? "";
    const hasSummary = Boolean(labels.summary) && s >= graph.nodes.length;

    return (
      <Scene title={labels.title} dwg={theme?.dwg ?? "DWG ARC-FLOW"} accentVar={accent}>
        <ArchetypeHeader labels={labels} />
        {/* edges first (never cover the cards) */}
        {edges.map((e, i) =>
          s >= e.maxIdx ? (
            <motion.g
              key={e.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * BEAT, duration: 0.35 }}
            >
              <Wire d={e.route.d} color={accent} width={2} opacity={e.maxIdx === newest ? 0.9 : 0.45} />
              {labels.edges?.[e.key] ? (
                <Chip
                  x={pointAt(e.route.pts, 0.5)[0]}
                  y={pointAt(e.route.pts, 0.5)[1] - 24}
                  label={labels.edges[e.key]}
                  color={accent}
                  fontSize={12.5}
                  h={26}
                />
              ) : null}
            </motion.g>
          ) : null
        )}
        {/* the stepT packet on the newest edge (pure function of the clock) */}
        {packet ? (
          <g>
            <Aura x={px} y={py} r={15} color={accent} pulse={false} />
            <circle cx={px} cy={py} r={5} fill={accent} stroke="var(--card)" strokeWidth={1.5} />
          </g>
        ) : null}
        {/* node cards */}
        {graph.nodes.map((n, i) => {
          const w = n.w ?? NODE_W_DEFAULT;
          const shown = s >= i;
          return shown ? (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * BEAT, ...EASE }}
              style={{ transformOrigin: `${n.x}px ${n.y + H / 2}px` }}
            >
              <Card
                x={n.x - w / 2}
                y={n.y}
                w={w}
                title={labels.nodes[n.id] ?? n.id}
                text={labels.nodeSubs?.[n.id]}
                color={modTextSafe(accent)}
                titleAlign="center"
                bodyAlign="center"
                minH={allReported ? H : 0}
                onMeasuredHeight={(h) =>
                  setMeasured((prev) => (prev[n.id] === h ? prev : { ...prev, [n.id]: h }))
                }
              />
            </motion.g>
          ) : null;
        })}
        {hasSummary ? (
          <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
            <Note x={SUMMARY.x} y={SUMMARY.y} w={SUMMARY.w} title={summaryTitle} lines={[summaryText]} color={accent} />
          </motion.g>
        ) : null}
      </Scene>
    );
  };
}
