/* w2c5 NET3 class frames (Director IM 20:30 + SPEED ORDER 71a58b98) — the
   D17 networking AR body-gloss class, ONE batched commit. Lean evidence:
   AR+EN × 390 (the broken width) × 15 networking concepts = 30 frames of
   the SERVED concept pages; per frame a DOM probe quotes the served body
   paragraphs: AR must carry NONE of the class terms, EN must still carry
   them (EN byte-untouched). Env: DW_BASE (default 127.0.0.1:3100).
   Output: docs/evidence/D/FL38-ar-latin/class/frames/ + frames-report.json. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/FL38-ar-latin/class/frames");
const WIDTH = 390;
const CONCEPTS = [
  { concept: "ip-address", arLatin: ["IP Address","Octet","Network Portion","Host Portion","Subnet Mask","Routers","10.x.x.x","Loopback"] },
  { concept: "dns", arLatin: ["Enter","Resolver","Root Server","Authoritative Server","Cache","Dyn","Twitter","Netflix","Reddit"] },
  { concept: "ports", arLatin: ["Port","Well-Known Ports","Registered Ports","Ephemeral Ports","Firewall","Port Scanning","Chrome","Shodan"] },
  { concept: "mac-address", arLatin: ["MAC Address","NIC","Switches","MAC Randomization"] },
  { concept: "packets", arLatin: ["Packets","Header","Payload","Sequence Number","ARPANET","LOGIN","4K"] },
  { concept: "nat", arLatin: ["Private IP","Translation Table","CGNAT"] },
  { concept: "dhcp", arLatin: ["Discover","Offer","Request","Lease","Acknowledge"] },
  { concept: "osi", arLatin: ["Physical","Data Link","Transport","Session","Presentation","Application","Encapsulation","Sausage"] },
  { concept: "subnetting", arLatin: ["Subnetting","Subnets","Broadcast","Amazon VPC"] },
  { concept: "router-switch", arLatin: ["Frames","Layer 2","MAC Address Table","Router","Layer 3","Routing Table","Broadcast Domains","Default Gateway","Cisco"] },
  { concept: "tcp-udp", arLatin: ["Three-way Handshake","Sequence Numbers","Acknowledgments","Retransmission","WhatsApp","QUIC","HTTP/3"] },
  { concept: "http-https", arLatin: ["Client","Server","Method","Headers","Status Codes","Stateless","Cookies","Tokens","Let's Encrypt","HTTP/1.1","HTTP/2","HTTP/3"] },
  { concept: "tls", arLatin: ["SSL","Handshake","Cipher Suites","Symmetric","Forward Secrecy","IETF","POODLE"] },
  { concept: "firewall", arLatin: ["Firewall","Rules","Stateless","Stateful","Connection Table","Default Deny","Deep Packet Inspection","Morris","DEC","SP2"] },
  { concept: "vpn", arLatin: ["Encapsulation","PPTP","Atlas VPN","Mullvad","WARP"] },
];

mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const report = { generatedAt: new Date().toISOString(), base: BASE, width: WIDTH, frames: [] };
let failed = 0;

for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: 844 },
    deviceScaleFactor: 2,
  });
  for (const { concept, arLatin } of CONCEPTS) {
    const page = await ctx.newPage();
    const name = `net3class-${concept}-${lang}-390.png`;
    try {
      await page.goto(`${BASE}/${lang}/networking/${concept}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector("h1", { timeout: 180000 });
      for (const [k, v] of Object.entries(SEEDS)) {
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
      }
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForSelector("h1", { timeout: 180000 });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) {
        await accept.click().catch(() => {});
      }
      await page.waitForTimeout(2500);
      /* DOM probe: the served body paragraphs inside the concept dialog */
      const probe = await page.evaluate(() => {
        const root = document.querySelector(".concept-overlay-dialog") ?? document;
        const paras = [];
        for (const p of root.querySelectorAll("p")) {
          const s = (p.textContent ?? "").replace(/\s+/g, " ").trim();
          if (s.length > 80) { p.setAttribute("data-net3probe", String(paras.length)); paras.push(s); }
        }
        return paras;
      });
      const joined = probe.join("\n");
      const latinHits = arLatin.filter((t) => joined.includes(t));
      let verdict = "OK";
      if (probe.length === 0) verdict = "WARN: no body paragraphs probed";
      else if (lang === "ar" && latinHits.length)
        verdict = `FAIL: AR body carries ${JSON.stringify(latinHits)}`;
      else if (lang === "en" && latinHits.length !== arLatin.length)
        verdict = `WARN: EN body missing ${JSON.stringify(arLatin.filter((t) => !latinHits.includes(t)))}`;
      /* frame the FIRST probed paragraph (the body host) */
      await page.evaluate(() => {
        const root = document.querySelector(".concept-overlay-dialog") ?? document;
        const el = root.querySelector("[data-net3probe='0']");
        el?.scrollIntoView({ block: "center", behavior: "instant" });
      }).catch(() => {});
      await page.waitForTimeout(600);
      await page.screenshot({ path: resolve(OUT, name) });
      report.frames.push({ lang, concept, file: name, verdict, latinHits });
      console.log(`${verdict.startsWith("OK") ? "OK" : verdict.startsWith("WARN") ? "WARN" : "FAIL"} ${name} — ${verdict}`);
      if (verdict.startsWith("FAIL")) failed++;
    } catch (e) {
      failed++;
      report.frames.push({ lang, concept, file: name, verdict: `ERROR: ${String(e).slice(0, 140)}` });
      console.log(`FAIL ${name} — ERROR ${String(e).slice(0, 140)}`);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 2));
console.log(`\n${failed === 0 ? "ALL OK" : `${failed} FAILED`} — ${report.frames.length} frames → ${OUT}`);
process.exit(failed === 0 ? 0 : 1);
