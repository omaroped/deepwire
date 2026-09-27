"use client";

/* ============================================================
   DeepWire عربي — the platform page (M16–M30 composition)
   Single-route architecture: module + concept overlay state
   lives in the URL query (?m= & c= & mode= & step=) so every
   learning position is shareable and refresh-safe. URL state
   is read via useSyncExternalStore — SSR-safe, no hydration
   mismatch, back/forward aware.
   ============================================================ */

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/platform/header";
import { Hero } from "@/components/platform/hero";
import { Journey } from "@/components/platform/journey";
import { Footer } from "@/components/platform/footer";
import { AnalyticsTracker } from "@/components/platform/analytics-tracker";
import { useLangStore, useProgressStore, useSettingsStore, type ModuleId } from "@/stores/platform";
import { moduleOfConcept, MODULE_IDS } from "@/content/modules";
import { isLabId, type LabId } from "@/lib/playground/types";
import { getCatalog } from "@/lib/i18n/catalog";
import { labMeta } from "@/lib/playground/meta";

/* ============================================================
   M85 — route diet: every heavy surface is code-split.
   The concept overlay (all 45 scenes + content models + quizzes)
   and the palette/glossary dialogs (cmdk + radix + 266-term
   catalog) load on demand and are warmed on idle, so ⌘K and
   the first card click still feel instant.
   ============================================================ */

const ConceptOverlay = dynamic(
  () => import("@/components/concept/concept-overlay").then((m) => m.ConceptOverlay),
  { ssr: false }
);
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

interface RouteState {
  module: ModuleId;
  concept?: string;
  mode?: "guided" | "loop";
  step?: number;
  /** M77+: playground lab deep-link (?lab=network|python|robotics) */
  lab?: LabId;
}

function parseParams(search: string): RouteState {
  const p = new URLSearchParams(search);
  const m = p.get("m");
  const c = p.get("c") ?? undefined;
  const mode = p.get("mode") === "loop" ? ("loop" as const) : undefined;
  const stepRaw = p.get("step");
  const step = stepRaw ? Math.max(1, parseInt(stepRaw, 10) || 1) : undefined;
  const labRaw = p.get("lab");
  const activeModule: ModuleId = (MODULE_IDS as string[]).includes(m ?? "")
    ? (m as ModuleId)
    : "networking";
  return { module: activeModule, concept: c, mode, step, lab: isLabId(labRaw) ? labRaw : undefined };
}

function stateToQuery(s: RouteState): string {
  const p = new URLSearchParams();
  p.set("m", s.module);
  if (s.concept) p.set("c", s.concept);
  if (s.mode) p.set("mode", s.mode);
  if (s.step) p.set("step", String(s.step));
  if (s.lab) p.set("lab", s.lab);
  return p.toString();
}

/* ---------- URL as external store (SSR-safe) ---------- */

function useUrlRoute(): [RouteState, (next: RouteState, replace?: boolean) => void] {
  const subscribe = useCallback((cb: () => void) => {
    window.addEventListener("popstate", cb);
    return () => window.removeEventListener("popstate", cb);
  }, []);
  const getSnapshot = useCallback(() => window.location.search, []);
  const getServerSnapshot = useCallback(() => "", []);

  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const route = useMemo(() => parseParams(search), [search]);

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

function PageInner() {
  const [route, push] = useUrlRoute();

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
      if (route.concept) push({ module: m });
      else push({ module: m }, true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [push, route.concept]
  );

  const openConcept = useCallback(
    (conceptId: string) => {
      const mod = moduleOfConcept(conceptId);
      if (!mod) return;
      push({ module: mod.id, concept: conceptId, mode: route.mode ?? "guided" });
      window.scrollTo({ top: 0 });
    },
    [push, route.mode]
  );

  const closeOverlay = useCallback(() => {
    push({ module: route.module });
  }, [push, route.module]);

  /* ---------- M77+: playground labs ---------- */
  const openLab = useCallback(
    (labId: LabId) => {
      const meta = labMeta(labId);
      push({ module: meta.moduleId, lab: labId });
      window.scrollTo({ top: 0 });
    },
    [push]
  );

  const closeLab = useCallback(() => {
    push({ module: route.module }, true);
  }, [push, route.module]);

  const labNavigateConcept = useCallback(
    (conceptId: string) => {
      const mod = moduleOfConcept(conceptId);
      if (!mod) return;
      push({ module: mod.id, concept: conceptId, mode: "guided" });
      window.scrollTo({ top: 0 });
    },
    [push]
  );

  const navigateConcept = useCallback(
    (conceptId: string) => {
      const mod = moduleOfConcept(conceptId);
      if (!mod) return;
      push({ module: mod.id, concept: conceptId, mode: route.mode ?? "guided" });
      window.scrollTo({ top: 0 });
    },
    [push, route.mode]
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

  /* ---------- progress wiring: opening a concept marks it seen ---------- */
  const markSeen = useProgressStore((s) => s.markSeen);
  useEffect(() => {
    if (route.concept) markSeen(route.concept);
  }, [route.concept, markSeen]);

  /* language-aware document metadata (M18.3) — title from the catalog (ADR-0015) */
  const lang = useLangStore((s) => s.lang);
  useEffect(() => {
    document.title = getCatalog(lang).ui.meta.title;
  }, [lang]);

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
     Mode resolution mirrors the overlay's own: explicit URL mode,
     else the learner's default playback mode. */
  const defaultMode = useSettingsStore((s) => s.defaultMode);
  const feedbackContext = useMemo(
    () => ({
      conceptId: route.concept ?? route.lab,
      step: route.step,
      mode: route.mode ?? defaultMode,
      surface: route.concept ? ("concept" as const) : route.lab ? ("lab" as const) : ("landing" as const),
    }),
    [route.concept, route.lab, route.step, route.mode, defaultMode]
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

      {/* concept overlay — the deep-linkable learning surface */}
      {route.concept && !route.lab ? (
        <ConceptOverlay
          key={route.concept}
          conceptId={route.concept}
          initialMode={route.mode}
          initialStep={route.step}
          onClose={closeOverlay}
          onNavigate={navigateConcept}
        />
      ) : null}

      {/* M77+ — interactive playground labs (deep-linkable ?lab=) */}
      {route.lab && !route.concept ? (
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

      {/* M82 — visibility-aware time attribution (concept > lab > tab) */}
      <AnalyticsTracker
        activeModule={route.module}
        conceptId={route.concept}
        labModule={route.lab ? labMeta(route.lab).moduleId : undefined}
      />
    </div>
  );
}

export default function Page() {
  return (
    <React.Suspense
      fallback={<div className="grid min-h-screen place-items-center bg-[var(--bg)]" />}
    >
      <PageInner />
    </React.Suspense>
  );
}
