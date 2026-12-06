#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 004
ADDING POST-QUANTUM CRYPTOGRAPHY TO FIRMWARE AND EMBEDDED DESIGNS
A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust,
and Crypto-Agile Firmware Architecture
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_004_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (No. 003 / No. 004)
- Local embedded Inter & InterDisplay fonts
- Original flat vector SVG engineering diagrams on every technical page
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_004_Cover.png"

BUILD_DIR = Path(
    "/Users/ashu2793/.gemini/antigravity/brain/145791fa-bfef-491d-aa46-bdafaa2167fc/scratch/qz_wp004_build"
)
TMP_HTML = BUILD_DIR / "whitepaper_004.html"
TMP_COVER_HTML = BUILD_DIR / "cover_004.html"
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
]

BOOKMARK_TITLES = [
    (1, "Cover: Adding Post-Quantum Cryptography to Firmware and Embedded Designs"),
    (2, "Executive Summary: Why Embedded PQC Differs From Cloud Migration"),
    (3, "01 · Auditing Embedded Cryptography First (CBOM & Buffer Discovery)"),
    (4, "02 · Selecting the Right PQC Algorithms for Constrained Silicon"),
    (5, "03 · Classifying Hardware Tiers & Memory Budgets"),
    (6, "04 · Designing Quantum-Safe Secure Boot & Firmware Signing"),
    (7, "05 · Re-Architecting Firmware Data Structures, Buffers & Flash Layouts"),
    (8, "06 · Securing Constrained Network Links (TLS 1.3, DTLS 1.3 & Low-MTU Radios)"),
    (9, "07 · Hardware Roots of Trust, Secure Elements, TPMs & Accelerators"),
    (10, "08 · Side-Channel Resistance & Implementation Pitfalls in Embedded C"),
    (11, "09 · Integrating PQC Libraries & Crypto Abstraction Layers (PSA Crypto)"),
    (12, "10 · Verification, Benchmarking & Safe Staged OTA Rollout"),
    (13, "11 · Standards, Timelines & Regulatory Alignment for Embedded Teams"),
    (14, "12 · How QuantZen Accelerates Embedded PQC Readiness"),
    (15, "13 · Engineering Readiness Checklist, Glossary & Primary References"),
]


