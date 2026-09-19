"use client";

/* ============================================================
   M79 — Python Playground (ملعب بايثون)
   REAL CPython execution via Pyodide/WASM (lazy singleton), a
   sys.settrace line tracer producing per-step memory snapshots,
   and Python's own ast module for the code-structure graph.
   Nothing is faked: the console shows stdout captured BY the
   run, the memory panel replays REAL observed locals/globals,
   and the structure graph is the REAL AST of the user's source.

   Panels:
   - Monaco editor (self-hosted /monaco/vs, LTR by convention)
   - Live memory: xyflow — stack frames (left) → names → heap
     values (right); shared values converge (aliasing made
     visible). Deterministic manual layout, no auto-zoom.
   - Code structure: xyflow — AST statement tree, active node
     highlighted by the current execution step.
   Audit mode: same panels frozen at (program, step) — no
   Monaco, no clocks; Pyodide still runs (honest trace).
   ============================================================ */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Loader2, Play, ChevronLeft, ChevronRight, Terminal, Cpu, GitBranch, Braces } from "lucide-react";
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
import { loader } from "@monaco-editor/react";
import { dict } from "@/lib/i18n/dictionaries";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { LabComponentProps } from "@/lib/playground/types";
import type { SandboxSpec } from "@/lib/sandbox/types";
import { useSandboxStore } from "@/stores/sandbox";
import { getPythonRuntime, traceProgram, type TraceResult, type TraceStep, type StructureNode } from "@/lib/playground/python/runtime";
import { PROGRAMS } from "@/lib/playground/python/programs";
import { PYTHON_LAB_LABELS } from "./python-labels";

/* self-hosted Monaco (offline law) — configured before first load */
loader.config({ paths: { vs: "/monaco/vs" } });

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[260px] place-items-center rounded-xl border border-[var(--hairline)] bg-[var(--card)]">
      <Loader2 className="h-5 w-5 animate-spin text-[var(--ink-3)]" aria-hidden="true" />
    </div>
  ),
});

const PYTHON_SPEC: SandboxSpec = {
  owner: "python-lab",
  params: [
    {
      id: "program",
      kind: "select",
      label: { ar: "البرنامج", en: "Program" },
      default: "vars",
      options: PROGRAMS.map((p) => ({ value: p.id, label: p.title })),
    },
  ],
};

/* ============================================================
   Memory model — pure derivation from the trace
   ============================================================ */

interface FrameView {
  depth: number;
  func: string;
  names: { name: string; value: string }[];
  current: boolean;
}

function framesAt(steps: TraceStep[], k: number): FrameView[] {
  if (k < 0 || k >= steps.length) return [];
  const curDepth = steps[k].depth;
  const out: FrameView[] = [];
  for (let d = 1; d <= curDepth; d++) {
    let last: TraceStep | null = null;
    for (let i = k; i >= 0; i--) {
      if (steps[i].depth === d) {
        last = steps[i];
        break;
      }
    }
    if (!last) continue;
    out.push({
      depth: d,
      func: last.func,
      names: Object.entries(last.locals).map(([name, value]) => ({ name, value })),
      current: d === curDepth,
    });
  }
  return out;
}

function heapAt(frames: FrameView[], globals: Record<string, string>): { value: string; refs: { label: string; frame: number }[] }[] {
  const byValue = new Map<string, { value: string; refs: { label: string; frame: number }[] }>();
  const add = (label: string, value: string, frame: number) => {
    const hit = byValue.get(value);
    if (hit) hit.refs.push({ label, frame });
    else byValue.set(value, { value, refs: [{ label, frame }] });
  };
  for (const f of frames) for (const n of f.names) add(n.name, n.value, f.depth);
  for (const [g, v] of Object.entries(globals)) {
    if (!frames.some((f) => f.depth === 1 && f.names.some((n) => n.name === g))) add(g, v, 1);
  }
  return Array.from(byValue.values());
}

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

function MemoryFlow({ steps, k, lang }: { steps: TraceStep[]; k: number; lang: Lang }) {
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
        } as unknown as Record<string, unknown>,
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
        data: { value: hv.value, refs: hv.refs.length } as unknown as Record<string, unknown>,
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

function StructureFlow({ structure, activeLine, lang }: { structure: StructureNode[]; activeLine: number | null; lang: Lang }) {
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
        } as unknown as Record<string, unknown>,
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

