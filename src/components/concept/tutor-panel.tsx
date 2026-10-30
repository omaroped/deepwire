"use client";

/* ============================================================
   AI Tutor panel (المساعد الذكي)
   Arabic-first side sheet inside the concept overlay. It KNOWS
   what the learner is watching: conceptId, current step index,
   and mode are passed live from the player state — the context
   chip always mirrors the animation on screen. Questions go to
   /api/explain (provider-agnostic adapter); if the backend is
   unreachable the panel shows the deterministic lesson fallback
   with an honest offline note.
   ============================================================ */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, SendHorizonal, Loader2, Eraser, WifiOff, X } from "lucide-react";
import { dict } from "@/lib/i18n/dictionaries";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { ExplainRequestBody, ExplainResponseBody, TutorTurn } from "@/lib/tutor/types";
import { useAnalyticsStore } from "@/stores/analytics";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export interface TutorPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Lang;
  conceptId: string;
  conceptTitle: string;
  stepIndex: number;
  totalSteps: number;
  mode: "guided" | "loop";
  stepTitle?: string;
  /** canned conversation (audit probe / future session restore) */
  initialMessages?: ChatMessage[];
}

interface ChatMessage extends TutorTurn {
  offline?: boolean;
}

export type { ChatMessage };

export function TutorPanel(props: TutorPanelProps) {
  const { open, onOpenChange, lang, mode, conceptTitle, stepIndex, totalSteps } = props;
  const d = dict(lang);
  const t = d.tutor;

  const [messages, setMessages] = useState<ChatMessage[]>(props.initialMessages ?? []);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recordTutorSession = useAnalyticsStore((s) => s.recordTutorSession);
  const recordTutorAsk = useAnalyticsStore((s) => s.recordTutorAsk);

  /* Analytics: a session opens once per panel open */
  useEffect(() => {
    if (open) recordTutorSession();
  }, [open, recordTutorSession]);

  /* context chip: mirrors the player state live — plain expression, the
   * React compiler memoizes it (react-hooks/preserve-manual-memoization
   * flagged the manual useMemo as unpreservable at HEAD; w2 mechanical
   * repair to unblock the pre-commit gate, w4 notified via status) */
  const contextChip =
    mode === "loop"
      ? `${conceptTitle} · ∞`
      : `${conceptTitle} · ${t.contextStep} ${stepIndex + 1}/${totalSteps}`;

  /* autoscroll to the latest message */
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, busy]);

  /* Esc closes the tutor (input-safe; overlay defers while open) */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onOpenChange(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, onOpenChange]);

  /* P04-B1 — the side sheet declared role=dialog with no trap
     (inventory #87): Tab/Shift+Tab now cycle inside the sheet and
     focus restores to the FAB/trigger on close. Esc stays above. */
  const trapRef = useFocusTrap<HTMLElement>(open);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    recordTutorAsk();
    const history = messages.slice(-6).map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    try {
      const body: ExplainRequestBody = {
        conceptId: props.conceptId,
        stepIndex: props.stepIndex,
        mode: props.mode,
        question: q,
        lang,
        history,
      };
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`api ${res.status}`);
      const data = (await res.json()) as ExplainResponseBody;
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer, offline: data.offline }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `${t.offline}${props.stepTitle ? `\n\n${props.stepTitle}` : ""}`,
          offline: true,
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const quickPrompts: string[] = d.tutor.quickPrompts;

  return (
    <>
      {/* floating trigger */}
      <AnimatePresence>
        {!open ? (
          <motion.button
            key="tutor-fab"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18 }}
            onClick={() => onOpenChange(true)}
            aria-label={t.open}
            title={t.open}
            data-tutor-fab
            className="fixed bottom-5 end-5 z-40 flex h-13 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-4 py-3 text-sm font-bold text-[var(--accent-on)] shadow-lg transition-all hover:brightness-110 active:scale-[0.97]"
          >
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:block">{t.title}</span>
          </motion.button>
        ) : null}
      </AnimatePresence>

      {/* side sheet */}
      <AnimatePresence>
        {open ? (
          <motion.aside
            key="tutor-panel"
            ref={trapRef}
            tabIndex={-1}
            initial={{ x: "110%" }}
            animate={{ x: 0 }}
            exit={{ x: "110%" }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-tutor-open="true"
            role="dialog"
            aria-label={t.title}
            className="fixed inset-y-0 end-0 z-40 flex w-[min(94vw,400px)] flex-col border-s border-[var(--hairline)] bg-[var(--bg)] shadow-2xl outline-none"
          >
            {/* header */}
            <header className="flex items-start justify-between gap-3 border-b border-[var(--hairline)] px-4 py-3">
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                  <GraduationCap className="h-4.5 w-4.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  {t.title}
                </h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--ink-3)]">{t.subtitle}</p>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                aria-label={d.common.close}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* live context chip */}
            <div className="border-b border-[var(--hairline)] bg-[var(--card)] px-4 py-2">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[var(--accent-tint)] px-3 py-1 text-[11px] font-bold text-[var(--accent-deep)]">
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span className="truncate">{contextChip}</span>
              </span>
            </div>

            {/* messages */}
            <div ref={listRef} className="dw-scroll flex-1 overflow-y-auto px-4 py-3">
              {messages.length === 0 ? (
                <div className="flex flex-col gap-2 pt-2">
                  {quickPrompts.map((q) => (
                    <button
                      key={q}
                      onClick={() => void ask(q)}
                      className="min-h-[44px] rounded-xl border border-[var(--hairline)] bg-[var(--card)] px-3.5 py-2.5 text-start text-xs font-semibold text-[var(--ink-2)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--ink)]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                        m.role === "user"
                          ? "self-end bg-[var(--cta-bg)] text-[var(--accent-on)]"
                          : "self-start border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink)]"
                      }`}
                    >
                      {m.offline ? (
                        <span className="mb-1 flex items-center gap-1 text-[10.5px] font-bold text-[var(--net-amber)]">
                          <WifiOff className="h-3 w-3" aria-hidden="true" />
                          offline
                        </span>
                      ) : null}
                      <p className="whitespace-pre-wrap">{m.content}</p>
                    </div>
                  ))}
                  {busy ? (
                    <div className="self-start rounded-2xl border border-[var(--hairline)] bg-[var(--card)] px-3.5 py-2.5">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink-3)]">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        {t.thinking}
                      </span>
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {/* input */}
            <div className="border-t border-[var(--hairline)] p-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void ask(input);
                    }
                  }}
                  rows={2}
                  maxLength={600}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  className="min-h-[46px] flex-1 resize-none rounded-xl border border-[var(--hairline)] bg-[var(--card)] px-3 py-2.5 text-[13px] leading-relaxed text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                />
                <button
                  onClick={() => void ask(input)}
                  disabled={busy || input.trim().length === 0}
                  aria-label={t.send}
                  className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl bg-[var(--accent)] text-[var(--accent-on)] shadow-sm transition-all hover:brightness-110 active:scale-[0.97] disabled:opacity-50"
                >
                  <SendHorizonal className="h-4.5 w-4.5 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
              {messages.length > 0 ? (
                <button
                  onClick={() => setMessages([])}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-[11px] font-semibold text-[var(--ink-3)] transition-colors hover:text-[var(--ink-2)]"
                >
                  <Eraser className="h-3 w-3" aria-hidden="true" />
                  {t.clear}
                </button>
              ) : null}
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
