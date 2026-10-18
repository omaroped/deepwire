/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Lazy loaders — one static import() path per concept so Turbopack
 * splits one chunk per concept (M85 diet). Desc data rides statically
 * (bilingual one-liners, a few KB). Consumed by animations/lazy-registry.tsx. */
import type React from "react";
import { GL, AL } from "@/components/animations/entry-helpers";
import type { GuidedLoader, AmbientLoader, GuidedSceneProps, AmbientSceneEntry } from "@/components/animations/entry-helpers";
import type { BilingualConcept } from "@/content/types";
import type { Lang } from "@/lib/i18n/dictionaries";

import { DESC_DNS } from "@/components/animations/loop-descriptions";
import { DESC_IP_ADDRESS } from "@/components/animations/loop-descriptions";
import { DESC_PY_VARIABLES } from "@/components/animations/loop-descriptions";
import { DESC_TCP_UDP } from "@/components/animations/loop-descriptions";
import { DHCP_LOOP_LABELS } from "@/components/animations/ambient/networking/dhcp-loop-texts";
import { FIREWALL_LOOP_LABELS } from "@/components/animations/ambient/networking/firewall-loop-texts";
import { HTTP_HTTPS_LOOP_LABELS } from "@/components/animations/ambient/networking/http-https-loop-texts";
import { MAC_ADDRESS_LOOP_LABELS } from "@/components/animations/ambient/networking/mac-address-loop-texts";
import { NAT_LOOP_LABELS } from "@/components/animations/ambient/networking/nat-loop-texts";
import { OSI_LOOP_LABELS } from "@/components/animations/ambient/networking/osi-loop-texts";
import { PACKETS_LOOP_LABELS } from "@/components/animations/ambient/networking/packets-loop-texts";
import { PORTS_LOOP_LABELS } from "@/components/animations/ambient/networking/ports-loop-texts";
import { PY_CONDITIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-conditions-loop-texts";
import { PY_DICTS_LOOP_LABELS } from "@/components/animations/ambient/python/py-dicts-loop-texts";
import { PY_EXCEPTIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-exceptions-loop-texts";
import { PY_FILES_LOOP_LABELS } from "@/components/animations/ambient/python/py-files-loop-texts";
import { PY_FUNCTIONS_LOOP_LABELS } from "@/components/animations/ambient/python/py-functions-loop-texts";
import { PY_LIBRARIES_LOOP_LABELS } from "@/components/animations/ambient/python/py-libraries-loop-texts";
import { PY_LISTS_LOOP_LABELS } from "@/components/animations/ambient/python/py-lists-loop-texts";
import { PY_LOOPS_LOOP_LABELS } from "@/components/animations/ambient/python/py-loops-loop-texts";
import { PY_MODULES_LOOP_LABELS } from "@/components/animations/ambient/python/py-modules-loop-texts";
import { PY_OOP_LOOP_LABELS } from "@/components/animations/ambient/python/py-oop-loop-texts";
import { PY_OPERATORS_LOOP_LABELS } from "@/components/animations/ambient/python/py-operators-loop-texts";
import { PY_SETS_LOOP_LABELS } from "@/components/animations/ambient/python/py-sets-loop-texts";
import { PY_TUPLES_LOOP_LABELS } from "@/components/animations/ambient/python/py-tuples-loop-texts";
import { PY_TYPES_LOOP_LABELS } from "@/components/animations/ambient/python/py-types-loop-texts";
import { RB_ACTUATORS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-actuators-loop-texts";
import { RB_AI_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-ai-loop-texts";
import { RB_FRAMES_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-frames-loop-texts";
import { RB_FSM_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-fsm-loop-texts";
import { RB_IK_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-ik-loop-texts";
import { RB_KINEMATICS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-kinematics-loop-texts";
import { RB_LOCALIZATION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-localization-loop-texts";
import { RB_PID_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-pid-loop-texts";
import { RB_PLANNING_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-planning-loop-texts";
import { RB_ROS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-ros-loop-texts";
import { RB_SAFETY_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-safety-loop-texts";
import { RB_SEE_THINK_ACT_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-see-think-act-loop-texts";
import { RB_SENSORS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-sensors-loop-texts";
import { RB_SLAM_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-slam-loop-texts";
import { RB_VISION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-vision-loop-texts";
import { ROUTER_SWITCH_LOOP_LABELS } from "@/components/animations/ambient/networking/router-switch-loop-texts";
import { SUBNETTING_LOOP_LABELS } from "@/components/animations/ambient/networking/subnetting-loop-texts";
import { TLS_LOOP_LABELS } from "@/components/animations/ambient/networking/tls-loop-texts";
import { VPN_LOOP_LABELS } from "@/components/animations/ambient/networking/vpn-loop-texts";

export const GENERATED_GUIDED_LOADERS: Record<string, GuidedLoader> = {
"ip-address": GL(() => Promise.all([import("@/components/animations/networking/ip-address-scene"), import("@/components/animations/networking/ip-address-labels")]).then(([s, l]) => ({ Scene: s.IpAddressScene, labels: l.IP_ADDRESS_SCENE_LABELS }))),
"dns": GL(() => Promise.all([import("@/components/animations/networking/dns-scene"), import("@/components/animations/networking/dns-labels")]).then(([s, l]) => ({ Scene: s.DnsScene, labels: l.DNS_SCENE_LABELS }))),
"ports": GL(() => Promise.all([import("@/components/animations/networking/ports-scene"), import("@/components/animations/networking/ports-labels")]).then(([s, l]) => ({ Scene: s.PortsScene, labels: l.PORTS_SCENE_LABELS }))),
"mac-address": GL(() => Promise.all([import("@/components/animations/networking/mac-address-scene"), import("@/components/animations/networking/mac-address-labels")]).then(([s, l]) => ({ Scene: s.MacAddressScene, labels: l.MAC_ADDRESS_SCENE_LABELS }))),
"packets": GL(() => Promise.all([import("@/components/animations/networking/packets-scene"), import("@/components/animations/networking/packets-labels")]).then(([s, l]) => ({ Scene: s.PacketsScene, labels: l.PACKETS_SCENE_LABELS }))),
"nat": GL(() => Promise.all([import("@/components/animations/networking/nat-scene"), import("@/components/animations/networking/nat-labels")]).then(([s, l]) => ({ Scene: s.NatScene, labels: l.NAT_SCENE_LABELS }))),
"dhcp": GL(() => Promise.all([import("@/components/animations/networking/dhcp-scene"), import("@/components/animations/networking/dhcp-labels")]).then(([s, l]) => ({ Scene: s.DhcpScene, labels: l.DHCP_SCENE_LABELS }))),
"osi": GL(() => Promise.all([import("@/components/animations/networking/osi-scene"), import("@/components/animations/networking/osi-labels")]).then(([s, l]) => ({ Scene: s.OsiScene, labels: l.OSI_SCENE_LABELS }))),
"subnetting": GL(() => Promise.all([import("@/components/animations/networking/subnetting-scene"), import("@/components/animations/networking/subnetting-labels")]).then(([s, l]) => ({ Scene: s.SubnettingScene, labels: l.SUBNETTING_SCENE_LABELS }))),
"router-switch": GL(() => Promise.all([import("@/components/animations/networking/router-switch-scene"), import("@/components/animations/networking/router-switch-labels")]).then(([s, l]) => ({ Scene: s.RouterSwitchScene, labels: l.ROUTER_SWITCH_SCENE_LABELS }))),
"tcp-udp": GL(() => Promise.all([import("@/components/animations/networking/tcp-udp-scene"), import("@/components/animations/networking/tcp-udp-labels")]).then(([s, l]) => ({ Scene: s.TcpUdpScene, labels: l.TCP_UDP_SCENE_LABELS }))),
"http-https": GL(() => Promise.all([import("@/components/animations/networking/http-https-scene"), import("@/components/animations/networking/http-https-labels")]).then(([s, l]) => ({ Scene: s.HttpHttpsScene, labels: l.HTTP_HTTPS_SCENE_LABELS }))),
"tls": GL(() => Promise.all([import("@/components/animations/networking/tls-scene"), import("@/components/animations/networking/tls-labels")]).then(([s, l]) => ({ Scene: s.TlsScene, labels: l.TLS_SCENE_LABELS }))),
"firewall": GL(() => Promise.all([import("@/components/animations/networking/firewall-scene"), import("@/components/animations/networking/firewall-labels")]).then(([s, l]) => ({ Scene: s.FirewallScene, labels: l.FIREWALL_SCENE_LABELS }))),
"vpn": GL(() => Promise.all([import("@/components/animations/networking/vpn-scene"), import("@/components/animations/networking/vpn-labels")]).then(([s, l]) => ({ Scene: s.VpnScene, labels: l.VPN_SCENE_LABELS }))),
"rb-see-think-act": GL(() => Promise.all([import("@/components/animations/robotics/rb-see-think-act-scene"), import("@/components/animations/robotics/rb-see-think-act-labels")]).then(([s, l]) => ({ Scene: s.RbSeeThinkActScene, labels: l.RB_SEE_THINK_ACT_SCENE_LABELS }))),
"rb-actuators": GL(() => Promise.all([import("@/components/animations/robotics/rb-actuators-scene"), import("@/components/animations/robotics/rb-actuators-scene-labels")]).then(([s, l]) => ({ Scene: s.RbActuatorsScene, labels: l.RB_ACTUATORS_SCENE_LABELS }))),
"rb-sensors": GL(() => Promise.all([import("@/components/animations/robotics/rb-sensors-scene"), import("@/components/animations/robotics/rb-sensors-scene-labels")]).then(([s, l]) => ({ Scene: s.RbSensorsScene, labels: l.RB_SENSORS_SCENE_LABELS }))),
"rb-pid": GL(() => Promise.all([import("@/components/animations/robotics/rb-pid-scene"), import("@/components/animations/robotics/rb-pid-scene-labels")]).then(([s, l]) => ({ Scene: s.RbPidScene, labels: l.RB_PID_SCENE_LABELS }))),
"rb-fsm": GL(() => Promise.all([import("@/components/animations/robotics/rb-fsm-scene"), import("@/components/animations/robotics/rb-fsm-scene-labels")]).then(([s, l]) => ({ Scene: s.RbFsmScene, labels: l.RB_FSM_SCENE_LABELS }))),
"rb-frames": GL(() => Promise.all([import("@/components/animations/robotics/rb-frames-scene"), import("@/components/animations/robotics/rb-frames-scene-labels")]).then(([s, l]) => ({ Scene: s.RbFramesScene, labels: l.RB_FRAMES_SCENE_LABELS }))),
"rb-kinematics": GL(() => Promise.all([import("@/components/animations/robotics/rb-kinematics-scene"), import("@/components/animations/robotics/rb-kinematics-scene-labels")]).then(([s, l]) => ({ Scene: s.RbKinematicsScene, labels: l.RB_KINEMATICS_SCENE_LABELS }))),
"rb-ik": GL(() => Promise.all([import("@/components/animations/robotics/rb-ik-scene"), import("@/components/animations/robotics/rb-ik-scene-labels")]).then(([s, l]) => ({ Scene: s.RbIkScene, labels: l.RB_IK_SCENE_LABELS }))),
"rb-localization": GL(() => Promise.all([import("@/components/animations/robotics/rb-localization-scene"), import("@/components/animations/robotics/rb-localization-labels")]).then(([s, l]) => ({ Scene: s.RbLocalizationScene, labels: l.RB_LOCALIZATION_SCENE_LABELS }))),
"rb-slam": GL(() => Promise.all([import("@/components/animations/robotics/rb-slam-scene"), import("@/components/animations/robotics/rb-slam-scene-labels")]).then(([s, l]) => ({ Scene: s.RbSlamScene, labels: l.RB_SLAM_SCENE_LABELS }))),
"rb-planning": GL(() => Promise.all([import("@/components/animations/robotics/rb-planning-scene"), import("@/components/animations/robotics/rb-planning-scene-labels")]).then(([s, l]) => ({ Scene: s.RbPlanningScene, labels: l.RB_PLANNING_SCENE_LABELS }))),
"rb-vision": GL(() => Promise.all([import("@/components/animations/robotics/rb-vision-scene"), import("@/components/animations/robotics/rb-vision-scene-labels")]).then(([s, l]) => ({ Scene: s.RbVisionScene, labels: l.RB_VISION_SCENE_LABELS }))),
"rb-ros": GL(() => Promise.all([import("@/components/animations/robotics/rb-ros-scene"), import("@/components/animations/robotics/rb-ros-scene-labels")]).then(([s, l]) => ({ Scene: s.RbRosScene, labels: l.RB_ROS_SCENE_LABELS }))),
"rb-ai": GL(() => Promise.all([import("@/components/animations/robotics/rb-ai-scene"), import("@/components/animations/robotics/rb-ai-scene-labels")]).then(([s, l]) => ({ Scene: s.RbAiScene, labels: l.RB_AI_SCENE_LABELS }))),
"rb-safety": GL(() => Promise.all([import("@/components/animations/robotics/rb-safety-scene"), import("@/components/animations/robotics/rb-safety-scene-labels")]).then(([s, l]) => ({ Scene: s.RbSafetyScene, labels: l.RB_SAFETY_SCENE_LABELS }))),
"py-variables": GL(() => import("@/components/animations/python/py-variables-scene").then((m) => ({ Scene: m.PyVariablesScene, labels: m.PY_VARIABLES_SCENE_LABELS }))),
"py-types": GL(() => Promise.all([import("@/components/animations/python/py-types-scene"), import("@/components/animations/python/py-types-labels")]).then(([s, l]) => ({ Scene: s.PyTypesScene, labels: l.PY_TYPES_SCENE_LABELS }))),
"py-operators": GL(() => Promise.all([import("@/components/animations/python/py-operators-scene"), import("@/components/animations/python/py-operators-labels")]).then(([s, l]) => ({ Scene: s.PyOperatorsScene, labels: l.PY_OPERATORS_SCENE_LABELS }))),
"py-conditions": GL(() => Promise.all([import("@/components/animations/python/py-conditions-scene"), import("@/components/animations/python/py-conditions-labels")]).then(([s, l]) => ({ Scene: s.PyConditionsScene, labels: l.PY_CONDITIONS_SCENE_LABELS }))),
"py-loops": GL(() => Promise.all([import("@/components/animations/python/py-loops-scene"), import("@/components/animations/python/py-loops-labels")]).then(([s, l]) => ({ Scene: s.PyLoopsScene, labels: l.PY_LOOPS_SCENE_LABELS }))),
"py-functions": GL(() => Promise.all([import("@/components/animations/python/py-functions-scene"), import("@/components/animations/python/py-functions-labels")]).then(([s, l]) => ({ Scene: s.PyFunctionsScene, labels: l.PY_FUNCTIONS_SCENE_LABELS }))),
"py-lists": GL(() => Promise.all([import("@/components/animations/python/py-lists-scene"), import("@/components/animations/python/py-lists-labels")]).then(([s, l]) => ({ Scene: s.PyListsScene, labels: l.PY_LISTS_SCENE_LABELS }))),
"py-dicts": GL(() => Promise.all([import("@/components/animations/python/py-dicts-scene"), import("@/components/animations/python/py-dicts-labels")]).then(([s, l]) => ({ Scene: s.PyDictsScene, labels: l.PY_DICTS_SCENE_LABELS }))),
"py-sets": GL(() => Promise.all([import("@/components/animations/python/py-sets-scene"), import("@/components/animations/python/py-sets-labels")]).then(([s, l]) => ({ Scene: s.PySetsScene, labels: l.PY_SETS_SCENE_LABELS }))),
"py-tuples": GL(() => Promise.all([import("@/components/animations/python/py-tuples-scene"), import("@/components/animations/python/py-tuples-labels")]).then(([s, l]) => ({ Scene: s.PyTuplesScene, labels: l.PY_TUPLES_SCENE_LABELS }))),
"py-oop": GL(() => Promise.all([import("@/components/animations/python/py-oop-scene"), import("@/components/animations/python/py-oop-labels")]).then(([s, l]) => ({ Scene: s.PyOopScene, labels: l.PY_OOP_SCENE_LABELS }))),
"py-modules": GL(() => Promise.all([import("@/components/animations/python/py-modules-scene"), import("@/components/animations/python/py-modules-labels")]).then(([s, l]) => ({ Scene: s.PyModulesScene, labels: l.PY_MODULES_SCENE_LABELS }))),
"py-files": GL(() => Promise.all([import("@/components/animations/python/py-files-scene"), import("@/components/animations/python/py-files-labels")]).then(([s, l]) => ({ Scene: s.PyFilesScene, labels: l.PY_FILES_SCENE_LABELS }))),
"py-exceptions": GL(() => Promise.all([import("@/components/animations/python/py-exceptions-scene"), import("@/components/animations/python/py-exceptions-labels")]).then(([s, l]) => ({ Scene: s.PyExceptionsScene, labels: l.PY_EXCEPTIONS_SCENE_LABELS }))),
"py-libraries": GL(() => Promise.all([import("@/components/animations/python/py-libraries-scene"), import("@/components/animations/python/py-libraries-labels")]).then(([s, l]) => ({ Scene: s.PyLibrariesScene, labels: l.PY_LIBRARIES_SCENE_LABELS }))),
};

export const GENERATED_AMBIENT_LOADERS: Record<string, AmbientLoader> = {
"ip-address": AL(() => import("@/components/animations/ambient/networking/ip-address-loop").then((m) => ({ Loop: m.IpAddressLoop, desc: DESC_IP_ADDRESS }))),
"dns": AL(() => import("@/components/animations/ambient/networking/dns-loop").then((m) => ({ Loop: m.DnsLoop, desc: DESC_DNS }))),
"ports": AL(() => import("@/components/animations/ambient/networking/ports-loop").then((m) => ({ Loop: m.PortsLoop, desc: PORTS_LOOP_LABELS }))),
"mac-address": AL(() => import("@/components/animations/ambient/networking/mac-address-loop").then((m) => ({ Loop: m.MacAddressLoop, desc: MAC_ADDRESS_LOOP_LABELS }))),
"packets": AL(() => import("@/components/animations/ambient/networking/packets-loop").then((m) => ({ Loop: m.PacketsLoop, desc: PACKETS_LOOP_LABELS }))),
"nat": AL(() => import("@/components/animations/ambient/networking/nat-loop").then((m) => ({ Loop: m.NatLoop, desc: NAT_LOOP_LABELS }))),
"dhcp": AL(() => import("@/components/animations/ambient/networking/dhcp-loop").then((m) => ({ Loop: m.DhcpLoop, desc: DHCP_LOOP_LABELS }))),
"osi": AL(() => import("@/components/animations/ambient/networking/osi-loop").then((m) => ({ Loop: m.OsiLoop, desc: OSI_LOOP_LABELS }))),
"subnetting": AL(() => import("@/components/animations/ambient/networking/subnetting-loop").then((m) => ({ Loop: m.SubnettingLoop, desc: SUBNETTING_LOOP_LABELS }))),
"router-switch": AL(() => import("@/components/animations/ambient/networking/router-switch-loop").then((m) => ({ Loop: m.RouterSwitchLoop, desc: ROUTER_SWITCH_LOOP_LABELS }))),
"tcp-udp": AL(() => import("@/components/animations/ambient/networking/tcp-udp-loop").then((m) => ({ Loop: m.TcpUdpLoop, desc: DESC_TCP_UDP }))),
"http-https": AL(() => import("@/components/animations/ambient/networking/http-https-loop").then((m) => ({ Loop: m.HttpHttpsLoop, desc: HTTP_HTTPS_LOOP_LABELS }))),
"tls": AL(() => import("@/components/animations/ambient/networking/tls-loop").then((m) => ({ Loop: m.TlsLoop, desc: TLS_LOOP_LABELS }))),
"firewall": AL(() => import("@/components/animations/ambient/networking/firewall-loop").then((m) => ({ Loop: m.FirewallLoop, desc: FIREWALL_LOOP_LABELS }))),
"vpn": AL(() => import("@/components/animations/ambient/networking/vpn-loop").then((m) => ({ Loop: m.VpnLoop, desc: VPN_LOOP_LABELS }))),
"rb-see-think-act": AL(() => import("@/components/animations/ambient/robotics/rb-see-think-act-loop").then((m) => ({ Loop: m.RbSeeThinkActLoop, desc: RB_SEE_THINK_ACT_LOOP_LABELS }))),
"rb-actuators": AL(() => import("@/components/animations/ambient/robotics/rb-actuators-loop").then((m) => ({ Loop: m.RbActuatorsLoop, desc: RB_ACTUATORS_LOOP_LABELS }))),
"rb-sensors": AL(() => import("@/components/animations/ambient/robotics/rb-sensors-loop").then((m) => ({ Loop: m.RbSensorsLoop, desc: RB_SENSORS_LOOP_LABELS }))),
"rb-pid": AL(() => import("@/components/animations/ambient/robotics/rb-pid-loop").then((m) => ({ Loop: m.RbPidLoop, desc: RB_PID_LOOP_LABELS }))),
"rb-fsm": AL(() => import("@/components/animations/ambient/robotics/rb-fsm-loop").then((m) => ({ Loop: m.RbFsmLoop, desc: RB_FSM_LOOP_LABELS }))),
"rb-frames": AL(() => import("@/components/animations/ambient/robotics/rb-frames-loop").then((m) => ({ Loop: m.RbFramesLoop, desc: RB_FRAMES_LOOP_LABELS }))),
"rb-kinematics": AL(() => import("@/components/animations/ambient/robotics/rb-kinematics-loop").then((m) => ({ Loop: m.RbKinematicsLoop, desc: RB_KINEMATICS_LOOP_LABELS }))),
"rb-ik": AL(() => import("@/components/animations/ambient/robotics/rb-ik-loop").then((m) => ({ Loop: m.RbIkLoop, desc: RB_IK_LOOP_LABELS }))),
"rb-localization": AL(() => import("@/components/animations/ambient/robotics/rb-localization-loop").then((m) => ({ Loop: m.RbLocalizationLoop, desc: RB_LOCALIZATION_LOOP_LABELS }))),
"rb-slam": AL(() => import("@/components/animations/ambient/robotics/rb-slam-loop").then((m) => ({ Loop: m.RbSlamLoop, desc: RB_SLAM_LOOP_LABELS }))),
"rb-planning": AL(() => import("@/components/animations/ambient/robotics/rb-planning-loop").then((m) => ({ Loop: m.RbPlanningLoop, desc: RB_PLANNING_LOOP_LABELS }))),
"rb-vision": AL(() => import("@/components/animations/ambient/robotics/rb-vision-loop").then((m) => ({ Loop: m.RbVisionLoop, desc: RB_VISION_LOOP_LABELS }))),
"rb-ros": AL(() => import("@/components/animations/ambient/robotics/rb-ros-loop").then((m) => ({ Loop: m.RbRosLoop, desc: RB_ROS_LOOP_LABELS }))),
"rb-ai": AL(() => import("@/components/animations/ambient/robotics/rb-ai-loop").then((m) => ({ Loop: m.RbAiLoop, desc: RB_AI_LOOP_LABELS }))),
"rb-safety": AL(() => import("@/components/animations/ambient/robotics/rb-safety-loop").then((m) => ({ Loop: m.RbSafetyLoop, desc: RB_SAFETY_LOOP_LABELS }))),
"py-variables": AL(() => import("@/components/animations/ambient/python/py-variables-loop").then((m) => ({ Loop: m.PyVariablesLoop, desc: DESC_PY_VARIABLES }))),
"py-types": AL(() => import("@/components/animations/ambient/python/py-types-loop").then((m) => ({ Loop: m.PyTypesLoop, desc: PY_TYPES_LOOP_LABELS }))),
"py-operators": AL(() => import("@/components/animations/ambient/python/py-operators-loop").then((m) => ({ Loop: m.PyOperatorsLoop, desc: PY_OPERATORS_LOOP_LABELS }))),
"py-conditions": AL(() => import("@/components/animations/ambient/python/py-conditions-loop").then((m) => ({ Loop: m.PyConditionsLoop, desc: PY_CONDITIONS_LOOP_LABELS }))),
"py-loops": AL(() => import("@/components/animations/ambient/python/py-loops-loop").then((m) => ({ Loop: m.PyLoopsLoop, desc: PY_LOOPS_LOOP_LABELS }))),
"py-functions": AL(() => import("@/components/animations/ambient/python/py-functions-loop").then((m) => ({ Loop: m.PyFunctionsLoop, desc: PY_FUNCTIONS_LOOP_LABELS }))),
"py-lists": AL(() => import("@/components/animations/ambient/python/py-lists-loop").then((m) => ({ Loop: m.PyListsLoop, desc: PY_LISTS_LOOP_LABELS }))),
"py-dicts": AL(() => import("@/components/animations/ambient/python/py-dicts-loop").then((m) => ({ Loop: m.PyDictsLoop, desc: PY_DICTS_LOOP_LABELS }))),
"py-sets": AL(() => import("@/components/animations/ambient/python/py-sets-loop").then((m) => ({ Loop: m.PySetsLoop, desc: PY_SETS_LOOP_LABELS }))),
"py-tuples": AL(() => import("@/components/animations/ambient/python/py-tuples-loop").then((m) => ({ Loop: m.PyTuplesLoop, desc: PY_TUPLES_LOOP_LABELS }))),
"py-oop": AL(() => import("@/components/animations/ambient/python/py-oop-loop").then((m) => ({ Loop: m.PyOopLoop, desc: PY_OOP_LOOP_LABELS }))),
"py-modules": AL(() => import("@/components/animations/ambient/python/py-modules-loop").then((m) => ({ Loop: m.PyModulesLoop, desc: PY_MODULES_LOOP_LABELS }))),
"py-files": AL(() => import("@/components/animations/ambient/python/py-files-loop").then((m) => ({ Loop: m.PyFilesLoop, desc: PY_FILES_LOOP_LABELS }))),
"py-exceptions": AL(() => import("@/components/animations/ambient/python/py-exceptions-loop").then((m) => ({ Loop: m.PyExceptionsLoop, desc: PY_EXCEPTIONS_LOOP_LABELS }))),
"py-libraries": AL(() => import("@/components/animations/ambient/python/py-libraries-loop").then((m) => ({ Loop: m.PyLibrariesLoop, desc: PY_LIBRARIES_LOOP_LABELS }))),
};

export type ContentLoader = () => Promise<BilingualConcept>;

export const GENERATED_CONTENT_LOADERS: Record<string, ContentLoader> = {
  "ip-address": () => import("./content/ip-address").then((m) => m.ipAddress),
  "dns": () => import("./content/dns").then((m) => m.dns),
  "ports": () => import("./content/ports").then((m) => m.ports),
  "mac-address": () => import("./content/mac-address").then((m) => m.macAddress),
  "packets": () => import("./content/packets").then((m) => m.packets),
  "nat": () => import("./content/nat").then((m) => m.nat),
  "dhcp": () => import("./content/dhcp").then((m) => m.dhcp),
  "osi": () => import("./content/osi").then((m) => m.osi),
  "subnetting": () => import("./content/subnetting").then((m) => m.subnetting),
  "router-switch": () => import("./content/router-switch").then((m) => m.routerSwitch),
  "tcp-udp": () => import("./content/tcp-udp").then((m) => m.tcpUdp),
  "http-https": () => import("./content/http-https").then((m) => m.httpHttps),
  "tls": () => import("./content/tls").then((m) => m.tls),
  "firewall": () => import("./content/firewall").then((m) => m.firewall),
  "vpn": () => import("./content/vpn").then((m) => m.vpn),
  "rb-see-think-act": () => import("./content/rb-see-think-act").then((m) => m.rbSeeThinkAct),
  "rb-actuators": () => import("./content/rb-actuators").then((m) => m.rbActuators),
  "rb-sensors": () => import("./content/rb-sensors").then((m) => m.rbSensors),
  "rb-pid": () => import("./content/rb-pid").then((m) => m.rbPid),
  "rb-fsm": () => import("./content/rb-fsm").then((m) => m.rbFsm),
  "rb-frames": () => import("./content/rb-frames").then((m) => m.rbFrames),
  "rb-kinematics": () => import("./content/rb-kinematics").then((m) => m.rbKinematics),
  "rb-ik": () => import("./content/rb-ik").then((m) => m.rbIk),
  "rb-localization": () => import("./content/rb-localization").then((m) => m.rbLocalization),
  "rb-slam": () => import("./content/rb-slam").then((m) => m.rbSlam),
  "rb-planning": () => import("./content/rb-planning").then((m) => m.rbPlanning),
  "rb-vision": () => import("./content/rb-vision").then((m) => m.rbVision),
  "rb-ros": () => import("./content/rb-ros").then((m) => m.rbRos),
  "rb-ai": () => import("./content/rb-ai").then((m) => m.rbAi),
  "rb-safety": () => import("./content/rb-safety").then((m) => m.rbSafety),
  "py-variables": () => import("./content/py-variables").then((m) => m.pyVariables),
  "py-types": () => import("./content/py-types").then((m) => m.pyTypes),
  "py-operators": () => import("./content/py-operators").then((m) => m.pyOperators),
  "py-conditions": () => import("./content/py-conditions").then((m) => m.pyConditions),
  "py-loops": () => import("./content/py-loops").then((m) => m.pyLoops),
  "py-functions": () => import("./content/py-functions").then((m) => m.pyFunctions),
  "py-lists": () => import("./content/py-lists").then((m) => m.pyLists),
  "py-dicts": () => import("./content/py-dicts").then((m) => m.pyDicts),
  "py-sets": () => import("./content/py-sets").then((m) => m.pySets),
  "py-tuples": () => import("./content/py-tuples").then((m) => m.pyTuples),
  "py-oop": () => import("./content/py-oop").then((m) => m.pyOop),
  "py-modules": () => import("./content/py-modules").then((m) => m.pyModules),
  "py-files": () => import("./content/py-files").then((m) => m.pyFiles),
  "py-exceptions": () => import("./content/py-exceptions").then((m) => m.pyExceptions),
  "py-libraries": () => import("./content/py-libraries").then((m) => m.pyLibraries),
};

/* ---------- per-course fallback loaders (Q7.3; from course.yaml storyboard pointers) ---------- */
export const GENERATED_STORYBOARD_LOADERS: Record<string, () => Promise<{ Scene: React.ComponentType<GuidedSceneProps<any>>; labels: Record<Lang, unknown> }>> = {
  "networking": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.NetworkingStory, labels: m.NETWORKING_STORY_LABELS })),
  "robotics": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.RoboticsStory, labels: m.ROBOTICS_STORY_LABELS })),
  "python": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.PythonStory, labels: m.PYTHON_STORY_LABELS })),
};

export const GENERATED_AMBIENT_FALLBACK: Record<string, () => Promise<AmbientSceneEntry>> = {
  "networking": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.NetworkingAmbient, desc: m.NETWORKING_AMBIENT_LABELS, bespoke: false })),
  "robotics": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.RoboticsAmbient, desc: m.ROBOTICS_AMBIENT_LABELS, bespoke: false })),
  "python": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.PythonAmbient, desc: m.PYTHON_AMBIENT_LABELS, bespoke: false })),
};
