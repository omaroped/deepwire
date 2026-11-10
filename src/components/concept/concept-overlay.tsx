"use client";

/* ============================================================
   Concept overlay: the full-screen learning surface
   Esc-closable, focus-trapped, deep-linkable. Integrates the
   terminal frame, camera stage, guided player, loop mode,
   deep-dive sections, quiz, and prev/next navigation with
   RTL-aware keyboard controls.
   The focus-trap claim is now REAL — useFocusTrap keeps
   Tab/Shift+Tab cycling inside the dialog (Radix-legal restore on close); Esc stays on the keyboard map below.
   ============================================================ */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Clock, BarChart3, Sparkles } from "lucide-react";
import { PauseButton } from "@/components/platform/pause-control";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useProgressStore, useSettingsStore, useQuizStore } from "@/stores/platform";
import { type Locale, localeConceptPath } from "@/lib/i18n/locale-path";
import { useAnalyticsStore } from "@/stores/analytics";
import { useConceptAssets } from "@/components/animations/lazy-registry";
import { StepCrossfade } from "@/components/animations/shared";
import { moduleOfConcept, neighbors, phoneNeighbors, isPhoneHidden } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { usePlayer } from "@/hooks/usePlayer";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useBelowFoldReady } from "@/hooks/useBelowFoldReady";
import { CameraStage } from "./camera-stage";
import { focusRectFor } from "@/content/focus-rects";
import { TerminalFrame, PlayerBar, NarrationPanel, LoopPanel } from "./terminal-frame";
const DeepDive = dynamic(() => import("./deep-dive").then((m) => m.DeepDive), { ssr: false });
const QuizPanel = dynamic(() => import("./quiz/quiz-panel").then((m) => m.QuizPanel), { ssr: false });
import { track } from "@vercel/analytics/react"; /* P2 (PRODUCT.md §3): N1/N2 events, no personal data */
import { TutorPanel } from "./tutor-panel";

/* prev/next titles (module scope — the SWC optional-chain hotfix shape) */
const seedTitle = (id: string, lang: "ar" | "en"): string =>
  CONCEPT_SEEDS[id] ? (lang === "ar" ? CONCEPT_SEEDS[id].title : CONCEPT_SEEDS[id].titleEn) : "";

export interface ConceptOverlayProps {
  locale?: Locale; // the route's [locale] — the language truth (URL wins, ADR-0015 D5)
  conceptId: string;
  initialMode?: "guided" | "loop";
  initialStep?: number;
  onClose: () => void;
  onNavigate: (conceptId: string) => void;
  /** 1-based step reports for the host route's ?step= sync
   *  (the /{locale}/{course}/{concept} island mirrors them into the URL via replaceState; optional — the SPA host ignores steps). */
  onStepChange?: (step: number) => void;
}

