"use client";

/* ============================================================
   DeepWire عربي — the module landing page
   Q5.6 — concepts moved to real routes /{locale}/{course}/{concept}:
   the landing keeps only ?m= (module selection) and ?lab=
   (playground deep links) in the URL; concept cards, palette and
   glossary entries navigate to the canonical concept route via
   the App Router. URL state is read via useSyncExternalStore —
   SSR-safe, no hydration mismatch, back/forward aware.
   ============================================================ */

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Header } from "@/components/platform/header";
import { Hero } from "@/components/platform/hero";
import { Journey } from "@/components/platform/journey";
import { Footer } from "@/components/platform/footer";
import {
  useLangStore,
  useSettingsStore,
  type ModuleId,
  type PlaybackMode,
} from "@/stores/platform";
import { courseOfConcept, MODULE_IDS } from "@/content/modules";
import { isLabId, type LabId } from "@/lib/playground/types";
import { useCatalog } from "@/components/platform/catalog-provider";
import { GENERATED_COURSES } from "@/generated/manifest";
import { labMeta } from "@/lib/playground/meta";
import { localeConceptPath } from "@/lib/i18n/locale-path";
import { usePaletteStore } from "@/stores/palette";
const CommandPalette = dynamic(
  () => import("@/components/platform/command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);
const GlossaryDialog = dynamic(
  () => import("@/components/platform/glossary-dialog").then((m) => m.GlossaryDialog),
  { ssr: false }
);
const LabSurface = dynamic(
  () => import("@/components/playground/lab-surface").then((m) => m.LabSurface),
  { ssr: false }
);
const AnalyticsDashboard = dynamic(
  () => import("@/components/platform/analytics-dashboard").then((m) => m.AnalyticsDashboard),
  { ssr: false }
);
const FeedbackWidget = dynamic(
  () => import("@/components/platform/feedback-widget").then((m) => m.FeedbackWidget),
  { ssr: false }
);
/* W1-P1.1-B — the tracker is passive (renders null; ticks the analytics
   store every 10s). It leaves the eager graph: the chunk loads only when
   the idle gate below flips trackerMounted, using the same
   requestIdleCallback/setTimeout idiom as the idle warm-up. Behavior is
   unchanged once loaded — same useAnalyticsStore singleton the dynamic
   AnalyticsDashboard reads; the first 10s tick merely starts at first
   idle (≤1.2s) instead of at hydration. */
const AnalyticsTracker = dynamic(
  () => import("@/components/platform/analytics-tracker").then((m) => m.AnalyticsTracker),
  { ssr: false }
);

interface RouteState {
  module: ModuleId;
  /** Playground lab deep-link (?lab=network|python|robotics).
   *  Q5.6: concepts no longer live in the query — they are real
   *  routes (/{locale}/{course}/{concept}); the landing only hosts
   *  module selection (?m=) and labs (?lab=). */
  lab?: LabId;
}

function parseParams(search: string, fallbackModule: ModuleId): RouteState {
  const p = new URLSearchParams(search);
  const m = p.get("m");
  const labRaw = p.get("lab");
  const activeModule: ModuleId = (MODULE_IDS as string[]).includes(m ?? "")
    ? (m as ModuleId)
    : fallbackModule;
  return { module: activeModule, lab: isLabId(labRaw) ? labRaw : undefined };
}

function stateToQuery(s: RouteState): string {
  const p = new URLSearchParams();
  p.set("m", s.module);
  if (s.lab) p.set("lab", s.lab);
  return p.toString();
}

/* ---------- URL as external store (SSR-safe) ---------- */

function useUrlRoute(fallbackModule: ModuleId): [RouteState, (next: RouteState, replace?: boolean) => void] {
  const subscribe = useCallback((cb: () => void) => {
    window.addEventListener("popstate", cb);
    return () => window.removeEventListener("popstate", cb);
  }, []);
  const getSnapshot = useCallback(() => window.location.search, []);
  const getServerSnapshot = useCallback(() => "", []);

  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const route = useMemo(() => parseParams(search, fallbackModule), [search, fallbackModule]);

  const push = useCallback((next: RouteState, replace = false) => {
    const q = stateToQuery(next);
    const url = `${window.location.pathname}${q ? `?${q}` : ""}`;
    if (replace) window.history.replaceState({}, "", url);
    else window.history.pushState({}, "", url);
    /* pushState doesn't fire popstate — notify subscribers manually */
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  return [route, push];
}

/* Q8.3 — the ONE navigation entry point for every nav surface on the
   landing (journey cards, header module tabs, palette, glossary, lab
   open/close). Router side effects live here and only here:
   - concept → the canonical real route via localeConceptPath; the
     ?step=/?mode= deep-link grammar is carried only when the target
     provides them (no current call site does — behavior identical to
     the pre-Q8.3 callback family);
   - lab/module → the URL-as-state pusher with their original scroll
     semantics; labClose returns to the module view (replace, no scroll). */
type NavigateTarget =
  | { kind: "concept"; id: string; mode?: PlaybackMode; step?: number }
  | { kind: "lab"; id: LabId }
  | { kind: "module"; id: ModuleId }
  | { kind: "labClose" };

/* Q5.6 — props only arrive when the landing is embedded behind the
   canonical concept route's overlay (/{locale}/{course}/{concept});
   as the App Router's own page component it renders with none. */
interface PageProps {
  /** open the landing on the embedded concept's course */
  initialModule?: ModuleId;
  /** feedback/tracker context for the embedded concept */
  conceptContext?: string;
  /** SEO course hubs (/{locale}/{course}): the hub's own <title> per
   *  locale, so the client title sync below keeps it instead of
   *  overwriting it with the home title. */
  pageTitles?: Partial<Record<"ar" | "en", string>>;
}

function PageInner({ initialModule = GENERATED_COURSES[0].id as ModuleId, conceptContext, pageTitles }: PageProps) {
  const [route, push] = useUrlRoute(initialModule);
  const router = useRouter();
  const lang = useLangStore((s) => s.lang);
  /* W3-P3.1-A — strings come from the provider context (URL-locale
     catalog, store-aware on post-hydration toggles), never from the
     eager getCatalog module — that is what keeps en.ts off /ar. */
  const catalog = useCatalog();

  /* palette & glossary surface state */
  /* ⌘K / Ctrl+K lives in the layout (PaletteHotkey) and writes the
     palette store, so a press while this page re-mounts after a
     concept overlay closes is kept, not dropped. */
  const paletteOpen = usePaletteStore((s) => s.open);
  const setPaletteOpen = usePaletteStore((s) => s.setOpen);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  /* analytics dashboard surface state */
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  /* the palette and the glossary never share the screen */
  useEffect(() => {
    if (paletteOpen) setGlossaryOpen(false);
  }, [paletteOpen]);
  /* leaving the landing closes the palette (it renders only here) */
  useEffect(() => () => usePaletteStore.getState().setOpen(false), []);

  /* Q8.3 — the single navigate() every handler calls (see NavigateTarget).
     Each kind keeps its pre-Q8.3 side effects exactly: concept = guarded
     App-Router push (unknown ids never navigate), lab = push + instant
     scroll-to-top, module = replace + smooth scroll-to-top, labClose =
     replace only. */
  const navigate = useCallback(
    (target: NavigateTarget) => {
      switch (target.kind) {
        case "concept": {
          if (!courseOfConcept(target.id)) return;
          const path = localeConceptPath(lang, target.id);
          const deepLink = new URLSearchParams();
          if (target.mode) deepLink.set("mode", target.mode);
          if (target.step !== undefined) deepLink.set("step", String(target.step));
          const q = deepLink.toString();
          router.push(q ? `${path}?${q}` : path);
          return;
        }
        case "lab": {
          push({ module: labMeta(target.id).moduleId, lab: target.id });
          window.scrollTo({ top: 0 });
          return;
        }
        case "module": {
          push({ module: target.id }, true);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        case "labClose": {
          push({ module: route.module }, true);
        }
      }
    },
    [router, lang, push, route.module]
  );

  const scrollToJourney = useCallback(() => {
    document.getElementById("journey")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /* ---------- progress: the overlay marks concepts seen;
     the landing has no concept state since Q5.6. Q8.3 verified:
     useProgressStore.markSeen is the single write path (idempotent —
     an already-seen id returns the same state reference, so persist
     never rewrites localStorage) and the concept overlay is its only
     invoker (open effect + quiz pass); journey/header/analytics only
     read. No landing-level duplicate writes exist to consolidate. ---------- */

  /* language-aware document metadata — title from the catalog (ADR-0015).
     W3-P3.1-A: keyed on the context catalog — it follows the URL locale
     and swaps when the provider resolves a post-hydration lang flip
     (setLang also writes the title; both paths converge). */
  /* a hub keeps its own title only while it shows its own course */
  const hubTitle = route.module === initialModule ? pageTitles?.[catalog.ui.dir === "rtl" ? "ar" : "en"] : undefined;
  useEffect(() => {
    document.title = hubTitle ?? catalog.ui.meta.title;
  }, [catalog, hubTitle]);

  /* W1-P1.1-B — mount the (render-null) analytics tracker after first
     idle so its chunk is off the critical path. 1.2s deadline keeps the
     first attribution tick within one tick of the old hydration-time
     start. */
  const [trackerMounted, setTrackerMounted] = useState(false);
  useEffect(() => {
    const mount = () => setTrackerMounted(true);
    const idle: number =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(mount, { timeout: 1200 })
        : window.setTimeout(mount, 1200);
    return () => {
      if (typeof window.cancelIdleCallback === "function" && typeof idle === "number") window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  /* idle warm-up for the dialog surfaces (⌘K stays instant) */
  useEffect(() => {
    const warm = () => {
      void import("@/components/platform/command-palette");
      void import("@/components/platform/glossary-dialog");
      void import("@/components/platform/analytics-dashboard");
      void import("@/components/platform/feedback-widget");
    };
    const idle: number =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(warm)
        : window.setTimeout(warm, 1800);
    return () => {
      if (typeof window.cancelIdleCallback === "function" && typeof idle === "number") window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  /* feedback context mirrors the learner's current surface.
     On the embedded concept route the concept is a prop (Q5.6);
     on the landing only labs live in the URL. */
  const defaultMode = useSettingsStore((s) => s.defaultMode);
  const feedbackContext = useMemo(
    () => ({
      conceptId: conceptContext ?? route.lab,
      mode: defaultMode,
      surface: conceptContext ? ("concept" as const) : route.lab ? ("lab" as const) : ("landing" as const),
    }),
    [conceptContext, route.lab, defaultMode]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <Header
        active={route.module}
        onModule={(m) => navigate({ kind: "module", id: m })}
        onOpenPalette={() => {
          setGlossaryOpen(false);
          setPaletteOpen(true);
        }}
        onOpenGlossary={() => {
          setPaletteOpen(false);
          setGlossaryOpen(true);
        }}
        onOpenLab={(labId) => navigate({ kind: "lab", id: labId })}
        onOpenAnalytics={() => setAnalyticsOpen(true)}
      />

      <main className="flex-1">
        {/* CSS module transition (framer stays in the lazy chunks) */}
        <div key={route.module} className="dw-fade">
          <Hero moduleId={route.module} onStart={scrollToJourney} />
          <Journey
            moduleId={route.module}
            onOpen={(conceptId) => navigate({ kind: "concept", id: conceptId })}
          />
        </div>
      </main>

      <Footer />

      {/* interactive playground labs (deep-linkable ?lab=) */}
      {route.lab ? (
        <LabSurface
          key={route.lab}
          labId={route.lab}
          lang={lang}
          onClose={() => navigate({ kind: "labClose" })}
          onOpenConcept={(conceptId) => navigate({ kind: "concept", id: conceptId })}
        />
      ) : null}

      {/* search & command palette (⌘K) */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onOpenConcept={(conceptId) => navigate({ kind: "concept", id: conceptId })}
        onSelectModule={(m) => navigate({ kind: "module", id: m })}
        onOpenGlossary={() => {
          setPaletteOpen(false);
          setGlossaryOpen(true);
        }}
        onOpenAnalytics={() => {
          setPaletteOpen(false);
          setAnalyticsOpen(true);
        }}
      />

      {/* glossary & terminology system */}
      <GlossaryDialog
        open={glossaryOpen}
        onOpenChange={setGlossaryOpen}
        onOpenConcept={(conceptId) => navigate({ kind: "concept", id: conceptId })}
      />

      {/* learning analytics dashboard */}
      <AnalyticsDashboard open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} />

      {/* beta feedback widget (auto-attaches the current surface).
          Steps aside while a modal surface owns the screen. */}
      <FeedbackWidget
        context={feedbackContext}
        hidden={paletteOpen || glossaryOpen || analyticsOpen}
      />

      {/* visibility-aware time attribution (concept > lab > tab);
          W1-P1.1-B — chunk deferred, mounted after first idle */}
      {trackerMounted ? (
        <AnalyticsTracker
          activeModule={route.module}
          conceptId={conceptContext}
          labModule={route.lab ? labMeta(route.lab).moduleId : undefined}
        />
      ) : null}
    </div>
  );
}

export default function Page(props: PageProps) {
  return (
    <React.Suspense
      fallback={<div className="grid min-h-screen place-items-center bg-[var(--bg)]" />}
    >
      {/* D19: home's AR first paint sets Plex Arabic 400 (banner, prose)
          and 700 (CTA, bold). The layout preloads 400 for every route;
          home adds the hashed next/font 700 file. Concept pages embed 400 and preload their own
          /fonts/ 700 instead; the layout preloads neither (per-CALL
          preload would drag all four weights, 253 KB). React hoists these
          link tags into <head> before the suspense content streams. */}
      <link rel="preload" href="/_next/static/media/IBMPlexSansArabic_ArabicLatin_700-s.26bc9704.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <PageInner {...props} />
    </React.Suspense>
  );
}
