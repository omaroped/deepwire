/*
 * D19 follow-up (fix2) — DHCP main-thread boot reduction law.
 *
 * Deterministic offline guard:
 * In d19fix, dhcp boot long task regressed (390 -> 533 ms) because:
 *   1. useNarrowViewport initialized to `false` unconditionally on the client,
 *      forcing every phone visit to mount the full desktop Scene (and its Note
 *      component with forced layout text measurements) before flipping to mobile.
 *   2. DeepDive and QuizPanel in ConceptOverlay were statically imported into the
 *      primary overlay bundle, adding their parsing, evaluation, and component
 *      definitions to the initial boot execution.
 *   3. MPanel in rb-mobile-stage forced a secondary render post-mount to locate
 *      the narration card.
 *
 * This law pins the structural code-splitting and deferral invariants:
 *   - useNarrowViewport initializes synchronously from matchMedia on the client;
 *   - DeepDive and QuizPanel are dynamically imported (code-split out of the boot bundle);
 *   - MPanel initializes its container reference eagerly when available;
 *   - dhcp-scene preserves its narrow branch and mobile stage contracts.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const REF = process.env.D19_SRC_REF || "";
const read = (rel) =>
  REF ? execFileSync("git", ["show", `${REF}:${rel}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }) : fs.readFileSync(path.join(ROOT, rel), "utf8");

export function judgeDhcp(files) {
  const rows = [];
  const add = (name, ok) => rows.push([name, ok]);

  const nv = files.narrowViewport;
  add("useNarrowViewport: initializes from matchMedia on client (no desktop mount on phones)",
    /typeof window !== ["']undefined["']\s*&&\s*window\.matchMedia/.test(nv));

  const ov = files.overlay;
  add("overlay: DeepDive is code-split via dynamic import",
    /const DeepDive\s*=\s*dynamic\(/.test(ov) && /import\(["']\.\/deep-dive["']\)/.test(ov));
  add("overlay: QuizPanel is code-split via dynamic import",
    /const QuizPanel\s*=\s*dynamic\(/.test(ov) && /import\(["']\.\/quiz\/quiz-panel["']\)/.test(ov));

  const mp = files.mPanel;
  add("MPanel: initializes narration target eagerly on client",
    /typeof document !== ["']undefined["']\s*\?\s*\(?document\.querySelector/.test(mp));

  const dhcp = files.dhcpScene;
  add("dhcp-scene: switches to phone composition below 640 px",
    /useNarrowViewport\(640\)/.test(dhcp));
  add("dhcp-scene: renders MDhcpStage on phone",
    /<MDhcpStage/.test(dhcp));

  return rows;
}

const FILES = {
  narrowViewport: read("src/hooks/useNarrowViewport.ts"),
  overlay: read("src/components/concept/concept-overlay.tsx"),
  mPanel: read("src/components/animations/robotics/rb-mobile-stage.tsx"),
  dhcpScene: read("src/components/animations/networking/dhcp-scene.tsx"),
};

/* must-fail control */
const BAD = {
  narrowViewport: "const [narrow, setNarrow] = useState(false);",
  overlay: 'import { DeepDive } from "./deep-dive";\nimport { QuizPanel } from "./quiz/quiz-panel";',
  mPanel: "const [narr, setNarr] = useState<HTMLElement | null>(null);",
  dhcpScene: "export function DhcpScene() { return <div />; }",
};

const control = judgeDhcp(BAD);
let failures = 0;
if (control.filter(([, ok]) => !ok).length < 5) {
  console.log("x judge control: pre-fix shapes were not all flagged");
  failures++;
} else {
  console.log(`ok judge control flags pre-fix shapes (${control.filter(([, ok]) => !ok).length}/${control.length})`);
}

for (const [name, ok] of judgeDhcp(FILES)) {
  console.log(`${ok ? "ok" : "x "} ${name}`);
  if (!ok) failures++;
}

if (failures) {
  console.log(`\nx d19-dhcp-boot: ${failures} failure(s)`);
  process.exit(1);
}
console.log("\nok d19-dhcp-boot: all rows hold");