function StaticListing({ source, activeLine }: { source: string; activeLine: number | null }) {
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

/* ============================================================
   PythonLab
   ============================================================ */

type RunStatus = "idle" | "loading" | "ready" | "running" | "error";

export function PythonLab({ lang, audit }: LabComponentProps) {
  const d = dict(lang);
  const L = PYTHON_LAB_LABELS[lang];

  const stored = useSandboxStore((s) => s.params[PYTHON_SPEC.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const storedProgram = typeof stored?.program === "string" && PROGRAMS.some((p) => p.id === stored.program) ? (stored.program as string) : "vars";

  /* audit: program by state index */
  const program = audit ? PROGRAMS[audit.stateIndex % PROGRAMS.length] : PROGRAMS.find((p) => p.id === storedProgram) ?? PROGRAMS[0];
  const [source, setSource] = useState(program.source);
  const [trace, setTrace] = useState<TraceResult | null>(null);
  const [liveStep, setLiveStep] = useState(0);
  const [status, setStatus] = useState<RunStatus>("loading");
  const editorRef = useRef<{ revealLineInCenter: (line: number) => void; createDecorationsCollection: (decs: unknown[]) => void } | null>(null);

  /* program switch resets the editor (render-time adjustment — the
     React-endorsed pattern, no cascading effect setState) */
  const [prevProgramId, setPrevProgramId] = useState(program.id);
  if (prevProgramId !== program.id) {
    setPrevProgramId(program.id);
    setSource(program.source);
  }

  /* audit freeze: step index derives from phase at render time */
  const stepIndex =
    audit && trace && trace.steps.length > 0
      ? Math.min(trace.steps.length - 1, Math.round(audit.phase * (trace.steps.length - 1)))
      : liveStep;
  const setStepIndex = setLiveStep;

  const runTrace = useCallback(async (src: string) => {
    setStatus("running");
    try {
      const result = await traceProgram(src);
      setTrace(result);
      setStepIndex(0);
      setStatus("ready");
    } catch (e) {
      setStatus("error");
      console.error("pyodide trace failed", e);
    }
  }, []);

  /* boot the WASM runtime once (audit too — the trace must be real) */
  useEffect(() => {
    let alive = true;
    getPythonRuntime()
      .then(() => {
        if (!alive) return;
        void runTrace(program.source);
      })
      .catch((e) => {
        if (!alive) return;
        setStatus("error");
        console.error("pyodide boot failed", e);
      });
    return () => {
      alive = false;
    };
  }, [program.source, runTrace]);

  const steps = trace?.steps ?? [];
  const current = steps[stepIndex] ?? null;
  const activeLine = current ? current.line : null;

  /* Monaco: follow the current step */
  useEffect(() => {
    const ed = editorRef.current;
    if (!ed || !activeLine) return;
    ed.revealLineInCenter(activeLine);
    ed.createDecorationsCollection([
      {
        range: { startLineNumber: activeLine, startColumn: 1, endLineNumber: activeLine, endColumn: 1 },
        options: {
          isWholeLine: true,
          className: "py-active-line",
          linesDecorationsClassName: "py-active-gutter",
        },
      },
    ]);
  }, [activeLine]);

  const onStep = (delta: number) => setLiveStep((i) => Math.max(0, Math.min(steps.length - 1, i + delta)));

  const ready = trace !== null && status === "ready";

  return (
    <div
      className={`flex flex-col gap-4 ${audit ? "w-full max-w-4xl" : ""}`}
      data-lab="python"
      data-lab-state={audit ? audit.stateIndex : -1}
      data-lab-ready={ready ? "true" : "false"}
    >
      {/* controls */}
      <section className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{d.labs.python.examples}</span>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={d.labs.python.examples}>
            {PROGRAMS.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={program.id === p.id}
                disabled={!!audit}
                onClick={() => setValue(PYTHON_SPEC.owner, "program", p.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  program.id === p.id
                    ? "border-[var(--mod-python)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--mod-python)]"
                }`}
              >
                {p.title[lang]}
              </button>
            ))}
          </div>
        </div>
        <div className="ms-auto flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-bold ${
              status === "ready"
                ? "border-[var(--net-green)]/40 bg-[var(--net-green)]/10 text-[var(--net-green)]"
                : "border-[var(--hairline)] bg-[var(--panel)] text-[var(--ink-3)]"
            }`}
          >
            {status === "loading" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
            {status === "loading" ? d.labs.python.loadingRuntime : status === "ready" ? d.labs.python.runtimeReady : "…"}
          </span>
          {!audit ? (
            <button
              onClick={() => void runTrace(source)}
              disabled={status === "loading" || status === "running"}
              className="flex items-center gap-1.5 rounded-lg bg-[var(--mod-python)] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
            >
              {status === "running" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
              {status === "running" ? d.labs.python.running : d.labs.python.run}
            </button>
          ) : null}
        </div>
      </section>

      {/* editor + memory */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
            <Braces className="h-3.5 w-3.5 text-[var(--mod-python)]" aria-hidden="true" />
            {d.labs.python.editorTitle}
          </h3>
          {audit ? (
            <StaticListing source={source} activeLine={activeLine} />
          ) : (
            <div dir="ltr" className="overflow-hidden rounded-xl border border-[var(--hairline)]">
              <MonacoEditor
                height="252px"
                language="python"
                theme="vs"
                value={source}
                onChange={(v) => setSource(v ?? "")}
                onMount={(ed) => {
                  editorRef.current = ed as unknown as typeof editorRef.current;
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  fontFamily: "var(--font-mono, monospace)",
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  renderLineHighlight: "none",
                  overviewRulerLanes: 0,
                  padding: { top: 10 },
                  automaticLayout: true,
                  tabSize: 4,
                }}
                loading={
                  <div className="grid place-items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-[var(--ink-3)]" aria-hidden="true" />
                  </div>
                }
              />
            </div>
          )}

          {/* stepper */}
          {steps.length > 0 ? (
            <div className="flex items-center gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--card)] px-3 py-2">
              <button
                onClick={() => onStep(-1)}
                disabled={stepIndex === 0}
                aria-label={d.common.previous}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <input
                type="range"
                dir="ltr"
                min={0}
                max={steps.length - 1}
                step={1}
                value={stepIndex}
                onChange={(e) => setStepIndex(Number(e.target.value))}
                aria-label={d.labs.python.stepOf(stepIndex + 1, steps.length)}
                className="dw-range h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--panel)] accent-[var(--mod-python)]"
              />
              <button
                onClick={() => onStep(1)}
                disabled={stepIndex >= steps.length - 1}
                aria-label={d.common.next}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--ink-2)]">
                {d.labs.python.stepOf(stepIndex + 1, steps.length)}
              </span>
            </div>
          ) : null}

          {/* console */}
          <div className="flex flex-col gap-2">
            <h3 className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--net-green)]" aria-hidden="true" />
              {d.labs.python.consoleTitle}
            </h3>
            <div dir="ltr" className="min-h-[84px] rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-3">
              <pre className="whitespace-pre-wrap font-mono text-[12px] leading-6 text-[var(--ink)]">
                {/* SWC-safe: no optional-chain + nullish inside JSX ternaries */}
                {current && current.out.length > 0 ? current.out : <span className="text-[var(--ink-3)]">{d.labs.python.consoleEmpty}</span>}
              </pre>
              {trace?.error ? (
                <div className="mt-2 rounded-lg bg-[var(--danger)]/10 px-3 py-2">
                  <p className="text-[11px] font-bold text-[var(--danger)]">
                    {d.labs.python.errorTitle}: <span className="lat-token font-mono">{trace.error.type}</span>
                    {trace.error.line !== null ? <span className="lat-token font-mono"> · L{trace.error.line}</span> : null}
                  </p>
                  <p dir="ltr" className="lat-token mt-0.5 font-mono text-[10.5px] text-[var(--danger)]/80">
                    {trace.error.msg}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* memory */}
        <div className="flex flex-col gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
              <GitBranch className="h-3.5 w-3.5 text-[var(--mod-python)]" aria-hidden="true" />
              {d.labs.python.memoryTitle}
            </h3>
            <p className="mt-1 text-[10.5px] leading-relaxed text-[var(--ink-3)]">{L.memoryHint}</p>
          </div>
          {steps.length > 0 && current ? (
            <MemoryFlow steps={steps} k={stepIndex} lang={lang} />
          ) : (
            <div className="grid h-[240px] place-items-center rounded-xl border border-dashed border-[var(--hairline)] text-xs text-[var(--ink-3)]">
              {status === "loading" ? d.labs.python.loadingRuntime : d.labs.python.consoleEmpty}
            </div>
          )}
        </div>
      </div>

      {/* structure graph */}
      <div className="flex flex-col gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
            <GitBranch className="h-3.5 w-3.5 text-[var(--net-violet)]" aria-hidden="true" />
            {d.labs.python.structureTitle}
          </h3>
          <p className="mt-1 text-[10.5px] leading-relaxed text-[var(--ink-3)]">{L.structureHint}</p>
        </div>
        {trace ? <StructureFlow structure={trace.structure} activeLine={activeLine} lang={lang} /> : null}
      </div>
    </div>
  );
}
