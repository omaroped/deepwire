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
import { DESC_RB_INDUSTRIAL } from "@/components/animations/loop-descriptions";
import { DESC_RB_ORIGINS } from "@/components/animations/loop-descriptions";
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
import { RB_ARCHITECTURES_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-architectures-loop-texts";
import { RB_ARCHITECTURES_SCENE_LABELS } from "@/components/animations/robotics/rb-architectures-labels";
import { RB_COGNITION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-cognition-loop-texts";
import { RB_COGNITION_SCENE_LABELS } from "@/components/animations/robotics/rb-cognition-labels";
import { RB_DISTRIBUTED_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-distributed-loop-texts";
import { RB_DISTRIBUTED_SCENE_LABELS } from "@/components/animations/robotics/rb-distributed-labels";
import { RB_INDUSTRIAL_SCENE_LABELS } from "@/components/animations/robotics/rb-industrial-labels";
import { RB_LAWS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-laws-loop-texts";
import { RB_LAWS_SCENE_LABELS } from "@/components/animations/robotics/rb-laws-labels";
import { RB_LOCALIZATION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-localization-loop-texts";
import { RB_LOCALIZATION_SCENE_LABELS } from "@/components/animations/robotics/rb-localization-labels";
import { RB_MIDDLEWARE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-middleware-loop-texts";
import { RB_MIDDLEWARE_SCENE_LABELS } from "@/components/animations/robotics/rb-middleware-labels";
import { RB_ORIGINS_SCENE_LABELS } from "@/components/animations/robotics/rb-origins-labels";
import { RB_PERCEPTION_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-perception-loop-texts";
import { RB_PERCEPTION_SCENE_LABELS } from "@/components/animations/robotics/rb-perception-labels";
import { RB_QUESTIONS_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-questions-loop-texts";
import { RB_QUESTIONS_SCENE_LABELS } from "@/components/animations/robotics/rb-questions-labels";
import { RB_SCALING_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-scaling-loop-texts";
import { RB_SCALING_SCENE_LABELS } from "@/components/animations/robotics/rb-scaling-labels";
import { RB_SEE_THINK_ACT_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-see-think-act-loop-texts";
import { RB_SEE_THINK_ACT_SCENE_LABELS } from "@/components/animations/robotics/rb-see-think-act-labels";
import { RB_SERVICE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-service-loop-texts";
import { RB_SERVICE_SCENE_LABELS } from "@/components/animations/robotics/rb-service-labels";
import { RB_TIMELINE_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-timeline-loop-texts";
import { RB_TIMELINE_SCENE_LABELS } from "@/components/animations/robotics/rb-timeline-labels";
import { RB_TRANSPARENCY_LOOP_LABELS } from "@/components/animations/ambient/robotics/rb-transparency-loop-texts";
import { RB_TRANSPARENCY_SCENE_LABELS } from "@/components/animations/robotics/rb-transparency-labels";
import { ROUTER_SWITCH_LOOP_LABELS } from "@/components/animations/ambient/networking/router-switch-loop-texts";
import { ROUTER_SWITCH_SCENE_LABELS } from "@/components/animations/networking/router-switch-labels";
import { RbArchitecturesLoop } from "@/components/animations/ambient/robotics/rb-architectures-loop";
import { RbArchitecturesScene } from "@/components/animations/robotics/rb-architectures-scene";
import { RbCognitionLoop } from "@/components/animations/ambient/robotics/rb-cognition-loop";
import { RbCognitionScene } from "@/components/animations/robotics/rb-cognition-scene";
import { RbDistributedLoop } from "@/components/animations/ambient/robotics/rb-distributed-loop";
import { RbDistributedScene } from "@/components/animations/robotics/rb-distributed-scene";
import { RbIndustrialLoop } from "@/components/animations/ambient/robotics/rb-industrial-loop";
import { RbIndustrialScene } from "@/components/animations/robotics/rb-industrial-scene";
import { RbLawsLoop } from "@/components/animations/ambient/robotics/rb-laws-loop";
import { RbLawsScene } from "@/components/animations/robotics/rb-laws-scene";
import { RbLocalizationLoop } from "@/components/animations/ambient/robotics/rb-localization-loop";
import { RbLocalizationScene } from "@/components/animations/robotics/rb-localization-scene";
import { RbMiddlewareLoop } from "@/components/animations/ambient/robotics/rb-middleware-loop";
import { RbMiddlewareScene } from "@/components/animations/robotics/rb-middleware-scene";
import { RbOriginsLoop } from "@/components/animations/ambient/robotics/rb-origins-loop";
import { RbOriginsScene } from "@/components/animations/robotics/rb-origins-scene";
import { RbPerceptionLoop } from "@/components/animations/ambient/robotics/rb-perception-loop";
import { RbPerceptionScene } from "@/components/animations/robotics/rb-perception-scene";
import { RbQuestionsLoop } from "@/components/animations/ambient/robotics/rb-questions-loop";
import { RbQuestionsScene } from "@/components/animations/robotics/rb-questions-scene";
import { RbScalingLoop } from "@/components/animations/ambient/robotics/rb-scaling-loop";
import { RbScalingScene } from "@/components/animations/robotics/rb-scaling-scene";
import { RbSeeThinkActLoop } from "@/components/animations/ambient/robotics/rb-see-think-act-loop";
import { RbSeeThinkActScene } from "@/components/animations/robotics/rb-see-think-act-scene";
import { RbServiceLoop } from "@/components/animations/ambient/robotics/rb-service-loop";
import { RbServiceScene } from "@/components/animations/robotics/rb-service-scene";
import { RbTimelineLoop } from "@/components/animations/ambient/robotics/rb-timeline-loop";
import { RbTimelineScene } from "@/components/animations/robotics/rb-timeline-scene";
import { RbTransparencyLoop } from "@/components/animations/ambient/robotics/rb-transparency-loop";
import { RbTransparencyScene } from "@/components/animations/robotics/rb-transparency-scene";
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
import { rbArchitectures } from "./content/rb-architectures";
import { rbCognition } from "./content/rb-cognition";
import { rbDistributed } from "./content/rb-distributed";
import { rbIndustrial } from "./content/rb-industrial";
import { rbLaws } from "./content/rb-laws";
import { rbLocalization } from "./content/rb-localization";
import { rbMiddleware } from "./content/rb-middleware";
import { rbOrigins } from "./content/rb-origins";
import { rbPerception } from "./content/rb-perception";
import { rbQuestions } from "./content/rb-questions";
import { rbScaling } from "./content/rb-scaling";
import { rbSeeThinkAct } from "./content/rb-see-think-act";
import { rbService } from "./content/rb-service";
import { rbTimeline } from "./content/rb-timeline";
import { rbTransparency } from "./content/rb-transparency";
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
  "rb-origins": guided(RbOriginsScene, RB_ORIGINS_SCENE_LABELS),
  "rb-laws": guided(RbLawsScene, RB_LAWS_SCENE_LABELS),
  "rb-industrial": guided(RbIndustrialScene, RB_INDUSTRIAL_SCENE_LABELS),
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
  "rb-origins": {
    Loop: RbOriginsLoop,
    desc: DESC_RB_ORIGINS,
    bespoke: true,
  },
  "rb-laws": {
    Loop: RbLawsLoop,
    desc: RB_LAWS_LOOP_LABELS,
    bespoke: true,
  },
  "rb-industrial": {
    Loop: RbIndustrialLoop,
    desc: DESC_RB_INDUSTRIAL,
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
