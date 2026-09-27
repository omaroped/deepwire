#!/usr/bin/env bun
/*
 * Q5.2b — registry/lazy-registry typed-labels surgery (ADR-0015).
 * Rewrites the 62 bespoke + 4 fallback GUIDED entries to the generic
 * guided() constructor and generalizes the lazy loaders. Pure type
 * layer — runtime shape of every entry is unchanged.
 */
import { readFileSync, writeFileSync } from "node:fs";

/* ---------- registry.tsx ---------- */

const rp = "src/components/animations/registry.tsx";
let r = readFileSync(rp, "utf8");

// 1. GuidedSceneProps gains the labels type parameter
const propsOld = `export interface GuidedSceneProps {
  step: number;
  /** 0–1 progress within the current step (continuous motion) */
  stepT?: number;
  labels: Record<string, string>;
  /** current step title + narration (storyboard scenes render them) */
  stepTitle?: string;
  narration?: string;
}`;
const propsNew = `export interface GuidedSceneProps<L = Record<string, string>> {
  step: number;
  /** 0–1 progress within the current step (continuous motion) */
  stepT?: number;
  labels: L;
  /** current step title + narration (storyboard scenes render them) */
  stepTitle?: string;
  narration?: string;
}`;
if (!r.includes(propsOld)) throw new Error("GuidedSceneProps anchor not found");
r = r.replace(propsOld, propsNew);

// 2. GuidedSceneEntry stores labels honest (unknown) + Scene erased
const entryOld = `export interface GuidedSceneEntry {
  Scene: React.ComponentType<GuidedSceneProps>;
  labels: Record<Lang, Record<string, string>>;
  /** bespoke animated scene (vs storyboard fallback) */
  bespoke: boolean;
}`;
const entryNew = `export interface GuidedSceneEntry {
  /** scene erased to the any-props runtime contract (single \`as\` at the
      guided() boundary — the typed constructor is what proves the match) */
  Scene: React.ComponentType<GuidedSceneProps<any>>;
  /** bilingual labels tree, stored honest: the narrowing happens ONLY
      inside guided(), where L is checked against the scene's own props */
  labels: Record<Lang, unknown>;
  /** bespoke animated scene (vs storyboard fallback) */
  bespoke: boolean;
}`;
if (!r.includes(entryOld)) throw new Error("GuidedSceneEntry anchor not found");
r = r.replace(entryOld, entryNew);

// 3. drop the legacy AnyScene alias
r = r.replace(
  `type AnyScene = React.ComponentType<GuidedSceneProps>;\n\n`,
  "",
);

// 4. insert the typed constructor before the GUIDED table
const guidedAnchor = "const GUIDED: Record<string, GuidedSceneEntry> = {";
const guidedHelper = `/**
 * Q5.2 (ADR-0015) — the typed constructor for guided entries.
 * L is inferred from BOTH the scene's props and its labels tree, so a
 * key missing or mismatched on either side fails HERE at compile time.
 * Scene erases contravariantly (single \`as\`); labels upcast to unknown
 * with no assertion at all.
 */
function guided<L>(
  Scene: React.ComponentType<GuidedSceneProps<L>>,
  labels: Record<Lang, L>,
  bespoke = true,
): GuidedSceneEntry {
  return { Scene: Scene as React.ComponentType<GuidedSceneProps<any>>, labels, bespoke };
}

`;
if (!r.includes(guidedAnchor)) throw new Error("GUIDED anchor not found");
r = r.replace(guidedAnchor, guidedHelper + guidedAnchor);

// 5. rewrite every bespoke entry row
const entryRe = /\{ Scene: (\w+) as AnyScene, labels: (\w+) as unknown as Record<Lang, Record<string, string>>, bespoke: (true|false) \}/g;
let bespokeCount = 0;
r = r.replace(entryRe, (_m, scene, labels, flag) => {
  bespokeCount++;
  return flag === "true" ? `guided(${scene}, ${labels})` : `guided(${scene}, ${labels}, false)`;
});
if (bespokeCount < 60) throw new Error(`only ${bespokeCount} bespoke entries rewritten`);

// 6. AnyScene references left? (should be none)
if (/as AnyScene/.test(r)) throw new Error("residual `as AnyScene` found");

writeFileSync(rp, r);
console.log("registry.tsx:", { bespokeCount });

/* ---------- lazy-registry.tsx ---------- */

const lp = "src/components/animations/lazy-registry.tsx";
let l = readFileSync(lp, "utf8");
console.log("lazy head (55-76):");
console.log(l.split("\n").slice(54, 76).join("\n"));
