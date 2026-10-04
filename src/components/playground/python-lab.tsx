"use client";

/* ============================================================
   Python Playground (ملعب بايثون)
   REAL CPython execution via Pyodide/WASM (lazy singleton), a
   sys.settrace line tracer producing per-step memory snapshots,
   and Python's own ast module for the code-structure graph.
   Nothing is faked: the console shows stdout captured BY the
   run, the memory panel replays REAL observed locals/globals,
   and the structure graph is the REAL AST of the user's source.

   Panels:
   - Monaco editor (self-hosted /monaco/vs, LTR by convention)
   - Live memory: xyflow — stack frames (left) → names → heap
     values (right); shared values converge (aliasing made visible). Deterministic manual layout, no auto-zoom.
   - Code structure: xyflow — AST statement tree, active node
     highlighted by the current execution step.
   Audit mode: same panels frozen at (program, step) — no
   Monaco, no clocks; Pyodide still runs (honest trace).

   Q8.2 P6.1 module map (this file = orchestrator + barrel):
   - ./python-lab-engine — pure memory model (frames/heap at step k)
   - ./python-lab-graphs — @xyflow/react memory + structure panels
   - ./python-lab-hooks  — usePythonTrace (trace state machine)
   ============================================================ */

import dynamic from "next/dynamic";
import { Loader2, Play, ChevronLeft, ChevronRight, Terminal, Cpu, GitBranch, Braces } from "lucide-react";
import { loader } from "@monaco-editor/react";
import { dict } from "@/lib/i18n/dictionaries";
import type { LabComponentProps } from "@/lib/playground/types";
import type { SandboxSpec } from "@/lib/sandbox/types";
import { PYTHON_LAB_PROGRAM_LABEL } from "./python-lab-texts";
import { useSandboxStore } from "@/stores/sandbox";
import { PROGRAMS } from "@/lib/playground/python/programs";
import { PYTHON_LAB_LABELS } from "./python-labels";
import { usePythonTrace } from "./python-lab-hooks";
import { MemoryFlow, StructureFlow, StaticListing } from "./python-lab-graphs";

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
      label: PYTHON_LAB_PROGRAM_LABEL,
      default: "vars",
      options: PROGRAMS.map((p) => ({ value: p.id, label: p.title })),
    },
  ],
};

/* ============================================================
   PythonLab
   ============================================================ */

export function PythonLab({ lang, audit }: LabComponentProps) {
  const d = dict(lang);
  const L = PYTHON_LAB_LABELS[lang];

  const stored = useSandboxStore((s) => s.params[PYTHON_SPEC.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const storedProgram = typeof stored?.program === "string" && PROGRAMS.some((p) => p.id === stored.program) ? (stored.program as string) : "vars";

  /* audit: program by state index */
  const program = audit ? PROGRAMS[audit.stateIndex % PROGRAMS.length] : PROGRAMS.find((p) => p.id === storedProgram) ?? PROGRAMS[0];
  const { source, setSource, trace, steps, current, activeLine, stepIndex, setStepIndex, status, runTrace, editorRef, onStep, ready } = usePythonTrace({
    audit,
    programId: program.id,
    programSource: program.source,
  });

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
