"use client";

/* ============================================================
   M08.4 / M12.3 — Scene registries
   SCENE_REGISTRY: conceptId → guided scene (+ bilingual labels)
   AMBIENT_REGISTRY: conceptId → ambient loop
   Flagship concepts carry bespoke scenes; every other concept
   renders the module's storyboard scene (honest blueprint card)
   so all 45 open end-to-end today.
   ============================================================ */

import React from "react";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { BilingualConcept } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { moduleOfConcept } from "@/content/modules";

/* ---------- guided scene contract ---------- */

export interface GuidedSceneProps<L = Record<string, string>> {
  step: number;
  /** 0–1 progress within the current step (continuous motion) */
  stepT?: number;
  labels: L;
  /** current step title + narration (storyboard scenes render them) */
  stepTitle?: string;
  narration?: string;
}

export interface AmbientSceneProps {
  labels?: Record<string, string>;
  /** platform language — loops localize their teaching prose with it */
  lang?: "ar" | "en";
}

export interface GuidedSceneEntry {
  /** scene erased to the any-props runtime contract (single `as` at the
      guided() boundary — the typed constructor is what proves the match) */
  Scene: React.ComponentType<GuidedSceneProps<any>>;
  /** bilingual labels tree, stored honest: the narrowing happens ONLY
      inside guided(), where L is checked against the scene's own props */
  labels: Record<Lang, unknown>;
  /** bespoke animated scene (vs storyboard fallback) */
  bespoke: boolean;
}

export interface AmbientSceneEntry {
  Loop: React.ComponentType<AmbientSceneProps>;
  /** bilingual one-line description naming the loop's elements */
  desc: Record<Lang, string>;
  bespoke: boolean;
}

/* ---------- flagship guided scene: ip-address ---------- */
import { IpAddressScene } from "./networking/ip-address-scene";

/* ---------- flagship guided scene: dns ---------- */
import { DnsScene } from "./networking/dns-scene";

/* ---------- flagship guided scene: tcp-udp ---------- */
import { TcpUdpScene } from "./networking/tcp-udp-scene";

/* ---------- bespoke guided scene: ports ---------- */
import { PortsScene } from "./networking/ports-scene";
import { PORTS_SCENE_LABELS } from "./networking/ports-labels";

/* ---------- bespoke guided scene: mac-address ---------- */
import { MacAddressScene } from "./networking/mac-address-scene";
import { MAC_ADDRESS_SCENE_LABELS } from "./networking/mac-address-labels";

/* ---------- bespoke guided scene: packets ---------- */
import { PacketsScene } from "./networking/packets-scene";
import { PACKETS_SCENE_LABELS } from "./networking/packets-labels";

/* ---------- bespoke guided scene: nat ---------- */
import { NatScene } from "./networking/nat-scene";
import { NAT_SCENE_LABELS } from "./networking/nat-labels";

/* ---------- bespoke guided scene: dhcp ---------- */
import { DhcpScene } from "./networking/dhcp-scene";
import { DHCP_SCENE_LABELS } from "./networking/dhcp-labels";

/* ---------- bespoke guided scene: osi ---------- */
import { OsiScene } from "./networking/osi-scene";
import { OSI_SCENE_LABELS } from "./networking/osi-labels";

/* ---------- bespoke guided scene: subnetting ---------- */
import { SubnettingScene } from "./networking/subnetting-scene";
import { SUBNETTING_SCENE_LABELS } from "./networking/subnetting-labels";

/* ---------- bespoke guided scene: router-switch ---------- */
import { RouterSwitchScene } from "./networking/router-switch-scene";
import { ROUTER_SWITCH_SCENE_LABELS } from "./networking/router-switch-labels";

/* ---------- bespoke guided scene: http-https ---------- */
import { HttpHttpsScene } from "./networking/http-https-scene";
import { HTTP_HTTPS_SCENE_LABELS } from "./networking/http-https-labels";

/* ---------- bespoke guided scene: tls ---------- */
import { TlsScene } from "./networking/tls-scene";
import { TLS_SCENE_LABELS } from "./networking/tls-labels";

/* ---------- bespoke guided scene: firewall ---------- */
import { FirewallScene } from "./networking/firewall-scene";
import { FIREWALL_SCENE_LABELS } from "./networking/firewall-labels";

/* ---------- bespoke guided scene: vpn ---------- */
import { VpnScene } from "./networking/vpn-scene";
import { VPN_SCENE_LABELS } from "./networking/vpn-labels";

/* ---------- bespoke guided scene: rb-laws ---------- */
import { RbLawsScene } from "./robotics/rb-laws-scene";
import { RB_LAWS_SCENE_LABELS } from "./robotics/rb-laws-labels";

/* ---------- bespoke guided scene: rb-timeline ---------- */
import { RbTimelineScene } from "./robotics/rb-timeline-scene";
import { RB_TIMELINE_SCENE_LABELS } from "./robotics/rb-timeline-labels";

/* ---------- bespoke guided scene: rb-service ---------- */
import { RbServiceScene } from "./robotics/rb-service-scene";
import { RB_SERVICE_SCENE_LABELS } from "./robotics/rb-service-labels";

/* ---------- bespoke guided scene: rb-questions ---------- */
import { RbQuestionsScene } from "./robotics/rb-questions-scene";
import { RB_QUESTIONS_SCENE_LABELS } from "./robotics/rb-questions-labels";

/* ---------- bespoke guided scene: rb-see-think-act ---------- */
import { RbSeeThinkActScene } from "./robotics/rb-see-think-act-scene";
import { RB_SEE_THINK_ACT_SCENE_LABELS } from "./robotics/rb-see-think-act-labels";

/* ---------- bespoke guided scene: rb-perception ---------- */
import { RbPerceptionScene } from "./robotics/rb-perception-scene";
import { RB_PERCEPTION_SCENE_LABELS } from "./robotics/rb-perception-labels";

/* ---------- bespoke guided scene: rb-localization ---------- */
import { RbLocalizationScene } from "./robotics/rb-localization-scene";
import { RB_LOCALIZATION_SCENE_LABELS } from "./robotics/rb-localization-labels";

/* ---------- bespoke guided scene: rb-cognition ---------- */
import { RbCognitionScene } from "./robotics/rb-cognition-scene";
import { RB_COGNITION_SCENE_LABELS } from "./robotics/rb-cognition-labels";

/* ---------- bespoke guided scene: rb-middleware ---------- */
import { RbMiddlewareScene } from "./robotics/rb-middleware-scene";
import { RB_MIDDLEWARE_SCENE_LABELS } from "./robotics/rb-middleware-labels";

