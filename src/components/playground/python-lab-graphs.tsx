"use client";

/* ============================================================
   Python lab — GRAPH PANELS (split from python-lab.tsx, Q8.2 P6.1)
   The two @xyflow/react panels + the audit listing:
   - MemoryFlow: stack frames (left) → names → heap values (right);
     shared values converge (aliasing made visible). Deterministic
     manual layout, no auto-zoom.
   - StructureFlow: AST statement tree, active node highlighted by
     the current execution step.
   - StaticListing: frozen code listing (audit mode — no Monaco).
   ============================================================ */

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Handle,
  Position,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { StructureNode, TraceStep } from "@/lib/playground/python/runtime";
import { PYTHON_LAB_LABELS } from "./python-labels";
import { framesAt, heapAt } from "./python-lab-engine";

/* ---------- xyflow custom nodes ---------- */

type FrameNodeData = {
  title: string;
  names: { name: string; value: string }[];
  current: boolean;
  retHint?: string;
};

function FrameNode({ data }: NodeProps) {
  const d = data as unknown as FrameNodeData;
  return (
    <div
      className={`w-[218px] rounded-xl border bg-[var(--card)] shadow-sm transition-colors ${
        d.current ? "border-[var(--mod-python)]" : "border-[var(--hairline)]"
      }`}
      style={{ direction: "ltr" }}
    >
      <div className={`flex items-center justify-between gap-2 rounded-t-xl px-2.5 py-1.5 ${d.current ? "bg-[var(--mod-python)] text-white" : "bg-[var(--panel)] text-[var(--ink-2)]"}`}>
        <span className="truncate font-mono text-[11px] font-bold">{d.title}</span>
        {d.retHint ? <span className="shrink-0 rounded bg-black/20 px-1.5 py-0.5 font-mono text-[9.5px] font-bold">{d.retHint}</span> : null}
      </div>
      {d.names.length === 0 ? (
        <div className="px-2.5 py-2 text-[10.5px] italic text-[var(--ink-3)]">…</div>
      ) : (
        <div className="divide-y divide-[var(--hairline)]">
          {d.names.map((n) => (
            <div key={n.name} className="flex items-center justify-between gap-2 px-2.5 py-1">
              <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--mod-python)]">{n.name}</span>
              <span className="truncate font-mono text-[10.5px] text-[var(--ink-2)]">{n.value}</span>
              <Handle type="source" position={Position.Right} id={n.name} style={{ right: -6, top: "50%", background: "var(--mod-python)", width: 6, height: 6, border: "none" }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type ValueNodeData = { value: string; refs: number };

function ValueNode({ data }: NodeProps) {
  const d = data as unknown as ValueNodeData;
  return (
    <div className="min-w-[150px] max-w-[210px] rounded-xl border border-[var(--hairline)] bg-[var(--panel)] px-2.5 py-1.5 shadow-sm" style={{ direction: "ltr" }}>
      <Handle type="target" position={Position.Left} style={{ left: -6, top: "50%", background: "var(--net-cyan)", width: 6, height: 6, border: "none" }} />
      <div className="truncate font-mono text-[11px] font-bold text-[var(--ink)]" title={d.value}>
        {d.value}
      </div>
      {d.refs > 1 ? <div className="font-mono text-[9px] font-semibold text-[var(--ink-3)]">×{d.refs}</div> : null}
    </div>
  );
}

const memoryNodeTypes = { frame: FrameNode, value: ValueNode };

export function MemoryFlow({ steps, k, lang }: { steps: TraceStep[]; k: number; lang: Lang }) {
  const L = PYTHON_LAB_LABELS[lang];
  const frames = useMemo(() => framesAt(steps, k), [steps, k]);
  const heap = useMemo(() => heapAt(frames, steps[k]?.globals ?? {}), [frames, steps, k]);

  const nodes: Node[] = useMemo(() => {
    const out: Node[] = [];
    let y = 16;
    for (const f of frames) {
      const h = 40 + Math.max(1, f.names.length) * 27 + 8;
      out.push({
        id: `frame-${f.depth}`,
        type: "frame",
        position: { x: 12, y },
        data: {
          title: f.depth === 1 ? L.frameModule : f.func,
          names: f.names,
          current: f.current,
        },
        draggable: false,
        selectable: false,
      });
      y += h + 14;
    }
    let vy = 16;
    for (const hv of heap) {
      out.push({
        id: `val-${hv.value}`,
        type: "value",
        position: { x: 330, y: vy },
        data: { value: hv.value, refs: hv.refs.length },
        draggable: false,
        selectable: false,
      });
      vy += 56;
    }
    return out;
  }, [frames, heap, L.frameModule]);

  const edges: Edge[] = useMemo(() => {
    const out: Edge[] = [];
    for (const hv of heap) {
      for (const r of hv.refs) {
        out.push({
          id: `e-${r.frame}-${r.label}-${hv.value}`,
          source: `frame-${r.frame}`,
          sourceHandle: r.label,
          target: `val-${hv.value}`,
          type: "smoothstep",
          style: { stroke: "var(--hairline-strong, var(--ink-3))", strokeWidth: 1.4 },
        });
      }
    }
    return out;
  }, [heap]);

  const height = Math.max(240, Math.max(nodes.length * 50, 16 + frames.length * 90));

  return (
    <div dir="ltr" style={{ height }} className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--card)]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={memoryNodeTypes}
        fitView={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        colorMode="light"
      >
        <Background gap={18} size={1} color="var(--stage-grid)" />
      </ReactFlow>
    </div>
  );
}

/* ---------- structure graph ---------- */

type StructNodeData = { label: string; kindLabel: string; line: number; active: boolean; color: string };

const KIND_COLOR: Record<string, string> = {
  module: "var(--net-cyan)",
  function: "var(--mod-python)",
  for: "var(--net-violet)",
  while: "var(--net-violet)",
  if: "var(--net-amber)",
  assign: "var(--net-green)",
  print: "var(--net-green)",
  call: "var(--net-cyan)",
  return: "var(--net-pink)",
  other: "var(--ink-3)",
};

function StructNode({ data }: NodeProps) {
  const d = data as unknown as StructNodeData;
  return (
    <div
      className={`w-[214px] rounded-xl border bg-[var(--card)] px-2.5 py-1.5 shadow-sm transition-colors ${d.active ? "border-[var(--mod-python)] ring-2 ring-[var(--mod-python)]/30" : "border-[var(--hairline)]"}`}
      style={{ direction: "ltr" }}
    >
      <div className="mb-0.5 flex items-center justify-between gap-2">
        <span className="truncate text-[9.5px] font-bold" style={{ color: d.color }}>
          {d.kindLabel}
        </span>
        <span className="shrink-0 font-mono text-[9px] font-semibold text-[var(--ink-3)]">L{d.line}</span>
      </div>
      <div className="truncate font-mono text-[11px] font-bold text-[var(--ink)]" title={d.label}>
        {d.label}
      </div>
    </div>
  );
}

const structNodeTypes = { struct: StructNode };

export function StructureFlow({ structure, activeLine, lang }: { structure: StructureNode[]; activeLine: number | null; lang: Lang }) {
  const L = PYTHON_LAB_LABELS[lang];
  const { nodes, edges } = useMemo(() => {
    /* indented-tree layout (DFS): depth indents X, order walks Y —
       width is bounded by tree depth (≤3), so every program fits
       the card width (audit law: no horizontal overflow at any
       statement count) */
    const byId = new Map(structure.map((n) => [n.id, n]));
    const byParent = new Map<string, StructureNode[]>();
    for (const n of structure) {
      const key = n.parent ?? "root";
      const arr = byParent.get(key) ?? [];
      arr.push(n);
      byParent.set(key, arr);
    }
    for (const arr of byParent.values()) arr.sort((a, b) => a.order - b.order);

    const outNodes: Node[] = [];
    const outEdges: Edge[] = [];
    let y = 16;
    const place = (id: string, depth: number): void => {
      const n = byId.get(id);
      if (!n) return;
      const active = activeLine !== null && n.line <= activeLine && activeLine <= n.endLine;
      outNodes.push({
        id: n.id,
        type: "struct",
        position: { x: 16 + depth * 236, y },
        data: {
          label: n.label,
          kindLabel: L.structure[n.kind],
          line: n.line,
          active,
          color: KIND_COLOR[n.kind] ?? "var(--ink-3)",
        },
        draggable: false,
        selectable: false,
      });
      y += 64;
      for (const c of byParent.get(n.id) ?? []) {
        outEdges.push({
          id: `se-${c.id}`,
          source: n.id,
          target: c.id,
          type: "smoothstep",
          style: { stroke: "var(--hairline-strong, var(--ink-3))", strokeWidth: 1.3 },
        });
        place(c.id, depth + 1);
      }
    };
    place("n0", 0);
    return { nodes: outNodes, edges: outEdges };
  }, [structure, activeLine, L]);

  const maxX = nodes.reduce((m, n) => Math.max(m, n.position.x), 0);
  const maxY = nodes.reduce((m, n) => Math.max(m, n.position.y), 0);
  const height = maxY + 96;
  void maxX;

  return (
    <div dir="ltr" style={{ height }} className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--card)]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={structNodeTypes}
        fitView={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        colorMode="light"
      >
        <Background gap={18} size={1} color="var(--stage-grid)" />
      </ReactFlow>
    </div>
  );
}

/* ---------- static code listing (audit mode — no Monaco) ---------- */

export function StaticListing({ source, activeLine }: { source: string; activeLine: number | null }) {
  const lines = source.replace(/\n$/, "").split("\n");
  return (
    <div dir="ltr" className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-3">
      <pre className="font-mono text-[12.5px] leading-6">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`-mx-1 rounded px-1 ${activeLine === i + 1 ? "bg-[var(--accent-tint)] font-bold text-[var(--ink)]" : "text-[var(--ink-2)]"}`}
          >
            <span className="mr-3 inline-block w-5 select-none text-right text-[10px] text-[var(--ink-3)]">{i + 1}</span>
            {line || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}
