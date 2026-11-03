import fs from "node:fs";
import { execSync } from "node:child_process";
import { scanScene } from "/home/user_skills/.deepwire/w0b/deepwire/scripts/lib/motion-map-lib.mjs";
const REPO = "/home/user_skills/.deepwire/w0b/deepwire";
const files = [
  "src/components/animations/ambient/robotics/rb-frames-loop.tsx",
  "src/components/animations/ambient/robotics/rb-vision-loop.tsx",
  "src/components/animations/ambient/robotics/rb-ros-loop.tsx",
  "src/components/animations/ambient/robotics/rb-ai-loop.tsx",
  "src/components/animations/python/py-types-scene.tsx",
  "src/components/animations/python/py-conditions-scene.tsx",
  "src/components/animations/python/py-loops-scene.tsx",
  "src/components/animations/python/py-libraries-scene.tsx",
];
for (const f of files) {
  const cur = fs.readFileSync(`${REPO}/${f}`, "utf8");
  let old;
  try { old = execSync(`git -C ${REPO} show bd39111a:${f}`, { encoding: "utf8", maxBuffer: 1e8 }); } catch { old = null; }
  const unl = (src) => {
    if (src == null) return null;
    const recs = scanScene(src, f, REPO);
    return recs.filter(r => r.unmapped).map(r => r.unmapped).sort();
  };
  const o = unl(old), n = unl(cur);
  const os = new Set(o ?? []), ns = new Set(n);
  const added = n.filter(x => !os.has(x));
  const removed = (o ?? []).filter(x => !ns.has(x));
  console.log(`${f}\n  old(${o?.length ?? "n/a"}): ${(o ?? []).join(" ")}\n  new(${n.length}): ${n.join(" ")}\n  ADDED(${added.length}): ${added.join(" ")} | REMOVED/SHIFTED(${removed.length}): ${removed.join(" ")}`);
}
