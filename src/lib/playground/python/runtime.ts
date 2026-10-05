/* ============================================================
   Python playground runtime (Pyodide/WASM, lazy singleton)
   REAL execution, never faked: the learner's code runs under
   CPython (compiled to WASM) inside the browser. A line tracer
   (sys.settrace) records a deterministic snapshot per executed
   line — frames, locals, globals, stdout — and CPython's own
   ast module produces the code-structure graph. acorn/babel
   parse JavaScript, NOT Python; CPython's ast is the only
   parser that is exact for Python source, and it ships inside
   the runtime for free.

   Loading law: the pyodide npm module cannot be webpack-bundled
   (its internal requires are too dynamic) — the runtime loads
   from the self-hosted /pyodide/ script assets (staged from the package into public/, fully offline). Loads once per session.
   ============================================================ */

import type { TraceResult } from "./runtime-types";

export type { TraceResult, TraceStep, StructureNode } from "./runtime-types";

/* minimal typing for the script-tag global (self-hosted loader) */
interface LoadPyodideOptions {
  indexURL: string;
}
interface PyodideInterface {
  runPython(code: string): unknown;
  globals: { get(name: string): unknown };
}
declare global {
  interface Window {
    loadPyodide?: (opts: LoadPyodideOptions) => Promise<PyodideInterface>;
  }
}

/* ---------- the tracer program (runs INSIDE Pyodide) ---------- */

const TRACER_SOURCE = String.raw`
import sys, io, json, ast as _ast

def __dw_safe_repr(v):
    try:
        r = repr(v)
        return r if len(r) <= 44 else r[:41] + "..."
    except Exception:
        return "<unreprable>"

def __dw_depth(frame):
    d = 1
    f = frame.f_back
    while f is not None:
        if f.f_code.co_filename == "<string>":
            d += 1
        f = f.f_back
    return d

def __dw_names(frame):
    return {k: __dw_safe_repr(v) for k, v in frame.f_locals.items()
            if not k.startswith("__") and k not in ("__builtins__",)}

def __dw_globals(frame):
    g = frame.f_globals
    return {k: __dw_safe_repr(v) for k, v in g.items()
            if not k.startswith("__") and k != "__builtins__" and k not in ("__dw_safe_repr", "__dw_depth", "__dw_names", "__dw_globals", "__dw_trace")}

def __dw_structure(source):
    tree = _ast.parse(source)
    nodes = []
    counter = [0]

    KINDS = (_ast.FunctionDef, _ast.AsyncFunctionDef, _ast.For, _ast.While, _ast.If,
             _ast.Assign, _ast.AugAssign, _ast.Return, _ast.Expr)

    def label_of(node):
        seg = _ast.get_source_segment(source, node)
        if seg is None:
            return node.__class__.__name__
        first = seg.strip().splitlines()[0]
        return first if len(first) <= 30 else first[:27] + "..."

    def kind_of(node):
        if isinstance(node, _ast.Module): return "module"
        if isinstance(node, (_ast.FunctionDef, _ast.AsyncFunctionDef)): return "function"
        if isinstance(node, _ast.For): return "for"
        if isinstance(node, _ast.While): return "while"
        if isinstance(node, _ast.If): return "if"
        if isinstance(node, (_ast.Assign, _ast.AugAssign)): return "assign"
        if isinstance(node, _ast.Return): return "return"
        if isinstance(node, _ast.Expr):
            if hasattr(node.value, "func") or hasattr(node.value, "args"):
                return "call"
            if isinstance(node.value, _ast.Constant):
                return "print"
            return "other"
        return "other"

    def walk(node, parent_id, order):
        for child in _ast.iter_child_nodes(node):
            if not isinstance(child, KINDS):
                walk(child, parent_id, order)
                continue
            counter[0] += 1
            nid = "n%d" % counter[0]
            nodes.append({
                "id": nid,
                "kind": kind_of(child),
                "line": child.lineno,
                "endLine": child.end_lineno if hasattr(child, "end_lineno") else child.lineno,
                "label": label_of(child),
                "parent": parent_id,
                "order": order[0],
            })
            order[0] += 1
            walk(child, nid, [0])
        return

    nodes.append({"id": "n0", "kind": "module", "line": 0, "endLine": 0,
                  "label": "Module", "parent": None, "order": 0})
    walk(tree, "n0", [1])
    return nodes

def __dw_trace(source):
    result = {"steps": [], "structure": [], "output": "", "error": None}
    result["structure"] = __dw_structure(source)

    out_buf = io.StringIO()
    steps = result["steps"]

    try:
        code = compile(source, "<string>", "exec")
    except SyntaxError as e:
        result["error"] = {"type": "SyntaxError", "msg": str(e.msg), "line": e.lineno}
        return json.dumps(result)

    old_stdout = sys.stdout

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "<string>":
            return None
        if len(steps) > 400:
            raise RuntimeError("step limit exceeded (possible infinite loop)")
        if event == "line":
            steps.append({
                "event": "line",
                "line": frame.f_lineno,
                "func": frame.f_code.co_name,
                "depth": __dw_depth(frame),
                "locals": __dw_names(frame),
                "globals": __dw_globals(frame),
                "out": out_buf.getvalue(),
            })
        elif event == "call":
            steps.append({
                "event": "call",
                "line": frame.f_lineno,
                "func": frame.f_code.co_name,
                "depth": __dw_depth(frame),
                "locals": {},
                "globals": __dw_globals(frame),
                "out": out_buf.getvalue(),
            })
        elif event == "return":
            steps.append({
                "event": "return",
                "line": frame.f_lineno,
                "func": frame.f_code.co_name,
                "depth": __dw_depth(frame),
                "locals": __dw_names(frame),
                "globals": __dw_globals(frame),
                "out": out_buf.getvalue(),
                "ret": __dw_safe_repr(arg),
            })
        return tracer

    sys.stdout = out_buf
    env = {"__name__": "__main__"}
    try:
        sys.settrace(tracer)
        old_trace = sys.gettrace()
        exec(code, env)
    except BaseException as e:
        tb = e.__traceback__
        line = None
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == "<string>":
                line = tb.tb_lineno
            tb = tb.tb_next
        result["error"] = {"type": e.__class__.__name__, "msg": str(e), "line": line}
    finally:
        sys.settrace(old_trace)
        sys.stdout = old_stdout

    result["output"] = out_buf.getvalue()
    return json.dumps(result)

__dw_trace
`;

