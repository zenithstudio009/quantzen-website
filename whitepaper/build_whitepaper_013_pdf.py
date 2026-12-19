#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 013
POST-QUANTUM OT, ICS, AND CRITICAL INFRASTRUCTURE SECURITY
IEC 62443 Purdue-Zone Defense, OPC UA and IEC 62351 Modernization,
Fixed PLC Buffer Agility, Air-Gapped Telemetry, and Long-Lifecycle Grid Resilience
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_013_OT_ICS_Critical_Infrastructure_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_013_OT_ICS_Critical_Infrastructure_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_013_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-012)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_013_OT_ICS_Critical_Infrastructure_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_013_OT_ICS_Critical_Infrastructure_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_013_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp013_build")
TMP_HTML = BUILD_DIR / "whitepaper_013.html"
TMP_COVER_HTML = BUILD_DIR / "cover_013.html"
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
    (1, "Cover: Post-Quantum OT, ICS, and Critical Infrastructure Security"),
    (2, "Executive Summary: Why Operational Technology Outlives Classical Cryptography"),
    (3, "01 · OT Adversary Model: Telemetry HNDL, Forged Control Commands & Safety Risk"),
    (4, "02 · NIST FIPS 203/204/205 Sizing Across Industrial Control & Grid Protocols"),
    (5, "03 · OPC UA Security Policies, Certificate Sizing & Broker Migration"),
    (6, "04 · IEC 62351 Substation Security, DNP3 SAv6 & Purdue-Zone PQC Proxies"),
    (7, "05 · Air-Gapped OT-IT DMZs, Historians & Engineering Workstation Hardening"),
    (8, "06 · PLC, RTU & HMI Fixed-Buffer Agility (/cbom/agility)"),
    (9, "07 · Hardcoded Vendor Credentials, CWE-338 & IIoT Custody (/cbom/provenance)"),
    (10, "08 · Unified OT/ICS CBOM: AST, Vendor Binaries, AWS IIoT & eBPF Telemetry"),
    (11, "09 · Zero-Downtime Sandboxed Patch Verification with OpenSSL 3.5+ & Bubblewrap"),
    (12, "10 · Prioritizing Critical Infrastructure Waves with Mosca X+Y>Z & IBM Qiskit"),
    (13, "11 · Continuous DMZ Red-Agent Verification, Audit Chains & Global Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum OT & Critical Infrastructure"),
    (15, "13 · 10-Step OT/ICS PQC Checklist, Glossary & Primary References"),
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
  font-size: 19.0pt;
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
  font-size: 8.25pt;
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
  font-size: 25.0pt;
  line-height: 1.1;
  letter-spacing: -0.026em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.0pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.55pt;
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
    <div class="hdr-right">Post-Quantum OT, ICS &amp; Critical Infrastructure Security</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 013 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum OT, ICS, and critical infrastructure defense architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">OT / ICS PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Air-Gapped CBOM</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">AST + Bins + eBPF</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">PLC Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/cbom/agility + PRNG</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Purdue Zone Proxies</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">OPC UA &amp; IEC 62351</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">NERC CIP / IEC 62443</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Critical Infrastructure Governance, Mosca Waves &amp; Audit Proof</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">DMZ Red-Agent checks, Qiskit risk ranking, NERC CIP, NIS2, CRA &amp; CNSA 2.0</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; Air-Gapped OT-IT DMZ, Historians &amp; Cloud IIoT Custody</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Hybrid X25519MLKEM768 jump hosts, read-only AWS KMS/IoT metadata</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; IEC 62351 Substations, OPC UA Brokers &amp; DNP3 Gateways</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Terminate ML-KEM/ML-DSA at Level 3/3.5 gateways without halting PLCs</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; Fixed PLC/RTU/HMI Buffer Agility &amp; Sandboxed Patching</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Eliminate 512-2,048 B parser caps via /cbom/agility &amp; bubblewrap tests</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; Vendor Binary CBOM, Hardcoded Secret Removal &amp; eBPF Probes</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">Inspect .so/.dll/.exe SCADA binaries, block CWE-338 &amp; verify TLS live</text>
</svg>
"""


def svg_ot_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OT and ICS quantum threat path mapped to QuantZen Verify Route Prove controls">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">1. Grid Telemetry Capture</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">Recorded SCADA WAN,</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">OPC UA &amp; historian links</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. 20-Yr Static Trust Roots</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Substation RSA-2048 certs,</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">PLC OTA signing &amp; CWE-338</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">3. CRQC Command Forgery</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">Shor breaks RSA/ECDSA</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">control &amp; firmware anchors</text>

  <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">4. Physical Disruption</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Spoofed breaker trips,</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">rogue PLC ladder updates</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#0E6942">QuantZen Air-Gapped OT / ICS Defense-in-Depth Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Offline OT CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AST + Vendor Binaries + eBPF</text>
  <text x="270" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Buffer &amp; Secret Gate</text>
  <text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">/cbom/agility + /cbom/provenance</text>
  <text x="440" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Purdue Zone Proxies</text>
  <text x="440" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Wrap Legacy PLCs Safely</text>
  <text x="592" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Verifiable Proof</text>
  <text x="592" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Bubblewrap + SHA-256 Chain</text>
</svg>
"""


def svg_purdue_gateway_flow() -> str:
    return """
<svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IEC 62443 Purdue-Zone PQC proxy architecture isolating Level 0-2 PLCs behind Level 3/3.5 hybrid ML-KEM and ML-DSA gateways">
  <rect x="0" y="0" width="680" height="174" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35"/>
  <text x="94" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Purdue L0-L2 Cell Zone</text>
  <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="94" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">Legacy PLCs &amp; IEDs</text>
  <text x="94" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Modbus / IEC 61850 / DNP3</text>
  <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="94" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">Deterministic Local LAN</text>
  <text x="94" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Sub-4 ms protection loops</text>

  <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="220,64 228,68 220,72" fill="#1262C5"/>
  <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="182,114 174,118 182,122" fill="#0E6942"/>

  <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="340" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Purdue L3 / L3.5 PQC Conduit</text>
  <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">IEC 62351 &amp; OPC UA PQC Proxy</text>
  <text x="340" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">X25519MLKEM768 + ML-DSA-65</text>
  <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">DMZ Jump Host &amp; Diode Buffer</text>
  <text x="340" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">mlkem768x25519 SSH + eBPF Probe</text>

  <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="498,64 506,68 498,72" fill="#1262C5"/>
  <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="460,114 452,118 460,122" fill="#0E6942"/>

  <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="586" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Purdue L4-L5 Enterprise</text>
  <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Control Center &amp; SOC</text>
  <text x="586" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Offline SLH-DSA Root CA</text>
  <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Cloud IIoT &amp; KMS Vault</text>
  <text x="586" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">ML-KEM-1024 Telemetry Wrap</text>
</svg>
"""