export function ConceptOverlay({ conceptId, locale, initialMode, initialStep, onClose, onNavigate, onStepChange }: ConceptOverlayProps) {
  /* URL wins (ADR-0015 D5): the route language rules the surface — now via the provider itself (D18 LOCALE LEAK, ORDERS 11:58); the store-mirror hybrid is retired. */
  const lang = useCatalogLocale();
  const d = useCatalog().ui;
  const markSeen = useProgressStore((s) => s.markSeen);
  const seen = useProgressStore((s) => s.seen);
  /* Narrow settings selectors: the whole-store subscription
     re-rendered the overlay on EVERY settings write (palette keyboardShortcuts toggles, camera-hint dismissals, default-mode/speed changes). Each field subscribes alone; `paused` keeps its own line —
     it drives MotionConfig and must re-render. */
  const defaultMode = useSettingsStore((s) => s.defaultMode);
  const defaultSpeed = useSettingsStore((s) => s.defaultSpeed);
  const cameraHintDismissed = useSettingsStore((s) => s.cameraHintDismissed);
  const tiltHintDismissed = useSettingsStore((s) => s.tiltHintDismissed);
  const dismissCameraHint = useSettingsStore((s) => s.dismissCameraHint);
  const dismissTiltHint = useSettingsStore((s) => s.dismissTiltHint);
  const paused = useSettingsStore((s) => s.paused);
  const recordBest = useQuizStore((s) => s.recordBest);
  const best = useQuizStore((s) => s.best[conceptId]);
  const recordConceptOpen = useAnalyticsStore((s) => s.recordConceptOpen);
  const recordQuizAttempt = useAnalyticsStore((s) => s.recordQuizAttempt);

  /* Concept bundle (content + scenes + quiz) loads in one
     per-concept chunk; the overlay shows an honest loading shell. */
  const assets = useConceptAssets(conceptId);
  const content = assets?.content;
  const guided = assets?.guided;
  const ambient = assets?.ambient;
  const quiz = assets?.quiz;
  const conceptModule = moduleOfConcept(conceptId);
  const seed = CONCEPT_SEEDS[conceptId];

  const [mode, setMode] = useState<"guided" | "loop">(initialMode ?? defaultMode);
  const [tutorOpen, setTutorOpen] = useState(false);
  /* D19: deep-dive + quiz sit under the fold on phones — mount them in a later task */
  const belowFoldReady = useBelowFoldReady();
  const steps = useMemo(
    () => (content ? content.steps[lang] : []),
    [content, lang]
  );

  /* NAV-w8 §4.3 — the deep-linked ?step=N is the player's INITIAL index (the first render with steps is already on N — no post-paint seek, no flash of step 1). */
  const player = usePlayer(steps, { autoAdvance: true, defaultSpeed, initialStepIndex: initialStep !== undefined ? initialStep - 1 : undefined });

  /* Mirror the player position to the host route's ?step=.
     The first report after the steps arrive only records the baseline
     (the host already knows the deep-linked initial step); every later
     change propagates as a 1-based step number. */
  const reportedStep = useRef<number | null>(null);
  useEffect(() => {
    if (steps.length === 0) return;
    const step1Based = player.state.stepIndex + 1;
    if (reportedStep.current === null) {
      reportedStep.current = step1Based;
      return;
    }
    if (reportedStep.current === step1Based || !onStepChange) return;
    /* P2/N1: a forward move means the previous step was walked through */
    if (step1Based > reportedStep.current) track("step_complete", { conceptId, step: step1Based - 1 });
    reportedStep.current = step1Based;
    onStepChange(step1Based);
  }, [onStepChange, steps.length, player.state.stepIndex, conceptId]);

  /* When the global pause is on, a lesson must not keep auto-advancing
     steps — the player stops while the pause setting is active */
  useEffect(() => {
    if (paused) player.actions.pause();
  }, [paused, player.actions]);

  /* mark seen on open (concept-open semantics) + open count */
  useEffect(() => {
    if (content) {
      markSeen(conceptId);
      recordConceptOpen(conceptId);
      /* P2/N1: the learner opened the concept — slug only, no personal data */
      track("concept_start", { conceptId });
    }
  }, [conceptId, content, markSeen, recordConceptOpen]);

  /* P1 phone-only (Omar 17:13): BOTH neighbour sets — the full module
     sequence lists at md+, the phone-visible set below md. A deep-linked
     phone-hidden concept gets a re-entry `next` onto the phone path. */
  const { prev, next } = conceptModule ? neighbors(conceptModule.id, conceptId) : {};
  const { prev: pPrev, next: pNext } = conceptModule ? phoneNeighbors(conceptModule.id, conceptId) : {};
  const phoneHidden = isPhoneHidden(conceptId);
  const accentVar = conceptModule ? `var(${conceptModule.accentVar})` : "var(--accent)";

  /* Q4.6 — the authored active region for the current guided step
     (ADR-0013 Option B). Null for loop mode and unauthored concepts:
     the camera stays off, never guesses.
     D14-py (ORDERS 17:11 phone scenes): below 640 px the MOBILE
     compositions are authored AT 390 — nothing under 16 u — so the
     ADR-0013 magnifier has nothing to magnify, and its authored rects
     are 960×540 desktop units (py-lists Prototype B), meaningless
     against a 390×680 stage (they drove a ×1.62 zoom onto off-canvas
     and cropped the composition). The camera is a desktop-scene tool:
     it engages only above the 640 px narrow flip — the SAME threshold
     useNarrowViewport(640) the scenes use, so the phone composition
     and the camera decision can never disagree. */
  const narrowViewport = useNarrowViewport(640);
  const focusRect = mode === "guided" && !narrowViewport ? focusRectFor(conceptId, player.state.stepIndex) : null;

  /* ---------- keyboard controls (RTL-aware) ---------- */
  /* P04-B1 — the trap owns Tab cycling + focus restore; Escape stays
     with the guarded window map below (it already defers to Radix
     layers, the tutor and focus mode). */
  const trapRef = useFocusTrap<HTMLDivElement>(Boolean(content) && Boolean(conceptModule && seed));
  const setOverlayRef = (node: HTMLDivElement | null) => {
    trapRef.current = node;
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      /* never hijack modifier combos (⌘K/Ctrl+K opens the palette) */
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      /* a Radix dialog layer above (palette / glossary) owns the
         keyboard while it is open — overlay shortcuts must stay silent,
         including Escape, so the top layer closes alone. */
      if (document.querySelector('[data-state="open"][role="dialog"]')) return;
      /* while the tutor panel owns focus/Escape, stay silent */
      if (document.querySelector('[data-tutor-open="true"]')) return;
      /* Omar P0: while the stage is in fullscreen focus mode, Escape
         belongs to the frame (exits focus) — the overlay stays open */
      if (document.documentElement.dataset.focus === "1") return;
      const rtl = document.documentElement.dir === "rtl";
      /* Q6.4 (P10-B1): character/space keys honor the keyboardShortcuts
         setting (palette → quick actions, WCAG 2.1.4). Escape, arrows and
         Home/End stay live — non-character navigation keys, required for
         keyboard reachability of the overlay. */
      const shortcuts = useSettingsStore.getState().keyboardShortcuts;
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "t":
        case "T":
          if (!shortcuts) return;
          e.preventDefault();
          setTutorOpen((v) => !v);
          break;
        case " ":
        case "k":
        case "K":
          if (!shortcuts) return;
          e.preventDefault();
          player.actions.toggle();
          break;
        case "ArrowRight":
        case "ArrowLeft": {
          /* FINISH-LINE 88 (Director 22:20): the deck RUNS right-to-left
             in AR — the next step sits to the LEFT of the current one, so
             the key that points at it advances. EN runs left-to-right.
             (The old mapping was hardcoded left-to-right in AR, and its
             EN branch was inverted outright.) While the fullscreen focus
             deck is open the TerminalFrame handler owns the arrows —
             both window listeners would otherwise fire and double-step. */
          if (document.documentElement.dataset.focus === "1") break;
          const forward = rtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
          if (forward) player.actions.next();
          else player.actions.prev();
          break;
        }
        case "Home":
          player.actions.seekStep(0);
          break;
        case "End":
          player.actions.seekStep(steps.length - 1);
          break;
        case "r":
        case "R":
          if (!shortcuts) return;
          player.actions.restart();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [player.actions, steps.length, onClose]);

  /* body scroll lock while open */
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const closeFromBackdrop = useCallback(() => onClose(), [onClose]);

  if (!conceptModule || !seed) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--bg)] p-6">
        <p className="text-lg text-[var(--ink-2)]">{d.concept.notFound}</p>
        <button onClick={onClose} className="mt-4 rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-[var(--accent-on)]">
          {d.common.close}
        </button>
      </div>
    );
  }

  /* per-concept chunk still loading: honest loading shell */
  if (!content) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="concept-overlay-dialog fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]"
        role="dialog"
        aria-modal="true"
        aria-label={seed.title}
      >
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-6 px-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: conceptModule ? `var(${conceptModule.accentVar})` : "var(--cta-bg)" }}>
              {conceptModule ? (lang === "ar" ? conceptModule.title : conceptModule.titleEn) : ""}
            </span>
            <h1 className="font-serif text-lg font-bold text-[var(--ink)] sm:text-xl">{lang === "ar" ? seed.title : seed.titleEn}</h1>
          </div>
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--hairline)] border-t-[var(--accent)]" aria-hidden="true" />
          <p className="text-sm text-[var(--ink-3)]">{d.concept.preparing}</p>
        </div>
      </motion.div>
    );
  }

  const localeContent = content[lang];
  const step = steps[player.state.stepIndex];
  const url = `deepwire://${conceptModule.id}/${conceptId}/${mode === "guided" ? "visualizer" : "loop"}`;

  /* scene labels: bespoke labels or storyboard labels + concept identity */
  const sceneLabels = guided?.bespoke
    ? (guided.labels[lang] as Record<string, string>)
    : guided
      ? { ...(guided.labels[lang] as Record<string, string>), conceptTitle: localeContent.title, tagline: localeContent.tagline }
      : {};

  /* The guided player root carries its own MotionConfig so every
     scene entrance, kit loop and step transition inherits reduced motion
     even if the overlay is ever mounted outside the app shell. The value
     MIRRORS PauseProvider (nested MotionConfig overrides the parent, not merges): "always" while the user pause is on keeps WCAG 2.2.2's
     freeze intact; "user" defers to the OS prefers-reduced-motion query
     (framer captures it per mounted element). Loop mode's ambient SMIL
     engine is frozen by PauseProvider + Amb (svg.pauseAnimations). */
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <motion.div
      ref={setOverlayRef}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="concept-overlay-dialog fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={localeContent.title}
    >
      {/* Desktop floor: max-w-6xl lifts the stage to ~1078 CSS px
          (scale 1.12 over the 960 viewBox) so every nominal ≥ 11 px scene
          text renders ≥ 12 px effective at 1440. The stage column shares the
          width with narration below (unchanged grid). */}
      {/* D18 (w7): the player bar docks to the bottom edge below md — the
          extra phone padding keeps the meta strip / nav cards clear of it.
          pb-52 (ORDERS 00:56 item 1): the lifted launchers top out at
          8.75rem + 52 px ≈ 192 px (tutor FAB band, b5699cec + the feedback
          pill lifted to the same line) — 208 px of scroll clearance keeps
          rendered text out from under both (dock-clearance law). */}
      <div className="dw-land-top mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6 max-md:pb-52">
        {/* overlay header */}
        <div className="dw-land-header sticky top-0 z-20 -mx-4 mb-5 flex items-center justify-between gap-3 bg-[var(--bg)]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: accentVar }}>
              {lang === "ar" ? conceptModule.title : conceptModule.titleEn}
            </span>
            <h1 className="truncate font-serif text-lg font-bold text-[var(--ink)] sm:text-xl">{localeContent.title}</h1>
            {seen[conceptId] ? <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-label={d.common.completed} /> : null}
          </div>
          <PauseButton />
          <button
            onClick={onClose}
            aria-label={d.common.close}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* stage: terminal frame + camera.
            D18-land (w0): the row wrapper is inert at every portrait and
            desktop viewport — only the max-height:500px landscape block in
            globals.css turns it into a stage-column + control-column row. */}
        <div className="dw-land-row">
        <div className="dw-land-stage-col">
        <TerminalFrame
          lang={lang}
          dict={d}
          url={url}
          mode={mode}
          onModeChange={setMode}
          deck={
            mode === "guided"
              ? {
                  onPrev: player.actions.prev,
                  onNext: player.actions.next,
                  canPrev: player.state.stepIndex > 0,
                  canNext: player.state.stepIndex < steps.length - 1 || player.state.stepT < 1,
                }
              : undefined
          }
        >
          <CameraStage
            resetKey={`${conceptId}:${mode}`}
            hintPan={d.concept.hintPan}
            hintPanTouch={d.concept.hintPanTouch}
            hintTilt={d.concept.hintTilt}
            a11y={{ zoomIn: d.common.zoomIn, zoomOut: d.common.zoomOut, reset: d.common.reset, tilt: d.common.tilt }}
            hintDismissed={cameraHintDismissed}
            tiltHintDismissed={tiltHintDismissed}
            onHintDismiss={dismissCameraHint}
            onTiltHintDismiss={dismissTiltHint}
            focus={focusRect}
          >
            {mode === "guided" && guided ? (
              phoneHidden ? (
                /* P1 phone-only (Omar 17:13): below md the guided scene is
                   replaced by the phone note (≥ 14 px) + a link to the next
                   phone-visible concept; at md+ the scene renders as usual.
                   Pure CSS swap — no JS viewport sniffing. Loop mode is
                   untouched (the ambient loop stays usable on phones). */
                <>
                  <div className="max-md:hidden h-full w-full">
                    <StepCrossfade stepKey={player.state.stepIndex}>
                      <guided.Scene
                        step={player.state.stepIndex}
                        stepT={player.state.stepT}
                        labels={sceneLabels}
                        stepTitle={step?.title}
                        narration={step?.narration}
                      />
                    </StepCrossfade>
                  </div>
                  <div className="md:hidden flex min-h-[240px] w-full items-center justify-center p-6">
                    <div className="max-w-sm rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-5 text-center">
                      <p dir="auto" className="text-[15px] leading-[1.9] font-semibold text-[var(--ink)]">
                        {d.concept.phoneSceneNote}
                      </p>
                      {pNext ? (
                        <a
                          href={localeConceptPath(locale ?? lang, pNext)}
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-[14px] font-bold text-[var(--accent-on)] transition-transform hover:scale-[1.03]"
                        >
                          {d.concept.phoneNextLabel}
                          <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </>
              ) : (
                <StepCrossfade stepKey={player.state.stepIndex}>
                  <guided.Scene
                    step={player.state.stepIndex}
                    stepT={player.state.stepT}
                    labels={sceneLabels}
                    stepTitle={step?.title}
                    narration={step?.narration}
                  />
                </StepCrossfade>
              )
            ) : null}
            {mode === "loop" && ambient ? <ambient.Loop lang={lang} /> : null}
          </CameraStage>
        </TerminalFrame>
        </div>

        {/* player + narration (guided) / loop description (loop)
            P1 phone-only: the guided player row is meaningless under the
            phone note — it hides below md for phone-hidden concepts; text,
            quiz and loop stay.
            D18-land (w0): in landscape the side column carries the player
            (top) and narration (under it) beside the stage. */}
        <div className={`dw-land-side-col ${phoneHidden ? "max-md:hidden" : ""}`}>
        {mode === "guided" ? (
          <div className={`mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]`}>
            <PlayerBar
              steps={steps}
              stepIndex={player.state.stepIndex}
              stepT={player.state.stepT}
              playing={player.state.playing}
              speed={player.actions.speed}
              dict={d}
              onToggle={player.actions.toggle}
              onPrev={player.actions.prev}
              onNext={player.actions.next}
              onRestart={player.actions.restart}
              onCycleSpeed={player.actions.cycleSpeed}
              onSeekFraction={player.actions.seekFraction}
            />
            <NarrationPanel step={step} dict={d} stepIndex={player.state.stepIndex} total={steps.length} />
          </div>
        ) : (
          <div className="mt-4">
            <LoopPanel desc={ambient ? ambient.desc[lang] : content.loop[lang]} live={`${d.common.live} ∞`} />
          </div>
        )}
        </div>
        </div>

        {/* meta strip — rides BELOW the fold at rest on portrait phones
            (ORDERS 07:40 + 08:18, dock-feedback-chip law w7c): the lifted
            BETA pill band reaches 188px above the viewport bottom on
            portrait phones while the lesson row ends 202px up, so the chips
            were born inside the pill band. The strip top must clear the
            fold: on phones it waits 240px after the row
            (max-sm:mt-[15rem] — Director IM 12:53 phone-scopes the wait;
            desktop has no dock pill band, so the 15rem empty band is gone
            there) and scrolls in ahead of the deep-dive. The strip stays
            the dialog FIRST .lat-token host on purpose — the law anchors
            its probe on it; never move it below DeepDive. */}
        <div className="max-sm:mt-[15rem] flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-3)]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            <Clock className="h-3.5 w-3.5" />
            {content.meta.minutes} {d.common.minutes}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            <BarChart3 className="h-3.5 w-3.5" />
            {d.card.difficulty[content.meta.difficulty]}
          </span>
          <span dir="ltr" className="lat-token rounded-full border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            {url}
          </span>
        </div>

        {/* deep-dive + quiz */}
        <div className="mt-12 space-y-14">
          {belowFoldReady ? <DeepDive content={localeContent} dict={d} /> : null}
          {belowFoldReady && quiz ? (
            <QuizPanel
              questions={quiz}
              lang={lang}
              dict={d}
              accentVar={accentVar}
              bestScore={best}
              onAttempt={(passed, score) => {
                /* P2/N2 firstTry (ORDERS 14:51 must-fix): read the attempt
                   count BEFORE recordQuizAttempt writes — after the write
                   every submit would look like a retake and N2 (first-try
                   pass rate) could never be computed. */
                const firstTry = (useAnalyticsStore.getState().quizAttempts[conceptId] ?? 0) === 0;
                recordQuizAttempt(conceptId, passed);
                /* P2/N2: first-try pass rate needs the score + the first-try flag; no personal data */
                track("quiz_submit", { conceptId, score, firstTry });
              }}
              onPass={(score) => {
                /* firstTry read BEFORE recordQuizAttempt writes — the panel
                   fires onPass before onAttempt, so the attempt count still
                   holds previous attempts only (same rule as quiz_submit). */
                const firstTry = (useAnalyticsStore.getState().quizAttempts[conceptId] ?? 0) === 0;
                markSeen(conceptId);
                recordBest(conceptId, 1);
                /* P2/N1: steps + quiz done — the finish number */
                track("concept_complete", { conceptId });
                /* P2b (ORDERS 16:47): Hobby drops custom events, so the
                   durable N1/N2 counters live in Upstash via /api/event.
                   Fire-and-forget — analytics must never break the quiz. */
                void fetch("/api/event", {
                  method: "POST",
                  headers: { "content-type": "application/json" },
                  body: JSON.stringify({ conceptId, firstTry, score, lang }),
                }).catch(() => {});
              }}
            />
          ) : null}
        </div>

        {/* AI tutor: knows the concept, the step, and the mode */}
        <TutorPanel
          open={tutorOpen}
          onOpenChange={setTutorOpen}
          lang={lang}
          conceptId={conceptId}
          conceptTitle={localeContent.title}
          stepIndex={player.state.stepIndex}
          totalSteps={steps.length}
          mode={mode}
          stepTitle={step?.title}
        />

        {/* prev / next navigation — BOTH sets (Omar 17:13): the phone set
            below md, the full module set at md+; both server-rendered. */}
        <div className="max-md:hidden">
          <ConceptNav
            lang={lang}
            dict={d}
            prev={prev ? { id: prev, title: seedTitle(prev, lang) } : undefined}
            next={next ? { id: next, title: seedTitle(next, lang) } : undefined}
            onNavigate={onNavigate}
          />
        </div>
        <div className="md:hidden">
          <ConceptNav
            lang={lang}
            dict={d}
            prev={pPrev ? { id: pPrev, title: seedTitle(pPrev, lang) } : undefined}
            next={pNext ? { id: pNext, title: seedTitle(pNext, lang) } : undefined}
            onNavigate={onNavigate}
          />
        </div>
      </div>
      </motion.div>
    </MotionConfig>
  );
}

