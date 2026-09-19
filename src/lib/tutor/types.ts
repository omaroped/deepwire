/* ============================================================
   M76 — AI tutor contracts (shared client/server)
   ============================================================ */

export type TutorMode = "guided" | "loop";

export interface TutorTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ExplainRequestBody {
  conceptId: string;
  /** 0-based step index (guided mode) */
  stepIndex: number;
  mode: TutorMode;
  question: string;
  lang: "ar" | "en";
  /** last turns for continuity (client caps at 6) */
  history: TutorTurn[];
}

export interface ExplainResponseBody {
  answer: string;
  provider: string;
  /** true when the deterministic lesson fallback answered */
  offline: boolean;
}
