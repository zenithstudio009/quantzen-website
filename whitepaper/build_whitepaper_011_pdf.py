#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 011
POST-QUANTUM NETWORK, VPN, AND SOVEREIGN WAN SECURITY
RFC 9370 IKEv2 ML-KEM Key Exchange, Hybrid WireGuard Tunnels, QUIC Packet Agility,
eBPF Live-Wire Telemetry, and Zero-Trust Backbone Provenance
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_011_Network_VPN_Sovereign_WAN_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_011_Network_VPN_Sovereign_WAN_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_011_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-010)
- Local embedded Inter & InterDisplay fonts
- Original flat vector SVG architecture diagrams on technical pages
- ZERO en-dashes (\u2013), em-dashes (\u2014), or typographic dash entities
- Verified PDF Bookmarks (Outline) & Document Metadata via Swift PDFKit
"""

import base64
import re
import shutil
import subprocess
from pathlib import Path

ROOT_DIR = Path("/Users/ashu2793/Documents/quantzen-website")
PUBLIC_DIR = ROOT_DIR / "quantzen-react" / "public"
WORKSPACE_DIR = Path("/Users/ashu2793/Documents/Quantnexus tech pvt ltd")

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_011_Network_VPN_Sovereign_WAN_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_011_Network_VPN_Sovereign_WAN_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_011_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp011_build")
TMP_HTML = BUILD_DIR / "whitepaper_011.html"
TMP_COVER_HTML = BUILD_DIR / "cover_011.html"
TMP_RAW_PDF = BUILD_DIR / "raw.pdf"

LOGO_QZ = PUBLIC_DIR / "Logo.png"
LOGO_QN = PUBLIC_DIR / "quantnexus-logo.png"
BADGE_ISO9001 = PUBLIC_DIR / "badge-iso9001.png"
BADGE_ISO27001 = PUBLIC_DIR / "badge-iso27001.png"
BADGE_DPIIT = PUBLIC_DIR / "badge-dpiit.png"
BADGE_PATENT = PUBLIC_DIR / "badge-patent.png"

FONTS_DIR = Path("/Users/ashu2793/Library/Fonts")
EDGE_BIN = "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"

BLOCKED_LEAKS = [
    "nayak",
    "sun icon",
    "pre-seed",
    "$200,000",
    "$200k",
    "ashish.janghel@",
    "8147875359",
    "q-day countdown",
    "100% unbreakable",
    "unbreakable guarantee",
    "sensesemi",
    "pqshield",
]

BOOKMARK_TITLES = [
    (1, "Cover: Post-Quantum Network, VPN & Sovereign WAN Security"),
    (2, "Executive Summary: Why Backbone & VPN Traffic Faces Urgent HNDL Risk"),
    (3, "01 · Sovereign WAN Threat Model: Fiber Taps, VPN Concentrators & HNDL"),
    (4, "02 · Tunnel Cryptography Mechanics: Classical Diffie-Hellman vs. ML-KEM"),
    (5, "03 · RFC 9370 IKEv2 IPsec Architecture & MTU Fragmentation Controls"),
    (6, "04 · Hybrid WireGuard Tunnels, PQ-PSK Rotation & Noise Protocol Limits"),
    (7, "05 · QUIC, HTTP/3 Edge Gateways & 3x Anti-Amplification Constraints"),
    (8, "06 · Socket & Packet-Parser Buffer Agility (/cbom/agility)"),
    (9, "07 · VPN PSK Custody, Weak PRNGs & AWS Gateway Provenance (/cbom/provenance)"),
    (10, "08 · Unified Network CBOM: AST, Binary, Cloud & eBPF Live-Wire Telemetry"),
    (11, "09 · Sandboxed Tunnel Migration & OpenSSL 3.5+ Verification"),
    (12, "10 · Prioritizing Backbone Waves with Mosca X+Y>Z & IBM Qiskit"),
    (13, "11 · Continuous Edge Red-Agent Probing, Audit Chains & Global Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum Network & WAN Security"),
    (15, "13 · 10-Step Network PQC Checklist, Glossary & Primary References"),
]


def resize_png_b64(src_path: Path, max_w: int = 560) -> str:
    """Resize PNG assets cleanly via sips so PDF remains sharp and lightweight."""
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    resized = BUILD_DIR / f"opt_{max_w}_{src_path.name}"
    if not resized.exists():
        shutil.copy2(src_path, resized)
        subprocess.run(
            ["sips", "-Z", str(max_w), str(resized)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    return "data:image/png;base64," + base64.b64encode(resized.read_bytes()).decode("ascii")


def build_font_css() -> str:
    fonts = [
        ("Inter", 400, "normal", FONTS_DIR / "Inter-Regular.ttf"),
        ("Inter", 500, "normal", FONTS_DIR / "Inter-Medium.ttf"),
        ("Inter", 600, "normal", FONTS_DIR / "Inter-SemiBold.ttf"),
        ("Inter", 700, "normal", FONTS_DIR / "Inter-Bold.ttf"),
        ("Inter", 400, "italic", FONTS_DIR / "Inter-Italic.ttf"),
        ("InterDisplay", 500, "normal", FONTS_DIR / "InterDisplay-Medium.ttf"),
        ("InterDisplay", 600, "normal", FONTS_DIR / "InterDisplay-SemiBold.ttf"),
        ("InterDisplay", 700, "normal", FONTS_DIR / "InterDisplay-Bold.ttf"),
    ]
    rules = []
    for fam, weight, style, path in fonts:
        if path.exists():
            rules.append(
                f"@font-face {{ font-family: '{fam}'; font-weight: {weight}; "
                f"font-style: {style}; src: url('file://{path}') format('truetype'); }}"
            )
    return "\n".join(rules)


CSS = """
@page {
  size: A4 portrait;
  margin: 0;
}
* {
  box-sizing: border-box;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}
