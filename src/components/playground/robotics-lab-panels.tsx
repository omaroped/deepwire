"use client";

/* ============================================================
   Robotics lab — PANELS (split from robotics-lab.tsx, Q8.2 P6.1)
   MathPanel — the law-of-cosines chain, live: target, wrist,
   |W|, cosines, θ1/θ2/θ3, and the FK round-trip error row (the
   no-false-geometry proof, re-derived on every render).
   ============================================================ */

import { ShieldCheck, TriangleAlert } from "lucide-react";
import { dict } from "@/lib/i18n/dictionaries";
import type { Lang } from "@/lib/i18n/dictionaries";
import { solveIk, fk } from "@/lib/playground/robotics/ik";
import { ROBOTICS_LAB_LABELS } from "./robotics-labels";
import { deg } from "./robotics-lab-engine";

export function MathPanel({ lang, targetRel, elbowUp, phi }: { lang: Lang; targetRel: { x: number; y: number }; elbowUp: boolean; phi: number }) {
  const L = ROBOTICS_LAB_LABELS[lang];
  const d = dict(lang);
  const sol = solveIk(targetRel.x, targetRel.y, phi, elbowUp);
  const angles = sol.angles ?? sol.stretchedAngles;
  const ee = fk(angles as [number, number, number]);
  const err = Math.hypot(ee.x - targetRel.x, ee.y - targetRel.y);
  const r = Math.hypot(sol.wrist.x, sol.wrist.y);

  const rows: { label: string; value: string; tone?: "ok" | "error" }[] = [
    { label: L.math.target, value: `(${targetRel.x.toFixed(1)}, ${targetRel.y.toFixed(1)})` },
    { label: L.math.wristFormula, value: `(${sol.wrist.x.toFixed(1)}, ${sol.wrist.y.toFixed(1)})` },
    { label: `r = |W|`, value: r.toFixed(1) },
    { label: L.math.cosinesFormula, value: sol.reachable ? sol.c2.toFixed(4) : sol.c2.toFixed(4) },
    { label: `${L.math.theta2} ${elbowUp ? "(+)" : "(−)"}`, value: `${deg(angles[1])}°` },
    { label: L.math.theta1, value: `${deg(angles[0])}°` },
    { label: L.math.theta3, value: `${deg(angles[2])}°` },
    {
      label: L.math.fkCheck,
      value: `(${ee.x.toFixed(2)}, ${ee.y.toFixed(2)}) · ${d.labs.robotics.fkCheck} Δ = ${err.toFixed(3)}`,
      tone: sol.reachable ? "ok" : "error",
    },
  ];

  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--mod-robotics)]" aria-hidden="true" />
        {d.labs.robotics.mathTitle}
      </h3>
      <dl className="grid gap-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--panel)] px-3 py-1.5">
            <dt dir="ltr" className="lat-token truncate font-mono text-[11px] font-semibold text-[var(--ink-3)]">
              {row.label}
            </dt>
            <dd
              dir="ltr"
              className={`lat-token shrink-0 font-mono text-[11.5px] font-bold ${
                row.tone === "ok" ? "text-[var(--net-green)]" : row.tone === "error" ? "text-[var(--danger)]" : "text-[var(--ink)]"
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <p
        className={`mt-3 flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11.5px] font-bold ${
          sol.reachable ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]" : "bg-[var(--danger)]/10 text-[var(--danger)]"
        }`}
      >
        {sol.reachable ? <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" /> : <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />}
        {sol.reachable ? L.math.reachable : L.math.unreachable}
      </p>
    </section>
  );
}
