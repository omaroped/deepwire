import type { Lang } from "@/lib/i18n/dictionaries";

/* ============================================================
   Quiz question schema (discriminated union)
   Three types: mcq · ordering · matching
   ============================================================ */

export interface BaseQuestion {
  id: string;
  conceptId: string;
  /** bilingual prompt */
  prompt: Record<Lang, string>;
  /** bilingual explanation — always teaches */
  explanation: Record<Lang, string>;
}

export interface McqQuestion extends BaseQuestion {
  type: "mcq";
  options: Record<Lang, string[]>;
  correctIndex: number;
  /** FINISH-LINE §3 — per-wrong-answer teaching: why each wrong option is
   * wrong. Parallel to options.ar/options.en; every index ≠ correctIndex
   * carries a non-empty sentence (≤ 240 chars, never a restatement of the
   * option), the correctIndex stays "". Enforced by
   * tests/ci/quiz-wrong-answer-why.test.mjs (grow-only ratchet). */
  wrongWhy?: Record<Lang, string[]>;
}

export interface OrderingQuestion extends BaseQuestion {
  type: "ordering";
  /** items in the correct order (bilingual) */
  items: Record<Lang, string[]>;
}

export interface MatchingQuestion extends BaseQuestion {
  type: "matching";
  /** pairs: term → definition (bilingual) */
  pairs: Record<Lang, { term: string; def: string }[]>;
}

export type QuizQuestion = McqQuestion | OrderingQuestion | MatchingQuestion;

export type QuizAnswer =
  | { type: "mcq"; choice: number | null }
  | { type: "ordering"; order: number[] }
  | { type: "matching"; termToDef: Record<string, string> };

/* ---------- the grader ---------- */

export function gradeQuestion(q: QuizQuestion, a: QuizAnswer | undefined): boolean {
  if (!a) return false;
  if (q.type === "mcq" && a.type === "mcq") return a.choice === q.correctIndex;
  if (q.type === "ordering" && a.type === "ordering") {
    return q.items.en.every((_, i) => a.order[i] === i);
  }
  if (q.type === "matching" && a.type === "matching") {
    return q.pairs.en.every((p) => a.termToDef[p.term] === p.def);
  }
  return false;
}

export function gradeQuiz(questions: QuizQuestion[], answers: Record<string, QuizAnswer>): number {
  if (questions.length === 0) return 0;
  let correct = 0;
  for (const q of questions) {
    if (gradeQuestion(q, answers[q.id])) correct++;
  }
  return correct / questions.length;
}

export const PASS_THRESHOLD = 0.7;