html, body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 400;
  font-size: 9.6pt;
  line-height: 1.44;
  color: #243247;
  background: #FFFFFF;
}
.page {
  width: 210mm;
  height: 297mm;
  position: relative;
  overflow: hidden;
  page-break-after: always;
  background: #FFFFFF;
  padding: 21mm 17mm 18mm 17mm;
}
.page:last-child {
  page-break-after: auto;
}
.top-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2.2mm;
  background: linear-gradient(90deg, #071B35 0%, #1262C5 62%, #13BCE5 100%);
}
.hdr {
  position: absolute;
  top: 7.5mm;
  left: 17mm;
  right: 17mm;
  height: 8.5mm;
  border-bottom: 1px solid #DCE6F2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  white-space: nowrap;
  font-size: 7.35pt;
  letter-spacing: 0.035em;
  color: #52647D;
}
.hdr-left {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  text-transform: uppercase;
}
.hdr-series { color: #1262C5; }
.hdr-sep { color: #C3D4E8; font-weight: 400; }
.hdr-sec { color: #071B35; }
.hdr-right { font-weight: 500; color: #52647D; }
.ftr {
  position: absolute;
  bottom: 8.5mm;
  left: 17mm;
  right: 17mm;
  height: 7.5mm;
  border-top: 1px solid #DCE6F2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 7.9pt;
  color: #52647D;
}
.ftr a { color: #1262C5; text-decoration: none; }
.pg-badge {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 700;
  color: #071B35;
}
.kicker {
  font-size: 8.2pt;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 4px;
}
h1.page-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 19.2pt;
  line-height: 1.14;
  letter-spacing: -0.022em;
  color: #071B35;
  margin: 0 0 8px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 11.0pt;
  line-height: 1.24;
  color: #071B35;
  margin: 9px 0 5px 0;
}
p { margin: 0 0 6.5px 0; }
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 2px 0 2px 12px;
  margin: 6px 0 8px 0;
  font-size: 10.0pt;
  line-height: 1.44;
  color: #0F2340;
  font-weight: 500;
}
a.cite {
  color: #1262C5;
  text-decoration: none;
  font-weight: 700;
  font-size: 7.8pt;
  vertical-align: super;
  margin-left: 1px;
}
a.ext-link { color: #1262C5; text-decoration: underline; }
code.inline {
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 8.3pt;
  background: #F1F6FC;
  color: #0C3B78;
  padding: 1px 4px;
  border-radius: 3px;
  border: 1px solid #DCE8F6;
}
.figure-wrap {
  background: #FFFFFF;
  border: 1px solid #D7E3F1;
  border-radius: 10px;
  padding: 7px 10px 6px 10px;
  margin: 7px 0 8px 0;
}
.figure-wrap svg { display: block; width: 100%; height: auto; }
.fig-cap {
  font-size: 8.0pt;
  line-height: 1.32;
  color: #4A5D78;
  margin-top: 4px;
  text-align: center;
}
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 7px 0;
}
.grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
  margin: 7px 0;
}
.card {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 9px;
  padding: 8px 10px;
}
.card-white {
  background: #FFFFFF;
  border: 1px solid #D7E3F1;
  border-radius: 9px;
  padding: 8px 10px;
}
.card-title {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 700;
  font-size: 9.4pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p, .card-white p {
  margin: 0;
  font-size: 8.6pt;
  line-height: 1.38;
  color: #2B3B52;
}
.takeaway {
  background: #EDF7FD;
  border: 1px solid #BCE0F5;
  border-left: 3.5px solid #1262C5;
  border-radius: 8px;
  padding: 7.5px 11px;
  margin-top: 7px;
}
.takeaway-lbl {
  font-size: 7.5pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 2px;
}
.takeaway p {
  margin: 0;
  font-size: 8.9pt;
  line-height: 1.38;
  color: #071B35;
  font-weight: 500;
}
.warn-box {
  background: #FFF9EE;
  border: 1px solid #F3D9A4;
  border-left: 3.5px solid #C67A00;
  border-radius: 8px;
  padding: 7.5px 11px;
  margin: 7px 0;
}
.warn-lbl {
  font-size: 7.5pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #9A5E00;
  margin-bottom: 2px;
}
.warn-box p {
  margin: 0;
  font-size: 8.7pt;
  line-height: 1.38;
  color: #3A2A0D;
}
ul.clean-list { margin: 4px 0 6px 0; padding-left: 16px; }
ul.clean-list li { margin-bottom: 3.8px; font-size: 8.9pt; line-height: 1.38; }
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.15pt;
  margin: 6px 0 7px 0;
  border: 1px solid #D7E3F1;
}
table.data-tbl th {
  background: #071B35;
  color: #FFFFFF;
  text-align: left;
  padding: 5.5px 7.5px;
  font-weight: 600;
  font-size: 7.85pt;
}
table.data-tbl td {
  padding: 4.8px 7.5px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
  line-height: 1.34;
}
table.data-tbl tr:nth-child(even) td { background: #F8FBFF; }
.num {
  font-variant-numeric: tabular-nums;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.85pt;
}
.pill-sm {
  display: inline-block;
  font-size: 7.0pt;
  font-weight: 700;
  padding: 1.5px 6px;
  border-radius: 99px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.pill-navy { background: #071B35; color: #FFFFFF; }
.pill-blue { background: #E7F2FD; color: #0E4D9C; border: 1px solid #BFD9F7; }
.pill-cyan { background: #E7F9FD; color: #0B6A85; border: 1px solid #AEE7F5; }
.pill-amber { background: #FFF4DF; color: #8A5300; border: 1px solid #F0CFA0; }
.pill-green { background: #E8F8F0; color: #0E6942; border: 1px solid #B5E6CE; }

.code-block {
  background: #0B1B30;
  color: #E2EEF9;
  border-radius: 8px;
  padding: 7.5px 11px;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.6pt;
  line-height: 1.38;
  margin: 5px 0 7px 0;
  white-space: pre;
  overflow: hidden;
}
.code-kw { color: #7CC7FF; }
.code-cm { color: #7C94B3; }
.code-ty { color: #6BE2F7; }
.code-num { color: #FFD27D; }

/* Cover Page */
.cover-page {
  background: #FFFFFF !important;
  padding: 13mm 17mm 16mm 17mm;
}
.cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10mm;
}
.cover-logos-row { display: flex; align-items: center; gap: 11px; }
.cover-logos-row img.qz { width: 34px; height: 34px; object-fit: contain; }
.cover-logos-row .vdiv { width: 1px; height: 24px; background: #D0DDEA; }
.cover-logos-row img.qn { height: 26px; width: auto; object-fit: contain; }
.cover-series-pill {
  border: 1px solid #9BD9F2;
  background: #F0FAFE;
  color: #0E4D9C;
  font-size: 8.2pt;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  padding: 5.5px 14px;
  border-radius: 99px;
}
.cover-bar {
  width: 44px;
  height: 4px;
  background: #13BCE5;
  border-radius: 99px;
  margin-bottom: 10px;
}
.cover-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 25.5pt;
  line-height: 1.1;
  letter-spacing: -0.026em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.1pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.6pt;
  line-height: 1.44;
  color: #354760;
  max-width: 170mm;
  margin: 0 0 10px 0;
}
.cover-meta {
  position: absolute;
  left: 17mm;
  right: 17mm;
  bottom: 20mm;
  background: #F7FAFE;
  border: 1px solid #D7E3F1;
  border-radius: 10px;
  padding: 10px 14px;
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr;
  gap: 12px;
}
.meta-lbl {
  font-size: 7.2pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 2px;
}
.meta-val {
  font-size: 8.65pt;
  font-weight: 700;
  color: #071B35;
  line-height: 1.3;
}
.chk-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5.5px 10px;
  margin: 5px 0 6px 0;
}
.chk-item {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 7px;
  padding: 4.8px 8px;
  font-size: 7.9pt;
  line-height: 1.3;
}
.chk-num {
  display: inline-block;
  width: 16px;
  height: 16px;
  line-height: 16px;
  text-align: center;
  border-radius: 4px;
  background: #071B35;
  color: #FFFFFF;
  font-size: 7.1pt;
  font-weight: 700;
  margin-right: 5px;
}
.gloss-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 10px;
  margin: 4px 0 6px 0;
}
.gloss-item {
  background: #FFFFFF;
  border: 1px solid #DCE6F2;
  border-radius: 6px;
  padding: 4.2px 8px;
  font-size: 7.75pt;
  line-height: 1.28;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.25pt;
  line-height: 1.32;
}
ul.ref-list li { margin-bottom: 2.0px; color: #2B3B52; }
.ref-num { font-weight: 700; color: #1262C5; margin-right: 4px; }
.badge-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 9px;
  padding: 7px 10px;
  margin-top: 7px;
}
.badge-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 3px;
}
.badge-item img { height: 28px; width: auto; object-fit: contain; }
.badge-txt {
  font-size: 7.1pt;
  line-height: 1.2;
  color: #4A5D78;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
}
"""


def page_chrome(section_label: str, page_num: int, inner_html: str) -> str:
    return f"""
<section class="page">
  <div class="top-accent"></div>
  <header class="hdr">
    <div class="hdr-left">
      <span class="hdr-series">QUANTZEN WHITEPAPER SERIES</span>
      <span class="hdr-sep">|</span>
      <span class="hdr-sec">{section_label}</span>
    </div>
    <div class="hdr-right">Post-Quantum Network, VPN &amp; Sovereign WAN Security</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 011 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum network, VPN, and sovereign WAN security architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">NETWORK PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Wire + Code CBOM</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">eBPF libssl + AWS ELB</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Packet Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/cbom/agility &amp; MTU</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Hybrid Tunnels</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">RFC 9370 + ML-KEM-768</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">Red Agent + CNSA 2.0</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Sovereign WAN Governance, Mosca Waves &amp; Audit Proof</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">24/7 Red Agent probes, Qiskit modeling, RBI Q-SAFE, CNSA 2.0 &amp; DORA</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; QUIC / HTTP3 Edge Gateways &amp; Anti-Amplification Sizing</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Manage 3,600 B UDP Initial limits with PSK resumption &amp; RETRY tokens</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Hybrid WireGuard PQ-PSK &amp; Tunnel Control Plane</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Rotate 256-bit ML-KEM derived PSKs into Noise_IKpsk2 without MTU break</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; RFC 9370 IKEv2 IPsec &amp; TCP/4500 Fragmentation Control</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">IKE_INTERMEDIATE ML-KEM-768/1024 exchange with RFC 7383 / 9329 fallback</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; PSK Custody, CSPRNG Hygiene &amp; eBPF Wire Verification</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">Eliminate hardcoded PSKs &amp; CWE-338 cookies; verify live ciphers via eBPF</text>
</svg>
"""


def svg_hndl_wan_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HNDL passive tap against classical IPsec and VPN backbone links mapped to QuantZen controls">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">1. Passive Fiber Tap</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">IXP peering, subsea cable,</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">or SD-WAN uplink capture</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. Handshake Recording</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Logs IKEv2 ECDH/DH shares</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">plus ESP encrypted packets</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">3. Future CRQC Break</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">Shor recovers DH secret,</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">derives SKEYSEED &amp; SK_e</text>

  <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">4. Full Tunnel Replay</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">DB replication, VoIP &amp;</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">sovereign files exposed</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#0E6942">QuantZen Network &amp; Sovereign WAN Defense-in-Depth Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Network CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AST + AWS ELB + eBPF</text>
  <text x="270" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">PSK &amp; PRNG Gate</text>
  <text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Block CWE-338 &amp; Static PSKs</text>
  <text x="440" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Tunnel Buffer Sizing</text>
  <text x="440" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">RFC 9370 + PQ-PSK + QUIC</text>
  <text x="592" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Verifiable Proof</text>
  <text x="592" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
</svg>
"""


def svg_ikev2_rfc9370() -> str:
    return """
<svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RFC 9370 IKEv2 multiple key exchange handshake with ML-KEM-768/1024 and TCP/4500 encapsulation">
  <rect x="0" y="0" width="680" height="174" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35"/>
  <text x="94" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Initiator VPN Peer</text>
  <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="94" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">IKE_SA_INIT (ECDH)</text>
  <text x="94" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Proposes ADDKE1 = ML-KEM</text>
  <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="94" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">IKE_INTERMEDIATE</text>
  <text x="94" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Sends 1,184-1,568 B PK</text>

  <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="220,64 228,68 220,72" fill="#1262C5"/>
  <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="182,114 174,118 182,122" fill="#0E6942"/>

  <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="340" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">MTU &amp; Transport Guardrails</text>
  <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">RFC 7383 IKE Fragmentation</text>
  <text x="340" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">Splits >1,280 B payloads at app layer</text>
  <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">RFC 9329 TCP/4500 Fallback</text>
  <text x="340" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">Bypasses firewalls dropping UDP frags</text>

  <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="498,64 506,68 498,72" fill="#1262C5"/>
  <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="460,114 452,118 460,122" fill="#0E6942"/>

  <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="586" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Responder Gateway</text>
  <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Encapsulate ML-KEM</text>
  <text x="586" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Returns 1,088-1,568 B CT</text>
  <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Mix SKEYSEED + ESP</text>
  <text x="586" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">AES-256-GCM traffic keys</text>
</svg>
"""


def svg_unified_network_cbom() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified Network CBOM correlating 6-language AST, binaries, AWS edge discovery, and eBPF libssl wire probes">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">VPN agents, buffers, CWE-338 PRNGs</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">ELB/ALB, EC2, ACM, KMS, Secrets</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">Live TLS 1.2/1.3 &amp; ML-KEM shares</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35"/>
  <text x="357" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">QuantZen Network Graph</text>
  <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Gateway-to-Wire Map</text>
  <text x="357" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
  <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5"/>
  <text x="357" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Prioritization</text>
  <text x="577" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. TLS 1.2 &amp; RSA Edge Policies</text>
  <text x="577" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed 1.5 KB Socket Buffers</text>
  <text x="577" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. Static PSKs &amp; Bad PRNGs</text>
  <text x="577" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. Sovereign Backbone Waves</text>
</svg>
"""


def svg_sandbox_tunnel_pipeline() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ X25519MLKEM768 handshakes and widened tunnel buffers">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. Daemon &amp; Config Diff</text>
  <text x="87" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage X25519MLKEM768,</text>
  <text x="87" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">RFC 7383 fragment caps &amp;</text>
  <text x="87" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">4 KB socket recv buffers</text>
  <text x="87" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">zero production PSKs</text>
  <text x="266" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Handshake Self-Test</text>
  <text x="446" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
  <text x="446" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">plus legacy fallback checks</text>
  <text x="446" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,74 550,78 542,82" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Canary Cutover</text>
  <text x="608" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Tunnel Drops</text>
</svg>
"""


def build_html() -> tuple[str, list[str]]:
    logo_qz = resize_png_b64(LOGO_QZ, 280)
    logo_qn = resize_png_b64(LOGO_QN, 400)
    b_iso9001 = resize_png_b64(BADGE_ISO9001, 240)
    b_iso27001 = resize_png_b64(BADGE_ISO27001, 240)
    b_dpiit = resize_png_b64(BADGE_DPIIT, 240)
    b_patent = resize_png_b64(BADGE_PATENT, 240)

    pages: list[str] = []

    # PAGE 1: COVER
    pages.append(
        f"""
<section class="page cover-page">
  <div class="top-accent"></div>
  <div class="cover-top">
    <div class="cover-logos-row">
      <img class="qz" src="{logo_qz}" alt="QuantZen"/>
      <div class="vdiv"></div>
      <img class="qn" src="{logo_qn}" alt="QuantNexus"/>
    </div>
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 011</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum Network, VPN, and Sovereign WAN Security</h1>
  <div class="cover-sub">RFC 9370 IKEv2 ML-KEM Key Exchange, Hybrid WireGuard Tunnels, QUIC Packet Agility, eBPF Live-Wire Telemetry, and Zero-Trust Backbone Provenance</div>
  <p class="cover-desc">
    Site-to-site IPsec VPNs, SD-WAN overlays, submarine backhaul links, and cloud edge gateways carry every cross-datacenter database replica, payment switch frame, and remote workforce session across untrusted fiber. Because passive network taps can archive classical Diffie-Hellman and ECDH handshakes today for future decryption, network teams must modernize IKEv2, WireGuard, QUIC, and TLS edge tunnels using NIST ML-KEM without triggering MTU fragmentation drops or firewall blackholes.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture for post-quantum network, VPN, and sovereign WAN infrastructure.</div>
  </div>
  <div class="badge-row">
    <div class="badge-item"><img src="{b_iso9001}" alt="ISO 9001"/><span class="badge-txt">ISO 9001:2015<br/>E20260852167</span></div>
    <div class="badge-item"><img src="{b_iso27001}" alt="ISO 27001"/><span class="badge-txt">ISO/IEC 27001:2022<br/>ECI/2608/4684</span></div>
    <div class="badge-item"><img src="{b_dpiit}" alt="DPIIT"/><span class="badge-txt">DPIIT Startup India<br/>DIPP285619</span></div>
    <div class="badge-item"><img src="{b_patent}" alt="Patent Pending"/><span class="badge-txt">Indian Patent App.<br/>202641078837</span></div>
  </div>
  <div class="cover-meta">
    <div>
      <div class="meta-lbl">Target Readership</div>
      <div class="meta-val">Network Security Architects, WAN &amp; Cloud Leads, VPN Engineers, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 16, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 011 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page 1 of 15</span>
  </footer>
</section>
"""
    )

    # PAGE 2: EXECUTIVE SUMMARY
    pages.append(
        page_chrome(
            "EXECUTIVE SUMMARY",
            2,
            """
  <div class="kicker">Executive Summary</div>
  <h1 class="page-title">Why Backbone &amp; VPN Traffic Faces Urgent HNDL Risk</h1>
  <div class="lead-bar">
    While many security teams focus post-quantum upgrades on public web browsers, high-value enterprise traffic flows continuously across site-to-site IPsec VPNs, SD-WAN backbones, and cloud transit gateways protected by classical ECDH or Diffie-Hellman key exchange. Passive wiretaps at internet exchange points require zero intrusion into endpoints.
  </div>
  <p>
    Under Harvest Now, Decrypt Later (HNDL) economics, an adversary recording encrypted tunnel handshakes and Encapsulating Security Payload (ESP) streams across carrier links today needs only to wait for a cryptographically relevant quantum computer (CRQC) running Shor's algorithm to recover the Diffie-Hellman shared secret, recompute <code class="inline">SKEYSEED</code>, and decrypt years of archived financial, government, and intellectual-property traffic.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref9">[9]</a>
  </p>
  <p>
    Unlike application-layer migrations, upgrading Layer 3 and Layer 4 network tunnels introduces sharp physical-wire constraints. NIST FIPS 203 <code class="inline">ML-KEM-768</code> and <code class="inline">ML-KEM-1024</code> public keys and ciphertexts span 1,088 to 1,568 bytes, exceeding standard 1,280-byte IPv6 minimum path MTUs and 1,500-byte Ethernet frames once headers are added. Naive deployments trigger silent UDP fragment drops, QUIC anti-amplification stalls, and truncated socket buffers.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. IKEv2 &amp; MTU Fragmentation</div>
      <p>Adding 1,088 to 1,568 B ML-KEM payloads to UDP/500 IKE packets triggers IP fragmentation that stateful firewalls routinely drop unless RFC 7383 or TCP/4500 encapsulation is enabled.</p>
    </div>
    <div class="card">
      <div class="card-title">2. WireGuard Fixed-Header Limits</div>
      <p>WireGuard's Noise_IKpsk2 handshake fits a single 148-byte UDP packet with fixed 32-byte Curve25519 keys, requiring an external ML-KEM PQ-PSK injector for hybrid defense.</p>
    </div>
    <div class="card">
      <div class="card-title">3. QUIC 3x Amplification Ceiling</div>
      <p>QUIC servers cannot exceed 3,600 bytes before address validation; hybrid ML-KEM + ML-DSA cert chains stall handshakes unless tuned with PSK resumption or RETRY packets.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Static PSKs &amp; Buffer Traps</div>
      <p>Hardcoded VPN pre-shared keys in Terraform/code, <code class="inline">CWE-338</code> session PRNGs, and fixed 512-byte socket parsers break confidentiality and crash tunnel daemons.</p>
    </div>
  </div>
  <h2 class="sub">Four Pillars of Quantum-Safe Network Modernization</h2>
  <ul class="clean-list">
    <li><strong>Wire-to-Code Network CBOM:</strong> Correlate 6-language ASTs, compiled VPN/proxy binaries, 11-service AWS ELB/ALB/EC2 metadata, and Linux eBPF <code class="inline">libssl</code> probes into CycloneDX 1.6.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>Hybrid RFC 9370 &amp; PQ-PSK Tunnels:</strong> Pair classical ECDH with NIST FIPS 203 <code class="inline">ML-KEM-768/1024</code> via <code class="inline">IKE_INTERMEDIATE</code> or rotating 256-bit WireGuard PQ-PSKs.<a class="cite" href="#ref2">[2]</a></li>
    <li><strong>Buffer &amp; Custody Pre-Checks:</strong> Detect fixed socket recv buffers (<code class="inline">/cbom/agility</code>), hardcoded PSKs, and weak PRNGs (<code class="inline">/cbom/provenance</code>) before gateway cutover.<a class="cite" href="#ref5">[5]</a></li>
    <li><strong>Sandboxed Verification &amp; Audit Proof:</strong> Validate OpenSSL 3.5+ <code class="inline">X25519MLKEM768</code> roundtrips in <code class="inline">bubblewrap</code>, probe edges with Red Agent, and emit SHA-256 chains.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Post-quantum network resilience is an engineering integration problem, not just a cipher swap. Organizations must pair RFC 9370 IKEv2 fragmentation controls, WireGuard PQ-PSK rotation, and QUIC budget tuning with continuous eBPF wire verification and buffer-agility gates.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - THREAT MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · SOVEREIGN WAN THREAT MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Carrier &amp; Perimeter Adversary Mechanics</div>
  <h1 class="page-title">Sovereign WAN Threat Model: Fiber Taps, Concentrators &amp; HNDL</h1>
  <p>
    Enterprise traffic traversing carrier MPLS networks, cloud transit gateways, submarine fiber links, and public Wi-Fi hotspots sits outside physical datacenter boundaries. Passive optical splitters and BGP route-leak taps capture encrypted packets silently with zero latency signature, making VPN and WAN backbones primary targets for long-term HNDL collection.<a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_hndl_wan_flow()}
    <div class="fig-cap">Figure 1.2: HNDL passive interception path against classical IPsec and WAN tunnels mapped to QuantZen controls.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">Network Asset</th>
        <th style="width:39%;">Classical Failure &amp; HNDL Exposure</th>
        <th style="width:39%;">QuantZen Post-Quantum Countermeasure</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Site-to-Site IPsec VPN</strong></td>
        <td>IKEv2 relies solely on DH Group 14/19/20 (MODP/ECP), letting a CRQC derive historical <code class="inline">SKEYSEED</code> session keys.</td>
        <td>Enable RFC 9370 <code class="inline">IKE_INTERMEDIATE</code> with ML-KEM-768/1024 plus RFC 7383 fragmentation or TCP/4500.</td>
      </tr>
      <tr>
        <td><strong>WireGuard &amp; Mesh SD-WAN</strong></td>
        <td>Pure Curve25519 <code class="inline">Noise_IKpsk2</code> without a post-quantum PSK breaks under Shor's discrete-log attack.</td>
        <td>Inject 256-bit ML-KEM derived rotating PSKs via an authenticated sideband key daemon while keeping kernel speed.</td>
      </tr>
      <tr>
        <td><strong>Cloud Edge &amp; ALB/ELB</strong></td>
        <td>Legacy TLS 1.2 RSA/ECDHE termination policies on load balancers expose ingress APIs and cross-region links.</td>
        <td>Inventory AWS ELB/ALB/ACM via 11-service discovery; upgrade policies to hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3.</td>
      </tr>
      <tr>
        <td><strong>QUIC / HTTP3 Gateways</strong></td>
        <td>Oversized hybrid KEM + ML-DSA chains hit QUIC's 3x amplification ceiling, forcing silent fallback to TCP/TLS 1.2.</td>
        <td>Tune QUIC <code class="inline">RETRY</code> validation and TLS PSK session tickets; verify cipher negotiation via eBPF <code class="inline">libssl</code> probes.</td>
      </tr>
      <tr>
        <td><strong>VPN Client Binaries</strong></td>
        <td>Compiled <code class="inline">.so/.dll/.exe</code> agents contain fixed 512 B hello buffers, static PSKs, or <code class="inline">CWE-338</code> nonce PRNGs.</td>
        <td>Run AST + binary CBOM, <code class="inline">/cbom/agility</code>, and <code class="inline">/cbom/provenance</code> before deploying gateway updates.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Critical Downgrade Reality</div>
    <p>Deploying post-quantum ciphers on a VPN concentrator achieves nothing if misconfigured BGP peers, NAT devices dropping fragmented UDP/500 packets, or silent client fallbacks downgrade connections back to classical ECDHE or TLS 1.2 undetected.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - TUNNEL CRYPTOGRAPHY MECHANICS
    pages.append(
        page_chrome(
            "SECTION 02 · TUNNEL CRYPTOGRAPHY MECHANICS",
            4,
            """
  <div class="kicker">Section 02 &middot; Key Exchange vs. Bulk Data-Plane Encryption</div>
  <h1 class="page-title">Tunnel Cryptography Mechanics: Classical DH vs. ML-KEM</h1>
  <p>
    Every encrypted network tunnel separates two distinct cryptographic operations: an <strong>asymmetric handshake</strong> that establishes shared secrets over untrusted links, and a <strong>symmetric data plane</strong> (AES-256-GCM or ChaCha20-Poly1305) encrypting packets at line rate. Quantum threats impact these two planes differently.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <p>
    Shor's algorithm completely breaks finite-field Diffie-Hellman (MODP), ECDH (P-256, X25519), RSA, and ECDSA authentication. Conversely, Grover's quadratic search leaves 256-bit symmetric packet ciphers with at least 128 bits of post-quantum security. Therefore, high-speed hardware NIC offload engines running AES-256-GCM IPsec ESP or ChaCha20-Poly1305 WireGuard frames remain quantum-safe once their key-establishment layer moves to NIST FIPS 203 <code class="inline">ML-KEM</code>.<a class="cite" href="#ref12">[12]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:25%;">Tunnel Mechanism</th>
        <th style="width:17%;">Public Key / Share</th>
        <th style="width:17%;">Ciphertext / Sig</th>
        <th style="width:41%;">Wire Impact &amp; Migration Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>X25519 / ECDH P-256</strong></td>
        <td class="num">32 B / 65 B</td>
        <td class="num">32 B / 65 B</td>
        <td><span class="pill-sm pill-amber">Retire Alone</span> Vulnerable to Shor; keep only inside hybrid pairings.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-768 (FIPS 203)</strong></td>
        <td class="num">1,184 B</td>
        <td class="num">1,088 B</td>
        <td><span class="pill-sm pill-blue">Cat 3 Standard</span> Default for TLS 1.3 <code class="inline">X25519MLKEM768</code> and enterprise IPsec.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024 (FIPS 203)</strong></td>
        <td class="num">1,568 B</td>
        <td class="num">1,568 B</td>
        <td><span class="pill-sm pill-navy">CNSA 2.0 Target</span> Required for sovereign backbones &amp; NSS network gear.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (FIPS 204)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B</td>
        <td><span class="pill-sm pill-blue">Peer Auth</span> Replaces ECDSA/RSA gateway identity certs in IKE_AUTH/TLS.</td>
      </tr>
      <tr>
        <td><strong>AES-256-GCM / ChaCha20</strong></td>
        <td class="num">256-bit Key</td>
        <td class="num">16 B Tag</td>
        <td><span class="pill-sm pill-green">Retain Data Plane</span> Post-quantum safe; preserves NIC inline ESP hardware speed.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why Hybrid Key Exchange First?</div>
      <p>Combining classical <code class="inline">X25519</code> or <code class="inline">ECP-256</code> with <code class="inline">ML-KEM-768/1024</code> via a quantum-resistant KDF ensures a tunnel remains secure even if a mathematical flaw appears in either primitive before standardization matures.<a class="cite" href="#ref4">[4]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Why ESP / WireGuard Line Rate Survives</div>
      <p>Because ML-KEM runs only during SA setup or periodic re-keying (every 120 seconds to 1 hour), bulk throughput on 10 Gbps to 400 Gbps sovereign links incurs near-zero per-packet overhead.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Architectural Principle</div>
    <p>Keep existing AES-256-GCM and ChaCha20-Poly1305 NIC/kernel data planes intact. Focus engineering effort on absorbing the 1.1 to 1.6 KB ML-KEM handshake payloads and 3.3 KB ML-DSA authentication signatures cleanly across MTU-constrained paths.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - RFC 9370 IKEV2 IPSEC
    pages.append(
        page_chrome(
            "SECTION 03 · RFC 9370 IKEV2 & MTU FRAGMENTATION",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Site-to-Site &amp; Gateway IPsec Modernization</div>
  <h1 class="page-title">RFC 9370 IKEv2 IPsec Architecture &amp; MTU Fragmentation Controls</h1>
  <p>
    Legacy IKEv2 (RFC 7296) allows only a single Key Exchange (<code class="inline">KE</code>) payload inside <code class="inline">IKE_SA_INIT</code> and caps classical payloads comfortably under 500 bytes. <strong>RFC 9370</strong> (Multiple Key Exchanges in IKEv2) solves both scale and hybrid agility by negotiating up to seven additional key exchanges (<code class="inline">ADDKE1</code> to <code class="inline">ADDKE7</code>) carried inside encrypted <code class="inline">IKE_INTERMEDIATE</code> messages before <code class="inline">IKE_AUTH</code>.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <div class="figure-wrap">
    {svg_ikev2_rfc9370()}
    <div class="fig-cap">Figure 1.3: RFC 9370 IKEv2 hybrid handshake combining ECDH in IKE_SA_INIT with ML-KEM in IKE_INTERMEDIATE plus RFC 7383 / RFC 9329 MTU safeguards.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Failure Mode</th>
        <th style="width:36%;">Root Cause on Production WANs</th>
        <th style="width:40%;">Required Engineering Mitigation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Carrier UDP Fragment Drops</strong></td>
        <td>ML-KEM-1024 (1,568 B) + IP/UDP/IKE headers exceeds 1,500 B Ethernet MTU; middleboxes drop IP fragments.</td>
        <td>Mandate <strong>RFC 7383</strong> IKE fragmentation (fragment threshold 1,200 B) so IP fragments never appear on wire.</td>
      </tr>
      <tr>
        <td><strong>Stateful Firewall Blocking</strong></td>
        <td>Strict enterprise DMZ firewalls drop fragmented UDP/500 or non-standard IKE_INTERMEDIATE packets.</td>
        <td>Enable <strong>RFC 9329 TCP/4500</strong> encapsulation fallback for NAT-T and restrictive carrier links.</td>
      </tr>
      <tr>
        <td><strong>Cookie DoS Amplifiers</strong></td>
        <td>Unauthenticated peers forcing ML-KEM keygen on spoofed IPs exhaust gateway CPU cores.</td>
        <td>Enforce IKEv2 stateless <code class="inline">COOKIE</code> exchange inside <code class="inline">IKE_SA_INIT</code> before running ML-KEM decapsulation.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA Cert Bloat in IKE_AUTH</strong></td>
        <td>Sending full ML-DSA-65/87 certificate chains pushes <code class="inline">IKE_AUTH</code> past 8 KB, compounding latency.</td>
        <td>Use RFC 7383 fragmentation on <code class="inline">IKE_AUTH</code> plus hash-and-URL or pre-distributed local trust anchors.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Blackhole IPsec Rule</div>
    <p>Never enable ML-KEM in IKEv2 without validating both RFC 7383 application-layer fragmentation and RFC 9329 TCP/4500 fallback across every carrier hop; otherwise silent UDP blackholes will sever branch VPNs during cutover.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - HYBRID WIREGUARD & PQ-PSK
    pages.append(
        page_chrome(
            "SECTION 04 · HYBRID WIREGUARD & PQ-PSK",
            6,
            """
  <div class="kicker">Section 04 &middot; High-Speed Mesh &amp; Kernel Tunnel Agility</div>
  <h1 class="page-title">Hybrid WireGuard Tunnels, PQ-PSK Rotation &amp; Noise Protocol Limits</h1>
  <p>
    Modern cloud overlays, Kubernetes CNI meshes, and SD-WAN appliances increasingly rely on WireGuard due to its compact 4,000-line kernel footprint and single-RTT <code class="inline">Noise_IKpsk2</code> handshake. However, WireGuard's wire format intentionally hardcodes static 32-byte Curve25519 ephemeral and static keys inside a fixed 148-byte initiation message, leaving zero room for 1,184-byte ML-KEM public keys.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">The 32-Byte PresharedKey (PSK) Slot</div>
      <p>WireGuard's <code class="inline">Noise_IKpsk2</code> design mixes an optional 256-bit <code class="inline">PresharedKey</code> directly into the symmetric chaining key alongside Curve25519 Diffie-Hellman outputs. Even if a CRQC later breaks Curve25519, an adversary cannot derive session keys without knowing the 256-bit PSK.</p>
    </div>
    <div class="card">
      <div class="card-title">Dynamic ML-KEM PQ-PSK Injection</div>
      <p>Rather than static PSKs (which lack forward secrecy if an endpoint is compromised), architectures such as <strong>Rosenpass</strong> run an authenticated user-space sideband daemon over ML-KEM / Classic McEliece to derive and inject fresh 256-bit PSKs into the kernel WireGuard interface every 120 seconds.</p>
    </div>
  </div>
  <h2 class="sub">Engineering Guardrails for Hybrid WireGuard Deployments</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Control Area</th>
        <th style="width:38%;">Static / Naive Configuration Risk</th>
        <th style="width:38%;">Hardened Post-Quantum Pattern</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Static Config PSKs</strong></td>
        <td>Writing a fixed <code class="inline">PresharedKey = ...</code> in <code class="inline">wg0.conf</code> or Git repos breaks forward secrecy on host compromise.</td>
        <td>Rotate 256-bit PSKs via ephemeral ML-KEM user-space key exchange; keep zero static PSKs in code or YAML.</td>
      </tr>
      <tr>
        <td><strong>PSK Rotation Race</strong></td>
        <td>Updating peer PSKs asynchronously while a kernel rekey fires drops active TCP flows for up to 180 seconds.</td>
        <td>Coordinate rekey cadence cleanly with kernel <code class="inline">wg set</code> timers and verify zero packet drop under canary load.</td>
      </tr>
      <tr>
        <td><strong>Sideband Control Port</strong></td>
        <td>Unauthenticated UDP key-exchange ports expose peers to reflection or state-exhaustion DoS attacks.</td>
        <td>Authenticate sideband KEM exchanges with ML-DSA peer keys or biscuit cookies and rate-limit per peer IP.</td>
      </tr>
      <tr>
        <td><strong>Multi-OS Fleet Drift</strong></td>
        <td>Legacy Linux/Windows/macOS endpoints run pure Curve25519 without the PQ-PSK daemon active.</td>
        <td>Verify binary CBOMs and peer telemetry continuously so un-upgraded endpoints are flagged before compliance gates.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Preserving Kernel Fast Paths</div>
    <p>Hybrid PQ-PSK rotation lets engineering teams keep WireGuard's unmodified kernel ChaCha20-Poly1305 data plane and zero-fragmentation 148-byte handshake while neutralizing Shor HNDL risk across cloud-to-edge meshes.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - QUIC, HTTP/3 & ANTI-AMPLIFICATION
    pages.append(
        page_chrome(
            "SECTION 05 · QUIC, HTTP/3 & EDGE GATEWAYS",
            7,
            """
  <div class="kicker">Section 05 &middot; Edge Ingress &amp; Amplification Budgets</div>
  <h1 class="page-title">QUIC, HTTP/3 Edge Gateways &amp; 3x Anti-Amplification Constraints</h1>
  <p>
    Modern zero-trust access proxies, ZTNA tunnels, and HTTP/3 API gateways increasingly encapsulate client traffic over <strong>QUIC (RFC 9000)</strong> instead of TCP. While TLS 1.3 over TCP gracefully spans multiple segments to transmit <code class="inline">X25519MLKEM768</code> key shares and <code class="inline">ML-DSA</code> certificates, QUIC enforces strict UDP anti-amplification limits during the initial handshake.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">The 3x Amplification Ceiling</div>
      <p>To stop reflection DoS attacks, a QUIC server cannot send more than <strong>3x the bytes</strong> received from an unvalidated IP. Because clients pad <code class="inline">Initial</code> UDP packets to 1,200 bytes, the server gets only <strong>3,600 bytes</strong> before stalling for an ACK.</p>
    </div>
    <div class="card">
      <div class="card-title">ML-KEM + ML-DSA Budget Clash</div>
      <p>A server sending an <code class="inline">X25519MLKEM768</code> ServerHello share (1,120 B) plus a two-hop <code class="inline">ML-DSA-65</code> certificate chain (&gt;8,500 B) exceeds 3,600 bytes by nearly 3x, adding 1 to 2 extra RTTs or failing client timeouts.</p>
    </div>
    <div class="card">
      <div class="card-title">UDP /443 Blocking Drift</div>
      <p>Enterprise egress proxies that block oversized UDP/443 QUIC frames force silent browser or ZTNA fallback to TCP TLS, where legacy load balancers may still negotiate classical ECDHE.</p>
    </div>
  </div>
  <h2 class="sub">Engineering Patterns to Keep QUIC &amp; TLS Edge Latency Low</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:25%;">Edge Optimization</th>
        <th style="width:23%;">Wire Budget Impact</th>
        <th style="width:52%;">Operational Guidance for ZTNA &amp; HTTP/3 Gateways</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>TLS 1.3 PSK Resumption</strong></td>
        <td>Saves ~8 KB cert chain</td>
        <td>Prioritize <code class="inline">X25519MLKEM768</code> with forward-secure PSK tickets so reconnects stay inside 1 RTT and under 3,600 B.</td>
      </tr>
      <tr>
        <td><strong>Compact Auth Chains</strong></td>
        <td>Cuts handshake 40 to 60%</td>
        <td>Keep intermediate hops shallow; avoid RSA-4096 or 4-cert chains alongside ML-KEM until leaf ML-DSA is compact.</td>
      </tr>
      <tr>
        <td><strong>QUIC RETRY Validation</strong></td>
        <td>Lifts 3x cap early</td>
        <td>When hybrid PQC cert chains exceed 3.6 KB, test <code class="inline">RETRY</code> address-validation tokens vs. 2-packet ClientHello pacing.</td>
      </tr>
      <tr>
        <td><strong>Hybrid ECDSA Leaf + PQC KEM</strong></td>
        <td>Keeps ServerHello ~2.4 KB</td>
        <td>Adopt <code class="inline">X25519MLKEM768</code> for immediate HNDL confidentiality first while staging <code class="inline">ML-DSA</code> certs per NIST IR 8547.<a class="cite" href="#ref12">[12]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Decouple Confidentiality From Auth Bloat</div>
    <p>Roll out <code class="inline">X25519MLKEM768</code> key exchange across TLS 1.3 and QUIC edge gateways immediately to stop HNDL wire capture without waiting for multi-kilobyte ML-DSA certificate chains to clear every legacy UDP path.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - SOCKET & PACKET BUFFER AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · PACKET & SOCKET BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; QuantZen /cbom/agility Analysis</div>
  <h1 class="page-title">Socket &amp; Packet-Parser Buffer Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Even when network architects enable RFC 9370 or <code class="inline">X25519MLKEM768</code> on edge infrastructure, custom VPN clients, C/C++ TLS proxies, Go tunnel multiplexers, and Java gateway filters routinely crash or truncate handshakes because fixed-size stack and socket buffers were sized for 32-to-256-byte classical keys. QuantZen's <code class="inline">/cbom/agility</code> engine detects these traps in source code and binaries before deployment.
  </p>
  <div class="code-block"><span class="code-cm">// Anti-pattern flagged by QuantZen /cbom/agility in C/C++ VPN &amp; proxy parsers</span>
<span class="code-kw">struct</span> <span class="code-ty">ike_ke_frame_v1</span> {
    <span class="code-ty">uint16_t</span> ke_group;
    <span class="code-ty">uint16_t</span> ke_len;
    <span class="code-ty">uint8_t</span>  key_payload[<span class="code-num">512</span>];    <span class="code-cm">// FAILS: ML-KEM-768 PK is 1,184 B; ML-KEM-1024 is 1,568 B!</span>
};

<span class="code-cm">// Agile refactoring verified in /code-simulate before cutover</span>
<span class="code-kw">struct</span> <span class="code-ty">ike_ke_frame_v2</span> {
    <span class="code-ty">uint16_t</span> ke_group;            <span class="code-cm">// RFC 9370 ADDKE / ML-KEM-1024 identifier</span>
    <span class="code-ty">uint16_t</span> ke_len;              <span class="code-cm">// Bounds-checked length up to 4,096 B</span>
    <span class="code-ty">uint8_t</span>  key_payload[<span class="code-num">4096</span>];   <span class="code-cm">// Safely handles ML-KEM + hybrid shares + ASN.1 framing</span>
};</div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Network Component</th>
        <th style="width:38%;">Fixed-Buffer Anti-Pattern</th>
        <th style="width:39%;">PQC Wire Failure &amp; Required Fix</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C / C++ Tunnel Daemons</strong></td>
        <td><code class="inline">uint8_t hello_buf[1024];</code> or <code class="inline">char ke_pem[512];</code> in custom TLS/IKE parsers.</td>
        <td>Silently truncates 1.6 to 2.0 KB hybrid ClientHellos; migrate to <code class="inline">&gt;=4,096 B</code> or length-checked heap slices.</td>
      </tr>
      <tr>
        <td><strong>Java / Netty Edge Proxies</strong></td>
        <td><code class="inline">ByteBuffer.allocate(1500)</code> inside custom SSLEngine handshake decoders.</td>
        <td>Triggers <code class="inline">BUFFER_OVERFLOW</code> loops on ML-KEM + ML-DSA ServerHellos; size from <code class="inline">SSLSession.getPacketBufferSize()</code>.</td>
      </tr>
      <tr>
        <td><strong>Go / Node / Python Proxies</strong></td>
        <td><code class="inline">Buffer.alloc(1024)</code> or fixed 1,500-byte UDP <code class="inline">recvfrom</code> slices in custom tunnels.</td>
        <td>Drops multi-fragment <code class="inline">IKE_INTERMEDIATE</code> or QUIC Initial frames; raise socket read slices to <code class="inline">&gt;=8,192 B</code>.</td>
      </tr>
      <tr>
        <td><strong>Firewall DPI &amp; WAFs</strong></td>
        <td>Hardcoded ClientHello inspection window capped at the first TCP packet (1,460 B).</td>
        <td>Splits <code class="inline">X25519MLKEM768</code> SNI across segment 2, breaking SNI routing unless multi-segment reassembly is enabled.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">DPI &amp; Middlebox Warning</div>
    <p>Hybrid TLS 1.3 <code class="inline">X25519MLKEM768</code> ClientHellos (~1,700 to 2,000 bytes) frequently push the SNI extension past the first 1,460-byte TCP MSS segment. Audit both application buffers and middlebox DPI parsers via <code class="inline">/cbom/agility</code> prior to rollout.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - PSK CUSTODY, WEAK PRNGS & AWS DISCOVERY
    pages.append(
        page_chrome(
            "SECTION 07 · PSK CUSTODY & CLOUD PROVENANCE",
            9,
            """
  <div class="kicker">Section 07 &middot; QuantZen /cbom/provenance &amp; AWS Discovery</div>
  <h1 class="page-title">VPN PSK Custody, Weak PRNGs &amp; AWS Gateway Provenance (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Deploying ML-KEM on a VPN tunnel delivers zero protection if the gateway's authentication PSK is hardcoded inside an automation playbook, if IKEv2 SPIs and nonces rely on predictable random number generators, or if cloud load balancers terminate traffic on stale RSA-2048 TLS policies.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Hardcoded PSKs &amp; Private Keys</div>
      <p>QuantZen's <code class="inline">/cbom/provenance</code> analyzer classifies key material across 6-language source trees and IaC configs (<code class="inline">HARDCODED_IN_CODE</code>, static WireGuard/IPsec PSKs, PEM keys vs. KMS/HSM handles) without ever printing or extracting raw secret values.</p>
    </div>
    <div class="card">
      <div class="card-title">CWE-338 Session &amp; Nonce PRNGs</div>
      <p>Using <code class="inline">rand()</code>, <code class="inline">Math.random()</code>, or Python <code class="inline">random</code> for session cookies, tunnel IVs, or ephemeral nonces allows classical key recovery and AEAD tag forgery. AST pre-merge gates eliminate <code class="inline">CWE-338</code> and non-constant-time checks.<a class="cite" href="#ref5">[5]</a></p>
    </div>
  </div>
  <h2 class="sub">Read-Only 11-Service AWS Network &amp; Gateway Posture Discovery</h2>
  <p>
    Cloud WAN architectures distribute TLS termination and tunnel key custody across multiple AWS services. QuantZen's <code class="inline">quantzen/aws_discovery/</code> engine conducts strictly read-only metadata discovery across 11 services without ever calling <code class="inline">secretsmanager:GetSecretValue</code>:
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">AWS Network Tier</th>
        <th style="width:38%;">Metadata Inspected (Read-Only)</th>
        <th style="width:38%;">PQC &amp; Custody Findings Surfaced</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ELB / ALB &amp; EC2</strong></td>
        <td>Listener SSL policies, minimum TLS versions, cipher suites, and EC2 VPN/proxy instance tags.</td>
        <td>Flags legacy <code class="inline">ELBSecurityPolicy-2016-08</code> TLS 1.2 listeners and classical-only ingress endpoints.</td>
      </tr>
      <tr>
        <td><strong>ACM, ACM-PCA &amp; CloudHSM</strong></td>
        <td>Certificate key algorithms (RSA-2048 vs. ECDSA), issuer hierarchies, and HSM cluster bindings.</td>
        <td>Maps gateway leaf certificates to root CAs and identifies HSM/PKI readiness gaps pre-cutover.</td>
      </tr>
      <tr>
        <td><strong>KMS, Secrets, IAM &amp; Lambda</strong></td>
        <td>CMK rotation policies, Secrets Manager rotation intervals, and execution-role KMS permissions.</td>
        <td>Identifies unrotated VPN PSK secrets and over-privileged gateway roles without reading secret payloads.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Secret Discovery Guarantee</div>
    <p>QuantZen maps load-balancer TLS policies, certificate hierarchies, and gateway secret rotation strictly through read-only metadata APIs and local AST checks, keeping production PSKs and private keys untouched inside client custody.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - UNIFIED NETWORK CBOM
    pages.append(
        page_chrome(
            "SECTION 08 · UNIFIED NETWORK CBOM",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Eliminating Shadow Tunnels</div>
  <h1 class="page-title">Unified Network CBOM: AST, Binary, Cloud &amp; eBPF Live-Wire Telemetry</h1>
  <p>
    Network configuration files rarely reflect live packet behavior: a proxy configured for hybrid TLS 1.3 may silently downgrade to classical ECDHE when peering with legacy third-party gateways, or a compiled binary VPN client may bundle an outdated OpenSSL library. Correlating static code, binaries, cloud posture, and live kernel telemetry into one <strong>CycloneDX 1.6 CBOM</strong> eliminates blind spots.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="figure-wrap">
    {svg_unified_network_cbom()}
    <div class="fig-cap">Figure 1.4: Unified Network CBOM correlating 6-language AST, offline binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Discovery Plane</th>
        <th style="width:38%;">Artifacts &amp; Telemetry Inspected</th>
        <th style="width:38%;">Shadow Tunnel Risk Uncovered</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>6-Language Tree-sitter AST</strong></td>
        <td>C/C++, Go, Python, JS/TS, Java, and Kotlin tunnel agents, proxy filters, and IaC helpers.</td>
        <td>Hardcoded PSKs, <code class="inline">CWE-338</code> session PRNGs, fixed 512-1,500 B socket buffers, and TLS 1.2 pins.</td>
      </tr>
      <tr>
        <td><strong>Offline Binary Scanner</strong></td>
        <td>Compiled <code class="inline">.so</code>, <code class="inline">.dll</code>, <code class="inline">.exe</code>, and <code class="inline">.jar/.war</code> VPN daemons and vendor SD-WAN clients.</td>
        <td>Statically linked classical OpenSSL/mbedTLS libraries lacking <code class="inline">ML-KEM</code> or RFC 9370 symbols.</td>
      </tr>
      <tr>
        <td><strong>AWS 11-Service Discovery</strong></td>
        <td>ELB/ALB, EC2, ACM, ACM-PCA, KMS, CloudHSM, IAM, S3, RDS, Lambda, Secrets Manager.</td>
        <td>Classical TLS 1.2 load-balancer policies, non-rotating gateway keys, and unmonitored edge endpoints.</td>
      </tr>
      <tr>
        <td><strong>Linux eBPF <code class="inline">libssl</code> Probe</strong></td>
        <td>Opt-in read-only BCC uprobes observing live TLS handshakes on proxy, VPN, and mesh sockets.</td>
        <td>Detects real-time cipher downgrades to ECDHE/RSA even when static gateway configs claim PQC support.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Air-Gapped Sovereign Telemetry</div>
    <p>All AST, binary, and eBPF <code class="inline">libssl</code> correlation executes locally inside air-gapped or private VPC perimeters, keeping sensitive WAN routing topologies and peer inventories strictly under sovereign control.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - SANDBOXED MIGRATION & OPENSSL 3.5+
    pages.append(
        page_chrome(
            "SECTION 09 · SANDBOXED MIGRATION & OPENSSL 3.5+",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Safe Automated Remediation</div>
  <h1 class="page-title">Sandboxed Tunnel Migration &amp; OpenSSL 3.5+ Verification</h1>
  <p>
    Applying cipher-suite updates or buffer patches directly to production VPN gateways and ingress proxies risks severed site-to-site links and dropped workforce sessions. QuantZen's <code class="inline">/code-simulate</code> engine validates proposed tunnel code diffs, socket-buffer expansions, and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> self-tests inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox before human approval.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_tunnel_pipeline()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened tunnel buffers pre-cutover.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ Capability Self-Tests</div>
      <p>QuantZen runs capability-gated OpenSSL 3.5+ self-tests confirming <code class="inline">ML-KEM-768</code> encapsulation/decapsulation and <code class="inline">ML-DSA-65</code> signature verification succeed cleanly inside the target container image before any gateway binary is promoted.</p>
    </div>
    <div class="card">
      <div class="card-title">EBS/EC2 PQC &amp; Fallback Regression Checks</div>
      <p>Simulated migration patches test widened <code class="inline">4 KB</code> socket buffers against hybrid <code class="inline">X25519MLKEM768</code> ClientHellos alongside AWS EC2/EBS PQC posture checks, ensuring legacy peers degrade gracefully under policy rather than crashing.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Outage Cutover Gate</div>
    <p>Fail-closed <code class="inline">bubblewrap</code> namespaces (<code class="inline">--unshare-all</code>, read-only rootfs, private <code class="inline">tmpfs</code>) prove buffer safety and OpenSSL 3.5+ crypto parity deterministically, requiring explicit human engineering sign-off before WAN deployment.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT WAVE PRIORITIZATION
    pages.append(
        page_chrome(
            "SECTION 10 · MOSCA & QISKIT WAVE PLANNING",
            12,
            """
  <div class="kicker">Section 10 &middot; Quantitative Quantum Risk Modeling</div>
  <h1 class="page-title">Prioritizing Backbone Waves with Mosca <code class="inline">X+Y&gt;Z</code> &amp; IBM Qiskit</h1>
  <p>
    Global WANs span thousands of branch tunnels, partner extranets, and public ingress edges. Using <strong>Mosca's inequality</strong> (<code class="inline">X + Y &gt; Z</code>) paired with traffic sensitivity and <strong>IBM Qiskit</strong> fault-tolerant resource modeling lets network teams sequence upgrades where passive HNDL capture causes the highest multi-decade harm.<a class="cite" href="#ref9">[9]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    QuantZen's <code class="inline">quantzen/quantum/</code> engine runs IBM Qiskit <code class="inline">StatevectorSampler</code> Shor and Grover demonstration circuits alongside Gidney-Ekera 2021 logical-qubit estimates while explicitly separating hardware CRQC timelines from binding statutory deadlines (NSA CNSA 2.0, NIST IR 8547, RBI Q-SAFE, DPDP Rules).
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:16%;">Wave</th>
        <th style="width:24%;">Data Sensitivity (X)</th>
        <th style="width:32%;">Target Network &amp; Tunnel Links</th>
        <th style="width:28%;">Engineering Deliverable</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill-sm pill-navy">Wave 1</span></td>
        <td><strong>15 to 30+ Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Sovereign, Core Banking, Defense</span></td>
        <td>Cross-DC DB replication VPNs, subsea/carrier backhaul IPsec, HSM peering, and static-PSK tunnels.</td>
        <td>Eliminate static PSKs &amp; CWE-338 PRNGs; deploy RFC 9370 ML-KEM-1024 + TCP/4500 fallback.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-blue">Wave 2</span></td>
        <td><strong>5 to 15 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Workforce ZTNA, Cloud Edge</span></td>
        <td>AWS ALB/ELB ingress, QUIC/HTTP3 gateways, branch SD-WAN meshes, and remote-access VPNs.</td>
        <td>Enable <code class="inline">X25519MLKEM768</code> TLS 1.3 &amp; WireGuard PQ-PSK rotation; verify via eBPF <code class="inline">libssl</code> probes.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-cyan">Wave 3</span></td>
        <td><strong>&lt; 5 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Telemetry &amp; Staging Links</span></td>
        <td>Non-PII observability streams, ephemeral dev/test VPC peering, and internal health-check tunnels.</td>
        <td>Enforce 4 KB crypto-agile socket buffers and OpenSSL 3.5+ base images in routine refreshes.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Evidence-Backed Capital Planning</div>
      <p>Combining Gidney-Ekera resource modeling with carrier link criticality gives network boards objective Mosca priorities rather than reactive hardware refresh cycles.</p>
    </div>
    <div class="card">
      <div class="card-title">Strict Timeline Separation</div>
      <p>QuantZen separates research-grade qubit estimates from mandatory compliance dates such as CNSA 2.0's Jan 2027 networking acquisition gate and NIST IR 8547's 2030 cutoff.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Risk-Weighted Backbone Cutover</div>
    <p>Prioritize Wave 1 carrier backhaul, DB replication tunnels, and any hardcoded PSK or <code class="inline">CWE-338</code> findings first, while enforcing hybrid <code class="inline">X25519MLKEM768</code> defaults across every cloud load balancer.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - RED AGENT, AUDIT CHAINS & MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · VERIFICATION & GLOBAL MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; Continuous Edge Proof &amp; Regulatory Alignment</div>
  <h1 class="page-title">Continuous Edge Red-Agent Probing, Audit Chains &amp; Global Mandates</h1>
  <p>
    Network posture drifts every time a firewall rule, load-balancer listener, or SD-WAN firmware image updates. QuantZen's <strong>24/7 SSRF-safe Autonomous Red Agent</strong> (with deterministic fallback) probes authorized ingress gateways under strict RFC 1918/metadata SSRF guards, appending every CycloneDX CBOM, eBPF wire snapshot, and sandbox verification into a <strong>SHA-256 hash-chained audit trail</strong>.<a class="cite" href="#ref7">[7]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Framework</th>
        <th style="width:22%;">Effective Window</th>
        <th style="width:54%;">Network, VPN &amp; Sovereign WAN Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 2027 Gate to 2030/33</td>
        <td>Networking equipment procurement transitions to ML-KEM-1024 and ML-DSA-87 with full IPsec/TLS compliance by 2030.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547</strong></td>
        <td>2030 / 2031 Federal Cutoff</td>
        <td>Deprecates RSA and ECC key agreement across all bit lengths after 2030; mandates PQC key establishment across networks.<a class="cite" href="#ref12">[12]</a></td>
      </tr>
      <tr>
        <td><strong>India RBI Q-SAFE &amp; CSCRF</strong></td>
        <td>2026 to 2027+ Roadmap</td>
        <td>CBOM visibility across payment-switch WAN links, API/TLS governance, and air-gapped banking perimeter proof.<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>India DPDP Act &amp; Rules</strong></td>
        <td>May 13, 2027 (Full Rules)</td>
        <td>Reasonable encryption safeguards protecting personal data in transit across cloud and partner links against statutory fines.</td>
      </tr>
      <tr>
        <td><strong>EU DORA &amp; NIS2</strong></td>
        <td>Active Enforcement</td>
        <td>Cryptographic resilience testing of third-party ICT network links, VPN concentrators, and automated failover evidence.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
      <tr>
        <td><strong>UAE Encryption Policy</strong></td>
        <td>Active National Mandate</td>
        <td>Sovereign cryptographic inventory and quantum-resistant transition planning across regulated telecom and public WANs.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Unified Network Compliance Ledger</div>
    <p>A single SHA-256 hash-chained ledger uniting CycloneDX 1.6 network CBOMs, AWS ELB/ALB posture, eBPF live-wire telemetry, and OpenSSL 3.5+ sandbox receipts satisfies CNSA 2.0, NIST IR 8547, RBI Q-SAFE, DPDP, and DORA examiners together.</p>
  </div>
""",
        )
    )

    # PAGE 14: SECTION 12 - HOW QUANTZEN OPERATIONALIZES
    pages.append(
        page_chrome(
            "SECTION 12 · QUANTZEN ARCHITECTURE",
            14,
            """
  <div class="kicker">Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove</div>
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum Network &amp; WAN Security</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a unified <strong>Verify &rarr; Route &rarr; Prove</strong> software architecture running inside private VPCs or air-gapped perimeters without exfiltrating PSKs or routing configs. Below we distinguish verified production capabilities built today from planned 2027+ network roadmap extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>AST, Binary &amp; AWS Network CBOM:</strong> Scans 6-language tunnel codebases, <code class="inline">.so/.dll/.exe/.jar</code> VPN clients, and 11 AWS services (<code class="inline">ELB/ALB, EC2, ACM, ACM-PCA, KMS, Secrets Manager</code>) with zero <code class="inline">get_secret_value</code> calls.</li>
        <li><strong>Socket Buffer &amp; Custody Checks:</strong> Flags fixed packet/hello buffers (<code class="inline">/cbom/agility</code>), hardcoded PSKs, and <code class="inline">CWE-338</code> session PRNGs (<code class="inline">/cbom/provenance</code>) pre-merge.</li>
        <li><strong>eBPF Live-Wire &amp; Bubblewrap Sandbox:</strong> Correlates Linux eBPF <code class="inline">libssl</code> telemetry with CycloneDX CBOMs and verifies OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> self-tests via <code class="inline">/code-simulate</code>.</li>
        <li><strong>Qiskit Lab, Red Agent &amp; Audit Chain:</strong> Models Mosca/Gidney-Ekera backbone waves, probes edges safely, and exports 19-framework SHA-256 receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Network &amp; WAN Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Multi-Vendor RFC 9370 &amp; PQ-PSK Orchestrator (2027+):</strong> Automated policy rollout across cloud transit gateways, IPsec concentrators, and WireGuard SD-WAN meshes.</li>
        <li><strong>Active eBPF/XDP MTU &amp; QUIC Profiler (2027+):</strong> Real-time kernel packet-drop and 3x amplification budget telemetry across carrier and branch uplinks.</li>
        <li><strong>Federated Sovereign WAN &amp; SI Workbench (2028+):</strong> Multi-tenant cross-border tunnel attestation and continuous partner-link compliance portals for system integrators.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero Rip-and-Replace WAN Evolution</div>
    <p>QuantZen protects existing router, firewall, and load-balancer investments while systematically eliminating TLS 1.2 downgrades, static PSKs, and fixed socket buffers ahead of hybrid ML-KEM cutover.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build a Wire-to-Code CBOM", "Correlate 6-language AST, VPN binaries, 11-service AWS ELB/ACM posture, and eBPF libssl probes."),
        ("Retire TLS 1.2 Edge Listeners", "Upgrade cloud ALB/ELB and proxy ingress policies to TLS 1.3 with hybrid X25519MLKEM768."),
        ("Enable RFC 9370 + RFC 7383", "Configure IKE_INTERMEDIATE ML-KEM alongside 1,200 B IKE fragmentation and TCP/4500 fallback."),
        ("Add WireGuard PQ-PSK Rotation", "Inject rotating 256-bit ML-KEM derived PSKs into Noise_IKpsk2 without static config secrets."),
        ("Tune QUIC 3x Amplification", "Pair QUIC RETRY validation and TLS PSK tickets so ML-KEM handshakes clear 3,600 B budgets."),
        ("Widen Fixed Socket Buffers", "Run /cbom/agility to expand 512-1,500 B C/Go/Java buffers and DPI windows to >=4,096 B."),
        ("Eliminate Hardcoded PSKs", "Use /cbom/provenance to remove repository PSKs and static tunnel keys into KMS/HSM custody."),
        ("Block CWE-338 Session PRNGs", "Enforce CSPRNGs for IKE SPIs, cookies, and AEAD nonces in pre-merge AST CI gates."),
        ("Verify in Bubblewrap First", "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 roundtrips and legacy peer fallbacks via /code-simulate."),
        ("Anchor SHA-256 Audit Proof", "Continuously probe edges with Red Agent and export hash-chained CNSA 2.0 / DPDP receipts."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("RFC 9370 (IKEv2 ADDKE):", "Extension enabling up to seven additional key exchanges inside IKE_INTERMEDIATE for hybrid ML-KEM."),
        ("RFC 7383 / RFC 9329:", "Application-layer IKE fragmentation and TCP/4500 encapsulation preventing carrier UDP fragment drops."),
        ("WireGuard PQ-PSK:", "256-bit post-quantum derived preshared key mixed into Noise_IKpsk2 to defend against Shor's algorithm."),
        ("QUIC 3x Amplification:", "RFC 9000 rule capping server response at 3,600 B before client IP validation, impacting PQC cert chains."),
        ("X25519MLKEM768:", "Hybrid IETF TLS 1.3 key exchange pairing classical X25519 (32 B) with FIPS 203 ML-KEM-768 (1,184 B)."),
        ("eBPF libssl Probe:", "Read-only Linux kernel uprobe capturing live negotiated TLS cipher suites without modifying binaries."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "IETF RFC 9370: Multiple Key Exchanges in the Internet Key Exchange Protocol Version 2 (IKEv2)", "https://www.rfc-editor.org/rfc/rfc9370"),
        ("[3]", "IETF RFC 7383 & RFC 9329: IKEv2 Message Fragmentation and TCP Encapsulation", "https://www.rfc-editor.org/rfc/rfc7383"),
        ("[4]", "IETF RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport", "https://www.rfc-editor.org/rfc/rfc9000"),
        ("[5]", "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[6]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[7]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[8]", "Regulation (EU) 2022/2554: Digital Operational Resilience Act (DORA)", "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"),
        ("[9]", "Gidney & Ekera (2021): How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", "https://quantum-journal.org/papers/q-2021-04-15-433/"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "Reserve Bank of India (RBI): Master Direction on Information Technology Governance, Risk, Controls and Assurance", "https://www.rbi.org.in/"),
        ("[12]", "NIST IR 8547: Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
    ]
    refs_html = "".join(
        f'<li id="ref{i + 1}"><span class="ref-num">{num}</span>{label}: <a class="ext-link" href="{url}">{url}</a></li>'
        for i, (num, label, url) in enumerate(refs)
    )

    pages.append(
        page_chrome(
            "SECTION 13 · CHECKLIST & REFERENCES",
            15,
            f"""
  <div class="kicker">Section 13 &middot; Action Plan, Glossary &amp; Sources</div>
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Network &amp; WAN PQC Security Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Network &amp; Post-Quantum Tunnel Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 011 (December 16, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-network-vpn-sovereign-wan-security">quantzenpqc.com/whitepapers/post-quantum-network-vpn-sovereign-wan-security</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum Network, VPN, and Sovereign WAN Security | QuantZen Whitepaper 011</title>
  <style>
{build_font_css()}
{CSS}
  </style>
</head>
<body>
{''.join(pages)}
</body>
</html>"""
    return full_html, pages


def build_cover_png() -> None:
    """Generate pixel-exact 3200x1680 retina OG/Hub cover PNG via PDFKit raster."""
    logo_qz = resize_png_b64(LOGO_QZ, 280)
    logo_qn = resize_png_b64(LOGO_QN, 400)

    cover_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <style>
{build_font_css()}
@page {{ size: 1600px 840px; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }}
html, body {{ width: 1600px; height: 840px; overflow: hidden; background: #FFFFFF; font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; position: relative; }}
.accent {{ height: 10px; width: 100%; background: linear-gradient(90deg, #071B35 0%, #1262C5 62%, #13BCE5 100%); }}
.wrap {{ padding: 44px 72px 38px 72px; height: 830px; display: flex; flex-direction: column; justify-content: space-between; }}
.top {{ display: flex; align-items: center; justify-content: space-between; }}
.logos {{ display: flex; align-items: center; gap: 20px; }}
.logos img.qz {{ height: 52px; width: 52px; object-fit: contain; }}
.logos .vdiv {{ width: 1.5px; height: 40px; background: #CFDCEB; }}
.logos img.qn {{ height: 42px; width: auto; object-fit: contain; }}
.pill {{ border: 1.8px solid #96D8F2; background: #F0FAFE; color: #1262C5; font-family: 'InterDisplay', sans-serif; font-size: 17px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; padding: 11px 24px; border-radius: 99px; }}
.mid {{ display: grid; grid-template-columns: 1.04fr 0.96fr; gap: 44px; align-items: center; }}
.bar {{ width: 86px; height: 7px; border-radius: 99px; background: #13BCE5; margin-bottom: 20px; }}
h1 {{ font-family: 'InterDisplay', sans-serif; font-size: 46px; font-weight: 700; line-height: 1.09; letter-spacing: -0.026em; color: #071B35; margin-bottom: 18px; }}
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 21.5px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
.tags {{ display: flex; gap: 12px; flex-wrap: wrap; }}
.tag-dark {{ background: #071B35; color: #FFFFFF; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-out {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #1262C5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-cyan {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #13BCE5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.diagram-card {{ background: #FFFFFF; border: 2px solid #D5E2F0; border-radius: 20px; padding: 20px; }}
.ftr {{ border-top: 1.5px solid #DCE6F2; padding-top: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 18px; color: #4A5D78; }}
.ftr strong {{ color: #071B35; }}
.ftr .url {{ color: #1262C5; font-weight: 700; }}
  </style>
</head>
<body>
  <div class="accent"></div>
  <div class="wrap">
    <div class="top">
      <div class="logos">
        <img class="qz" src="{logo_qz}" alt="QuantZen"/>
        <div class="vdiv"></div>
        <img class="qn" src="{logo_qn}" alt="QuantNexus"/>
      </div>
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 011</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum Network, VPN &amp; Sovereign WAN Security</h1>
        <div class="sub">RFC 9370 IKEv2 ML-KEM, Hybrid WireGuard Tunnels, QUIC Packet Agility &amp; eBPF Wire Telemetry</div>
        <div class="tags">
          <span class="tag-dark">RFC 9370 + ML-KEM</span>
          <span class="tag-out">Hybrid WireGuard &amp; QUIC</span>
          <span class="tag-cyan">eBPF &amp; Socket Agility</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-network-vpn-sovereign-wan-security</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_011.pdf"
    subprocess.run(
        [
            EDGE_BIN,
            "--headless",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={cover_pdf}",
            f"file://{TMP_COVER_HTML}",
        ],
        check=True,
    )
    render_swift = BUILD_DIR / "render_cover.swift"
    render_swift.write_text(
        f"""import Foundation
import PDFKit
import AppKit

let doc = PDFDocument(url: URL(fileURLWithPath: "{cover_pdf}"))!
let page = doc.page(at: 0)!
let img = page.thumbnail(of: NSSize(width: 3200, height: 1680), for: .mediaBox)
let tiff = img.tiffRepresentation!
let rep = NSBitmapImageRep(data: tiff)!
let png = rep.representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: "{OUT_COVER_PNG}"))
""",
        encoding="utf-8",
    )
    xcode_sdk = Path(
        "/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk"
    )
    cmd = ["swift"]
    if xcode_sdk.exists():
        cmd += ["-sdk", str(xcode_sdk)]
    cmd.append(str(render_swift))
    subprocess.run(cmd, check=True)
    print(f"[cover] Output -> {OUT_COVER_PNG}")


def validate_content(html: str, pages: list[str]) -> int:
    assert len(pages) == 15, f"Expected 15 pages, found {len(pages)}"
    assert not re.search(r"[\u2012\u2013\u2014\u2015]|&[mn]dash;", html), "Typographic dash detected!"
    body_html = " ".join(pages)
    plain = re.sub(r"<style[\s\S]*?</style>", " ", body_html)
    plain = re.sub(r"<svg[\s\S]*?</svg>", " ", plain)
    plain = re.sub(r"https?://\S+", " ", plain)
    plain = re.sub(r"<[^>]+>", " ", plain)
    plain = re.sub(r"&[a-zA-Z0-9#]+;", " ", plain)
    words = [w for w in plain.split() if re.search(r"[a-zA-Z0-9]", w)]
    low = plain.lower()
    for leak in BLOCKED_LEAKS:
        assert leak not in low, f"Blocked string leaked: {leak}"
    print(f"[validate] 15 pages verified | Editorial words: {len(words)} | Zero dashes | Zero leaks")
    return len(words)


def postprocess_pdf_metadata_and_bookmarks(raw_pdf: Path, out_pdf: Path) -> None:
    swift_src = BUILD_DIR / "postprocess.swift"
    bm_entries = ",\n    ".join(f'({p - 1}, "{t.replace(chr(34), "")}")' for p, t in BOOKMARK_TITLES)
    swift_code = f"""import Foundation
import PDFKit

let rawURL = URL(fileURLWithPath: "{raw_pdf}")
let outURL = URL(fileURLWithPath: "{out_pdf}")

guard let doc = PDFDocument(url: rawURL) else {{
    fputs("Failed to open raw PDF\\n", stderr)
    exit(1)
}}

if doc.pageCount != 15 {{
    fputs("Expected 15 PDF pages, got \\(doc.pageCount)\\n", stderr)
    exit(1)
}}

for i in 0..<doc.pageCount {{
    let txt = doc.page(at: i)?.string ?? ""
    if txt.contains("\\u{{2013}}") || txt.contains("\\u{{2014}}") {{
        fputs("Typographic dash leaked on PDF page \\(i + 1)\\n", stderr)
        exit(1)
    }}
}}

var attrs = doc.documentAttributes ?? [:]
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum Network, VPN, and Sovereign WAN Security"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "RFC 9370 IKEv2 ML-KEM Key Exchange, Hybrid WireGuard Tunnels, QUIC Packet Agility, eBPF Live-Wire Telemetry, and Zero-Trust Backbone Provenance (QuantZen Knowledge Series: Whitepaper 011)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Network Security", "Post-Quantum Cryptography", "IPsec IKEv2", "RFC 9370", "ML-KEM", "WireGuard", "QUIC", "eBPF", "CBOM", "QuantZen"]
doc.documentAttributes = attrs

let root = PDFOutline()
let items: [(Int, String)] = [
    {bm_entries}
]
for (idx, title) in items {{
    if let page = doc.page(at: idx) {{
        let child = PDFOutline()
        child.label = title
        let bounds = page.bounds(for: .mediaBox)
        child.destination = PDFDestination(page: page, at: CGPoint(x: 0, y: bounds.height))
        root.insertChild(child, at: root.numberOfChildren)
    }}
}}
doc.outlineRoot = root

if !doc.write(to: outURL) {{
    fputs("Failed to write output PDF\\n", stderr)
    exit(1)
}}
print("POSTPROCESS_OK pages=\\(doc.pageCount) outline_children=\\(root.numberOfChildren) dashes=0")
"""
    swift_src.write_text(swift_code, encoding="utf-8")
    xcode_sdk = Path(
        "/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk"
    )
    cmd = ["swift"]
    if xcode_sdk.exists():
        cmd += ["-sdk", str(xcode_sdk)]
    cmd.append(str(swift_src))
    subprocess.run(cmd, check=True)


def main():
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    html, pages = build_html()
    wc = validate_content(html, pages)
    TMP_HTML.write_text(html, encoding="utf-8")

    subprocess.run(
        [
            EDGE_BIN,
            "--headless",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={TMP_RAW_PDF}",
            f"file://{TMP_HTML}",
        ],
        check=True,
    )

    OUT_WEB_PDF.parent.mkdir(parents=True, exist_ok=True)
    postprocess_pdf_metadata_and_bookmarks(TMP_RAW_PDF, OUT_WEB_PDF)
    shutil.copy2(OUT_WEB_PDF, OUT_WS_PDF)

    build_cover_png()

    size_mb = OUT_WEB_PDF.stat().st_size / (1024 * 1024)
    print(f"[pdf] Output -> {OUT_WEB_PDF} ({size_mb:.2f} MB) | Words: {wc}")
    print(f"[pdf] Mirror -> {OUT_WS_PDF}")
    assert size_mb < 5.0, f"PDF exceeds 5 MB limit: {size_mb:.2f} MB"


if __name__ == "__main__":
    main()
