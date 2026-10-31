"use client";

/* ============================================================
   Beta feedback instrumentation (ملاحظات البيتا)
   Floating launcher at the START corner (the AI tutor owns the END corner inside the concept overlay). Slide-out panel with
   category chips, optional note, and AUTO-ATTACHED context:
   concept id, step, mode, theme, language, module, viewport.
   POSTs to /api/feedback (console-logged server-side for the beta; swap in a real sink later without touching this UI).

   SWC law: no `?.` + `??` inside JSX props/ternaries.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { MessageSquareHeart, SendHorizonal, Loader2, X, CheckCircle2, CloudOff, MapPin } from "lucide-react";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useThemeStore } from "@/stores/platform";

export type FeedbackCategory = "animation" | "overlap" | "translation" | "content" | "praise" | "other";

export interface FeedbackContext {
  conceptId?: string;
  step?: number;
  mode?: "guided" | "loop";
  surface: "landing" | "concept" | "lab";
}

const CATEGORY_ORDER: FeedbackCategory[] = ["animation", "overlap", "translation", "content", "praise", "other"];
const MAX_CHARS = 2000;

export function FeedbackWidget({ context, hidden }: { context: FeedbackContext; hidden?: boolean }) {
  /* D18 LOCALE LEAK (ORDERS 11:58): strings + lang come from the PAGE
     locale (CatalogProvider, URL-exact, SSR-correct) — the lang store
     mirror can desync pre-hydration and rendered بيتا on EN pages. */
  const lang = useCatalogLocale();
  const theme = useThemeStore((s) => s.theme);
  const d = useCatalog().ui;
  const f = d.feedback;

  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory>("animation");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const panelRef = useRef<HTMLDivElement>(null);

  /* When a modal surface owns the screen (palette/glossary/dashboard),
     the launcher steps aside instead of occluding its content */
  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  /* Esc closes; click-outside closes */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const send = async () => {
    if (state === "sending") return;
    setState("sending");
    const payload = {
      category,
      message: note.trim(),
      lang,
      theme,
      context: {
        ...context,
        viewport: typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : "unknown",
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
        url: typeof window !== "undefined" ? window.location.href : "unknown",
      },
      clientTs: new Date().toISOString(),
    };
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`api ${res.status}`);
      setState("sent");
      setNote("");
      window.setTimeout(() => {
        setState("idle");
        setOpen(false);
      }, 2200);
    } catch {
      setState("error");
    }
  };

  /* context chips (computed, not inline-chained) */
  const contextLabel = context.conceptId
    ? context.surface === "lab"
      ? context.conceptId
      : context.conceptId
    : f.contextNone;
  const stepLabel = context.step && context.step > 0 ? `${context.step}` : "—";
  const modeLabel = context.mode ? f.contextMode(context.mode) : "—";

  /* hidden (modal surface owns the screen) — render nothing */
  if (hidden) return null;

  return (
    <div ref={panelRef}>
      {/* slide-out panel */}
      {open ? (
        <div
          data-feedback-panel
          className="dw-sheet-up fixed bottom-24 start-4 z-[60] w-[min(380px,calc(100vw-2rem))] rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-2xl sm:start-5"
          role="dialog"
          aria-modal="false"
          aria-label={f.title}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-base font-bold text-[var(--ink)]">{f.title}</h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-2)]">{f.subtitle}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label={f.close}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {state === "sent" ? (
            <div className="mt-5 rounded-xl bg-[var(--panel)] px-4 py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[var(--accent)]" aria-hidden="true" />
              <p className="mt-2.5 text-sm font-bold text-[var(--ink)]">{f.sent}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">{f.sentBody}</p>
            </div>
          ) : (
            <>
              {/* categories */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {CATEGORY_ORDER.map((c) => {
                  const active = c === category;
                  return (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? "border-transparent bg-[var(--ink)] text-[var(--bg)]"
                          : "border-[var(--hairline)] text-[var(--ink-2)] hover:bg-[var(--panel)]"
                      }`}
                    >
                      {f.categories[c]}
                    </button>
                  );
                })}
              </div>

              {/* note — named for screen readers (w7, FINISH-LINE §7):
                  placeholder alone is not an accessible name */}
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value.slice(0, MAX_CHARS))}
                placeholder={f.placeholder}
                aria-label={f.placeholder}
                rows={3}
                className="mt-3 w-full resize-none rounded-xl border border-[var(--hairline)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] focus:border-[var(--accent)]"
              />

              {/* auto-context */}
              <div className="mt-3 rounded-xl bg-[var(--panel)] px-3.5 py-2.5">
                <p className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--ink-2)]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {f.contextTitle}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] text-[var(--ink-2)]">
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--card)] px-2 py-0.5" dir="ltr">
                    {contextLabel}
                  </span>
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--card)] px-2 py-0.5">
                    {f.contextStep}: <span dir="ltr">{stepLabel}</span>
                  </span>
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--card)] px-2 py-0.5">{modeLabel}</span>
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--card)] px-2 py-0.5" dir="ltr">
                    {theme}
                  </span>
                </div>
              </div>

              {state === "error" ? (
                <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--danger)]">
                  <CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {f.error}
                </p>
              ) : null}

              {/* submit */}
              <div className="mt-3.5 flex items-center justify-between gap-3">
                <p className="text-[10px] text-[var(--ink-2)]">{f.charLimit}</p>
                <button
                  onClick={send}
                  disabled={state === "sending"}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-on)] transition-all hover:brightness-110 active:scale-[0.97] disabled:opacity-60"
                >
                  {state === "sending" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <SendHorizonal className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {state === "sending" ? f.sending : f.send}
                </button>
              </div>
            </>
          )}
        </div>
      ) : null}

      {/* floating launcher — START corner (tutor owns END) */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={f.open}
        aria-expanded={open}
        data-feedback-fab
        /* z-[60]: above the concept overlay (z-50) — beta feedback must
           be reachable from INSIDE a concept, where the notes happen */
        className="fixed bottom-5 start-5 z-[60] flex h-12 items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-4 text-sm font-bold text-[var(--ink-2)] shadow-lg transition-all hover:border-[var(--accent)] hover:text-[var(--ink)] active:scale-[0.97]"
      >
        <MessageSquareHeart className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:block">{f.open}</span>
        <span className="rounded-full bg-[var(--cta-bg)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[var(--accent-on)]" dir="ltr">
          {f.betaBadge}
        </span>
      </button>
    </div>
  );
}
