"use client";

/* ============================================================
   Terminal window frame + guided player UX
   The chrome learners always see: traffic dots, the LTR
   deepwire:// URL bar, Guided/Loop toggle, player bar
   (play/pause, prev/next, restart, speed, segmented clickable progress) and the sticky narration panel with aria-live.

   Omar's P0 mobile mandate (INSPECTIONS.md): a fullscreen focus
   mode — on phones the 960×540 stage scaled into a small card is
   unreadable, so a Maximize2 toggle expands the whole frame to
   fill the viewport (fixed inset-0), in both Guided and Loop
   modes. Esc or the toggle exits; body scroll is locked while
   focused; floating FABs hide via html[data-focus].
   ============================================================ */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Gauge, Maximize2, Minimize2, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { GuidedStep } from "@/content/types";
import { useStepMorph } from "@/components/animations/morph";
import { useSettingsStore } from "@/stores/platform";

export interface TerminalFrameProps {
  lang: "ar" | "en";
  dict: Dictionary;
  /** deepwire://{module}/{concept}/visualizer or /loop */
  url: string;
  mode: "guided" | "loop";
  onModeChange: (m: "guided" | "loop") => void;
  children: React.ReactNode;
  /** Presentation deck controls (guided only): the focused stage
   * becomes a slide deck — Space/ArrowRight advance, ArrowLeft returns,
   * Esc exits, and floating arrows mirror the same actions. */
  deck?: { onPrev: () => void; onNext: () => void; canPrev: boolean; canNext: boolean };
}