/* ---------- bespoke guided scene: rb-distributed ---------- */
import { RbDistributedScene } from "./robotics/rb-distributed-scene";
import { RB_DISTRIBUTED_SCENE_LABELS } from "./robotics/rb-distributed-labels";

/* ---------- bespoke guided scene: rb-transparency ---------- */
import { RbTransparencyScene } from "./robotics/rb-transparency-scene";
import { RB_TRANSPARENCY_SCENE_LABELS } from "./robotics/rb-transparency-labels";

/* ---------- bespoke guided scene: rb-scaling ---------- */
import { RbScalingScene } from "./robotics/rb-scaling-scene";
import { RB_SCALING_SCENE_LABELS } from "./robotics/rb-scaling-labels";

/* ---------- bespoke guided scene: rb-architectures ---------- */
import { RbArchitecturesScene } from "./robotics/rb-architectures-scene";
import { RB_ARCHITECTURES_SCENE_LABELS } from "./robotics/rb-architectures-labels";

/* ---------- flagship guided scene: rb-origins ---------- */
import { RbOriginsScene } from "./robotics/rb-origins-scene";

/* ---------- flagship guided scene: rb-industrial ---------- */
import { RbIndustrialScene } from "./robotics/rb-industrial-scene";

/* ---------- bespoke guided scene: py-types ---------- */
import { PyTypesScene } from "./python/py-types-scene";
import { PY_TYPES_SCENE_LABELS } from "./python/py-types-labels";

/* ---------- bespoke guided scene: py-operators ---------- */
import { PyOperatorsScene } from "./python/py-operators-scene";
import { PY_OPERATORS_SCENE_LABELS } from "./python/py-operators-labels";

/* ---------- bespoke guided scene: py-conditions ---------- */
import { PyConditionsScene } from "./python/py-conditions-scene";
import { PY_CONDITIONS_SCENE_LABELS } from "./python/py-conditions-labels";

/* ---------- bespoke guided scene: py-loops ---------- */
import { PyLoopsScene } from "./python/py-loops-scene";
import { PY_LOOPS_SCENE_LABELS } from "./python/py-loops-labels";

/* ---------- bespoke guided scene: py-functions ---------- */
import { PyFunctionsScene } from "./python/py-functions-scene";
import { PY_FUNCTIONS_SCENE_LABELS } from "./python/py-functions-labels";

/* ---------- bespoke guided scene: py-lists ---------- */
import { PyListsScene } from "./python/py-lists-scene";
import { PY_LISTS_SCENE_LABELS } from "./python/py-lists-labels";

/* ---------- bespoke guided scene: py-dicts ---------- */
import { PyDictsScene } from "./python/py-dicts-scene";
import { PY_DICTS_SCENE_LABELS } from "./python/py-dicts-labels";

/* ---------- bespoke guided scene: py-sets ---------- */
import { PySetsScene } from "./python/py-sets-scene";
import { PY_SETS_SCENE_LABELS } from "./python/py-sets-labels";

/* ---------- bespoke guided scene: py-tuples ---------- */
import { PyTuplesScene } from "./python/py-tuples-scene";
import { PY_TUPLES_SCENE_LABELS } from "./python/py-tuples-labels";

/* ---------- bespoke guided scene: py-oop ---------- */
import { PyOopScene } from "./python/py-oop-scene";
import { PY_OOP_SCENE_LABELS } from "./python/py-oop-labels";

/* ---------- bespoke guided scene: py-modules ---------- */
import { PyModulesScene } from "./python/py-modules-scene";
import { PY_MODULES_SCENE_LABELS } from "./python/py-modules-labels";

/* ---------- bespoke guided scene: py-files ---------- */
import { PyFilesScene } from "./python/py-files-scene";
import { PY_FILES_SCENE_LABELS } from "./python/py-files-labels";

/* ---------- bespoke guided scene: py-exceptions ---------- */
import { PyExceptionsScene } from "./python/py-exceptions-scene";
import { PY_EXCEPTIONS_SCENE_LABELS } from "./python/py-exceptions-labels";

/* ---------- flagship guided scene: py-variables ---------- */
import { PyVariablesScene } from "./python/py-variables-scene";

/* ---------- flagship guided scenes: drones ---------- */
import { DrQuadDynamicsScene, DR_QUAD_DYNAMICS_SCENE_LABELS } from "./drones/dr-quad-dynamics-scene";
import { DrFourForcesScene, DR_FOUR_FORCES_SCENE_LABELS } from "./drones/dr-four-forces-scene";
import { DrSkyConditionsScene, DR_SKY_CONDITIONS_SCENE_LABELS } from "./drones/dr-sky-conditions-scene";
import { DrBrushlessScene, DR_BRUSHLESS_SCENE_LABELS } from "./drones/dr-brushless-scene";
import { DrEscPwmScene, DR_ESC_PWM_SCENE_LABELS } from "./drones/dr-esc-pwm-scene";
import { DrPropulsionChoiceScene, DR_PROPULSION_CHOICE_SCENE_LABELS } from "./drones/dr-propulsion-choice-scene";
import { DrBatteryScene, DR_BATTERY_SCENE_LABELS } from "./drones/dr-battery-scene";
import { DrFlightTimeScene, DR_FLIGHT_TIME_SCENE_LABELS } from "./drones/dr-flight-time-scene";
import { DrPowerGridScene, DR_POWER_GRID_SCENE_LABELS } from "./drones/dr-power-grid-scene";
import { DrFlightControllerScene, DR_FLIGHT_CONTROLLER_SCENE_LABELS } from "./drones/dr-flight-controller-scene";
import { DrRcChainScene, DR_RC_CHAIN_SCENE_LABELS } from "./drones/dr-rc-chain-scene";
import { DrControlModesScene, DR_CONTROL_MODES_SCENE_LABELS } from "./drones/dr-control-modes-scene";
import { DrRadioLinkScene, DR_RADIO_LINK_SCENE_LABELS } from "./drones/dr-radio-link-scene";
import { DrGcsScene, DR_GCS_SCENE_LABELS } from "./drones/dr-gcs-scene";
import { DrAnatomyScene, DR_ANATOMY_SCENE_LABELS } from "./drones/dr-anatomy-scene";
import { DrTypesScene, DR_TYPES_SCENE_LABELS } from "./drones/dr-types-scene";
import { DrBuildToFlyScene, DR_BUILD_TO_FLY_SCENE_LABELS } from "./drones/dr-build-to-fly-scene";

