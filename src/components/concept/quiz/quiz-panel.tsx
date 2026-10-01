"use client";

/* ============================================================
   M30.2–M30.4 — Quiz UI: three question components + host
   panel with instant honest feedback, scoring, retry with
   reshuffle, and pass-to-progress wiring (≥70% → markSeen).
   ============================================================ */

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RefreshCw, Award } from "lucide-react";
import type { Dictionary, Lang } from "@/lib/i18n/dictionaries";
import {
  type QuizQuestion,
  type QuizAnswer,
  gradeQuestion,
  gradeQuiz,
  PASS_THRESHOLD,
} from "@/lib/quiz/types";

export function QuizPanel({
  questions,
  lang,
  dict,
  accentVar,
  onPass,
  onAttempt,
  bestScore,
}: {
  questions: QuizQuestion[];
  lang: Lang;
  dict: Dictionary;
  accentVar: string;
  onPass: () => void;
  /** M82 analytics: fired once per completed attempt (submit) */
  onAttempt?: (passed: boolean) => void;
  bestScore?: number;
}) {
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [attempt, setAttempt] = useState(0);
  const [finished, setFinished] = useState(false);

  const score = useMemo(() => gradeQuiz(questions, answers), [questions, answers]);
  const allAnswered = questions.every((q) => answers[q.id]);
  const passed = score >= PASS_THRESHOLD;

  const setAnswer = (id: string, a: QuizAnswer) =>
    setAnswers((prev) => ({ ...prev, [id]: a }));

  const checkQuestion = (id: string) => setChecked((prev) => ({ ...prev, [id]: true }));

  const submitAll = () => {
    // check all remaining questions
    const all: Record<string, boolean> = {};
    questions.forEach((q) => (all[q.id] = true));
    setChecked(all);
    setFinished(true);
    const finalScore = gradeQuiz(questions, answers);
    const passed = finalScore >= PASS_THRESHOLD;
    if (passed) onPass();
    onAttempt?.(passed);
  };

  const retry = () => {
    setAnswers({});
    setChecked({});
    setFinished(false);
    setAttempt((a) => a + 1);
  };

  if (questions.length === 0) return null;

  return (
    <div className="reading-column mx-auto w-full">
      <h2 className="flex items-center gap-2.5 font-serif text-xl font-bold text-[var(--ink)] sm:text-2xl">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-deep)]">
          <Award className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        {dict.concept.quiz}
      </h2>

      <div className="mt-5 space-y-5">
        {questions.map((q, i) => (
          <QuestionCard
            key={`${q.id}-${attempt}`}
            q={q}
            index={i}
            total={questions.length}
            lang={lang}
            dict={dict}
            answer={answers[q.id]}
            checked={Boolean(checked[q.id])}
            onAnswer={(a) => setAnswer(q.id, a)}
            onCheck={() => checkQuestion(q.id)}
            attemptKey={attempt}
          />
        ))}
      </div>

      {/* submit / result */}
      <div className="mt-6 flex flex-col items-center gap-4">
        {!finished ? (
          <button
            onClick={submitAll}
            disabled={!allAnswered}
            className="rounded-full bg-[var(--accent)] px-8 py-3 font-bold text-[var(--accent-on)] shadow-sm transition-all hover:scale-[1.03] hover:bg-[var(--accent-deep)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
          >
            {dict.quiz.submit}
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-6 text-center"
          >
            <ScoreRing score={score} accentVar={accentVar} />
            <p className={`mt-3 text-lg font-bold ${passed ? "text-[var(--net-green)]" : "text-[var(--ink)]"}`}>
              {passed ? dict.quiz.passMessage : dict.quiz.failMessage}
            </p>
            {bestScore !== undefined ? (
              <p className="mt-1 text-sm text-[var(--ink-3)]">
                {dict.quiz.bestScore}: {Math.round(bestScore * 100)}%
              </p>
            ) : null}
            <button
              onClick={retry}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] px-6 py-2.5 text-sm font-bold text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-deep)]"
            >
              <RefreshCw className="h-4 w-4" />
              {dict.quiz.retry}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ---------- score ring (reuses the progress-ring primitive) ---------- */