/* ---------- lazy Pyodide singleton (self-hosted script loader) ---------- */

function loadScriptTag(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    /* the script element stays in <head> as the session's load-once
       marker, so both listeners share one AbortController signal:
       whichever event settles the promise aborts the controller and
       detaches the counterpart listener from the element */
    const ac = new AbortController();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") resolve();
      else {
        existing.addEventListener("load", () => {
          ac.abort();
          resolve();
        }, { once: true, signal: ac.signal });
        existing.addEventListener("error", () => {
          ac.abort();
          reject(new Error(`failed to load ${src}`));
        }, { once: true, signal: ac.signal });
      }
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.addEventListener("load", () => {
      s.dataset.loaded = "true";
      ac.abort();
      resolve();
    }, { once: true, signal: ac.signal });
    s.addEventListener("error", () => {
      ac.abort();
      reject(new Error(`failed to load ${src}`));
    }, { once: true, signal: ac.signal });
    document.head.appendChild(s);
  });
}

let runtimePromise: Promise<PyodideInterface> | null = null;

export function getPythonRuntime(): Promise<PyodideInterface> {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      await loadScriptTag("/pyodide/pyodide.js");
      const loadPyodide = window.loadPyodide;
      if (!loadPyodide) throw new Error("window.loadPyodide missing after script load");
      const py = await loadPyodide({ indexURL: "/pyodide/" });
      /* mount the tracer once; expose it as a global for repeated calls */
      py.runPython(TRACER_SOURCE);
      return py;
    })();
  }
  return runtimePromise;
}

/* ---------- typed wrapper: run source → TraceResult ---------- */

export async function traceProgram(source: string): Promise<TraceResult> {
  const py = await getPythonRuntime();
  const raw = py.globals.get("__dw_trace") as unknown as (src: string) => string;
  const jsonText = raw(source);
  const parsed = JSON.parse(jsonText) as TraceResult;
  return parsed;
}