/* ---------- module storyboard scenes (fallback) ---------- */
import { NetworkingStory, NETWORKING_STORY_LABELS } from "./storyboards";
import { RoboticsStory, ROBOTICS_STORY_LABELS } from "./storyboards";
import { PythonStory, PYTHON_STORY_LABELS } from "./storyboards";
import { DronesStory, DRONES_STORY_LABELS } from "./storyboards";

/* ---------- ambient loops ---------- */
import { IpAddressLoop } from "./ambient/networking/ip-address-loop";
import { DnsLoop } from "./ambient/networking/dns-loop";
import { TcpUdpLoop } from "./ambient/networking/tcp-udp-loop";
import { PortsLoop } from "./ambient/networking/ports-loop";
import { MacAddressLoop } from "./ambient/networking/mac-address-loop";
import { PacketsLoop } from "./ambient/networking/packets-loop";
import { NatLoop } from "./ambient/networking/nat-loop";
import { DhcpLoop } from "./ambient/networking/dhcp-loop";
import { OsiLoop } from "./ambient/networking/osi-loop";
import { SubnettingLoop } from "./ambient/networking/subnetting-loop";
import { RouterSwitchLoop } from "./ambient/networking/router-switch-loop";
import { HttpHttpsLoop } from "./ambient/networking/http-https-loop";
import { TlsLoop } from "./ambient/networking/tls-loop";
import { FirewallLoop } from "./ambient/networking/firewall-loop";
import { VpnLoop } from "./ambient/networking/vpn-loop";
import { RbOriginsLoop } from "./ambient/robotics/rb-origins-loop";
import { RbLawsLoop } from "./ambient/robotics/rb-laws-loop";
import { RbTimelineLoop } from "./ambient/robotics/rb-timeline-loop";
import { RbServiceLoop } from "./ambient/robotics/rb-service-loop";
import { RbQuestionsLoop } from "./ambient/robotics/rb-questions-loop";
import { RbSeeThinkActLoop } from "./ambient/robotics/rb-see-think-act-loop";
import { RbPerceptionLoop } from "./ambient/robotics/rb-perception-loop";
import { RbLocalizationLoop } from "./ambient/robotics/rb-localization-loop";
import { RbCognitionLoop } from "./ambient/robotics/rb-cognition-loop";
import { RbMiddlewareLoop } from "./ambient/robotics/rb-middleware-loop";
import { RbDistributedLoop } from "./ambient/robotics/rb-distributed-loop";
import { RbTransparencyLoop } from "./ambient/robotics/rb-transparency-loop";
import { RbScalingLoop } from "./ambient/robotics/rb-scaling-loop";
import { RbArchitecturesLoop } from "./ambient/robotics/rb-architectures-loop";
import { RbIndustrialLoop } from "./ambient/robotics/rb-industrial-loop";
import { PyVariablesLoop } from "./ambient/python/py-variables-loop";
import { PyTypesLoop } from "./ambient/python/py-types-loop";
import { PyOperatorsLoop } from "./ambient/python/py-operators-loop";
import { PyConditionsLoop } from "./ambient/python/py-conditions-loop";
import { PyLoopsLoop } from "./ambient/python/py-loops-loop";
import { PyFunctionsLoop } from "./ambient/python/py-functions-loop";
import { PyListsLoop } from "./ambient/python/py-lists-loop";
import { PyDictsLoop } from "./ambient/python/py-dicts-loop";
import { PySetsLoop } from "./ambient/python/py-sets-loop";
import { PyTuplesLoop } from "./ambient/python/py-tuples-loop";
import { PyOopLoop } from "./ambient/python/py-oop-loop";
import { PyModulesLoop } from "./ambient/python/py-modules-loop";
import { PyFilesLoop } from "./ambient/python/py-files-loop";
import { PyExceptionsLoop } from "./ambient/python/py-exceptions-loop";
import { DrQuadDynamicsLoop } from "./ambient/drones/dr-quad-dynamics-loop";
import { DrFourForcesLoop } from "./ambient/drones/dr-four-forces-loop";
import { DrSkyConditionsLoop } from "./ambient/drones/dr-sky-conditions-loop";
import { DrBrushlessLoop } from "./ambient/drones/dr-brushless-loop";
import { DrEscPwmLoop } from "./ambient/drones/dr-esc-pwm-loop";
import { DrPropulsionChoiceLoop } from "./ambient/drones/dr-propulsion-choice-loop";
import { DrBatteryLoop } from "./ambient/drones/dr-battery-loop";
import { DrFlightTimeLoop } from "./ambient/drones/dr-flight-time-loop";
import { DrPowerGridLoop } from "./ambient/drones/dr-power-grid-loop";
import { DrFlightControllerLoop } from "./ambient/drones/dr-flight-controller-loop";
import { DrRcChainLoop } from "./ambient/drones/dr-rc-chain-loop";
import { DrControlModesLoop } from "./ambient/drones/dr-control-modes-loop";
import { DrRadioLinkLoop } from "./ambient/drones/dr-radio-link-loop";
import { DrGcsLoop } from "./ambient/drones/dr-gcs-loop";
import { DrAnatomyLoop } from "./ambient/drones/dr-anatomy-loop";
import { DrTypesLoop } from "./ambient/drones/dr-types-loop";
import { DrBuildToFlyLoop } from "./ambient/drones/dr-build-to-fly-loop";
import { NetworkingAmbient } from "./ambient/module-ambient";
import { RoboticsAmbient } from "./ambient/module-ambient";
import { PythonAmbient } from "./ambient/module-ambient";
import { DronesAmbient } from "./ambient/module-ambient";

/**
 * Q5.2 (ADR-0015) — the typed constructor for guided entries.
 * L is inferred from BOTH the scene's props and its labels tree, so a
 * key missing or mismatched on either side fails HERE at compile time.
 * Scene erases contravariantly (single `as`); labels upcast to unknown
 * with no assertion at all.
 */
function guided<L>(
  Scene: React.ComponentType<GuidedSceneProps<L>>,
  labels: Record<Lang, L>,
  bespoke = true,
): GuidedSceneEntry {
  return { Scene: Scene as React.ComponentType<GuidedSceneProps<any>>, labels, bespoke };
}