function ScoreRing({ score, accentVar }: { score: number; accentVar: string }) {
  const R = 34;
  const CIRC = 2 * Math.PI * R;
  return (
    <svg width={92} height={92} viewBox="0 0 92 92" role="img" aria-label={`${Math.round(score * 100)}%`}>
      <circle cx={46} cy={46} r={R} fill="none" stroke="var(--panel)" strokeWidth={9} />
      <motion.circle
        cx={46}
        cy={46}
        r={R}
        fill="none"
        stroke={accentVar}
        strokeWidth={9}
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={CIRC}
        initial={{ strokeDashoffset: CIRC }}
        animate={{ strokeDashoffset: CIRC * (1 - score) }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        transform="rotate(-90 46 46)"
      />
      <text x={46} y={46} textAnchor="middle" dominantBaseline="middle" className="svg-lbl" fontSize={20} fontWeight={700} fill="var(--ink)">
        {Math.round(score * 100)}%
      </text>
    </svg>
  );
}

/* ---------- one question card ---------- */

function QuestionCard({
  q,
  index,
  total,
  lang,
  dict,
  answer,
  checked,
  onAnswer,
  onCheck,
  attemptKey,
}: {
  q: QuizQuestion;
  index: number;
  total: number;
  lang: Lang;
  dict: Dictionary;
  answer: QuizAnswer | undefined;
  checked: boolean;
  onAnswer: (a: QuizAnswer) => void;
  onCheck: () => void;
  attemptKey: number;
}) {
  const correct = gradeQuestion(q, answer);
  const [shake, setShake] = useState(false);

  const check = () => {
    onCheck();
    if (!gradeQuestion(q, answer)) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <motion.div
      animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : {}}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-5"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-[16px] font-bold text-[var(--ink)]">{q.prompt[lang]}</h3>
        <span className="shrink-0 ps-3 font-mono text-xs text-[var(--ink-3)]" aria-hidden="true">
          {index + 1}/{total}
        </span>
      </div>

      {q.type === "mcq" ? (
        <McqBody
          q={q}
          lang={lang}
          answer={answer && answer.type === "mcq" ? answer : undefined}
          checked={checked}
          onAnswer={onAnswer}
          attemptKey={attemptKey}
        />
      ) : null}
      {q.type === "ordering" ? (
        <OrderingBody q={q} lang={lang} dict={dict} answer={answer && answer.type === "ordering" ? answer : undefined} onAnswer={onAnswer} />
      ) : null}
      {q.type === "matching" ? (
        <MatchingBody q={q} lang={lang} answer={answer && answer.type === "matching" ? answer : undefined} onAnswer={onAnswer} />
      ) : null}

      {/* feedback + explanation */}
      <AnimatePresence>
        {checked ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 overflow-hidden"
          >
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 ${
                correct
                  ? "border-[var(--net-green)]/40 bg-[var(--net-green)]/10 text-[var(--net-green)]"
                  : "border-[var(--danger)]/40 bg-[var(--danger)]/10 text-[var(--danger)]"
              }`}
            >
              {correct ? <Check className="h-4 w-4 shrink-0" /> : <X className="h-4 w-4 shrink-0" />}
              <p className="text-sm font-bold">{correct ? dict.quiz.correct : dict.quiz.wrong}</p>
            </div>
            <div className="mt-2 rounded-xl border-s-[3px] border-[var(--accent)] bg-[var(--panel)] p-3.5">
              <p className="text-xs font-bold text-[var(--ink-3)]">{dict.quiz.explanation}</p>
              <p className="mt-1 text-sm leading-[1.85] text-[var(--ink-2)]">{q.explanation[lang]}</p>
            </div>
          </motion.div>
        ) : (
          <button
            onClick={check}
            disabled={!answer}
            className="mt-4 rounded-full border border-[var(--hairline)] px-5 py-2 text-sm font-bold text-[var(--ink-2)] transition-colors enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent-deep)] disabled:opacity-40"
          >
            {answer ? dict.quiz.submit : dict.quiz.checkAnswer}
          </button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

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
              className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-30"
            >
              ↑
            </button>
            <button
              onClick={() => move(pos, 1)}
              aria-label={dict.quiz.moveDown}
              disabled={pos === order.length - 1}
              className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--hairline)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] disabled:opacity-30"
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
