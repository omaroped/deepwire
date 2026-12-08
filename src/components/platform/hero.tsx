"use client";

/* ============================================================
   Landing hero
   Arsenica-role serif headline · module ambient canvas (SMIL, zero JS/frame) · live-typing terminal cycling concept names.
   ============================================================ */

import React, { Suspense, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { usePathname } from "next/navigation";
import { ArrowDown, Compass } from "lucide-react";
import { t } from "@/lib/i18n/catalog";
import { useCatalog } from "@/components/platform/catalog-provider";
import { MODULES, phoneVisibleSequence } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { useCatalogLocale } from "@/components/platform/catalog-provider";
import { useSettingsStore, type ModuleId } from "@/stores/platform";
import counts from "../../../docs/counts.json";
import { getCourseAmbientLoop } from "@/components/animations/home-registry";

/* ---------- live-typing terminal ----------
   The JS setTimeout loop now honors BOTH platform motion
   gates it used to ignore (inventory #30, worst-10 #5):
   - global pause: settings.paused is the store that drives
     <html data-paused> (pause-control) — while set, the timer is
     simply not scheduled, so the typer freezes mid-state and
     resumes where it stopped;
   - prefers-reduced-motion: no loop at all — the terminal renders
     its final static state (the full concept title), matching the
     ambient loops' "composed static frame" law. */

function LiveTerminal({ titles, label }: { titles: string[]; label: string }) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const paused = useSettingsStore((s) => s.paused);
  const [reducedMotion, setReducedMotion] = useState(false);
  /* First-load (2026-12): the hero renders TWO terminals (phone + desktop,
     CSS-swapped) and each re-rendered every 26–55 ms forever — including
     the display:none twin and both after the learner scrolled to the cards.
     An IntersectionObserver reports false for a display:none box and for an
     off-screen one, so the loop now runs only while THIS terminal is on
     screen: one timer instead of two, none while browsing the journey. */
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setOnScreen(true);
      return;
    }
    const io = new IntersectionObserver((entries) => setOnScreen(entries.some((e) => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* reduced motion: final static state — full current title, no loop */
  useEffect(() => {
    if (!reducedMotion) return;
    setText(titles[idx % titles.length] ?? "");
  }, [reducedMotion, idx, titles]);

  useEffect(() => {
    if (reducedMotion) return;
    if (paused) return; /* freeze: no timer scheduled while data-paused */
    if (!onScreen) return; /* hidden twin / scrolled away: freeze in place */
    const full = titles[idx % titles.length] ?? "";
    let delay = 55;
    if (phase === "typing" && text === full) delay = 1400;
    else if (phase === "holding") delay = 200;
    else if (phase === "deleting" && text.length === 0) delay = 350;
    else if (phase === "deleting") delay = 26;

    const t = setTimeout(() => {
      if (phase === "typing") {
        if (text === full) setPhase("holding");
        else setText(full.slice(0, text.length + 1));
      } else if (phase === "holding") {
        setPhase("deleting");
      } else if (phase === "deleting") {
        if (text.length === 0) {
          setPhase("typing");
          setIdx((i) => i + 1);
        } else {
          setText(full.slice(0, Math.max(0, text.length - 1)));
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, phase, idx, titles, paused, reducedMotion, onScreen]);

  return (
    <div ref={rootRef} className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--card)] shadow-sm" dir="ltr">
      <div className="flex items-center gap-1.5 border-b border-[var(--hairline)] px-3.5 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--net-amber)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--net-green)]" />
      </div>
      <div className="flex items-center gap-2 px-4 py-3.5">
        <span className="font-mono text-sm text-[var(--net-green)]">$</span>
        <span className="min-w-0 truncate font-mono text-sm text-[var(--ink-2)]">
          {text}
          <span className="animate-pulse text-[var(--accent)]">▍</span>
        </span>
        <span className="ms-auto hidden shrink-0 font-mono text-[10px] text-[var(--ink-3)] sm:block">{label}</span>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */

const KUFI_DISPLAY_700_URL = "/_next/static/media/NotoKufiArabic_Display_700-s.d72b7297.woff2";
const GROTESK_DISPLAY_700_URL = "/_next/static/media/SpaceGrotesk_Latin_700-s.65d30d2b.woff2";

export function Hero({ moduleId, onStart }: { moduleId: ModuleId; onStart: () => void }) {
  const lang = useCatalogLocale();
  /* UI strings from the provider context (URL-locale catalog, store-aware on post-hydration toggles) instead of the eager
     dict(lang) shim — this is what empties the dictionaries shim (and en.ts with it) out of the /ar initial graph. `lang` stays the
     content-pick source for bilingual ternaries (ADR-0015 D3). */
  const d = useCatalog().ui;
  const mod = MODULES[moduleId];

  /* P1 phone-only (Omar 17:13) — the ticker renders BOTH sequences with
     a CSS breakpoint swap, never JS viewport sniffing: the phone terminal
     (md:hidden) cycles the phone-visible titles, the desktop terminal
     (max-md:hidden) cycles all of them. */
  const phoneTitles = phoneVisibleSequence(moduleId).map((id) =>
    lang === "ar" ? CONCEPT_SEEDS[id]?.title : CONCEPT_SEEDS[id]?.titleEn
  );
  const allTitles = MODULES[moduleId]
    .phases.flatMap((p) => p.conceptIds)
    .map((id) => (lang === "ar" ? CONCEPT_SEEDS[id]?.title : CONCEPT_SEEDS[id]?.titleEn));

  /* The hero's ambient loop pick is generated data (course.yaml pointers), not a course-id ternary chain.
     W1-P1.1 — the pick moved from the EAGER registry
     (`(COURSE_FALLBACKS[moduleId] ?? DEFAULT_COURSE_FALLBACK).ambient.Loop`, which statically dragged the whole 62-scene graph into the home route's initial JS) to its generated LAZY twin: same course keys, same
     networking default, same module-ambient components — resolved via
     React.lazy + import() so the scene library ships as its own chunk.
     Loop identity stays stable across re-renders (module-scope lazy wrappers in lazy-registry.tsx); the key={`amb-${moduleId}`} remount
     on course switch is unchanged. */
  const Ambient = getCourseAmbientLoop(moduleId);

  /* The headline's display face (.font-display): preload exactly the one
     file this locale paints, here and not in the layout, so lesson routes
     preload neither (font-first-load: no dead preloads). The hashed URLs
     are checked against the build by tests/ci/font-first-load.test.mjs.
     The pick reads the URL, not useCatalogLocale(): on /en the catalog
     provider's Suspense fallback renders this subtree once with the AR
     default context during SSR, and a preload is a side effect that
     survives the discarded fallback (font-first-load caught a dead Kufi
     preload on /en). */
  const urlLocale = usePathname()?.startsWith("/en") ? "en" : "ar";
  preload(urlLocale === "ar" ? KUFI_DISPLAY_700_URL : GROTESK_DISPLAY_700_URL, {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <section className="relative overflow-hidden border-b border-[var(--hairline)]">
      {/* auras — inset-inline so they mirror */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-[-10%] h-96 w-96 rounded-full blur-3xl"
        style={{ background: "var(--aura-a)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 end-[-8%] h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: "var(--aura-b)" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* copy */}
        <div>
          <span
            key={`badge-${moduleId}`}
            className="dw-rise inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-bold text-[var(--ink-2)]"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: `var(${mod.accentVar})` }} />
            {d.hero.badge} · {mod[lang === "ar" ? "title" : "titleEn"]}
          </span>

          <h1
            key={`title-${moduleId}-${lang}`}
            className="dw-rise-solid mt-5 text-balance font-display text-4xl font-bold leading-[1.35] text-[var(--ink)] sm:text-5xl sm:leading-[1.3]"
          >
            {d.hero.title}
          </h1>

          <p
            key={`sub-${lang}`}
            className="dw-rise-solid mt-5 max-w-xl text-pretty text-[16.5px] leading-[1.9] text-[var(--ink-2)]"
          >
            {d.hero.sub}
          </p>

          {/* the machine-verified claim — the number is a COUNT TOKEN
              generated by scripts/collect-counts.ts into docs/counts.json,
              never hand-typed; it is true exactly while the semantic gate is */}
          {/* First-load (2026-12): text-balance / text-pretty — with the real
              Bold face the AR claim and headline wrapped a lone last word
              onto their second line at 390 px. */}
          {counts.contractClauses > 0 ? (
            <p
              key={`verified-${lang}`}
              className="dw-rise-80 mt-3 inline-flex max-w-xl items-center gap-2 text-balance rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3.5 py-1.5 text-[12.5px] font-bold text-[var(--ink-2)]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--net-green)" }} />
              {t(d.hero.verifiedClauses, { count: counts.contractClauses })}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-7 py-3.5 font-bold text-[var(--accent-on)] shadow-sm transition-all hover:scale-[1.03] hover:bg-[var(--cta-bg-hover)] active:scale-95"
            >
              {d.hero.cta}
              <ArrowDown className="h-4 w-4" />
            </button>
            <span className="inline-flex items-center gap-2 text-sm text-[var(--ink-3)]">
              <Compass className="h-4 w-4" />
              {`6–10 ${d.hero.time}`}
            </span>
          </div>

          <div className="mt-8">
            {/* a fully phone-hidden course has no phone titles — its terminal
                leaves the phone view entirely (max-md:hidden), never an
                empty typing loop */}
            <div className={phoneTitles.length === 0 ? "max-md:hidden" : "md:hidden"}>
              <LiveTerminal titles={phoneTitles as string[]} label={`deepwire://${moduleId}`} />
            </div>
            <div className="max-md:hidden">
              <LiveTerminal titles={allTitles as string[]} label={`deepwire://${moduleId}`} />
            </div>
          </div>
        </div>

        {/* module ambient canvas — W1-P1.1: the loop resolves lazily now;
            the 16:9 stage placeholder matches the Amb svg (480×270) so the
            card holds its height while the chunk streams in */}
        <div
          key={`amb-${moduleId}`}
          className="dw-scale-in relative overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--card)] shadow-sm"
        >
          <Suspense fallback={<div className="aspect-[16/9] w-full bg-[var(--stage-bg)]" aria-hidden="true" />}>
            {/* registry-selected lazy loop: identity is stable — every wrapper
                is created once at module scope in lazy-registry
                (COURSE_LAZY_AMBIENT), so the rule's remount concern cannot
                occur here */}
            {/* eslint-disable-next-line react-hooks/static-components */}
            <Ambient lang={lang} />
          </Suspense>
          <div className="absolute bottom-0 inset-x-0 flex items-center justify-between bg-[var(--card)]/85 px-4 py-2.5 backdrop-blur">
            <span className="font-mono text-[11px] text-[var(--ink-3)]" dir="ltr">
              {`deepwire://${moduleId}/ambient`}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--net-green)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--net-green)] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--net-green)]" />
              </span>
              {`${d.common.live} ∞`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
