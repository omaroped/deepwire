"use client";

/* ============================================================
   M77 — Lab component registry (lazy, code-split)
   Monaco + Pyodide + xyflow stay OUT of the header/journey
   bundle: each lab loads on first open via next/dynamic.
   ============================================================ */

import dynamic from "next/dynamic";
import type { LabComponentProps, LabId } from "@/lib/playground/types";

const loadingShell = (label: string) => (
  <div className="grid h-[420px] place-items-center rounded-2xl border border-[var(--hairline)] bg-[var(--card)]">
    <div className="flex flex-col items-center gap-3">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--hairline)] border-t-[var(--accent)]" aria-hidden="true" />
      <p className="text-xs font-semibold text-[var(--ink-3)]">{label}</p>
    </div>
  </div>
);

const NetworkLab = dynamic(() => import("./network-lab").then((m) => m.NetworkLab), {
  ssr: false,
  loading: () => loadingShell("Network lab…"),
});
const PythonLab = dynamic(() => import("./python-lab").then((m) => m.PythonLab), {
  ssr: false,
  loading: () => loadingShell("Python lab…"),
});
const RoboticsLab = dynamic(() => import("./robotics-lab").then((m) => m.RoboticsLab), {
  ssr: false,
  loading: () => loadingShell("Robotics lab…"),
});

export function LabComponent({ labId, ...props }: LabComponentProps & { labId: LabId }) {
  switch (labId) {
    case "network":
      return <NetworkLab {...props} />;
    case "python":
      return <PythonLab {...props} />;
    case "robotics":
      return <RoboticsLab {...props} />;
  }
}
