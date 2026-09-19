/* ============================================================
   Quiz bank index — merges the flagship banks with the six
   authored module batches. quizFor() is the single lookup.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";
import { QUIZ_BANKS } from "./flagship";
import { NETWORKING_A_QUIZZES } from "./networking-a";
import { NETWORKING_B_QUIZZES } from "./networking-b";
import { ROBOTICS_A_QUIZZES } from "./robotics-a";
import { ROBOTICS_B_QUIZZES } from "./robotics-b";
import { PYTHON_A_QUIZZES } from "./python-a";
import { PYTHON_B_QUIZZES } from "./python-b";
import { DRONES_A_QUIZZES } from "./drones-a";
import { DRONES_B_QUIZZES } from "./drones-b";

export const ALL_QUIZ_BANKS: Record<string, QuizQuestion[]> = {
  ...QUIZ_BANKS,
  ...NETWORKING_A_QUIZZES,
  ...NETWORKING_B_QUIZZES,
  ...ROBOTICS_A_QUIZZES,
  ...ROBOTICS_B_QUIZZES,
  ...PYTHON_A_QUIZZES,
  ...PYTHON_B_QUIZZES,
  ...DRONES_A_QUIZZES,
  ...DRONES_B_QUIZZES,
};

export function quizFor(conceptId: string): QuizQuestion[] | undefined {
  return ALL_QUIZ_BANKS[conceptId];
}
