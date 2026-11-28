"use client";

/* Analytics dashboard primitives (split from analytics-dashboard.tsx, W6-P6.1 file-size ratchet; barrel re-export from the original path). */

import React, { useEffect, useMemo, useState } from "react";

/* ---------- primitives ---------- */

export function StatCard({
  icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  accent: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
          style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)`, color: accent }}
        >
          {icon}
        </span>
        <p className="text-[13px] font-bold leading-snug text-[var(--ink-2)]">{label}</p>
      </div>
      <p className="mt-3 font-serif text-3xl font-bold tabular-nums text-[var(--ink)]" dir="ltr" style={{ textAlign: "start" }}>
        {value}
      </p>
      {hint ? <p className="mt-1 text-[11px] text-[var(--ink-2)]">{hint}</p> : null}
    </div>
  );
}

export function SectionCard({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-5 sm:p-6">
      <h3 className="font-serif text-lg font-bold text-[var(--ink)]">{title}</h3>
      {hint ? <p className="mt-0.5 text-xs text-[var(--ink-2)]">{hint}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** horizontal progress bar row (module accent, RTL-native flex) */
export function ModuleBar({
  title,
  seen,
  total,
  label,
  accent,
}: {
  title: string;
  seen: number;
  total: number;
  label: string;
  accent: string;
}) {
  const pct = total > 0 ? seen / total : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-bold text-[var(--ink)]">{title}</p>
        <p className="text-xs tabular-nums text-[var(--ink-2)]">{label}</p>
      </div>
      <div
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--panel)]"
        role="progressbar"
        aria-valuenow={seen}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${title} — ${label}`}
      >
        <div
          className="h-full rounded-full transition-[width] duration-700"
          style={{ width: `${Math.max(pct * 100, pct > 0 ? 3 : 0)}%`, background: accent }}
        />
      </div>
    </div>
  );
}

/** time bars — SVG free, plain divs; RTL grows from the start edge.
 *  number + unit live INSIDE the bar together (no detached unit column). */
export function TimeBar({ title, minutes, max, unit, accent }: { title: string; minutes: number; max: number; unit: string; accent: string }) {
  const pct = max > 0 ? minutes / max : 0;
  const label = `${minutes} ${unit}`;
  return (
    <div className="flex items-center gap-3">
      <p className="w-20 shrink-0 text-sm font-bold text-[var(--ink)] sm:w-24">{title}</p>
      <div className="h-7 flex-1 overflow-hidden rounded-lg bg-[var(--panel)]">
        <div
          className="flex h-full items-center justify-end rounded-lg pe-2.5 text-[11px] font-bold tabular-nums text-white/90"
          style={{ width: `${Math.max(pct * 100, minutes > 0 ? 18 : 0)}%`, background: accent }}
        >
          {minutes > 0 ? <span dir="ltr">{label}</span> : null}
        </div>
      </div>
    </div>
  );
}

/** 14-day activity — bespoke SVG mini bar chart, LTR geometry, Arabic labels outside */
export function ActivityChart({ days, values, accent, todayLabel }: { days: string[]; values: number[]; accent: string; todayLabel: string }) {
  const W = 560;
  const H = 120;
  const PAD = 6;
  const max = Math.max(1, ...values);
  const slot = (W - PAD * 2) / values.length;
  const barW = Math.min(20, slot * 0.55);
  const last = values.length - 1;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-28 w-full" role="img" aria-label={todayLabel} preserveAspectRatio="none">
        {/* grid lines at 25/50/75% */}
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={0} x2={W} y1={H - PAD - (H - PAD * 2) * g} y2={H - PAD - (H - PAD * 2) * g} stroke="var(--hairline)" strokeWidth={1} strokeDasharray="3 5" />
        ))}
        <line x1={0} x2={W} y1={H - PAD} y2={H - PAD} stroke="var(--hairline)" strokeWidth={1.5} />
        {values.map((v, i) => {
          const h = (v / max) * (H - PAD * 2);
          const x = PAD + slot * i + (slot - barW) / 2;
          const y = H - PAD - h;
          return (
            <g key={days[i]}>
              <rect x={x} y={y} width={barW} height={Math.max(h, v > 0 ? 3 : 0)} rx={3} fill={i === last ? accent : `color-mix(in srgb, ${accent} 45%, transparent)`} />
              {v === 0 ? <rect x={x} y={H - PAD - 3} width={barW} height={3} rx={1.5} fill="var(--hairline)" /> : null}
            </g>
          );
        })}
      </svg>
      <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-[var(--ink-2)]" dir="ltr">
        <span>{days[0]?.slice(5)}</span>
        <span>{todayLabel}</span>
        <span>{days[last]?.slice(5)}</span>
      </div>
    </div>
  );
}
