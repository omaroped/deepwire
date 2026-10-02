"use client";

/* ============================================================
   M19/M20 — Journey & phases UI with concept cards
   Phases unfold in registry order; each card lazy-mounts its
   live ambient preview on scroll (useInView once) and carries
   the concept identity, difficulty and completed state.
   ============================================================ */

import React, { useMemo } from "react";
import { Play, CheckCircle2, Clock, BarChart3, MousePointerClick } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { dict as getDict } from "@/lib/i18n/dictionaries";
import { MODULES, moduleSequence } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { useLangStore, useProgressStore, type ModuleId } from "@/stores/platform";
import { isBespoke, getLazyAmbientLoop, prefetchConceptAssets } from "@/components/animations/lazy-registry";

/* ---------- lazy ambient card preview (M85) ---------- */

function AmbientPreview({ conceptId }: { conceptId: string }) {
  const [ref, inView] = useReveal<HTMLDivElement>("120px");
  const lang = useLangStore((s) => s.lang);
  /* module-level stable lazy wrapper; the placeholder grid holds the slot */
  const LazyLoop = useMemo(() => getLazyAmbientLoop(conceptId), [conceptId]);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--stage-bg)]">
      {inView ? (
        <React.Suspense fallback={<div className="aspect-[16/9] w-full bg-[var(--stage-bg)] stage-grid-bg" />}>
          {/* registry-selected lazy loop: identity is stable — every wrapper
              is created once at module scope in lazy-registry (LAZY_LOOPS),
              so the rule's remount concern cannot occur here */}
          {/* eslint-disable-next-line react-hooks/static-components */}
          <LazyLoop lang={lang} />
        </React.Suspense>
      ) : (
        <div className="aspect-[16/9] w-full bg-[var(--stage-bg)] stage-grid-bg" />
      )}
      <span className="absolute top-2 end-2 rounded-full bg-[var(--card)]/90 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-3)] backdrop-blur" dir="ltr">
        ∞ loop
      </span>
    </div>
  );
}

/* ---------- concept card (M20) ---------- */

function ConceptCard({
  conceptId,
  index,
  onOpen,
}: {
  conceptId: string;
  index: number;
  onOpen: (id: string) => void;
}) {
  const lang = useLangStore((s) => s.lang);
  const d = getDict(lang);
  const seen = useProgressStore((s) => s.seen[conceptId]);
  const seed = CONCEPT_SEEDS[conceptId];
  const conceptModule = MODULES[seed.module];
  const bespoke = isBespoke(conceptId);
  if (!seed) return null;

  const title = lang === "ar" ? seed.title : seed.titleEn;
  const tagline = lang === "ar" ? seed.tagline : seed.taglineEn;

  return (
    <article
      /* P04-B1 (inventory #36-40, VLM "journey voids"): the cards used
         dw-reveal + IntersectionObserver(-40px) — below-fold cards sat
         at opacity:0 until scrolled into view, so full-page captures
         and fast scrolls painted ~700px EMPTY voids per phase (the
         recurring VLM finding). Cards now play a one-shot mount rise
         (staggered by grid column); visibility never depends on scroll.
         Reduced-motion (globals.css) collapses it to instant. */
      className="dw-rise"
      style={{ animationDelay: `${(index % 4) * 0.06}s` }}
    >
      <button
        onClick={() => onOpen(conceptId)}
        onPointerEnter={() => prefetchConceptAssets(conceptId)}
        onFocus={() => prefetchConceptAssets(conceptId)}
        className="group flex h-full w-full flex-col rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-start transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg"
        aria-label={`${d.journey.startLearning}: ${title}`}
      >
        <div className="relative">
          <AmbientPreview conceptId={conceptId} />
          {seen ? (
            <span className="absolute top-2 start-2 grid h-7 w-7 place-items-center rounded-full bg-[var(--net-green)] text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          ) : null}
        </div>

        <div className="mt-3.5 flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-[17px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--accent-deep)]">
              {title}
            </h3>
            {bespoke ? (
              <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--accent-tint)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-deep)]">
                <MousePointerClick className="h-3 w-3" />
                {d.journey.interactiveChip}
              </span>
            ) : null}
          </div>
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.75] text-[var(--ink-2)]">{tagline}</p>

          <div className="mt-auto flex items-center gap-2 pt-3.5 text-[11px] text-[var(--ink-3)]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {seed.minutes} {d.common.minutes}
            </span>
            <span className="inline-flex items-center gap-1">
              <BarChart3 className="h-3 w-3" />
              {d.card.difficulty[seed.difficulty]}
            </span>
            {/* P10-B1 (Q6.5): text uses the -text accent variant — the base
                accent is a stroke/fill token (networking #3e7cb1 was 4.45:1
                as 11px text on the white card; axe color-contrast ×15). */}
            <span className="ms-auto inline-flex items-center gap-1 font-bold" style={{ color: `var(${conceptModule.accentVar}-text)` }}>
              <Play className="h-3 w-3 rtl:-scale-x-100" />
              {d.card.guided}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

