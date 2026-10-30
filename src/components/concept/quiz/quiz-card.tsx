"use client";

/* ============================================================
   Quiz UI — score ring (progress-ring primitive reuse) + one
   question card: prompt, answer-body dispatch, check/reveal,
   honest feedback + explanation. Split from quiz-panel.tsx
   (Q8.2 / W6-P6.2); the answer bodies live in quiz-bodies.tsx,
   the host panel in quiz-panel.tsx.
   ============================================================ */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import type { Dictionary, Lang } from "@/lib/i18n/dictionaries";
import { gradeQuestion } from "@/lib/quiz/types";
import type { QuizAnswer, QuizQuestion } from "@/lib/quiz/types";
import { MatchingBody, McqBody, OrderingBody } from "./quiz-bodies";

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
            {!correct && q.type === "mcq" && answer?.type === "mcq" &&
             answer.choice !== null && q.wrongWhy?.[lang]?.[answer.choice] ? (
              <div className="mt-2 rounded-xl border-s-[3px] border-[var(--danger)]/60 bg-[var(--panel)] p-3.5">
                <p className="text-xs font-bold text-[var(--ink-3)]">{dict.quiz.whyWrong}</p>
                <p className="mt-1 text-sm leading-[1.85] text-[var(--ink-2)]">{q.wrongWhy[lang][answer.choice]}</p>
              </div>
            ) : null}
            <div className="mt-2 rounded-xl border-s-[3px] border-[var(--accent)] bg-[var(--panel)] p-3.5">
              <p className="text-xs font-bold text-[var(--ink-3)]">{dict.quiz.explanation}</p>
              <p className="mt-1 text-sm leading-[1.85] text-[var(--ink-2)]">{q.explanation[lang]}</p>
            </div>
          </motion.div>
        ) : (
          <button
            onClick={check}
            disabled={!answer}
            className="mt-4 min-h-[44px] rounded-full border border-[var(--hairline)] px-5 py-2 text-sm font-bold text-[var(--ink-2)] transition-colors enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent-deep)] disabled:opacity-40"
          >
            {answer ? dict.quiz.submit : dict.quiz.checkAnswer}
          </button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export { QuestionCard, ScoreRing };
