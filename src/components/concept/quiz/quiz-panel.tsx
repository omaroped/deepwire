"use client";

/* ============================================================
   Quiz UI: three question components + host
   panel with instant honest feedback, scoring, retry with
   reshuffle, and pass-to-progress wiring (≥70% → markSeen).
   ============================================================ */

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, RefreshCw } from "lucide-react";
import type { Dictionary, Lang } from "@/lib/i18n/dictionaries";
import { gradeQuiz, PASS_THRESHOLD } from "@/lib/quiz/types";
import type { QuizAnswer, QuizQuestion } from "@/lib/quiz/types";
import { QuestionCard, ScoreRing } from "./quiz-card";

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
  /** Analytics (P2b): fired once per pass; carries the final score (0..1)
   *  so the durable concept_complete counter can record it. Fires BEFORE
   *  onAttempt — the overlay reads firstTry pre-write in here. */
  onPass: (score: number) => void;
  /** Analytics: fired once per completed attempt (submit); carries the score (0..1) */
  onAttempt?: (passed: boolean, score: number) => void;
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
    if (passed) onPass(finalScore);
    onAttempt?.(passed, finalScore);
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
            className="min-h-[44px] rounded-full bg-[var(--cta-bg)] px-8 py-3 font-bold text-[var(--accent-on)] shadow-sm transition-all hover:scale-[1.03] hover:bg-[var(--cta-bg-hover)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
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
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--hairline)] px-6 py-2.5 text-sm font-bold text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-deep)]"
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