const GUIDED: Record<string, GuidedSceneEntry> = {
  "ip-address": guided(IpAddressScene, IP_ADDRESS_SCENE_LABELS),
  dns: guided(DnsScene, DNS_SCENE_LABELS),
  "tcp-udp": guided(TcpUdpScene, TCP_UDP_SCENE_LABELS),
  "rb-origins": guided(RbOriginsScene, RB_ORIGINS_SCENE_LABELS),
  "rb-industrial": guided(RbIndustrialScene, RB_INDUSTRIAL_SCENE_LABELS),
  "py-variables": guided(PyVariablesScene, PY_VARIABLES_SCENE_LABELS),
  "py-types": guided(PyTypesScene, PY_TYPES_SCENE_LABELS),
  "py-operators": guided(PyOperatorsScene, PY_OPERATORS_SCENE_LABELS),
  "py-conditions": guided(PyConditionsScene, PY_CONDITIONS_SCENE_LABELS),
  "py-loops": guided(PyLoopsScene, PY_LOOPS_SCENE_LABELS),
  "py-functions": guided(PyFunctionsScene, PY_FUNCTIONS_SCENE_LABELS),
  "py-lists": guided(PyListsScene, PY_LISTS_SCENE_LABELS),
  "py-dicts": guided(PyDictsScene, PY_DICTS_SCENE_LABELS),
  "py-sets": guided(PySetsScene, PY_SETS_SCENE_LABELS),
  "py-tuples": guided(PyTuplesScene, PY_TUPLES_SCENE_LABELS),
  "py-oop": guided(PyOopScene, PY_OOP_SCENE_LABELS),
  "py-modules": guided(PyModulesScene, PY_MODULES_SCENE_LABELS),
  "py-files": guided(PyFilesScene, PY_FILES_SCENE_LABELS),
  "py-exceptions": guided(PyExceptionsScene, PY_EXCEPTIONS_SCENE_LABELS),
  "rb-laws": guided(RbLawsScene, RB_LAWS_SCENE_LABELS),
  "rb-timeline": guided(RbTimelineScene, RB_TIMELINE_SCENE_LABELS),
  "rb-service": guided(RbServiceScene, RB_SERVICE_SCENE_LABELS),
  "rb-questions": guided(RbQuestionsScene, RB_QUESTIONS_SCENE_LABELS),
  "rb-see-think-act": guided(RbSeeThinkActScene, RB_SEE_THINK_ACT_SCENE_LABELS),
  "rb-perception": guided(RbPerceptionScene, RB_PERCEPTION_SCENE_LABELS),
  "rb-localization": guided(RbLocalizationScene, RB_LOCALIZATION_SCENE_LABELS),
  "rb-cognition": guided(RbCognitionScene, RB_COGNITION_SCENE_LABELS),
  "rb-middleware": guided(RbMiddlewareScene, RB_MIDDLEWARE_SCENE_LABELS),
  "rb-distributed": guided(RbDistributedScene, RB_DISTRIBUTED_SCENE_LABELS),
  "rb-transparency": guided(RbTransparencyScene, RB_TRANSPARENCY_SCENE_LABELS),
  "rb-scaling": guided(RbScalingScene, RB_SCALING_SCENE_LABELS),
  "rb-architectures": guided(RbArchitecturesScene, RB_ARCHITECTURES_SCENE_LABELS),
  ports: guided(PortsScene, PORTS_SCENE_LABELS),
  "mac-address": guided(MacAddressScene, MAC_ADDRESS_SCENE_LABELS),
  packets: guided(PacketsScene, PACKETS_SCENE_LABELS),
  nat: guided(NatScene, NAT_SCENE_LABELS),
  dhcp: guided(DhcpScene, DHCP_SCENE_LABELS),
  osi: guided(OsiScene, OSI_SCENE_LABELS),
  subnetting: guided(SubnettingScene, SUBNETTING_SCENE_LABELS),
  "router-switch": guided(RouterSwitchScene, ROUTER_SWITCH_SCENE_LABELS),
  "http-https": guided(HttpHttpsScene, HTTP_HTTPS_SCENE_LABELS),
  tls: guided(TlsScene, TLS_SCENE_LABELS),
  firewall: guided(FirewallScene, FIREWALL_SCENE_LABELS),
  vpn: guided(VpnScene, VPN_SCENE_LABELS),
  "dr-anatomy": guided(DrAnatomyScene, DR_ANATOMY_SCENE_LABELS),
  "dr-types": guided(DrTypesScene, DR_TYPES_SCENE_LABELS),
  "dr-quad-dynamics": guided(DrQuadDynamicsScene, DR_QUAD_DYNAMICS_SCENE_LABELS),
  "dr-four-forces": guided(DrFourForcesScene, DR_FOUR_FORCES_SCENE_LABELS),
  "dr-sky-conditions": guided(DrSkyConditionsScene, DR_SKY_CONDITIONS_SCENE_LABELS),
  "dr-brushless": guided(DrBrushlessScene, DR_BRUSHLESS_SCENE_LABELS),
  "dr-esc-pwm": guided(DrEscPwmScene, DR_ESC_PWM_SCENE_LABELS),
  "dr-propulsion-choice": guided(DrPropulsionChoiceScene, DR_PROPULSION_CHOICE_SCENE_LABELS),
  "dr-battery": guided(DrBatteryScene, DR_BATTERY_SCENE_LABELS),
  "dr-flight-time": guided(DrFlightTimeScene, DR_FLIGHT_TIME_SCENE_LABELS),
  "dr-power-grid": guided(DrPowerGridScene, DR_POWER_GRID_SCENE_LABELS),
  "dr-flight-controller": guided(DrFlightControllerScene, DR_FLIGHT_CONTROLLER_SCENE_LABELS),
  "dr-rc-chain": guided(DrRcChainScene, DR_RC_CHAIN_SCENE_LABELS),
  "dr-control-modes": guided(DrControlModesScene, DR_CONTROL_MODES_SCENE_LABELS),
  "dr-radio-link": guided(DrRadioLinkScene, DR_RADIO_LINK_SCENE_LABELS),
  "dr-gcs": guided(DrGcsScene, DR_GCS_SCENE_LABELS),
  "dr-build-to-fly": guided(DrBuildToFlyScene, DR_BUILD_TO_FLY_SCENE_LABELS),
};

