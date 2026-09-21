#!/usr/bin/env bun
/* ============================================================
   S126 — module → concept-ids resolver for the CI contracts matrix.

   Single source of truth: src/content/modules.ts (MODULES registry,
   "IDs are declared ONCE here; everything else derives from them").
   This script imports the TS registry directly (bun runs TS natively)
   so the CI matrix can NEVER drift from the canonical registry.

   Output modes:
     --json   {"networking":["ip-address",...],...}   (for CI fromJson)
     --list=networking   ip-address,dns,...           (for --concepts=)
     (default) human table
   ============================================================ */

import { MODULES } from "../src/content/modules.ts";

const argv = process.argv.slice(2);
const json = argv.includes("--json");
const listFlag = argv.find((a) => a.startsWith("--list="));

const byModule = {};
for (const [id, def] of Object.entries(MODULES)) {
  byModule[id] = def.phases.flatMap((p) => p.conceptIds);
}

if (json) {
  console.log(JSON.stringify(byModule));
} else if (listFlag) {
  const mod = listFlag.split("=")[1];
  if (!byModule[mod]) {
    console.error(`unknown module: ${mod} (known: ${Object.keys(byModule).join(",")})`);
    process.exit(2);
  }
  console.log(byModule[mod].join(","));
} else {
  let total = 0;
  for (const [id, concepts] of Object.entries(byModule)) {
    console.log(`${id.padEnd(12)} ${String(concepts.length).padStart(2)} concepts`);
    total += concepts.length;
  }
  console.log(`${"-".repeat(24)}\ntotal      ${total} concepts`);
}
