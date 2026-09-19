/* ============================================================
   M79 — Python runtime result contracts (shared, pure types)
   Crossing the WASM boundary: __dw_trace returns one JSON string
   that deserializes into a TraceResult.
   ============================================================ */

export interface TraceStep {
  /** 1-based source line currently executing */
  line: number;
  /** frame name ("<module>" for top level) */
  func: string;
  /** 1 = module frame, 2+ = nested calls */
  depth: number;
  /** kind of trace event */
  event: "line" | "call" | "return";
  /** repr per name in the CURRENT frame */
  locals: Record<string, string>;
  /** repr per global name (module scope) */
  globals: Record<string, string>;
  /** stdout captured so far */
  out: string;
  /** return value repr (return events only) */
  ret?: string;
}

export interface StructureNode {
  id: string;
  kind: "module" | "function" | "for" | "while" | "if" | "assign" | "print" | "call" | "return" | "other";
  /** first source line of the node (for replay highlighting) */
  line: number;
  endLine: number;
  /** source segment label (first line, ASCII-safe truncation) */
  label: string;
  parent: string | null;
  /** sibling order under the parent */
  order: number;
}

export interface TraceResult {
  steps: TraceStep[];
  structure: StructureNode[];
  output: string;
  error: { type: string; msg: string; line: number | null } | null;
}