export function TerminalFrame({ dict, url, mode, onModeChange, children, deck }: TerminalFrameProps) {
  const [focused, setFocused] = useState(false);

  /* focus mode: lock body scroll, hide floating chrome, deck keys */
  useEffect(() => {
    if (!focused) return;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.focus = "1";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocused(false);
        return;
      }
      if (!deck) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      /* The Space advance honors the keyboardShortcuts
         setting (WCAG 2.1.4); arrow keys are non-character navigation
         and stay live. */
      if (e.key === " " || e.key === "Spacebar") {
        if (!useSettingsStore.getState().keyboardShortcuts) return;
        e.preventDefault();
        if (deck.canNext) deck.onNext();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (deck.canNext) deck.onNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (deck.canPrev) deck.onPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.focus;
      window.removeEventListener("keydown", onKey);
    };
  }, [focused, deck]);

  const focusAria = focused ? dict.concept.exitFocusStage : dict.concept.focusStage;

  return (
    <div
      className={
        focused
          ? "fixed inset-0 z-[70] flex flex-col gap-0 bg-[var(--bg)] p-2"
          : "overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] shadow-sm"
      }
    >
      {/* title bar */}
      <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-2.5" dir="ltr">
        {/* traffic dots */}
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[var(--accent)] opacity-90" />
          <span className="h-3 w-3 rounded-full bg-[var(--net-amber)] opacity-90" />
          <span className="h-3 w-3 rounded-full bg-[var(--net-green)] opacity-90" />
        </div>
        {/* URL bar — LTR island. Below sm the pill collapses to a
            sliver and truncate clips the URL to a stray letter (the
            Director's 08:03 "raw d button") — an icon stands in
            there instead; the full URL renders from sm up. */}
        <div className="min-w-0 flex-1 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5" title={url}>
          <span className="hidden truncate font-mono text-xs text-[var(--ink-2)] sm:block" dir="ltr">
            {url}
          </span>
          <Globe className="h-4 w-4 text-[var(--ink-3)] sm:hidden" aria-hidden="true" />
        </div>
        {/* mode toggle */}
        <div className="flex shrink-0 items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] p-0.5" role="tablist">
          <ModeTab active={mode === "guided"} onClick={() => onModeChange("guided")} label={dict.concept.guidedMode} />
          <ModeTab active={mode === "loop"} onClick={() => onModeChange("loop")} label={dict.concept.loopMode} live />
        </div>
        {/* Omar P0: fullscreen focus toggle (guided + loop) */}
        <button
          onClick={() => setFocused((v) => !v)}
          aria-label={focusAria}
          aria-pressed={focused}
          className="grid h-9 w-9 max-md:h-11 max-md:w-11 shrink-0 place-items-center rounded-lg border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
        >
          {focused ? <Minimize2 className="h-4.5 w-4.5" aria-hidden="true" /> : <Maximize2 className="h-4.5 w-4.5" aria-hidden="true" />}
        </button>
      </div>
      {/* stage — focus mode: letterboxed presentation deck:
          100% containment, zero clipping, floating nav arrows */}
      <div
        className={`bg-[var(--panel)] p-2 sm:p-3 ${
          focused ? "dw-stage-holder relative flex min-h-0 flex-1 items-center justify-center overflow-hidden" : ""
        }`}
      >
        {children}
        {focused && deck && mode === "guided" ? (
          <>
            <button
              onClick={deck.onPrev}
              disabled={!deck.canPrev}
              aria-label={dict.player.prevStep}
              className="absolute start-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)]/90 text-[var(--ink-2)] shadow-sm backdrop-blur transition-colors hover:text-[var(--ink)] disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
            <button
              onClick={deck.onNext}
              disabled={!deck.canNext}
              aria-label={dict.player.nextStep}
              className="absolute end-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)]/90 text-[var(--ink-2)] shadow-sm backdrop-blur transition-colors hover:text-[var(--ink)] disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}

function ModeTab({
  active,
  onClick,
  label,
  live,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  live?: boolean;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors max-md:min-h-[44px] ${
        active ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
      }`}
    >
      {live && active ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </span>
      ) : null}
      {label}
    </button>
  );
}

/* ============================================================
   Player bar + narration
   ============================================================ */

export function PlayerBar({
  steps,
  stepIndex,
  stepT,
  playing,
  speed,
  dict,
  onToggle,
  onPrev,
  onNext,
  onRestart,
  onCycleSpeed,
  onSeekFraction,
}: {
  steps: GuidedStep[];
  stepIndex: number;
  stepT: number;
  playing: boolean;
  speed: number;
  dict: Dictionary;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
  onCycleSpeed: () => void;
  onSeekFraction: (f: number) => void;
}) {
  const total = steps.length;
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-3">
      {/* segmented progress — one segment per step, click to seek.
          P10-B1 (Q6.4, axe nested-interactive): this used to be
          role="progressbar", but a progressbar must not contain focusable
          descendants — and the segments ARE the seek controls (each announces
          "step x of y"). role="group" keeps the accessible name while letting
          the buttons own interactivity; position stays readable via the
          step labels and the visible n/total counter. */}
      <div className="flex gap-1" role="group" aria-label={dict.player.progress}>
        {steps.map((s, i) => {
          const fill = i < stepIndex ? 1 : i === stepIndex ? stepT : 0;
          return (
            <button
              key={s.id}
              /* D18 (FINISH-LINE §5): the seek segments are tap targets —
                 at 390 the 10 px bar is unusable, so on the phone the
                 button grows to the 44 px hit box while the visible
                 track/fill stay a 10 px strip centred inside it
                 (inset-y-[17px]). Desktop keeps the exact old pixels. */
              className="group relative h-2.5 flex-1 max-md:h-11"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const isRtl = document.documentElement.dir === "rtl";
                const raw = (e.clientX - rect.left) / rect.width;
                const local = isRtl ? 1 - raw : raw;
                onSeekFraction((i + local) / total);
              }}
              aria-label={dict.player.stepOf(i + 1, total)}
            >
              <span className="absolute inset-0 rounded-full bg-[var(--panel)] max-md:inset-y-[17px]" aria-hidden="true" />
              <span
                className="absolute inset-y-0 start-0 rounded-full bg-[var(--accent)] max-md:inset-y-[17px]"
                style={{ width: `${fill * 100}%` }}
              />
            </button>
          );
        })}
      </div>

      {/* controls row */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <PlayerButton onClick={onPrev} label={dict.player.prevStep} disabled={stepIndex === 0}>
            <SkipBack className="h-4 w-4 rtl:-scale-x-100" />
          </PlayerButton>
          <button
            onClick={onToggle}
            aria-label={playing ? dict.common.pause : dict.common.play}
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-on)] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ms-0.5 rtl:ms-0 rtl:me-0.5" />}
          </button>
          <PlayerButton onClick={onNext} label={dict.player.nextStep} disabled={stepIndex >= total - 1 && stepT >= 1}>
            <SkipForward className="h-4 w-4 rtl:-scale-x-100" />
          </PlayerButton>
          <PlayerButton onClick={onRestart} label={dict.player.restart}>
            <RotateCcw className="h-4 w-4" />
          </PlayerButton>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[var(--ink-3)]" aria-hidden="true">
            {stepIndex + 1}/{total}
          </span>
          <button
            onClick={onCycleSpeed}
            aria-label={`${dict.player.speed}: ${speed}x`}
            className="flex items-center gap-1 rounded-full border border-[var(--hairline)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-deep)] max-md:min-h-[44px]"
          >
            <Gauge className="h-3.5 w-3.5" />
            <span className="font-mono">{speed}x</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function PlayerButton({
  children,
  onClick,
  label,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="grid h-9 w-9 max-md:h-11 max-md:w-11 place-items-center rounded-full text-[var(--ink-2)] transition-colors hover:bg-[var(--panel)] hover:text-[var(--ink)] disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

/* ---------- narration panel (sticky, aria-live) ---------- */

export function NarrationPanel({
  step,
  dict,
  stepIndex,
  total,
}: {
  step: GuidedStep | undefined;
  dict: Dictionary;
  stepIndex: number;
  total: number;
}) {
  /* §7 T4 (D3): the panel runs its own morph clock — while the stage
     morphs, the PREVIOUS caption stays; the new one appears when the
     morph ends, highlighted for 1 s. */
  const m = useStepMorph(stepIndex);
  const [shown, setShown] = useState(step);
  useEffect(() => {
    if (!m.active) setShown(step);
  }, [m.active, step]);
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">
      {/* P10-B1 (Q6.4, axe heading-order): h2, not h3 — the overlay's visible
          heading run starts at h1 (concept title in the header) and this panel
          is its first child section; h3 skipped a level. */}
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-serif text-lg font-bold text-[var(--ink)]">{shown ? shown.title : ""}</h2>
        <span className="shrink-0 font-mono text-xs text-[var(--ink-3)]" aria-hidden="true">
          {stepIndex + 1}/{total}
        </span>
      </div>
      <p
        key={shown ? shown.id : "empty"}
        aria-live="polite"
        className={`mt-2 text-[15px] leading-[1.9] text-[var(--ink-2)]${m.active ? "" : " narration-fresh"}`}
      >
        {shown ? shown.narration : ""}
      </p>
      <p className="mt-2 text-xs text-[var(--ink-3)]">{dict.concept.narration}</p>
    </div>
  );
}

/* ---------- loop-mode description panel ---------- */

export function LoopPanel({ desc, live }: { desc: string; live: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--net-green)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--net-green)]" />
        </span>
        <span className="text-sm font-bold text-[var(--ink)]">{live}</span>
      </div>
      <p className="mt-2 text-[15px] leading-[1.9] text-[var(--ink-2)]">{desc}</p>
    </div>
  );
}

/* ---------- step transition wrapper ---------- */

export function StepFade({ stepKey, children }: { stepKey: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stepKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