const AMBIENT: Record<string, AmbientSceneEntry> = {
  "ip-address": {
    Loop: IpAddressLoop,
    desc: DESC_IP_ADDRESS,
    bespoke: true,
  },
  dns: {
    Loop: DnsLoop,
    desc: DESC_DNS,
    bespoke: true,
  },
  "tcp-udp": {
    Loop: TcpUdpLoop,
    desc: DESC_TCP_UDP,
    bespoke: true,
  },
  "rb-origins": {
    Loop: RbOriginsLoop,
    desc: DESC_RB_ORIGINS,
    bespoke: true,
  },
  "rb-industrial": {
    Loop: RbIndustrialLoop,
    desc: DESC_RB_INDUSTRIAL,
    bespoke: true,
  },
  "py-variables": {
    Loop: PyVariablesLoop,
    desc: DESC_PY_VARIABLES,
    bespoke: true,
  },
  "py-types": {
    Loop: PyTypesLoop,
    desc: PY_TYPES_LOOP_LABELS,
    bespoke: true,
  },
  "py-operators": {
    Loop: PyOperatorsLoop,
    desc: PY_OPERATORS_LOOP_LABELS,
    bespoke: true,
  },
  "py-conditions": {
    Loop: PyConditionsLoop,
    desc: PY_CONDITIONS_LOOP_LABELS,
    bespoke: true,
  },
  "py-loops": {
    Loop: PyLoopsLoop,
    desc: PY_LOOPS_LOOP_LABELS,
    bespoke: true,
  },
  "py-functions": {
    Loop: PyFunctionsLoop,
    desc: PY_FUNCTIONS_LOOP_LABELS,
    bespoke: true,
  },
  "py-lists": {
    Loop: PyListsLoop,
    desc: PY_LISTS_LOOP_LABELS,
    bespoke: true,
  },
  "py-dicts": {
    Loop: PyDictsLoop,
    desc: PY_DICTS_LOOP_LABELS,
    bespoke: true,
  },
  "py-sets": {
    Loop: PySetsLoop,
    desc: PY_SETS_LOOP_LABELS,
    bespoke: true,
  },
  "py-tuples": {
    Loop: PyTuplesLoop,
    desc: PY_TUPLES_LOOP_LABELS,
    bespoke: true,
  },
  "py-oop": {
    Loop: PyOopLoop,
    desc: PY_OOP_LOOP_LABELS,
    bespoke: true,
  },
  "py-modules": {
    Loop: PyModulesLoop,
    desc: PY_MODULES_LOOP_LABELS,
    bespoke: true,
  },
  "py-files": {
    Loop: PyFilesLoop,
    desc: PY_FILES_LOOP_LABELS,
    bespoke: true,
  },
  "py-exceptions": {
    Loop: PyExceptionsLoop,
    desc: PY_EXCEPTIONS_LOOP_LABELS,
    bespoke: true,
  },
  "dr-anatomy": {
    Loop: DrAnatomyLoop,
    desc: DESC_DR_ANATOMY,
    bespoke: true,
  },
  "dr-types": {
    Loop: DrTypesLoop,
    desc: DESC_DR_TYPES,
    bespoke: true,
  },
  "dr-quad-dynamics": {
    Loop: DrQuadDynamicsLoop,
    desc: DESC_DR_QUAD_DYNAMICS,
    bespoke: true,
  },
  "dr-four-forces": {
    Loop: DrFourForcesLoop,
    desc: DESC_DR_FOUR_FORCES,
    bespoke: true,
  },
  "dr-sky-conditions": {
    Loop: DrSkyConditionsLoop,
    desc: DESC_DR_SKY_CONDITIONS,
    bespoke: true,
  },
  "dr-brushless": {
    Loop: DrBrushlessLoop,
    desc: DESC_DR_BRUSHLESS,
    bespoke: true,
  },
  "dr-esc-pwm": {
    Loop: DrEscPwmLoop,
    desc: DESC_DR_ESC_PWM,
    bespoke: true,
  },
  "dr-propulsion-choice": {
    Loop: DrPropulsionChoiceLoop,
    desc: DESC_DR_PROPULSION_CHOICE,
    bespoke: true,
  },
  "dr-battery": {
    Loop: DrBatteryLoop,
    desc: DESC_DR_BATTERY,
    bespoke: true,
  },
  "dr-flight-time": {
    Loop: DrFlightTimeLoop,
    desc: DESC_DR_FLIGHT_TIME,
    bespoke: true,
  },
  "dr-power-grid": {
    Loop: DrPowerGridLoop,
    desc: DESC_DR_POWER_GRID,
    bespoke: true,
  },
  "dr-flight-controller": {
    Loop: DrFlightControllerLoop,
    desc: DESC_DR_FLIGHT_CONTROLLER,
    bespoke: true,
  },
  "dr-rc-chain": {
    Loop: DrRcChainLoop,
    desc: DESC_DR_RC_CHAIN,
    bespoke: true,
  },
  "dr-control-modes": {
    Loop: DrControlModesLoop,
    desc: DESC_DR_CONTROL_MODES,
    bespoke: true,
  },
  "dr-radio-link": {
    Loop: DrRadioLinkLoop,
    desc: DESC_DR_RADIO_LINK,
    bespoke: true,
  },
  "dr-gcs": {
    Loop: DrGcsLoop,
    desc: DESC_DR_GCS,
    bespoke: true,
  },
  "dr-build-to-fly": {
    Loop: DrBuildToFlyLoop,
    desc: DESC_DR_BUILD_TO_FLY,
    bespoke: true,
  },
  "rb-laws": {
    Loop: RbLawsLoop,
    desc: RB_LAWS_LOOP_LABELS,
    bespoke: true,
  },
  "rb-timeline": {
    Loop: RbTimelineLoop,
    desc: RB_TIMELINE_LOOP_LABELS,
    bespoke: true,
  },
  "rb-service": {
    Loop: RbServiceLoop,
    desc: RB_SERVICE_LOOP_LABELS,
    bespoke: true,
  },
  "rb-questions": {
    Loop: RbQuestionsLoop,
    desc: RB_QUESTIONS_LOOP_LABELS,
    bespoke: true,
  },
  "rb-see-think-act": {
    Loop: RbSeeThinkActLoop,
    desc: RB_SEE_THINK_ACT_LOOP_LABELS,
    bespoke: true,
  },
  "rb-perception": {
    Loop: RbPerceptionLoop,
    desc: RB_PERCEPTION_LOOP_LABELS,
    bespoke: true,
  },
  "rb-localization": {
    Loop: RbLocalizationLoop,
    desc: RB_LOCALIZATION_LOOP_LABELS,
    bespoke: true,
  },
  "rb-cognition": {
    Loop: RbCognitionLoop,
    desc: RB_COGNITION_LOOP_LABELS,
    bespoke: true,
  },
  "rb-middleware": {
    Loop: RbMiddlewareLoop,
    desc: RB_MIDDLEWARE_LOOP_LABELS,
    bespoke: true,
  },
  "rb-distributed": {
    Loop: RbDistributedLoop,
    desc: RB_DISTRIBUTED_LOOP_LABELS,
    bespoke: true,
  },
  "rb-transparency": {
    Loop: RbTransparencyLoop,
    desc: RB_TRANSPARENCY_LOOP_LABELS,
    bespoke: true,
  },
  "rb-scaling": {
    Loop: RbScalingLoop,
    desc: RB_SCALING_LOOP_LABELS,
    bespoke: true,
  },
  "rb-architectures": {
    Loop: RbArchitecturesLoop,
    desc: RB_ARCHITECTURES_LOOP_LABELS,
    bespoke: true,
  },
  ports: {
    Loop: PortsLoop,
    desc: PORTS_LOOP_LABELS,
    bespoke: true,
  },
  "mac-address": {
    Loop: MacAddressLoop,
    desc: MAC_ADDRESS_LOOP_LABELS,
    bespoke: true,
  },
  packets: {
    Loop: PacketsLoop,
    desc: PACKETS_LOOP_LABELS,
    bespoke: true,
  },
  nat: {
    Loop: NatLoop,
    desc: NAT_LOOP_LABELS,
    bespoke: true,
  },
  dhcp: {
    Loop: DhcpLoop,
    desc: DHCP_LOOP_LABELS,
    bespoke: true,
  },
  osi: {
    Loop: OsiLoop,
    desc: OSI_LOOP_LABELS,
    bespoke: true,
  },
  subnetting: {
    Loop: SubnettingLoop,
    desc: SUBNETTING_LOOP_LABELS,
    bespoke: true,
  },
  "router-switch": {
    Loop: RouterSwitchLoop,
    desc: ROUTER_SWITCH_LOOP_LABELS,
    bespoke: true,
  },
  "http-https": {
    Loop: HttpHttpsLoop,
    desc: HTTP_HTTPS_LOOP_LABELS,
    bespoke: true,
  },
  tls: {
    Loop: TlsLoop,
    desc: TLS_LOOP_LABELS,
    bespoke: true,
  },
  firewall: {
    Loop: FirewallLoop,
    desc: FIREWALL_LOOP_LABELS,
    bespoke: true,
  },
  vpn: {
    Loop: VpnLoop,
    desc: VPN_LOOP_LABELS,
    bespoke: true,
  },
};