/* ---------- journey ---------- */

export function Journey({ moduleId, onOpen }: { moduleId: ModuleId; onOpen: (id: string) => void }) {
  const lang = useLangStore((s) => s.lang);
  const d = getDict(lang);
  const seen = useProgressStore((s) => s.seen);
  const mod = MODULES[moduleId];

  const ids = moduleSequence(moduleId);
  let seenCount = 0;
  for (const id of ids) if (seen[id]) seenCount++;

  return (
    <section id="journey" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      {/* module recap strip */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)] sm:text-3xl">{d.journey.title}</h2>
          <p className="mt-2 max-w-xl text-[15px] leading-[1.85] text-[var(--ink-2)]">{d.journey.sub}</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] px-4 py-3">
          <span className="relative grid h-10 w-10 place-items-center">
            <svg width={40} height={40} viewBox="0 0 40 40" className="absolute inset-0">
              <circle cx={20} cy={20} r={16} fill="none" stroke="var(--hairline)" strokeWidth={4} />
              <circle
                cx={20}
                cy={20}
                r={16}
                fill="none"
                stroke={`var(${mod.accentVar})`}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 16}
                strokeDashoffset={2 * Math.PI * 16 * (1 - seenCount / ids.length)}
                style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                transform="rotate(-90 20 20)"
              />
            </svg>
            <span className="font-mono text-[11px] font-bold text-[var(--ink)]">
              {seenCount}/{ids.length}
            </span>
          </span>
          <span className="text-sm font-bold text-[var(--ink-2)]">
            {seenCount} {d.journey.conceptsSeen}
          </span>
        </div>
      </div>

      {/* phases */}
      {/* P04-B1 — uniform block rhythm: phase separation now matches the
          recap→phases gap (40px); the old space-y-14 (56px) vs 16px card
          gap was a 3.5× jump the VLM read as broken rhythm. Scale is now
          16 (cards) / 24 (header→cards) / 40 (blocks) — no 3× jumps. */}
      <div className="mt-10 space-y-10">
        {mod.phases.map((phase, pi) => {
          const phaseSeen = phase.conceptIds.filter((id) => seen[id]).length;
          const complete = phaseSeen === phase.conceptIds.length;
          const state = phaseSeen === 0 ? d.journey.notStarted : complete ? d.journey.complete : d.journey.inProgress;
          return (
            <div key={phase.id} className="relative">
              {/* phase header */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--hairline)] pb-4">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold text-white"
                  style={{ background: `var(${mod.accentVar})` }}
                >
                  {pi + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                    {lang === "ar" ? phase.title : phase.titleEn}
                  </h3>
                </div>
                <div className="ms-auto flex items-center gap-3 text-xs text-[var(--ink-3)]">
                  <span
                    className={`rounded-full px-2.5 py-1 font-bold ${
                      complete
                        ? "bg-[var(--net-green)]/12 text-[var(--net-green)]"
                        : phaseSeen > 0
                          ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                          : "bg-[var(--panel)] text-[var(--ink-3)]"
                    }`}
                  >
                    {state}
                  </span>
                  <span className="font-mono">
                    {phaseSeen}/{phase.conceptIds.length}
                  </span>
                </div>
              </div>

              {/* concept cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {phase.conceptIds.map((id, i) => (
                  <ConceptCard key={id} conceptId={id} index={i} onOpen={onOpen} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
