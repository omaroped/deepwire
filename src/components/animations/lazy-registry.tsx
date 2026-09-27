"use client";

/* ============================================================
   M85 — Lazy content architecture (performance diet)
   The eager registry (registry.tsx) wires ALL 44 scenes + ALL
   45 content models into one 408KB-gz chunk — acceptable for
   the /audit probe, fatal for the initial route budget (<200KB).

   This module keeps a TINY eager surface:
     · BESPOKE_GUIDED_IDS   → journey-card badges (isBespoke)
     · useAmbientLoop()     → journey card previews (on inView)
     · useConceptAssets()   → the concept overlay bundle
       (content model + guided scene + labels + ambient + quiz)
     · prefetchConceptAssets() → warm-up fired on hover/focus
       of a journey card, so clicking opens instantly.

   Every loader uses a STATIC import() path so Turbopack splits
   one chunk per concept. The eager registry remains the single
   source of truth for the deterministic audit probe — types are
   imported from it with `import type` only (erased at compile).

   SYNC LAW (tests/lazy-registry.test.mjs): BESPOKE_GUIDED_IDS
   and the loader maps must stay in lockstep with the eager
   registry — the sync test fails the build otherwise.
   ============================================================ */

import React, { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { BilingualConcept } from "@/content/types";
import type { QuizQuestion } from "@/lib/quiz/types";
import type { GuidedSceneProps, AmbientSceneProps, GuidedSceneEntry, AmbientSceneEntry } from "./registry";
import { moduleOfConcept } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";

/* ---------- eager meta (bytes, not kilobytes) ---------- */

export const BESPOKE_GUIDED_IDS: ReadonlySet<string> = new Set([
  "ip-address", "dns", "tcp-udp", "ports", "mac-address", "packets", "nat", "dhcp",
  "osi", "subnetting", "router-switch", "http-https", "tls", "firewall", "vpn",
  "rb-origins", "rb-industrial", "rb-laws", "rb-timeline", "rb-service", "rb-questions",
  "rb-see-think-act", "rb-perception", "rb-localization", "rb-cognition", "rb-middleware",
  "rb-distributed", "rb-transparency", "rb-scaling", "rb-architectures",
  "py-variables", "py-types", "py-operators", "py-conditions", "py-loops", "py-functions",
  "py-lists", "py-dicts", "py-sets", "py-tuples", "py-oop", "py-modules", "py-files",
  "py-exceptions",
  "dr-anatomy", "dr-types", "dr-quad-dynamics", "dr-four-forces", "dr-sky-conditions", "dr-brushless",
  "dr-esc-pwm", "dr-propulsion-choice", "dr-battery", "dr-flight-time", "dr-power-grid", "dr-flight-controller",
  "dr-rc-chain", "dr-control-modes", "dr-radio-link", "dr-gcs", "dr-build-to-fly",
]);

export function isBespoke(conceptId: string): boolean {
  return BESPOKE_GUIDED_IDS.has(conceptId);
}

/* ---------- typed entry helpers (Q5.2, ADR-0015) ----------
   The lazy loaders hand the REAL scene + labels types to guidedEntry,
   so L is inferred against both sides exactly like the eager guided()
   constructor — a labels key missing on either side is a compile error,
   not a runtime `undefined` in a tspan. Scene erases contravariantly
   (single `as`); labels upcast to unknown with no assertion. */

type AnyAmbientLoop = React.ComponentType<AmbientSceneProps>;

function guidedEntry<L>(
  Scene: React.ComponentType<GuidedSceneProps<NoInfer<L>>>,
  labels: Record<Lang, L>,
  bespoke = true,
): GuidedSceneEntry {
  return { Scene: Scene as React.ComponentType<GuidedSceneProps<any>>, labels, bespoke };
}
function ambientEntry(Loop: unknown, desc: unknown): AmbientSceneEntry {
  return { Loop: Loop as AnyAmbientLoop, desc: desc as Record<Lang, string>, bespoke: true };
}

/* ---------- guided scene loaders (static import paths) ---------- */

type GuidedLoader = () => Promise<GuidedSceneEntry>;

const GL = <S extends React.ComponentType<GuidedSceneProps<any>>, L>(
  load: () => Promise<{ Scene: S; labels: Record<Lang, L> }>,
  bespoke = true,
): GuidedLoader => () => load().then((m) => guidedEntry(m.Scene, m.labels, bespoke));

const GUIDED_LOADERS: Record<string, GuidedLoader> = {
  "ip-address": GL(() => import("./networking/ip-address-scene").then((m) => ({ Scene: m.IpAddressScene, labels: m.IP_ADDRESS_SCENE_LABELS }))),
  dns: GL(() => import("./networking/dns-scene").then((m) => ({ Scene: m.DnsScene, labels: m.DNS_SCENE_LABELS }))),
  "tcp-udp": GL(() => import("./networking/tcp-udp-scene").then((m) => ({ Scene: m.TcpUdpScene, labels: m.TCP_UDP_SCENE_LABELS }))),
  ports: GL(() => Promise.all([import("./networking/ports-scene"), import("./networking/ports-labels")]).then(([s, l]) => ({ Scene: s.PortsScene, labels: l.PORTS_SCENE_LABELS }))),
  "mac-address": GL(() => Promise.all([import("./networking/mac-address-scene"), import("./networking/mac-address-labels")]).then(([s, l]) => ({ Scene: s.MacAddressScene, labels: l.MAC_ADDRESS_SCENE_LABELS }))),
  packets: GL(() => Promise.all([import("./networking/packets-scene"), import("./networking/packets-labels")]).then(([s, l]) => ({ Scene: s.PacketsScene, labels: l.PACKETS_SCENE_LABELS }))),
  nat: GL(() => Promise.all([import("./networking/nat-scene"), import("./networking/nat-labels")]).then(([s, l]) => ({ Scene: s.NatScene, labels: l.NAT_SCENE_LABELS }))),
  dhcp: GL(() => Promise.all([import("./networking/dhcp-scene"), import("./networking/dhcp-labels")]).then(([s, l]) => ({ Scene: s.DhcpScene, labels: l.DHCP_SCENE_LABELS }))),
  osi: GL(() => Promise.all([import("./networking/osi-scene"), import("./networking/osi-labels")]).then(([s, l]) => ({ Scene: s.OsiScene, labels: l.OSI_SCENE_LABELS }))),
  subnetting: GL(() => Promise.all([import("./networking/subnetting-scene"), import("./networking/subnetting-labels")]).then(([s, l]) => ({ Scene: s.SubnettingScene, labels: l.SUBNETTING_SCENE_LABELS }))),
  "router-switch": GL(() => Promise.all([import("./networking/router-switch-scene"), import("./networking/router-switch-labels")]).then(([s, l]) => ({ Scene: s.RouterSwitchScene, labels: l.ROUTER_SWITCH_SCENE_LABELS }))),
  "http-https": GL(() => Promise.all([import("./networking/http-https-scene"), import("./networking/http-https-labels")]).then(([s, l]) => ({ Scene: s.HttpHttpsScene, labels: l.HTTP_HTTPS_SCENE_LABELS }))),
  tls: GL(() => Promise.all([import("./networking/tls-scene"), import("./networking/tls-labels")]).then(([s, l]) => ({ Scene: s.TlsScene, labels: l.TLS_SCENE_LABELS }))),
  firewall: GL(() => Promise.all([import("./networking/firewall-scene"), import("./networking/firewall-labels")]).then(([s, l]) => ({ Scene: s.FirewallScene, labels: l.FIREWALL_SCENE_LABELS }))),
  vpn: GL(() => Promise.all([import("./networking/vpn-scene"), import("./networking/vpn-labels")]).then(([s, l]) => ({ Scene: s.VpnScene, labels: l.VPN_SCENE_LABELS }))),
  "rb-origins": GL(() => import("./robotics/rb-origins-scene").then((m) => ({ Scene: m.RbOriginsScene, labels: m.RB_ORIGINS_SCENE_LABELS }))),
  "rb-industrial": GL(() => import("./robotics/rb-industrial-scene").then((m) => ({ Scene: m.RbIndustrialScene, labels: m.RB_INDUSTRIAL_SCENE_LABELS }))),
  "rb-laws": GL(() => Promise.all([import("./robotics/rb-laws-scene"), import("./robotics/rb-laws-labels")]).then(([s, l]) => ({ Scene: s.RbLawsScene, labels: l.RB_LAWS_SCENE_LABELS }))),
  "rb-timeline": GL(() => Promise.all([import("./robotics/rb-timeline-scene"), import("./robotics/rb-timeline-labels")]).then(([s, l]) => ({ Scene: s.RbTimelineScene, labels: l.RB_TIMELINE_SCENE_LABELS }))),
  "rb-service": GL(() => Promise.all([import("./robotics/rb-service-scene"), import("./robotics/rb-service-labels")]).then(([s, l]) => ({ Scene: s.RbServiceScene, labels: l.RB_SERVICE_SCENE_LABELS }))),
  "rb-questions": GL(() => Promise.all([import("./robotics/rb-questions-scene"), import("./robotics/rb-questions-labels")]).then(([s, l]) => ({ Scene: s.RbQuestionsScene, labels: l.RB_QUESTIONS_SCENE_LABELS }))),
  "rb-see-think-act": GL(() => Promise.all([import("./robotics/rb-see-think-act-scene"), import("./robotics/rb-see-think-act-labels")]).then(([s, l]) => ({ Scene: s.RbSeeThinkActScene, labels: l.RB_SEE_THINK_ACT_SCENE_LABELS }))),
  "rb-perception": GL(() => Promise.all([import("./robotics/rb-perception-scene"), import("./robotics/rb-perception-labels")]).then(([s, l]) => ({ Scene: s.RbPerceptionScene, labels: l.RB_PERCEPTION_SCENE_LABELS }))),
  "rb-localization": GL(() => Promise.all([import("./robotics/rb-localization-scene"), import("./robotics/rb-localization-labels")]).then(([s, l]) => ({ Scene: s.RbLocalizationScene, labels: l.RB_LOCALIZATION_SCENE_LABELS }))),
  "rb-cognition": GL(() => Promise.all([import("./robotics/rb-cognition-scene"), import("./robotics/rb-cognition-labels")]).then(([s, l]) => ({ Scene: s.RbCognitionScene, labels: l.RB_COGNITION_SCENE_LABELS }))),
  "rb-middleware": GL(() => Promise.all([import("./robotics/rb-middleware-scene"), import("./robotics/rb-middleware-labels")]).then(([s, l]) => ({ Scene: s.RbMiddlewareScene, labels: l.RB_MIDDLEWARE_SCENE_LABELS }))),
  "rb-distributed": GL(() => Promise.all([import("./robotics/rb-distributed-scene"), import("./robotics/rb-distributed-labels")]).then(([s, l]) => ({ Scene: s.RbDistributedScene, labels: l.RB_DISTRIBUTED_SCENE_LABELS }))),
  "rb-transparency": GL(() => Promise.all([import("./robotics/rb-transparency-scene"), import("./robotics/rb-transparency-labels")]).then(([s, l]) => ({ Scene: s.RbTransparencyScene, labels: l.RB_TRANSPARENCY_SCENE_LABELS }))),
  "rb-scaling": GL(() => Promise.all([import("./robotics/rb-scaling-scene"), import("./robotics/rb-scaling-labels")]).then(([s, l]) => ({ Scene: s.RbScalingScene, labels: l.RB_SCALING_SCENE_LABELS }))),
  "rb-architectures": GL(() => Promise.all([import("./robotics/rb-architectures-scene"), import("./robotics/rb-architectures-labels")]).then(([s, l]) => ({ Scene: s.RbArchitecturesScene, labels: l.RB_ARCHITECTURES_SCENE_LABELS }))),
  "py-variables": GL(() => import("./python/py-variables-scene").then((m) => ({ Scene: m.PyVariablesScene, labels: m.PY_VARIABLES_SCENE_LABELS }))),
  "py-types": GL(() => Promise.all([import("./python/py-types-scene"), import("./python/py-types-labels")]).then(([s, l]) => ({ Scene: s.PyTypesScene, labels: l.PY_TYPES_SCENE_LABELS }))),
  "py-operators": GL(() => Promise.all([import("./python/py-operators-scene"), import("./python/py-operators-labels")]).then(([s, l]) => ({ Scene: s.PyOperatorsScene, labels: l.PY_OPERATORS_SCENE_LABELS }))),
  "py-conditions": GL(() => Promise.all([import("./python/py-conditions-scene"), import("./python/py-conditions-labels")]).then(([s, l]) => ({ Scene: s.PyConditionsScene, labels: l.PY_CONDITIONS_SCENE_LABELS }))),
  "py-loops": GL(() => Promise.all([import("./python/py-loops-scene"), import("./python/py-loops-labels")]).then(([s, l]) => ({ Scene: s.PyLoopsScene, labels: l.PY_LOOPS_SCENE_LABELS }))),
  "py-functions": GL(() => Promise.all([import("./python/py-functions-scene"), import("./python/py-functions-labels")]).then(([s, l]) => ({ Scene: s.PyFunctionsScene, labels: l.PY_FUNCTIONS_SCENE_LABELS }))),
  "py-lists": GL(() => Promise.all([import("./python/py-lists-scene"), import("./python/py-lists-labels")]).then(([s, l]) => ({ Scene: s.PyListsScene, labels: l.PY_LISTS_SCENE_LABELS }))),
  "py-dicts": GL(() => Promise.all([import("./python/py-dicts-scene"), import("./python/py-dicts-labels")]).then(([s, l]) => ({ Scene: s.PyDictsScene, labels: l.PY_DICTS_SCENE_LABELS }))),
  "py-sets": GL(() => Promise.all([import("./python/py-sets-scene"), import("./python/py-sets-labels")]).then(([s, l]) => ({ Scene: s.PySetsScene, labels: l.PY_SETS_SCENE_LABELS }))),
  "py-tuples": GL(() => Promise.all([import("./python/py-tuples-scene"), import("./python/py-tuples-labels")]).then(([s, l]) => ({ Scene: s.PyTuplesScene, labels: l.PY_TUPLES_SCENE_LABELS }))),
  "py-oop": GL(() => Promise.all([import("./python/py-oop-scene"), import("./python/py-oop-labels")]).then(([s, l]) => ({ Scene: s.PyOopScene, labels: l.PY_OOP_SCENE_LABELS }))),
  "py-modules": GL(() => Promise.all([import("./python/py-modules-scene"), import("./python/py-modules-labels")]).then(([s, l]) => ({ Scene: s.PyModulesScene, labels: l.PY_MODULES_SCENE_LABELS }))),
  "py-files": GL(() => Promise.all([import("./python/py-files-scene"), import("./python/py-files-labels")]).then(([s, l]) => ({ Scene: s.PyFilesScene, labels: l.PY_FILES_SCENE_LABELS }))),
  "py-exceptions": GL(() => Promise.all([import("./python/py-exceptions-scene"), import("./python/py-exceptions-labels")]).then(([s, l]) => ({ Scene: s.PyExceptionsScene, labels: l.PY_EXCEPTIONS_SCENE_LABELS }))),
  "dr-anatomy": GL(() => import("./drones/dr-anatomy-scene").then((m) => ({ Scene: m.DrAnatomyScene, labels: m.DR_ANATOMY_SCENE_LABELS }))),
  "dr-types": GL(() => import("./drones/dr-types-scene").then((m) => ({ Scene: m.DrTypesScene, labels: m.DR_TYPES_SCENE_LABELS }))),
  "dr-quad-dynamics": GL(() => import("./drones/dr-quad-dynamics-scene").then((m) => ({ Scene: m.DrQuadDynamicsScene, labels: m.DR_QUAD_DYNAMICS_SCENE_LABELS }))),
  "dr-four-forces": GL(() => import("./drones/dr-four-forces-scene").then((m) => ({ Scene: m.DrFourForcesScene, labels: m.DR_FOUR_FORCES_SCENE_LABELS }))),
  "dr-sky-conditions": GL(() => import("./drones/dr-sky-conditions-scene").then((m) => ({ Scene: m.DrSkyConditionsScene, labels: m.DR_SKY_CONDITIONS_SCENE_LABELS }))),
  "dr-brushless": GL(() => import("./drones/dr-brushless-scene").then((m) => ({ Scene: m.DrBrushlessScene, labels: m.DR_BRUSHLESS_SCENE_LABELS }))),
  "dr-esc-pwm": GL(() => import("./drones/dr-esc-pwm-scene").then((m) => ({ Scene: m.DrEscPwmScene, labels: m.DR_ESC_PWM_SCENE_LABELS }))),
  "dr-propulsion-choice": GL(() => import("./drones/dr-propulsion-choice-scene").then((m) => ({ Scene: m.DrPropulsionChoiceScene, labels: m.DR_PROPULSION_CHOICE_SCENE_LABELS }))),
  "dr-battery": GL(() => import("./drones/dr-battery-scene").then((m) => ({ Scene: m.DrBatteryScene, labels: m.DR_BATTERY_SCENE_LABELS }))),
  "dr-flight-time": GL(() => import("./drones/dr-flight-time-scene").then((m) => ({ Scene: m.DrFlightTimeScene, labels: m.DR_FLIGHT_TIME_SCENE_LABELS }))),
  "dr-power-grid": GL(() => import("./drones/dr-power-grid-scene").then((m) => ({ Scene: m.DrPowerGridScene, labels: m.DR_POWER_GRID_SCENE_LABELS }))),
  "dr-flight-controller": GL(() => import("./drones/dr-flight-controller-scene").then((m) => ({ Scene: m.DrFlightControllerScene, labels: m.DR_FLIGHT_CONTROLLER_SCENE_LABELS }))),
  "dr-rc-chain": GL(() => import("./drones/dr-rc-chain-scene").then((m) => ({ Scene: m.DrRcChainScene, labels: m.DR_RC_CHAIN_SCENE_LABELS }))),
  "dr-control-modes": GL(() => import("./drones/dr-control-modes-scene").then((m) => ({ Scene: m.DrControlModesScene, labels: m.DR_CONTROL_MODES_SCENE_LABELS }))),
  "dr-radio-link": GL(() => import("./drones/dr-radio-link-scene").then((m) => ({ Scene: m.DrRadioLinkScene, labels: m.DR_RADIO_LINK_SCENE_LABELS }))),
  "dr-gcs": GL(() => import("./drones/dr-gcs-scene").then((m) => ({ Scene: m.DrGcsScene, labels: m.DR_GCS_SCENE_LABELS }))),
  "dr-build-to-fly": GL(() => import("./drones/dr-build-to-fly-scene").then((m) => ({ Scene: m.DrBuildToFlyScene, labels: m.DR_BUILD_TO_FLY_SCENE_LABELS }))),
};

/* storyboard fallback (only py-libraries in the current catalog) */

const STORYBOARD_LOADERS: Record<string, GuidedLoader> = {
  robotics: GL(() => import("./storyboards").then((m) => ({ Scene: m.RoboticsStory, labels: m.ROBOTICS_STORY_LABELS })), false),
  python: GL(() => import("./storyboards").then((m) => ({ Scene: m.PythonStory, labels: m.PYTHON_STORY_LABELS })), false),
  networking: GL(() => import("./storyboards").then((m) => ({ Scene: m.NetworkingStory, labels: m.NETWORKING_STORY_LABELS })), false),
  drones: GL(() => import("./storyboards").then((m) => ({ Scene: m.DronesStory, labels: m.DRONES_STORY_LABELS })), false),
};

export function loadGuidedScene(conceptId: string): Promise<GuidedSceneEntry | undefined> {
  const bespoke = GUIDED_LOADERS[conceptId];
  if (bespoke) return bespoke();
  const mod = moduleOfConcept(conceptId);
  const story = mod ? STORYBOARD_LOADERS[mod.id] : undefined;
  return story ? story() : Promise.resolve(undefined);
}

/* ---------- ambient loop loaders ---------- */

type AmbientLoader = () => Promise<AmbientSceneEntry>;

const AL = (load: () => Promise<{ Loop: unknown; desc: unknown }>): AmbientLoader =>
  () => load().then((m) => ambientEntry(m.Loop, m.desc));

const AMBIENT_LOADERS: Record<string, AmbientLoader> = {
  "ip-address": AL(() => import("./ambient/networking/ip-address-loop").then((m) => ({ Loop: m.IpAddressLoop, desc: { ar: "مسح بتات العنوان مع تناوب جزء الشبكة وجزء المضيف", en: "Address bit sweep alternating network/host halves" } }))),
  dns: AL(() => import("./ambient/networking/dns-loop").then((m) => ({ Loop: m.DnsLoop, desc: { ar: "سلسلة استعلام DNS تتسلق من الجذر إلى الخادم المرجعي", en: "A DNS query chain climbing root to authoritative" } }))),
  "tcp-udp": AL(() => import("./ambient/networking/tcp-udp-loop").then((m) => ({ Loop: m.TcpUdpLoop, desc: { ar: "مصافحة TCP ثلاثية تتناوب مع تدفق حزم UDP السريع", en: "The TCP three-way handshake alternating with fast UDP flow" } }))),
  ports: AL(() => import("./ambient/networking/ports-loop").then((m) => ({ Loop: m.PortsLoop, desc: m.PORTS_LOOP_LABELS }))),
  "mac-address": AL(() => import("./ambient/networking/mac-address-loop").then((m) => ({ Loop: m.MacAddressLoop, desc: m.MAC_ADDRESS_LOOP_LABELS }))),
  packets: AL(() => import("./ambient/networking/packets-loop").then((m) => ({ Loop: m.PacketsLoop, desc: m.PACKETS_LOOP_LABELS }))),
  nat: AL(() => import("./ambient/networking/nat-loop").then((m) => ({ Loop: m.NatLoop, desc: m.NAT_LOOP_LABELS }))),
  dhcp: AL(() => import("./ambient/networking/dhcp-loop").then((m) => ({ Loop: m.DhcpLoop, desc: m.DHCP_LOOP_LABELS }))),
  osi: AL(() => import("./ambient/networking/osi-loop").then((m) => ({ Loop: m.OsiLoop, desc: m.OSI_LOOP_LABELS }))),
  subnetting: AL(() => import("./ambient/networking/subnetting-loop").then((m) => ({ Loop: m.SubnettingLoop, desc: m.SUBNETTING_LOOP_LABELS }))),
  "router-switch": AL(() => import("./ambient/networking/router-switch-loop").then((m) => ({ Loop: m.RouterSwitchLoop, desc: m.ROUTER_SWITCH_LOOP_LABELS }))),
  "http-https": AL(() => import("./ambient/networking/http-https-loop").then((m) => ({ Loop: m.HttpHttpsLoop, desc: m.HTTP_HTTPS_LOOP_LABELS }))),
  tls: AL(() => import("./ambient/networking/tls-loop").then((m) => ({ Loop: m.TlsLoop, desc: m.TLS_LOOP_LABELS }))),
  firewall: AL(() => import("./ambient/networking/firewall-loop").then((m) => ({ Loop: m.FirewallLoop, desc: m.FIREWALL_LOOP_LABELS }))),
  vpn: AL(() => import("./ambient/networking/vpn-loop").then((m) => ({ Loop: m.VpnLoop, desc: m.VPN_LOOP_LABELS }))),
  "rb-origins": AL(() => import("./ambient/robotics/rb-origins-loop").then((m) => ({ Loop: m.RbOriginsLoop, desc: { ar: "خط زمني يضيء محطات تاريخ الروبوتات من 1921 إلى اليوم", en: "A timeline lighting robot history milestones from 1921 to today" } }))),
  "rb-industrial": AL(() => import("./ambient/robotics/rb-industrial-loop").then((m) => ({ Loop: m.RbIndustrialLoop, desc: { ar: "ذراع Unimate ثلاثية المفاصل تنفذ دورة التقاط ووضع كاملة", en: "The 3-joint Unimate arm running a full pick-and-place cycle" } }))),
  "rb-laws": AL(() => import("./ambient/robotics/rb-laws-loop").then((m) => ({ Loop: m.RbLawsLoop, desc: m.RB_LAWS_LOOP_LABELS }))),
  "rb-timeline": AL(() => import("./ambient/robotics/rb-timeline-loop").then((m) => ({ Loop: m.RbTimelineLoop, desc: m.RB_TIMELINE_LOOP_LABELS }))),
  "rb-service": AL(() => import("./ambient/robotics/rb-service-loop").then((m) => ({ Loop: m.RbServiceLoop, desc: m.RB_SERVICE_LOOP_LABELS }))),
  "rb-questions": AL(() => import("./ambient/robotics/rb-questions-loop").then((m) => ({ Loop: m.RbQuestionsLoop, desc: m.RB_QUESTIONS_LOOP_LABELS }))),
  "rb-see-think-act": AL(() => import("./ambient/robotics/rb-see-think-act-loop").then((m) => ({ Loop: m.RbSeeThinkActLoop, desc: m.RB_SEE_THINK_ACT_LOOP_LABELS }))),
  "rb-perception": AL(() => import("./ambient/robotics/rb-perception-loop").then((m) => ({ Loop: m.RbPerceptionLoop, desc: m.RB_PERCEPTION_LOOP_LABELS }))),
  "rb-localization": AL(() => import("./ambient/robotics/rb-localization-loop").then((m) => ({ Loop: m.RbLocalizationLoop, desc: m.RB_LOCALIZATION_LOOP_LABELS }))),
  "rb-cognition": AL(() => import("./ambient/robotics/rb-cognition-loop").then((m) => ({ Loop: m.RbCognitionLoop, desc: m.RB_COGNITION_LOOP_LABELS }))),
  "rb-middleware": AL(() => import("./ambient/robotics/rb-middleware-loop").then((m) => ({ Loop: m.RbMiddlewareLoop, desc: m.RB_MIDDLEWARE_LOOP_LABELS }))),
  "rb-distributed": AL(() => import("./ambient/robotics/rb-distributed-loop").then((m) => ({ Loop: m.RbDistributedLoop, desc: m.RB_DISTRIBUTED_LOOP_LABELS }))),
  "rb-transparency": AL(() => import("./ambient/robotics/rb-transparency-loop").then((m) => ({ Loop: m.RbTransparencyLoop, desc: m.RB_TRANSPARENCY_LOOP_LABELS }))),
  "rb-scaling": AL(() => import("./ambient/robotics/rb-scaling-loop").then((m) => ({ Loop: m.RbScalingLoop, desc: m.RB_SCALING_LOOP_LABELS }))),
  "rb-architectures": AL(() => import("./ambient/robotics/rb-architectures-loop").then((m) => ({ Loop: m.RbArchitecturesLoop, desc: m.RB_ARCHITECTURES_LOOP_LABELS }))),
  "py-variables": AL(() => import("./ambient/python/py-variables-loop").then((m) => ({ Loop: m.PyVariablesLoop, desc: { ar: "قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة", en: "Values created and swapped inside named variable boxes" } }))),
  "py-types": AL(() => import("./ambient/python/py-types-loop").then((m) => ({ Loop: m.PyTypesLoop, desc: m.PY_TYPES_LOOP_LABELS }))),
  "py-operators": AL(() => import("./ambient/python/py-operators-loop").then((m) => ({ Loop: m.PyOperatorsLoop, desc: m.PY_OPERATORS_LOOP_LABELS }))),
  "py-conditions": AL(() => import("./ambient/python/py-conditions-loop").then((m) => ({ Loop: m.PyConditionsLoop, desc: m.PY_CONDITIONS_LOOP_LABELS }))),
  "py-loops": AL(() => import("./ambient/python/py-loops-loop").then((m) => ({ Loop: m.PyLoopsLoop, desc: m.PY_LOOPS_LOOP_LABELS }))),
  "py-functions": AL(() => import("./ambient/python/py-functions-loop").then((m) => ({ Loop: m.PyFunctionsLoop, desc: m.PY_FUNCTIONS_LOOP_LABELS }))),
  "py-lists": AL(() => import("./ambient/python/py-lists-loop").then((m) => ({ Loop: m.PyListsLoop, desc: m.PY_LISTS_LOOP_LABELS }))),
  "py-dicts": AL(() => import("./ambient/python/py-dicts-loop").then((m) => ({ Loop: m.PyDictsLoop, desc: m.PY_DICTS_LOOP_LABELS }))),
  "py-sets": AL(() => import("./ambient/python/py-sets-loop").then((m) => ({ Loop: m.PySetsLoop, desc: m.PY_SETS_LOOP_LABELS }))),
  "py-tuples": AL(() => import("./ambient/python/py-tuples-loop").then((m) => ({ Loop: m.PyTuplesLoop, desc: m.PY_TUPLES_LOOP_LABELS }))),
  "py-oop": AL(() => import("./ambient/python/py-oop-loop").then((m) => ({ Loop: m.PyOopLoop, desc: m.PY_OOP_LOOP_LABELS }))),
  "py-modules": AL(() => import("./ambient/python/py-modules-loop").then((m) => ({ Loop: m.PyModulesLoop, desc: m.PY_MODULES_LOOP_LABELS }))),
  "py-files": AL(() => import("./ambient/python/py-files-loop").then((m) => ({ Loop: m.PyFilesLoop, desc: m.PY_FILES_LOOP_LABELS }))),
  "py-exceptions": AL(() => import("./ambient/python/py-exceptions-loop").then((m) => ({ Loop: m.PyExceptionsLoop, desc: m.PY_EXCEPTIONS_LOOP_LABELS }))),
  "dr-anatomy": AL(() => import("./ambient/drones/dr-anatomy-loop").then((m) => ({ Loop: m.DrAnatomyLoop, desc: { ar: "أنظمة الطائرة الخمسة تضيء حول هيكلها واحدًا واحدًا", en: "The five aircraft systems lighting around the airframe, one by one" } }))),
  "dr-types": AL(() => import("./ambient/drones/dr-types-loop").then((m) => ({ Loop: m.DrTypesLoop, desc: { ar: "عائلات الدرون تتبادل: متعدد المراوح يحوّم والجناح الثابت ينساب والعمودي يتحوّل", en: "Drone families alternate: multirotor hovers, fixed-wing glides, VTOL transforms" } }))),
  "dr-quad-dynamics": AL(() => import("./ambient/drones/dr-quad-dynamics-loop").then((m) => ({ Loop: m.DrQuadDynamicsLoop, desc: { ar: "مراوح الكواد تدور بمحاور متعاكسة مع نبض قياس الدفع", en: "Quad rotors counter-rotating with breathing throttle rings" } }))),
  "dr-four-forces": AL(() => import("./ambient/drones/dr-four-forces-loop").then((m) => ({ Loop: m.DrFourForcesLoop, desc: { ar: "قوى الرفع والدفع والوزن والسحب تتنفس حول مقطع جناح", en: "Lift, thrust, weight and drag breathing around a wing section" } }))),
  "dr-sky-conditions": AL(() => import("./ambient/drones/dr-sky-conditions-loop").then((m) => ({ Loop: m.DrSkyConditionsLoop, desc: { ar: "الشمس تسخّن فتتنفّس كثافة الهواء ويتبعها رفع الجناح", en: "The sun heats, the air's density breathes, and the wing's lift follows" } }))),
  "dr-brushless": AL(() => import("./ambient/drones/dr-brushless-loop").then((m) => ({ Loop: m.DrBrushlessLoop, desc: { ar: "ملفات الستاتور تشتعل A ثم B ثم C والمغناطيسات تدور بلا تلامس", en: "Stator coils fire A then B then C as the magnets spin without contact" } }))),
  "dr-esc-pwm": AL(() => import("./ambient/drones/dr-esc-pwm-loop").then((m) => ({ Loop: m.DrEscPwmLoop, desc: { ar: "نبضة PWM يتمدد عرضها فيتغير دوران المحرك", en: "A PWM pulse widening as the motor's spin follows" } }))),
  "dr-propulsion-choice": AL(() => import("./ambient/drones/dr-propulsion-choice-loop").then((m) => ({ Loop: m.DrPropulsionChoiceLoop, desc: { ar: "الميزان يستقر على قاعدة الضعف: رفع يوازي ضعف الوزن", en: "The balance settles on the doubling rule: thrust at twice the weight" } }))),
  "dr-battery": AL(() => import("./ambient/drones/dr-battery-loop").then((m) => ({ Loop: m.DrBatteryLoop, desc: { ar: "خلايا البطارية تمتلئ وتتنفس بطاقاتها والسعة تجاذب الوزن", en: "Battery cells fill in sequence as capacity and weight pull against each other" } }))),
  "dr-flight-time": AL(() => import("./ambient/drones/dr-flight-time-loop").then((m) => ({ Loop: m.DrFlightTimeLoop, desc: { ar: "بطارية تفرغ تحت عقرب دقائق والنصف المضمون مضاء", en: "A battery draining under a minute hand, the safe half lit" } }))),
  "dr-power-grid": AL(() => import("./ambient/drones/dr-power-grid-loop").then((m) => ({ Loop: m.DrPowerGridLoop, desc: { ar: "خط الطاقة ينبض من البطارية عبر PDB إلى فروع ESC الأربعة تباعًا", en: "The power line pulses from battery through PDB to the four ESC branches in turn" } }))),
  "dr-flight-controller": AL(() => import("./ambient/drones/dr-flight-controller-loop").then((m) => ({ Loop: m.DrFlightControllerLoop, desc: { ar: "حساسات تدور في مدارها حول عقل الطائرة وتنبض بقراءاتها نحوه", en: "Sensors ride their orbit around the flight controller, pulsing readings inward" } }))),
  "dr-rc-chain": AL(() => import("./ambient/drones/dr-rc-chain-loop").then((m) => ({ Loop: m.DrRcChainLoop, desc: { ar: "نبضة الأمر تصعد السلسلة من المرسال إلى المحرك وبيانات GPS تعود في المسار المقابل", en: "A command pulse climbs the chain from transmitter to motor as GPS data returns on the lane below" } }))),
  "dr-control-modes": AL(() => import("./ambient/drones/dr-control-modes-loop").then((m) => ({ Loop: m.DrControlModesLoop, desc: { ar: "ثلاثة مصادر أوامر تتعاقب على الطائرة نفسها: الريموت والمحطة وكرت الأكواد", en: "Three command sources take turns over one aircraft: remote, station, and code board" } }))),
  "dr-radio-link": AL(() => import("./ambient/drones/dr-radio-link-loop").then((m) => ({ Loop: m.DrRadioLinkLoop, desc: { ar: "موجات الراديو تتبادل بين الأرض والطائرة: أوامر تصعد وبيانات تهبط", en: "Radio waves trade between ground and aircraft: commands climb, data descends" } }))),
  "dr-gcs": AL(() => import("./ambient/drones/dr-gcs-loop").then((m) => ({ Loop: m.DrGcsLoop, desc: { ar: "الطائرة تجري مسارها المخطط حول المنطقة الممنوعة ثم يعيدها RTL إلى الإقلاع", en: "The drone rides its planned route around the no-fly zone, then RTL draws it home" } }))),
  "dr-build-to-fly": AL(() => import("./ambient/drones/dr-build-to-fly-loop").then((m) => ({ Loop: m.DrBuildToFlyLoop, desc: { ar: "أنظمة الطائرة تُبنى واحدًا تلو الآخر ثم تدور المراوح", en: "Aircraft systems lighting in build order, then the rotors spin" } }))),
};

const AMBIENT_FALLBACK: Record<string, AmbientLoader> = {
  networking: () => import("./ambient/module-ambient").then((m) => ({ Loop: m.NetworkingAmbient as AnyAmbientLoop, desc: m.NETWORKING_AMBIENT_LABELS, bespoke: false })),
  robotics: () => import("./ambient/module-ambient").then((m) => ({ Loop: m.RoboticsAmbient as AnyAmbientLoop, desc: m.ROBOTICS_AMBIENT_LABELS, bespoke: false })),
  python: () => import("./ambient/module-ambient").then((m) => ({ Loop: m.PythonAmbient as AnyAmbientLoop, desc: m.PYTHON_AMBIENT_LABELS, bespoke: false })),
  drones: () => import("./ambient/module-ambient").then((m) => ({ Loop: m.DronesAmbient as AnyAmbientLoop, desc: m.DRONES_AMBIENT_LABELS, bespoke: false })),
};

export function loadAmbientScene(conceptId: string): Promise<AmbientSceneEntry | undefined> {
  const bespoke = AMBIENT_LOADERS[conceptId];
  if (bespoke) return bespoke();
  const mod = moduleOfConcept(conceptId);
  const fallback = mod ? AMBIENT_FALLBACK[mod.id] : undefined;
  return fallback ? fallback() : Promise.resolve(undefined);
}

/* ---------- content model loaders ---------- */

type ContentLoader = () => Promise<BilingualConcept>;

const CONTENT_LOADERS: Record<string, ContentLoader> = {
  "ip-address": () => import("@/content/networking/ip-address").then((m) => m.ipAddress),
  dns: () => import("@/content/networking/dns").then((m) => m.dns),
  "tcp-udp": () => import("@/content/networking/tcp-udp").then((m) => m.tcpUdp),
  ports: () => import("@/content/networking/ports").then((m) => m.ports),
  "mac-address": () => import("@/content/networking/mac-address").then((m) => m.macAddress),
  packets: () => import("@/content/networking/packets").then((m) => m.packets),
  nat: () => import("@/content/networking/nat").then((m) => m.nat),
  dhcp: () => import("@/content/networking/dhcp").then((m) => m.dhcp),
  osi: () => import("@/content/networking/osi").then((m) => m.osi),
  subnetting: () => import("@/content/networking/subnetting").then((m) => m.subnetting),
  "router-switch": () => import("@/content/networking/router-switch").then((m) => m.routerSwitch),
  "http-https": () => import("@/content/networking/http-https").then((m) => m.httpHttps),
  tls: () => import("@/content/networking/tls").then((m) => m.tls),
  firewall: () => import("@/content/networking/firewall").then((m) => m.firewall),
  vpn: () => import("@/content/networking/vpn").then((m) => m.vpn),
  "rb-origins": () => import("@/content/robotics/rb-origins").then((m) => m.rbOrigins),
  "rb-industrial": () => import("@/content/robotics/rb-industrial").then((m) => m.rbIndustrial),
  "rb-laws": () => import("@/content/robotics/rb-laws").then((m) => m.rbLaws),
  "rb-timeline": () => import("@/content/robotics/rb-timeline").then((m) => m.rbTimeline),
  "rb-service": () => import("@/content/robotics/rb-service").then((m) => m.rbService),
  "rb-questions": () => import("@/content/robotics/rb-questions").then((m) => m.rbQuestions),
  "rb-see-think-act": () => import("@/content/robotics/rb-see-think-act").then((m) => m.rbSeeThinkAct),
  "rb-perception": () => import("@/content/robotics/rb-perception").then((m) => m.rbPerception),
  "rb-localization": () => import("@/content/robotics/rb-localization").then((m) => m.rbLocalization),
  "rb-cognition": () => import("@/content/robotics/rb-cognition").then((m) => m.rbCognition),
  "rb-middleware": () => import("@/content/robotics/rb-middleware").then((m) => m.rbMiddleware),
  "rb-distributed": () => import("@/content/robotics/rb-distributed").then((m) => m.rbDistributed),
  "rb-transparency": () => import("@/content/robotics/rb-transparency").then((m) => m.rbTransparency),
  "rb-scaling": () => import("@/content/robotics/rb-scaling").then((m) => m.rbScaling),
  "rb-architectures": () => import("@/content/robotics/rb-architectures").then((m) => m.rbArchitectures),
  "py-variables": () => import("@/content/python/py-variables").then((m) => m.pyVariables),
  "py-types": () => import("@/content/python/py-types").then((m) => m.pyTypes),
  "py-operators": () => import("@/content/python/py-operators").then((m) => m.pyOperators),
  "py-conditions": () => import("@/content/python/py-conditions").then((m) => m.pyConditions),
  "py-loops": () => import("@/content/python/py-loops").then((m) => m.pyLoops),
  "py-functions": () => import("@/content/python/py-functions").then((m) => m.pyFunctions),
  "py-lists": () => import("@/content/python/py-lists").then((m) => m.pyLists),
  "py-dicts": () => import("@/content/python/py-dicts").then((m) => m.pyDicts),
  "py-sets": () => import("@/content/python/py-sets").then((m) => m.pySets),
  "py-tuples": () => import("@/content/python/py-tuples").then((m) => m.pyTuples),
  "py-oop": () => import("@/content/python/py-oop").then((m) => m.pyOop),
  "py-modules": () => import("@/content/python/py-modules").then((m) => m.pyModules),
  "py-files": () => import("@/content/python/py-files").then((m) => m.pyFiles),
  "py-exceptions": () => import("@/content/python/py-exceptions").then((m) => m.pyExceptions),
  "dr-anatomy": () => import("@/content/drones/dr-anatomy").then((m) => m.drAnatomy),
  "dr-types": () => import("@/content/drones/dr-types").then((m) => m.drTypes),
  "dr-quad-dynamics": () => import("@/content/drones/dr-quad-dynamics").then((m) => m.drQuadDynamics),
  "dr-four-forces": () => import("@/content/drones/dr-four-forces").then((m) => m.drFourForces),
  "dr-sky-conditions": () => import("@/content/drones/dr-sky-conditions").then((m) => m.drSkyConditions),
  "dr-brushless": () => import("@/content/drones/dr-brushless").then((m) => m.drBrushless),
  "dr-esc-pwm": () => import("@/content/drones/dr-esc-pwm").then((m) => m.drEscPwm),
  "dr-propulsion-choice": () => import("@/content/drones/dr-propulsion-choice").then((m) => m.drPropulsionChoice),
  "dr-battery": () => import("@/content/drones/dr-battery").then((m) => m.drBattery),
  "dr-flight-time": () => import("@/content/drones/dr-flight-time").then((m) => m.drFlightTime),
  "dr-power-grid": () => import("@/content/drones/dr-power-grid").then((m) => m.drPowerGrid),
  "dr-flight-controller": () => import("@/content/drones/dr-flight-controller").then((m) => m.drFlightController),
  "dr-rc-chain": () => import("@/content/drones/dr-rc-chain").then((m) => m.drRcChain),
  "dr-control-modes": () => import("@/content/drones/dr-control-modes").then((m) => m.drControlModes),
  "dr-radio-link": () => import("@/content/drones/dr-radio-link").then((m) => m.drRadioLink),
  "dr-gcs": () => import("@/content/drones/dr-gcs").then((m) => m.drGcs),
  "dr-build-to-fly": () => import("@/content/drones/dr-build-to-fly").then((m) => m.drBuildToFly),
  "py-libraries": () => import("./story-content").then((m) => {
    const rec = m.storyContent("py-libraries");
    if (!rec) throw new Error("storyContent(py-libraries) returned undefined");
    return rec;
  }),
};

function loadContent(conceptId: string): Promise<BilingualConcept | undefined> {
  const loader = CONTENT_LOADERS[conceptId];
  return loader ? loader() : Promise.resolve(undefined);
}

/* ---------- quiz loader (one chunk, below-fold in the overlay) ---------- */

function loadQuiz(conceptId: string): Promise<QuizQuestion[] | undefined> {
  return import("@/content/quizzes").then((m) => m.quizFor(conceptId));
}

/* ---------- the concept asset bundle + caching ---------- */

export interface ConceptAssets {
  conceptId: string;
  content: BilingualConcept;
  guided?: GuidedSceneEntry;
  ambient?: AmbientSceneEntry;
  quiz?: QuizQuestion[];
}

const assetCache = new Map<string, Promise<ConceptAssets>>();
const resolvedAssets = new Map<string, ConceptAssets>();
const resolvedLoops = new Map<string, React.ComponentType<AmbientSceneProps>>();

export function loadConceptAssets(conceptId: string): Promise<ConceptAssets> {
  const cached = assetCache.get(conceptId);
  if (cached) return cached;
  const p = Promise.all([
    loadContent(conceptId),
    loadGuidedScene(conceptId),
    loadAmbientScene(conceptId),
    loadQuiz(conceptId),
  ]).then(([content, guided, ambient, quiz]) => {
    if (!content) throw new Error(`no content model for ${conceptId}`);
    const assets: ConceptAssets = { conceptId, content, guided, ambient, quiz };
    resolvedAssets.set(conceptId, assets);
    if (ambient) resolvedLoops.set(conceptId, ambient.Loop);
    return assets;
  });
  assetCache.set(conceptId, p);
  /* allow retry after a transient chunk failure */
  p.catch(() => assetCache.delete(conceptId));
  return p;
}

export function prefetchConceptAssets(conceptId: string): void {
  if (!CONCEPT_SEEDS[conceptId] || assetCache.has(conceptId)) return;
  void loadConceptAssets(conceptId).catch(() => {});
}

/* ---------- React hooks ---------- */

export function useConceptAssets(conceptId: string): ConceptAssets | undefined {
  const [state, setState] = useState<{ id: string; assets?: ConceptAssets }>(() => ({
    id: conceptId,
    assets: resolvedAssets.get(conceptId),
  }));
  /* render-time adjustment on concept switch (platform law: never
     setState-in-effect for props-derived state) */
  if (state.id !== conceptId) {
    setState({ id: conceptId, assets: resolvedAssets.get(conceptId) });
  }
  useEffect(() => {
    let alive = true;
    loadConceptAssets(conceptId)
      .then((a) => {
        if (alive) setState({ id: conceptId, assets: a });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [conceptId]);
  return state.assets;
}

/* ---------- ambient loops as stable lazy components ---------- */

function EmptyLoop(): null {
  return null;
}

const LAZY_LOOPS: Record<string, React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>>> = {};
for (const id of Object.keys(AMBIENT_LOADERS)) {
  LAZY_LOOPS[id] = React.lazy(() =>
    loadAmbientScene(id).then((entry) => ({
      default: (entry?.Loop ?? EmptyLoop) as React.ComponentType<AmbientSceneProps>,
    }))
  );
}
/* fallback module ambients for concepts without a bespoke loop */
for (const moduleId of Object.keys(AMBIENT_FALLBACK)) {
  const lazy = React.lazy(() =>
    AMBIENT_FALLBACK[moduleId]().then((entry) => ({
      default: (entry.Loop ?? EmptyLoop) as React.ComponentType<AmbientSceneProps>,
    }))
  );
  for (const id of Object.keys(CONCEPT_SEEDS)) {
    if (!LAZY_LOOPS[id] && moduleOfConcept(id)?.id === moduleId) LAZY_LOOPS[id] = lazy;
  }
}

/** Module-level stable lookup — every lazy wrapper is created exactly once
 *  at import time, so loop identity (and SMIL clock) survives re-renders. */
export function getLazyAmbientLoop(conceptId: string): React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>> {
  return LAZY_LOOPS[conceptId] ?? React.lazy(() => Promise.resolve({ default: EmptyLoop }));
}
