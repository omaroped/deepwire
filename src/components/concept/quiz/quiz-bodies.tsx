"use client";

/* ============================================================
   Quiz UI — answer bodies: MCQ (deterministic reshuffle per
   attempt), ordering (arrow buttons, no drag deps) and matching
   (term→definition pairing). Split from quiz-panel.tsx
   (Q8.2 / W6-P6.2); the host panel + question card live in
   quiz-panel.tsx / quiz-card.tsx.
   ============================================================ */

import React, { useMemo, useState } from "react";
import { Check } from "lucide-react";
import type { Dictionary, Lang } from "@/lib/i18n/dictionaries";
import type { QuizAnswer, QuizQuestion } from "@/lib/quiz/types";

/* ---------- MCQ body ---------- */

function McqBody({
  q,
  lang,
  answer,
  checked,
  onAnswer,
  attemptKey,
}: {
  q: Extract<QuizQuestion, { type: "mcq" }>;
  lang: Lang;
  answer?: { choice: number | null };
  checked: boolean;
  onAnswer: (a: QuizAnswer) => void;
  attemptKey: number;
}) {
  /* options reshuffle per retry — but grading uses original indices */
  const shuffled = useMemo(() => {
    const idx = q.options[lang].map((_, i) => i);
    // deterministic shuffle by attemptKey
    let seed = attemptKey * 7919 + 13;
    for (let i = idx.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const j = seed % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }, [q, lang, attemptKey]);

  return (
    <div className="mt-3.5 space-y-2" role="radiogroup">
      {shuffled.map((origIdx) => {
        const selected = answer?.choice === origIdx;
        const isCorrect = origIdx === q.correctIndex;
        let cls = "border-[var(--hairline)] hover:border-[var(--accent)]";
        if (checked && isCorrect) cls = "border-[var(--net-green)] bg-[var(--net-green)]/10";
        else if (checked && selected && !isCorrect) cls = "border-[var(--danger)] bg-[var(--danger)]/10 opacity-75";
        else if (selected) cls = "border-[var(--accent)] bg-[var(--accent-tint)]";
        return (
          <button
            key={origIdx}
            role="radio"
            aria-checked={selected}
            disabled={checked}
            onClick={() => onAnswer({ type: "mcq", choice: origIdx })}
            className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-start text-[15px] text-[var(--ink)] transition-colors ${cls}`}
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-current text-[10px] font-bold opacity-70" aria-hidden="true">
              {checked && isCorrect ? <Check className="h-3 w-3" /> : null}
            </span>
            {q.options[lang][origIdx]}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- ordering body (arrow buttons, no drag deps) ---------- */

function OrderingBody({
  q,
  lang,
  dict,
  answer,
  onAnswer,
}: {
  q: Extract<QuizQuestion, { type: "ordering" }>;
  lang: Lang;
  dict: Dictionary;
  answer?: { order: number[] };
  onAnswer: (a: QuizAnswer) => void;
}) {
  const items = q.items[lang];
  const order = answer?.order ?? items.map((_, i) => i);
  const move = (pos: number, dir: -1 | 1) => {
    const next = [...order];
    const target = pos + dir;
    if (target < 0 || target >= next.length) return;
    [next[pos], next[target]] = [next[target], next[pos]];
    onAnswer({ type: "ordering", order: next });
  };
  return (
    <ol className="mt-3.5 space-y-2">
      {order.map((origIdx, pos) => (
        <li key={origIdx} className="flex items-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--panel)] px-3 py-2.5">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--card)] font-mono text-xs font-bold text-[var(--ink-2)]" aria-hidden="true">
            {pos + 1}
          </span>
          <span className="flex-1 text-[15px] text-[var(--ink)]">{items[origIdx]}</span>
          <span className="flex gap-1">
            <button
              onClick={() => move(pos, -1)}
              aria-label={dict.quiz.moveUp}
              disabled={pos === 0}
              className="grid h-8 w-8 max-md:h-11 max-md:w-11 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-30"
            >
              ↑
            </button>
            <button
              onClick={() => move(pos, 1)}
              aria-label={dict.quiz.moveDown}
              disabled={pos === order.length - 1}
              className="grid h-8 w-8 max-md:h-11 max-md:w-11 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-30"
            >
              ↓
            </button>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- matching body ---------- */

function MatchingBody({
  q,
  lang,
  answer,
  onAnswer,
}: {
  q: Extract<QuizQuestion, { type: "matching" }>;
  lang: Lang;
  answer?: { termToDef: Record<string, string> };
  onAnswer: (a: QuizAnswer) => void;
}) {
  const pairs = q.pairs[lang];
  const defs = useMemo(() => pairs.map((p) => p.def), [pairs]);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const termToDef = answer?.termToDef ?? {};

  const pair = (def: string) => {
    if (!selectedTerm) return;
    const next = { ...termToDef };
    // remove def from any other term
    for (const k of Object.keys(next)) if (next[k] === def) delete next[k];
    next[selectedTerm] = def;
    onAnswer({ type: "matching", termToDef: next });
    setSelectedTerm(null);
  };

  const unpair = (term: string) => {
    const next = { ...termToDef };
    delete next[term];
    onAnswer({ type: "matching", termToDef: next });
  };

  return (
    <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
      <div className="space-y-2">
        {pairs.map((p) => {
          const bound = termToDef[p.term];
          return (
            <button
              key={p.term}
              onClick={() => (bound ? unpair(p.term) : setSelectedTerm(p.term))}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-start text-[15px] transition-colors ${
                bound
                  ? "border-[var(--accent)] bg-[var(--accent-tint)]"
                  : selectedTerm === p.term
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/30"
                    : "border-[var(--hairline)] hover:border-[var(--accent)]"
              }`}
            >
              <span className="block font-semibold text-[var(--ink)]">{p.term}</span>
              <span className="mt-0.5 block text-xs text-[var(--ink-3)]">{bound ?? "—"}</span>
            </button>
          );
        })}
      </div>
      <div className="space-y-2">
        {defs.map((d) => {
          const taken = Object.values(termToDef).includes(d);
          return (
            <button
              key={d}
              onClick={() => pair(d)}
              disabled={!selectedTerm || taken}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-start text-sm leading-[1.7] transition-colors ${
                taken
                  ? "border-[var(--hairline)] bg-[var(--panel)] text-[var(--ink-3)] line-through"
                  : "border-[var(--hairline)] text-[var(--ink-2)] enabled:hover:border-[var(--accent)]"
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { MatchingBody, McqBody, OrderingBody };