def resize_png_b64(src_path: Path, max_w: int = 560) -> str:
    """Resize PNG assets cleanly via sips so PDF remains sharp and lightweight (< 3 MB)."""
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
  font-size: 9.8pt;
  line-height: 1.46;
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
.hdr-series {
  color: #1262C5;
}
.hdr-sep {
  color: #C3D4E8;
  font-weight: 400;
}
.hdr-sec {
  color: #071B35;
}
.hdr-right {
  font-weight: 500;
  color: #52647D;
}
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
.ftr a {
  color: #1262C5;
  text-decoration: none;
}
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
  font-size: 20.5pt;
  line-height: 1.14;
  letter-spacing: -0.022em;
  color: #071B35;
  margin: 0 0 8px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 11.4pt;
  line-height: 1.24;
  color: #071B35;
  margin: 10px 0 5px 0;
}
p {
  margin: 0 0 7px 0;
}
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 2px 0 2px 12px;
  margin: 7px 0 9px 0;
  font-size: 10.3pt;
  line-height: 1.46;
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
a.ext-link {
  color: #1262C5;
  text-decoration: underline;
}
code.inline {
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 8.6pt;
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
  padding: 8px 10px 7px 10px;
  margin: 8px 0 8px 0;
}
.figure-wrap svg {
  display: block;
  width: 100%;
  height: auto;
}
.fig-cap {
  font-size: 8.2pt;
  line-height: 1.32;
  color: #4A5D78;
  margin-top: 5px;
  text-align: center;
}
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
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
  padding: 8.5px 10.5px;
}
.card-white {
  background: #FFFFFF;
  border: 1px solid #D7E3F1;
  border-radius: 9px;
  padding: 8.5px 10.5px;
}
.card-title {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 700;
  font-size: 9.7pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p, .card-white p {
  margin: 0;
  font-size: 8.8pt;
  line-height: 1.4;
  color: #2B3B52;
}
.takeaway {
  background: #EDF7FD;
  border: 1px solid #BCE0F5;
  border-left: 3.5px solid #1262C5;
  border-radius: 8px;
  padding: 8px 11px;
  margin-top: 8px;
}
.takeaway-lbl {
  font-size: 7.6pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 2px;
}
.takeaway p {
  margin: 0;
  font-size: 9.1pt;
  line-height: 1.4;
  color: #071B35;
  font-weight: 500;
}
.warn-box {
  background: #FFF9EE;
  border: 1px solid #F3D9A4;
  border-left: 3.5px solid #C67A00;
  border-radius: 8px;
  padding: 8px 11px;
  margin: 8px 0;
}
.warn-lbl {
  font-size: 7.6pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #9A5E00;
  margin-bottom: 2px;
}
.warn-box p {
  margin: 0;
  font-size: 8.9pt;
  line-height: 1.38;
  color: #3A2A0D;
}
ul.clean-list {
  margin: 4px 0 7px 0;
  padding-left: 16px;
}
ul.clean-list li {
  margin-bottom: 4px;
  font-size: 9.2pt;
  line-height: 1.4;
}
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.4pt;
  margin: 6px 0 8px 0;
  border: 1px solid #D7E3F1;
}
table.data-tbl th {
  background: #071B35;
  color: #FFFFFF;
  text-align: left;
  padding: 5.5px 7.5px;
  font-weight: 600;
  font-size: 8.1pt;
}
table.data-tbl td {
  padding: 5px 7.5px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
  line-height: 1.35;
}
table.data-tbl tr:nth-child(even) td {
  background: #F8FBFF;
}
.num {
  font-variant-numeric: tabular-nums;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 8pt;
}
.pill-sm {
  display: inline-block;
  font-size: 7.2pt;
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
  padding: 8px 11px;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.9pt;
  line-height: 1.42;
  margin: 6px 0 7px 0;
  white-space: pre;
  overflow: hidden;
}
.code-kw { color: #7CC7FF; }
.code-cm { color: #7C94B3; }
.code-ty { color: #6BE2F7; }
.code-num { color: #FFD27D; }

/* Cover Page (Matte White Series Style matching Whitepaper 003) */
.cover-page {
  background: #FFFFFF !important;
  padding: 13mm 17mm 16mm 17mm;
}
.cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 13mm;
}
.cover-logos-row {
  display: flex;
  align-items: center;
  gap: 11px;
}
.cover-logos-row img.qz {
  width: 34px;
  height: 34px;
  object-fit: contain;
}
.cover-logos-row .vdiv {
  width: 1px;
  height: 24px;
  background: #D0DDEA;
}
.cover-logos-row img.qn {
  height: 26px;
  width: auto;
  object-fit: contain;
}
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
  margin-bottom: 12px;
}
.cover-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 28.5pt;
  line-height: 1.09;
  letter-spacing: -0.028em;
  color: #071B35;
  margin: 0 0 11px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 13pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 10px 0;
}
.cover-desc {
  font-size: 10pt;
  line-height: 1.48;
  color: #354760;
  max-width: 168mm;
  margin: 0 0 11px 0;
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
  font-size: 8.8pt;
  font-weight: 700;
  color: #071B35;
  line-height: 1.3;
}

/* Page 15 compact refs & checklist */
.chk-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 10px;
  margin: 5px 0 8px 0;
}
.chk-item {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 7px;
  padding: 5.5px 8px;
  font-size: 8.1pt;
  line-height: 1.34;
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
  font-size: 7.3pt;
  font-weight: 700;
  margin-right: 5px;
}
.gloss-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 10px;
  margin: 4px 0 7px 0;
}
.gloss-item {
  background: #FFFFFF;
  border: 1px solid #DCE6F2;
  border-radius: 6px;
  padding: 4.5px 8px;
  font-size: 7.9pt;
  line-height: 1.32;
}
.gloss-term {
  font-weight: 700;
  color: #071B35;
}
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.45pt;
  line-height: 1.35;
}
ul.ref-list li {
  margin-bottom: 2.5px;
  color: #2B3B52;
}
.ref-num {
  font-weight: 700;
  color: #1262C5;
  margin-right: 4px;
}
.badge-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 9px;
  padding: 8px 10px;
  margin-top: 8px;
}
.badge-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 3px;
}
.badge-item img {
  height: 30px;
  width: auto;
  object-fit: contain;
}
.badge-txt {
  font-size: 7.2pt;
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
    <div class="hdr-right">Firmware &amp; Embedded PQC Guide</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 004 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer embedded post-quantum cryptography architecture stack">
  <rect x="0" y="0" width="660" height="280" rx="8" fill="#FBFDFF"/>
  <!-- Left silicon chip block -->
  <rect x="20" y="24" width="152" height="232" rx="10" fill="#071B35"/>
  <text x="96" y="52" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.2">SILICON TO FLEET</text>
  <text x="96" y="72" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="13.5" font-weight="700" fill="#FFFFFF">Embedded PQC</text>
  <text x="96" y="89" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="13.5" font-weight="700" fill="#FFFFFF">Design Stack</text>
  <!-- Chip icon -->
  <rect x="54" y="110" width="84" height="72" rx="8" fill="#0F2D54" stroke="#13BCE5" stroke-width="1.8"/>
  <rect x="69" y="125" width="54" height="42" rx="4" fill="#1262C5"/>
  <text x="96" y="143" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">MCU / SoC</text>
  <text x="96" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#BCEEFF">RoT + TRNG</text>
  <!-- Chip pins -->
  <g stroke="#13BCE5" stroke-width="2">
    <line x1="66" y1="102" x2="66" y2="110"/><line x1="86" y1="102" x2="86" y2="110"/><line x1="106" y1="102" x2="106" y2="110"/><line x1="126" y1="102" x2="126" y2="110"/>
    <line x1="66" y1="182" x2="66" y2="190"/><line x1="86" y1="182" x2="86" y2="190"/><line x1="106" y1="182" x2="106" y2="190"/><line x1="126" y1="182" x2="126" y2="190"/>
    <line x1="46" y1="126" x2="54" y2="126"/><line x1="46" y1="146" x2="54" y2="146"/><line x1="46" y1="166" x2="54" y2="166"/>
    <line x1="138" y1="126" x2="146" y2="126"/><line x1="138" y1="146" x2="146" y2="146"/><line x1="138" y1="166" x2="146" y2="166"/>
  </g>
  <text x="96" y="216" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#B8D4EF">FIPS 203 · 204 · 205</text>
  <text x="96" y="230" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#B8D4EF">NIST SP 800-208 (LMS)</text>
  <text x="96" y="244" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#8DE4FA">SP 800-90B Entropy</text>

  <!-- Five horizontal architectural layers on right -->
  <!-- Layer 5 -->
  <rect x="196" y="24" width="444" height="39" rx="7" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <rect x="206" y="33" width="66" height="21" rx="4" fill="#071B35"/>
  <text x="239" y="47" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#8DE4FA">LAYER 5</text>
  <text x="284" y="42" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#071B35">Fleet Lifecycle, Signed A/B OTA &amp; CBOM Governance</text>
  <text x="284" y="55" font-family="Inter, sans-serif" font-size="8.3" fill="#3A4F6A">CycloneDX 1.6 CBOM · Canary rings · Automatic watchdog rollback</text>

  <!-- Layer 4 -->
  <rect x="196" y="72" width="444" height="39" rx="7" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.3"/>
  <rect x="206" y="81" width="66" height="21" rx="4" fill="#1262C5"/>
  <text x="239" y="95" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">LAYER 4</text>
  <text x="284" y="90" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#071B35">Constrained Transport &amp; Hybrid Key Exchange</text>
  <text x="284" y="103" font-family="Inter, sans-serif" font-size="8.3" fill="#3A4F6A">X25519MLKEM768 (TLS 1.3) · DTLS 1.3 PSK/Resumption · MTU budgeting</text>

  <!-- Layer 3 -->
  <rect x="196" y="120" width="444" height="39" rx="7" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.3"/>
  <rect x="206" y="129" width="66" height="21" rx="4" fill="#1262C5"/>
  <text x="239" y="143" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">LAYER 3</text>
  <text x="284" y="138" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#071B35">Crypto-Agile Abstraction, TLV Framing &amp; Memory Pools</text>
  <text x="284" y="151" font-family="Inter, sans-serif" font-size="8.3" fill="#3A4F6A">PSA Crypto API · Dynamic TLV envelopes · Static RAM pools (no heap churn)</text>

  <!-- Layer 2 -->
  <rect x="196" y="168" width="444" height="39" rx="7" fill="#FFFFFF" stroke="#071B35" stroke-width="1.3"/>
  <rect x="206" y="177" width="66" height="21" rx="4" fill="#071B35"/>
  <text x="239" y="191" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">LAYER 2</text>
  <text x="284" y="186" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#071B35">Quantum-Safe Secure Boot &amp; Firmware Verification</text>
  <text x="284" y="199" font-family="Inter, sans-serif" font-size="8.3" fill="#3A4F6A">LMS (SP 800-208) or ML-DSA verification · Anti-rollback counters · Dual banks</text>

  <!-- Layer 1 -->
  <rect x="196" y="216" width="444" height="40" rx="7" fill="#071B35"/>
  <rect x="206" y="226" width="66" height="21" rx="4" fill="#13BCE5"/>
  <text x="239" y="240" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">LAYER 1</text>
  <text x="284" y="234" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">Silicon Root of Trust, Accelerators &amp; Side-Channel Defense</text>
  <text x="284" y="248" font-family="Inter, sans-serif" font-size="8.3" fill="#B8D4EF">OTP root hashes · NTT &amp; Keccak offload · SP 800-90B TRNG · Masking</text>

  <!-- Connectors -->
  <g stroke="#13BCE5" stroke-width="1.6">
    <line x1="172" y1="44" x2="196" y2="44"/>
    <line x1="172" y1="92" x2="196" y2="92"/>
    <line x1="172" y1="140" x2="196" y2="140"/>
    <line x1="172" y1="188" x2="196" y2="188"/>
    <line x1="172" y1="236" x2="196" y2="236"/>
  </g>
</svg>
"""


def svg_exec_pillars() -> str:
    return """
<svg viewBox="0 0 660 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five engineering pillars of embedded PQC migration">
  <text x="330" y="16" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35" letter-spacing="0.8">FIVE ENGINEERING PILLARS FOR ADDING PQC TO EMBEDDED DESIGNS</text>
  <g font-family="Inter, sans-serif">
    <!-- Pillar 1 -->
    <rect x="8" y="28" width="121" height="118" rx="9" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.3"/>
    <path d="M8 37 Q8 28 17 28 L120 28 Q129 28 129 37 L129 56 L8 56 Z" fill="#071B35"/>
    <text x="68.5" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">1. Audit &amp; CBOM</text>
    <text x="68.5" y="75" text-anchor="middle" font-size="8.2" fill="#2B3B52">Map C/C++, ELF,</text>
    <text x="68.5" y="88" text-anchor="middle" font-size="8.2" fill="#2B3B52">vendor blobs &amp;</text>
    <text x="68.5" y="101" text-anchor="middle" font-size="8.2" fill="#2B3B52">fixed buffers</text>
    <text x="68.5" y="114" text-anchor="middle" font-size="8.2" fill="#1262C5" font-weight="600">before coding</text>

    <!-- Pillar 2 -->
    <rect x="139" y="28" width="121" height="118" rx="9" fill="#FFFFFF" stroke="#13BCE5" stroke-width="1.3"/>
    <path d="M139 37 Q139 28 148 28 L251 28 Q260 28 260 37 L260 56 L139 56 Z" fill="#1262C5"/>
    <text x="199.5" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">2. Secure Boot</text>
    <text x="199.5" y="75" text-anchor="middle" font-size="8.2" fill="#2B3B52">Protect ROM RoT</text>
    <text x="199.5" y="88" text-anchor="middle" font-size="8.2" fill="#2B3B52">with LMS or</text>
    <text x="199.5" y="101" text-anchor="middle" font-size="8.2" fill="#2B3B52">ML-DSA &amp; dual</text>
    <text x="199.5" y="114" text-anchor="middle" font-size="8.2" fill="#1262C5" font-weight="600">A/B flash banks</text>

    <!-- Pillar 3 -->
    <rect x="270" y="28" width="121" height="118" rx="9" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.3"/>
    <path d="M270 37 Q270 28 279 28 L382 28 Q391 28 391 37 L391 56 L270 56 Z" fill="#071B35"/>
    <text x="330.5" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">3. Memory &amp; API</text>
    <text x="330.5" y="75" text-anchor="middle" font-size="8.2" fill="#2B3B52">Adopt PSA Crypto,</text>
    <text x="330.5" y="88" text-anchor="middle" font-size="8.2" fill="#2B3B52">TLV framing &amp;</text>
    <text x="330.5" y="101" text-anchor="middle" font-size="8.2" fill="#2B3B52">static RAM stack</text>
    <text x="330.5" y="114" text-anchor="middle" font-size="8.2" fill="#1262C5" font-weight="600">high-water caps</text>

    <!-- Pillar 4 -->
    <rect x="401" y="28" width="121" height="118" rx="9" fill="#FFFFFF" stroke="#13BCE5" stroke-width="1.3"/>
    <path d="M401 37 Q401 28 410 28 L513 28 Q522 28 522 37 L522 56 L401 56 Z" fill="#1262C5"/>
    <text x="461.5" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">4. Link &amp; Silicon</text>
    <text x="461.5" y="75" text-anchor="middle" font-size="8.2" fill="#2B3B52">Budget MTU/PSK,</text>
    <text x="461.5" y="88" text-anchor="middle" font-size="8.2" fill="#2B3B52">NTT/SHAKE offload,</text>
    <text x="461.5" y="101" text-anchor="middle" font-size="8.2" fill="#2B3B52">SP 800-90B TRNG</text>
    <text x="461.5" y="114" text-anchor="middle" font-size="8.2" fill="#1262C5" font-weight="600">&amp; DPA masking</text>

    <!-- Pillar 5 -->
    <rect x="532" y="28" width="121" height="118" rx="9" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.3"/>
    <path d="M532 37 Q532 28 541 28 L644 28 Q653 28 653 37 L653 56 L532 56 Z" fill="#071B35"/>
    <text x="592.5" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">5. HIL &amp; OTA</text>
    <text x="592.5" y="75" text-anchor="middle" font-size="8.2" fill="#2B3B52">Profile WCET &amp;</text>
    <text x="592.5" y="88" text-anchor="middle" font-size="8.2" fill="#2B3B52">stack on target,</text>
    <text x="592.5" y="101" text-anchor="middle" font-size="8.2" fill="#2B3B52">deploy via staged</text>
    <text x="592.5" y="114" text-anchor="middle" font-size="8.2" fill="#1262C5" font-weight="600">canary rollouts</text>
  </g>
</svg>
"""


def svg_discovery_pipeline() -> str:
    return """
<svg viewBox="0 0 660 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Embedded firmware cryptographic discovery pipeline">
  <defs>
    <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1262C5"/>
    </marker>
  </defs>
  <!-- Left inputs -->
  <rect x="10" y="12" width="168" height="32" rx="6" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
  <text x="94" y="26" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">C / C++ Source &amp; Headers</text>
  <text x="94" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">AST parsing, struct buffers, PRNGs</text>

  <rect x="10" y="51" width="168" height="32" rx="6" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
  <text x="94" y="65" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Compiled Binaries (.elf/.bin/.a)</text>
  <text x="94" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Vendor SDKs, Wi-Fi/BLE radio blobs</text>

  <rect x="10" y="90" width="168" height="32" rx="6" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
  <text x="94" y="104" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Linker Maps &amp; Partition Tables</text>
  <text x="94" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Flash headroom, boot slot offsets</text>

  <rect x="10" y="129" width="168" height="28" rx="6" fill="#F8FBFF" stroke="#13BCE5" stroke-width="1.2"/>
  <text x="94" y="146" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#071B35">Provisioned X.509 Certs &amp; OTP</text>

  <!-- Center Analyzer -->
  <rect x="224" y="24" width="194" height="118" rx="10" fill="#071B35"/>
  <text x="321" y="47" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#8DE4FA" letter-spacing="0.8">DISCOVERY &amp; FRICTION ENGINE</text>
  <rect x="238" y="57" width="166" height="22" rx="4" fill="#102E57"/>
  <text x="321" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" fill="#FFFFFF">Algorithm &amp; Key-Size Tagging</text>
  <rect x="238" y="84" width="166" height="22" rx="4" fill="#102E57"/>
  <text x="321" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" fill="#FFFFFF">Fixed-Buffer Overflow Audit</text>
  <rect x="238" y="111" width="166" height="22" rx="4" fill="#1262C5"/>
  <text x="321" y="125" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="600" fill="#FFFFFF">CWE-338 &amp; Provenance Mapping</text>

  <!-- Right outputs -->
  <rect x="464" y="18" width="186" height="40" rx="7" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <text x="557" y="34" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">CycloneDX 1.6 Firmware CBOM</text>
  <text x="557" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#2B3B52">Machine-readable crypto inventory</text>

  <rect x="464" y="66" width="186" height="40" rx="7" fill="#FFF9EE" stroke="#E0A54B" stroke-width="1.3"/>
  <text x="557" y="82" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#7A4900">Buffer &amp; Flash Friction Register</text>
  <text x="557" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#5D3A08">Flags structs &lt; 3,309 B before porting</text>

  <rect x="464" y="114" width="186" height="38" rx="7" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.3"/>
  <text x="557" y="130" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Prioritized PQC Upgrade Queue</text>
  <text x="557" y="143" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#2B3B52">Boot ROM &gt; OTA &gt; Transport links</text>

  <!-- Arrows -->
  <g stroke="#1262C5" stroke-width="1.5" fill="none" marker-end="url(#arrB)">
    <path d="M178 28 L220 58"/>
    <path d="M178 67 L220 75"/>
    <path d="M178 106 L220 98"/>
    <path d="M178 143 L220 120"/>
    <path d="M418 55 L460 38"/>
    <path d="M418 84 L460 86"/>
    <path d="M418 115 L460 132"/>
  </g>
</svg>
"""


def svg_size_bars() -> str:
    return """
<svg viewBox="0 0 660 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Proportional byte-size comparison of classical and post-quantum signatures and public keys">
  <text x="12" y="15" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">SIGNATURE + PUBLIC KEY PAYLOAD BUDGET (BYTES, LINEAR SCALE UP TO 8,000 B)</text>
  <rect x="456" y="5" width="10" height="10" rx="2" fill="#071B35"/>
  <text x="470" y="13.5" font-family="Inter, sans-serif" font-size="8" fill="#2B3B52">Public Key</text>
  <rect x="536" y="5" width="10" height="10" rx="2" fill="#13BCE5"/>
  <text x="550" y="13.5" font-family="Inter, sans-serif" font-size="8" fill="#2B3B52">Signature / Ciphertext</text>

  <!-- Gridlines: x=175 to x=625 (width=450 represents 8000 B -> 0.05625 px/B) -->
  <g stroke="#E3ECF6" stroke-width="1">
    <line x1="175" y1="24" x2="175" y2="128"/>
    <line x1="287.5" y1="24" x2="287.5" y2="128"/>
    <line x1="400" y1="24" x2="400" y2="128"/>
    <line x1="512.5" y1="24" x2="512.5" y2="128"/>
    <line x1="625" y1="24" x2="625" y2="128"/>
  </g>
  <g font-family="ui-monospace, monospace" font-size="7.5" fill="#52647D" text-anchor="middle">
    <text x="175" y="139">0 B</text>
    <text x="287.5" y="139">2,000 B</text>
    <text x="400" y="139">4,000 B</text>
    <text x="512.5" y="139">6,000 B</text>
    <text x="625" y="139">8,000 B</text>
  </g>

  <!-- Row 1: ECDSA P-256 (PK 64, Sig 64) -->
  <text x="167" y="38" text-anchor="end" font-family="Inter, sans-serif" font-size="8.4" font-weight="600" fill="#071B35">ECDSA P-256 (Classical)</text>
  <rect x="175" y="28" width="4" height="13" rx="1.5" fill="#071B35"/>
  <rect x="180" y="28" width="4" height="13" rx="1.5" fill="#13BCE5"/>
  <text x="190" y="38" font-family="ui-monospace, monospace" font-size="7.8" fill="#2B3B52">64 + 64 = 128 B</text>

  <!-- Row 2: LMS H10 W8 (PK 56, Sig 1452) -->
  <text x="167" y="57" text-anchor="end" font-family="Inter, sans-serif" font-size="8.4" font-weight="600" fill="#071B35">LMS-SHA256-H10-W8</text>
  <rect x="175" y="47" width="4" height="13" rx="1.5" fill="#071B35"/>
  <rect x="180" y="47" width="82" height="13" rx="1.5" fill="#13BCE5"/>
  <text x="268" y="57" font-family="ui-monospace, monospace" font-size="7.8" fill="#0E4D9C" font-weight="600">56 + 1,452 = 1,508 B (Boot RoT star)</text>

  <!-- Row 3: ML-KEM-768 (PK 1184, CT 1088) -->
  <text x="167" y="76" text-anchor="end" font-family="Inter, sans-serif" font-size="8.4" font-weight="600" fill="#071B35">ML-KEM-768 (FIPS 203)</text>
  <rect x="175" y="66" width="66.6" height="13" rx="1.5" fill="#071B35"/>
  <rect x="242.6" y="66" width="61.2" height="13" rx="1.5" fill="#13BCE5"/>
  <text x="310" y="76" font-family="ui-monospace, monospace" font-size="7.8" fill="#2B3B52">1,184 + 1,088 = 2,272 B</text>

  <!-- Row 4: ML-DSA-44 (PK 1312, Sig 2420) -->
  <text x="167" y="95" text-anchor="end" font-family="Inter, sans-serif" font-size="8.4" font-weight="600" fill="#071B35">ML-DSA-44 (FIPS 204)</text>
  <rect x="175" y="85" width="73.8" height="13" rx="1.5" fill="#071B35"/>
  <rect x="249.8" y="85" width="136.1" height="13" rx="1.5" fill="#13BCE5"/>
  <text x="392" y="95" font-family="ui-monospace, monospace" font-size="7.8" fill="#2B3B52">1,312 + 2,420 = 3,732 B</text>

  <!-- Row 5: ML-DSA-65 (PK 1952, Sig 3309) -->
  <text x="167" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="8.4" font-weight="600" fill="#071B35">ML-DSA-65 (FIPS 204)</text>
  <rect x="175" y="104" width="109.8" height="13" rx="1.5" fill="#071B35"/>
  <rect x="285.8" y="104" width="186.1" height="13" rx="1.5" fill="#13BCE5"/>
  <text x="478" y="114" font-family="ui-monospace, monospace" font-size="7.8" fill="#2B3B52">1,952 + 3,309 = 5,261 B</text>
</svg>
"""


def svg_mcu_tiers() -> str:
    return """
<svg viewBox="0 0 660 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three embedded silicon tiers and post-quantum feasibility">
  <!-- Tier 1 -->
  <rect x="8" y="10" width="206" height="144" rx="9" fill="#FFF9EE" stroke="#E5B96F" stroke-width="1.3"/>
  <rect x="8" y="10" width="206" height="32" rx="9" fill="#8A5300"/>
  <rect x="8" y="28" width="206" height="14" fill="#8A5300"/>
  <text x="111" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">TIER 1: ULTRA-CONSTRAINED</text>
  <text x="20" y="59" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Silicon:</text>
  <text x="62" y="59" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">8/16-bit, Cortex-M0/M0+</text>
  <text x="20" y="74" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Memory:</text>
  <text x="66" y="74" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">&lt; 32 KB RAM · &lt; 128 KB Flash</text>
  <text x="20" y="92" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#8A5300">Recommended PQC Path:</text>
  <text x="20" y="106" font-family="Inter, sans-serif" font-size="8" fill="#3A2A0D">· AES-256 / PSK symmetric links</text>
  <text x="20" y="119" font-family="Inter, sans-serif" font-size="8" fill="#3A2A0D">· LMS verify-only if flash allows</text>
  <text x="20" y="132" font-family="Inter, sans-serif" font-size="8" fill="#3A2A0D">· Offload hybrid TLS to local</text>
  <text x="26" y="144" font-family="Inter, sans-serif" font-size="8" fill="#3A2A0D">gateway or PQC Secure Element</text>

  <!-- Tier 2 -->
  <rect x="227" y="10" width="206" height="144" rx="9" fill="#F4F9FE" stroke="#1262C5" stroke-width="1.3"/>
  <rect x="227" y="10" width="206" height="32" rx="9" fill="#1262C5"/>
  <rect x="227" y="28" width="206" height="14" fill="#1262C5"/>
  <text x="330" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">TIER 2: MID-RANGE RTOS MCU</text>
  <text x="239" y="59" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Silicon:</text>
  <text x="281" y="59" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">Cortex-M4/M33, ESP32, RV32</text>
  <text x="239" y="74" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Memory:</text>
  <text x="285" y="74" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">64 to 512 KB RAM · 512 KB+ Flash</text>
  <text x="239" y="92" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#1262C5">Recommended PQC Path:</text>
  <text x="239" y="106" font-family="Inter, sans-serif" font-size="8" fill="#243247">· LMS or ML-DSA-44/65 Secure Boot</text>
  <text x="239" y="119" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Assembly-tuned ML-KEM-512/768</text>
  <text x="239" y="132" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Stack-optimized (m4fstack) libs</text>
  <text x="239" y="144" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Hybrid TLS 1.3 + session tickets</text>

  <!-- Tier 3 -->
  <rect x="446" y="10" width="206" height="144" rx="9" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <rect x="446" y="10" width="206" height="32" rx="9" fill="#071B35"/>
  <rect x="446" y="28" width="206" height="14" fill="#071B35"/>
  <text x="549" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">TIER 3: EDGE SoC &amp; LINUX</text>
  <text x="458" y="59" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Silicon:</text>
  <text x="500" y="59" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">Cortex-M55/A-series, RV64</text>
  <text x="458" y="74" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">Memory:</text>
  <text x="504" y="74" font-family="Inter, sans-serif" font-size="8.1" fill="#2B3B52">MB to GB RAM · eMMC / Flash</text>
  <text x="458" y="92" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#0B6A85">Recommended PQC Path:</text>
  <text x="458" y="106" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Full FIPS 203/204/205 support</text>
  <text x="458" y="119" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Hybrid X25519MLKEM768 mTLS</text>
  <text x="458" y="132" font-family="Inter, sans-serif" font-size="8" fill="#243247">· OpenSSL 3.5+ / wolfSSL / TEE</text>
  <text x="458" y="144" font-family="Inter, sans-serif" font-size="8" fill="#243247">· Acts as PQC proxy for Tier 1</text>
</svg>
"""


def svg_secure_boot() -> str:
    return """
<svg viewBox="0 0 660 154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quantum-safe dual-stage secure boot chain with anti-rollback">
  <defs>
    <marker id="arrBoot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1262C5"/>
    </marker>
  </defs>
  <!-- Stage 0 -->
  <rect x="8" y="14" width="142" height="92" rx="8" fill="#071B35"/>
  <text x="79" y="32" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.2" font-weight="700" fill="#8DE4FA">IMMUTABLE HARDWARE</text>
  <text x="79" y="49" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">Mask ROM + OTP</text>
  <text x="79" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#C7DEF5">SHA-256 hash of</text>
  <text x="79" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#C7DEF5">LMS (56 B) or ML-DSA</text>
  <text x="79" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#C7DEF5">root public key +</text>
  <text x="79" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#8DE4FA">key revocation fuses</text>

  <!-- Stage 1 -->
  <rect x="176" y="14" width="146" height="92" rx="8" fill="#F4F9FE" stroke="#1262C5" stroke-width="1.4"/>
  <text x="249" y="32" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.2" font-weight="700" fill="#1262C5">STAGE 1 BOOTLOADER</text>
  <text x="249" y="49" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35">PQC Verifier</text>
  <text x="249" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">Verifies firmware TLV</text>
  <text x="249" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">LMS / ML-DSA or hybrid</text>
  <text x="249" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">(ECDSA + PQC) signature</text>
  <text x="249" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1262C5" font-weight="600">before execution</text>

  <!-- Stage 2 -->
  <rect x="348" y="14" width="144" height="92" rx="8" fill="#FFFFFF" stroke="#13BCE5" stroke-width="1.4"/>
  <text x="420" y="32" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.2" font-weight="700" fill="#0B6A85">DUAL-BANK FLASH</text>
  <text x="420" y="49" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35">Slot A / Slot B</text>
  <rect x="360" y="58" width="56" height="36" rx="5" fill="#E8F8F0" stroke="#48A878" stroke-width="1"/>
  <text x="388" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#0E6942">Slot A</text>
  <text x="388" y="86" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#0E6942">Active v2.4</text>
  <rect x="424" y="58" width="56" height="36" rx="5" fill="#EDF7FD" stroke="#1262C5" stroke-width="1"/>
  <text x="452" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#0E4D9C">Slot B</text>
  <text x="452" y="86" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#0E4D9C">Stage v2.5</text>

  <!-- Stage 3 -->
  <rect x="518" y="14" width="134" height="92" rx="8" fill="#F8FBFF" stroke="#071B35" stroke-width="1.3"/>
  <text x="585" y="32" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.2" font-weight="700" fill="#071B35">SELF-TEST &amp; LOCK</text>
  <text x="585" y="49" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35">Commit / Revert</text>
  <text x="585" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">Confirm health + TLS</text>
  <text x="585" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">Advance NV counter</text>
  <text x="585" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">or auto-revert on</text>
  <text x="585" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#B84A00" font-weight="600">watchdog timeout</text>

  <!-- Arrows -->
  <g stroke="#1262C5" stroke-width="1.6" fill="none" marker-end="url(#arrBoot)">
    <line x1="150" y1="60" x2="172" y2="60"/>
    <line x1="322" y1="60" x2="344" y2="60"/>
    <line x1="492" y1="60" x2="514" y2="60"/>
  </g>

  <!-- Bottom HSM signing bar -->
  <rect x="8" y="117" width="644" height="30" rx="6" fill="#FFF9EE" stroke="#E5B96F" stroke-width="1.1"/>
  <text x="330" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.55" font-weight="600" fill="#7A4900">Build-Server HSM Rule: For stateful LMS/XMSS (SP 800-208), enforce single-use leaf state strictly inside a FIPS HSM; never clone signing keys across CI runners.</text>
</svg>
"""


def svg_flash_tlv() -> str:
    return """
<svg viewBox="0 0 660 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classical fixed buffer layout versus crypto-agile TLV flash image layout">
  <!-- Classical fragile row -->
  <text x="12" y="18" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#9A3412">FRAGILE CLASSICAL FIRMWARE HEADER (HARD-CODED OFFSETS)</text>
  <rect x="12" y="25" width="90" height="34" rx="5" fill="#F1F5F9" stroke="#94A3B8"/>
  <text x="57" y="45" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" fill="#334155">Magic + Ver</text>
  <rect x="104" y="25" width="95" height="34" rx="5" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.3"/>
  <text x="151.5" y="40" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#991B1B">sig[64] FIXED</text>
  <text x="151.5" y="52" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#991B1B">Overflows on PQC!</text>
  <rect x="201" y="25" width="360" height="34" rx="5" fill="#F8FAFC" stroke="#94A3B8"/>
  <text x="381" y="45" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" fill="#334155">Application Binary Payload (Start offset hard-coded at 0x0100)</text>
  <rect x="563" y="25" width="85" height="34" rx="5" fill="#FEF3C7" stroke="#D97706"/>
  <text x="605.5" y="45" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#92400E">No Padding</text>

  <!-- Crypto-agile TLV row -->
  <text x="12" y="84" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0E4D9C">CRYPTO-AGILE FIRMWARE IMAGE (PROTECTED HEADER + VARIABLE TLV TRAILER)</text>
  <rect x="12" y="92" width="82" height="40" rx="5" fill="#071B35"/>
  <text x="53" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.9" font-weight="700" fill="#FFFFFF">Img Header</text>
  <text x="53" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#8DE4FA">ImgLen + Flags</text>

  <rect x="96" y="92" width="224" height="40" rx="5" fill="#F4F9FE" stroke="#1262C5" stroke-width="1.2"/>
  <text x="208" y="109" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#071B35">Signed Application Firmware Image</text>
  <text x="208" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Aligned to Flash Erase Sector Boundary</text>

  <rect x="322" y="92" width="76" height="40" rx="5" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <text x="360" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.8" font-weight="700" fill="#0B6A85">TLV: SHA</text>
  <text x="360" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#2B3B52">SHA-256 / 384</text>

  <rect x="400" y="92" width="84" height="40" rx="5" fill="#E8F8F0" stroke="#2D936C" stroke-width="1.3"/>
  <text x="442" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.8" font-weight="700" fill="#0E6942">TLV: AlgID</text>
  <text x="442" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#0E6942">KeyHash + OID</text>

  <rect x="486" y="92" width="162" height="40" rx="5" fill="#1262C5"/>
  <text x="567" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#FFFFFF">TLV: PQC / Hybrid Sig</text>
  <text x="567" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#D4EAFF">Variable 1.5 KB to 4.6 KB + Reserve</text>
</svg>
"""


def svg_mtu_links() -> str:
    return """
<svg viewBox="0 0 660 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Constrained radio MTU versus hybrid TLS handshake payload and gateway termination">
  <defs>
    <marker id="arrM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1262C5"/>
    </marker>
  </defs>
  <!-- Left box: Low MTU sensor -->
  <rect x="10" y="16" width="152" height="126" rx="9" fill="#FFF9EE" stroke="#E0A54B" stroke-width="1.3"/>
  <text x="86" y="35" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#7A4900">CONSTRAINED NODE</text>
  <text x="86" y="51" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#3A2A0D">IEEE 802.15.4 / LoRaWAN</text>
  <rect x="24" y="61" width="124" height="24" rx="5" fill="#FFFFFF" stroke="#E0A54B"/>
  <text x="86" y="76" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#9A3412">MTU: 51 to 127 Bytes</text>
  <text x="86" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#3A2A0D">Avoid 2+ KB UDP</text>
  <text x="86" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#3A2A0D">fragmentation storms:</text>
  <text x="86" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#0E6942">Use AES-256 PSK / OSCORE</text>

  <!-- Center box: Edge Gateway -->
  <rect x="220" y="16" width="212" height="126" rx="9" fill="#071B35"/>
  <text x="326" y="36" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">EDGE GATEWAY / FIELD HUB</text>
  <text x="326" y="52" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C7DEF5">Tier 2/3 Ethernet, Wi-Fi, 5G/LTE</text>
  <rect x="236" y="62" width="180" height="26" rx="5" fill="#1262C5"/>
  <text x="326" y="78" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8.2" font-weight="700" fill="#FFFFFF">MTU: 1,500 B (TCP / TLS 1.3)</text>
  <text x="326" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#FFFFFF">Terminates Local PSK Mesh</text>
  <text x="326" y="117" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#8DE4FA">Establishes X25519MLKEM768</text>
  <text x="326" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C7DEF5">+ Session Ticket Resumption</text>

  <!-- Right box: Cloud Broker -->
  <rect x="490" y="16" width="160" height="126" rx="9" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <text x="570" y="35" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">CLOUD / FLEET BROKER</text>
  <text x="570" y="51" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#2B3B52">MQTT / HTTPS / OTA Server</text>
  <rect x="504" y="61" width="132" height="24" rx="5" fill="#FFFFFF" stroke="#1262C5"/>
  <text x="570" y="76" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#0E4D9C">Hybrid PQC mTLS</text>
  <text x="570" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">Protects WAN traffic</text>
  <text x="570" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#2B3B52">against Harvest Now,</text>
  <text x="570" y="127" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#1262C5">Decrypt Later capture</text>

  <!-- Link arrows -->
  <line x1="162" y1="78" x2="216" y2="78" stroke="#1262C5" stroke-width="1.8" marker-end="url(#arrM)"/>
  <text x="189" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" font-weight="700" fill="#7A4900">Short Hop</text>
  <text x="189" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#52647D">PSK / RPK</text>

  <line x1="432" y1="78" x2="486" y2="78" stroke="#1262C5" stroke-width="1.8" marker-end="url(#arrM)"/>
  <text x="459" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" font-weight="700" fill="#0E4D9C">WAN Link</text>
  <text x="459" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#52647D">~2.3 KB KEX</text>
</svg>
"""


def svg_silicon_offload() -> str:
    return """
<svg viewBox="0 0 660 154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Embedded SoC and PQC secure element hardware offload architecture">
  <defs>
    <marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1262C5"/>
    </marker>
  </defs>
  <!-- Host MCU -->
  <rect x="10" y="14" width="218" height="128" rx="9" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.4"/>
  <text x="119" y="33" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#071B35">HOST MICROCONTROLLER / SoC</text>
  <rect x="24" y="44" width="190" height="24" rx="5" fill="#FFFFFF" stroke="#C5D8EE"/>
  <text x="119" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="600" fill="#071B35">Application + RTOS + TLS/OTA Stack</text>
  <rect x="24" y="75" width="190" height="24" rx="5" fill="#1262C5"/>
  <text x="119" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">PSA Crypto / PKCS#11 Driver API</text>
  <rect x="24" y="106" width="190" height="24" rx="5" fill="#EDF7FD" stroke="#13BCE5"/>
  <text x="119" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#0B6A85">On-Die SHA-2/3 + DSP/MVE Assist</text>

  <!-- Bus -->
  <line x1="228" y1="87" x2="286" y2="87" stroke="#1262C5" stroke-width="2" marker-end="url(#arrS)"/>
  <text x="257" y="76" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" font-weight="700" fill="#0E4D9C">SPI / I2C</text>
  <text x="257" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#52647D">Encrypted Bus</text>

  <!-- Secure Element / Hardware RoT -->
  <rect x="292" y="14" width="358" height="128" rx="9" fill="#071B35"/>
  <text x="471" y="33" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#8DE4FA">HARDWARE ROOT OF TRUST / PQC SECURE ELEMENT / TPM</text>

  <rect x="308" y="45" width="156" height="40" rx="6" fill="#102E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="386" y="61" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#FFFFFF">NTT Polynomial Engine</text>
  <text x="386" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#BCEEFF">Accelerates ML-KEM &amp; ML-DSA</text>

  <rect x="478" y="45" width="156" height="40" rx="6" fill="#102E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="556" y="61" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#FFFFFF">Keccak / SHAKE Core</text>
  <text x="556" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#BCEEFF">Removes 50%+ hashing bottleneck</text>

  <rect x="308" y="93" width="156" height="38" rx="6" fill="#1262C5"/>
  <text x="386" y="109" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">SP 800-90B TRNG</text>
  <text x="386" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#DDF0FF">Online RCT &amp; APT health tests</text>

  <rect x="478" y="93" width="156" height="38" rx="6" fill="#102E57" stroke="#6BE2F7" stroke-width="1"/>
  <text x="556" y="109" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Tamper-Protected Keystore</text>
  <text x="556" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#BCEEFF">Private keys never leave silicon</text>
</svg>
"""


def svg_side_channel() -> str:
    return """
<svg viewBox="0 0 660 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Embedded PQC side-channel threat vectors and defense layers">
  <rect x="10" y="10" width="198" height="124" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="109" y="29" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#991B1B">PHYSICAL &amp; TIMING VECTORS</text>
  <text x="22" y="48" font-family="Inter, sans-serif" font-size="8" fill="#450A0A">1. Timing / Cache Leaks in C branches</text>
  <text x="22" y="64" font-family="Inter, sans-serif" font-size="8" fill="#450A0A">2. SPA / DPA Power Traces on NTT</text>
  <text x="22" y="80" font-family="Inter, sans-serif" font-size="8" fill="#450A0A">3. EM Probes during ML-DSA sampling</text>
  <text x="22" y="96" font-family="Inter, sans-serif" font-size="8" fill="#450A0A">4. Voltage / Clock Fault Glitching</text>
  <text x="22" y="112" font-family="Inter, sans-serif" font-size="8" fill="#450A0A">5. Compiler dead-store secret wipe</text>
  <text x="32" y="124" font-family="Inter, sans-serif" font-size="7.7" fill="#991B1B">removal (naive memset optimized out)</text>

  <!-- Center Shield -->
  <rect x="224" y="10" width="212" height="124" rx="8" fill="#071B35"/>
  <text x="330" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#8DE4FA">CORE PQC HOTSPOTS</text>
  <rect x="238" y="40" width="184" height="36" rx="5" fill="#102E57" stroke="#13BCE5"/>
  <text x="330" y="55" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#FFFFFF">NTT Butterfly Operations</text>
  <text x="330" y="68" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.6" fill="#BCEEFF">a' = a + w*b (mod q)</text>
  <rect x="238" y="84" width="184" height="38" rx="5" fill="#1262C5"/>
  <text x="330" y="99" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.3" font-weight="700" fill="#FFFFFF">Rejection Sampling &amp; Decap</text>
  <text x="330" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#E1F0FF">Implicit rejection in ML-KEM</text>

  <!-- Right Defenses -->
  <rect x="452" y="10" width="198" height="124" rx="8" fill="#E8F8F0" stroke="#2D936C" stroke-width="1.2"/>
  <text x="551" y="29" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0E6942">EMBEDDED COUNTERMEASURES</text>
  <text x="464" y="48" font-family="Inter, sans-serif" font-size="8" fill="#0A3A25">1. Branchless constant-time arithmetic</text>
  <text x="464" y="64" font-family="Inter, sans-serif" font-size="8" fill="#0A3A25">2. Boolean + arithmetic masking</text>
  <text x="464" y="80" font-family="Inter, sans-serif" font-size="8" fill="#0A3A25">3. Operation shuffling via TRNG</text>
  <text x="464" y="96" font-family="Inter, sans-serif" font-size="8" fill="#0A3A25">4. Redundant verify checks for FI</text>
  <text x="464" y="112" font-family="Inter, sans-serif" font-size="8" fill="#0A3A25">5. Explicit zeroize (explicit_bzero /</text>
  <text x="474" y="124" font-family="Inter, sans-serif" font-size="7.7" fill="#0E6942">volatile barrier) after key use</text>
</svg>
"""


def svg_psa_abstraction() -> str:
    return """
<svg viewBox="0 0 660 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crypto-agile PSA Crypto API abstraction architecture">
  <!-- App Layer -->
  <rect x="14" y="10" width="632" height="28" rx="6" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
  <text x="330" y="28" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">FIRMWARE APPLICATIONS: Secure Boot · OTA Updater · MQTT / CoAP · Telemetry Encryption</text>

  <!-- PSA API Layer -->
  <rect x="14" y="46" width="632" height="32" rx="6" fill="#071B35"/>
  <text x="330" y="66" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.8" font-weight="700" fill="#8DE4FA">UNIFIED CRYPTO ABSTRACTION LAYER (PSA CRYPTO API / ALGORITHM-AGILE HANDLES)</text>

  <!-- Pluggable Providers -->
  <rect x="14" y="86" width="150" height="48" rx="6" fill="#FFFFFF" stroke="#1262C5" stroke-width="1.2"/>
  <text x="89" y="104" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#071B35">Classical Provider</text>
  <text x="89" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">ECDSA P-256 · X25519</text>
  <text x="89" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AES-256-GCM · SHA-2</text>

  <rect x="174" y="86" width="150" height="48" rx="6" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
  <text x="249" y="104" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#0E4D9C">SW PQC Provider</text>
  <text x="249" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">wolfCrypt · pqm4 /</text>
  <text x="249" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#2B3B52">PQClean ML-KEM / DSA</text>

  <rect x="334" y="86" width="150" height="48" rx="6" fill="#F4F9FE" stroke="#1262C5" stroke-width="1.2"/>
  <text x="409" y="104" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#071B35">Hash-Based Verifier</text>
  <text x="409" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">LMS / HSS (SP 800-208)</text>
  <text x="409" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">SLH-DSA (FIPS 205)</text>

  <rect x="494" y="86" width="152" height="48" rx="6" fill="#E8F8F0" stroke="#2D936C" stroke-width="1.3"/>
  <text x="570" y="104" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.6" font-weight="700" fill="#0E6942">Hardware Offload</text>
  <text x="570" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#0A3A25">Secure Element / TPM</text>
  <text x="570" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#0A3A25">NTT + TRNG Drivers</text>
</svg>
"""


def svg_cicd_rollout() -> str:
    return """
<svg viewBox="0 0 660 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-gate CI/CD verification and canary OTA rollout pipeline">
  <defs>
    <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1262C5"/>
    </marker>
  </defs>
  <g font-family="Inter, sans-serif">
    <rect x="8" y="16" width="114" height="98" rx="8" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
    <rect x="8" y="16" width="114" height="24" rx="8" fill="#071B35"/>
    <rect x="8" y="28" width="114" height="12" fill="#071B35"/>
    <text x="65" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8DE4FA">GATE 1: CBOM</text>
    <text x="65" y="56" text-anchor="middle" font-size="7.8" fill="#243247">Generate CycloneDX</text>
    <text x="65" y="68" text-anchor="middle" font-size="7.8" fill="#243247">1.6 CBOM &amp; block</text>
    <text x="65" y="80" text-anchor="middle" font-size="7.8" fill="#243247">deprecated RNG /</text>
    <text x="65" y="92" text-anchor="middle" font-size="7.8" fill="#1262C5" font-weight="600">fixed-buffer traps</text>

    <rect x="140" y="16" width="114" height="98" rx="8" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
    <rect x="140" y="16" width="114" height="24" rx="8" fill="#1262C5"/>
    <rect x="140" y="28" width="114" height="12" fill="#1262C5"/>
    <text x="197" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#FFFFFF">GATE 2: KATs</text>
    <text x="197" y="56" text-anchor="middle" font-size="7.8" fill="#243247">Run NIST ACVP /</text>
    <text x="197" y="68" text-anchor="middle" font-size="7.8" fill="#243247">Known Answer Tests</text>
    <text x="197" y="80" text-anchor="middle" font-size="7.8" fill="#243247">&amp; interoperable</text>
    <text x="197" y="92" text-anchor="middle" font-size="7.8" fill="#1262C5" font-weight="600">hybrid TLS vectors</text>

    <rect x="272" y="16" width="114" height="98" rx="8" fill="#EDF7FD" stroke="#13BCE5" stroke-width="1.3"/>
    <rect x="272" y="16" width="114" height="24" rx="8" fill="#071B35"/>
    <rect x="272" y="28" width="114" height="12" fill="#071B35"/>
    <text x="329" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8DE4FA">GATE 3: HIL BENCH</text>
    <text x="329" y="56" text-anchor="middle" font-size="7.8" fill="#243247">Measure real MCU</text>
    <text x="329" y="68" text-anchor="middle" font-size="7.8" fill="#243247">stack high-water,</text>
    <text x="329" y="80" text-anchor="middle" font-size="7.8" fill="#243247">WCET, power &amp;</text>
    <text x="329" y="92" text-anchor="middle" font-size="7.8" fill="#0B6A85" font-weight="600">watchdog margins</text>

    <rect x="404" y="16" width="114" height="98" rx="8" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.2"/>
    <rect x="404" y="16" width="114" height="24" rx="8" fill="#1262C5"/>
    <rect x="404" y="28" width="114" height="12" fill="#1262C5"/>
    <text x="461" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#FFFFFF">GATE 4: CANARY</text>
    <text x="461" y="56" text-anchor="middle" font-size="7.8" fill="#243247">1% to 5% fleet ring</text>
    <text x="461" y="68" text-anchor="middle" font-size="7.8" fill="#243247">A/B OTA swap with</text>
    <text x="461" y="80" text-anchor="middle" font-size="7.8" fill="#243247">power-cut fault</text>
    <text x="461" y="92" text-anchor="middle" font-size="7.8" fill="#1262C5" font-weight="600">rollback drills</text>

    <rect x="536" y="16" width="116" height="98" rx="8" fill="#E8F8F0" stroke="#2D936C" stroke-width="1.3"/>
    <rect x="536" y="16" width="116" height="24" rx="8" fill="#0E6942"/>
    <rect x="536" y="28" width="116" height="12" fill="#0E6942"/>
    <text x="594" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#FFFFFF">GATE 5: FLEET GA</text>
    <text x="594" y="56" text-anchor="middle" font-size="7.8" fill="#0A3A25">Phased GA rollout,</text>
    <text x="594" y="68" text-anchor="middle" font-size="7.8" fill="#0A3A25">telemetry audit &amp;</text>
    <text x="594" y="80" text-anchor="middle" font-size="7.8" fill="#0A3A25">signed compliance</text>
    <text x="594" y="92" text-anchor="middle" font-size="7.8" fill="#0E6942" font-weight="600">evidence bundle</text>
  </g>
  <g stroke="#1262C5" stroke-width="1.6" marker-end="url(#arrC)">
    <line x1="122" y1="65" x2="136" y2="65"/>
    <line x1="254" y1="65" x2="268" y2="65"/>
    <line x1="386" y1="65" x2="400" y2="65"/>
    <line x1="518" y1="65" x2="532" y2="65"/>
  </g>
</svg>
"""


def svg_timeline_2026_2035() -> str:
    return """
<svg viewBox="0 0 660 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Embedded PQC standards and regulatory milestones from 2024 to 2035">
  <line x1="36" y1="62" x2="624" y2="62" stroke="#1262C5" stroke-width="3"/>
  <!-- 2024 -->
  <circle cx="56" cy="62" r="7" fill="#071B35"/>
  <text x="56" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Aug 2024</text>
  <text x="56" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">NIST Finalizes</text>
  <text x="56" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1262C5" font-weight="600">FIPS 203/204/205</text>

  <!-- 2026 -->
  <circle cx="176" cy="62" r="7" fill="#13BCE5" stroke="#071B35" stroke-width="2"/>
  <text x="176" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0B6A85">2026 (Now)</text>
  <text x="176" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">Firmware CBOMs,</text>
  <text x="176" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">Buffer Redesign &amp;</text>
  <text x="176" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#0B6A85" font-weight="600">ROM Agility Freeze</text>

  <!-- Jan 2027 -->
  <circle cx="300" cy="62" r="7" fill="#1262C5"/>
  <text x="300" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Jan 2027</text>
  <text x="300" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">CNSA 2.0 New NSS</text>
  <text x="300" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1262C5" font-weight="600">Firmware Signing</text>

  <!-- Dec 2027 -->
  <circle cx="424" cy="62" r="7" fill="#071B35"/>
  <text x="424" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Dec 2027</text>
  <text x="424" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">EU CRA Full</text>
  <text x="424" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">Applicability</text>
  <text x="424" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#071B35" font-weight="600">(Binding EU Law)</text>

  <!-- 2030 -->
  <circle cx="524" cy="62" r="7" fill="#1262C5"/>
  <text x="524" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2030</text>
  <text x="524" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">CNSA 2.0 Exclusive</text>
  <text x="524" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">Firmware Signing;</text>
  <text x="524" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1262C5" font-weight="600">NIST Draft Deprec.</text>

  <!-- 2035 -->
  <circle cx="608" cy="62" r="7" fill="#071B35"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2035</text>
  <text x="608" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">NIST IR 8547 /</text>
  <text x="608" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#2B3B52">UK NCSC Target</text>
  <text x="608" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#071B35" font-weight="600">Full PQC Cutoff</text>
</svg>
"""


def svg_quantzen_vrp() -> str:
    return """
<svg viewBox="0 0 660 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QuantZen Verify, Route, and Prove workflow for embedded engineering teams">
  <defs>
    <marker id="arrQ" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#13BCE5"/>
    </marker>
  </defs>
  <rect x="8" y="10" width="198" height="92" rx="9" fill="#071B35"/>
  <text x="107" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#8DE4FA">1. VERIFY (DISCOVER)</text>
  <text x="107" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#FFFFFF">6-language AST (incl. C/C++) +</text>
  <text x="107" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#FFFFFF">offline binary inspection +</text>
  <text x="107" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C7DEF5">CycloneDX 1.6 CBOM &amp; CWE-338</text>
  <text x="107" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#8DE4FA">Fixed-buffer friction scoring</text>

  <rect x="231" y="10" width="198" height="92" rx="9" fill="#1262C5"/>
  <text x="330" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">2. ROUTE (STAGE &amp; PLAN)</text>
  <text x="330" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#FFFFFF">Sandboxed OpenSSL 3.5+ hybrid</text>
  <text x="330" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#FFFFFF">PQC testing + human-approved</text>
  <text x="330" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E1F0FF">refactoring plans &amp; 2027+ RTOS</text>
  <text x="330" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#BCEEFF">Device Route sizing roadmap</text>

  <rect x="454" y="10" width="198" height="92" rx="9" fill="#F4F9FE" stroke="#1262C5" stroke-width="1.4"/>
  <text x="553" y="30" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35">3. PROVE (GOVERN)</text>
  <text x="553" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">Continuous SSRF-safe Red Agent</text>
  <text x="553" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">validation + Linux eBPF TLS</text>
  <text x="553" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">telemetry + SHA-256 hash-chained</text>
  <text x="553" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1262C5" font-weight="600">audit evidence packs</text>

  <line x1="206" y1="56" x2="227" y2="56" stroke="#13BCE5" stroke-width="2" marker-end="url(#arrQ)"/>
  <line x1="429" y1="56" x2="450" y2="56" stroke="#13BCE5" stroke-width="2" marker-end="url(#arrQ)"/>
</svg>
"""


def build_html() -> tuple[str, list[str]]:
    logo_qz = resize_png_b64(LOGO_QZ, 280)
    logo_qn = resize_png_b64(LOGO_QN, 400)
    b_iso9001 = resize_png_b64(BADGE_ISO9001, 220)
    b_iso27001 = resize_png_b64(BADGE_ISO27001, 220)
    b_dpiit = resize_png_b64(BADGE_DPIIT, 220)
    b_patent = resize_png_b64(BADGE_PATENT, 220)

    pages: list[str] = []

    # PAGE 1: COVER
    pages.append(
        f"""
<section class="page cover-page">
  <div class="top-accent"></div>
  <div class="cover-top">
    <div class="cover-logos-row">
      <img class="qz" src="{logo_qz}" alt="QuantZen Logo"/>
      <div class="vdiv"></div>
      <img class="qn" src="{logo_qn}" alt="QuantNexus Logo"/>
    </div>
    <div class="cover-series-pill">KNOWLEDGE WHITEPAPER SERIES &middot; NO. 004</div>
  </div>

  <div class="cover-bar"></div>
  <h1 class="cover-title">Adding Post-Quantum Cryptography to Firmware and Embedded Designs</h1>
  <p class="cover-sub">A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture</p>
  <p class="cover-desc">An open-access architectural handbook for embedded systems architects, firmware engineers, semiconductor product leads, and connected hardware security teams transitioning microcontrollers and edge devices to NIST-standardized post-quantum cryptography.</p>

  <div class="figure-wrap" style="margin-top:10px; padding:10px 10px 8px 10px;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: The five-layer embedded post-quantum design stack, anchoring immutable silicon roots of trust through fleet-wide signed OTA governance.</div>
  </div>

  <div class="cover-meta">
    <div>
      <div class="meta-lbl">Publisher</div>
      <div class="meta-val">QuantNexus Technology Private Limited</div>
    </div>
    <div>
      <div class="meta-lbl">Publication Date</div>
      <div class="meta-val">December 2026 &middot; Edition 1.0</div>
    </div>
    <div>
      <div class="meta-lbl">Official Website</div>
      <div class="meta-val">https://www.quantzenpqc.com/</div>
    </div>
  </div>

  <footer class="ftr">
    <span>QuantZen&trade; Educational Publication &middot; Open Access Engineering Edition</span>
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
            f"""
  <div class="kicker">Executive Summary</div>
  <h1 class="page-title">Why Adding PQC to Embedded Firmware Differs Fundamentally From Cloud Migration</h1>
  <div class="lead-bar">
    Enterprise cloud services can swap TLS libraries and allocate extra gigabytes of RAM in a single deployment window. Embedded devices ship into physical infrastructure for ten to twenty years with kilobytes of SRAM, immutable boot ROMs, and tight wireless packet budgets.
  </div>
  <p>
    With the publication of finalized post-quantum cryptography standards by the National Institute of Standards and Technology (NIST) in August 2024, specifically <strong>FIPS 203 (ML-KEM)</strong><a class="cite" href="#ref1">[1]</a>, <strong>FIPS 204 (ML-DSA)</strong><a class="cite" href="#ref2">[2]</a>, and <strong>FIPS 205 (SLH-DSA)</strong><a class="cite" href="#ref3">[3]</a> alongside <strong>NIST SP 800-208</strong> for stateful hash-based firmware signing<a class="cite" href="#ref4">[4]</a>, the question facing embedded product teams is no longer <em>which</em> standards will emerge. The engineering question is <em>how</em> to integrate substantially larger keys, signatures, and polynomial operations into resource-constrained microcontrollers without causing stack overflows, bricked field updates, or missed watchdog deadlines.
  </p>
  <p>
    Products designed and taped out between 2026 and 2028 will remain active well into the 2030s and 2040s. Because mask ROM bootloaders and printed circuit boards cannot be swapped remotely after shipment, architectural decisions made during hardware bring-up and firmware partitioning determine whether a fleet can adopt post-quantum protections smoothly over the air or must be physically recalled.
  </p>

  <div class="figure-wrap">
    {svg_exec_pillars()}
    <div class="fig-cap">Figure 2.1: Five sequential engineering pillars required to add post-quantum cryptography reliably into embedded firmware designs.</div>
  </div>

  <h2 class="sub">What This Engineering Guide Covers</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Algorithm &amp; Silicon Feasibility</div>
      <p>Compares exact byte sizes for ML-KEM, ML-DSA, SLH-DSA, and SP 800-208 LMS against classical ECC/RSA, mapping viable options across Tier 1 ultra-constrained MCUs, Tier 2 Cortex-M4/M33 RTOS chips, and Tier 3 edge SoCs.</p>
    </div>
    <div class="card">
      <div class="card-title">Bootloader &amp; Buffer Engineering</div>
      <p>Provides concrete designs for quantum-safe Secure Boot, TLV variable-length image trailers, dual-bank A/B flash expansion, static RTOS memory pools, and avoiding C fixed-buffer overflows.</p>
    </div>
    <div class="card">
      <div class="card-title">Constrained Links &amp; Hardware Offload</div>
      <p>Addresses 127-byte IEEE 802.15.4 and DTLS 1.3 fragmentation pitfalls, NTT and Keccak silicon acceleration, NIST SP 800-90B hardware TRNG health tests, and side-channel masking against power analysis.</p>
    </div>
    <div class="card">
      <div class="card-title">Toolchains, HIL Testing &amp; Compliance</div>
      <p>Evaluates wolfSSL, mbedTLS with PSA Crypto API, pqm4, and liboqs; defines a five-gate hardware-in-the-loop and canary OTA rollout model; and separates binding regulations from voluntary guidance.</p>
    </div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">Key Takeaway for Embedded Architects</div>
    <p>You do not need to replace every cryptographic primitive on day one. Start by auditing hidden cryptography, protecting immutable Secure Boot with hash-based or lattice verification headroom, and refactoring fixed C buffers into crypto-agile TLV and PSA Crypto abstractions.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - DISCOVERY & CBOM
    pages.append(
        page_chrome(
            "SECTION 01 · AUDIT &amp; DISCOVERY",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Start With Ground Truth</div>
  <h1 class="page-title">Auditing Embedded Cryptography Before Writing PQC Code</h1>
  <p>
    Most embedded PQC prototypes stall not because lattice mathematics is mysterious, but because teams lack a complete map of where classical cryptography hides across their firmware image. A modern connected device combines application C/C++ code, an RTOS networking stack, a bootloader, third-party middleware, and precompiled binary blobs from Wi-Fi, Bluetooth, or cellular module vendors.
  </p>
  <p>
    Before selecting PQC parameter sets or modifying flash partitions, engineering teams should assemble a machine-readable <strong>Cryptographic Bill of Materials (CBOM)</strong> using the <strong>CycloneDX 1.6</strong> specification<a class="cite" href="#ref12">[12]</a>. Unlike a standard Software Bill of Materials (SBOM), which records library names and versions, a firmware CBOM inventories every algorithm, key length, certificate store, random number generator, and fixed-size memory buffer inside the build.
  </p>

  <div class="figure-wrap">
    {svg_discovery_pipeline()}
    <div class="fig-cap">Figure 3.1: Multi-artifact discovery workflow transforming firmware source, compiled binaries, and linker maps into an actionable PQC migration queue.</div>
  </div>

  <h2 class="sub">Four Hidden Cryptographic Traps Inside Legacy Firmware</h2>
  <div class="grid-2">
    <div class="card-white">
      <div class="card-title">1. Hard-Coded Fixed Byte Buffers</div>
      <p>Embedded C code routinely declares stack arrays sized for classical algorithms such as <code class="inline">uint8_t sig[64]</code> for ECDSA P-256 or <code class="inline">uint8_t cert[1024]</code>. Substituting an ML-DSA-65 signature (3,309 bytes) silently truncates data or triggers stack corruption unless every caller is audited.</p>
    </div>
    <div class="card-white">
      <div class="card-title">2. Opaque Vendor Binary Blobs</div>
      <p>Radio co-processor firmware (<code class="inline">.a</code>, <code class="inline">.so</code>, <code class="inline">.bin</code>) and closed vendor SDKs frequently embed classical TLS stacks or RSA update verifiers outside the main application repo. Binary symbol and OID scanning is essential to surface these hidden dependencies.</p>
    </div>
    <div class="card-white">
      <div class="card-title">3. Weak Software PRNGs (CWE-338)</div>
      <p>Lattice key generation and signing rely on unpredictable entropy. Legacy firmware calling <code class="inline">rand()</code>, timer ticks, or unseeded PRNGs undermines post-quantum security immediately. Audits must trace every entropy call down to a hardware TRNG.</p>
    </div>
    <div class="card-white">
      <div class="card-title">4. Immutable Boot &amp; OTP Assumptions</div>
      <p>Review linker scripts (<code class="inline">.ld</code>) and silicon OTP fuse maps early. Verify remaining flash bytes inside the bootloader partition, check whether OTP slots store raw public keys or SHA-256 hashes, and confirm whether key-revocation fuses remain unblown.</p>
    </div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">Engineering Practice</div>
    <p>Treat the firmware CBOM and fixed-buffer friction register as build artifacts generated automatically in CI on every release tag, ensuring supplier SDK upgrades never reintroduce quantum-vulnerable primitives silently.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - ALGORITHM SELECTION
    pages.append(
        page_chrome(
            "SECTION 02 · ALGORITHM SELECTION",
            4,
            f"""
  <div class="kicker">Section 02 &middot; Verified NIST Specifications</div>
  <h1 class="page-title">Choosing the Right PQC Algorithms for Constrained Silicon</h1>
  <p>
    Post-quantum cryptography is not a single drop-in replacement for RSA or ECC. Different embedded subsystems have vastly different size, statefulness, and verification speed requirements. Selecting the wrong primitive can bloat flash consumption tenfold, whereas matching each task to the right standardized family keeps overhead manageable even on mid-range microcontrollers.
  </p>

  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Algorithm &amp; Standard</th>
        <th style="width:12%;">Role / Level</th>
        <th style="width:13%;">Public Key</th>
        <th style="width:14%;">Sig / Ciphertext</th>
        <th style="width:38%;">Embedded Engineering Fit</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ECDSA P-256 / ECDH</strong><br/><span class="pill-sm pill-amber">Classical Baseline</span></td>
        <td>Sig / KEX<br/>Classical</td>
        <td class="num">64 B</td>
        <td class="num">64 B</td>
        <td>Compact baseline, but vulnerable to Shor's algorithm on future cryptographically relevant quantum computers.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-512 / 768</strong><br/><span class="pill-sm pill-blue">NIST FIPS 203</span><a class="cite" href="#ref1">[1]</a></td>
        <td>KEM<br/>Level 1 / 3</td>
        <td class="num">800 B /<br/>1,184 B</td>
        <td class="num">768 B /<br/>1,088 B</td>
        <td>Primary choice for hybrid TLS 1.3 and key establishment. Fast polynomial operations; ML-KEM-768 is the IETF hybrid default.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024</strong><br/><span class="pill-sm pill-blue">NIST FIPS 203</span><a class="cite" href="#ref1">[1]</a></td>
        <td>KEM<br/>Level 5</td>
        <td class="num">1,568 B</td>
        <td class="num">1,568 B</td>
        <td>High-assurance and CNSA 2.0 target for long-lived gateways, industrial controllers, and national security hardware.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-44 / 65 / 87</strong><br/><span class="pill-sm pill-blue">NIST FIPS 204</span><a class="cite" href="#ref2">[2]</a></td>
        <td>Stateless Sig<br/>Lvl 2 / 3 / 5</td>
        <td class="num">1,312 / 1,952 /<br/>2,592 B</td>
        <td class="num">2,420 / 3,309 /<br/>4,627 B</td>
        <td>General-purpose stateless signatures for device identity certs, OTA packages, and mutual TLS on Tier 2/3 devices.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s / 128f</strong><br/><span class="pill-sm pill-cyan">NIST FIPS 205</span><a class="cite" href="#ref3">[3]</a></td>
        <td>Stateless Hash<br/>Level 1</td>
        <td class="num">32 B</td>
        <td class="num">7,856 B /<br/>17,088 B</td>
        <td>Conservative hash-only backup with tiny 32 B public key, but large signatures and slow signing limit general IoT use.</td>
      </tr>
      <tr>
        <td><strong>LMS-SHA256-M32</strong><br/><span class="pill-sm pill-navy">SP 800-208</span><a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a></td>
        <td>Stateful Hash<br/>H10 / H15 (W8)</td>
        <td class="num">56 B</td>
        <td class="num">1,452 B /<br/>1,612 B</td>
        <td>Ideal for constrained Secure Boot verification: tiny 56 B public key, simple SHA-256 code, CNSA 2.0 firmware choice. Requires HSM state control during signing.</td>
      </tr>
    </tbody>
  </table>

  <div class="figure-wrap">
    {svg_size_bars()}
    <div class="fig-cap">Figure 4.1: Exact specification payload sizes from NIST FIPS 203, FIPS 204, and RFC 8554 / SP 800-208 (LMS with Winternitz w=8), illustrating why firmware headers and TLS buffers must scale beyond classical sizes.</div>
  </div>

  <div class="warn-box">
    <div class="warn-lbl">Standards Status Note: NIST FIPS 206 (FN-DSA / Falcon)</div>
    <p><strong>FN-DSA (derived from Falcon)</strong> promises smaller combined public-key and signature footprints than ML-DSA, making it attractive for constrained links. However, as of late 2026, NIST has been refining fixed-point arithmetic specifications to eliminate floating-point implementation divergence across silicon architectures. Embedded teams may benchmark provisional implementations (such as native wolfCrypt Falcon) in labs, but should <strong>not lock draft FIPS 206 formats into immutable mask ROM</strong> until NIST publishes the final standard.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - HARDWARE TIERS & MEMORY BUDGETS
    pages.append(
        page_chrome(
            "SECTION 03 · SILICON &amp; MEMORY BUDGETS",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Hardware Feasibility Engineering</div>
  <h1 class="page-title">Classifying MCU Tiers &amp; Managing Embedded Memory Budgets</h1>
  <p>
    A common misconception is that post-quantum cryptography requires gigahertz application processors. In practice, algorithmic feasibility depends on matching the right implementation profile to the microcontroller's SRAM ceiling, flash partition size, and instruction set extensions. Rather than applying one monolithic policy across an entire product catalog, divide hardware fleets into three engineering tiers.
  </p>

  <div class="figure-wrap">
    {svg_mcu_tiers()}
    <div class="fig-cap">Figure 5.1: Embedded hardware tier classification aligning available silicon resources with practical, deployable post-quantum architectures.</div>
  </div>

  <h2 class="sub">Lessons From pqm4 Benchmarking on ARM Cortex-M4</h2>
  <p>
    The open-source <strong>pqm4</strong> benchmarking framework<a class="cite" href="#ref6">[6]</a> has established rigorous reference measurements for NIST PQC schemes on 32-bit ARM Cortex-M4 microcontrollers (such as STM32F4 and STM32L4 families implementing ARMv7E-M). Its findings reveal two critical engineering realities for firmware teams:
  </p>
  <ul class="clean-list">
    <li><strong>Naive Reference C Overflows MCU Stacks:</strong> Clean portable C reference code for lattice operations often allocates full polynomial matrices simultaneously on the stack, consuming tens of kilobytes of RAM. On an RTOS thread with a 4 KB or 8 KB task stack, unoptimized PQC immediately triggers a hard fault.</li>
    <li><strong>Stack-Optimized Assembly Fits Tight SRAM:</strong> Using streaming polynomial evaluation, rolling buffers, and Thumb-2 single-cycle DSP instructions (the <code class="inline">m4fstack</code> and <code class="inline">m4fspeed</code> strategies in pqm4), stack footprints drop dramatically to roughly <strong>2 KB to 4 KB for ML-KEM</strong> and <strong>roughly 2.7 KB to 8 KB for ML-DSA</strong> depending on parameter set and optimization mode<a class="cite" href="#ref6">[6]</a>.</li>
  </ul>

  <div class="grid-2">
    <div class="card">
      <div class="card-title">Flash &amp; Code Size Budgeting</div>
      <p>Plan 12 KB to 35 KB of flash code space for assembly-optimized ML-KEM and ML-DSA software routines (or under 8 KB for SHA-256-backed LMS verification alone), plus 8 KB to 16 KB of flash storage headroom across dual A/B slots for PQC signatures and hybrid certificate chains.</p>
    </div>
    <div class="card">
      <div class="card-title">Symmetric Cryptography Stays Strong</div>
      <p>Grover's quantum search algorithm provides at most a quadratic speedup against symmetric ciphers and hashes. Upgrading <strong>AES-128 to AES-256</strong> and <strong>SHA-256 to SHA-384/SHA-512</strong> protects Tier 1 sensors cheaply using existing hardware AES blocks without lattice overhead.</p>
    </div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">Engineering Rule of Thumb</div>
    <p>Never estimate embedded PQC RAM from desktop OpenSSL profiles. Always select stack-minimized (<code class="inline">m4fstack</code>-style) streaming implementations and verify actual stack high-water marks on target silicon before finalizing BOM part numbers.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - QUANTUM-SAFE SECURE BOOT
    pages.append(
        page_chrome(
            "SECTION 04 · SECURE BOOT &amp; SIGNING",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Priority Number One</div>
  <h1 class="page-title">Designing Quantum-Safe Secure Boot &amp; Firmware Signing</h1>
  <p>
    If an engineering team can prioritize only one embedded subsystem for immediate post-quantum migration, it must be <strong>Secure Boot and firmware update signing</strong>. Transport sessions can be patched later via OTA software updates, but if a device's immutable Boot ROM trusts only a quantum-vulnerable RSA or ECDSA public key, a future quantum adversary could forge malicious firmware updates that the device permanently accepts as authentic.
  </p>

  <div class="figure-wrap">
    {svg_secure_boot()}
    <div class="fig-cap">Figure 6.1: Quantum-safe dual-stage Secure Boot architecture combining OTP root key hashes, PQC signature verification, dual-bank A/B slots, and watchdog rollback.</div>
  </div>

  <h2 class="sub">Choosing Between LMS (SP 800-208) and ML-DSA (FIPS 204) for Bootloaders</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Stateful Hash-Based: LMS / HSS (SP 800-208)</div>
      <p><strong>Strengths:</strong> Tiny 56-byte public key fits existing OTP fuse arrays; verification uses only SHA-256 (already present in almost every Boot ROM), yielding tiny code size (&lt; 6 KB) and minimal RAM. Mandated by NSA CNSA 2.0 for national security firmware signing<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref10">[10]</a>.<br/>
      <strong>Trade-off:</strong> Build-server signing is stateful; reusing a one-time leaf index compromises security.</p>
    </div>
    <div class="card">
      <div class="card-title">Stateless Lattice: ML-DSA-44 / 65 (FIPS 204)</div>
      <p><strong>Strengths:</strong> Completely stateless signing fits distributed CI/CD signing pipelines without Merkle-tree index tracking; fast verification on Tier 2/3 MCUs; clean alignment with FIPS 204 X.509 device identities<a class="cite" href="#ref2">[2]</a>.<br/>
      <strong>Trade-off:</strong> Larger public key (1,312 to 1,952 B) and signature (2,420 to 3,309 B); store only the 32-byte SHA-256 hash of the public key in OTP fuses.</p>
    </div>
  </div>

  <h2 class="sub">Bootloader Implementation Patterns (MCUboot &amp; wolfBoot)</h2>
  <p>
    Open-source bootloaders differ in current PQC maturity. <strong>wolfBoot</strong> ships native verification support for LMS/HSS, XMSS, and ML-DSA out of the box, making it immediately usable for constrained MCUs targeting CNSA 2.0 or FIPS 204 compliance. Upstream <strong>MCUboot</strong><a class="cite" href="#ref7">[7]</a> natively validates classical ECDSA/RSA/Ed25519 via TLV trailers and modular crypto backends; teams standardizing on MCUboot (for example within Zephyr or Nordic nRF Connect SDK) should architect dual-signature TLV slots early, track upstream PQC PR integration, or plug in a verified PSA/wolfCrypt backend for Stage 1 verification.
  </p>

  <div class="warn-box">
    <div class="warn-lbl">Critical Anti-Footgun Warning: Store Public Key Hashes, Never Raw Keys, in OTP</div>
    <p>Burning a raw 1,952-byte ML-DSA-65 key into silicon One-Time Programmable (OTP) fuses wastes scarce eFuse bits. Instead, burn the <strong>32-byte SHA-256 digest</strong> of the root key (plus 2 to 4 backup key slots and revocation fuse bits), and ship the full public key inside the signed image header. Verify <code class="inline">SHA256(header.pk) == OTP_HASH</code> first, then verify the PQC signature over the firmware digest.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - BUFFERS, DATA STRUCTURES & FLASH LAYOUTS
    pages.append(
        page_chrome(
            "SECTION 05 · BUFFERS &amp; FLASH LAYOUT",
            7,
            f"""
  <div class="kicker">Section 05 &middot; Embedded C Engineering Patterns</div>
  <h1 class="page-title">Re-Architecting Data Structures, Buffers &amp; Flash Partitions</h1>
  <p>
    Adding post-quantum cryptography safely to an existing firmware codebase requires eliminating implicit classical size assumptions across storage formats, IPC messages, and RTOS memory allocators. In field-deployed devices, an unguarded buffer overflow during an OTA certificate update is often far more immediately disruptive than any theoretical cryptographic attack.
  </p>

  <div class="figure-wrap">
    {svg_flash_tlv()}
    <div class="fig-cap">Figure 7.1: Replacing rigid fixed-offset firmware headers with length-prefixed TLV trailers enables zero-brick transitions from ECDSA to hybrid or pure PQC signatures.</div>
  </div>

  <h2 class="sub">Crypto-Agile C Struct &amp; Static Memory Pool Pattern</h2>
  <p>
    Avoid dynamic heap allocation (<code class="inline">malloc</code>/<code class="inline">free</code>) for multi-kilobyte PQC keys and scratchpads inside long-running RTOS firmware; heap fragmentation after months of uptime causes unpredictable TLS handshake failures. Instead, reserve a dedicated compile-time static crypto scratchpad union sized for the largest planned PQC algorithm and serialize wire/flash structures using Type-Length-Value (TLV) or CBOR framing:
  </p>

  <div class="code-block"><span class="code-cm">/* Crypto-agile firmware signature envelope (TLV-backed, no hardcoded 64-byte assumption) */</span>
<span class="code-kw">typedef enum</span> {{ ALG_ECDSA_P256 = <span class="code-num">0x01</span>, ALG_LMS_H15_W8 = <span class="code-num">0x10</span>, ALG_ML_DSA_65 = <span class="code-num">0x21</span> }} <span class="code-ty">fw_alg_id_t</span>;

<span class="code-kw">typedef struct</span> {{
    <span class="code-ty">uint16_t</span> alg_id;          <span class="code-cm">/* Explicit algorithm identifier (OID / registry ID)   */</span>
    <span class="code-ty">uint16_t</span> sig_len;         <span class="code-cm">/* Runtime length: 64 B, 1612 B, or 3309 B           */</span>
    <span class="code-ty">uint8_t</span>  key_hash[<span class="code-num">32</span>];    <span class="code-cm">/* SHA-256 digest matching OTP root or rotating cert  */</span>
    <span class="code-ty">uint8_t</span>  sig_bytes[];     <span class="code-cm">/* Flexible array validated against MAX_PQC_SIG_LEN   */</span>
}} <span class="code-ty">fw_sig_tlv_t</span>;</div>

  <div class="grid-2">
    <div class="card">
      <div class="card-title">Flash Partition Sizing Checklist</div>
      <p>Allocate at least <strong>+16 KB to +32 KB</strong> inside the bootloader partition for PQC verification code, and reserve <strong>+8 KB per A/B image slot</strong> for protected TLV trailers carrying dual classical + PQC signatures and optional public keys. Keep all partition boundaries aligned to the flash controller's erase-sector size (typically 4 KB or 64 KB).</p>
    </div>
    <div class="card">
      <div class="card-title">RTOS Task Stack &amp; Scratchpad Isolation</div>
      <p>Isolate PQC handshakes and signature verification inside a dedicated crypto worker task with an explicit stack guard page (MPU region) and shared static working buffer. This prevents every application thread from duplicating 6 KB to 8 KB of idle stack margin.</p>
    </div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">Design Principle</div>
    <p>Never couple flash offsets or wire protocols to a single signature byte length. Validating <code class="inline">tlv.len &lt;= sizeof(static_pool)</code> before copying eliminates overflow classes while keeping firmware agile for future parameter upgrades.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - CONSTRAINED NETWORK LINKS
    pages.append(
        page_chrome(
            "SECTION 06 · CONSTRAINED NETWORK LINKS",
            8,
            f"""
  <div class="kicker">Section 06 &middot; Transport &amp; RF Engineering</div>
  <h1 class="page-title">Securing Constrained Links: Hybrid TLS 1.3, DTLS 1.3 &amp; Low-MTU Radios</h1>
  <p>
    Transport confidentiality is the primary target of <strong>Harvest Now, Decrypt Later (HNDL)</strong> adversaries recording encrypted telemetry today for future decryption. On Ethernet, Wi-Fi, and 5G/LTE links with 1,500-byte MTUs, the IETF-standardized hybrid key exchange <strong>X25519MLKEM768</strong><a class="cite" href="#ref8">[8]</a> adds roughly 1,184 bytes to ClientHello and 1,088 bytes to ServerHello, fitting cleanly across two TCP segments with negligible latency impact.
  </p>
  <p>
    On low-power wireless embedded networks, however, naive hybrid handshakes trigger severe packet-loss cascades. An <strong>IEEE 802.15.4</strong> frame carries a maximum physical payload of only <strong>127 bytes</strong>, and LoRaWAN payloads can drop as low as 51 bytes at long range. Pushing a 2.3 KB hybrid key share plus a 5 KB ML-DSA certificate chain over <strong>DTLS 1.3 (RFC 9147)</strong><a class="cite" href="#ref8">[8]</a> fragments a single handshake into dozens of 6LoWPAN/UDP datagrams; dropping a single fragment forces full retransmission and drains coin-cell batteries.
  </p>

  <div class="figure-wrap">
    {svg_mtu_links()}
    <div class="fig-cap">Figure 8.1: Architectural split between short-hop constrained wireless meshes (AES-256 PSK / OSCORE) and WAN uplinks protected with hybrid X25519MLKEM768 TLS 1.3.</div>
  </div>

  <h2 class="sub">Four Engineering Mitigations for Low-MTU &amp; Battery-Powered Links</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. External PSKs &amp; Session Resumption</div>
      <p>Use DTLS 1.3 / TLS 1.3 <strong>Pre-Shared Keys (PSKs)</strong> or session tickets after initial commissioning. A 256-bit symmetric PSK offers strong post-quantum confidentiality with zero multi-kilobyte asymmetric key shares per wake-up cycle.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Raw Public Keys (RPK) &amp; Compact Certs</div>
      <p>Replace verbose multi-level X.509 PEM certificate chains with RFC 7250 Raw Public Keys, CBOR-encoded C509 certificates, or TLS certificate compression (RFC 8879) to cut handshake transmission bytes by 40% to 75%.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Gateway PQC Termination for Tier 1</div>
      <p>Let battery-powered sub-GHz or BLE leaf sensors speak lightweight AES-256-GCM / OSCORE to a mains-powered Tier 3 edge gateway, which terminates local traffic and tunnels telemetry over hybrid X25519MLKEM768 mTLS to the cloud.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Staggered Re-Keying &amp; MTU Tuning</div>
      <p>Configure DTLS retransmission timers for realistic RF round-trip times, avoid simultaneous fleet-wide certificate renewals ("thundering herd"), and size DTLS reassembly buffers explicitly so malformed fragments cannot exhaust RAM.</p>
    </div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">RF Budget Insight</div>
    <p>Protect long-haul WAN backhauls with hybrid X25519MLKEM768 immediately, while using 256-bit symmetric PSK resumption and RPKs on 127-byte radio hops to preserve battery life and handshake reliability.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - HARDWARE ROOTS OF TRUST & ACCELERATORS
    pages.append(
        page_chrome(
            "SECTION 07 · SILICON &amp; HARDWARE OFFLOAD",
            9,
            f"""
  <div class="kicker">Section 07 &middot; Hardware Roots of Trust</div>
  <h1 class="page-title">Secure Elements, TPMs, PQC Accelerators &amp; Hardware Entropy</h1>
  <p>
    Software-only PQC libraries make immediate migration possible on existing Tier 2 and Tier 3 boards. Yet for next-generation silicon selections (2026 to 2029 hardware refreshes), evaluating on-die accelerators, PQC-ready Secure Elements, and certified entropy hardware dramatically lowers power consumption, strengthens key isolation, and simplifies FIPS 140-3 validation.
  </p>

  <div class="figure-wrap">
    {svg_silicon_offload()}
    <div class="fig-cap">Figure 9.1: Separation of duties between the host MCU software stack and a tamper-resistant hardware Root of Trust providing NTT/Keccak acceleration and SP 800-90B entropy.</div>
  </div>

  <h2 class="sub">Two Silicon Accelerators That Deliver the Largest PQC Speedup</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Keccak / SHAKE (SHA-3) Hardware Engines</div>
      <p>Profiling of ML-KEM, ML-DSA, and SLH-DSA consistently shows that symmetric matrix expansion and hashing via <strong>SHAKE128 / SHAKE256</strong> consume 50% to 75% of total software CPU cycles. Even a modest on-die Keccak accelerator speeds up all three finalized NIST PQC families simultaneously without dedicated lattice gates.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Number Theoretic Transform (NTT) Units</div>
      <p>Polynomial multiplication in ML-KEM and ML-DSA relies on the <strong>Number Theoretic Transform (NTT)</strong>. Hardware NTT coprocessors (or ARM Cortex-M55 Helium MVE / RISC-V vector extensions) collapse lattice signing and decapsulation latencies from milliseconds to microseconds while reducing dynamic energy per handshake.</p>
    </div>
  </div>

  <h2 class="sub">Entropy Engineering Under NIST SP 800-90B</h2>
  <p>
    Lattice key generation and masked signing require high-quality physical randomness. Under <strong>NIST SP 800-90B</strong><a class="cite" href="#ref9">[9]</a>, an embedded True Random Number Generator (TRNG) based on thermal noise or ring oscillators must be paired with continuous online health checks before feeding a Deterministic Random Bit Generator (DRBG):
  </p>
  <ul class="clean-list">
    <li><strong>Repetition Count Test (RCT):</strong> Detects catastrophic stuck-at failures where the physical noise source outputs identical values consecutively (for example due to voltage starvation or freezing).</li>
    <li><strong>Adaptive Proportion Test (APT):</strong> Detects gradual bias drift caused by thermal stress, aging, or active electromagnetic fault injection, halting key generation before biased nonces leak private lattice keys.</li>
  </ul>

  <div class="takeaway">
    <div class="takeaway-lbl">Hardware Selection Guidance</div>
    <p>When selecting MCUs or companion Secure Elements in 2026 for 10-year product lines, prioritize silicon featuring hardware SHA-3/SHAKE acceleration, a documented SP 800-90B TRNG, and a vendor roadmap for PQC-capable key storage or firmware-updatable crypto engines.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - SIDE-CHANNEL RESISTANCE
    pages.append(
        page_chrome(
            "SECTION 08 · SIDE-CHANNEL SECURITY",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Physical Security Engineering</div>
  <h1 class="page-title">Side-Channel Resistance &amp; Implementation Pitfalls in Embedded C</h1>
  <p>
    Post-quantum algorithms resist mathematical attacks from quantum computers, but an embedded microcontroller deployed in a utility cabinet, vehicle, or factory floor operates inside an adversary's physical reach. With an inexpensive oscilloscope or near-field electromagnetic probe, an attacker can measure tiny power or timing variations during signing or decapsulation and recover secret lattice keys without ever breaking the underlying math.
  </p>

  <div class="figure-wrap">
    {svg_side_channel()}
    <div class="fig-cap">Figure 10.1: Physical side-channel attack vectors targeting embedded lattice implementations and the layered software/hardware defenses required to neutralize them.</div>
  </div>

  <h2 class="sub">Five Common Embedded C Pitfalls That Break PQC Security</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Implementation Pitfall</th>
        <th style="width:36%;">Why It Fails on Embedded Silicon</th>
        <th style="width:40%;">Verified Engineering Mitigation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Secret-Dependent Branches &amp; Divides</strong></td>
        <td>Variable-cycle <code class="inline">if</code> branches or hardware <code class="inline">UDIV/SDIV</code> instructions on secret coefficients leak bit values via execution timing.</td>
        <td>Use constant-time Barrett/Montgomery modular reduction and bitwise masking (<code class="inline">cmov</code>); verify compiled assembly, not just C source.</td>
      </tr>
      <tr>
        <td><strong>Unmasked NTT Butterfly Arithmetic</strong></td>
        <td>Intermediate values in <code class="inline">a' = a + w*b mod q</code> correlate directly with secret key shares in Differential Power Analysis (DPA) traces.</td>
        <td>Apply TRNG-seeded arithmetic/Boolean masking and randomized operation shuffling for long-term private keys on exposed devices.</td>
      </tr>
      <tr>
        <td><strong>Compiler Eliminating Secret Zeroization</strong></td>
        <td>Optimizing compilers (<code class="inline">-O2/-O3</code>) strip trailing <code class="inline">memset(sk, 0, n)</code> calls as dead stores, leaving secret polynomials in SRAM.</td>
        <td>Call <code class="inline">mbedtls_platform_zeroize()</code>, <code class="inline">wc_ForceZero()</code>, or a volatile memory barrier before returning from every crypto routine.</td>
      </tr>
      <tr>
        <td><strong>Broken ML-KEM Implicit Rejection</strong></td>
        <td>Returning an early error code on malformed ciphertext creates a decryption oracle that extracts the ML-KEM secret key in thousands of queries.</td>
        <td>Strictly implement FIPS 203 constant-time re-encryption and implicit pseudorandom shared-secret derivation on decapsulation mismatch.</td>
      </tr>
      <tr>
        <td><strong>Single-Check Boot Verification (Fault Injection)</strong></td>
        <td>A timed voltage or clock glitch skips a single <code class="inline">if (verify() == 0)</code> branch, booting unsigned malicious firmware.</td>
        <td>Use hardened non-trivial boolean return constants (e.g., <code class="inline">0xA5C35A3C</code>), redundant double-checks, and random boot jitter.</td>
      </tr>
    </tbody>
  </table>

  <div class="takeaway">
    <div class="takeaway-lbl">Practical Rule</div>
    <p>Never roll custom lattice arithmetic from academic papers for production firmware. Adopt audited constant-time libraries, inspect compiler output at target optimization flags, and apply full masking wherever physical attacker access is in scope.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - TOOLCHAINS & PSA CRYPTO
    pages.append(
        page_chrome(
            "SECTION 09 · LIBRARIES &amp; ABSTRACTION",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Toolchain Integration</div>
  <h1 class="page-title">Integrating PQC Libraries &amp; Crypto Abstraction Layers</h1>
  <p>
    Hard-wiring vendor-specific or algorithm-specific function calls throughout application code creates brittle firmware that is expensive to maintain whenever standards evolve (such as transitioning from hybrid TLS to pure PQC or adopting future FIPS 206 profiles). Separating application logic from cryptographic backends through a clean abstraction layer such as the <strong>Arm / GlobalPlatform PSA Crypto API</strong><a class="cite" href="#ref7">[7]</a> turns future algorithm swaps into build-time or policy-driven updates.
  </p>

  <div class="figure-wrap">
    {svg_psa_abstraction()}
    <div class="fig-cap">Figure 11.1: Algorithm-agile embedded software architecture using PSA Crypto API handles to decouple firmware services from pluggable software and silicon providers.</div>
  </div>

  <h2 class="sub">Evaluating Production Embedded PQC Libraries &amp; Toolchains</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:20%;">Library / Stack</th>
        <th style="width:16%;">Target Tiers</th>
        <th style="width:26%;">PQC Standards Supported</th>
        <th style="width:38%;">Embedded Engineering Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>wolfSSL / wolfCrypt / wolfBoot</strong></td>
        <td>Tier 2 &amp; Tier 3<br/>(RTOS / Bare-metal)</td>
        <td>ML-KEM, ML-DSA, LMS/HSS, XMSS, SLH-DSA; experimental Falcon</td>
        <td>Mature native C/assembly embedded implementations, FIPS 140-3 readiness paths, verify-only build macros, and PQC-capable bootloader.</td>
      </tr>
      <tr>
        <td><strong>mbedTLS + PSA Crypto API</strong></td>
        <td>Tier 2 &amp; Tier 3<br/>(Zephyr / FreeRTOS)</td>
        <td>PSA Crypto driver interface enabling pluggable ML-KEM / ML-DSA providers</td>
        <td>Standard abstraction across Arm Cortex-M / TF-M ecosystems; cleanly routes calls between software backends and hardware Secure Elements.</td>
      </tr>
      <tr>
        <td><strong>pqm4 &amp; PQClean</strong><a class="cite" href="#ref6">[6]</a></td>
        <td>Tier 2<br/>(Cortex-M4 / M33)</td>
        <td>ML-KEM, ML-DSA, SLH-DSA reference &amp; ARMv7E-M assembly</td>
        <td>Gold-standard academic/engineering reference for cycle and stack optimization; integrate into hardened commercial or audited wrappers.</td>
      </tr>
      <tr>
        <td><strong>OpenSSL 3.5+ / liboqs</strong></td>
        <td>Tier 3<br/>(Embedded Linux)</td>
        <td>Native FIPS 203, 204, 205 + X25519MLKEM768 TLS 1.3</td>
        <td>Ideal for Yocto/Buildroot gateways, telecom edge nodes, and industrial Linux controllers; too heavy for bare-metal MCUs.</td>
      </tr>
      <tr>
        <td><strong>Silicon Vendor PQC SDKs</strong></td>
        <td>Tier 2 &amp; Tier 3<br/>(NXP, ST, Infineon, TI)</td>
        <td>Hardware-accelerated SHAKE / NTT + LMS / ML-DSA boot libraries</td>
        <td>Best performance and power profile on target silicon; wrap behind PSA Crypto / PKCS#11 to avoid single-vendor lock-in across product lines.</td>
      </tr>
    </tbody>
  </table>

  <div class="takeaway">
    <div class="takeaway-lbl">Architecture Decision</div>
    <p>Keep <code class="inline">PSA_KEY_USAGE_*</code> and opaque key handles in application code so that migrating a private key from MCU flash into an external PQC Secure Element requires swapping only the PSA driver, not rewriting MQTT or OTA logic.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - TESTING, HIL & SAFE ROLLOUT
    pages.append(
        page_chrome(
            "SECTION 10 · VERIFICATION &amp; OTA ROLLOUT",
            12,
            f"""
  <div class="kicker">Section 10 &middot; Zero-Brick Deployment Discipline</div>
  <h1 class="page-title">Testing, Benchmarking &amp; Safe Field Rollout of PQC Firmware</h1>
  <p>
    Unit tests running on an x86 developer laptop cannot detect an ARM Cortex-M4 stack overflow, an expired hardware watchdog timer during a slow handshake, or a flash wear-leveling failure during a dual-bank swap. Production embedded PQC migration requires deterministic verification across five automated release gates before broad fleet deployment.
  </p>

  <div class="figure-wrap">
    {svg_cicd_rollout()}
    <div class="fig-cap">Figure 12.1: Five-gate embedded PQC verification pipeline connecting CI/CD CBOM checks and hardware-in-the-loop profiling to staged canary OTA deployment.</div>
  </div>

  <h2 class="sub">Hardware-in-the-Loop (HIL) Metrics Every Firmware Team Must Measure</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Stack High-Water Mark &amp; Heap Delta</div>
      <p>Paint RTOS task stacks with sentinel bytes (e.g., <code class="inline">0xA5</code>) and run worst-case hybrid TLS handshakes plus ML-DSA verification on real boards. Enforce at least <strong>25% unused stack margin</strong> under simultaneous interrupt nesting.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Worst-Case Execution Time (WCET)</div>
      <p>Measure boot verification latency and ML-DSA signing variance (rejection sampling loops can occasionally take 3x to 5x the median time). Verify that worst-case timing never starves safety loops or trips hardware watchdogs.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Power-Cut &amp; Rollback Fault Drills</div>
      <p>Cut board power randomly at 10%, 50%, and 95% of an OTA image write and during Slot A/B swap metadata commits. Confirm the bootloader reliably falls back to the last verified slot without bricking the unit.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Interop &amp; CAVP / FIPS 140-3 Prep</div>
      <p>Validate hybrid <code class="inline">X25519MLKEM768</code> handshakes against live staging brokers (OpenSSL 3.5+, cloud IoT gateways) and run NIST ACVP test vectors early if your product requires FIPS 140-3 / CMVP certification.</p>
    </div>
  </div>

  <h2 class="sub">Staged Canary Field Migration Protocol</h2>
  <p>
    Roll out PQC-enabled firmware in progressively larger cohorts: internal lab fleet, followed by a 1% pilot ring, a 10% regional cohort, and finally general availability. Monitor four automated rollback triggers across each ring: boot failure count, TLS handshake timeout rate, battery current draw delta, and free-SRAM telemetry. Hold promotion automatically if any metric regresses beyond pre-approved engineering thresholds.
  </p>

  <div class="takeaway">
    <div class="takeaway-lbl">Operational Safeguard</div>
    <p>Always ship a dual-capability (classical + PQC) verifier in an intermediate OTA release before switching your build pipeline to sign production firmware exclusively with post-quantum keys.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - STANDARDS & REGULATORY ALIGNMENT
    pages.append(
        page_chrome(
            "SECTION 11 · STANDARDS &amp; COMPLIANCE",
            13,
            f"""
  <div class="kicker">Section 11 &middot; Verified Deadlines &amp; Scope</div>
  <h1 class="page-title">Standards &amp; Regulatory Alignment for Embedded Engineering Teams</h1>
  <p>
    Embedded product roadmaps span multiple regulatory regimes simultaneously. Distinguishing legally binding product laws from government procurement mandates and voluntary engineering standards prevents misallocated budgets while ensuring compliance artifacts (such as SBOMs, CBOMs, and signed update records) are generated once and reused across audits.
  </p>

  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Standard / Regulation</th>
        <th style="width:16%;">Legal Status</th>
        <th style="width:18%;">Verified Timeline</th>
        <th style="width:42%;">Direct Impact on Firmware &amp; Embedded Designs</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NIST FIPS 203, 204, 205</strong><a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a></td>
        <td><span class="pill-sm pill-blue">Final Standard</span></td>
        <td>Published<br/>Aug 13, 2024</td>
        <td>Authoritative federal cryptographic algorithms (ML-KEM, ML-DSA, SLH-DSA) anchoring global library, silicon, and FIPS 140-3 CAVP testing.</td>
      </tr>
      <tr>
        <td><strong>NIST SP 800-208</strong><a class="cite" href="#ref4">[4]</a></td>
        <td><span class="pill-sm pill-blue">Final Standard</span></td>
        <td>Published<br/>Oct 2020 (Active)</td>
        <td>Standardizes stateful hash-based LMS and XMSS signatures with strict HSM key-state rules for firmware and code signing.</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong><a class="cite" href="#ref10">[10]</a></td>
        <td><span class="pill-sm pill-navy">NSS Mandate</span></td>
        <td>Prefer 2025; New NSS Jan 2027; Exclusive 2030</td>
        <td>Mandates SP 800-208 LMS/XMSS for U.S. National Security System software/firmware signing; drives aerospace, defense, and telecom OEM roadmaps.</td>
      </tr>
      <tr>
        <td><strong>EU Cyber Resilience Act (EU) 2024/2847</strong><a class="cite" href="#ref11">[11]</a></td>
        <td><span class="pill-sm pill-amber">Binding EU Law</span></td>
        <td>Reporting Sep 2026; Full Dec 11, 2027</td>
        <td>Requires products with digital elements sold in the EU to ship secure-by-default, support secure updates, maintain SBOMs, and use state-of-the-art crypto.</td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547 (Draft)</strong><a class="cite" href="#ref12">[12]</a></td>
        <td><span class="pill-sm pill-cyan">Draft Guidance</span></td>
        <td>Deprecate 2030;<br/>Disallow 2035</td>
        <td>Proposes deprecating classical RSA/ECDSA/ECDH after 2030 and disallowing them after 2035; informs long-lived embedded design lifecycles.</td>
      </tr>
      <tr>
        <td><strong>UK NCSC PQC Timelines</strong></td>
        <td><span class="pill-sm pill-cyan">National Guidance</span></td>
        <td>Discovery by 2028;<br/>Complete by 2035</td>
        <td>Advises UK critical infrastructure and enterprise buyers to complete cryptographic inventories by 2028 and prioritize high-risk systems by 2031.</td>
      </tr>
    </tbody>
  </table>

  <div class="figure-wrap">
    {svg_timeline_2026_2035()}
    <div class="fig-cap">Figure 13.1: Synchronized 2024 to 2035 embedded PQC engineering milestones. Hardware frozen in 2026 to 2027 will operate directly across the 2030 and 2035 transition windows.</div>
  </div>

  <div class="takeaway">
    <div class="takeaway-lbl">Compliance Synthesis</div>
    <p>Even where post-quantum algorithms are not yet legally mandatory for commercial consumer IoT, EU CRA secure-update obligations (December 2027) and enterprise procurement questionnaires already require documented cryptographic visibility and upgradable firmware architecture.</p>
  </div>
""",
        )
    )

    # PAGE 14: SECTION 12 - HOW QUANTZEN SUPPORTS EMBEDDED TEAMS
    pages.append(
        page_chrome(
            "SECTION 12 · QUANTZEN ARCHITECTURE",
            14,
            f"""
  <div class="kicker">Section 12 &middot; QuantZen&trade; Cryptographic Intelligence</div>
  <h1 class="page-title">How QuantZen&trade; Accelerates Embedded &amp; Firmware PQC Readiness</h1>
  <p>
    Transitioning a connected product portfolio from classical cryptography to post-quantum readiness is an engineering governance challenge as much as a cryptographic one. <strong>QuantZen&trade;</strong>, developed by <strong>QuantNexus Technology Private Limited</strong> (Indian Patent Application No. 202641078837, Patent Pending), unifies discovery, migration staging, and continuous verification inside one human-governed workflow: <strong>VERIFY &rarr; ROUTE &rarr; PROVE</strong>.
  </p>

  <div class="figure-wrap">
    {svg_quantzen_vrp()}
    <div class="fig-cap">Figure 14.1: QuantZen's closed-loop VERIFY, ROUTE, and PROVE architecture supporting deterministic cryptographic visibility and audit-ready PQC migration.</div>
  </div>

  <h2 class="sub">Transparent Capability Scope: Production Today vs. Planned Silicon Roadmap</h2>
  <p>
    In keeping with rigorous engineering governance, QuantZen clearly separates software, source, binary, and Linux-edge capabilities available in production today from dedicated bare-metal and silicon modules scheduled on our partner-driven 2027+ roadmap:
  </p>

  <div class="grid-2">
    <div class="card" style="border-color:#9BD9F2; background:#F0FAFE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software &amp; Edge Platform)</div>
      <ul class="clean-list" style="margin-bottom:0;">
        <li><strong>Multi-Language AST &amp; Binary Discovery:</strong> Scans 6 source languages (including C and C++) alongside offline compiled artifacts (<code class="inline">.so</code>, <code class="inline">.dll</code>, <code class="inline">.jar</code>, <code class="inline">.exe</code>) inside air-gapped environments.</li>
        <li><strong>CycloneDX 1.6 CBOM &amp; Buffer Agility:</strong> Identifies quantum-vulnerable calls, flags fixed-buffer overflow friction, maps key provenance, and detects weak <code class="inline">CWE-338</code> PRNG patterns.</li>
        <li><strong>Runtime, Sandbox &amp; Proof:</strong> Linux eBPF TLS handshake observation for edge gateways, sandboxed OpenSSL 3.5+ hybrid PQC validation, continuous SSRF-safe Red Agent verification, and SHA-256 hash-chained evidence packs.</li>
      </ul>
    </div>
    <div class="card" style="border-color:#E5D5B5; background:#FFFCF5;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Embedded &amp; Silicon Roadmap</div>
      <ul class="clean-list" style="margin-bottom:0;">
        <li><strong>Device Route v1 (2027):</strong> Dedicated bare-metal and RTOS ELF firmware analyzers computing MCU-specific RAM stack ceilings, dual-bank flash headroom, and 127-byte radio MTU impact budgets.</li>
        <li><strong>Hardware Entropy &amp; Silicon Advisory (2027):</strong> Planned <code class="inline">NIST SP 800-90B</code> hardware TRNG evaluation toolkits and semiconductor design-in advisory modules for PQC Secure Elements.</li>
        <li><strong>OEM Supply-Chain Exchange (2028+):</strong> Multi-tier supplier CBOM attestation portals and commissioning workbenches for industrial, automotive, and telecom OEMs.</li>
      </ul>
    </div>
  </div>

  <div class="badge-row">
    <div class="badge-item">
      <img src="{b_iso9001}" alt="ISO 9001 Certified"/>
      <div class="badge-txt">Cert. E20260852167</div>
    </div>
    <div class="badge-item">
      <img src="{b_iso27001}" alt="ISO 27001 Certified"/>
      <div class="badge-txt">Cert. ECI/2608/4684</div>
    </div>
    <div class="badge-item">
      <img src="{b_dpiit}" alt="DPIIT Recognized"/>
      <div class="badge-txt">Cert. DIPP285619</div>
    </div>
    <div class="badge-item">
      <img src="{b_patent}" alt="Patent Pending"/>
      <div class="badge-txt">App. 202641078837</div>
    </div>
  </div>
""",
        )
    )

    # PAGE 15: CHECKLIST, GLOSSARY & PRIMARY REFERENCES
    checklist = [
        ("1", "Generate a Firmware CBOM:", "Inventory all C/C++, bootloader, RTOS, and vendor-blob crypto primitives in CycloneDX 1.6 format."),
        ("2", "Eliminate Fixed Buffers:", "Audit and replace hard-coded 64-byte or 256-byte signature/key structs with length-checked TLV framing."),
        ("3", "Classify Fleet Silicon:", "Assign every SKU to Tier 1 (PSK/gateway), Tier 2 (stack-tuned MCU PQC), or Tier 3 (full hybrid Linux)."),
        ("4", "Anchor Quantum-Safe Boot:", "Store 32-byte OTP public-key hashes with revocation fuses; adopt LMS (SP 800-208) or ML-DSA verification."),
        ("5", "Size Dual A/B Flash Early:", "Reserve +16 to +32 KB bootloader code and +8 KB per image slot before locking PCB or flash part numbers."),
        ("6", "Adopt PSA Crypto Handles:", "Decouple application and OTA logic from crypto providers so software and SE backends swap cleanly."),
        ("7", "Match Transport to MTU:", "Enable X25519MLKEM768 on IP/WAN links; use AES-256 PSK resumption or RPKs on 127-byte radio hops."),
        ("8", "Verify Silicon Entropy:", "Replace weak PRNGs (CWE-338) with SP 800-90B hardware TRNGs running continuous RCT and APT checks."),
        ("9", "Harden Against Side Channels:", "Use audited constant-time PQC libraries, explicit memory zeroization, and masking on exposed hardware."),
        ("10", "Gate Releases via HIL &amp; Canary:", "Measure target stack high-water marks, run power-cut rollback drills, and deploy in staged canary rings."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{n}</span><strong>{t}</strong> {d}</div>'
        for n, t, d in checklist
    )

    glossary = [
        ("NTT (Number Theoretic Transform):", "Fast modular polynomial multiplication kernel at the heart of ML-KEM and ML-DSA; prime target for hardware offload and DPA masking."),
        ("LMS / HSS (NIST SP 800-208):", "Stateful hash-based signature scheme with 56-byte public keys and tiny SHA-256 verifiers; requires strict HSM leaf-state enforcement."),
        ("PSA Crypto API:", "Standardized C abstraction layer decoupling embedded applications from underlying classical, post-quantum, or Secure Element drivers."),
        ("Stack High-Water Mark:", "Peak runtime stack usage observed on target MCU hardware under worst-case PQC execution and interrupt nesting."),
        ("SP 800-90B RCT / APT:", "Mandatory continuous online health tests (Repetition Count and Adaptive Proportion) validating embedded hardware TRNG entropy."),
        ("Hybrid Key Exchange:", "Combining a classical algorithm (X25519) with a post-quantum KEM (ML-KEM-768) so security holds if either primitive remains unbroken."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST SP 800-208: Recommendation for Stateful Hash-Based Signature Schemes (LMS & XMSS)", "https://csrc.nist.gov/pubs/sp/800/208/final"),
        ("[5]", "IETF RFC 8554: Leighton-Micali Hash-Based Signatures (LMS Parameter & Byte Specifications)", "https://datatracker.ietf.org/doc/html/rfc8554"),
        ("[6]", "pqm4: Post-Quantum Cryptography Testing and Benchmarking Framework for ARM Cortex-M4", "https://github.com/mupq/pqm4"),
        ("[7]", "MCUboot Secure Bootloader & Arm GlobalPlatform PSA Crypto API Specifications", "https://arm-software.github.io/psa-api/"),
        ("[8]", "IETF TLS 1.3 Hybrid Post-Quantum Key Exchange (X25519MLKEM768) & RFC 8446 / RFC 9147 (DTLS 1.3)", "https://datatracker.ietf.org/doc/html/rfc9147"),
        ("[9]", "NIST SP 800-90B: Recommendation for the Entropy Sources Used for Random Bit Generation", "https://csrc.nist.gov/pubs/sp/800/90/b/final"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Firmware & Software Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "European Union Cyber Resilience Act, Regulation (EU) 2024/2847 (EUR-Lex Official Text)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
        ("[12]", "NIST IR 8547 (Initial Public Draft) & OWASP CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
    ]
    refs_html = "".join(
        f'<li id="ref{i + 1}"><span class="ref-num">{num}</span>{label}: <a class="ext-link" href="{url}">{url}</a></li>'
        for i, (num, label, url) in enumerate(refs)
    )

    pages.append(
        page_chrome(
            "SECTION 13 · CHECKLIST &amp; REFERENCES",
            15,
            f"""
  <div class="kicker">Section 13 &middot; Action Plan, Glossary &amp; Sources</div>
  <h1 class="page-title" style="font-size:18pt; margin-bottom:5px;">10-Step Embedded PQC Checklist, Glossary &amp; Verified References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.4pt;">Embedded PQC Engineering Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.4pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.35pt; line-height:1.35; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 004 (December 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/adding-pqc-to-firmware-embedded-designs">quantzenpqc.com/whitepapers/adding-pqc-to-firmware-embedded-designs</a>. Provided for educational and architectural planning purposes; standards, compiler toolchains, and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Adding Post-Quantum Cryptography to Firmware and Embedded Designs | QuantZen Whitepaper 004</title>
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
    """Generate pixel-exact 3200x1680 retina OG/Hub cover PNG via A4-style vector PDF -> PDFKit raster."""
    logo_qz = resize_png_b64(LOGO_QZ, 280)
    logo_qn = resize_png_b64(LOGO_QN, 400)

    cover_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <style>
{build_font_css()}
@page {{
  size: 1600px 840px;
  margin: 0;
}}
* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}}
html, body {{
  width: 1600px;
  height: 840px;
  overflow: hidden;
  background: #FFFFFF;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
}}
.accent {{
  height: 10px;
  width: 100%;
  background: linear-gradient(90deg, #071B35 0%, #1262C5 62%, #13BCE5 100%);
}}
.wrap {{
  padding: 44px 72px 38px 72px;
  height: 830px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.top {{
  display: flex;
  align-items: center;
  justify-content: space-between;
}}
.logos {{
  display: flex;
  align-items: center;
  gap: 20px;
}}
.logos img.qz {{ height: 52px; width: 52px; object-fit: contain; }}
.logos .vdiv {{ width: 1.5px; height: 40px; background: #CFDCEB; }}
.logos img.qn {{ height: 42px; width: auto; object-fit: contain; }}
.pill {{
  border: 1.8px solid #96D8F2;
  background: #F0FAFE;
  color: #1262C5;
  font-family: 'InterDisplay', sans-serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 11px 24px;
  border-radius: 99px;
}}
.mid {{
  display: grid;
  grid-template-columns: 1.02fr 0.98fr;
  gap: 44px;
  align-items: center;
}}
.bar {{
  width: 86px;
  height: 7px;
  border-radius: 99px;
  background: #13BCE5;
  margin-bottom: 22px;
}}
h1 {{
  font-family: 'InterDisplay', sans-serif;
  font-size: 52px;
  font-weight: 700;
  line-height: 1.07;
  letter-spacing: -0.028em;
  color: #071B35;
  margin-bottom: 18px;
}}
.sub {{
  font-family: 'InterDisplay', sans-serif;
  font-size: 23px;
  font-weight: 600;
  line-height: 1.32;
  color: #1262C5;
  margin-bottom: 24px;
}}
.tags {{
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}}
.tag-dark {{
  background: #071B35;
  color: #FFFFFF;
  font-size: 17px;
  font-weight: 600;
  padding: 11px 20px;
  border-radius: 10px;
}}
.tag-out {{
  background: #FFFFFF;
  color: #071B35;
  border: 1.8px solid #1262C5;
  font-size: 17px;
  font-weight: 600;
  padding: 11px 20px;
  border-radius: 10px;
}}
.tag-cyan {{
  background: #FFFFFF;
  color: #071B35;
  border: 1.8px solid #13BCE5;
  font-size: 17px;
  font-weight: 600;
  padding: 11px 20px;
  border-radius: 10px;
}}
.diagram-card {{
  background: #FFFFFF;
  border: 2px solid #D5E2F0;
  border-radius: 20px;
  padding: 20px;
}}
.ftr {{
  border-top: 1.5px solid #DCE6F2;
  padding-top: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 18px;
  color: #4A5D78;
}}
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
      <div class="pill">QUANTZEN KNOWLEDGE WHITEPAPER SERIES &middot; DECEMBER 2026</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Adding PQC to Firmware &amp; Embedded Designs</h1>
        <div class="sub">Bootloaders, Memory Budgets, Silicon Roots of Trust &amp; Crypto-Agile Architecture</div>
        <div class="tags">
          <span class="tag-dark">LMS &amp; ML-DSA Boot</span>
          <span class="tag-out">MCU Memory Budgets</span>
          <span class="tag-cyan">PSA Crypto &amp; OTA</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Engineering Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/adding-pqc-to-firmware-embedded-designs</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_004.pdf"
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

// Also verify extracted PDF text contains zero en/em-dashes
for i in 0..<doc.pageCount {{
    let txt = doc.page(at: i)?.string ?? ""
    if txt.contains("\\u{{2013}}") || txt.contains("\\u{{2014}}") {{
        fputs("Typographic dash leaked on PDF page \\(i + 1)\\n", stderr)
        exit(1)
    }}
}}

var attrs = doc.documentAttributes ?? [:]
attrs[PDFDocumentAttribute.titleAttribute] = "Adding Post-Quantum Cryptography to Firmware and Embedded Designs"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture (QuantZen Knowledge Series: Whitepaper 004)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Post-Quantum Cryptography", "Embedded Firmware", "Secure Boot", "ML-KEM", "ML-DSA", "LMS", "SP 800-208", "PSA Crypto", "CBOM", "QuantZen"]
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