/* ---------- prev/next bar ---------- */

function ConceptNav({
  lang,
  dict,
  prev,
  next,
  onNavigate,
}: {
  lang: "ar" | "en";
  dict: ReturnType<typeof useCatalog>["ui"];
  prev?: { id: string; title: string };
  next?: { id: string; title: string };
  onNavigate: (id: string) => void;
}) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-3">
      {prev ? (
        <button
          onClick={() => onNavigate(prev.id)}
          aria-label={`${dict.common.previous}: ${prev.title}`}
          className="group flex items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-start transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          <ChevronRight className="h-5 w-5 shrink-0 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)] rtl:-scale-x-100" />
          <span className="min-w-0">
            <span className="block text-xs text-[var(--ink-3)]">{dict.common.previous}</span>
            <span className="block truncate text-sm font-bold text-[var(--ink)]">{prev.title}</span>
          </span>
        </button>
      ) : (
        <span />
      )}
      {next ? (
        <button
          onClick={() => onNavigate(next.id)}
          aria-label={`${dict.common.next}: ${next.title}`}
          className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-end transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          <span className="min-w-0">
            <span className="block text-xs text-[var(--ink-3)]">{dict.common.next}</span>
            <span className="block truncate text-sm font-bold text-[var(--ink)]">{next.title}</span>
          </span>
          <ChevronLeft className="h-5 w-5 shrink-0 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)] rtl:-scale-x-100" />
        </button>
      ) : (
        <span className="flex items-center justify-end">
          <span className="rounded-2xl border border-dashed border-[var(--hairline)] px-4 py-3 text-xs text-[var(--ink-3)]">
            {dict.concept.lastInModule}
          </span>
        </span>
      )}
    </div>
  );
}
