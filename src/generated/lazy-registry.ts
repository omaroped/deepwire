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
import { DESC_DR_ANATOMY } from "@/components/animations/loop-descriptions";
import { DESC_DR_BATTERY } from "@/components/animations/loop-descriptions";
import { DESC_DR_BRUSHLESS } from "@/components/animations/loop-descriptions";
import { DESC_DR_BUILD_TO_FLY } from "@/components/animations/loop-descriptions";
import { DESC_DR_CONTROL_MODES } from "@/components/animations/loop-descriptions";
import { DESC_DR_ESC_PWM } from "@/components/animations/loop-descriptions";
import { DESC_DR_FLIGHT_CONTROLLER } from "@/components/animations/loop-descriptions";
import { DESC_DR_FLIGHT_TIME } from "@/components/animations/loop-descriptions";
import { DESC_DR_FOUR_FORCES } from "@/components/animations/loop-descriptions";
import { DESC_DR_GCS } from "@/components/animations/loop-descriptions";
import { DESC_DR_POWER_GRID } from "@/components/animations/loop-descriptions";
import { DESC_DR_PROPULSION_CHOICE } from "@/components/animations/loop-descriptions";
import { DESC_DR_QUAD_DYNAMICS } from "@/components/animations/loop-descriptions";
import { DESC_DR_RADIO_LINK } from "@/components/animations/loop-descriptions";
import { DESC_DR_RC_CHAIN } from "@/components/animations/loop-descriptions";
import { DESC_DR_SKY_CONDITIONS } from "@/components/animations/loop-descriptions";
import { DESC_DR_TYPES } from "@/components/animations/loop-descriptions";
import { DESC_IP_ADDRESS } from "@/components/animations/loop-descriptions";
import { DESC_PY_VARIABLES } from "@/components/animations/loop-descriptions";
import { DESC_RB_INDUSTRIAL } from "@/components/animations/loop-descriptions";
import { DESC_RB_ORIGINS } from "@/components/animations/loop-descriptions";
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
import { PY_LISTS_LOOP_LABELS } from "@/components/animations/ambient/python/py-lists-loop-texts";
import { PY_LOOPS_LOOP_LABELS } from "@/components/animations/ambient/python/py-loops-loop-texts";
import { PY_MODULES_LOOP_LABELS } from "@/components/animations/ambient/python/py-modules-loop-texts";
import { PY_OOP_LOOP_LABELS } from "@/components/animations/ambient/python/py-oop-loop-texts";
import { PY_OPERATORS_LOOP_LABELS } from "@/components/animations/ambient/python/py-operators-loop-texts";
import { PY_SETS_LOOP_LABELS } from "@/components/animations/ambient/python/py-sets-loop-texts";
import { PY_TUPLES_LOOP_LABELS } from "@/components/animations/ambient/python/py-tuples-loop-texts";
import { PY_TYPES_LOOP_LABELS } from "@/components/animations/ambient/python/py-types-loop-texts";
import { RB_ARCHITECTURES_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-architectures-loop-texts";
import { RB_COGNITION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-cognition-loop-texts";
import { RB_DISTRIBUTED_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-distributed-loop-texts";
import { RB_LAWS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-laws-loop-texts";
import { RB_LOCALIZATION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-localization-loop-texts";
import { RB_MIDDLEWARE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-middleware-loop-texts";
import { RB_PERCEPTION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-perception-loop-texts";
import { RB_QUESTIONS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-questions-loop-texts";
import { RB_SCALING_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-scaling-loop-texts";
import { RB_SEE_THINK_ACT_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-see-think-act-loop-texts";
import { RB_SERVICE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-service-loop-texts";
import { RB_TIMELINE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-timeline-loop-texts";
import { RB_TRANSPARENCY_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-transparency-loop-texts";
import { ROUTER_SWITCH_LOOP_LABELS } from "@/components/animations/ambient/networking/router-switch-loop-texts";
import { SUBNETTING_LOOP_LABELS } from "@/components/animations/ambient/networking/subnetting-loop-texts";
import { TLS_LOOP_LABELS } from "@/components/animations/ambient/networking/tls-loop-texts";
import { VPN_LOOP_LABELS } from "@/components/animations/ambient/networking/vpn-loop-texts";
import { dhcp } from "@/content/networking/dhcp";
import { dns } from "@/content/networking/dns";
import { drAnatomy } from "@/content/drones/dr-anatomy";
import { drBattery } from "@/content/drones/dr-battery";
import { drBrushless } from "@/content/drones/dr-brushless";
import { drBuildToFly } from "@/content/drones/dr-build-to-fly";
import { drControlModes } from "@/content/drones/dr-control-modes";
import { drEscPwm } from "@/content/drones/dr-esc-pwm";
import { drFlightController } from "@/content/drones/dr-flight-controller";
import { drFlightTime } from "@/content/drones/dr-flight-time";
import { drFourForces } from "@/content/drones/dr-four-forces";
import { drGcs } from "@/content/drones/dr-gcs";
import { drPowerGrid } from "@/content/drones/dr-power-grid";
import { drPropulsionChoice } from "@/content/drones/dr-propulsion-choice";
import { drQuadDynamics } from "@/content/drones/dr-quad-dynamics";
import { drRadioLink } from "@/content/drones/dr-radio-link";
import { drRcChain } from "@/content/drones/dr-rc-chain";
import { drSkyConditions } from "@/content/drones/dr-sky-conditions";
import { drTypes } from "@/content/drones/dr-types";
import { firewall } from "@/content/networking/firewall";
import { httpHttps } from "@/content/networking/http-https";
import { ipAddress } from "@/content/networking/ip-address";
import { macAddress } from "@/content/networking/mac-address";
import { nat } from "@/content/networking/nat";
import { osi } from "@/content/networking/osi";
import { packets } from "@/content/networking/packets";
import { ports } from "@/content/networking/ports";
import { pyConditions } from "@/content/python/py-conditions";
import { pyDicts } from "@/content/python/py-dicts";
import { pyExceptions } from "@/content/python/py-exceptions";
import { pyFiles } from "@/content/python/py-files";
import { pyFunctions } from "@/content/python/py-functions";
import { pyLibraries } from "@/content/python/py-libraries";
import { pyLists } from "@/content/python/py-lists";
import { pyLoops } from "@/content/python/py-loops";
import { pyModules } from "@/content/python/py-modules";
import { pyOop } from "@/content/python/py-oop";
import { pyOperators } from "@/content/python/py-operators";
import { pySets } from "@/content/python/py-sets";
import { pyTuples } from "@/content/python/py-tuples";
import { pyTypes } from "@/content/python/py-types";
import { pyVariables } from "@/content/python/py-variables";
import { rbArchitectures } from "@/content/robotics/rb-architectures";
import { rbCognition } from "@/content/robotics/rb-cognition";
import { rbDistributed } from "@/content/robotics/rb-distributed";
import { rbIndustrial } from "@/content/robotics/rb-industrial";
import { rbLaws } from "@/content/robotics/rb-laws";
import { rbLocalization } from "@/content/robotics/rb-localization";
import { rbMiddleware } from "@/content/robotics/rb-middleware";
import { rbOrigins } from "@/content/robotics/rb-origins";
import { rbPerception } from "@/content/robotics/rb-perception";
import { rbQuestions } from "@/content/robotics/rb-questions";
import { rbScaling } from "@/content/robotics/rb-scaling";
import { rbSeeThinkAct } from "@/content/robotics/rb-see-think-act";
import { rbService } from "@/content/robotics/rb-service";
import { rbTimeline } from "@/content/robotics/rb-timeline";
import { rbTransparency } from "@/content/robotics/rb-transparency";
import { routerSwitch } from "@/content/networking/router-switch";
import { subnetting } from "@/content/networking/subnetting";
import { tcpUdp } from "@/content/networking/tcp-udp";
import { tls } from "@/content/networking/tls";
import { vpn } from "@/content/networking/vpn";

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
"rb-origins": GL(() => Promise.all([import("@/components/animations/robotics/rb-origins-scene"), import("@/components/animations/robotics/rb-origins-labels")]).then(([s, l]) => ({ Scene: s.RbOriginsScene, labels: l.RB_ORIGINS_SCENE_LABELS }))),
"rb-laws": GL(() => Promise.all([import("@/components/animations/robotics/rb-laws-scene"), import("@/components/animations/robotics/rb-laws-labels")]).then(([s, l]) => ({ Scene: s.RbLawsScene, labels: l.RB_LAWS_SCENE_LABELS }))),
"rb-industrial": GL(() => Promise.all([import("@/components/animations/robotics/rb-industrial-scene"), import("@/components/animations/robotics/rb-industrial-labels")]).then(([s, l]) => ({ Scene: s.RbIndustrialScene, labels: l.RB_INDUSTRIAL_SCENE_LABELS }))),
"rb-timeline": GL(() => Promise.all([import("@/components/animations/robotics/rb-timeline-scene"), import("@/components/animations/robotics/rb-timeline-labels")]).then(([s, l]) => ({ Scene: s.RbTimelineScene, labels: l.RB_TIMELINE_SCENE_LABELS }))),
"rb-service": GL(() => Promise.all([import("@/components/animations/robotics/rb-service-scene"), import("@/components/animations/robotics/rb-service-labels")]).then(([s, l]) => ({ Scene: s.RbServiceScene, labels: l.RB_SERVICE_SCENE_LABELS }))),
"rb-questions": GL(() => Promise.all([import("@/components/animations/robotics/rb-questions-scene"), import("@/components/animations/robotics/rb-questions-labels")]).then(([s, l]) => ({ Scene: s.RbQuestionsScene, labels: l.RB_QUESTIONS_SCENE_LABELS }))),
"rb-see-think-act": GL(() => Promise.all([import("@/components/animations/robotics/rb-see-think-act-scene"), import("@/components/animations/robotics/rb-see-think-act-labels")]).then(([s, l]) => ({ Scene: s.RbSeeThinkActScene, labels: l.RB_SEE_THINK_ACT_SCENE_LABELS }))),
"rb-perception": GL(() => Promise.all([import("@/components/animations/robotics/rb-perception-scene"), import("@/components/animations/robotics/rb-perception-labels")]).then(([s, l]) => ({ Scene: s.RbPerceptionScene, labels: l.RB_PERCEPTION_SCENE_LABELS }))),
"rb-localization": GL(() => Promise.all([import("@/components/animations/robotics/rb-localization-scene"), import("@/components/animations/robotics/rb-localization-labels")]).then(([s, l]) => ({ Scene: s.RbLocalizationScene, labels: l.RB_LOCALIZATION_SCENE_LABELS }))),
"rb-cognition": GL(() => Promise.all([import("@/components/animations/robotics/rb-cognition-scene"), import("@/components/animations/robotics/rb-cognition-labels")]).then(([s, l]) => ({ Scene: s.RbCognitionScene, labels: l.RB_COGNITION_SCENE_LABELS }))),
"rb-middleware": GL(() => Promise.all([import("@/components/animations/robotics/rb-middleware-scene"), import("@/components/animations/robotics/rb-middleware-labels")]).then(([s, l]) => ({ Scene: s.RbMiddlewareScene, labels: l.RB_MIDDLEWARE_SCENE_LABELS }))),
"rb-distributed": GL(() => Promise.all([import("@/components/animations/robotics/rb-distributed-scene"), import("@/components/animations/robotics/rb-distributed-labels")]).then(([s, l]) => ({ Scene: s.RbDistributedScene, labels: l.RB_DISTRIBUTED_SCENE_LABELS }))),
"rb-transparency": GL(() => Promise.all([import("@/components/animations/robotics/rb-transparency-scene"), import("@/components/animations/robotics/rb-transparency-labels")]).then(([s, l]) => ({ Scene: s.RbTransparencyScene, labels: l.RB_TRANSPARENCY_SCENE_LABELS }))),
"rb-scaling": GL(() => Promise.all([import("@/components/animations/robotics/rb-scaling-scene"), import("@/components/animations/robotics/rb-scaling-labels")]).then(([s, l]) => ({ Scene: s.RbScalingScene, labels: l.RB_SCALING_SCENE_LABELS }))),
"rb-architectures": GL(() => Promise.all([import("@/components/animations/robotics/rb-architectures-scene"), import("@/components/animations/robotics/rb-architectures-labels")]).then(([s, l]) => ({ Scene: s.RbArchitecturesScene, labels: l.RB_ARCHITECTURES_SCENE_LABELS }))),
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
"dr-anatomy": GL(() => import("@/components/animations/drones/dr-anatomy-scene").then((m) => ({ Scene: m.DrAnatomyScene, labels: m.DR_ANATOMY_SCENE_LABELS }))),
"dr-types": GL(() => import("@/components/animations/drones/dr-types-scene").then((m) => ({ Scene: m.DrTypesScene, labels: m.DR_TYPES_SCENE_LABELS }))),
"dr-quad-dynamics": GL(() => import("@/components/animations/drones/dr-quad-dynamics-scene").then((m) => ({ Scene: m.DrQuadDynamicsScene, labels: m.DR_QUAD_DYNAMICS_SCENE_LABELS }))),
"dr-four-forces": GL(() => import("@/components/animations/drones/dr-four-forces-scene").then((m) => ({ Scene: m.DrFourForcesScene, labels: m.DR_FOUR_FORCES_SCENE_LABELS }))),
"dr-sky-conditions": GL(() => import("@/components/animations/drones/dr-sky-conditions-scene").then((m) => ({ Scene: m.DrSkyConditionsScene, labels: m.DR_SKY_CONDITIONS_SCENE_LABELS }))),
"dr-brushless": GL(() => import("@/components/animations/drones/dr-brushless-scene").then((m) => ({ Scene: m.DrBrushlessScene, labels: m.DR_BRUSHLESS_SCENE_LABELS }))),
"dr-esc-pwm": GL(() => import("@/components/animations/drones/dr-esc-pwm-scene").then((m) => ({ Scene: m.DrEscPwmScene, labels: m.DR_ESC_PWM_SCENE_LABELS }))),
"dr-propulsion-choice": GL(() => import("@/components/animations/drones/dr-propulsion-choice-scene").then((m) => ({ Scene: m.DrPropulsionChoiceScene, labels: m.DR_PROPULSION_CHOICE_SCENE_LABELS }))),
"dr-battery": GL(() => import("@/components/animations/drones/dr-battery-scene").then((m) => ({ Scene: m.DrBatteryScene, labels: m.DR_BATTERY_SCENE_LABELS }))),
"dr-flight-time": GL(() => import("@/components/animations/drones/dr-flight-time-scene").then((m) => ({ Scene: m.DrFlightTimeScene, labels: m.DR_FLIGHT_TIME_SCENE_LABELS }))),
"dr-power-grid": GL(() => import("@/components/animations/drones/dr-power-grid-scene").then((m) => ({ Scene: m.DrPowerGridScene, labels: m.DR_POWER_GRID_SCENE_LABELS }))),
"dr-flight-controller": GL(() => import("@/components/animations/drones/dr-flight-controller-scene").then((m) => ({ Scene: m.DrFlightControllerScene, labels: m.DR_FLIGHT_CONTROLLER_SCENE_LABELS }))),
"dr-rc-chain": GL(() => import("@/components/animations/drones/dr-rc-chain-scene").then((m) => ({ Scene: m.DrRcChainScene, labels: m.DR_RC_CHAIN_SCENE_LABELS }))),
"dr-control-modes": GL(() => import("@/components/animations/drones/dr-control-modes-scene").then((m) => ({ Scene: m.DrControlModesScene, labels: m.DR_CONTROL_MODES_SCENE_LABELS }))),
"dr-radio-link": GL(() => import("@/components/animations/drones/dr-radio-link-scene").then((m) => ({ Scene: m.DrRadioLinkScene, labels: m.DR_RADIO_LINK_SCENE_LABELS }))),
"dr-gcs": GL(() => import("@/components/animations/drones/dr-gcs-scene").then((m) => ({ Scene: m.DrGcsScene, labels: m.DR_GCS_SCENE_LABELS }))),
"dr-build-to-fly": GL(() => import("@/components/animations/drones/dr-build-to-fly-scene").then((m) => ({ Scene: m.DrBuildToFlyScene, labels: m.DR_BUILD_TO_FLY_SCENE_LABELS }))),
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
"rb-origins": AL(() => import("@/components/animations/ambient/robotics/rb-origins-loop").then((m) => ({ Loop: m.RbOriginsLoop, desc: DESC_RB_ORIGINS }))),
"rb-laws": AL(() => import("@/components/animations/ambient/robotics/rb-laws-loop").then((m) => ({ Loop: m.RbLawsLoop, desc: RB_LAWS_LOOP_LABELS }))),
"rb-industrial": AL(() => import("@/components/animations/ambient/robotics/rb-industrial-loop").then((m) => ({ Loop: m.RbIndustrialLoop, desc: DESC_RB_INDUSTRIAL }))),
"rb-timeline": AL(() => import("@/components/animations/ambient/robotics/rb-timeline-loop").then((m) => ({ Loop: m.RbTimelineLoop, desc: RB_TIMELINE_LOOP_LABELS }))),
"rb-service": AL(() => import("@/components/animations/ambient/robotics/rb-service-loop").then((m) => ({ Loop: m.RbServiceLoop, desc: RB_SERVICE_LOOP_LABELS }))),
"rb-questions": AL(() => import("@/components/animations/ambient/robotics/rb-questions-loop").then((m) => ({ Loop: m.RbQuestionsLoop, desc: RB_QUESTIONS_LOOP_LABELS }))),
"rb-see-think-act": AL(() => import("@/components/animations/ambient/robotics/rb-see-think-act-loop").then((m) => ({ Loop: m.RbSeeThinkActLoop, desc: RB_SEE_THINK_ACT_LOOP_LABELS }))),
"rb-perception": AL(() => import("@/components/animations/ambient/robotics/rb-perception-loop").then((m) => ({ Loop: m.RbPerceptionLoop, desc: RB_PERCEPTION_LOOP_LABELS }))),
"rb-localization": AL(() => import("@/components/animations/ambient/robotics/rb-localization-loop").then((m) => ({ Loop: m.RbLocalizationLoop, desc: RB_LOCALIZATION_LOOP_LABELS }))),
"rb-cognition": AL(() => import("@/components/animations/ambient/robotics/rb-cognition-loop").then((m) => ({ Loop: m.RbCognitionLoop, desc: RB_COGNITION_LOOP_LABELS }))),
"rb-middleware": AL(() => import("@/components/animations/ambient/robotics/rb-middleware-loop").then((m) => ({ Loop: m.RbMiddlewareLoop, desc: RB_MIDDLEWARE_LOOP_LABELS }))),
"rb-distributed": AL(() => import("@/components/animations/ambient/robotics/rb-distributed-loop").then((m) => ({ Loop: m.RbDistributedLoop, desc: RB_DISTRIBUTED_LOOP_LABELS }))),
"rb-transparency": AL(() => import("@/components/animations/ambient/robotics/rb-transparency-loop").then((m) => ({ Loop: m.RbTransparencyLoop, desc: RB_TRANSPARENCY_LOOP_LABELS }))),
"rb-scaling": AL(() => import("@/components/animations/ambient/robotics/rb-scaling-loop").then((m) => ({ Loop: m.RbScalingLoop, desc: RB_SCALING_LOOP_LABELS }))),
"rb-architectures": AL(() => import("@/components/animations/ambient/robotics/rb-architectures-loop").then((m) => ({ Loop: m.RbArchitecturesLoop, desc: RB_ARCHITECTURES_LOOP_LABELS }))),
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
"dr-anatomy": AL(() => import("@/components/animations/ambient/drones/dr-anatomy-loop").then((m) => ({ Loop: m.DrAnatomyLoop, desc: DESC_DR_ANATOMY }))),
"dr-types": AL(() => import("@/components/animations/ambient/drones/dr-types-loop").then((m) => ({ Loop: m.DrTypesLoop, desc: DESC_DR_TYPES }))),
"dr-quad-dynamics": AL(() => import("@/components/animations/ambient/drones/dr-quad-dynamics-loop").then((m) => ({ Loop: m.DrQuadDynamicsLoop, desc: DESC_DR_QUAD_DYNAMICS }))),
"dr-four-forces": AL(() => import("@/components/animations/ambient/drones/dr-four-forces-loop").then((m) => ({ Loop: m.DrFourForcesLoop, desc: DESC_DR_FOUR_FORCES }))),
"dr-sky-conditions": AL(() => import("@/components/animations/ambient/drones/dr-sky-conditions-loop").then((m) => ({ Loop: m.DrSkyConditionsLoop, desc: DESC_DR_SKY_CONDITIONS }))),
"dr-brushless": AL(() => import("@/components/animations/ambient/drones/dr-brushless-loop").then((m) => ({ Loop: m.DrBrushlessLoop, desc: DESC_DR_BRUSHLESS }))),
"dr-esc-pwm": AL(() => import("@/components/animations/ambient/drones/dr-esc-pwm-loop").then((m) => ({ Loop: m.DrEscPwmLoop, desc: DESC_DR_ESC_PWM }))),
"dr-propulsion-choice": AL(() => import("@/components/animations/ambient/drones/dr-propulsion-choice-loop").then((m) => ({ Loop: m.DrPropulsionChoiceLoop, desc: DESC_DR_PROPULSION_CHOICE }))),
"dr-battery": AL(() => import("@/components/animations/ambient/drones/dr-battery-loop").then((m) => ({ Loop: m.DrBatteryLoop, desc: DESC_DR_BATTERY }))),
"dr-flight-time": AL(() => import("@/components/animations/ambient/drones/dr-flight-time-loop").then((m) => ({ Loop: m.DrFlightTimeLoop, desc: DESC_DR_FLIGHT_TIME }))),
"dr-power-grid": AL(() => import("@/components/animations/ambient/drones/dr-power-grid-loop").then((m) => ({ Loop: m.DrPowerGridLoop, desc: DESC_DR_POWER_GRID }))),
"dr-flight-controller": AL(() => import("@/components/animations/ambient/drones/dr-flight-controller-loop").then((m) => ({ Loop: m.DrFlightControllerLoop, desc: DESC_DR_FLIGHT_CONTROLLER }))),
"dr-rc-chain": AL(() => import("@/components/animations/ambient/drones/dr-rc-chain-loop").then((m) => ({ Loop: m.DrRcChainLoop, desc: DESC_DR_RC_CHAIN }))),
"dr-control-modes": AL(() => import("@/components/animations/ambient/drones/dr-control-modes-loop").then((m) => ({ Loop: m.DrControlModesLoop, desc: DESC_DR_CONTROL_MODES }))),
"dr-radio-link": AL(() => import("@/components/animations/ambient/drones/dr-radio-link-loop").then((m) => ({ Loop: m.DrRadioLinkLoop, desc: DESC_DR_RADIO_LINK }))),
"dr-gcs": AL(() => import("@/components/animations/ambient/drones/dr-gcs-loop").then((m) => ({ Loop: m.DrGcsLoop, desc: DESC_DR_GCS }))),
"dr-build-to-fly": AL(() => import("@/components/animations/ambient/drones/dr-build-to-fly-loop").then((m) => ({ Loop: m.DrBuildToFlyLoop, desc: DESC_DR_BUILD_TO_FLY }))),
};

export type ContentLoader = () => Promise<BilingualConcept>;

export const GENERATED_CONTENT_LOADERS: Record<string, ContentLoader> = {
  "ip-address": () => import("@/content/networking/ip-address").then((m) => m.ipAddress),
  "dns": () => import("@/content/networking/dns").then((m) => m.dns),
  "ports": () => import("@/content/networking/ports").then((m) => m.ports),
  "mac-address": () => import("@/content/networking/mac-address").then((m) => m.macAddress),
  "packets": () => import("@/content/networking/packets").then((m) => m.packets),
  "nat": () => import("@/content/networking/nat").then((m) => m.nat),
  "dhcp": () => import("@/content/networking/dhcp").then((m) => m.dhcp),
  "osi": () => import("@/content/networking/osi").then((m) => m.osi),
  "subnetting": () => import("@/content/networking/subnetting").then((m) => m.subnetting),
  "router-switch": () => import("@/content/networking/router-switch").then((m) => m.routerSwitch),
  "tcp-udp": () => import("@/content/networking/tcp-udp").then((m) => m.tcpUdp),
  "http-https": () => import("@/content/networking/http-https").then((m) => m.httpHttps),
  "tls": () => import("@/content/networking/tls").then((m) => m.tls),
  "firewall": () => import("@/content/networking/firewall").then((m) => m.firewall),
  "vpn": () => import("@/content/networking/vpn").then((m) => m.vpn),
  "rb-origins": () => import("@/content/robotics/rb-origins").then((m) => m.rbOrigins),
  "rb-laws": () => import("@/content/robotics/rb-laws").then((m) => m.rbLaws),
  "rb-industrial": () => import("@/content/robotics/rb-industrial").then((m) => m.rbIndustrial),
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
  "py-libraries": () => import("@/content/python/py-libraries").then((m) => m.pyLibraries),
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
};

/* ---------- per-course fallback loaders (Q7.3; from course.yaml storyboard pointers) ---------- */
export const GENERATED_STORYBOARD_LOADERS: Record<string, () => Promise<{ Scene: React.ComponentType<GuidedSceneProps<any>>; labels: Record<Lang, unknown> }>> = {
  "networking": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.NetworkingStory, labels: m.NETWORKING_STORY_LABELS })),
  "robotics": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.RoboticsStory, labels: m.ROBOTICS_STORY_LABELS })),
  "python": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.PythonStory, labels: m.PYTHON_STORY_LABELS })),
  "drones": () => import("@/components/animations/storyboards").then((m) => ({ Scene: m.DronesStory, labels: m.DRONES_STORY_LABELS })),
};

export const GENERATED_AMBIENT_FALLBACK: Record<string, () => Promise<AmbientSceneEntry>> = {
  "networking": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.NetworkingAmbient, desc: m.NETWORKING_AMBIENT_LABELS, bespoke: false })),
  "robotics": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.RoboticsAmbient, desc: m.ROBOTICS_AMBIENT_LABELS, bespoke: false })),
  "python": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.PythonAmbient, desc: m.PYTHON_AMBIENT_LABELS, bespoke: false })),
  "drones": () => import("@/components/animations/ambient/module-ambient").then((m) => ({ Loop: m.DronesAmbient, desc: m.DRONES_AMBIENT_LABELS, bespoke: false })),
};
