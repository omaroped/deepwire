"use client";

/* ============================================================
   Journey & phases UI with concept cards
   Phases unfold in registry order; each card lazy-mounts its
   live ambient preview on scroll (useInView once) and carries
   the concept identity, difficulty and completed state.
   Landing HTML diet: the landing SSRs 15 cards and
   every card repeated its full Tailwind chain + 4 inline lucide
   SVGs in the HTML (measured: 22.6 KB of icon markup alone).
   Icons now come from a <symbol> sprite (W3 icon system below)
   and the repeated card chrome moved to frozen component classes
   in globals.css (.dw-card-*) — byte-identical declarations,
   shorter document. No data-flow change: the module/seed imports
   stay the single source of truth for what renders.
   ============================================================ */

import React, { useMemo } from "react";
import { useReveal } from "@/hooks/useReveal";
import { MODULES, moduleSequence, isHiddenConcept, visibleSequence } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useProgressStore, type ModuleId } from "@/stores/platform";
import { isBespoke, getLazyAmbientLoop, prefetchConceptAssets } from "@/components/animations/home-registry";

/* ---------- Card icon sprite ----------
   The 5 per-card lucide icons (lucide-react v0.525.0, ISC — path data copied verbatim from dist/esm/icons) collapse into
   one <symbol> sprite rendered once per Journey section; each
   use-site becomes <svg><use href="#jwi-*"/></svg> (~62 B) so
   SSR no longer emits ~310 B of inline icon markup × 60.
   Presentation attrs live on the <symbol>, so currentColor and
   the rtl:-scale-x-100 class on the outer <svg> keep working.
   circle-check is in the sprite even though the seen badge is
   client-only — the sprite is always in the DOM for later mounts.
   ------------------------------------------------ */

type CardIconName = "clock" | "chart-column" | "play" | "mouse-pointer-click" | "circle-check";

function CardIconSprite() {
  const sym = (id: CardIconName, children: React.ReactNode) => (
    <symbol
      key={id}
      id={`jwi-${id}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </symbol>
  );
  return (
    <svg className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
      <defs>
        {sym("clock", (
          <>
            <path d="M12 6v6l4 2" />
            <circle cx="12" cy="12" r="10" />
          </>
        ))}
        {sym("chart-column", (
          <>
            <path d="M3 3v16a2 2 0 0 0 2 2h16" />
            <path d="M18 17V9" />
            <path d="M13 17V5" />
            <path d="M8 17v-3" />
          </>
        ))}
        {sym("play", <polygon points="6 3 20 12 6 21 6 3" />)}
        {sym("mouse-pointer-click", (
          <>
            <path d="M14 4.1 12 6" />
            <path d="m5.1 8-2.9-.8" />
            <path d="m6 12-1.9 2" />
            <path d="M7.2 2.2 8 5.1" />
            <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
          </>
        ))}
        {sym("circle-check", (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </>
        ))}
      </defs>
    </svg>
  );
}

function CardIcon({ name, className }: { name: CardIconName; className: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#jwi-${name}`} />
    </svg>
  );
}

/* ---------- lazy ambient card preview ---------- */

function AmbientPreview({ conceptId }: { conceptId: string }) {
  const [ref, inView] = useReveal<HTMLDivElement>("120px");
  const lang = useCatalogLocale();
  /* module-level stable lazy wrapper; the placeholder grid holds the slot */
  const LazyLoop = useMemo(() => getLazyAmbientLoop(conceptId), [conceptId]);
  return (
    <div ref={ref} className="dw-card-prev">
      {inView ? (
        <React.Suspense fallback={<div className="dw-card-slot stage-grid-bg" />}>
          {/* registry-selected lazy loop: identity is stable — every wrapper
              is created once at module scope in lazy-registry (LAZY_LOOPS),
              so the rule's remount concern cannot occur here */}
          {/* eslint-disable-next-line react-hooks/static-components */}
          <LazyLoop lang={lang} />
        </React.Suspense>
      ) : (
        <div className="dw-card-slot stage-grid-bg" />
      )}
      <span className="dw-card-loop" dir="ltr">
        ∞ loop
      </span>
    </div>
  );
}

