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

export interface GuidedSceneProps {
  step: number;
  /** 0–1 progress within the current step (continuous motion) */
  stepT?: number;
  labels: Record<string, string>;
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
  Scene: React.ComponentType<GuidedSceneProps>;
  labels: Record<Lang, Record<string, string>>;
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
import { IpAddressScene, IP_ADDRESS_SCENE_LABELS } from "./networking/ip-address-scene";

/* ---------- flagship guided scene: dns ---------- */
import { DnsScene, DNS_SCENE_LABELS } from "./networking/dns-scene";

/* ---------- flagship guided scene: tcp-udp ---------- */
import { TcpUdpScene, TCP_UDP_SCENE_LABELS } from "./networking/tcp-udp-scene";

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
import { RbOriginsScene, RB_ORIGINS_SCENE_LABELS } from "./robotics/rb-origins-scene";

/* ---------- flagship guided scene: rb-industrial ---------- */
import { RbIndustrialScene, RB_INDUSTRIAL_SCENE_LABELS } from "./robotics/rb-industrial-scene";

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
import { PyVariablesScene, PY_VARIABLES_SCENE_LABELS } from "./python/py-variables-scene";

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
import { IpAddressLoop, IP_ADDRESS_LOOP_LABELS } from "./ambient/networking/ip-address-loop";
import { DnsLoop, DNS_LOOP_LABELS } from "./ambient/networking/dns-loop";
import { TcpUdpLoop, TCP_UDP_LOOP_LABELS } from "./ambient/networking/tcp-udp-loop";
import { PortsLoop, PORTS_LOOP_LABELS } from "./ambient/networking/ports-loop";
import { MacAddressLoop, MAC_ADDRESS_LOOP_LABELS } from "./ambient/networking/mac-address-loop";
import { PacketsLoop, PACKETS_LOOP_LABELS } from "./ambient/networking/packets-loop";
import { NatLoop, NAT_LOOP_LABELS } from "./ambient/networking/nat-loop";
import { DhcpLoop, DHCP_LOOP_LABELS } from "./ambient/networking/dhcp-loop";
import { OsiLoop, OSI_LOOP_LABELS } from "./ambient/networking/osi-loop";
import { SubnettingLoop, SUBNETTING_LOOP_LABELS } from "./ambient/networking/subnetting-loop";
import { RouterSwitchLoop, ROUTER_SWITCH_LOOP_LABELS } from "./ambient/networking/router-switch-loop";
import { HttpHttpsLoop, HTTP_HTTPS_LOOP_LABELS } from "./ambient/networking/http-https-loop";
import { TlsLoop, TLS_LOOP_LABELS } from "./ambient/networking/tls-loop";
import { FirewallLoop, FIREWALL_LOOP_LABELS } from "./ambient/networking/firewall-loop";
import { VpnLoop, VPN_LOOP_LABELS } from "./ambient/networking/vpn-loop";
import { RbOriginsLoop, RB_ORIGINS_LOOP_LABELS } from "./ambient/robotics/rb-origins-loop";
import { RbLawsLoop, RB_LAWS_LOOP_LABELS } from "./ambient/robotics/rb-laws-loop";
import { RbTimelineLoop, RB_TIMELINE_LOOP_LABELS } from "./ambient/robotics/rb-timeline-loop";
import { RbServiceLoop, RB_SERVICE_LOOP_LABELS } from "./ambient/robotics/rb-service-loop";
import { RbQuestionsLoop, RB_QUESTIONS_LOOP_LABELS } from "./ambient/robotics/rb-questions-loop";
import { RbSeeThinkActLoop, RB_SEE_THINK_ACT_LOOP_LABELS } from "./ambient/robotics/rb-see-think-act-loop";
import { RbPerceptionLoop, RB_PERCEPTION_LOOP_LABELS } from "./ambient/robotics/rb-perception-loop";
import { RbLocalizationLoop, RB_LOCALIZATION_LOOP_LABELS } from "./ambient/robotics/rb-localization-loop";
import { RbCognitionLoop, RB_COGNITION_LOOP_LABELS } from "./ambient/robotics/rb-cognition-loop";
import { RbMiddlewareLoop, RB_MIDDLEWARE_LOOP_LABELS } from "./ambient/robotics/rb-middleware-loop";
import { RbDistributedLoop, RB_DISTRIBUTED_LOOP_LABELS } from "./ambient/robotics/rb-distributed-loop";
import { RbTransparencyLoop, RB_TRANSPARENCY_LOOP_LABELS } from "./ambient/robotics/rb-transparency-loop";
import { RbScalingLoop, RB_SCALING_LOOP_LABELS } from "./ambient/robotics/rb-scaling-loop";
import { RbArchitecturesLoop, RB_ARCHITECTURES_LOOP_LABELS } from "./ambient/robotics/rb-architectures-loop";
import { RbIndustrialLoop, RB_INDUSTRIAL_LOOP_LABELS } from "./ambient/robotics/rb-industrial-loop";
import { PyVariablesLoop, PY_VARIABLES_LOOP_LABELS } from "./ambient/python/py-variables-loop";
import { PyTypesLoop, PY_TYPES_LOOP_LABELS } from "./ambient/python/py-types-loop";
import { PyOperatorsLoop, PY_OPERATORS_LOOP_LABELS } from "./ambient/python/py-operators-loop";
import { PyConditionsLoop, PY_CONDITIONS_LOOP_LABELS } from "./ambient/python/py-conditions-loop";
import { PyLoopsLoop, PY_LOOPS_LOOP_LABELS } from "./ambient/python/py-loops-loop";
import { PyFunctionsLoop, PY_FUNCTIONS_LOOP_LABELS } from "./ambient/python/py-functions-loop";
import { PyListsLoop, PY_LISTS_LOOP_LABELS } from "./ambient/python/py-lists-loop";
import { PyDictsLoop, PY_DICTS_LOOP_LABELS } from "./ambient/python/py-dicts-loop";
import { PySetsLoop, PY_SETS_LOOP_LABELS } from "./ambient/python/py-sets-loop";
import { PyTuplesLoop, PY_TUPLES_LOOP_LABELS } from "./ambient/python/py-tuples-loop";
import { PyOopLoop, PY_OOP_LOOP_LABELS } from "./ambient/python/py-oop-loop";
import { PyModulesLoop, PY_MODULES_LOOP_LABELS } from "./ambient/python/py-modules-loop";
import { PyFilesLoop, PY_FILES_LOOP_LABELS } from "./ambient/python/py-files-loop";
import { PyExceptionsLoop, PY_EXCEPTIONS_LOOP_LABELS } from "./ambient/python/py-exceptions-loop";
import { DrQuadDynamicsLoop, DR_QUAD_DYNAMICS_LOOP_LABELS } from "./ambient/drones/dr-quad-dynamics-loop";
import { DrFourForcesLoop, DR_FOUR_FORCES_LOOP_LABELS } from "./ambient/drones/dr-four-forces-loop";
import { DrSkyConditionsLoop, DR_SKY_CONDITIONS_LOOP_LABELS } from "./ambient/drones/dr-sky-conditions-loop";
import { DrBrushlessLoop, DR_BRUSHLESS_LOOP_LABELS } from "./ambient/drones/dr-brushless-loop";
import { DrEscPwmLoop, DR_ESC_PWM_LOOP_LABELS } from "./ambient/drones/dr-esc-pwm-loop";
import { DrPropulsionChoiceLoop, DR_PROPULSION_CHOICE_LOOP_LABELS } from "./ambient/drones/dr-propulsion-choice-loop";
import { DrBatteryLoop, DR_BATTERY_LOOP_LABELS } from "./ambient/drones/dr-battery-loop";
import { DrFlightTimeLoop, DR_FLIGHT_TIME_LOOP_LABELS } from "./ambient/drones/dr-flight-time-loop";
import { DrPowerGridLoop, DR_POWER_GRID_LOOP_LABELS } from "./ambient/drones/dr-power-grid-loop";
import { DrFlightControllerLoop, DR_FLIGHT_CONTROLLER_LOOP_LABELS } from "./ambient/drones/dr-flight-controller-loop";
import { DrRcChainLoop, DR_RC_CHAIN_LOOP_LABELS } from "./ambient/drones/dr-rc-chain-loop";
import { DrControlModesLoop, DR_CONTROL_MODES_LOOP_LABELS } from "./ambient/drones/dr-control-modes-loop";
import { DrRadioLinkLoop, DR_RADIO_LINK_LOOP_LABELS } from "./ambient/drones/dr-radio-link-loop";
import { DrGcsLoop, DR_GCS_LOOP_LABELS } from "./ambient/drones/dr-gcs-loop";
import { DrAnatomyLoop, DR_ANATOMY_LOOP_LABELS } from "./ambient/drones/dr-anatomy-loop";
import { DrTypesLoop, DR_TYPES_LOOP_LABELS } from "./ambient/drones/dr-types-loop";
import { DrBuildToFlyLoop, DR_BUILD_TO_FLY_LOOP_LABELS } from "./ambient/drones/dr-build-to-fly-loop";
import { NetworkingAmbient, NETWORKING_AMBIENT_LABELS } from "./ambient/module-ambient";
import { RoboticsAmbient, ROBOTICS_AMBIENT_LABELS } from "./ambient/module-ambient";
import { PythonAmbient, PYTHON_AMBIENT_LABELS } from "./ambient/module-ambient";
import { DronesAmbient, DRONES_AMBIENT_LABELS } from "./ambient/module-ambient";

type AnyScene = React.ComponentType<GuidedSceneProps>;

const GUIDED: Record<string, GuidedSceneEntry> = {
  "ip-address": { Scene: IpAddressScene as AnyScene, labels: IP_ADDRESS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  dns: { Scene: DnsScene as AnyScene, labels: DNS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "tcp-udp": { Scene: TcpUdpScene as AnyScene, labels: TCP_UDP_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-origins": { Scene: RbOriginsScene as AnyScene, labels: RB_ORIGINS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-industrial": { Scene: RbIndustrialScene as AnyScene, labels: RB_INDUSTRIAL_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-variables": { Scene: PyVariablesScene as AnyScene, labels: PY_VARIABLES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-types": { Scene: PyTypesScene as AnyScene, labels: PY_TYPES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-operators": { Scene: PyOperatorsScene as AnyScene, labels: PY_OPERATORS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-conditions": { Scene: PyConditionsScene as AnyScene, labels: PY_CONDITIONS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-loops": { Scene: PyLoopsScene as AnyScene, labels: PY_LOOPS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-functions": { Scene: PyFunctionsScene as AnyScene, labels: PY_FUNCTIONS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-lists": { Scene: PyListsScene as AnyScene, labels: PY_LISTS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-dicts": { Scene: PyDictsScene as AnyScene, labels: PY_DICTS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-sets": { Scene: PySetsScene as AnyScene, labels: PY_SETS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-tuples": { Scene: PyTuplesScene as AnyScene, labels: PY_TUPLES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-oop": { Scene: PyOopScene as AnyScene, labels: PY_OOP_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-modules": { Scene: PyModulesScene as AnyScene, labels: PY_MODULES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-files": { Scene: PyFilesScene as AnyScene, labels: PY_FILES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "py-exceptions": { Scene: PyExceptionsScene as AnyScene, labels: PY_EXCEPTIONS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-laws": { Scene: RbLawsScene as AnyScene, labels: RB_LAWS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-timeline": { Scene: RbTimelineScene as AnyScene, labels: RB_TIMELINE_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-service": { Scene: RbServiceScene as AnyScene, labels: RB_SERVICE_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-questions": { Scene: RbQuestionsScene as AnyScene, labels: RB_QUESTIONS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-see-think-act": { Scene: RbSeeThinkActScene as AnyScene, labels: RB_SEE_THINK_ACT_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-perception": { Scene: RbPerceptionScene as AnyScene, labels: RB_PERCEPTION_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-localization": { Scene: RbLocalizationScene as AnyScene, labels: RB_LOCALIZATION_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-cognition": { Scene: RbCognitionScene as AnyScene, labels: RB_COGNITION_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-middleware": { Scene: RbMiddlewareScene as AnyScene, labels: RB_MIDDLEWARE_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-distributed": { Scene: RbDistributedScene as AnyScene, labels: RB_DISTRIBUTED_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-transparency": { Scene: RbTransparencyScene as AnyScene, labels: RB_TRANSPARENCY_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-scaling": { Scene: RbScalingScene as AnyScene, labels: RB_SCALING_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "rb-architectures": { Scene: RbArchitecturesScene as AnyScene, labels: RB_ARCHITECTURES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  ports: { Scene: PortsScene as AnyScene, labels: PORTS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "mac-address": { Scene: MacAddressScene as AnyScene, labels: MAC_ADDRESS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  packets: { Scene: PacketsScene as AnyScene, labels: PACKETS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  nat: { Scene: NatScene as AnyScene, labels: NAT_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  dhcp: { Scene: DhcpScene as AnyScene, labels: DHCP_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  osi: { Scene: OsiScene as AnyScene, labels: OSI_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  subnetting: { Scene: SubnettingScene as AnyScene, labels: SUBNETTING_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "router-switch": { Scene: RouterSwitchScene as AnyScene, labels: ROUTER_SWITCH_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "http-https": { Scene: HttpHttpsScene as AnyScene, labels: HTTP_HTTPS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  tls: { Scene: TlsScene as AnyScene, labels: TLS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  firewall: { Scene: FirewallScene as AnyScene, labels: FIREWALL_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  vpn: { Scene: VpnScene as AnyScene, labels: VPN_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-anatomy": { Scene: DrAnatomyScene as AnyScene, labels: DR_ANATOMY_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-types": { Scene: DrTypesScene as AnyScene, labels: DR_TYPES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-quad-dynamics": { Scene: DrQuadDynamicsScene as AnyScene, labels: DR_QUAD_DYNAMICS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-four-forces": { Scene: DrFourForcesScene as AnyScene, labels: DR_FOUR_FORCES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-sky-conditions": { Scene: DrSkyConditionsScene as AnyScene, labels: DR_SKY_CONDITIONS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-brushless": { Scene: DrBrushlessScene as AnyScene, labels: DR_BRUSHLESS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-esc-pwm": { Scene: DrEscPwmScene as AnyScene, labels: DR_ESC_PWM_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-propulsion-choice": { Scene: DrPropulsionChoiceScene as AnyScene, labels: DR_PROPULSION_CHOICE_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-battery": { Scene: DrBatteryScene as AnyScene, labels: DR_BATTERY_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-flight-time": { Scene: DrFlightTimeScene as AnyScene, labels: DR_FLIGHT_TIME_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-power-grid": { Scene: DrPowerGridScene as AnyScene, labels: DR_POWER_GRID_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-flight-controller": { Scene: DrFlightControllerScene as AnyScene, labels: DR_FLIGHT_CONTROLLER_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-rc-chain": { Scene: DrRcChainScene as AnyScene, labels: DR_RC_CHAIN_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-control-modes": { Scene: DrControlModesScene as AnyScene, labels: DR_CONTROL_MODES_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-radio-link": { Scene: DrRadioLinkScene as AnyScene, labels: DR_RADIO_LINK_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-gcs": { Scene: DrGcsScene as AnyScene, labels: DR_GCS_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
  "dr-build-to-fly": { Scene: DrBuildToFlyScene as AnyScene, labels: DR_BUILD_TO_FLY_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },
};

const AMBIENT: Record<string, AmbientSceneEntry> = {
  "ip-address": {
    Loop: IpAddressLoop,
    desc: { ar: "مسح بتات العنوان مع تناوب جزء الشبكة وجزء المضيف", en: "Address bit sweep alternating network/host halves" },
    bespoke: true,
  },
  dns: {
    Loop: DnsLoop,
    desc: { ar: "سلسلة استعلام DNS تتسلق من الجذر إلى الخادم المرجعي", en: "A DNS query chain climbing root to authoritative" },
    bespoke: true,
  },
  "tcp-udp": {
    Loop: TcpUdpLoop,
    desc: { ar: "مصافحة TCP ثلاثية تتناوب مع تدفق حزم UDP السريع", en: "The TCP three-way handshake alternating with fast UDP flow" },
    bespoke: true,
  },
  "rb-origins": {
    Loop: RbOriginsLoop,
    desc: { ar: "خط زمني يضيء محطات تاريخ الروبوتات من 1921 إلى اليوم", en: "A timeline lighting robot history milestones from 1921 to today" },
    bespoke: true,
  },
  "rb-industrial": {
    Loop: RbIndustrialLoop,
    desc: { ar: "ذراع Unimate ثلاثية المفاصل تنفذ دورة التقاط ووضع كاملة", en: "The 3-joint Unimate arm running a full pick-and-place cycle" },
    bespoke: true,
  },
  "py-variables": {
    Loop: PyVariablesLoop,
    desc: { ar: "قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة", en: "Values created and swapped inside named variable boxes" },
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
    desc: { ar: "أنظمة الطائرة الخمسة تضيء حول هيكلها واحدًا واحدًا", en: "The five aircraft systems lighting around the airframe, one by one" },
    bespoke: true,
  },
  "dr-types": {
    Loop: DrTypesLoop,
    desc: { ar: "عائلات الدرون تتبادل: متعدد المراوح يحوّم والجناح الثابت ينساب والعمودي يتحوّل", en: "Drone families alternate: multirotor hovers, fixed-wing glides, VTOL transforms" },
    bespoke: true,
  },
  "dr-quad-dynamics": {
    Loop: DrQuadDynamicsLoop,
    desc: { ar: "مراوح الكواد تدور بمحاور متعاكسة مع نبض قياس الدفع", en: "Quad rotors counter-rotating with breathing throttle rings" },
    bespoke: true,
  },
  "dr-four-forces": {
    Loop: DrFourForcesLoop,
    desc: { ar: "قوى الرفع والدفع والوزن والسحب تتنفس حول مقطع جناح", en: "Lift, thrust, weight and drag breathing around a wing section" },
    bespoke: true,
  },
  "dr-sky-conditions": {
    Loop: DrSkyConditionsLoop,
    desc: { ar: "الشمس تسخّن فتتنفّس كثافة الهواء ويتبعها رفع الجناح", en: "The sun heats, the air's density breathes, and the wing's lift follows" },
    bespoke: true,
  },
  "dr-brushless": {
    Loop: DrBrushlessLoop,
    desc: { ar: "ملفات الستاتور تشتعل A ثم B ثم C والمغناطيسات تدور بلا تلامس", en: "Stator coils fire A then B then C as the magnets spin without contact" },
    bespoke: true,
  },
  "dr-esc-pwm": {
    Loop: DrEscPwmLoop,
    desc: { ar: "نبضة PWM يتمدد عرضها فيتغير دوران المحرك", en: "A PWM pulse widening as the motor's spin follows" },
    bespoke: true,
  },
  "dr-propulsion-choice": {
    Loop: DrPropulsionChoiceLoop,
    desc: { ar: "الميزان يستقر على قاعدة الضعف: رفع يوازي ضعف الوزن", en: "The balance settles on the doubling rule: thrust at twice the weight" },
    bespoke: true,
  },
  "dr-battery": {
    Loop: DrBatteryLoop,
    desc: { ar: "خلايا البطارية تمتلئ وتتنفس بطاقاتها والسعة تجاذب الوزن", en: "Battery cells fill in sequence as capacity and weight pull against each other" },
    bespoke: true,
  },
  "dr-flight-time": {
    Loop: DrFlightTimeLoop,
    desc: { ar: "بطارية تفرغ تحت عقرب دقائق والنصف المضمون مضاء", en: "A battery draining under a minute hand, the safe half lit" },
    bespoke: true,
  },
  "dr-power-grid": {
    Loop: DrPowerGridLoop,
    desc: { ar: "خط الطاقة ينبض من البطارية عبر PDB إلى فروع ESC الأربعة تباعًا", en: "The power line pulses from battery through PDB to the four ESC branches in turn" },
    bespoke: true,
  },
  "dr-flight-controller": {
    Loop: DrFlightControllerLoop,
    desc: { ar: "حساسات تدور في مدارها حول عقل الطائرة وتنبض بقراءاتها نحوه", en: "Sensors ride their orbit around the flight controller, pulsing readings inward" },
    bespoke: true,
  },
  "dr-rc-chain": {
    Loop: DrRcChainLoop,
    desc: { ar: "نبضة الأمر تصعد السلسلة من المرسال إلى المحرك وبيانات GPS تعود في المسار المقابل", en: "A command pulse climbs the chain from transmitter to motor as GPS data returns on the lane below" },
    bespoke: true,
  },
  "dr-control-modes": {
    Loop: DrControlModesLoop,
    desc: { ar: "ثلاثة مصادر أوامر تتعاقب على الطائرة نفسها: الريموت والمحطة وكرت الأكواد", en: "Three command sources take turns over one aircraft: remote, station, and code board" },
    bespoke: true,
  },
  "dr-radio-link": {
    Loop: DrRadioLinkLoop,
    desc: { ar: "موجات الراديو تتبادل بين الأرض والطائرة: أوامر تصعد وبيانات تهبط", en: "Radio waves trade between ground and aircraft: commands climb, data descends" },
    bespoke: true,
  },
  "dr-gcs": {
    Loop: DrGcsLoop,
    desc: { ar: "الطائرة تجري مسارها المخطط حول المنطقة الممنوعة ثم يعيدها RTL إلى الإقلاع", en: "The drone rides its planned route around the no-fly zone, then RTL draws it home" },
    bespoke: true,
  },
  "dr-build-to-fly": {
    Loop: DrBuildToFlyLoop,
    desc: { ar: "أنظمة الطائرة تُبنى واحدًا تلو الآخر ثم تدور المراوح", en: "Aircraft systems lighting in build order, then the rotors spin" },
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
  if (mod?.id === "robotics") return { Scene: RoboticsStory as AnyScene, labels: ROBOTICS_STORY_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: false };
  if (mod?.id === "python") return { Scene: PythonStory as AnyScene, labels: PYTHON_STORY_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: false };
  if (mod?.id === "drones") return { Scene: DronesStory as AnyScene, labels: DRONES_STORY_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: false };
  return { Scene: NetworkingStory as AnyScene, labels: NETWORKING_STORY_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: false };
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
