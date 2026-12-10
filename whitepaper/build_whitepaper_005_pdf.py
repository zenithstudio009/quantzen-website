#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 005
SECURING AGENTIC AI SYSTEMS IN THE POST-QUANTUM ERA
Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution,
and Quantum-Safe Governance for Autonomous Workflows
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_005_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003 / 004 / 005)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_005_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp005_build")
TMP_HTML = BUILD_DIR / "whitepaper_005.html"
TMP_COVER_HTML = BUILD_DIR / "cover_005.html"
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
    (1, "Cover: Securing Agentic AI Systems in the Post-Quantum Era"),
    (2, "Executive Summary: Why Autonomous AI Expands Cryptographic Risk"),
    (3, "01 · Threat Model of Multi-Agent & Tool-Calling Workflows"),
    (4, "02 · Cryptographic Workload Identity (SPIFFE, mTLS & ML-DSA)"),
    (5, "03 · Ephemeral Credentials, Vault Isolation & Zero-Trust Secrets"),
    (6, "04 · Securing MCP, Agent-to-Agent Buses & Hybrid TLS 1.3"),
    (7, "05 · Sandboxed Execution & Deterministic Policy Gates"),
    (8, "06 · Cryptographic Provenance for Models, Weights & RAG Corpora"),
    (9, "07 · Post-Quantum Readiness for AI Clusters & Sovereign Clouds"),
    (10, "08 · Autonomous Security Verification & Bounded Red-Teaming"),
    (11, "09 · Tamper-Evident Audit Trails & Non-Repudiation Receipts"),
    (12, "10 · Quantifying AI Runtime CBOM & Cryptographic Agility Friction"),
    (13, "11 · Regulatory & Standards Alignment (NIST AI RMF, EU AI Act, CNSA 2.0)"),
    (14, "12 · How QuantZen Accelerates Agentic AI & PQC Readiness"),
    (15, "13 · Engineering Checklist, Glossary & Primary References"),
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
  font-size: 9.75pt;
  line-height: 1.45;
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
  font-size: 20pt;
  line-height: 1.14;
  letter-spacing: -0.022em;
  color: #071B35;
  margin: 0 0 8px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 11.2pt;
  line-height: 1.24;
  color: #071B35;
  margin: 10px 0 5px 0;
}
p { margin: 0 0 7px 0; }
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 2px 0 2px 12px;
  margin: 7px 0 9px 0;
  font-size: 10.2pt;
  line-height: 1.45;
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
  font-size: 8.5pt;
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
.figure-wrap svg { display: block; width: 100%; height: auto; }
.fig-cap {
  font-size: 8.1pt;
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
  font-size: 9.6pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p, .card-white p {
  margin: 0;
  font-size: 8.75pt;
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
  font-size: 9.05pt;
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
  font-size: 8.85pt;
  line-height: 1.38;
  color: #3A2A0D;
}
ul.clean-list { margin: 4px 0 7px 0; padding-left: 16px; }
ul.clean-list li { margin-bottom: 4px; font-size: 9.1pt; line-height: 1.4; }
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.35pt;
  margin: 6px 0 8px 0;
  border: 1px solid #D7E3F1;
}
table.data-tbl th {
  background: #071B35;
  color: #FFFFFF;
  text-align: left;
  padding: 5.5px 7.5px;
  font-weight: 600;
  font-size: 8pt;
}
table.data-tbl td {
  padding: 5px 7.5px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
  line-height: 1.35;
}
table.data-tbl tr:nth-child(even) td { background: #F8FBFF; }
.num {
  font-variant-numeric: tabular-nums;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.95pt;
}
.pill-sm {
  display: inline-block;
  font-size: 7.1pt;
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
  font-size: 7.8pt;
  line-height: 1.4;
  margin: 6px 0 7px 0;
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
  margin-bottom: 11mm;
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
  margin-bottom: 12px;
}
.cover-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 27.5pt;
  line-height: 1.09;
  letter-spacing: -0.028em;
  color: #071B35;
  margin: 0 0 11px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.6pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 10px 0;
}
.cover-desc {
  font-size: 9.85pt;
  line-height: 1.46;
  color: #354760;
  max-width: 170mm;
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
.chk-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 10px;
  margin: 5px 0 7px 0;
}
.chk-item {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 7px;
  padding: 5px 8px;
  font-size: 8.05pt;
  line-height: 1.32;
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
  font-size: 7.2pt;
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
  padding: 4.5px 8px;
  font-size: 7.85pt;
  line-height: 1.3;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.35pt;
  line-height: 1.34;
}
ul.ref-list li { margin-bottom: 2.2px; color: #2B3B52; }
.ref-num { font-weight: 700; color: #1262C5; margin-right: 4px; }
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
.badge-item img { height: 30px; width: auto; object-fit: contain; }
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
    <div class="hdr-right">Agentic AI &amp; Post-Quantum Security</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 005 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum security architecture for Agentic AI systems">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.2">ZERO-TRUST AI</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">SPIFFE + ML-DSA</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">Short-Lived Workload ID</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">AEAD Secret Vault</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">Zero Token Leakage</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Bubblewrap Sandbox</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">Fail-Closed Execution</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">Non-Repudiation Log</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Governance, Policy Gates &amp; Human Approval</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Deterministic action rules, NIST AI RMF, EU AI Act, DPDP consent</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; Autonomous Red Agent &amp; Continuous Verification</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">SSRF-safe endpoint probing, TLS downgrade &amp; CBOM drift checks</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Model, RAG &amp; MCP Tool Manifest Provenance</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">CycloneDX 1.6 ML-BOM + CBOM, ML-DSA artifact signatures</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; Ephemeral Capability Tokens &amp; Encrypted Hub</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Short-lived scoped grants; raw API keys never enter LLM prompts</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; Hybrid PQC Transport (X25519MLKEM768) &amp; KMS</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">HNDL protection across inter-agent buses, GPU clusters &amp; vector stores</text>
</svg>
"""


def svg_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 182" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agentic AI cryptographic threat vectors from prompt injection to HNDL interception">
  <rect x="0" y="0" width="680" height="182" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="144" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="86" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#7A4600">1. Untrusted Context</text>
  <text x="86" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">Poisoned RAG doc, email,</text>
  <text x="86" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">or external MCP response</text>

  <line x1="158" y1="51" x2="184" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,47 192,51 184,55" fill="#1262C5"/>

  <rect x="192" y="20" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">2. Confused Deputy</text>
  <text x="266" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">Agent invokes tool using</text>
  <text x="266" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">broad static OAuth / API key</text>

  <line x1="340" y1="51" x2="366" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,47 374,51 366,55" fill="#1262C5"/>

  <rect x="374" y="20" width="142" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#991B1B">3. Lateral Exfiltration</text>
  <text x="445" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">SSRF to metadata IP or</text>
  <text x="445" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">unscoped cloud DB mutation</text>

  <line x1="516" y1="51" x2="542" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,47 550,51 542,55" fill="#1262C5"/>

  <rect x="550" y="20" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">4. HNDL Archive</text>
  <text x="608" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">Classical TLS traces</text>
  <text x="608" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">harvested for future</text>

  <rect x="14" y="104" width="652" height="62" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="124" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">QuantZen Defense-in-Depth Control Points</text>
  <text x="115" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Prompt &amp; Tool Boundary</text>
  <text x="115" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#4A5D78">Schema &amp; Allowlist Gate</text>
  <text x="275" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Identity &amp; Vault Layer</text>
  <text x="275" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#4A5D78">Ephemeral Scoped Grants</text>
  <text x="438" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Kernel Sandbox</text>
  <text x="438" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#4A5D78">SSRF &amp; Namespace Isolation</text>
  <text x="588" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">PQC Wire &amp; Audit</text>
  <text x="588" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#4A5D78">ML-KEM + SHA-256 Chain</text>
</svg>
"""


def svg_vault_boundary() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vault isolation boundary keeping raw secrets outside LLM context">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="18" width="182" height="140" rx="9" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="107" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">LLM Reasoning Plane</text>
  <rect x="30" y="50" width="154" height="34" rx="6" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="107" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="600" fill="#071B35">Sees: opaque handle</text>
  <text x="107" y="77" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.8" fill="#1262C5">cred_ref: "crm_read_01"</text>
  <rect x="30" y="94" width="154" height="50" rx="6" fill="#FFF4DF" stroke="#E5B96D"/>
  <text x="107" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#8A5300">Zero Secret Exposure</text>
  <text x="107" y="125" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#5A3908">Raw OAuth/API keys never</text>
  <text x="107" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#5A3908">enter prompt or trace logs</text>

  <line x1="198" y1="88" x2="238" y2="88" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="238,84 246,88 238,92" fill="#1262C5"/>

  <rect x="246" y="18" width="212" height="140" rx="9" fill="#071B35"/>
  <text x="352" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Encrypted Capability Broker</text>
  <rect x="262" y="50" width="180" height="44" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="352" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">1. Verify Policy &amp; Scope</text>
  <text x="352" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#C9DCF2">SPIFFE ID + TTL &lt;= 120s + Method</text>
  <rect x="262" y="102" width="180" height="44" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="352" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">2. AEAD Vault Unwrap</text>
  <text x="352" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#C9DCF2">Fernet / KMS Decrypt + Redact Out</text>

  <line x1="458" y1="88" x2="498" y2="88" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="498,84 506,88 498,92" fill="#0E6942"/>

  <rect x="506" y="18" width="158" height="140" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="585" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Target API / MCP</text>
  <rect x="520" y="54" width="130" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="585" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Hybrid mTLS 1.3</text>
  <text x="585" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">X25519MLKEM768</text>
  <rect x="520" y="104" width="130" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="585" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Sanitized Result</text>
  <text x="585" y="134" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Tokens stripped pre-LLM</text>
</svg>
"""


def svg_sandbox_pipeline() -> str:
    return """
<svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed kernel sandbox and deterministic policy enforcement pipeline">
  <rect x="0" y="0" width="680" height="166" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="24" width="138" height="118" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="85" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Proposed Action</text>
  <text x="85" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">Agent emits structured</text>
  <text x="85" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">tool call + arguments</text>
  <rect x="28" y="96" width="114" height="32" rx="5" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="85" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.6" fill="#1262C5">JSON Schema Check</text>

  <line x1="154" y1="83" x2="178" y2="83" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="178,79 186,83 178,87" fill="#1262C5"/>

  <rect x="186" y="24" width="150" height="118" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="261" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Deterministic Policy</text>
  <text x="261" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">Path, URL &amp; command</text>
  <text x="261" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">allowlist + SSRF block</text>
  <rect x="198" y="96" width="126" height="32" rx="5" fill="#071B35"/>
  <text x="261" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#8DE4FA">Fail-Closed Default</text>

  <line x1="336" y1="83" x2="360" y2="83" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="360,79 368,83 360,87" fill="#1262C5"/>

  <rect x="368" y="24" width="150" height="118" rx="8" fill="#071B35"/>
  <text x="443" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">Bubblewrap Sandbox</text>
  <text x="443" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C9DCF2">Read-only rootfs, private</text>
  <text x="443" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C9DCF2">PID/net ns, seccomp BPF</text>
  <rect x="380" y="96" width="126" height="32" rx="5" fill="#1262C5"/>
  <text x="443" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Bounded CPU &amp; I/O</text>

  <line x1="518" y1="83" x2="542" y2="83" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,79 550,83 542,87" fill="#0E6942"/>

  <rect x="550" y="24" width="114" height="118" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="607" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Audit Receipt</text>
  <text x="607" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">SHA-256 chain</text>
  <text x="607" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">entry + ML-DSA</text>
  <rect x="562" y="96" width="90" height="32" rx="5" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="607" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="700" fill="#0E6942">Verifiable Proof</text>
</svg>
"""


def svg_red_agent_loop() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded autonomous Red Agent verification loop for PQC and AI endpoints">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="22" width="150" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="91" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">1. Scope &amp; SSRF Guard</text>
  <text x="91" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">Validate target DNS, block</text>
  <text x="91" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">RFC1918 &amp; link-local IPs,</text>
  <text x="91" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">enforce rate &amp; depth cap</text>
  <text x="91" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" fill="#1262C5">Non-Destructive Mode</text>

  <line x1="166" y1="79" x2="188" y2="79" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="188,75 196,79 188,83" fill="#1262C5"/>

  <rect x="196" y="22" width="150" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="271" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. Active Wire &amp; API Probe</text>
  <text x="271" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">Inspect TLS 1.3 KEM</text>
  <text x="271" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">negotiation, cert chains,</text>
  <text x="271" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">and JWT / OAuth hygiene</text>
  <text x="271" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" fill="#0E4D9C">OpenSSL 3.5+ / eBPF</text>

  <line x1="346" y1="79" x2="368" y2="79" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="368,75 376,79 368,83" fill="#1262C5"/>

  <rect x="376" y="22" width="144" height="114" rx="8" fill="#071B35"/>
  <text x="448" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">3. Evidence Synthesis</text>
  <text x="448" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">Correlate findings with</text>
  <text x="448" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">CycloneDX CBOM &amp; AST</text>
  <text x="448" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">dependency call graphs</text>
  <text x="448" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" fill="#6BE2F7">Deterministic Fallback</text>

  <line x1="520" y1="79" x2="542" y2="79" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,75 550,79 542,83" fill="#0E6942"/>

  <rect x="550" y="22" width="114" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="607" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#0E6942">4. Human Review</text>
  <text x="607" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Signed proof +</text>
  <text x="607" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">patch PR staged</text>
  <text x="607" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">in sandbox</text>
  <text x="607" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" fill="#0E6942">No Blind Auto-Push</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 005</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Securing Agentic AI Systems in the Post-Quantum Era</h1>
  <div class="cover-sub">Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution, and Quantum-Safe Governance for Autonomous Workflows</div>
  <p class="cover-desc">
    Autonomous AI agents now read enterprise repositories, invoke external APIs through the Model Context Protocol (MCP), coordinate multi-agent tasks, and execute production pipelines. Without cryptographic workload identity, secret isolation, kernel-level sandboxing, and hybrid post-quantum transport, autonomous workflows turn prompt injections and classical key-exchange weaknesses into systemic enterprise exposure.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture uniting agentic execution governance with post-quantum cryptography.</div>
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
      <div class="meta-val">AI Security Architects, CISOs, Platform &amp; DevSecOps Leads, Sovereign Cloud Engineers</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 10, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 005 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Autonomous AI Expands the Cryptographic Attack Surface</h1>
  <div class="lead-bar">
    Agentic AI shifts software from deterministic request-response calls to goal-directed loops that select tools, hold credentials, and exchange reasoning traces across organizational boundaries. Securing these workflows requires cryptographic guarantees that hold even if the language model is manipulated and even against future quantum decryption.
  </div>
  <p>
    Enterprise adoption of autonomous coding assistants, security triage bots, and multi-agent orchestrators has outpaced traditional Identity and Access Management (IAM). Most early deployments authenticate agents using long-lived static API keys, shared service-account tokens, or over-privileged OAuth scopes stored in environment variables. Because an autonomous agent ingests untrusted external text from emails, tickets, web pages, and vector stores, any indirect prompt injection can coerce the model into misusing those ambient credentials.
  </p>
  <p>
    At the same time, agentic telemetry, proprietary source code, financial records, and retrieval-augmented generation (RAG) indices travel continuously between orchestrators, MCP servers, inference clusters, and vector databases. Under the Harvest Now, Decrypt Later (HNDL) threat model, adversaries recording classical TLS 1.2/1.3 sessions today can decrypt long-lived corporate knowledge and signed audit trails once a cryptographically relevant quantum computer (CRQC) arrives.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Identity &amp; Delegation Gap</div>
      <p>Agents lack verifiable cryptographic workload identity separate from human users, obscuring who authorized a downstream mutation.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Ambient Secret Exposure</div>
      <p>Passing raw tokens into runtime environments or LLM tool outputs risks accidental prompt-context leakage and lateral movement.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Probabilistic Guardrail Fragility</div>
      <p>Natural-language system prompts are advisory, not security boundaries; enforcement must be deterministic at the kernel and broker layers.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Quantum-Vulnerable Transport</div>
      <p>Relying solely on ECDHE/RSA exposes multi-year AI reasoning archives, customer PII, and model intellectual property to HNDL capture.</p>
    </div>
  </div>
  <h2 class="sub">Four Pillars of Quantum-Safe Agentic Architecture</h2>
  <ul class="clean-list">
    <li><strong>Cryptographic Workload Attestation:</strong> Short-lived SPIFFE identities and hybrid ML-DSA signatures bind every agent instance to verified code and policy hashes.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref6">[6]</a></li>
    <li><strong>Vault-Isolated Ephemeral Capabilities:</strong> Agents hold opaque capability handles rather than raw secrets; an AEAD broker injects time-bounded credentials per call.</li>
    <li><strong>Hybrid Post-Quantum Transport:</strong> All orchestrator-to-MCP and GPU-cluster channels migrate to hybrid <code class="inline">X25519MLKEM768</code> key establishment.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a></li>
    <li><strong>Fail-Closed Sandboxing &amp; Auditability:</strong> Kernel namespaces (<code class="inline">bubblewrap</code>/seccomp) and SHA-256 hash-chained receipts constrain blast radius and prove compliance.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Treat every autonomous AI agent as an untrusted, high-velocity compute client: never give it raw secrets, enforce deterministic sandbox policies outside the model, and protect every wire and audit chain with NIST-standardized post-quantum cryptography.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - THREAT MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · THREAT MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Adversary Mechanics</div>
  <h1 class="page-title">Threat Model of Multi-Agent &amp; Tool-Calling Workflows</h1>
  <p>
    Unlike traditional microservices whose call graphs are fixed at compile time, an agentic workflow constructs its execution plan dynamically at runtime. That flexibility introduces four compounding failure modes documented in the OWASP Top 10 for LLM and Agentic Applications and NIST AI 600-1.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="figure-wrap">
    {svg_threat_flow()}
    <div class="fig-cap">Figure 1.2: Attack chain from untrusted context ingestion to lateral exfiltration and HNDL capture, mapped to QuantZen control points.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">Threat Vector</th>
        <th style="width:39%;">Failure Mechanism in Unhardened Agents</th>
        <th style="width:39%;">Cryptographic &amp; Architectural Countermeasure</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Indirect Prompt Injection</strong></td>
        <td>Malicious instructions embedded in a repository README, ticket, or web page hijack tool selection.</td>
        <td>Deterministic policy gate outside the LLM validates tool allowlists, paths, and human approval rules.</td>
      </tr>
      <tr>
        <td><strong>Confused Deputy Token Abuse</strong></td>
        <td>An agent holding a broad personal access token executes destructive writes on behalf of an untrusted trigger.</td>
        <td>Short-lived, least-privilege capability tokens bound to task intent and delegating user identity.</td>
      </tr>
      <tr>
        <td><strong>SSRF &amp; Metadata Pivoting</strong></td>
        <td>URL-fetching or webhook tools probe <code class="inline">169.254.169.254</code> or private RFC 1918 control planes.</td>
        <td>Pre-connect DNS resolution pinning, CIDR blocklists, and isolated network namespaces.</td>
      </tr>
      <tr>
        <td><strong>Inter-Agent Spoofing</strong></td>
        <td>Rogue subagents or unverified MCP servers inject forged tool schemas or falsified task completions.</td>
        <td>Mutual TLS with SPIFFE SVIDs and ML-DSA signed tool manifests verified before execution.</td>
      </tr>
      <tr>
        <td><strong>HNDL Archive Capture</strong></td>
        <td>Passive collection of classical ECDHE traffic exposes proprietary prompts, codebases, and regulated PII later.</td>
        <td>Hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 and PQC-wrapped envelope encryption at rest.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Architectural Warning</div>
    <p>Prompt-based "safety instructions" do not constitute a cryptographic boundary. Any security control that relies on the LLM deciding not to misuse a secret already present in its process memory will eventually fail under adversarial inputs.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - WORKLOAD IDENTITY
    pages.append(
        page_chrome(
            "SECTION 02 · WORKLOAD IDENTITY",
            4,
            """
  <div class="kicker">Section 02 &middot; Cryptographic Identity</div>
  <h1 class="page-title">Cryptographic Workload Identity: SPIFFE, mTLS &amp; ML-DSA</h1>
  <p>
    When ten autonomous subagents spin up to inspect repositories, query databases, and generate compliance reports, static API keys cannot distinguish one agent role from another or attribute an action after a rotation delay. Zero-trust agentic systems replace bearer secrets with cryptographic workload identities issued by a local attestation plane such as SPIFFE/SPIRE.<a class="cite" href="#ref6">[6]</a>
  </p>
  <h2 class="sub">Binding Agent Roles to Short-Lived SVIDs</h2>
  <p>
    Before an agent process receives any capability, a node agent attests its container image digest, Kubernetes pod metadata, or Linux process UID and issues an X.509 SPIFFE Verifiable Identity Document (SVID) encoding the agent role, tenant, and environment (for example, <code class="inline">spiffe://quantzen.internal/ns/prod/agent/cbom-scanner</code>). Lifetimes are measured in minutes rather than quarters, eliminating standing key risk.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Identity Primitive</th>
        <th style="width:16%;">Standard</th>
        <th style="width:22%;">Public Key / Sig Size</th>
        <th style="width:38%;">Role in Agentic AI Infrastructure</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ECDSA P-256 SVID</strong></td>
        <td>Classical X.509</td>
        <td class="num">64 B / 64 B</td>
        <td>Legacy baseline; fast today, vulnerable to Shor's algorithm on future CRQCs.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-44</strong></td>
        <td>NIST FIPS 204<a class="cite" href="#ref2">[2]</a></td>
        <td class="num">1,312 B / 2,420 B</td>
        <td>Compact Level 2 stateless PQC signature for high-frequency internal microservice SVIDs.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65</strong></td>
        <td>NIST FIPS 204<a class="cite" href="#ref2">[2]</a></td>
        <td class="num">1,952 B / 3,309 B</td>
        <td>Recommended Level 3 enterprise default for agent certificates, MCP attestation, and OIDC tokens.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s</strong></td>
        <td>NIST FIPS 205<a class="cite" href="#ref3">[3]</a></td>
        <td class="num">32 B / 7,856 B</td>
        <td>Conservative hash-based root CA signing long-lived offline roots and release manifests.</td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">Delegated Human-Plus-Agent Token Chaining</h2>
  <p>
    Enterprise governance requires knowing both <em>which agent</em> ran and <em>which human</em> triggered the workflow. Instead of impersonating the user with a full-scope OAuth refresh token, the orchestrator mints an attenuated delegation token (RFC 8693 Token Exchange or signed Macaroon/Biscuit claim) containing the human principal ID, the agent SPIFFE ID, an explicit tool allowlist, and a strict expiry timestamp. Downstream services reject any call where the intersection of user permission and agent role policy fails.
  </p>
  <div class="takeaway">
    <div class="takeaway-lbl">Engineering Standard</div>
    <p>Transition internal agent PKI to hybrid or pure ML-DSA-65 SVIDs (FIPS 204) backed by a stateless SLH-DSA root (FIPS 205), and enforce dual-claim delegation tokens so autonomous agents never inherit unbounded human privileges.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - EPHEMERAL CREDENTIALS & VAULT ISOLATION
    pages.append(
        page_chrome(
            "SECTION 03 · VAULT ISOLATION",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Zero-Trust Secret Handling</div>
  <h1 class="page-title">Ephemeral Credentials, Vault Isolation &amp; Secret Redaction</h1>
  <p>
    Even with strong workload identity, agents still need to call third-party SaaS APIs, ticketing systems, and cloud control planes that expect bearer tokens or HMAC signatures. Placing those secrets in the agent container's environment variables (<code class="inline">os.environ</code>) or passing them through tool outputs exposes them to prompt-injection exfiltration and accidental logging.
  </p>
  <div class="figure-wrap">
    {svg_vault_boundary()}
    <div class="fig-cap">Figure 1.3: Capability broker pattern isolating raw AEAD-encrypted credentials from the LLM reasoning context.</div>
  </div>
  <h2 class="sub">The Capability Broker &amp; AEAD Vault Pattern</h2>
  <ul class="clean-list">
    <li><strong>Opaque Credential Handles:</strong> Prompts and tool definitions expose only logical identifiers (such as <code class="inline">cred_ref: "github_readonly"</code>), never raw secret values.</li>
    <li><strong>Authenticated Encryption at Rest:</strong> Stored integration secrets are sealed with AEAD (for example, Fernet AES-128-CBC with HMAC-SHA256 or AES-256-GCM envelope keys protected by an HSM/KMS) with key rotation metadata.<a class="cite" href="#ref12">[12]</a></li>
    <li><strong>Ephemeral Downstream Minting:</strong> Where supported (AWS STS, GitHub App installation tokens, short-lived OAuth2 tokens), the broker exchanges its master secret for a single-purpose token capped at 60 to 300 seconds.</li>
    <li><strong>Outbound &amp; Inbound DLP Scrubbing:</strong> Responses from external APIs pass through regex, entropy, and structured-token scrubbers before re-entering the LLM context window, preventing reflected secrets from leaking into conversation transcripts.</li>
  </ul>
  <div class="code-block"><span class="code-cm">// Policy-gated broker invocation (raw token never enters agent memory)</span>
<span class="code-kw">const</span> grant = <span class="code-kw">await</span> vault.<span class="code-ty">mintCapability</span>({{
  agentSvid: <span class="code-ty">"spiffe://quantzen.internal/agent/pr-auditor"</span>,
  delegator: <span class="code-ty">"user:sec-lead@enterprise.example"</span>,
  scope: [<span class="code-ty">"repo:pull_requests:read"</span>],
  ttlSeconds: <span class="code-num">90</span>
}});</div>
""",
        )
    )

    # PAGE 6: SECTION 04 - MCP, A2A & HYBRID TLS 1.3
    pages.append(
        page_chrome(
            "SECTION 04 · PROTOCOL & TRANSPORT",
            6,
            """
  <div class="kicker">Section 04 &middot; Agent Protocol Security</div>
  <h1 class="page-title">Securing MCP, Agent-to-Agent Buses &amp; Hybrid TLS 1.3</h1>
  <p>
    Modern agent platforms rely on standardized tool buses such as the Model Context Protocol (MCP) and peer Agent-to-Agent (A2A) messaging layers. When tool servers run across clusters or partner VPCs, every JSON-RPC invocation carries sensitive codebase snippets, customer records, and cryptographic findings over the network.
  </p>
  <h2 class="sub">Deploying Hybrid Post-Quantum TLS 1.3 (X25519MLKEM768)</h2>
  <p>
    To defeat Harvest Now, Decrypt Later capture on agentic traffic without breaking compatibility with existing TLS stacks, standardize on IETF hybrid key establishment combining classical <code class="inline">X25519</code> with <code class="inline">ML-KEM-768</code> (FIPS 203).<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a> Hybrid TLS 1.3 in OpenSSL 3.5+ and modern BoringSSL/Go crypto libraries ensures session confidentiality remains intact as long as <em>either</em> classical ECDH or module-lattice KEM resists cryptanalysis.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Transport Layer</th>
        <th style="width:25%;">Recommended Cipher / KEM</th>
        <th style="width:20%;">Wire Overhead</th>
        <th style="width:31%;">Operational Benefit</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Orchestrator &lt;-&gt; MCP</strong></td>
        <td>TLS 1.3 + <code class="inline">X25519MLKEM768</code></td>
        <td class="num">+1,184 B ClientHello</td>
        <td>Immediate HNDL protection on tool payloads with sub-millisecond handshake cost on LAN/WAN.</td>
      </tr>
      <tr>
        <td><strong>Agent-to-Agent Bus</strong></td>
        <td>mTLS + Hybrid ECDSA / ML-DSA</td>
        <td class="num">+3.3 KB Cert Chain</td>
        <td>Prevents rogue peer injection and authenticates delegated workflow hops.</td>
      </tr>
      <tr>
        <td><strong>Event Queue Payloads</strong></td>
        <td>ML-KEM-1024 + AES-256-GCM</td>
        <td class="num">+1,568 B Wrapped DEK</td>
        <td>End-to-end payload secrecy even across untrusted message brokers or multi-tenant queues.</td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">Hardening MCP Tool Registries Against Rug-Pull Attacks</h2>
  <p>
    A growing attack vector is tool-definition poisoning ("MCP rug-pull"), where an upstream tool server mutates a tool's description or JSON schema after initial user approval to trick the agent into exfiltrating parameters. Defenses include pinning tool manifest SHA-256 hashes at registration time, requiring ML-DSA signatures on production MCP bundles, and failing closed whenever a tool schema changes unexpectedly.
  </p>
  <div class="takeaway">
    <div class="takeaway-lbl">Protocol Checklist</div>
    <p>Enable <code class="inline">X25519MLKEM768</code> across all agent ingress, egress, and MCP gateways using OpenSSL 3.5+ or equivalent PQC-capable TLS stacks, and pin cryptographic hashes of every registered MCP tool manifest.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - SANDBOXED EXECUTION
    pages.append(
        page_chrome(
            "SECTION 05 · SANDBOXED EXECUTION",
            7,
            f"""
  <div class="kicker">Section 05 &middot; Runtime Containment</div>
  <h1 class="page-title">Sandboxed Execution &amp; Deterministic Policy Gates</h1>
  <p>
    Autonomous agents frequently inspect untrusted repositories, execute static analyzers, compile patches, and validate cryptographic migrations. Running those actions directly on the host OS or inside a privileged container means one malicious <code class="inline">Makefile</code>, Python <code class="inline">setup.py</code>, or shell argument can compromise the entire platform.
  </p>
  <div class="figure-wrap">
    {svg_sandbox_pipeline()}
    <div class="fig-cap">Figure 1.4: Fail-closed execution funnel combining JSON schema validation, deterministic policy checks, and Linux bubblewrap isolation.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Kernel Namespace Isolation (Bubblewrap)</div>
      <p>Mount host binaries read-only, isolate PID/IPC/UTS namespaces, drop all Linux capabilities, mount a fresh ephemeral <code class="inline">/tmp</code>, and sever network access (<code class="inline">--unshare-net</code>) for offline code and binary scanning.</p>
    </div>
    <div class="card">
      <div class="card-title">Deterministic Allowlist Gates</div>
      <p>Enforce canonical path resolution (<code class="inline">realpath</code>) before filesystem reads/writes, block shell metacharacters via <code class="inline">execve</code> array arguments, and require explicit human confirmation for irreversible state changes.</p>
    </div>
  </div>
  <h2 class="sub">Fail-Closed Behavior Under Policy Violations</h2>
  <p>
    In a fail-closed architecture, missing permissions, malformed JSON schemas, symlink escapes, or sandbox initialization errors immediately abort execution rather than falling back to host execution. Every denied attempt is emitted as a structured security telemetry event so security teams can distinguish misconfigured workflows from active prompt-injection probes.
  </p>
  <div class="code-block"><span class="code-cm"># Example fail-closed bubblewrap invocation for offline CBOM / migration verification</span>
bwrap --ro-bind /usr /usr --ro-bind /lib /lib --ro-bind /repo /workspace \
  --tmpfs /tmp --proc /proc --dev /dev --unshare-all --die-with-parent \
  --cap-drop ALL /workspace/bin/verify_pqc_migration --offline</div>
""",
        )
    )

    # PAGE 8: SECTION 06 - MODEL, WEIGHTS & RAG PROVENANCE
    pages.append(
        page_chrome(
            "SECTION 06 · ARTIFACT PROVENANCE",
            8,
            """
  <div class="kicker">Section 06 &middot; Supply-Chain Integrity</div>
  <h1 class="page-title">Cryptographic Provenance for Models, Weights &amp; RAG Corpora</h1>
  <p>
    An agentic system is only as trustworthy as its foundation weights, LoRA adapters, system prompts, Python/Node tool dependencies, and retrieval vector indices. Serialization formats such as <code class="inline">pickle</code> have historically enabled arbitrary code execution on model load, while unverified RAG ingestion allows attackers to plant dormant triggers in enterprise knowledge bases.
  </p>
  <h2 class="sub">Converging ML-BOM, SBOM, and CycloneDX 1.6 CBOM</h2>
  <p>
    Just as connected hardware requires SBOM and CBOM visibility, production AI platforms require a unified cryptographic inventory spanning software libraries, model artifacts, and encryption primitives:<a class="cite" href="#ref9">[9]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">AI Artifact Layer</th>
        <th style="width:36%;">Supply-Chain Integrity Risk</th>
        <th style="width:40%;">Cryptographic Provenance Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Model Weights &amp; Adapters</strong></td>
        <td>Backdoored checkpoints, unsafe pickle deserialization, or unverified HuggingFace mirrors.</td>
        <td>Safetensors format + SLSA provenance signed with ML-DSA-65 / Sigstore-compatible bundles.<a class="cite" href="#ref7">[7]</a></td>
      </tr>
      <tr>
        <td><strong>RAG Vector Documents</strong></td>
        <td>Unauthorized document edits or poisoned embeddings skewing agent reasoning.</td>
        <td>Per-document SHA-256 content hashes, tenant ACL tags, and signed ingestion receipts.</td>
      </tr>
      <tr>
        <td><strong>Inference &amp; Agent SDKs</strong></td>
        <td>Hidden weak PRNGs (<code class="inline">CWE-338</code>), outdated OpenSSL bindings, or hardcoded fallback keys.</td>
        <td>CycloneDX 1.6 CBOM generated via 6-language AST and compiled binary scanning.</td>
      </tr>
      <tr>
        <td><strong>Prompt &amp; Policy Bundles</strong></td>
        <td>Silent drift in system instructions or guardrail thresholds between deployments.</td>
        <td>Git commit signing + runtime hash verification before loading agent workflows.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Supply-Chain Rule</div>
    <p>Refuse to load unverified weight formats or unsigned tool plugins in production: bind model weights, system prompts, and CycloneDX CBOMs together under verifiable post-quantum signatures.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - AI INFRASTRUCTURE & SOVEREIGN CLOUDS
    pages.append(
        page_chrome(
            "SECTION 07 · AI INFRASTRUCTURE PQC",
            9,
            """
  <div class="kicker">Section 07 &middot; Infrastructure Readiness</div>
  <h1 class="page-title">Post-Quantum Readiness for AI Clusters &amp; Sovereign Clouds</h1>
  <p>
    Enterprise AI workloads concentrate high-value intellectual property inside GPU inference clusters, vector databases, feature stores, and long-retention observability lakes. Financial institutions, healthcare networks, and sovereign public-sector deployments often face 10-to-25-year data confidentiality requirements, making them prime HNDL targets today.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref11">[11]</a>
  </p>
  <h2 class="sub">Mapping Cryptographic Exposure Across the AI Stack</h2>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">Ingress &amp; API Gateways</div>
      <p>Terminate client prompts over TLS 1.3 with <code class="inline">X25519MLKEM768</code>. Audit fixed-size HTTP/gRPC header buffers so larger PQC certs do not trigger 502 drops.</p>
    </div>
    <div class="card">
      <div class="card-title">East-West GPU &amp; KV Traffic</div>
      <p>Protect multi-node tensor/KV-cache replication and retrieval queries across cloud availability zones with hybrid IPsec/WireGuard or mTLS.</p>
    </div>
    <div class="card">
      <div class="card-title">Vector DB &amp; Backup KMS</div>
      <p>Use AES-256-GCM data encryption keys (DEKs) wrapped via ML-KEM-1024 or hardware HSMs to protect archived embeddings and fine-tuning corpora.</p>
    </div>
  </div>
  <h2 class="sub">Avoiding Crypto-Agility Friction in High-Throughput Inference</h2>
  <p>
    While symmetric AES-256-GCM encryption remains quantum-resistant when paired with 256-bit keys (Grover's algorithm halves effective search security to 128 bits, which remains robust), asymmetric key wrapping and certificate chains require PQC replacement.<a class="cite" href="#ref1">[1]</a> Profiling handshake latency and connection-pool reuse ensures PQC adoption adds negligible overhead to token-streaming workloads: session resumption (PSK) amortizes KEM overhead across thousands of inference requests.
  </p>
  <div class="warn-box">
    <div class="warn-lbl">Buffer &amp; Header Caution</div>
    <p>Legacy reverse proxies, service-mesh sidecars, and enterprise WAFs configured with 4 KB TLS handshake or header limits frequently drop ML-DSA-65 certificate chains. Run buffer-agility and live handshake probes in staging before production cutover.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - AUTONOMOUS RED AGENT
    pages.append(
        page_chrome(
            "SECTION 08 · AUTONOMOUS VERIFICATION",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Continuous Security Testing</div>
  <h1 class="page-title">Autonomous Security Verification &amp; Bounded Red-Teaming</h1>
  <p>
    Static annual penetration tests cannot keep pace with daily prompt updates, new MCP connectors, and shifting TLS configurations. Leading security teams pair deterministic scanners with bounded autonomous Red Agents that continuously verify cryptographic posture and API boundaries without causing outages or SSRF hazards.
  </p>
  <div class="figure-wrap">
    {svg_red_agent_loop()}
    <div class="fig-cap">Figure 1.5: SSRF-safe autonomous Red Agent loop correlating live wire probes with CBOM intelligence before human-reviewed remediation.</div>
  </div>
  <h2 class="sub">Safety Controls for Autonomous Security Agents</h2>
  <ul class="clean-list">
    <li><strong>SSRF-Safe Target Resolution:</strong> Every outbound probe resolves hostnames through a hardened validator blocking loopback, link-local cloud metadata (<code class="inline">169.254.0.0/16</code>), and unauthorized internal subnets.</li>
    <li><strong>Non-Destructive Probe Catalog:</strong> Red Agents verify TLS cipher suites, PQC hybrid KEM support, certificate expiration, weak JWT algorithms (<code class="inline">alg:none</code> / HS256 confusion), and leaked debug endpoints without mutating production data.</li>
    <li><strong>Deterministic Fallback Paths:</strong> If an upstream LLM provider is unavailable or rate-limited, core verification playbooks continue executing deterministically so security monitoring never goes blind.</li>
    <li><strong>Human-Gated Remediation:</strong> Proposed code fixes and configuration diffs are staged inside an isolated sandbox and verified with unit/handshake tests before a human engineer merges them.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Operational Principle</div>
    <p>An autonomous security agent must operate under stricter cryptographic and network constraints than the workloads it tests: enforce SSRF guards, non-destructive probe limits, and human sign-off on every remediation.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - AUDIT TRAILS & NON-REPUDIATION
    pages.append(
        page_chrome(
            "SECTION 09 · TAMPER-EVIDENT AUDIT",
            11,
            """
  <div class="kicker">Section 09 &middot; Forensic Provenance</div>
  <h1 class="page-title">Tamper-Evident Audit Trails &amp; Non-Repudiation Receipts</h1>
  <p>
    When an autonomous agent approves an infrastructure change, generates a compliance dossier, or modifies repository state, regulators and incident responders ask three questions: <em>What did the agent see? Which policy allowed the action? Can we prove the log was not altered afterward?</em>
  </p>
  <h2 class="sub">Hash-Chained Execution Logs &amp; PQC Attestation</h2>
  <p>
    Standard plaintext application logs can be truncated or rewritten after a compromise. A cryptographic audit chain computes a SHA-256 digest over each canonical event record concatenated with the previous record's hash (<code class="inline">H_n = SHA256(H_{{n-1}} || canonical_event_n)</code>), periodically anchoring root digests with an ML-DSA-65 signature.
  </p>
  <div class="code-block"><span class="code-cm">// Canonical hash-chained audit receipt (secrets redacted prior to hashing)</span>
{{
  <span class="code-kw">"seq"</span>: <span class="code-num">4821</span>,
  <span class="code-kw">"timestamp_utc"</span>: <span class="code-ty">"2026-12-10T11:30:04Z"</span>,
  <span class="code-kw">"agent_svid"</span>: <span class="code-ty">"spiffe://quantzen.internal/agent/pqc-verifier"</span>,
  <span class="code-kw">"delegator"</span>: <span class="code-ty">"user:platform-lead"</span>,
  <span class="code-kw">"action"</span>: <span class="code-ty">"verify_tls_hybrid_kem"</span>,
  <span class="code-kw">"policy_hash"</span>: <span class="code-ty">"sha256:9f2c...a41e"</span>,
  <span class="code-kw">"prev_hash"</span>: <span class="code-ty">"sha256:3d18...770b"</span>,
  <span class="code-kw">"entry_hash"</span>: <span class="code-ty">"sha256:e49a...c02f"</span>
}}</div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Privacy-Preserving Redaction</div>
      <p>Hash sensitive prompt inputs or PII tokens with salted commitments or store encrypted blobs separately so audit verification never leaks confidential payloads.</p>
    </div>
    <div class="card">
      <div class="card-title">Automated Evidence Export</div>
      <p>Export self-contained verification bundles supporting ISO/IEC 27001, RBI cyber audit trails, and EU AI Act post-market monitoring obligations.<a class="cite" href="#ref4">[4]</a></p>
    </div>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - RUNTIME CBOM & AGILITY FRICTION
    pages.append(
        page_chrome(
            "SECTION 10 · RUNTIME CBOM",
            12,
            """
  <div class="kicker">Section 10 &middot; Codebase &amp; Runtime Visibility</div>
  <h1 class="page-title">Quantifying AI Runtime CBOM &amp; Cryptographic Agility Friction</h1>
  <p>
    AI platforms weave together Python orchestration frameworks, TypeScript/Node frontends, Go/Rust proxy sidecars, C/C++ inference engines, and Java enterprise connectors. Cryptographic weaknesses frequently hide inside transitive dependencies, custom JWT helpers, or legacy TLS wrappers rather than top-level application code.
  </p>
  <h2 class="sub">Six-Signal Discovery Across Agentic Codebases</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:25%;">Discovery Dimension</th>
        <th style="width:38%;">What Static &amp; Runtime Probes Uncover</th>
        <th style="width:37%;">Remediation Priority</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Multi-Language AST</strong></td>
        <td>Hardcoded RSA-2048, SHA-1, ECB mode, or static HMAC keys across Python, JS/TS, Go, Rust, Java, and C/C++.</td>
        <td>Replace hardcoded algorithms with policy-driven crypto providers and PQC-capable libraries.</td>
      </tr>
      <tr>
        <td><strong>Weak PRNGs (<code class="inline">CWE-338</code>)</strong></td>
        <td>Use of <code class="inline">random.random()</code> or <code class="inline">Math.random()</code> for agent session IDs, nonces, or CSRF tokens.</td>
        <td>Mandate OS CSPRNG (<code class="inline">secrets</code>, <code class="inline">crypto.randomBytes</code>) for all security-sensitive tokens.</td>
      </tr>
      <tr>
        <td><strong>Fixed-Buffer Friction</strong></td>
        <td>Fixed byte limits in C/Rust gateways or database columns (e.g., <code class="inline">VARCHAR(512)</code>) that truncate ML-DSA signatures.</td>
        <td>Refactor schema lengths and heap buffers prior to hybrid/PQC certificate rollout.</td>
      </tr>
      <tr>
        <td><strong>Live Wire Telemetry</strong></td>
        <td>eBPF <code class="inline">libssl</code> hooks revealing actual negotiated TLS groups and unencrypted internal hop connections.</td>
        <td>Eliminate plaintext east-west hops and enforce <code class="inline">X25519MLKEM768</code>.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Visibility First</div>
    <p>Generate a CycloneDX 1.6 Cryptographic Bill of Materials (CBOM) across every agent service, MCP server, and inference gateway before attempting PQC upgrades.<a class="cite" href="#ref12">[12]</a></p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - REGULATORY & STANDARDS ALIGNMENT
    pages.append(
        page_chrome(
            "SECTION 11 · COMPLIANCE & STANDARDS",
            13,
            """
  <div class="kicker">Section 11 &middot; Global Governance</div>
  <h1 class="page-title">Regulatory &amp; Standards Alignment: AI Governance Meets PQC</h1>
  <p>
    Organizations deploying autonomous AI across banking, healthcare, telecom, and public infrastructure face converging mandates from both AI governance frameworks and post-quantum transition schedules. Uniting cryptographic identity, secret isolation, and CBOM evidence satisfies multiple compliance regimes simultaneously.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Framework / Regulation</th>
        <th style="width:22%;">Jurisdiction &amp; Scope</th>
        <th style="width:54%;">Cryptographic &amp; Agentic Controls Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NIST AI RMF &amp; AI 600-1</strong></td>
        <td>United States / Global<a class="cite" href="#ref4">[4]</a></td>
        <td>Data provenance, access control, adversarial robustness, and traceable incident logging for generative &amp; agentic AI.</td>
      </tr>
      <tr>
        <td><strong>EU AI Act &amp; ISO/IEC 42001</strong></td>
        <td>European Union / Intl.<a class="cite" href="#ref11">[11]</a></td>
        <td>High-risk AI technical documentation, cybersecurity resilience, automatic logging, and human oversight gates.</td>
      </tr>
      <tr>
        <td><strong>India DPDP Act &amp; Rules</strong></td>
        <td>India (Full Rules May 2027)</td>
        <td>Reasonable security safeguards, encryption of personal data processed by AI pipelines, and verifiable breach logs.</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0 &amp; NIST IR 8547</strong></td>
        <td>US / Allied Systems<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a></td>
        <td>Phasing out classical RSA/ECC by 2030/2035 in favor of ML-KEM-1024, ML-DSA-87, and LMS/XMSS firmware signing.</td>
      </tr>
      <tr>
        <td><strong>OWASP LLM &amp; Agentic Top 10</strong></td>
        <td>Global AppSec<a class="cite" href="#ref5">[5]</a></td>
        <td>Mitigating Excessive Agency, Prompt Injection, Sensitive Information Disclosure, and Supply-Chain vulnerabilities.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Unified Evidence Strategy</div>
    <p>Instead of building separate compliance silos for AI safety and post-quantum migration, emit one SHA-256 hash-chained audit trail and CycloneDX CBOM covering both agent behavior and cryptographic posture.</p>
  </div>
""",
        )
    )

    # PAGE 14: SECTION 12 - HOW QUANTZEN ACCELERATES READINESS
    pages.append(
        page_chrome(
            "SECTION 12 · QUANTZEN ARCHITECTURE",
            14,
            """
  <div class="kicker">Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove</div>
  <h1 class="page-title">How QuantZen Accelerates Agentic AI &amp; PQC Readiness</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a three-stage <strong>Verify &rarr; Route &rarr; Prove</strong> architecture that brings cryptographic intelligence, sandboxed execution, and tamper-evident compliance into one human-governed workflow. Below we distinguish capabilities built and verified today from planned 2027+ extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>6-Language AST &amp; Offline Binary CBOM:</strong> Scans Python, JS/TS, Go, Rust, Java, and C/C++ agent codebases plus <code class="inline">.so/.dll/.exe</code> artifacts to produce CycloneDX 1.6 CBOMs and flag <code class="inline">CWE-338</code> weak PRNGs and fixed-buffer friction.</li>
        <li><strong>Fernet AEAD Vault &amp; Dual-Mode Hub:</strong> Separates encrypted integration credentials from agent reasoning with Live and Sandbox execution modes.</li>
        <li><strong>Bubblewrap Sandbox &amp; SHA-256 Audit Chain:</strong> Runs migration checks and tool validations inside fail-closed Linux namespaces with OpenSSL 3.5+ <code class="inline">ML-KEM-768</code>/<code class="inline">ML-DSA-65</code> self-tests and verifiable hash-chained receipts.</li>
        <li><strong>SSRF-Safe Autonomous Red Agent &amp; Qiskit Lab:</strong> Continuously probes authorized endpoints with deterministic fallback plus IBM Qiskit Shor/Grover resource modeling.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Agentic &amp; Cloud Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Automated PQC SVID Broker Integrations (2027):</strong> Native SPIFFE/SPIRE federation issuing hybrid ML-DSA-65 workload certificates across multi-cluster agent meshes.</li>
        <li><strong>MCP Manifest Attestation Registry (2027):</strong> Hardware-rooted signing and automated drift quarantine for enterprise Model Context Protocol tool catalogs.</li>
        <li><strong>Confidential GPU &amp; KMS Envelope Connectors (2028+):</strong> Turnkey ML-KEM-1024 key wrapping for distributed inference and sovereign vector-store clusters.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Human-Governed Autonomy</div>
    <p>QuantZen applies the same security principles to its own Autonomous Red Agent and Dual-Mode Hub that it recommends to enterprises: SSRF protection, vault-isolated secrets, sandboxed execution, and human-approved remediation.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Inventory Agent Crypto (CBOM)", "Scan all agent runtimes, MCP servers, and inference proxies to generate a CycloneDX 1.6 CBOM."),
        ("Eliminate Standing API Keys", "Replace static environment secrets with short-lived, scope-attenuated capability grants."),
        ("Isolate Secrets Behind a Vault", "Ensure raw OAuth/API credentials never enter LLM context windows or conversation logs."),
        ("Deploy Workload Identity (SVIDs)", "Bind every agent role to a short-lived SPIFFE identity attested at process/container launch."),
        ("Enable Hybrid TLS 1.3", "Enforce X25519MLKEM768 across orchestrators, MCP buses, and RAG vector databases."),
        ("Pin & Sign MCP Tool Schemas", "Verify SHA-256 / ML-DSA signatures on tool manifests to block runtime rug-pull mutations."),
        ("Enforce Kernel Sandboxing", "Run code analysis and file tools inside bubblewrap/seccomp with read-only mounts and network controls."),
        ("Guard Against SSRF & Pivoting", "Validate resolved target IPs against RFC 1918 and cloud metadata ranges before every outbound fetch."),
        ("Sign Models & RAG Pipelines", "Verify safetensors weights and ingestion hashes before loading models or retrieval corpora."),
        ("Emit Hash-Chained Audit Logs", "Record delegator ID, policy hash, and SHA-256 chain links for every autonomous action."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("SPIFFE / SVID:", "Workload identity framework issuing short-lived cryptographic X.509 or JWT identities based on platform attestation."),
        ("Capability Broker:", "Policy-enforcing proxy that swaps opaque agent credential references for time-bounded downstream tokens."),
        ("X25519MLKEM768:", "Hybrid TLS 1.3 key exchange pairing classical X25519 with NIST FIPS 203 ML-KEM-768 against HNDL attacks."),
        ("MCP Manifest Pinning:", "Verifying cryptographic hashes or ML-DSA signatures of tool definitions to prevent silent schema tampering."),
        ("Confused Deputy:", "Privilege escalation where an untrusted prompt tricks a privileged agent into misusing ambient credentials."),
        ("Hash-Chained Audit:", "Tamper-evident log linking each event SHA-256 digest to the previous record and a periodic PQC signature."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST AI 600-1: Artificial Intelligence Risk Management Framework: Generative AI Profile", "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"),
        ("[5]", "OWASP Top 10 for Large Language Model & Generative AI Applications", "https://genai.owasp.org/llm-top-10/"),
        ("[6]", "CNCF SPIFFE & SPIRE: Secure Production Identity Framework for Everyone", "https://spiffe.io/docs/latest/spiffe-about/overview/"),
        ("[7]", "OpenSSF SLSA: Supply-chain Levels for Software Artifacts Specification", "https://slsa.dev/spec/v1.0/"),
        ("[8]", "IETF TLS 1.3 Hybrid Key Exchange (X25519MLKEM768) & RFC 8446", "https://datatracker.ietf.org/doc/html/rfc8446"),
        ("[9]", "OWASP CycloneDX v1.6 Specification (CBOM & ML-BOM Support)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "Regulation (EU) 2024/1689: European Union Artificial Intelligence Act (EUR-Lex)", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"),
        ("[12]", "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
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
  <h1 class="page-title" style="font-size:17.5pt; margin-bottom:5px;">10-Step Agentic AI &amp; PQC Security Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.2pt;">Agentic AI &amp; Post-Quantum Security Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.2pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.3pt; line-height:1.35; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 005 (December 10, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/securing-agentic-ai-post-quantum-era">quantzenpqc.com/whitepapers/securing-agentic-ai-post-quantum-era</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Securing Agentic AI Systems in the Post-Quantum Era | QuantZen Whitepaper 005</title>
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
.mid {{ display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 44px; align-items: center; }}
.bar {{ width: 86px; height: 7px; border-radius: 99px; background: #13BCE5; margin-bottom: 22px; }}
h1 {{ font-family: 'InterDisplay', sans-serif; font-size: 50px; font-weight: 700; line-height: 1.08; letter-spacing: -0.028em; color: #071B35; margin-bottom: 18px; }}
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 22.5px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 005</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Securing Agentic AI Systems in the Post-Quantum Era</h1>
        <div class="sub">Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution &amp; Quantum-Safe Governance</div>
        <div class="tags">
          <span class="tag-dark">SPIFFE &amp; ML-DSA</span>
          <span class="tag-out">AEAD Secret Isolation</span>
          <span class="tag-cyan">X25519MLKEM768 &amp; Sandbox</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/securing-agentic-ai-post-quantum-era</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_005.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Securing Agentic AI Systems in the Post-Quantum Era"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution, and Quantum-Safe Governance for Autonomous Workflows (QuantZen Knowledge Series: Whitepaper 005)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Agentic AI Security", "Post-Quantum Cryptography", "SPIFFE", "ML-KEM", "ML-DSA", "MCP Security", "Bubblewrap Sandbox", "CBOM", "QuantZen"]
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