/* ---------- concept card ---------- */

function ConceptCard({
  conceptId,
  index,
  onOpen,
}: {
  conceptId: string;
  index: number;
  onOpen: (id: string) => void;
}) {
  /* D18 LOCALE LEAK: picks + strings both follow the PAGE locale. */
  const lang = useCatalogLocale();
  const d = useCatalog().ui;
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
      /* W3-P3.2-A: zero delay needs no style — skip the attribute */
      style={index % 4 === 0 ? undefined : { animationDelay: `${(index % 4) * 0.06}s` }}
    >
      <button
        onClick={() => onOpen(conceptId)}
        onPointerEnter={() => prefetchConceptAssets(conceptId)}
        onFocus={() => prefetchConceptAssets(conceptId)}
        /* W3-P3.2-A: .dw-card-btn (globals.css) carries the exact
           declarations of the utility chain it replaces, including
           the hover lift/shadow and the former group-hover title
           recolor (.dw-card-btn:hover .dw-card-title). */
        className="dw-card-btn"
        aria-label={`${d.journey.startLearning}: ${title}`}
      >
        <div className="relative">
          <AmbientPreview conceptId={conceptId} />
          {seen ? (
            <span className="absolute top-2 start-2 grid h-7 w-7 place-items-center rounded-full bg-[var(--net-green)] text-white shadow-sm">
              <CardIcon name="circle-check" className="h-4 w-4" />
            </span>
          ) : null}
        </div>

        <div className="dw-card-body">
          <div className="dw-card-title-row">
            <h3 className="dw-card-title">{title}</h3>
            {bespoke ? (
              <span className="dw-card-chip">
                <CardIcon name="mouse-pointer-click" className="h-3 w-3" />
                {d.journey.interactiveChip}
              </span>
            ) : null}
          </div>
          <p className="dw-card-tag">{tagline}</p>

          <div className="dw-card-meta">
            <span className="dw-card-meta-item">
              <CardIcon name="clock" className="h-3 w-3" />
              {seed.minutes} {d.common.minutes}
            </span>
            <span className="dw-card-meta-item">
              <CardIcon name="chart-column" className="h-3 w-3" />
              {d.card.difficulty[seed.difficulty]}
            </span>
            {/* P10-B1 (Q6.5): text uses the -text accent variant — the base
                accent is a stroke/fill token (networking #3e7cb1 was 4.45:1
                as 11px text on the white card; axe color-contrast ×15). */}
            <span className="dw-card-meta-end" style={{ color: `var(${conceptModule.accentVar}-text)` }}>
              <CardIcon name="play" className="h-3 w-3 rtl:-scale-x-100" />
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
  const lang = useCatalogLocale();
  /* W3-P3.1-A — provider-context strings (see ConceptCard above) */
  const d = useCatalog().ui;
  const seen = useProgressStore((s) => s.seen);
  const mod = MODULES[moduleId];

  const ids = visibleSequence(moduleId);
  if (ids.length === 0) return null; /* P1 — a fully-hidden course is unlisted, never an empty grid */

  let seenCount = 0;
  for (const id of ids) if (seen[id]) seenCount++;

  return (
    <section id="journey" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      {/* W3-P3.2-A — sprite defs once per section (0×0, out of layout) */}
      <CardIconSprite />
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
          /* P1 — hidden concepts are unlisted from the home page (PRODUCT.md §2) */
          const listed = phase.conceptIds.filter((id) => !isHiddenConcept(id));
          if (listed.length === 0) return null;
          const phaseSeen = listed.filter((id) => seen[id]).length;
          const complete = phaseSeen === listed.length;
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
                    {phaseSeen}/{listed.length}
                  </span>
                </div>
              </div>

              {/* concept cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {listed.map((id, i) => (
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