def svg_unified_ot_cbom() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified OT and ICS CBOM correlating 6-language SCADA AST, offline vendor binaries, 11-service AWS IIoT discovery, and eBPF libssl wire probes">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">SCADA, HMI, .so/.dll/.exe drivers</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">KMS, ACM-PCA, CloudHSM, S3, RDS</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">OT historians, gateways &amp; jump hosts</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35"/>
  <text x="357" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">QuantZen OT Asset Graph</text>
  <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Air-Gapped Perimeter Run</text>
  <text x="357" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#9BD9F2">Zero production PLC polling</text>
  <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5"/>
  <text x="357" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Prioritization</text>
  <text x="577" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Hardcoded Vendor Keys</text>
  <text x="577" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed 512-2,048 B Buffers</text>
  <text x="577" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. CWE-338 Session Nonces</text>
  <text x="577" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. 20-Yr Substation Proxy Waves</text>
</svg>
"""


def svg_sandbox_ot_pipeline() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-KEM-768 and ML-DSA-65 OT gateway patches before plant deployment">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. OT Gateway Diff</text>
  <text x="87" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage X25519MLKEM768,</text>
  <text x="87" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">16 KB OPC UA buffers</text>
  <text x="87" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">&amp; CSPRNG nonce patches</text>
  <text x="87" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">zero live plant links</text>
  <text x="266" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Crypto Parity Test</text>
  <text x="446" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
  <text x="446" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">plus legacy RTU fallback</text>
  <text x="446" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,74 550,78 542,82" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Outage Window</text>
  <text x="608" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Plant Halt</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 013</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum OT, ICS, and Critical Infrastructure Security</h1>
  <div class="cover-sub">IEC 62443 Purdue-Zone Defense, OPC UA and IEC 62351 Modernization, Fixed PLC Buffer Agility, Air-Gapped Telemetry, and Long-Lifecycle Grid Resilience</div>
  <p class="cover-desc">
    Power substations, water treatment plants, rail signaling, refineries, and automated factories deploy programmable logic controllers, SCADA historians, and remote terminal units engineered to operate for 15 to 30 years. Because these operational assets outlive classical RSA and ECC timelines and often run behind strict air gaps, uninventoried firmware libraries, fixed protocol buffers, and exposed SCADA telemetry create immediate quantum transition exposure. This 15-page architectural guide details how operators modernize OT and ICS infrastructure safely without halting physical operations.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture for post-quantum OT, ICS, and critical infrastructure resilience.</div>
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
      <div class="meta-val">OT &amp; ICS Security Architects, SCADA &amp; Grid Leads, Plant CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 19, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 013 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Operational Technology Outlives Classical Cryptography</h1>
  <div class="lead-bar">
    Enterprise cloud services rotate certificates weekly and rebuild containers daily. Critical infrastructure does not. Substations, pipeline telemetry RTUs, manufacturing cells, and water SCADA systems commissioned in 2026 will still execute physical control loops well past 2040, far beyond NIST IR 8547 and NSA CNSA 2.0 deprecation cutoffs for RSA and ECC.
  </div>
  <p>
    Applying Mosca's inequality (<code class="inline">X + Y &gt; Z</code>) to industrial control systems makes the urgency clear: an asset's cryptographic shelf-life and physical deployment span (<code class="inline">X</code>, often 15 to 25 years) plus multi-year OT outage-window migration time (<code class="inline">Y</code>, typically 3 to 7 years across scheduled maintenance turnarounds) already exceeds the regulatory transition window (<code class="inline">Z</code>).<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref9">[9]</a>
  </p>
  <p>
    Unlike IT outages that inconvenience users, naive PQC upgrades inside industrial protocols risk breaking deterministic scan cycles, overflowing fixed-size PLC/HMI certificate buffers, or stalling legacy serial-to-IP converters. Achieving quantum-safe critical infrastructure requires air-gapped discovery, Purdue-zone proxy containment, fixed-buffer agility checks, and fail-closed sandbox testing prior to any maintenance window.<a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Multi-Decade Field Lifecycles</div>
      <p>IEDs, RTUs, and safety PLCs cannot be swapped on demand. Unprepared hardware deployed today creates 20-year legacy RSA-2048 and ECDSA P-256 trust anchors.</p>
    </div>
    <div class="card">
      <div class="card-title">2. SCADA Telemetry HNDL Risk</div>
      <p>Wide-area grid synchrophasors, pipeline SCADA trunks, and remote historian replications encrypted solely with classical ECDHE can be captured now and decrypted later.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Fixed PLC &amp; OPC UA Buffers</div>
      <p>Moving from 64-byte ECDSA signatures to 2.4 to 3.3 KB ML-DSA payloads triggers silent truncation in C/C++ OPC UA, IEC 62351, and vendor HMI parsers.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Air-Gap &amp; Vendor Custody Gaps</div>
      <p>Hardcoded vendor service keys, <code class="inline">CWE-338</code> weak PRNGs in field gateways, and unmonitored <code class="inline">.so/.dll/.exe</code> HMI binaries hide outside cloud scanners.<a class="cite" href="#ref7">[7]</a></p>
    </div>
  </div>
  <h2 class="sub">Four Engineering Pillars of Post-Quantum OT &amp; ICS</h2>
  <ul class="clean-list">
    <li><strong>Air-Gapped Unified OT CBOM:</strong> Correlate 6-language SCADA/HMI ASTs, offline vendor <code class="inline">.so/.dll/.exe/.jar</code> binaries, 11-service AWS IIoT metadata, and Linux eBPF <code class="inline">libssl</code> probes inside local plant perimeters.<a class="cite" href="#ref8">[8]</a></li>
    <li><strong>Purdue Level 3/3.5 PQC Proxies:</strong> Terminate hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 and <code class="inline">ML-DSA-65</code> signatures at DMZ gateways while keeping Level 0 to 2 real-time cells isolated.</li>
    <li><strong>Buffer &amp; Custody Pre-Checks:</strong> Detect fixed 512-to-4,096 B ASN.1/certificate buffers (<code class="inline">/cbom/agility</code>), hardcoded vendor secrets, and <code class="inline">CWE-338</code> PRNGs (<code class="inline">/cbom/provenance</code>).</li>
    <li><strong>Sandboxed Verification &amp; Audit Proof:</strong> Validate OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> roundtrips inside <code class="inline">bubblewrap</code> before scheduled turnarounds and seal SHA-256 receipts.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Never connect live safety PLCs to active cloud scanners or push untested PQC certs into plant cells. Use air-gapped AST/binary CBOMs, Purdue DMZ proxies, fixed-buffer checks, and sandboxed validation to modernize safely.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - OT ADVERSARY MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · OT & ICS ADVERSARY MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Telemetry HNDL, Forged Control Commands &amp; Safety Risk</div>
  <h1 class="page-title">OT Adversary Model: Telemetry HNDL, Forged Control Commands &amp; Safety Risk</h1>
  <p>
    Industrial control networks bridge physical actuators with centralized control rooms, maintenance contractors, and cloud analytics historians. Even when Level 0 to 2 fieldbuses remain isolated, wide-area links between substations, compressor stations, remote pump houses, and central SCADA masters traverse leased fiber, microwave, cellular, and satellite circuits vulnerable to interception.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_ot_threat_flow()}
    <div class="fig-cap">Figure 1.2: Industrial telemetry HNDL and future command/firmware forgery path mapped to QuantZen Verify, Route, and Prove controls.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">OT / ICS Plane</th>
        <th style="width:39%;">Classical Failure &amp; Quantum Exposure</th>
        <th style="width:39%;">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>WAN SCADA &amp; Grid Trunks</strong></td>
        <td>Pure ECDHE/RSA TLS and IPsec links allow passive capture of grid topology, relay settings, and process formulas.</td>
        <td>Enforce hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 and RFC 9370 ML-KEM VPNs at Level 3.5 DMZ gateways.<a class="cite" href="#ref1">[1]</a></td>
      </tr>
      <tr>
        <td><strong>OPC UA &amp; IEC 62351 Brokers</strong></td>
        <td>20-year RSA-2048 X.509 device certs and <code class="inline">Basic256Sha256</code> policies break under Shor's algorithm.</td>
        <td>Stage dual-root ML-DSA CA hierarchies and widen OPC UA ASN.1 cert buffers via <code class="inline">/cbom/agility</code>.<a class="cite" href="#ref5">[5]</a></td>
      </tr>
      <tr>
        <td><strong>PLC / RTU Firmware Updates</strong></td>
        <td>Forged RSA/ECDSA firmware signatures or stale vendor root keys permit malicious ladder-logic loading.</td>
        <td>Inventory signing toolchains via offline binary CBOMs and anchor offline <code class="inline">SLH-DSA</code> verification roots.<a class="cite" href="#ref3">[3]</a></td>
      </tr>
      <tr>
        <td><strong>DMZ Jump Hosts &amp; HMIs</strong></td>
        <td>Classical SSH jump tunnels and hardcoded vendor DB/SCADA passwords expose plant engineering consoles.</td>
        <td>Enforce <code class="inline">mlkem768x25519-sha256</code> SSH and detect hardcoded secrets / <code class="inline">CWE-338</code> via <code class="inline">/cbom/provenance</code>.<a class="cite" href="#ref7">[7]</a></td>
      </tr>
      <tr>
        <td><strong>Cloud IIoT Historians</strong></td>
        <td>Shadow AWS IoT/S3 telemetry pipelines rely on classical TLS 1.2 ALBs and non-rotating KMS keys.</td>
        <td>Run read-only 11-service AWS discovery (zero <code class="inline">GetSecretValue</code> calls) and upgrade edge listeners.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Safety-First Scanning Mandate</div>
    <p>Active network fuzzing or aggressive port scanning inside Purdue Level 0 to 2 networks can trip deterministic watchdogs and cause unplanned plant shutdowns. QuantZen's OT discovery inspects source code, offline vendor binaries, read-only cloud APIs, and Linux DMZ hosts via passive eBPF <code class="inline">libssl</code> uprobes with zero active PLC probing.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - NIST PQC SIZING FOR OT PROTOCOLS
    pages.append(
        page_chrome(
            "SECTION 02 · PQC SIZING FOR OT PROTOCOLS",
            4,
            """
  <div class="kicker">Section 02 &middot; NIST FIPS 203, 204 &amp; 205 Footprint Analysis</div>
  <h1 class="page-title">NIST FIPS 203/204/205 Sizing Across Industrial Control &amp; Grid Protocols</h1>
  <p>
    Industrial protocols prioritize bounded deterministic framing and tight cyclic latency over arbitrary payload growth. Moving from classical 256-bit ECC or RSA-2048 to NIST FIPS 203 (<code class="inline">ML-KEM</code>), FIPS 204 (<code class="inline">ML-DSA</code>), and FIPS 205 (<code class="inline">SLH-DSA</code>) shifts public keys and signatures from tens of bytes to multiple kilobytes.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">NIST PQC Primitive</th>
        <th style="width:16%;">Public Key</th>
        <th style="width:18%;">Sig / Ciphertext</th>
        <th style="width:42%;">OT / ICS Protocol Fit &amp; Engineering Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ECDSA P-256 / RSA-2048</strong></td>
        <td class="num">65 B / 256 B</td>
        <td class="num">64 B / 256 B</td>
        <td><span class="pill-sm pill-amber">Retire Alone</span> Vulnerable to Shor; keep only inside Level 0-2 bridges or hybrid profiles.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-768 (FIPS 203)</strong></td>
        <td class="num">1,184 B</td>
        <td class="num">1,088 B</td>
        <td><span class="pill-sm pill-blue">Default KEX</span> Powers <code class="inline">X25519MLKEM768</code> TLS 1.3 for OPC UA, IEC 62351, and DMZ historians.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024 (FIPS 203)</strong></td>
        <td class="num">1,568 B</td>
        <td class="num">1,568 B</td>
        <td><span class="pill-sm pill-navy">CNSA 2.0 Grid</span> High-assurance national grid trunks, defense OT, and long-term backup DEK wrapping.<a class="cite" href="#ref9">[9]</a></td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (FIPS 204)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B</td>
        <td><span class="pill-sm pill-blue">Gateway Certs</span> Primary X.509 signer for OPC UA brokers, substation gateways, and SCADA servers.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA (FIPS 205)</strong></td>
        <td class="num">32 to 64 B</td>
        <td class="num">7.8 to 49.8 KB</td>
        <td><span class="pill-sm pill-navy">Offline Roots</span> Ideal for 25-year plant root CAs and PLC/RTU firmware release anchors, not live frames.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why Symmetric Data Frames Stay Fast</div>
      <p>IEC 61850 GOOSE/SV trips and cyclic Modbus/OPC UA telemetry rely on sub-4 ms frames. Once a gateway establishes an <code class="inline">AES-256-GCM</code> session key via <code class="inline">ML-KEM</code>, ongoing symmetric authenticated frames add zero PQC signature bloat and preserve &gt;=128-bit Grover security.</p>
    </div>
    <div class="card">
      <div class="card-title">Handshake Buffering vs. Real-Time Loops</div>
      <p>Session establishment occurs on background control channels before cyclic process polling begins. Separating asymmetric PQC TLS/OPC UA negotiation from real-time scan threads prevents jitter during certificate renewal.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Industrial Algorithm Placement</div>
    <p>Keep <code class="inline">SLH-DSA</code> at offline utility root CAs and firmware release vaults, deploy <code class="inline">ML-KEM-768/1024</code> + <code class="inline">ML-DSA-65</code> at Purdue Level 3/3.5 gateways, and rely on <code class="inline">AES-256-GCM</code> for cyclic operational data paths.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - OPC UA SECURITY & BROKERS
    pages.append(
        page_chrome(
            "SECTION 03 · OPC UA MODERNIZATION",
            5,
            """
  <div class="kicker">Section 03 &middot; Industrial Interoperability &amp; Broker Agility</div>
  <h1 class="page-title">OPC UA Security Policies, Certificate Sizing &amp; Broker Migration</h1>
  <p>
    OPC Unified Architecture (OPC UA, IEC 62541) serves as the standard machine-to-machine data bus connecting smart manufacturing cells, SCADA servers, and plant MES platforms. Production deployments typically enforce <code class="inline">Basic256Sha256</code> or <code class="inline">Aes128_Sha256_RsaOaep</code> security policies backed by self-signed or plant-CA X.509 RSA-2048 application instance certificates.<a class="cite" href="#ref5">[5]</a>
  </p>
  <p>
    Upgrading OPC UA to quantum-safe profiles changes both the asymmetric <code class="inline">OpenSecureChannel</code> handshake and the Application Instance Certificate store. When <code class="inline">ML-DSA-65</code> certificates expand from ~1.1 KB to ~6 KB per certificate (or ~14 KB for two-cert chains), legacy OPC UA SDKs built with fixed chunk sizes or small <code class="inline">MaxBufferSize</code> settings drop connections mid-handshake.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">OPC UA Layer</th>
        <th style="width:36%;">Classical Assumption (RSA-2048 / ECC)</th>
        <th style="width:40%;">Post-Quantum Constraint &amp; Agile Design</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>SecureChannel Asymmetric</strong></td>
        <td>RSA-OAEP key wrapping and RSA-PKCS#1 v1.5 / PSS signatures in <code class="inline">OpenSecureChannel</code>.</td>
        <td>Transition to hybrid <code class="inline">ML-KEM-768</code> key establishment and <code class="inline">ML-DSA</code> channel auth or TLS 1.3 transport.</td>
      </tr>
      <tr>
        <td><strong>Chunk &amp; Buffer Limits</strong></td>
        <td>Default 8 KB or 64 KB <code class="inline">MaxMessageSize</code> / <code class="inline">SendBufferSize</code> on embedded PLC servers.</td>
        <td>Multi-KB PQC certs and chains overflow 8 KB chunk limits; audit SDK buffers via <code class="inline">/cbom/agility</code>.<a class="cite" href="#ref5">[5]</a></td>
      </tr>
      <tr>
        <td><strong>GDS &amp; Trust Lists</strong></td>
        <td>Global Discovery Server (GDS) pushes 2 KB trust lists with manual HMI thumbprint approvals.</td>
        <td>Size GDS repositories and PLC NVRAM trust stores for 3x to 5x larger CRLs and ML-DSA cert bundles.</td>
      </tr>
      <tr>
        <td><strong>PubSub Broker Security</strong></td>
        <td>OPC UA PubSub over MQTT/AMQP relying on classical TLS 1.2 brokers and static UADP keys.</td>
        <td>Terminate <code class="inline">X25519MLKEM768</code> TLS 1.3 at the MQTT/AMQP broker and rotate symmetric UADP group keys frequently.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Brokered Level 3 Aggregation</div>
      <p>Rather than flashing every legacy machine tool controller immediately, aggregate Level 2 OPC UA endpoints into a hardened Level 3 OPC UA Aggregation Server or PubSub broker running OpenSSL 3.5+ hybrid <code class="inline">X25519MLKEM768</code> toward Level 4 MES and cloud lakes.</p>
    </div>
    <div class="card">
      <div class="card-title">Mutual Cert Chain Hygiene</div>
      <p>Audit every OPC UA <code class="inline">pki/trusted</code> and <code class="inline">pki/rejected</code> directory via offline CBOM scanning to eliminate expired 1024-bit RSA vendor defaults and enforce automated CRL/OCSP checks at DMZ brokers.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">OPC UA Engineering Rule</div>
    <p>Inspect custom C/C++/Java/Python OPC UA SDK wrappers with <code class="inline">/cbom/agility</code> before enabling PQC certificates, ensuring <code class="inline">SendBufferSize</code>, ASN.1 DER parsers, and GDS trust-list storage exceed 16 KB headroom.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - IEC 62351, DNP3 & PURDUE PROXIES
    pages.append(
        page_chrome(
            "SECTION 04 · IEC 62351, DNP3 & PURDUE PROXIES",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Substation, Grid &amp; Fieldbus Containment</div>
  <h1 class="page-title">IEC 62351 Substation Security, DNP3 SAv6 &amp; Purdue-Zone PQC Proxies</h1>
  <p>
    Electric utilities, rail traction networks, and pipeline operators rely on IEC 61850, IEC 60870-5-104, and DNP3 over wide-area telemetry networks, secured by IEC 62351 TLS profiles and DNP3 Secure Authentication (SAv5/SAv6). Because field relays and RTUs sit inside unmanned substations for 15 to 25 years, upgrading every field device simultaneously is operationally impossible.<a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_purdue_gateway_flow()}
    <div class="fig-cap">Figure 1.3: IEC 62443 Purdue-Zone PQC proxy pattern terminating hybrid ML-KEM and ML-DSA at Level 3/3.5 conduits without halting Level 0-2 PLCs.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Grid / ICS Standard</th>
        <th style="width:36%;">Classical Vulnerability or Field Trap</th>
        <th style="width:40%;">Purdue-Zone PQC Migration Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>IEC 62351-3 (TLS for 104/MMS)</strong></td>
        <td>Mandates TLS over TCP/2404 and TCP/102 using classical RSA/ECDSA ciphers across substations.</td>
        <td>Deploy substation-edge PQC TLS proxies (<code class="inline">X25519MLKEM768</code>) over WAN links while retaining local cell isolation.<a class="cite" href="#ref6">[6]</a></td>
      </tr>
      <tr>
        <td><strong>IEC 62351-6 (GOOSE / SV)</strong></td>
        <td>Sub-4 ms Layer-2 trip frames cannot absorb multi-KB asymmetric PQC signatures per packet.</td>
        <td>Preserve lightweight symmetric HMAC-SHA256 / AES-GMAC group keys (TESLA/GDOI) refreshed via PQC KEX.</td>
      </tr>
      <tr>
        <td><strong>DNP3 SAv5 / SAv6</strong></td>
        <td>Serial/low-bandwidth radio links (9.6 to 115 kbps) suffer timeout drops during multi-KB cert exchanges.</td>
        <td>Use pre-provisioned symmetric update keys (<code class="inline">AES-256</code>) on serial last-mile links; apply ML-KEM/ML-DSA at IP RTU gateways.</td>
      </tr>
      <tr>
        <td><strong>Modbus TCP / Legacy Serial</strong></td>
        <td>Cleartext protocols lacking native auth or encryption across older manufacturing cells.</td>
        <td>Encapsulate inside IEC 62443 Level 3 PQC IPsec/TLS tunnels and enforce strict allowlisted register firewalls.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Halt Grid Modernization</div>
    <p>Purdue Level 3/3.5 PQC proxies stop HNDL collection across wide-area substation and pipeline trunks immediately while protecting sub-4 ms Level 0 to 2 protection relays from handshake latency or MTU overflows.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - AIR-GAPPED DMZ, HISTORIANS & JUMP HOSTS
    pages.append(
        page_chrome(
            "SECTION 05 · AIR-GAPPED OT-IT DMZ & HISTORIANS",
            7,
            """
  <div class="kicker">Section 05 &middot; IEC 62443 Level 3.5 Perimeter Architecture</div>
  <h1 class="page-title">Air-Gapped OT-IT DMZs, Historians &amp; Engineering Workstation Hardening</h1>
  <p>
    Under IEC 62443-3-3 and NERC CIP, no direct network session should traverse from corporate IT or cloud networks straight into Level 0 to 2 controllers. Instead, all telemetry replication, patch staging, and remote maintenance terminate inside the <strong>Level 3.5 OT-IT DMZ</strong> across historian mirrors, unidirectional data diodes, and hardened jump hosts.<a class="cite" href="#ref4">[4]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">DMZ / OT Asset</th>
        <th style="width:36%;">Quantum or Operational Exposure</th>
        <th style="width:40%;">Hardening &amp; PQC Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>DMZ Bastions &amp; Jump Hosts</strong></td>
        <td>Classical <code class="inline">curve25519</code> SSH and RDP sessions expose vendor remote maintenance to HNDL capture.</td>
        <td>Mandate OpenSSH <code class="inline">mlkem768x25519-sha256</code> KEX plus TLS 1.3 <code class="inline">X25519MLKEM768</code> gateways with MFA.</td>
      </tr>
      <tr>
        <td><strong>OT Historian Mirrors</strong></td>
        <td>Time-series process historians store proprietary recipes and grid telemetry for 10 to 20 years.</td>
        <td>Wrap archived historian exports with <code class="inline">ML-KEM-1024</code> envelopes and verify TLS replication via eBPF probes.</td>
      </tr>
      <tr>
        <td><strong>Patch &amp; Firmware Staging</strong></td>
        <td>Air-gapped USB/kiosk media transfers risk unsigned or RSA-2048-only vendor binaries entering Level 3.</td>
        <td>Require offline <code class="inline">SLH-DSA</code> / <code class="inline">ML-DSA-65</code> manifest verification and CycloneDX CBOM checks before DMZ ingress.</td>
      </tr>
      <tr>
        <td><strong>Engineering Workstations</strong></td>
        <td>Portable laptops carry vendor IDE projects, hardcoded PLC passwords, and legacy OpenSSL DLLs.</td>
        <td>Run QuantZen offline AST and <code class="inline">.dll/.exe</code> binary scans on staging workstations before site entry.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Air-Gapped Sovereign Tool Execution</div>
      <p>Critical infrastructure operators cannot upload SCADA source code, substation topology diagrams, or vendor binaries to external SaaS clouds. QuantZen runs 100% locally inside air-gapped DMZ enclaves, keeping every CBOM, binary report, and audit receipt inside the plant boundary.</p>
    </div>
    <div class="card">
      <div class="card-title">Data Diodes &amp; One-Way Telemetry</div>
      <p>Hardware data diodes block inbound TCP handshakes entirely, requiring stateless UDP/forward-error-corrected replication. Pair outer-side <code class="inline">ML-DSA</code> signed manifest digests with symmetric <code class="inline">AES-256-GCM</code> framing so corporate consumers verify integrity without return channels.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Securing the Conduits First</div>
    <p>Hardening Level 3.5 DMZ jump hosts, historian mirrors, and patch kiosks with hybrid <code class="inline">ML-KEM</code> and <code class="inline">ML-DSA</code> verification protects the highest-leverage pivot points into critical infrastructure without touching live control loops.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - FIXED PLC BUFFER AGILITY (/cbom/agility)
    pages.append(
        page_chrome(
            "SECTION 06 · FIXED PLC BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; QuantZen /cbom/agility Analysis</div>
  <h1 class="page-title">PLC, RTU &amp; HMI Fixed-Buffer Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Most industrial software stacks, OPC UA wrappers, HMI plugins, and Linux substation gateways are written in C, C++, Java, Go, or Python using fixed stack/heap buffers sized decades ago for 256-byte RSA-2048 signatures or 1,500-byte DER certificates. Upgrading a certificate chain to <code class="inline">ML-DSA-65</code> (1,952 B public key; 3,309 B signature) triggers silent truncation, parser crashes, or denial-of-service watchdogs.<a class="cite" href="#ref2">[2]</a>
  </p>
  <div class="code-block"><span class="code-cm">// Anti-pattern flagged by QuantZen /cbom/agility in OT gateway / OPC UA C code</span>
<span class="code-kw">struct</span> <span class="code-ty">opcua_peer_cert_v1</span> {
    <span class="code-ty">char</span>  endpoint_id[<span class="code-num">64</span>];
    <span class="code-ty">uint8_t</span> der_cert[<span class="code-num">2048</span>];      <span class="code-cm">// FAILS: Single ML-DSA-65 cert + chain exceeds 6,000 B!</span>
};

<span class="code-cm">// Agile refactoring verified in /code-simulate before plant maintenance window</span>
<span class="code-kw">struct</span> <span class="code-ty">opcua_peer_cert_v2</span> {
    <span class="code-ty">char</span>  endpoint_id[<span class="code-num">64</span>];
    <span class="code-ty">uint32_t</span> der_len;            <span class="code-cm">// Bounds-checked length for hybrid / ML-DSA-65/87 chains</span>
    <span class="code-ty">uint8_t</span> der_cert[<span class="code-num">16384</span>];     <span class="code-cm">// Safely absorbs multi-cert PQC chains without truncation</span>
};</div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">OT Software / Protocol</th>
        <th style="width:38%;">Fixed-Size Trap in Production</th>
        <th style="width:39%;">PQC Failure Mode &amp; Required Fix</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C/C++ OPC UA &amp; IEC 62351</strong></td>
        <td><code class="inline">uint8_t cert_buf[2048]</code> or fixed 4 KB TLS BIO buffers in gateway daemons.</td>
        <td>Drops substation TLS handshakes during cert verification; widen buffers to &gt;=16 KB via <code class="inline">/cbom/agility</code>.</td>
      </tr>
      <tr>
        <td><strong>Java / Kotlin SCADA HMIs</strong></td>
        <td><code class="inline">ByteBuffer.allocate(1024)</code> or fixed DB <code class="inline">VARCHAR(2048)</code> cert columns.</td>
        <td>Throws <code class="inline">BufferOverflowException</code> on PQC cert ingestion; switch to dynamic buffers / <code class="inline">BLOB</code> storage.</td>
      </tr>
      <tr>
        <td><strong>Vendor DLL / SO Plugins</strong></td>
        <td>Statically compiled legacy OpenSSL 1.0.2/1.1.1 shared libraries inside HMI suites.</td>
        <td>Lacks <code class="inline">ML-KEM</code>/<code class="inline">ML-DSA</code> OIDs completely; flag via QuantZen offline binary inspection before upgrade.</td>
      </tr>
      <tr>
        <td><strong>DMZ Reverse Proxies</strong></td>
        <td>Default 8 KB header and 16 KB TLS record caps on historian API gateways.</td>
        <td>Rejects PQC client-cert mTLS headers with HTTP 431/400; raise limits to &gt;=32 KB and validate in sandbox.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Buffer-Before-Cutover Rule</div>
    <p>QuantZen's <code class="inline">/cbom/agility</code> engine automatically scores hardcoded <code class="inline">char[]</code>, <code class="inline">uint8_t[]</code>, <code class="inline">ByteBuffer</code>, and <code class="inline">Buffer.alloc</code> sizes across 6 languages, catching PQC truncation traps months before an outage window.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - VENDOR CREDENTIALS, CWE-338 & AWS CUSTODY
    pages.append(
        page_chrome(
            "SECTION 07 · VENDOR CUSTODY, CWE-338 & IIOT CLOUD",
            9,
            """
  <div class="kicker">Section 07 &middot; QuantZen /cbom/provenance &amp; AWS IIoT Discovery</div>
  <h1 class="page-title">Hardcoded Vendor Credentials, <code class="inline">CWE-338</code> &amp; IIoT Custody (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Industrial software and field gateways frequently ship with hardcoded vendor maintenance keys, embedded PEM certificates inside configuration files, or weak pseudo-random number generators (<code class="inline">CWE-338</code>) generating predictable session nonces and TLS/OPC UA cookies. Post-quantum algorithms cannot protect a plant whose private keys sit plaintext inside repository or HMI images.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Hardcoded Vendor Keys &amp; PEMs</div>
      <p>QuantZen's <code class="inline">/cbom/provenance</code> classifies private key custody across 6-language ASTs (<code class="inline">HARDCODED_IN_CODE</code>, PEM, config files vs. Cloud KMS/HSM handles) without printing raw secret material, plus flags non-constant-time token checks.</p>
    </div>
    <div class="card">
      <div class="card-title"><code class="inline">CWE-338</code> Nonces &amp; Session IDs</div>
      <p>Using C <code class="inline">rand()</code>, Python <code class="inline">random</code>, or JS <code class="inline">Math.random()</code> in OT web HMIs, MQTT brokers, or OPC UA session nonces allows immediate replay or hijack. QuantZen blocks <code class="inline">CWE-338</code> at engineering gates.<a class="cite" href="#ref7">[7]</a></p>
    </div>
  </div>
  <h2 class="sub">Read-Only 11-Service AWS IIoT &amp; Historian Cloud Discovery</h2>
  <p>
    Where critical infrastructure exports anonymized historian metrics or fleet diagnostics to cloud environments, QuantZen's <code class="inline">quantzen/aws_discovery/</code> inspects 11 AWS services strictly read-only without ever calling <code class="inline">secretsmanager:GetSecretValue</code>:
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">AWS IIoT / Cloud Plane</th>
        <th style="width:38%;">Metadata Inspected (Read-Only)</th>
        <th style="width:38%;">OT-to-Cloud Security Findings</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>KMS, ACM-PCA &amp; CloudHSM</strong></td>
        <td>CMK key specs, rotation policies, private CA hierarchies, and CloudHSM cluster status.</td>
        <td>Identifies classical-only substation/IIoT subordinate CAs and non-rotating historian encryption keys.</td>
      </tr>
      <tr>
        <td><strong>S3, RDS, EC2/EBS &amp; Lambda</strong></td>
        <td>Bucket/volume encryption posture, RDS TLS enforcement, and Lambda IIoT ingestion code metadata.</td>
        <td>Detects unencrypted or RSA-wrapped historian snapshots and legacy runtime functions parsing OT feeds.</td>
      </tr>
      <tr>
        <td><strong>ELB/ALB, IAM &amp; Secrets Mgr</strong></td>
        <td>ALB TLS listener policies, IAM role trust boundaries, and secret rotation cadence (zero secret reads).</td>
        <td>Flags TLS 1.2 historian ingress listeners and stale static API keys bridging DMZ collectors to cloud lakes.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Secret Provenance Guarantee</div>
    <p>Whether running offline inside an air-gapped plant or inspecting cloud IIoT metadata via read-only AWS adapters, QuantZen maps key custody and <code class="inline">CWE-338</code> flaws without ever extracting production secrets.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - UNIFIED OT/ICS CBOM
    pages.append(
        page_chrome(
            "SECTION 08 · UNIFIED OT/ICS CBOM",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Eliminating Blind Spots Across Plant &amp; DMZ Stacks</div>
  <h1 class="page-title">Unified OT/ICS CBOM: AST, Vendor Binaries, AWS IIoT &amp; eBPF Telemetry</h1>
  <p>
    Industrial operators rarely own source code for every third-party HMI, historian agent, or protocol converter. Unifying 6-language Tree-sitter ASTs, offline compiled binary inspection (<code class="inline">.so/.dll/.exe/.jar/.war/.class</code>), 11-service AWS IIoT metadata, and read-only Linux eBPF <code class="inline">libssl</code> uprobes on DMZ hosts produces one verifiable <strong>CycloneDX 1.6 CBOM</strong>.<a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="figure-wrap">
    {svg_unified_ot_cbom()}
    <div class="fig-cap">Figure 1.4: Unified OT/ICS CBOM correlating 6-language AST, offline vendor binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Discovery Plane</th>
        <th style="width:38%;">OT / ICS Artifacts Inspected</th>
        <th style="width:38%;">Hidden Cryptographic Risk Exposed</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>6-Language Tree-sitter AST</strong></td>
        <td>C/C++, Java, Kotlin, Go, Python, and JS/TS custom SCADA adapters, MES bridges, and web HMIs.</td>
        <td>Hardcoded vendor passwords, <code class="inline">CWE-338</code> PRNGs, fixed 1-2 KB cert buffers, and legacy SHA-1/MD5 pins.</td>
      </tr>
      <tr>
        <td><strong>Offline Binary Scanner</strong></td>
        <td>Compiled <code class="inline">.so</code>, <code class="inline">.dll</code>, <code class="inline">.exe</code>, and <code class="inline">.jar</code> vendor drivers, OPC UA SDKs, and historian collectors.</td>
        <td>Statically linked legacy OpenSSL/BouncyCastle binaries incapable of <code class="inline">ML-KEM</code> or <code class="inline">ML-DSA</code> negotiation.</td>
      </tr>
      <tr>
        <td><strong>AWS 11-Service Discovery</strong></td>
        <td>KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager.</td>
        <td>Classical-only IIoT private CAs, TLS 1.2 historian ALBs, and long-lived IAM credentials.</td>
      </tr>
      <tr>
        <td><strong>Linux eBPF <code class="inline">libssl</code> Probe</strong></td>
        <td>Opt-in read-only BCC kernel uprobes on Linux DMZ gateways, SCADA servers, and jump hosts.</td>
        <td>Exposes live TLS 1.2 ECDHE fallbacks or weak cipher suites missed by static config reviews.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Disruption Plant Visibility</div>
    <p>Combining offline binary inspection for closed-source vendor packages with passive Linux eBPF <code class="inline">libssl</code> telemetry on DMZ gateways delivers complete OT cryptographic visibility without sending a single probe packet to field PLCs.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - SANDBOXED PATCH VERIFICATION
    pages.append(
        page_chrome(
            "SECTION 09 · SANDBOXED OT PATCH VERIFICATION",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Safe Automated Remediation Before Maintenance Windows</div>
  <h1 class="page-title">Zero-Downtime Sandboxed Patch Verification with OpenSSL 3.5+ &amp; Bubblewrap</h1>
  <p>
    Industrial maintenance turnarounds occur once every 6 to 24 months under strict change-control windows. Shipping an untested buffer resize or TLS library update into a substation gateway or historian risks breaking telemetry recovery mid-cutover. QuantZen's <code class="inline">/code-simulate</code> engine validates proposed OT gateway patches and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> self-tests inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox beforehand.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_ot_pipeline()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened OT gateway buffers prior to plant turnarounds.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ PQC Parity Checks</div>
      <p>Capability-gated OpenSSL 3.5+ self-tests prove <code class="inline">ML-KEM-768</code> encapsulation and <code class="inline">ML-DSA-65</code> signature verification succeed inside the exact Linux gateway runtime image before any site maintenance ticket opens.</p>
    </div>
    <div class="card">
      <div class="card-title">Fail-Closed Regression &amp; Fallback</div>
      <p>Simulated diffs test widened 16 KB OPC UA/IEC 62351 buffers, CSPRNG fixes, and hybrid fallback paths under <code class="inline">--unshare-all</code> isolation with read-only rootfs and zero live plant connectivity.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Deterministic Turnaround Readiness</div>
    <p>Every proposed buffer widening, CSPRNG replacement, and hybrid TLS configuration enters the scheduled OT maintenance window with a verified sandbox pass and human-approved pull request.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT WAVE PLANNING
    pages.append(
        page_chrome(
            "SECTION 10 · MOSCA & QISKIT OT WAVES",
            12,
            """
  <div class="kicker">Section 10 &middot; Quantitative Quantum Risk Modeling</div>
  <h1 class="page-title">Prioritizing Critical Infrastructure Waves with Mosca <code class="inline">X+Y&gt;Z</code> &amp; IBM Qiskit</h1>
  <p>
    Utilities and manufacturers oversee thousands of dispersed sites, substations, and production lines. Applying <strong>Mosca's inequality</strong> (<code class="inline">X + Y &gt; Z</code>) alongside <strong>IBM Qiskit</strong> fault-tolerant resource modeling lets OT CISOs focus scarce maintenance turnarounds on the longest-lived trust anchors and HNDL-exposed WAN trunks first.<a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    QuantZen's <code class="inline">quantzen/quantum/</code> module executes IBM Qiskit <code class="inline">StatevectorSampler</code> Shor and Grover demonstration circuits plus Gidney-Ekera 2021 logical-qubit estimates while strictly keeping hardware CRQC projections separate from binding compliance deadlines (CNSA 2.0, NIST IR 8547, EU CRA, EU NIS2, NERC CIP, DPDP Rules).
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:15%;">Wave</th>
        <th style="width:24%;">Asset Lifespan (X)</th>
        <th style="width:33%;">Target OT / ICS Assets</th>
        <th style="width:28%;">Engineering Deliverable</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill-sm pill-navy">Wave 1</span></td>
        <td><strong>15 to 30 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Grid &amp; Safety Roots</span></td>
        <td>Substation WAN trunks, Level 3.5 DMZ jump hosts, firmware signing CAs, and <code class="inline">CWE-338</code> / hardcoded key fixes.</td>
        <td>Deploy <code class="inline">X25519MLKEM768</code> / <code class="inline">mlkem768x25519</code> DMZ proxies, offline <code class="inline">SLH-DSA</code> roots, and CSPRNG patches.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-blue">Wave 2</span></td>
        <td><strong>7 to 15 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">SCADA &amp; Plant Aggregation</span></td>
        <td>OPC UA aggregation brokers, IEC 62351 gateways, historian mirrors, and AWS IIoT KMS/ACM-PCA hierarchies.</td>
        <td>Widen buffers &gt;=16 KB via <code class="inline">/cbom/agility</code>, deploy <code class="inline">ML-DSA-65</code> certs, and validate in <code class="inline">bubblewrap</code>.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-cyan">Wave 3</span></td>
        <td><strong>&lt; 7 Years</strong><br/><span class="font-size:7.6pt;color:#4A5D78;">MES &amp; Edge Tooling</span></td>
        <td>Plant MES web portals, contractor staging kiosks, and new-build OEM controller procurement specs.</td>
        <td>Mandate CycloneDX 1.6 CBOMs and crypto-agile PQC readiness in all new OT RFPs ahead of EU CRA 2027.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Aligning with Turnaround Cycles</div>
      <p>Mapping Wave 1 DMZ proxies outside real-time cells lets security teams eliminate WAN HNDL exposure immediately while scheduling Wave 2 broker and gateway upgrades into planned 12-to-24-month plant turnarounds.</p>
    </div>
    <div class="card">
      <div class="card-title">Procurement Gate for New Assets</div>
      <p>Requiring CycloneDX 1.6 CBOMs and ML-KEM/ML-DSA firmware upgradeability in every new PLC, RTU, and IED tender stops fresh 20-year classical technical debt from entering plants.<a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref11">[11]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Pragmatic Multi-Year Phasing</div>
    <p>Protect wide-area OT conduits and DMZ bastions in Wave 1 today, widen OPC UA and substation gateway buffers in Wave 2 turnarounds, and enforce PQC procurement gates on all future field hardware.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - RED AGENT, AUDIT CHAINS & MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · CONTINUOUS PROOF & GLOBAL MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; DMZ Verification &amp; Critical Infrastructure Compliance</div>
  <h1 class="page-title">Continuous DMZ Red-Agent Verification, Audit Chains &amp; Global Mandates</h1>
  <p>
    After a plant turnaround completes, configuration drift during emergency troubleshooting can quietly re-enable TLS 1.2 fallbacks, stale jump-host ciphers, or exposed historian APIs. QuantZen's <strong>24/7 SSRF-safe Autonomous Red Agent</strong> (with deterministic fallback) probes authorized Level 3.5/4 DMZ and IIoT cloud endpoints under strict RFC 1918/metadata SSRF guards, anchoring every CBOM, eBPF wire snapshot, and sandbox proof into a <strong>SHA-256 hash-chained audit trail</strong>.<a class="cite" href="#ref8">[8]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:25%;">Mandate / Standard</th>
        <th style="width:22%;">Effective Window</th>
        <th style="width:53%;">OT, ICS &amp; Critical Infrastructure Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>IEC 62443 &amp; NERC CIP</strong></td>
        <td>Active Enforcement</td>
        <td>Requires asset inventory, Purdue zone/conduit cryptographic integrity, patch verification, and change audit trails.<a class="cite" href="#ref4">[4]</a></td>
      </tr>
      <tr>
        <td><strong>EU CRA &amp; EU NIS2</strong></td>
        <td>NIS2 Active; CRA Dec 11, 2027</td>
        <td>Mandates SBOM/CBOM lifecycle visibility, secure-by-design crypto-agility, and essential-sector resilience.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 2027 Gate to 2030/33</td>
        <td>Mandates <code class="inline">ML-DSA-87</code> / LMS firmware signing and <code class="inline">ML-KEM-1024</code> networking for national security OT.<a class="cite" href="#ref9">[9]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547</strong></td>
        <td>2030 / 2031 Federal Cutoff</td>
        <td>Deprecates RSA and ECC across critical federal infrastructure key establishment (2030) and signing (2031).<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>India NCIIPC, CERT-In &amp; DPDP</strong></td>
        <td>DPDP Rules May 13, 2027</td>
        <td>Requires cryptographic hygiene, 6-hour incident readiness, 180-day forensic logs, and data safeguard proof.</td>
      </tr>
      <tr>
        <td><strong>UAE Encryption Policy</strong></td>
        <td>Active National Mandate</td>
        <td>Requires cryptographic inventory and post-quantum transition roadmaps for regulated energy and utility operators.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">19-Framework Audit Evidence Pack</div>
    <p>One tamper-evident SHA-256 hash chain uniting CycloneDX 1.6 OT CBOMs, AWS IIoT custody maps, eBPF DMZ snapshots, and OpenSSL 3.5+ sandbox receipts satisfies IEC 62443, NERC CIP, EU CRA/NIS2, CNSA 2.0, and NCIIPC/CERT-In audits together.</p>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum OT &amp; Critical Infrastructure</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a unified <strong>Verify &rarr; Route &rarr; Prove</strong> software platform capable of running 100% inside air-gapped plant enclaves or private VPCs without polling live PLCs or extracting private keys. Below we separate verified capabilities built in software today from planned 2027+ OT roadmap extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Air-Gapped AST, Binary &amp; AWS CBOM:</strong> Scans 6-language SCADA/HMI codebases, offline <code class="inline">.so/.dll/.exe/.jar</code> vendor binaries, and 11 AWS IIoT/KMS services (zero <code class="inline">get_secret_value</code> calls) into CycloneDX 1.6.</li>
        <li><strong>PLC Buffer &amp; Custody Gates:</strong> Detects fixed protocol/cert buffers (<code class="inline">/cbom/agility</code>), hardcoded vendor keys, and <code class="inline">CWE-338</code> PRNGs (<code class="inline">/cbom/provenance</code>).</li>
        <li><strong>eBPF DMZ Probe &amp; Bubblewrap Sandbox:</strong> Monitors live <code class="inline">libssl</code> TLS on Linux OT gateways/historians and verifies OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> diffs via <code class="inline">/code-simulate</code>.</li>
        <li><strong>Qiskit Lab, Red Agent &amp; Audit Chain:</strong> Models Mosca/Gidney-Ekera wave priorities, probes authorized DMZ edges safely, and exports 19-framework SHA-256 receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ OT &amp; Industrial Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Partner-Gated RTOS &amp; Fieldbus Sizing (2027+):</strong> Scoped <code class="inline">Device Route v1</code> RAM/flash/MTU profiling for constrained ARM Cortex-M and RISC-V industrial controllers alongside active OEM pilots.</li>
        <li><strong>OPC UA &amp; IEC 62351 Proxy Templates (2027+):</strong> Pre-validated hybrid <code class="inline">X25519MLKEM768</code> / <code class="inline">ML-DSA-65</code> Purdue Level 3/3.5 gateway reference configurations.</li>
        <li><strong>Supplier Attestation &amp; SI Workbench (2028+):</strong> Multi-site utility governance portal verifying third-party OEM CBOMs prior to substation commissioning.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign Resilience Without Operational Risk</div>
    <p>QuantZen bridges legacy industrial equipment and post-quantum mandates through air-gapped discovery, Purdue-zone proxy containment, deterministic buffer checks, and sandbox-verified turnarounds.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build an Air-Gapped OT CBOM", "Inventory 6-language SCADA/HMI code, .so/.dll/.exe vendor binaries, and AWS IIoT metadata."),
        ("Ban Active PLC Scanning", "Use passive Linux DMZ eBPF libssl probes and offline binary inspection instead of live PLC polling."),
        ("Harden Level 3.5 DMZ Links", "Enable OpenSSH mlkem768x25519-sha256 and TLS 1.3 X25519MLKEM768 on jump hosts and historians."),
        ("Deploy Purdue PQC Proxies", "Wrap legacy Level 0-2 PLCs and IEC 62351/OPC UA links behind Level 3 hybrid ML-KEM/ML-DSA gateways."),
        ("Widen Fixed Protocol Buffers", "Run /cbom/agility to expand 512-4,096 B ASN.1, OPC UA, and proxy header buffers to >=16 KB."),
        ("Preserve Symmetric Fast Loops", "Keep sub-4 ms IEC 61850 GOOSE/SV and DNP3 serial links symmetric while upgrading KEX at IP gateways."),
        ("Purge Hardcoded Vendor Keys", "Use /cbom/provenance to eliminate embedded credentials, default PEMs, and static HMI passwords."),
        ("Eliminate CWE-338 PRNGs", "Replace predictable rand()/random() session nonces in gateways and web HMIs with CSPRNGs."),
        ("Verify in Bubblewrap First", "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 patches via /code-simulate before scheduled turnarounds."),
        ("Seal SHA-256 Compliance Proof", "Probe DMZ edges with SSRF-safe Red Agent and archive hash-chained IEC 62443 / CRA receipts."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("Purdue Model (IEC 62443):", "Hierarchical OT segmentation separating Level 0-2 physical controllers from Level 3.5 DMZs and Level 4-5 IT."),
        ("OPC UA (IEC 62541):", "Industrial machine-to-machine protocol whose X.509 certificate chains expand sharply under ML-DSA."),
        ("IEC 62351:", "Power grid cybersecurity standard defining TLS and authentication profiles for IEC 61850 and IEC 60870-5-104."),
        ("DNP3 SAv5 / SAv6:", "Distributed Network Protocol Secure Authentication protecting substation RTUs against command spoofing."),
        ("CWE-338 Weak PRNG:", "Predictable random number generators creating replayable nonces or session keys, caught by AST gates."),
        ("Air-Gapped CBOM:", "CycloneDX 1.6 cryptographic inventory executed offline inside plant perimeters with zero outbound data."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security", "https://csrc.nist.gov/pubs/sp/800/82/r3/final"),
        ("[5]", "OPC Foundation: OPC Unified Architecture (IEC 62541) Security Specifications", "https://reference.opcfoundation.org/Core/Part2/v105/docs/"),
        ("[6]", "IEC 62351 Power Systems Management and Associated Information Exchange Data & Communications Security", "https://webstore.iec.ch/en/publication/6912"),
        ("[7]", "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[8]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[9]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[10]", "Regulation (EU) 2024/2847 (Cyber Resilience Act) & Directive (EU) 2022/2555 (NIS2)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
        ("[11]", "NIST IR 8547: Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
        ("[12]", "Gidney & Ekera (2021): How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", "https://quantum-journal.org/papers/q-2021-04-15-433/"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step OT &amp; Critical Infrastructure PQC Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">OT, ICS &amp; Post-Quantum Security Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 013 (December 19, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-ot-ics-critical-infrastructure-security">quantzenpqc.com/whitepapers/post-quantum-ot-ics-critical-infrastructure-security</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum OT, ICS, and Critical Infrastructure Security | QuantZen Whitepaper 013</title>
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
.ftr {{ border-top: 1.5px solid #DCE6F2; padding-top: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 15.5px; color: #4A5D78; white-space: nowrap; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 013</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum OT, ICS &amp; Critical Infrastructure Security</h1>
        <div class="sub">IEC 62443 Purdue-Zone Defense, OPC UA &amp; IEC 62351 Proxies, Fixed PLC Buffer Agility &amp; Air-Gapped Grid Resilience</div>
        <div class="tags">
          <span class="tag-dark">OPC UA &amp; IEC 62351</span>
          <span class="tag-out">Air-Gapped OT CBOM</span>
          <span class="tag-cyan">PLC Buffer Agility &amp; eBPF</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-ot-ics-critical-infrastructure-security</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_013.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum OT, ICS, and Critical Infrastructure Security"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "IEC 62443 Purdue-Zone Defense, OPC UA and IEC 62351 Modernization, Fixed PLC Buffer Agility, Air-Gapped Telemetry, and Long-Lifecycle Grid Resilience (QuantZen Knowledge Series: Whitepaper 013)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["OT Security", "ICS Security", "Critical Infrastructure", "IEC 62443", "OPC UA", "IEC 62351", "DNP3", "ML-KEM", "ML-DSA", "SLH-DSA", "CBOM", "QuantZen"]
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