/* ---------- fallback storyboard + ambient per module ---------- */

function guidedEntryFor(conceptId: string): GuidedSceneEntry {
  if (GUIDED[conceptId]) return GUIDED[conceptId];
  const mod = moduleOfConcept(conceptId);
  if (mod?.id === "robotics") return guided(RoboticsStory, ROBOTICS_STORY_LABELS, false);
  if (mod?.id === "python") return guided(PythonStory, PYTHON_STORY_LABELS, false);
  if (mod?.id === "drones") return guided(DronesStory, DRONES_STORY_LABELS, false);
  return guided(NetworkingStory, NETWORKING_STORY_LABELS, false);
}

function ambientEntryFor(conceptId: string): AmbientSceneEntry {
  if (AMBIENT[conceptId]) return AMBIENT[conceptId];
  const mod = moduleOfConcept(conceptId);
  if (mod?.id === "robotics")
    return { Loop: RoboticsAmbient, desc: ROBOTICS_AMBIENT_LABELS, bespoke: false };
  if (mod?.id === "python")
    return { Loop: PythonAmbient, desc: PYTHON_AMBIENT_LABELS, bespoke: false };
  if (mod?.id === "drones")
    return { Loop: DronesAmbient, desc: DRONES_AMBIENT_LABELS, bespoke: false };
  return { Loop: NetworkingAmbient, desc: NETWORKING_AMBIENT_LABELS, bespoke: false };
}

/* ---------- public registries (complete over all 45) ---------- */

export function getGuidedScene(conceptId: string): GuidedSceneEntry | undefined {
  if (!CONCEPT_SEEDS[conceptId]) return undefined;
  return guidedEntryFor(conceptId);
}

export function getAmbientScene(conceptId: string): AmbientSceneEntry | undefined {
  if (!CONCEPT_SEEDS[conceptId]) return undefined;
  return ambientEntryFor(conceptId);
}

export function isBespoke(conceptId: string): boolean {
  return Boolean(GUIDED[conceptId]?.bespoke);
}

/* ---------- content records registry ---------- */

