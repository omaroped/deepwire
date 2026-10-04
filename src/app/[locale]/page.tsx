"use client";

/* ============================================================
   DeepWire عربي — the module landing page (M16–M30 composition)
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
import { useLangStore, useSettingsStore, type ModuleId } from "@/stores/platform";
import { courseOfConcept, MODULE_IDS } from "@/content/modules";
import { isLabId, type LabId } from "@/lib/playground/types";
import { useCatalog } from "@/components/platform/catalog-provider";
import { GENERATED_COURSES } from "@/generated/manifest";
import { labMeta } from "@/lib/playground/meta";
import { localeConceptPath } from "@/lib/i18n/locale-path";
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
   requestIdleCallback/setTimeout idiom as the M85 warm-up. Behavior is
   unchanged once loaded — same useAnalyticsStore singleton the dynamic
   AnalyticsDashboard reads; the first 10s tick merely starts at first
   idle (≤1.2s) instead of at hydration. */
const AnalyticsTracker = dynamic(
  () => import("@/components/platform/analytics-tracker").then((m) => m.AnalyticsTracker),
  { ssr: false }
);

interface RouteState {
  module: ModuleId;
  /** M77+: playground lab deep-link (?lab=network|python|robotics).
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

/* Q5.6 — props only arrive when the landing is embedded behind the
   canonical concept route's overlay (/{locale}/{course}/{concept});
   as the App Router's own page component it renders with none. */
interface PageProps {
  /** open the landing on the embedded concept's course */
  initialModule?: ModuleId;
  /** feedback/tracker context for the embedded concept */
  conceptContext?: string;
}

function PageInner({ initialModule = GENERATED_COURSES[0].id as ModuleId, conceptContext }: PageProps) {
  const [route, push] = useUrlRoute(initialModule);
  const router = useRouter();
  const lang = useLangStore((s) => s.lang);
  /* W3-P3.1-A — strings come from the provider context (URL-locale
     catalog, store-aware on post-hydration toggles), never from the
     eager getCatalog module — that is what keeps en.ts off /ar. */
  const catalog = useCatalog();

  /* M28/M29 — palette & glossary surface state */
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  /* M82 — analytics dashboard surface state */
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  /* global ⌘K / Ctrl+K toggles the palette */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setGlossaryOpen(false);
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setModule = useCallback(
    (m: ModuleId) => {
      push({ module: m }, true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [push]
  );

  /* Q5.6 — concept cards / palette / glossary navigate to the
     canonical real route; the overlay lives there now. */
  const openConcept = useCallback(
    (conceptId: string) => {
      if (!courseOfConcept(conceptId)) return;
      router.push(localeConceptPath(lang, conceptId));
    },
    [router, lang]
  );

  const closeLab = useCallback(() => {
    push({ module: route.module }, true);
  }, [push, route.module]);

  const labNavigateConcept = openConcept;

  const navigateConcept = openConcept;

  /* ---------- M77+: playground labs ---------- */
  const openLab = useCallback(
    (labId: LabId) => {
      const meta = labMeta(labId);
      push({ module: meta.moduleId, lab: labId });
      window.scrollTo({ top: 0 });
    },
    [push]
  );

  const scrollToJourney = useCallback(() => {
    document.getElementById("journey")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /* palette navigation: open a concept / switch module, then close */
  const paletteOpenConcept = useCallback(
    (conceptId: string) => {
      openConcept(conceptId);
    },
    [openConcept]
  );
  const paletteSelectModule = useCallback(
    (m: ModuleId) => {
      setModule(m);
    },
    [setModule]
  );

  /* ---------- progress: the overlay marks concepts seen (M27);
     the landing has no concept state since Q5.6 ---------- */

  /* language-aware document metadata (M18.3) — title from the catalog (ADR-0015).
     W3-P3.1-A: keyed on the context catalog — it follows the URL locale
     and swaps when the provider resolves a post-hydration lang flip
     (setLang also writes the title; both paths converge). */
  useEffect(() => {
    document.title = catalog.ui.meta.title;
  }, [catalog]);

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

  /* M85 — idle warm-up for the dialog surfaces (⌘K stays instant) */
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

  /* M95 — feedback context mirrors the learner's current surface.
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
        onModule={setModule}
        onOpenPalette={() => {
          setGlossaryOpen(false);
          setPaletteOpen(true);
        }}
        onOpenGlossary={() => {
          setPaletteOpen(false);
          setGlossaryOpen(true);
        }}
        onOpenLab={openLab}
        onOpenAnalytics={() => setAnalyticsOpen(true)}
      />

      <main className="flex-1">
        {/* M85: CSS module transition (framer stays in the lazy chunks) */}
        <div key={route.module} className="dw-fade">
          <Hero moduleId={route.module} onStart={scrollToJourney} />
          <Journey moduleId={route.module} onOpen={openConcept} />
        </div>
      </main>

      <Footer />

      {/* M77+ — interactive playground labs (deep-linkable ?lab=) */}
      {route.lab ? (
        <LabSurface key={route.lab} labId={route.lab} lang={lang} onClose={closeLab} onOpenConcept={labNavigateConcept} />
      ) : null}

      {/* M28 — search & command palette (⌘K) */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onOpenConcept={paletteOpenConcept}
        onSelectModule={paletteSelectModule}
        onOpenGlossary={() => {
          setPaletteOpen(false);
          setGlossaryOpen(true);
        }}
        onOpenAnalytics={() => {
          setPaletteOpen(false);
          setAnalyticsOpen(true);
        }}
      />

      {/* M29 — glossary & terminology system */}
      <GlossaryDialog
        open={glossaryOpen}
        onOpenChange={setGlossaryOpen}
        onOpenConcept={paletteOpenConcept}
      />

      {/* M82 — learning analytics dashboard */}
      <AnalyticsDashboard open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} />

      {/* M95 — beta feedback widget (auto-attaches the current surface).
          Steps aside while a modal surface owns the screen. */}
      <FeedbackWidget
        context={feedbackContext}
        hidden={paletteOpen || glossaryOpen || analyticsOpen}
      />

      {/* M82 — visibility-aware time attribution (concept > lab > tab);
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
      <PageInner {...props} />
    </React.Suspense>
  );
}
