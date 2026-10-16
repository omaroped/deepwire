/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Eager scene/loop/content maps — consumed by animations/registry.tsx
 * (audit probe bundles everything; the app routes use the lazy side). */
import { guided } from "@/components/animations/entry-helpers";
import type { GuidedSceneEntry, AmbientSceneEntry } from "@/components/animations/entry-helpers";
import type { BilingualConcept } from "@/content/types";
import type { Lang } from "@/lib/i18n/dictionaries";

interface CourseFallback {
  story: GuidedSceneEntry;
  ambient: AmbientSceneEntry;
}

import { DESC_DNS } from "@/components/animations/loop-descriptions";
import { DESC_IP_ADDRESS } from "@/components/animations/loop-descriptions";
import { DESC_PY_VARIABLES } from "@/components/animations/loop-descriptions";
import { DESC_TCP_UDP } from "@/components/animations/loop-descriptions";
import { DHCP_LOOP_LABELS } from "@/components/animations/ambient/networking/dhcp-loop-texts";
import { DHCP_SCENE_LABELS } from "@/components/animations/networking/dhcp-labels";
import { DNS_SCENE_LABELS } from "@/components/animations/networking/dns-labels";
import { DhcpLoop } from "@/components/animations/ambient/networking/dhcp-loop";
import { DhcpScene } from "@/components/animations/networking/dhcp-scene";
import { DnsLoop } from "@/components/animations/ambient/networking/dns-loop";
import { DnsScene } from "@/components/animations/networking/dns-scene";
import { FIREWALL_LOOP_LABELS } from "@/components/animations/ambient/networking/firewall-loop-texts";
import { FIREWALL_SCENE_LABELS } from "@/components/animations/networking/firewall-labels";
import { FirewallLoop } from "@/components/animations/ambient/networking/firewall-loop";
import { FirewallScene } from "@/components/animations/networking/firewall-scene";
import { HTTP_HTTPS_LOOP_LABELS } from "@/components/animations/ambient/networking/http-https-loop-texts";
import { HTTP_HTTPS_SCENE_LABELS } from "@/components/animations/networking/http-https-labels";
import { HttpHttpsLoop } from "@/components/animations/ambient/networking/http-https-loop";
import { HttpHttpsScene } from "@/components/animations/networking/http-https-scene";
import { IP_ADDRESS_SCENE_LABELS } from "@/components/animations/networking/ip-address-labels";
import { IpAddressLoop } from "@/components/animations/ambient/networking/ip-address-loop";
import { IpAddressScene } from "@/components/animations/networking/ip-address-scene";
import { MAC_ADDRESS_LOOP_LABELS } from "@/components/animations/ambient/networking/mac-address-loop-texts";
import { MAC_ADDRESS_SCENE_LABELS } from "@/components/animations/networking/mac-address-labels";
import { MacAddressLoop } from "@/components/animations/ambient/networking/mac-address-loop";
import { MacAddressScene } from "@/components/animations/networking/mac-address-scene";
import { NAT_LOOP_LABELS } from "@/components/animations/ambient/networking/nat-loop-texts";
import { NAT_SCENE_LABELS } from "@/components/animations/networking/nat-labels";
import { NatLoop } from "@/components/animations/ambient/networking/nat-loop";
import { NatScene } from "@/components/animations/networking/nat-scene";
import { OSI_LOOP_LABELS } from "@/components/animations/ambient/networking/osi-loop-texts";
import { OSI_SCENE_LABELS } from "@/components/animations/networking/osi-labels";
import { OsiLoop } from "@/components/animations/ambient/networking/osi-loop";
import { OsiScene } from "@/components/animations/networking/osi-scene";
import { PACKETS_LOOP_LABELS } from "@/components/animations/ambient/networking/packets-loop-texts";
import { PACKETS_SCENE_LABELS } from "@/components/animations/networking/packets-labels";
import { PORTS_LOOP_LABELS } from "@/components/animations/ambient/networking/ports-loop-texts";
import { PORTS_SCENE_LABELS } from "@/components/animations/networking/ports-labels";
import { PY_CONDITIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-conditions-loop-texts";
import { PY_CONDITIONS_SCENE_LABELS } from "@/components/animations/python/py-conditions-labels";
import { PY_DICTS_LOOP_LABELS } from "@/components/animations/ambient/python/py-dicts-loop-texts";
import { PY_DICTS_SCENE_LABELS } from "@/components/animations/python/py-dicts-labels";
import { PY_EXCEPTIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-exceptions-loop-texts";
import { PY_EXCEPTIONS_SCENE_LABELS } from "@/components/animations/python/py-exceptions-labels";
import { PY_FILES_LOOP_LABELS } from "@/components/animations/ambient/python/py-files-loop-texts";
import { PY_FILES_SCENE_LABELS } from "@/components/animations/python/py-files-labels";
import { PY_FUNCTIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-functions-loop-texts";
import { PY_FUNCTIONS_SCENE_LABELS } from "@/components/animations/python/py-functions-labels";
import { PY_LISTS_LOOP_LABELS } from "@/components/animations/ambient/python/py-lists-loop-texts";
import { PY_LISTS_SCENE_LABELS } from "@/components/animations/python/py-lists-labels";
import { PY_LOOPS_LOOP_LABELS } from "@/components/animations/ambient/python/py-loops-loop-texts";
import { PY_LOOPS_SCENE_LABELS } from "@/components/animations/python/py-loops-labels";
import { PY_MODULES_LOOP_LABELS } from "@/components/animations/ambient/python/py-modules-loop-texts";
import { PY_MODULES_SCENE_LABELS } from "@/components/animations/python/py-modules-labels";
import { PY_OOP_LOOP_LABELS } from "@/components/animations/ambient/python/py-oop-loop-texts";
import { PY_OOP_SCENE_LABELS } from "@/components/animations/python/py-oop-labels";
import { PY_OPERATORS_LOOP_LABELS } from "@/components/animations/ambient/python/py-operators-loop-texts";
import { PY_OPERATORS_SCENE_LABELS } from "@/components/animations/python/py-operators-labels";
import { PY_SETS_LOOP_LABELS } from "@/components/animations/ambient/python/py-sets-loop-texts";
import { PY_SETS_SCENE_LABELS } from "@/components/animations/python/py-sets-labels";
import { PY_TUPLES_LOOP_LABELS } from "@/components/animations/ambient/python/py-tuples-loop-texts";
import { PY_TUPLES_SCENE_LABELS } from "@/components/animations/python/py-tuples-labels";
import { PY_TYPES_LOOP_LABELS } from "@/components/animations/ambient/python/py-types-loop-texts";
import { PY_TYPES_SCENE_LABELS } from "@/components/animations/python/py-types-labels";
import { PacketsLoop } from "@/components/animations/ambient/networking/packets-loop";
import { PacketsScene } from "@/components/animations/networking/packets-scene";
import { PortsLoop } from "@/components/animations/ambient/networking/ports-loop";
import { PortsScene } from "@/components/animations/networking/ports-scene";
import { PyConditionsLoop } from "@/components/animations/ambient/python/py-conditions-loop";
import { PyConditionsScene } from "@/components/animations/python/py-conditions-scene";
import { PyDictsLoop } from "@/components/animations/ambient/python/py-dicts-loop";
import { PyDictsScene } from "@/components/animations/python/py-dicts-scene";
import { PyExceptionsLoop } from "@/components/animations/ambient/python/py-exceptions-loop";
import { PyExceptionsScene } from "@/components/animations/python/py-exceptions-scene";
import { PyFilesLoop } from "@/components/animations/ambient/python/py-files-loop";
import { PyFilesScene } from "@/components/animations/python/py-files-scene";
import { PyFunctionsLoop } from "@/components/animations/ambient/python/py-functions-loop";
import { PyFunctionsScene } from "@/components/animations/python/py-functions-scene";
import { PyListsLoop } from "@/components/animations/ambient/python/py-lists-loop";
import { PyListsScene } from "@/components/animations/python/py-lists-scene";
import { PyLoopsLoop } from "@/components/animations/ambient/python/py-loops-loop";
import { PyLoopsScene } from "@/components/animations/python/py-loops-scene";
import { PyModulesLoop } from "@/components/animations/ambient/python/py-modules-loop";
import { PyModulesScene } from "@/components/animations/python/py-modules-scene";
import { PyOopLoop } from "@/components/animations/ambient/python/py-oop-loop";
import { PyOopScene } from "@/components/animations/python/py-oop-scene";
import { PyOperatorsLoop } from "@/components/animations/ambient/python/py-operators-loop";
import { PyOperatorsScene } from "@/components/animations/python/py-operators-scene";
import { PySetsLoop } from "@/components/animations/ambient/python/py-sets-loop";
import { PySetsScene } from "@/components/animations/python/py-sets-scene";
import { PyTuplesLoop } from "@/components/animations/ambient/python/py-tuples-loop";
import { PyTuplesScene } from "@/components/animations/python/py-tuples-scene";
import { PyTypesLoop } from "@/components/animations/ambient/python/py-types-loop";
import { PyTypesScene } from "@/components/animations/python/py-types-scene";
import { PyVariablesLoop } from "@/components/animations/ambient/python/py-variables-loop";
import { PyVariablesScene, PY_VARIABLES_SCENE_LABELS } from "@/components/animations/python/py-variables-scene";
import { RB_ACTUATORS_GRAPH } from "@/components/animations/robotics/rb-actuators-graph";
import { RB_ACTUATORS_LABELS } from "@/components/animations/robotics/rb-actuators-labels";
import { RB_AI_GRAPH } from "@/components/animations/robotics/rb-ai-graph";
import { RB_AI_LABELS } from "@/components/animations/robotics/rb-ai-labels";
import { RB_FRAMES_GRAPH } from "@/components/animations/robotics/rb-frames-graph";
import { RB_FRAMES_LABELS } from "@/components/animations/robotics/rb-frames-labels";
import { RB_FSM_GRAPH } from "@/components/animations/robotics/rb-fsm-graph";
import { RB_FSM_LABELS } from "@/components/animations/robotics/rb-fsm-labels";
import { RB_IK_GRAPH } from "@/components/animations/robotics/rb-ik-graph";
import { RB_IK_LABELS } from "@/components/animations/robotics/rb-ik-labels";
import { RB_KINEMATICS_GRAPH } from "@/components/animations/robotics/rb-kinematics-graph";
import { RB_KINEMATICS_LABELS } from "@/components/animations/robotics/rb-kinematics-labels";
import { RB_LOCALIZATION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-localization-loop-texts";
import { RB_LOCALIZATION_SCENE_LABELS } from "@/components/animations/robotics/rb-localization-labels";
import { RB_PID_GRAPH } from "@/components/animations/robotics/rb-pid-graph";
import { RB_PID_LABELS } from "@/components/animations/robotics/rb-pid-labels";
import { RB_PLANNING_GRAPH } from "@/components/animations/robotics/rb-planning-graph";
import { RB_PLANNING_LABELS } from "@/components/animations/robotics/rb-planning-labels";
import { RB_ROS_GRAPH } from "@/components/animations/robotics/rb-ros-graph";
import { RB_ROS_LABELS } from "@/components/animations/robotics/rb-ros-labels";
import { RB_SAFETY_GRAPH } from "@/components/animations/robotics/rb-safety-graph";
import { RB_SAFETY_LABELS } from "@/components/animations/robotics/rb-safety-labels";
import { RB_SEE_THINK_ACT_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-see-think-act-loop-texts";
import { RB_SEE_THINK_ACT_SCENE_LABELS } from "@/components/animations/robotics/rb-see-think-act-labels";
import { RB_SENSORS_GRAPH } from "@/components/animations/robotics/rb-sensors-graph";
import { RB_SENSORS_LABELS } from "@/components/animations/robotics/rb-sensors-labels";
import { RB_SLAM_GRAPH } from "@/components/animations/robotics/rb-slam-graph";
import { RB_SLAM_LABELS } from "@/components/animations/robotics/rb-slam-labels";
import { RB_VISION_GRAPH } from "@/components/animations/robotics/rb-vision-graph";
import { RB_VISION_LABELS } from "@/components/animations/robotics/rb-vision-labels";
import { ROUTER_SWITCH_LOOP_LABELS } from "@/components/animations/ambient/networking/router-switch-loop-texts";
import { ROUTER_SWITCH_SCENE_LABELS } from "@/components/animations/networking/router-switch-labels";
import { RbLocalizationLoop } from "@/components/animations/ambient/robotics/rb-localization-loop";
import { RbLocalizationScene } from "@/components/animations/robotics/rb-localization-scene";
import { RbSeeThinkActLoop } from "@/components/animations/ambient/robotics/rb-see-think-act-loop";
import { RbSeeThinkActScene } from "@/components/animations/robotics/rb-see-think-act-scene";
import { RouterSwitchLoop } from "@/components/animations/ambient/networking/router-switch-loop";
import { RouterSwitchScene } from "@/components/animations/networking/router-switch-scene";
import { SUBNETTING_LOOP_LABELS } from "@/components/animations/ambient/networking/subnetting-loop-texts";
import { SUBNETTING_SCENE_LABELS } from "@/components/animations/networking/subnetting-labels";
import { SubnettingLoop } from "@/components/animations/ambient/networking/subnetting-loop";
import { SubnettingScene } from "@/components/animations/networking/subnetting-scene";
import { TCP_UDP_SCENE_LABELS } from "@/components/animations/networking/tcp-udp-labels";
import { TLS_LOOP_LABELS } from "@/components/animations/ambient/networking/tls-loop-texts";
import { TLS_SCENE_LABELS } from "@/components/animations/networking/tls-labels";
import { TcpUdpLoop } from "@/components/animations/ambient/networking/tcp-udp-loop";
import { TcpUdpScene } from "@/components/animations/networking/tcp-udp-scene";
import { TlsLoop } from "@/components/animations/ambient/networking/tls-loop";
import { TlsScene } from "@/components/animations/networking/tls-scene";
import { VPN_LOOP_LABELS } from "@/components/animations/ambient/networking/vpn-loop-texts";
import { VPN_SCENE_LABELS } from "@/components/animations/networking/vpn-labels";
import { VpnLoop } from "@/components/animations/ambient/networking/vpn-loop";
import { VpnScene } from "@/components/animations/networking/vpn-scene";
import { dhcp } from "./content/dhcp";
import { dns } from "./content/dns";
import { firewall } from "./content/firewall";
import { httpHttps } from "./content/http-https";
import { ipAddress } from "./content/ip-address";
import { macAddress } from "./content/mac-address";
import { makeAnatomyScene } from "@/components/animations/archetypes/anatomy";
import { makeCompareScene } from "@/components/animations/archetypes/compare";
import { makeFlowScene } from "@/components/animations/archetypes/flow";
import { makeMapScene } from "@/components/animations/archetypes/map";
import { makeSequenceScene } from "@/components/animations/archetypes/sequence";
import { makeStateMachineScene } from "@/components/animations/archetypes/state-machine";
import { makeTimelineScene } from "@/components/animations/archetypes/timeline";
import { nat } from "./content/nat";
import { osi } from "./content/osi";
import { packets } from "./content/packets";
import { ports } from "./content/ports";
import { pyConditions } from "./content/py-conditions";
import { pyDicts } from "./content/py-dicts";
import { pyExceptions } from "./content/py-exceptions";
import { pyFiles } from "./content/py-files";
import { pyFunctions } from "./content/py-functions";
import { pyLibraries } from "./content/py-libraries";
import { pyLists } from "./content/py-lists";
import { pyLoops } from "./content/py-loops";
import { pyModules } from "./content/py-modules";
import { pyOop } from "./content/py-oop";
import { pyOperators } from "./content/py-operators";
import { pySets } from "./content/py-sets";
import { pyTuples } from "./content/py-tuples";
import { pyTypes } from "./content/py-types";
import { pyVariables } from "./content/py-variables";
import { rbActuators } from "./content/rb-actuators";
import { rbAi } from "./content/rb-ai";
import { rbFrames } from "./content/rb-frames";
import { rbFsm } from "./content/rb-fsm";
import { rbIk } from "./content/rb-ik";
import { rbKinematics } from "./content/rb-kinematics";
import { rbLocalization } from "./content/rb-localization";
import { rbPid } from "./content/rb-pid";
import { rbPlanning } from "./content/rb-planning";
import { rbRos } from "./content/rb-ros";
import { rbSafety } from "./content/rb-safety";
import { rbSeeThinkAct } from "./content/rb-see-think-act";
import { rbSensors } from "./content/rb-sensors";
import { rbSlam } from "./content/rb-slam";
import { rbVision } from "./content/rb-vision";
import { routerSwitch } from "./content/router-switch";
import { subnetting } from "./content/subnetting";
import { tcpUdp } from "./content/tcp-udp";
import { tls } from "./content/tls";
import { vpn } from "./content/vpn";

export const SCENE_REGISTRY: Record<string, GuidedSceneEntry> = {
  "ip-address": guided(IpAddressScene, IP_ADDRESS_SCENE_LABELS),
  "dns": guided(DnsScene, DNS_SCENE_LABELS),
  "ports": guided(PortsScene, PORTS_SCENE_LABELS),
  "mac-address": guided(MacAddressScene, MAC_ADDRESS_SCENE_LABELS),
  "packets": guided(PacketsScene, PACKETS_SCENE_LABELS),
  "nat": guided(NatScene, NAT_SCENE_LABELS),
  "dhcp": guided(DhcpScene, DHCP_SCENE_LABELS),
  "osi": guided(OsiScene, OSI_SCENE_LABELS),
  "subnetting": guided(SubnettingScene, SUBNETTING_SCENE_LABELS),
  "router-switch": guided(RouterSwitchScene, ROUTER_SWITCH_SCENE_LABELS),
  "tcp-udp": guided(TcpUdpScene, TCP_UDP_SCENE_LABELS),
  "http-https": guided(HttpHttpsScene, HTTP_HTTPS_SCENE_LABELS),
  "tls": guided(TlsScene, TLS_SCENE_LABELS),
  "firewall": guided(FirewallScene, FIREWALL_SCENE_LABELS),
  "vpn": guided(VpnScene, VPN_SCENE_LABELS),
  "rb-see-think-act": guided(RbSeeThinkActScene, RB_SEE_THINK_ACT_SCENE_LABELS),
  "rb-actuators": guided(makeCompareScene(RB_ACTUATORS_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · COMPARE" }), RB_ACTUATORS_LABELS),
  "rb-sensors": guided(makeAnatomyScene(RB_SENSORS_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · ANATOMY" }), RB_SENSORS_LABELS),
  "rb-pid": guided(makeFlowScene(RB_PID_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · FLOW" }), RB_PID_LABELS),
  "rb-fsm": guided(makeStateMachineScene(RB_FSM_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · STATE-MACHINE" }), RB_FSM_LABELS),
  "rb-frames": guided(makeMapScene(RB_FRAMES_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · MAP" }), RB_FRAMES_LABELS),
  "rb-kinematics": guided(makeAnatomyScene(RB_KINEMATICS_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · ANATOMY" }), RB_KINEMATICS_LABELS),
  "rb-ik": guided(makeSequenceScene(RB_IK_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · SEQUENCE" }), RB_IK_LABELS),
  "rb-localization": guided(RbLocalizationScene, RB_LOCALIZATION_SCENE_LABELS),
  "rb-slam": guided(makeMapScene(RB_SLAM_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · MAP" }), RB_SLAM_LABELS),
  "rb-planning": guided(makeMapScene(RB_PLANNING_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · MAP" }), RB_PLANNING_LABELS),
  "rb-vision": guided(makeFlowScene(RB_VISION_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · FLOW" }), RB_VISION_LABELS),
  "rb-ros": guided(makeFlowScene(RB_ROS_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · FLOW" }), RB_ROS_LABELS),
  "rb-ai": guided(makeTimelineScene(RB_AI_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · TIMELINE" }), RB_AI_LABELS),
  "rb-safety": guided(makeCompareScene(RB_SAFETY_GRAPH, { accentVar: "var(--mod-robotics)", dwg: "DWG ROBOTICS · COMPARE" }), RB_SAFETY_LABELS),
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
};

export const AMBIENT_REGISTRY: Record<string, AmbientSceneEntry> = {
  "ip-address": {
    Loop: IpAddressLoop,
    desc: DESC_IP_ADDRESS,
    bespoke: true,
  },
  "dns": {
    Loop: DnsLoop,
    desc: DESC_DNS,
    bespoke: true,
  },
  "ports": {
    Loop: PortsLoop,
    desc: PORTS_LOOP_LABELS,
    bespoke: true,
  },
  "mac-address": {
    Loop: MacAddressLoop,
    desc: MAC_ADDRESS_LOOP_LABELS,
    bespoke: true,
  },
  "packets": {
    Loop: PacketsLoop,
    desc: PACKETS_LOOP_LABELS,
    bespoke: true,
  },
  "nat": {
    Loop: NatLoop,
    desc: NAT_LOOP_LABELS,
    bespoke: true,
  },
  "dhcp": {
    Loop: DhcpLoop,
    desc: DHCP_LOOP_LABELS,
    bespoke: true,
  },
  "osi": {
    Loop: OsiLoop,
    desc: OSI_LOOP_LABELS,
    bespoke: true,
  },
  "subnetting": {
    Loop: SubnettingLoop,
    desc: SUBNETTING_LOOP_LABELS,
    bespoke: true,
  },
  "router-switch": {
    Loop: RouterSwitchLoop,
    desc: ROUTER_SWITCH_LOOP_LABELS,
    bespoke: true,
  },
  "tcp-udp": {
    Loop: TcpUdpLoop,
    desc: DESC_TCP_UDP,
    bespoke: true,
  },
  "http-https": {
    Loop: HttpHttpsLoop,
    desc: HTTP_HTTPS_LOOP_LABELS,
    bespoke: true,
  },
  "tls": {
    Loop: TlsLoop,
    desc: TLS_LOOP_LABELS,
    bespoke: true,
  },
  "firewall": {
    Loop: FirewallLoop,
    desc: FIREWALL_LOOP_LABELS,
    bespoke: true,
  },
  "vpn": {
    Loop: VpnLoop,
    desc: VPN_LOOP_LABELS,
    bespoke: true,
  },
  "rb-see-think-act": {
    Loop: RbSeeThinkActLoop,
    desc: RB_SEE_THINK_ACT_LOOP_LABELS,
    bespoke: true,
  },
  "rb-localization": {
    Loop: RbLocalizationLoop,
    desc: RB_LOCALIZATION_LOOP_LABELS,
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
};

export const EAGER_CONTENT: Record<string, BilingualConcept> = {
  "ip-address": ipAddress,
  "dns": dns,
  "ports": ports,
  "mac-address": macAddress,
  "packets": packets,
  "nat": nat,
  "dhcp": dhcp,
  "osi": osi,
  "subnetting": subnetting,
  "router-switch": routerSwitch,
  "tcp-udp": tcpUdp,
  "http-https": httpHttps,
  "tls": tls,
  "firewall": firewall,
  "vpn": vpn,
  "rb-see-think-act": rbSeeThinkAct,
  "rb-actuators": rbActuators,
  "rb-sensors": rbSensors,
  "rb-pid": rbPid,
  "rb-fsm": rbFsm,
  "rb-frames": rbFrames,
  "rb-kinematics": rbKinematics,
  "rb-ik": rbIk,
  "rb-localization": rbLocalization,
  "rb-slam": rbSlam,
  "rb-planning": rbPlanning,
  "rb-vision": rbVision,
  "rb-ros": rbRos,
  "rb-ai": rbAi,
  "rb-safety": rbSafety,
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
};

/* ---------- per-course engine fallbacks (Q7.3; from course.yaml storyboard pointers) ---------- */
import { NetworkingStory, NETWORKING_STORY_LABELS } from "@/components/animations/storyboards";
import { NetworkingAmbient, NETWORKING_AMBIENT_LABELS } from "@/components/animations/ambient/module-ambient";
import { RoboticsStory, ROBOTICS_STORY_LABELS } from "@/components/animations/storyboards";
import { RoboticsAmbient, ROBOTICS_AMBIENT_LABELS } from "@/components/animations/ambient/module-ambient";
import { PythonStory, PYTHON_STORY_LABELS } from "@/components/animations/storyboards";
import { PythonAmbient, PYTHON_AMBIENT_LABELS } from "@/components/animations/ambient/module-ambient";

export const COURSE_FALLBACKS: Record<string, CourseFallback> = {
  "networking": {
    story: guided(NetworkingStory, NETWORKING_STORY_LABELS, false),
    ambient: { Loop: NetworkingAmbient, desc: NETWORKING_AMBIENT_LABELS, bespoke: false },
  },
  "robotics": {
    story: guided(RoboticsStory, ROBOTICS_STORY_LABELS, false),
    ambient: { Loop: RoboticsAmbient, desc: ROBOTICS_AMBIENT_LABELS, bespoke: false },
  },
  "python": {
    story: guided(PythonStory, PYTHON_STORY_LABELS, false),
    ambient: { Loop: PythonAmbient, desc: PYTHON_AMBIENT_LABELS, bespoke: false },
  },
};

export const DEFAULT_COURSE_FALLBACK: CourseFallback = COURSE_FALLBACKS["networking"];

export const GENERATED_STORYBOARD_LABELS: Record<string, Record<Lang, unknown>> = {
  "networking": NETWORKING_STORY_LABELS,
  "robotics": ROBOTICS_STORY_LABELS,
  "python": PYTHON_STORY_LABELS,
};