import { ipAddress } from "@/content/networking/ip-address";
import { dns } from "@/content/networking/dns";
import { tcpUdp } from "@/content/networking/tcp-udp";
import { ports } from "@/content/networking/ports";
import { macAddress } from "@/content/networking/mac-address";
import { packets } from "@/content/networking/packets";
import { nat } from "@/content/networking/nat";
import { dhcp } from "@/content/networking/dhcp";
import { osi } from "@/content/networking/osi";
import { subnetting } from "@/content/networking/subnetting";
import { routerSwitch } from "@/content/networking/router-switch";
import { httpHttps } from "@/content/networking/http-https";
import { tls } from "@/content/networking/tls";
import { firewall } from "@/content/networking/firewall";
import { vpn } from "@/content/networking/vpn";
import { rbOrigins } from "@/content/robotics/rb-origins";
import { rbIndustrial } from "@/content/robotics/rb-industrial";
import { rbLaws } from "@/content/robotics/rb-laws";
import { rbTimeline } from "@/content/robotics/rb-timeline";
import { rbService } from "@/content/robotics/rb-service";
import { rbQuestions } from "@/content/robotics/rb-questions";
import { rbSeeThinkAct } from "@/content/robotics/rb-see-think-act";
import { rbPerception } from "@/content/robotics/rb-perception";
import { rbLocalization } from "@/content/robotics/rb-localization";
import { rbCognition } from "@/content/robotics/rb-cognition";
import { rbMiddleware } from "@/content/robotics/rb-middleware";
import { rbDistributed } from "@/content/robotics/rb-distributed";
import { rbTransparency } from "@/content/robotics/rb-transparency";
import { rbScaling } from "@/content/robotics/rb-scaling";
import { rbArchitectures } from "@/content/robotics/rb-architectures";
import { pyVariables } from "@/content/python/py-variables";
import { pyTypes } from "@/content/python/py-types";
import { pyOperators } from "@/content/python/py-operators";
import { pyConditions } from "@/content/python/py-conditions";
import { pyLoops } from "@/content/python/py-loops";
import { pyFunctions } from "@/content/python/py-functions";
import { pyLists } from "@/content/python/py-lists";
import { pyDicts } from "@/content/python/py-dicts";
import { pySets } from "@/content/python/py-sets";
import { pyTuples } from "@/content/python/py-tuples";
import { pyOop } from "@/content/python/py-oop";
import { pyModules } from "@/content/python/py-modules";
import { pyFiles } from "@/content/python/py-files";
import { pyExceptions } from "@/content/python/py-exceptions";
import { pyLibraries } from "@/content/python/py-libraries";
import { drAnatomy } from "@/content/drones/dr-anatomy";
import { drTypes } from "@/content/drones/dr-types";
import { drQuadDynamics } from "@/content/drones/dr-quad-dynamics";
import { drFourForces } from "@/content/drones/dr-four-forces";
import { drSkyConditions } from "@/content/drones/dr-sky-conditions";
import { drBrushless } from "@/content/drones/dr-brushless";
import { drEscPwm } from "@/content/drones/dr-esc-pwm";
import { drPropulsionChoice } from "@/content/drones/dr-propulsion-choice";
import { drBattery } from "@/content/drones/dr-battery";
import { drFlightTime } from "@/content/drones/dr-flight-time";
import { drPowerGrid } from "@/content/drones/dr-power-grid";
import { drFlightController } from "@/content/drones/dr-flight-controller";
import { drRcChain } from "@/content/drones/dr-rc-chain";
import { drControlModes } from "@/content/drones/dr-control-modes";
import { drRadioLink } from "@/content/drones/dr-radio-link";
import { drGcs } from "@/content/drones/dr-gcs";
import { drBuildToFly } from "@/content/drones/dr-build-to-fly";
import { storyContent } from "./story-content";
import { DESC_IP_ADDRESS, DESC_DNS, DESC_TCP_UDP, DESC_RB_ORIGINS, DESC_RB_INDUSTRIAL, DESC_PY_VARIABLES, DESC_DR_ANATOMY, DESC_DR_TYPES, DESC_DR_QUAD_DYNAMICS, DESC_DR_FOUR_FORCES, DESC_DR_SKY_CONDITIONS, DESC_DR_BRUSHLESS, DESC_DR_ESC_PWM, DESC_DR_PROPULSION_CHOICE, DESC_DR_BATTERY, DESC_DR_FLIGHT_TIME, DESC_DR_POWER_GRID, DESC_DR_FLIGHT_CONTROLLER, DESC_DR_RC_CHAIN, DESC_DR_CONTROL_MODES, DESC_DR_RADIO_LINK, DESC_DR_GCS, DESC_DR_BUILD_TO_FLY } from "./loop-descriptions";
import { IP_ADDRESS_LOOP_LABELS } from "./ambient/networking/ip-address-loop-texts";
import { DNS_LOOP_LABELS } from "./ambient/networking/dns-loop-texts";
import { TCP_UDP_LOOP_LABELS } from "./ambient/networking/tcp-udp-loop-texts";
import { PORTS_LOOP_LABELS } from "./ambient/networking/ports-loop-texts";
import { MAC_ADDRESS_LOOP_LABELS } from "./ambient/networking/mac-address-loop-texts";
import { PACKETS_LOOP_LABELS } from "./ambient/networking/packets-loop-texts";
import { NAT_LOOP_LABELS } from "./ambient/networking/nat-loop-texts";
import { DHCP_LOOP_LABELS } from "./ambient/networking/dhcp-loop-texts";
import { OSI_LOOP_LABELS } from "./ambient/networking/osi-loop-texts";
import { SUBNETTING_LOOP_LABELS } from "./ambient/networking/subnetting-loop-texts";
import { ROUTER_SWITCH_LOOP_LABELS } from "./ambient/networking/router-switch-loop-texts";
import { HTTP_HTTPS_LOOP_LABELS } from "./ambient/networking/http-https-loop-texts";
import { TLS_LOOP_LABELS } from "./ambient/networking/tls-loop-texts";
import { FIREWALL_LOOP_LABELS } from "./ambient/networking/firewall-loop-texts";
import { VPN_LOOP_LABELS } from "./ambient/networking/vpn-loop-texts";
import { RB_ORIGINS_LOOP_LABELS } from "./ambient/robotics/rb-origins-loop-texts";
import { RB_LAWS_LOOP_LABELS } from "./ambient/robotics/rb-laws-loop-texts";
import { RB_TIMELINE_LOOP_LABELS } from "./ambient/robotics/rb-timeline-loop-texts";
import { RB_SERVICE_LOOP_LABELS } from "./ambient/robotics/rb-service-loop-texts";
import { RB_QUESTIONS_LOOP_LABELS } from "./ambient/robotics/rb-questions-loop-texts";
import { RB_SEE_THINK_ACT_LOOP_LABELS } from "./ambient/robotics/rb-see-think-act-loop-texts";
import { RB_PERCEPTION_LOOP_LABELS } from "./ambient/robotics/rb-perception-loop-texts";
import { RB_LOCALIZATION_LOOP_LABELS } from "./ambient/robotics/rb-localization-loop-texts";
import { RB_COGNITION_LOOP_LABELS } from "./ambient/robotics/rb-cognition-loop-texts";
import { RB_MIDDLEWARE_LOOP_LABELS } from "./ambient/robotics/rb-middleware-loop-texts";
import { RB_DISTRIBUTED_LOOP_LABELS } from "./ambient/robotics/rb-distributed-loop-texts";
import { RB_TRANSPARENCY_LOOP_LABELS } from "./ambient/robotics/rb-transparency-loop-texts";
import { RB_SCALING_LOOP_LABELS } from "./ambient/robotics/rb-scaling-loop-texts";
import { RB_ARCHITECTURES_LOOP_LABELS } from "./ambient/robotics/rb-architectures-loop-texts";
import { RB_INDUSTRIAL_LOOP_LABELS } from "./ambient/robotics/rb-industrial-loop-texts";
import { PY_VARIABLES_LOOP_LABELS } from "./ambient/python/py-variables-loop-texts";
import { PY_TYPES_LOOP_LABELS } from "./ambient/python/py-types-loop-texts";
import { PY_OPERATORS_LOOP_LABELS } from "./ambient/python/py-operators-loop-texts";
import { PY_CONDITIONS_LOOP_LABELS } from "./ambient/python/py-conditions-loop-texts";
import { PY_LOOPS_LOOP_LABELS } from "./ambient/python/py-loops-loop-texts";
import { PY_FUNCTIONS_LOOP_LABELS } from "./ambient/python/py-functions-loop-texts";
import { PY_LISTS_LOOP_LABELS } from "./ambient/python/py-lists-loop-texts";
import { PY_DICTS_LOOP_LABELS } from "./ambient/python/py-dicts-loop-texts";
import { PY_SETS_LOOP_LABELS } from "./ambient/python/py-sets-loop-texts";
import { PY_TUPLES_LOOP_LABELS } from "./ambient/python/py-tuples-loop-texts";
import { PY_OOP_LOOP_LABELS } from "./ambient/python/py-oop-loop-texts";
import { PY_MODULES_LOOP_LABELS } from "./ambient/python/py-modules-loop-texts";
import { PY_FILES_LOOP_LABELS } from "./ambient/python/py-files-loop-texts";
import { PY_EXCEPTIONS_LOOP_LABELS } from "./ambient/python/py-exceptions-loop-texts";
import { DR_QUAD_DYNAMICS_LOOP_LABELS } from "./ambient/drones/dr-quad-dynamics-loop-texts";
import { DR_FOUR_FORCES_LOOP_LABELS } from "./ambient/drones/dr-four-forces-loop-texts";
import { DR_SKY_CONDITIONS_LOOP_LABELS } from "./ambient/drones/dr-sky-conditions-loop-texts";
import { DR_BRUSHLESS_LOOP_LABELS } from "./ambient/drones/dr-brushless-loop-texts";
import { DR_ESC_PWM_LOOP_LABELS } from "./ambient/drones/dr-esc-pwm-loop-texts";
import { DR_PROPULSION_CHOICE_LOOP_LABELS } from "./ambient/drones/dr-propulsion-choice-loop-texts";
import { DR_BATTERY_LOOP_LABELS } from "./ambient/drones/dr-battery-loop-texts";
import { DR_FLIGHT_TIME_LOOP_LABELS } from "./ambient/drones/dr-flight-time-loop-texts";
import { DR_POWER_GRID_LOOP_LABELS } from "./ambient/drones/dr-power-grid-loop-texts";
import { DR_FLIGHT_CONTROLLER_LOOP_LABELS } from "./ambient/drones/dr-flight-controller-loop-texts";
import { DR_RC_CHAIN_LOOP_LABELS } from "./ambient/drones/dr-rc-chain-loop-texts";
import { DR_CONTROL_MODES_LOOP_LABELS } from "./ambient/drones/dr-control-modes-loop-texts";
import { DR_RADIO_LINK_LOOP_LABELS } from "./ambient/drones/dr-radio-link-loop-texts";
import { DR_GCS_LOOP_LABELS } from "./ambient/drones/dr-gcs-loop-texts";
import { DR_ANATOMY_LOOP_LABELS } from "./ambient/drones/dr-anatomy-loop-texts";
import { DR_TYPES_LOOP_LABELS } from "./ambient/drones/dr-types-loop-texts";
import { DR_BUILD_TO_FLY_LOOP_LABELS } from "./ambient/drones/dr-build-to-fly-loop-texts";
import { NETWORKING_AMBIENT_LABELS } from "./ambient/module-ambient-texts";
import { ROBOTICS_AMBIENT_LABELS } from "./ambient/module-ambient-texts";
import { PYTHON_AMBIENT_LABELS } from "./ambient/module-ambient-texts";
import { DRONES_AMBIENT_LABELS } from "./ambient/module-ambient-texts";
import { PY_VARIABLES_SCENE_LABELS } from "./python/py-variables-scene-texts";
import { RB_INDUSTRIAL_SCENE_LABELS } from "./robotics/rb-industrial-labels";
import { RB_ORIGINS_SCENE_LABELS } from "./robotics/rb-origins-labels";
import { TCP_UDP_SCENE_LABELS } from "./networking/tcp-udp-labels";
import { DNS_SCENE_LABELS } from "./networking/dns-labels";
import { IP_ADDRESS_SCENE_LABELS } from "./networking/ip-address-labels";

