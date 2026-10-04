"use client";

/* ============================================================
   Python lab — RUN HOOK (split from python-lab.tsx, Q8.2 P6.1)
   The trace state machine: editor source, pyodide trace result,
   run status, live/audit step cursor, and the Monaco follow
   effect. Called once by the PythonLab orchestrator — hook order
   is identical to the pre-split component (Q8.2 behavior law).
   ============================================================ */

import { useCallback, useEffect, useRef, useState } from "react";
import type { LabAuditState } from "@/lib/playground/types";
import { getPythonRuntime, traceProgram, type TraceResult } from "@/lib/playground/python/runtime";

export type RunStatus = "idle" | "loading" | "ready" | "running" | "error";

export function usePythonTrace(opts: { audit?: LabAuditState; programId: string; programSource: string }) {
  const { audit, programId, programSource } = opts;

  const [source, setSource] = useState(programSource);
  const [trace, setTrace] = useState<TraceResult | null>(null);
  const [liveStep, setLiveStep] = useState(0);
  const [status, setStatus] = useState<RunStatus>("loading");
  const editorRef = useRef<{ revealLineInCenter: (line: number) => void; createDecorationsCollection: (decs: unknown[]) => void } | null>(null);

  /* program switch resets the editor (render-time adjustment — the
     React-endorsed pattern, no cascading effect setState) */
  const [prevProgramId, setPrevProgramId] = useState(programId);
  if (prevProgramId !== programId) {
    setPrevProgramId(programId);
    setSource(programSource);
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
        void runTrace(programSource);
      })
      .catch((e) => {
        if (!alive) return;
        setStatus("error");
        console.error("pyodide boot failed", e);
      });
    return () => {
      alive = false;
    };
  }, [programSource, runTrace]);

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

  return { source, setSource, trace, steps, current, activeLine, stepIndex, setStepIndex, status, runTrace, editorRef, onStep, ready };
}
