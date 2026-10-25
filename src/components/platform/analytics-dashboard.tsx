"use client";

/* ============================================================
   Learning Analytics Dashboard (لوحة تقدّمي)
   Full-screen overlay surface like the concept overlay. Custom
   lightweight SVG charts — no charting library (the <200KB initial-JS law forbids recharts on the eager graph, and this surface is lazy anyway; bespoke SVG keeps the whole platform chart-idiom consistent: module accent vars, hairline grid).

   SWC law: no `?.` + `??` inside JSX props/ternaries — every
   derived value is computed before the return statement.
   ============================================================ */

import React, { useEffect, useMemo, useState } from "react";
import { X, BarChart3, Clock, Award, GraduationCap, Compass, ShieldCheck, RotateCcw, Check } from "lucide-react";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useProgressStore, useQuizStore, type ModuleId } from "@/stores/platform";
import {
  useAnalyticsStore,
  totalMinutes,
  quizTotals,
  lastNDays,
  minutesForDays,
} from "@/stores/analytics";
import { MODULES, MODULE_IDS, moduleSequence } from "@/content/modules";
import { useFocusTrap } from "@/hooks/useFocusTrap";

/* ---------- primitives ---------- */

function StatCard({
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

function SectionCard({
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
function ModuleBar({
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
function TimeBar({ title, minutes, max, unit, accent }: { title: string; minutes: number; max: number; unit: string; accent: string }) {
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
function ActivityChart({ days, values, accent, todayLabel }: { days: string[]; values: number[]; accent: string; todayLabel: string }) {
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

/* ---------- main ---------- */

export function AnalyticsDashboard({ open, onClose }: { open: boolean; onClose: () => void }) {
  /* D18 LOCALE LEAK (ORDERS 11:58): page locale + strings from the
     provider (URL-exact) — the lang store mirror can desync pre-hydration. */
  const lang = useCatalogLocale();
  const d = useCatalog().ui;
  const a = d.analytics;
  const seen = useProgressStore((s) => s.seen);
  const best = useQuizStore((s) => s.best);
  /* W3-P3.3-C — narrow analytics selectors: the whole-store subscription
     re-rendered this tree on EVERY analytics write (conceptOpens bumps,
     tutor counters, the 10s module-seconds tick) even while the dialog
     rendered null. Only the rendered slices subscribe now; the reset
     action arrives as a stable reference. No useShallow needed — every
     selector returns a store field directly (primitive / stable object). */
  const moduleSeconds = useAnalyticsStore((s) => s.moduleSeconds);
  const quizAttempts = useAnalyticsStore((s) => s.quizAttempts);
  const quizPasses = useAnalyticsStore((s) => s.quizPasses);
  const daily = useAnalyticsStore((s) => s.daily);
  const tutorAsks = useAnalyticsStore((s) => s.tutorAsks);
  const tutorSessions = useAnalyticsStore((s) => s.tutorSessions);
  const resetAnalytics = useAnalyticsStore((s) => s.reset);
  const [resetDone, setResetDone] = useState(false);

  /* Esc closes (palette/glossary-safe: those layers are not open together) */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* body scroll lock while open */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  /* ---------- all derived values computed BEFORE JSX (SWC law) ---------- */
  const totals = useMemo(() => {
    const mins = totalMinutes(moduleSeconds);
    const { attempts, passes } = quizTotals(quizAttempts, quizPasses);
    return { mins, attempts, passes };
  }, [moduleSeconds, quizAttempts, quizPasses]);

  const moduleRows = useMemo(() => {
    /* P1 phone-only (Omar 17:13): the dashboard reports the FULL set —
       a phone-hidden concept stays reachable by deep link, so its
       opens/quiz counts are real learner data on every viewport. */
    return MODULE_IDS.map((m: ModuleId) => {
      const ids = moduleSequence(m);
      let n = 0;
      for (const id of ids) if (seen[id]) n++;
      const seconds = moduleSeconds[m] ?? 0;
      return {
        id: m,
        title: MODULES[m][lang === "ar" ? "title" : "titleEn"],
        accent: `var(${MODULES[m].accentVar})`,
        seen: n,
        total: ids.length,
        minutes: Math.round(seconds / 60),
      };
    });
  }, [lang, seen, moduleSeconds]);

  const maxMinutes = useMemo(() => Math.max(...moduleRows.map((r) => r.minutes)), [moduleRows]);

  /* quiz attempts per module */
  const moduleQuiz = useMemo(() => {
    return MODULE_IDS.map((m: ModuleId) => {
      const ids = moduleSequence(m); /* full set — deep links keep hidden ones reachable */
      let attempts = 0;
      let passes = 0;
      for (const id of ids) {
        attempts += quizAttempts[id] ?? 0;
        passes += quizPasses[id] ?? 0;
      }
      return { id: m, attempts, passes };
    });
  }, [quizAttempts, quizPasses]);

  const days = useMemo(() => lastNDays(14), []);
  const activity = useMemo(() => minutesForDays(daily, days), [daily, days]);
  const todayMinutes = activity[activity.length - 1] ?? 0;

  const conceptsSeen = moduleRows.reduce((acc, r) => acc + r.seen, 0);
  const conceptsTotal = moduleRows.reduce((acc, r) => acc + r.total, 0);
  const passRate = totals.attempts > 0 ? Math.round((totals.passes / totals.attempts) * 100) : null;
  const hasAnyData =
    conceptsSeen > 0 || totals.attempts > 0 || totals.mins > 0 || tutorAsks > 0;
  const passRateText = passRate === null ? "—" : `${passRate}%`;
  /* single token — never wraps (VLM fix: "4min 0min" stacked badly) */
  const timeText = `${totals.mins} ${a.minutesShort}`;
  const overallAvgBest = useMemo(() => {
    const vals = Object.values(best);
    if (vals.length === 0) return null;
    return vals.reduce((x, y) => x + y, 0) / vals.length;
  }, [best]);
  const overallAvgBestText = overallAvgBest === null ? "—" : `${Math.round(overallAvgBest * 100)}%`;

  const quizRows = moduleRows.map((r, i) => ({ ...r, quiz: moduleQuiz[i] }));

  /* P04-B1 — aria-modal dialog without a trap (inventory #115):
     real Tab/Shift+Tab cycling + focus restore; Esc stays on the
     guarded window handler below. Hooks stay above the early return. */
  const trapRef = useFocusTrap<HTMLDivElement>(open);

  if (!open) return null;

  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      className="dw-fade fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={a.title}
    >
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        {/* header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">{a.title}</h2>
            <p className="mt-1 text-sm text-[var(--ink-2)]">{a.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label={a.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {hasAnyData ? (
          <>
            {/* hero stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <StatCard
                icon={<Compass className="h-4.5 w-4.5" aria-hidden="true" />}
                label={a.statConcepts}
                value={`${conceptsSeen}/${conceptsTotal}`}
                accent="var(--mod-networking)"
              />
              <StatCard
                icon={<Award className="h-4.5 w-4.5" aria-hidden="true" />}
                label={a.statPassRate}
                value={passRateText}
                hint={totals.attempts > 0 ? `${a.attemptsCount}: ${totals.attempts}` : a.quizNoAttempts}
                accent="var(--mod-python)"
              />
              <StatCard
                icon={<Clock className="h-4.5 w-4.5" aria-hidden="true" />}
                label={a.statTime}
                value={timeText}
                hint={a.timeHint}
                accent="var(--mod-robotics)"
              />
              <StatCard
                icon={<GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />}
                label={a.statTutor}
                value={String(tutorAsks)}
                hint={`${tutorSessions} ${a.tutorSessions}`}
                accent="var(--accent)"
              />
            </div>

            {/* module progress */}
            <div className="mt-4">
              <SectionCard title={a.moduleProgress}>
                <div className="space-y-5">
                  {moduleRows.map((r) => (
                    <ModuleBar
                      key={r.id}
                      title={r.title}
                      seen={r.seen}
                      total={r.total}
                      label={a.conceptsOf(r.seen, r.total)}
                      accent={r.accent}
                    />
                  ))}
                </div>
              </SectionCard>
            </div>

            {/* time per module */}
            <div className="mt-4">
              <SectionCard title={a.timeTitle} hint={a.timeHint}>
                <div className="space-y-3.5">
                  {moduleRows.map((r) => (
                    <TimeBar
                      key={r.id}
                      title={r.title}
                      minutes={r.minutes}
                      max={maxMinutes}
                      unit={a.minutesShort}
                      accent={r.accent}
                    />
                  ))}
                </div>
              </SectionCard>
            </div>

            {/* quiz performance */}
            <div className="mt-4">
              <SectionCard title={a.quizTitle} hint={`${a.quizHint} · ${a.avgBest}: ${overallAvgBestText}`}>
                {totals.attempts === 0 ? (
                  <p className="rounded-xl bg-[var(--panel)] px-4 py-3 text-sm text-[var(--ink-2)]">{a.quizNoAttempts}</p>
                ) : (
                  <div className="space-y-4">
                    {quizRows.map((r) => (
                      <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl bg-[var(--panel)] px-4 py-3">
                        <p className="text-sm font-bold text-[var(--ink)]">{r.title}</p>
                        <div className="flex items-center gap-4 text-xs tabular-nums">
                          <span className="text-[var(--ink-2)]">
                            {a.attemptsCount}: <span dir="ltr" className="font-bold text-[var(--ink-2)]">{r.quiz.attempts}</span>
                          </span>
                          <span
                            className="rounded-full px-2.5 py-1 font-bold text-white/95"
                            style={{ background: r.accent }}
                          >
                            <span dir="ltr">{r.quiz.attempts > 0 ? `${Math.round((r.quiz.passes / r.quiz.attempts) * 100)}%` : "—"}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </SectionCard>
            </div>

            {/* tutor usage */}
            <div className="mt-4">
              <SectionCard title={a.tutorTitle} hint={a.tutorHint}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-xl bg-[var(--panel)] px-4 py-2.5 text-sm text-[var(--ink-2)]">
                    <span dir="ltr" className="font-serif text-xl font-bold text-[var(--ink)]">{tutorAsks}</span>
                    <span className="mx-1.5">·</span>
                    {a.statTutor}
                  </span>
                  <span className="rounded-xl bg-[var(--panel)] px-4 py-2.5 text-sm text-[var(--ink-2)]">
                    <span dir="ltr" className="font-serif text-xl font-bold text-[var(--ink)]">{tutorSessions}</span>
                    <span className="mx-1.5">·</span>
                    {a.tutorSessions}
                  </span>
                </div>
              </SectionCard>
            </div>

            {/* activity */}
            <div className="mt-4">
              <SectionCard title={a.activityTitle} hint={`${a.activityHint} · ${a.today}: ${Math.round(todayMinutes)} ${a.minutesShort}`}>
                <ActivityChart days={days} values={activity} accent="var(--accent)" todayLabel={a.today} />
              </SectionCard>
            </div>
          </>
        ) : (
          /* empty state */
          <div className="mt-10 rounded-2xl border border-dashed border-[var(--hairline)] bg-[var(--card)] px-6 py-14 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--panel)] text-[var(--ink-2)]">
              <BarChart3 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-xl font-bold text-[var(--ink)]">{a.emptyTitle}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-2)]">{a.emptyBody}</p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-[var(--ink)] px-6 py-2.5 text-sm font-bold text-[var(--bg)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {d.common.start}
            </button>
          </div>
        )}

        {/* privacy + reset */}
        <div className="mt-6 flex flex-col items-center gap-3 border-t border-[var(--hairline)] pt-5 sm:flex-row sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-[var(--ink-2)]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            {a.privacyNote}
          </p>
          <button
            onClick={() => {
              resetAnalytics();
              useProgressStore.getState().reset();
              setResetDone(true);
              window.setTimeout(() => setResetDone(false), 1600);
            }}
            className="flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-4 py-2 text-xs font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            {resetDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
            {resetDone ? a.resetDone : a.resetData}
          </button>
        </div>
      </div>
    </div>
  );
}