export const STORYBOARD_LABELS = {
  networking: NETWORKING_STORY_LABELS,
  robotics: ROBOTICS_STORY_LABELS,
  python: PYTHON_STORY_LABELS,
  drones: DRONES_STORY_LABELS,
} as const;

const CONTENT: Record<string, BilingualConcept> = {
  "ip-address": ipAddress,
  dns,
  ports,
  "mac-address": macAddress,
  packets,
  nat,
  dhcp,
  osi,
  subnetting,
  "router-switch": routerSwitch,
  "tcp-udp": tcpUdp,
  "http-https": httpHttps,
  tls,
  firewall,
  vpn,
  "rb-origins": rbOrigins,
  "rb-laws": rbLaws,
  "rb-industrial": rbIndustrial,
  "rb-timeline": rbTimeline,
  "rb-service": rbService,
  "rb-questions": rbQuestions,
  "rb-see-think-act": rbSeeThinkAct,
  "rb-perception": rbPerception,
  "rb-localization": rbLocalization,
  "rb-cognition": rbCognition,
  "rb-middleware": rbMiddleware,
  "rb-distributed": rbDistributed,
  "rb-transparency": rbTransparency,
  "rb-scaling": rbScaling,
  "rb-architectures": rbArchitectures,
  "py-variables": pyVariables,
  "py-types": pyTypes,
  "py-operators": pyOperators,
  "py-conditions": pyConditions,
  "py-loops": pyLoops,
  "py-functions": pyFunctions,
  "py-lists": pyLists,
  "py-dicts": pyDicts,
  "py-sets": pySets,
  "py-tuples": pyTuples,
  "py-oop": pyOop,
  "py-modules": pyModules,
  "py-files": pyFiles,
  "py-exceptions": pyExceptions,
  "py-libraries": pyLibraries,
  "dr-anatomy": drAnatomy,
  "dr-types": drTypes,
  "dr-quad-dynamics": drQuadDynamics,
  "dr-four-forces": drFourForces,
  "dr-sky-conditions": drSkyConditions,
  "dr-brushless": drBrushless,
  "dr-esc-pwm": drEscPwm,
  "dr-propulsion-choice": drPropulsionChoice,
  "dr-battery": drBattery,
  "dr-flight-time": drFlightTime,
  "dr-power-grid": drPowerGrid,
  "dr-flight-controller": drFlightController,
  "dr-rc-chain": drRcChain,
  "dr-control-modes": drControlModes,
  "dr-radio-link": drRadioLink,
  "dr-gcs": drGcs,
  "dr-build-to-fly": drBuildToFly,
};

/** content record if authored, else a well-formed auto record from the seed */
export function getContent(conceptId: string): BilingualConcept | undefined {
  if (CONTENT[conceptId]) return CONTENT[conceptId];
  return storyContent(conceptId);
}
