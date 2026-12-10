#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 006
ZERO-DOWNTIME POST-QUANTUM MIGRATION FOR BANKING, PAYMENT RAILS,
AND SOVEREIGN CLOUD INFRASTRUCTURE
Hybrid TLS 1.3, HSM & KMS Envelope Modernization, eBPF Live-Wire Telemetry,
Fixed-Buffer Agility, and Sandboxed Verification
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_006_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003 / 004 / 005 / 006)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_006_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp006_build")
TMP_HTML = BUILD_DIR / "whitepaper_006.html"
TMP_COVER_HTML = BUILD_DIR / "cover_006.html"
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
    (1, "Cover: Zero-Downtime PQC Migration for Banking & Sovereign Cloud"),
    (2, "Executive Summary: Modernizing High-Availability Infrastructure Without Outages"),
    (3, "01 · Threat Surface Across Core Banking, Payment Rails & Sovereign Clouds"),
    (4, "02 · Static Discovery vs. Live-Wire Reality: 6-Language AST & eBPF Telemetry"),
    (5, "03 · Fixed-Buffer Agility Friction & Cryptographic Key Custody Provenance"),
    (6, "04 · Hybrid TLS 1.3 (X25519MLKEM768) & High-Throughput Gateway Sizing"),
    (7, "05 · Payment Switches, ISO 20022 Messaging & Interbank API Modernization"),
    (8, "06 · Sovereign Cloud KMS, CloudHSM & Hybrid Envelope Key Wrapping"),
    (9, "07 · Air-Gapped & On-Premises Perimeter Architecture for Regulated Enclaves"),
    (10, "08 · Sandboxed PQC Migration, OpenSSL 3.5+ Self-Tests & Canary Rollback"),
    (11, "09 · Quantum Resource Estimation, Mosca Risk Scoring & Asset Ranking"),
    (12, "10 · Continuous Red-Team Verification & SHA-256 Audit Receipts"),
    (13, "11 · Regulatory Convergence: RBI Q-SAFE, DPDP, NIST IR 8547 & EU DORA"),
    (14, "12 · How QuantZen Operationalizes Zero-Downtime PQC Migration"),
    (15, "13 · 10-Step Cutover Checklist, Glossary & Primary References"),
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
  font-size: 19.6pt;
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
  font-size: 10.1pt;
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
  font-size: 8.4pt;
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
  font-size: 9.5pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p, .card-white p {
  margin: 0;
  font-size: 8.7pt;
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
  font-size: 9pt;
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
ul.clean-list li { margin-bottom: 4px; font-size: 9.05pt; line-height: 1.4; }
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.3pt;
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
  font-size: 7.9pt;
}
.code-block {
  background: #0B1B30;
  color: #E2EEF9;
  border-radius: 8px;
  padding: 8px 11px;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.75pt;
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
  margin-bottom: 11px;
}
.cover-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 26pt;
  line-height: 1.09;
  letter-spacing: -0.028em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.2pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.75pt;
  line-height: 1.45;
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
  font-size: 8pt;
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
  font-size: 7.8pt;
  line-height: 1.3;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.3pt;
  line-height: 1.33;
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
    <div class="hdr-right">Banking, Payment Rails &amp; Sovereign Cloud PQC</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 006 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_architecture() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zero-downtime Verify, Route, and Prove architecture for banking, payment rails, and sovereign cloud PQC migration">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="18" y="20" width="166" height="236" rx="10" fill="#071B35"/>
  <text x="101" y="46" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="9.0" font-weight="700" fill="#8DE4FA" letter-spacing="0.7">CRITICAL INFRASTRUCTURE</text>
  <text x="101" y="62" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#C9DCF2">Zero-Downtime PQC Target</text>

  <rect x="32" y="78" width="138" height="36" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="101" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Core Banking &amp; CBS</text>
  <text x="101" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#9BD9F2">Air-Gapped &amp; On-Prem</text>

  <rect x="32" y="122" width="138" height="36" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="101" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Payment Switches</text>
  <text x="101" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#9BD9F2">UPI, ISO 20022, Card APIs</text>

  <rect x="32" y="166" width="138" height="36" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="101" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Cloud KMS &amp; HSMs</text>
  <text x="101" y="194" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#9BD9F2">ML-KEM Envelope Wrapping</text>

  <rect x="32" y="210" width="138" height="34" rx="6" fill="#1262C5"/>
  <text x="101" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Sovereign Enclaves</text>
  <text x="101" y="238" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#DCEEFF">Zero Secret Extraction</text>

  <rect x="202" y="20" width="440" height="72" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.3"/>
  <text x="220" y="42" font-family="InterDisplay, sans-serif" font-size="11.2" font-weight="700" fill="#071B35">1. VERIFY &middot; Unified Discovery &amp; Agility Telemetry</text>
  <text x="220" y="59" font-family="Inter, sans-serif" font-size="8.5" fill="#243247">6-language Tree-sitter AST + .jar/.so binary CBOM + 11-service AWS read-only scan</text>
  <text x="220" y="74" font-family="Inter, sans-serif" font-size="8.3" fill="#1262C5">eBPF libssl live wire probes + /cbom/agility fixed-buffer &amp; CWE-338 custody checks</text>

  <rect x="202" y="102" width="440" height="72" rx="9" fill="#F8FBFF" stroke="#13BCE5" stroke-width="1.3"/>
  <text x="220" y="124" font-family="InterDisplay, sans-serif" font-size="11.2" font-weight="700" fill="#071B35">2. ROUTE &middot; Sandboxed Hybrid PQC Cutover</text>
  <text x="220" y="141" font-family="Inter, sans-serif" font-size="8.5" fill="#243247">Stage X25519MLKEM768 TLS 1.3, ML-DSA-65 signing &amp; buffer fixes in bubblewrap</text>
  <text x="220" y="156" font-family="Inter, sans-serif" font-size="8.3" fill="#0B6A85">OpenSSL 3.5+ roundtrip self-tests + canary validation + human-in-the-loop PRs</text>

  <rect x="202" y="184" width="440" height="72" rx="9" fill="#071B35"/>
  <text x="220" y="206" font-family="InterDisplay, sans-serif" font-size="11.2" font-weight="700" fill="#8DE4FA">3. PROVE &middot; Continuous Audit &amp; Regulator Packs</text>
  <text x="220" y="223" font-family="Inter, sans-serif" font-size="8.5" fill="#E2EEF9">SHA-256 hash-chained evidence + SSRF-safe Red Agent downgrade verification</text>
  <text x="220" y="238" font-family="Inter, sans-serif" font-size="8.3" fill="#6BE2F7">Aligned to RBI Q-SAFE, DPDP Rules, NIST IR 8547, CNSA 2.0, EU DORA &amp; PCI-DSS</text>
</svg>
"""


def svg_payment_hndl_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cryptographic exposure points across banking gateways, payment switches, and cloud storage">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="70" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">Mobile &amp; API Ingress</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">ECDHE P-256 TLS 1.3 &amp;</text>
  <text x="87" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">RS256 OAuth / JWT</text>
  <text x="87" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#9A5E00">HNDL Wire Target</text>

  <line x1="160" y1="53" x2="184" y2="53" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,49 192,53 184,57" fill="#1262C5"/>

  <rect x="192" y="18" width="150" height="70" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="267" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">Payment Switch Bus</text>
  <text x="267" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">ISO 8583 / ISO 20022</text>
  <text x="267" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">fixed 4 KB mTLS buffers</text>
  <text x="267" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Truncation Risk</text>

  <line x1="342" y1="53" x2="366" y2="53" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,49 374,53 366,57" fill="#1262C5"/>

  <rect x="374" y="18" width="144" height="70" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="446" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">Core Banking &amp; HSM</text>
  <text x="446" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">RSA-2048 key wrapping</text>
  <text x="446" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">&amp; legacy PKCS#11 calls</text>
  <text x="446" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#991B1B">Custody Bottleneck</text>

  <line x1="518" y1="53" x2="542" y2="53" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,49 550,53 542,57" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="70" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">Archive Lake</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">10-25 yr KYC, ledger</text>
  <text x="608" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">&amp; forensic logs</text>
  <text x="608" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Long-Horizon PII</text>

  <rect x="14" y="102" width="652" height="58" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="121" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#0E6942">Zero-Downtime Mitigation Controls (Phased Without Rip-and-Replace)</text>
  <text x="112" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">X25519MLKEM768 Edge</text>
  <text x="274" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Buffer &amp; Schema Expansion</text>
  <text x="444" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Hybrid KMS / HSM Envelope</text>
  <text x="592" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">SHA-256 + ML-DSA Proof</text>
</svg>
"""


def svg_hybrid_tls_handshake() -> str:
    return """
<svg viewBox="0 0 680 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hybrid TLS 1.3 handshake combining X25519 and ML-KEM-768 without breaking legacy clients">
  <rect x="0" y="0" width="680" height="168" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="18" width="176" height="132" rx="9" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="104" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Payment / API Client</text>
  <rect x="30" y="52" width="148" height="36" rx="6" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="104" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">ClientHello KeyShare</text>
  <text x="104" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#1262C5">X25519 (32B) + ML-KEM (1184B)</text>
  <rect x="30" y="98" width="148" height="38" rx="6" fill="#EDF7FD" stroke="#9BD9F2"/>
  <text x="104" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#0E4D9C">Dual Key Derivation</text>
  <text x="104" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#243247">HKDF(ss_x25519 || ss_mlkem)</text>

  <line x1="192" y1="68" x2="246" y2="68" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="246,64 254,68 246,72" fill="#1262C5"/>
  <text x="223" y="60" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#1262C5">1-RTT</text>

  <rect x="254" y="18" width="176" height="132" rx="9" fill="#071B35"/>
  <text x="342" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Crypto-Agile TLS Gateway</text>
  <rect x="268" y="52" width="148" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="342" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">OpenSSL 3.5+ Provider</text>
  <text x="342" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Hybrid KEM + ECDSA/ML-DSA</text>
  <rect x="268" y="98" width="148" height="38" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="342" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">eBPF Live Wire Probe</text>
  <text x="342" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#9BD9F2">Verify negotiated group</text>

  <line x1="430" y1="84" x2="484" y2="84" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="484,80 492,84 484,88" fill="#0E6942"/>
  <text x="461" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#0E6942">mTLS</text>

  <rect x="492" y="18" width="172" height="132" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="578" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Core Switch / Microservice</text>
  <rect x="506" y="54" width="144" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="578" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Zero-Downtime Fallback</text>
  <text x="578" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Legacy partners keep TLS 1.3</text>
  <rect x="506" y="100" width="144" height="36" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="578" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Session Ticket Reuse</text>
  <text x="578" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Amortizes KEM CPU cost</text>
</svg>
"""


def svg_airgap_perimeter() -> str:
    return """
<svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Air-gapped sovereign perimeter deployment with zero external telemetry or secret exfiltration">
  <rect x="0" y="0" width="680" height="166" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="430" height="134" rx="10" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="229" y="34" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Sovereign / Banking Air-Gapped Enclave (No Outbound Internet)</text>

  <rect x="28" y="48" width="124" height="86" rx="7" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="90" y="68" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Code &amp; Binaries</text>
  <text x="90" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">6-Lang AST + .jar/.so</text>
  <text x="90" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">Local eBPF Wire Hook</text>
  <text x="90" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#1262C5">Read-Only Mount</text>

  <line x1="152" y1="91" x2="174" y2="91" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="174,87 182,91 174,95" fill="#1262C5"/>

  <rect x="182" y="48" width="124" height="86" rx="7" fill="#071B35"/>
  <text x="244" y="68" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#8DE4FA">Local QuantZen Core</text>
  <text x="244" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#E2EEF9">Offline CBOM Engine</text>
  <text x="244" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#E2EEF9">Bubblewrap Sandbox</text>
  <text x="244" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#6BE2F7">Deterministic Mode</text>

  <line x1="306" y1="91" x2="328" y2="91" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="328,87 336,91 328,95" fill="#1262C5"/>

  <rect x="336" y="48" width="94" height="86" rx="7" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="383" y="68" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Local HSM</text>
  <text x="383" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">Metadata Only</text>
  <text x="383" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">0 Secret Reads</text>
  <text x="383" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#0E6942">Key Custody Map</text>

  <line x1="444" y1="91" x2="478" y2="91" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="478,87 486,91 478,95" fill="#0E6942"/>

  <rect x="486" y="24" width="180" height="118" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="576" y="46" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#0E6942">Signed Evidence Export</text>
  <text x="576" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">CycloneDX 1.6 CBOM JSON</text>
  <text x="576" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">SHA-256 Hash-Chained Log</text>
  <text x="576" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Board / RBI Q-SAFE Dossier</text>
  <rect x="506" y="108" width="140" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="576" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" font-weight="700" fill="#0E6942">Zero Raw Source Exits</text>
</svg>
"""


def svg_sandbox_verification() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-gate zero-downtime PQC migration pipeline with bubblewrap sandbox and canary rollback">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="22" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="89" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. Buffer &amp; Patch Stage</text>
  <text x="89" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Widen fixed buffers,</text>
  <text x="89" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">inject hybrid KEM/DSA</text>
  <text x="89" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">provider config</text>
  <text x="89" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#1262C5">/code-simulate Diff</text>

  <line x1="162" y1="79" x2="184" y2="79" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,75 192,79 184,83" fill="#1262C5"/>

  <rect x="192" y="22" width="152" height="114" rx="8" fill="#071B35"/>
  <text x="268" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Build</text>
  <text x="268" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Compile &amp; run regression</text>
  <text x="268" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tests in fail-closed</text>
  <text x="268" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Linux namespaces</text>
  <text x="268" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#6BE2F7">--unshare-all Sandbox</text>

  <line x1="344" y1="79" x2="366" y2="79" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,75 374,79 366,83" fill="#1262C5"/>

  <rect x="374" y="22" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="448" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. OpenSSL 3.5+ Probe</text>
  <text x="448" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">ML-KEM-768 &amp; ML-DSA-65</text>
  <text x="448" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">roundtrip + p99 latency</text>
  <text x="448" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">budget check</text>
  <text x="448" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#0E4D9C">Canary 1% Traffic</text>

  <line x1="522" y1="79" x2="544" y2="79" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="544,75 552,79 544,83" fill="#0E6942"/>

  <rect x="552" y="22" width="112" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Signed Cutover</text>
  <text x="608" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human PR sign-off</text>
  <text x="608" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">+ instant fallback</text>
  <text x="608" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">+ audit receipt</text>
  <text x="608" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#0E6942">Zero Outage SLA</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 006</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure</h1>
  <div class="cover-sub">Hybrid TLS 1.3, HSM &amp; KMS Envelope Modernization, eBPF Live-Wire Telemetry, Fixed-Buffer Agility, and Sandboxed Verification</div>
  <p class="cover-desc">
    Financial institutions, national payment switches, and sovereign cloud operators must transition from RSA and ECC to NIST-standardized post-quantum cryptography without disrupting 99.999% transaction SLAs or exposing keys outside controlled perimeters. This architectural guide details a phased Verify, Route, and Prove methodology uniting multi-language CBOM discovery, Linux eBPF wire telemetry, buffer-agility remediation, and sandboxed hybrid cutovers.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_architecture()}
    <div class="fig-cap">Figure 1.1: Zero-downtime Verify, Route, and Prove architecture across core banking, payment switches, HSM/KMS envelopes, and sovereign enclaves.</div>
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
      <div class="meta-val">Banking CISOs, Payment Switch Architects, Sovereign Cloud &amp; PKI/HSM Leads</div>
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
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 006 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Modernizing High-Availability Infrastructure Without Rip-and-Replace</h1>
  <div class="lead-bar">
    Banks, payment networks, and sovereign cloud operators cannot freeze settlement rails for multi-year rewrites, yet leaving RSA-2048 and ECDSA P-256 uninventoried exposes multi-decade financial and citizen archives to Harvest Now, Decrypt Later (HNDL) capture and approaching regulatory deadlines.
  </div>
  <p>
    Public-key cryptography underpins every interbank TLS tunnel, UPI and ISO 20022 API gateway, card HSM key-wrapping hierarchy, and cloud KMS envelope. Under NIST IR 8547 and NSA CNSA 2.0, classical RSA and elliptic-curve cryptography face structured deprecation starting in 2030, while India's RBI Q-SAFE expert committee, DPDP Rules (full enforcement May 13, 2027), and the European Union's DORA framework already demand verifiable cryptographic visibility and safeguard governance.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref6">[6]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <p>
    However, upgrading production financial infrastructure is uniquely unforgiving. A 2,420-byte ML-DSA-44 or 3,309-byte ML-DSA-65 signature can silently overflow a fixed 512-byte C buffer or SQL certificate column inside a payment middleware component, triggering outage cascades during peak settlement hours.<a class="cite" href="#ref2">[2]</a> Rip-and-replace approaches fail because legacy core banking modules, vendor binaries, and multi-cloud KMS policies interact in ways spreadsheets never capture.
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Static vs. Wire Blind Spots</div>
      <p>Source scans miss dynamically linked <code class="inline">libssl</code> libraries and stale sidecar proxies; live eBPF wire probes verify what actually traverses the network.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Buffer &amp; Schema Truncation</div>
      <p>Larger FIPS 203/204 keys and certificates break fixed <code class="inline">char[]</code> buffers, HTTP header caps, and database <code class="inline">VARCHAR</code> fields unless remediated early.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Sovereign Perimeter Rules</div>
      <p>Regulated banking and public-sector enclaves cannot upload proprietary source code or HSM secrets to external SaaS scanners.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Continuous Audit Burden</div>
      <p>Regulators require provable, tamper-evident evidence linking discovered risks, sandbox tests, and production cutover approvals.</p>
    </div>
  </div>
  <h2 class="sub">Three-Stage Zero-Downtime Operating Model</h2>
  <ul class="clean-list">
    <li><strong>Verify:</strong> Combine 6-language AST parsing, offline binary scanning, 11-service read-only cloud discovery, and eBPF live wire telemetry into one CycloneDX 1.6 CBOM.<a class="cite" href="#ref9">[9]</a></li>
    <li><strong>Route:</strong> Stage hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3, buffer expansions, and ML-KEM/ML-DSA transitions inside fail-closed <code class="inline">bubblewrap</code> sandboxes with OpenSSL 3.5+ roundtrip checks.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a></li>
    <li><strong>Prove:</strong> Emit SHA-256 hash-chained audit receipts and SSRF-safe Red Agent verification dossiers mapped to RBI Q-SAFE, DPDP, NIST IR 8547, and EU DORA.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Zero-downtime PQC migration is an engineering discipline, not a single certificate swap: discover static and live-wire cryptography locally, resolve fixed-buffer friction in sandboxes, and roll out hybrid KEM/signature upgrades behind canary fallback gates.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - THREAT SURFACE
    pages.append(
        page_chrome(
            "SECTION 01 · THREAT SURFACE",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Financial &amp; Sovereign Risk Map</div>
  <h1 class="page-title">Threat Surface Across Core Banking, Payment Rails &amp; Sovereign Clouds</h1>
  <p>
    Modern financial and sovereign architectures span decades of technology layers: COBOL or Java core ledgers, C/Go payment switches, REST/JSON API gateways, cloud object stores, and hardware security modules. Adversaries do not need a fault-tolerant quantum computer today to exploit asymmetric weaknesses tomorrow.
  </p>
  <div class="figure-wrap">
    {svg_payment_hndl_flow()}
    <div class="fig-cap">Figure 1.2: End-to-end cryptographic exposure from mobile/API ingress through payment switches, HSMs, and multi-decade archives.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Infrastructure Layer</th>
        <th style="width:38%;">Primary Quantum &amp; Agility Vulnerability</th>
        <th style="width:39%;">Zero-Downtime Architectural Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>API Gateways &amp; Mobile Apps</strong></td>
        <td>Classical ECDHE/RSA TLS 1.2/1.3 handshakes captured for HNDL decryption of PII and session credentials.</td>
        <td>Deploy hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 at ingress load balancers with PSK resumption.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
      <tr>
        <td><strong>Payment Switches (UPI / ISO 20022)</strong></td>
        <td>Fixed 2 KB to 4 KB header buffers and partner mTLS caches failing under ML-DSA-65 certificate chains.</td>
        <td>Pre-audit buffer limits via <code class="inline">/cbom/agility</code> and run staged dual-certificate canary endpoints.</td>
      </tr>
      <tr>
        <td><strong>Core Banking &amp; Legacy Binaries</strong></td>
        <td>Compiled <code class="inline">.jar</code>/<code class="inline">.so</code> dependencies calling deprecated SHA-1, 3DES, or non-CSPRNG (<code class="inline">CWE-338</code>) token generators.</td>
        <td>Offline binary CBOM inspection inside air-gapped perimeters paired with provider abstraction.</td>
      </tr>
      <tr>
        <td><strong>Cloud KMS &amp; Hardware HSMs</strong></td>
        <td>Unmapped RSA-2048 key-wrapping trees across EBS, RDS, S3, and Secrets Manager without rotation readiness.</td>
        <td>Read-only metadata custody mapping (<code class="inline">/cbom/provenance</code>) and hybrid ML-KEM-1024 envelope wrapping.</td>
      </tr>
      <tr>
        <td><strong>Regulatory &amp; KYC Archives</strong></td>
        <td>10-to-25-year retention requirements exceeding Mosca's theorem threshold (<code class="inline">X + Y &gt; Z</code>).<a class="cite" href="#ref7">[7]</a></td>
        <td>Prioritize archive re-encryption and PQC-signed SHA-256 integrity proofs ahead of external rails.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Operational Caution</div>
    <p>In high-volume payment switching, an unannounced certificate size jump or strict mutual-TLS buffer failure causes immediate settlement timeouts. Agility verification must precede every production cryptographic upgrade.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - STATIC VS LIVE WIRE TELEMETRY
    pages.append(
        page_chrome(
            "SECTION 02 · STATIC & LIVE WIRE",
            4,
            """
  <div class="kicker">Section 02 &middot; Cryptographic Visibility</div>
  <h1 class="page-title">Static Discovery vs. Live-Wire Reality: 6-Language AST &amp; eBPF Telemetry</h1>
  <p>
    Enterprise cryptographic inventories fail when they rely solely on certificate scanners or package-manifest parsers. A repository's <code class="inline">pom.xml</code> or <code class="inline">package.json</code> may list a modern TLS library while a legacy payment adapter actually links an older system <code class="inline">libssl.so</code> at runtime or negotiates TLS 1.2 RSA fallback with an external clearing partner.
  </p>
  <h2 class="sub">Layer 1: 6-Language Tree-Sitter AST &amp; Compiled Binary Inspection</h2>
  <p>
    Deep discovery begins with syntax-aware Abstract Syntax Tree (AST) parsing across <strong>C/C++, Java, Kotlin, Go, Python, and JS/TS</strong>, paired with offline inspection of compiled <code class="inline">.jar</code>, <code class="inline">.war</code>, <code class="inline">.class</code>, <code class="inline">.so</code>, <code class="inline">.dll</code>, and <code class="inline">.exe</code> artifacts. Unlike regex grep, AST call-graph analysis distinguishes harmless variable names from actual cryptographic primitive invocations, cipher modes (ECB vs. GCM), and key bit-lengths.
  </p>
  <h2 class="sub">Layer 2: Read-Only Linux eBPF <code class="inline">libssl</code> Live-Wire Probing</h2>
  <p>
    To verify production behavior without deploying invasive TLS-decrypting proxies or reading plaintext payloads, opt-in Linux BCC eBPF uprobes attach read-only to <code class="inline">libssl</code> handshake functions. The probe records only negotiated protocol versions, cipher suites, key-exchange groups (such as <code class="inline">X25519</code> vs. <code class="inline">X25519MLKEM768</code>), and process PIDs, then correlates live sockets against the static CycloneDX 1.6 CBOM.<a class="cite" href="#ref9">[9]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Telemetry Signal</th>
        <th style="width:38%;">Static AST &amp; Binary CBOM</th>
        <th style="width:38%;">Linux eBPF <code class="inline">libssl</code> Live Probe</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Visibility Scope</strong></td>
        <td>Source repositories, transitive lockfiles, and vendor binary libraries at rest.</td>
        <td>Actual negotiated TLS/mTLS ciphers and key-exchange groups on live hosts.</td>
      </tr>
      <tr>
        <td><strong>Shadow Crypto Detection</strong></td>
        <td>Finds hardcoded keys, weak PRNGs, and dormant legacy crypto helpers.</td>
        <td>Exposes runtime <code class="inline">LD_LIBRARY_PATH</code> overrides and unexpected TLS 1.2 downgrades.</td>
      </tr>
      <tr>
        <td><strong>Data Sensitivity</strong></td>
        <td>Inspects local AST and symbol tables inside the private perimeter.</td>
        <td>Reads handshake metadata only; never captures customer PII or HTTP bodies.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Drift Elimination</div>
    <p>Correlating static CycloneDX 1.6 CBOMs with live eBPF <code class="inline">libssl</code> probes closes the gap between what engineering believes is deployed and what payment servers actually negotiate on the wire.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - BUFFER AGILITY & PROVENANCE
    pages.append(
        page_chrome(
            "SECTION 03 · AGILITY & CUSTODY",
            5,
            """
  <div class="kicker">Section 03 &middot; Pre-Migration Engineering</div>
  <h1 class="page-title">Fixed-Buffer Agility Friction &amp; Cryptographic Key Custody Provenance</h1>
  <p>
    Most PQC migration outages are not mathematical failures; they are memory, schema, and key-custody failures. Classical ECDSA P-256 signatures fit comfortably in 64 bytes and X.509 certificates fit inside 1.5 KB. NIST FIPS 203 and FIPS 204 artifacts expand those footprints by 10x to 50x.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a>
  </p>
  <h2 class="sub">Detecting Fixed-Size Buffers Before Cutover (<code class="inline">/cbom/agility</code>)</h2>
  <p>
    Automated agility scoring inspects C/C++ stack arrays (<code class="inline">char sig[256]</code>, <code class="inline">uint8_t key[64]</code>), Java <code class="inline">ByteBuffer.allocate(512)</code> calls, Node <code class="inline">Buffer.alloc</code> ceilings, and SQL DDL columns (<code class="inline">cert_pem VARCHAR(2048)</code>). Every site where a fixed allocation falls below ML-KEM-768 (1,184 B public key / 1,088 B ciphertext) or ML-DSA-65 (1,952 B public key / 3,309 B signature) is scored as high-friction prior to rollout.
  </p>
  <div class="code-block"><span class="code-cm">// High-friction pattern flagged by fixed-buffer agility analysis</span>
<span class="code-kw">typedef struct</span> {
    <span class="code-ty">uint8_t</span> pubkey[<span class="code-num">128</span>];    <span class="code-cm">// Overflow risk: ML-DSA-65 requires 1,952 bytes</span>
    <span class="code-ty">uint8_t</span> signature[<span class="code-num">512</span>]; <span class="code-cm">// Overflow risk: ML-DSA-65 requires 3,309 bytes</span>
} gateway_auth_frame_t;</div>
  <h2 class="sub">Key Custody Provenance &amp; Weak PRNG Hygiene (<code class="inline">/cbom/provenance</code>)</h2>
  <p>
    Replacing RSA with ML-KEM achieves nothing if private keys remain hardcoded in config files or session nonces rely on predictable PRNGs. Key custody provenance classifies every discovered key reference by storage tier (<code class="inline">HARDCODED_IN_CODE</code>, filesystem PEM, environment secret, or Cloud KMS/HSM) without ever printing or exfiltrating raw key material. Simultaneously, AST checks flag <code class="inline">CWE-338</code> weak PRNGs and non-constant-time signature or MAC comparisons that invite timing side-channels.
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Buffer &amp; Schema Remediation</div>
      <p>Replace fixed byte arrays with length-prefixed dynamic allocations and expand X.509/JWT database columns to 16 KB+ before enabling hybrid chains.</p>
    </div>
    <div class="card">
      <div class="card-title">HSM/KMS Custody Promotion</div>
      <p>Migrate <code class="inline">HARDCODED_IN_CODE</code> and PEM keys into hardware-backed HSMs or KMS envelopes with explicit rotation policies and zero secret logging.</p>
    </div>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - HYBRID TLS 1.3 & GATEWAY SIZING
    pages.append(
        page_chrome(
            "SECTION 04 · HYBRID TLS 1.3",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Wire-Speed PQC Transport</div>
  <h1 class="page-title">Hybrid TLS 1.3 (<code class="inline">X25519MLKEM768</code>) &amp; High-Throughput Gateway Sizing</h1>
  <p>
    For external banking APIs, mobile backends, and inter-datacenter service meshes, IETF hybrid TLS 1.3 (<code class="inline">X25519MLKEM768</code>) delivers immediate protection against HNDL harvesting while preserving classical security guarantees.<a class="cite" href="#ref8">[8]</a> Session keys combine both shared secrets via HKDF, so traffic stays confidential unless both X25519 and ML-KEM-768 are broken.
  </p>
  <div class="figure-wrap">
    {svg_hybrid_tls_handshake()}
    <div class="fig-cap">Figure 1.3: 1-RTT hybrid TLS 1.3 negotiation at the gateway edge with eBPF cipher verification and zero-downtime partner fallback.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">NIST / IETF Primitive</th>
        <th style="width:17%;">Standard</th>
        <th style="width:23%;">Key / Ciphertext or Sig</th>
        <th style="width:36%;">Production Gateway Engineering Note</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>X25519MLKEM768</strong></td>
        <td>IETF + FIPS 203<a class="cite" href="#ref1">[1]</a></td>
        <td class="num">1,216 B share / 1,120 B ct</td>
        <td>Fits inside standard 10-packet TCP IW10 window; minimal impact on 1-RTT latency.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024</strong></td>
        <td>NIST FIPS 203<a class="cite" href="#ref1">[1]</a></td>
        <td class="num">1,568 B pk / 1,568 B ct</td>
        <td>CNSA 2.0 Level 5 target for sovereign backbones and KMS envelope key wrapping.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65</strong></td>
        <td>NIST FIPS 204<a class="cite" href="#ref2">[2]</a></td>
        <td class="num">1,952 B pk / 3,309 B sig</td>
        <td>Requires wider TLS server-cert fragment buffers and HTTP/gRPC header limits (16 KB+).</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s</strong></td>
        <td>NIST FIPS 205<a class="cite" href="#ref3">[3]</a></td>
        <td class="num">32 B pk / 7,856 B sig</td>
        <td>Ideal for offline root CAs and software release manifests where verification speed dominates.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Throughput Guidance</div>
    <p>Keep TLS 1.3 session resumption (PSK) enabled on high-TPS payment gateways so full hybrid KEM handshakes occur only on new connections, keeping steady-state CPU and p99 latency overhead under strict banking SLA budgets.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - PAYMENT SWITCHES & ISO 20022
    pages.append(
        page_chrome(
            "SECTION 05 · PAYMENT RAILS",
            7,
            """
  <div class="kicker">Section 05 &middot; Financial Rail Modernization</div>
  <h1 class="page-title">Payment Switches, ISO 20022 Messaging &amp; Interbank API Modernization</h1>
  <p>
    Payment networks operate as multi-party ecosystems: a single acquiring bank cannot unilaterally mandate pure ML-DSA signatures across hundreds of issuing banks, PSPs, and merchant aggregators overnight. Zero-downtime migration separates internal switch hardening from phased external partner cutovers.
  </p>
  <h2 class="sub">Four-Phase Payment Rail Transition</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Phase A: East-West Internal Tunnels</div>
      <p>Upgrade switch-to-database, switch-to-fraud-engine, and cross-DC replication links to hybrid <code class="inline">X25519MLKEM768</code> mTLS where both endpoints are internally controlled.</p>
    </div>
    <div class="card">
      <div class="card-title">Phase B: Dual-Algorithm API Gateways</div>
      <p>Serve hybrid key exchange alongside classical TLS 1.3 cipher negotiation so PQC-ready fintech SDKs upgrade immediately without dropping legacy terminals.</p>
    </div>
    <div class="card">
      <div class="card-title">Phase C: ISO 20022 &amp; JWT Detachment</div>
      <p>Enforce detached JWS / XMLDSig dual-signature headers (ECDSA + ML-DSA-65) on high-value settlement batches while preserving schema backward compatibility.</p>
    </div>
    <div class="card">
      <div class="card-title">Phase D: Symmetric MAC &amp; HSM Bridge</div>
      <p>Verify symmetric HMAC-SHA-256 / AES-256 MACs on ISO 8583 fields (already quantum-resilient at 256 bits) while planning vendor HSM firmware PQC upgrades.<a class="cite" href="#ref12">[12]</a></p>
    </div>
  </div>
  <h2 class="sub">Protecting API Tokens Against JWT &amp; OAuth Cryptographic Downgrades</h2>
  <p>
    During hybrid migration, payment APIs often accept both classical RS256/ES256 tokens and newer PQC-signed assertions. Gateways must pin allowed signing algorithms per <code class="inline">kid</code> (Key ID), reject <code class="inline">alg:none</code> and symmetric/asymmetric key confusion, and shorten access-token TTLs so harvested bearer assertions expire long before offline cryptanalysis could matter.
  </p>
  <div class="warn-box">
    <div class="warn-lbl">Partner Compatibility Rule</div>
    <p>Never disable classical RSA/ECDSA verification on multi-bank clearing endpoints until network-wide telemetry confirms 100% of active counterparties have completed hybrid interoperability testing.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - CLOUD KMS & HSM ENVELOPES
    pages.append(
        page_chrome(
            "SECTION 06 · KMS & HSM ENVELOPES",
            8,
            """
  <div class="kicker">Section 06 &middot; Cloud &amp; Envelope Architecture</div>
  <h1 class="page-title">Sovereign Cloud KMS, CloudHSM &amp; Hybrid Envelope Key Wrapping</h1>
  <p>
    Cloud-hosted banking workloads and sovereign data platforms disperse cryptographic keys across dozens of managed services: object buckets, relational databases, block volumes, load balancers, and secret vaults. Before rotating key-wrapping hierarchies toward PQC, teams need an accurate, read-only cloud CBOM.
  </p>
  <h2 class="sub">11-Service Read-Only Cloud Cryptographic Discovery</h2>
  <p>
    Least-privilege IAM discovery audits metadata across <strong>KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, and Secrets Manager</strong> without ever calling secret-retrieval APIs such as <code class="inline">get_secret_value</code>. This surfaces legacy RSA-2048 KMS wrapping keys, expiring ACM certificates, unencrypted EBS/RDS snapshots, and TLS 1.2 ALB security policies in minutes.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Cloud / HSM Tier</th>
        <th style="width:36%;">Quantum Exposure Assessment</th>
        <th style="width:40%;">Zero-Downtime Modernization Pattern</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Data-at-Rest Bulk (AES-256)</strong></td>
        <td>AES-256-GCM retains 128-bit post-quantum strength against Grover's algorithm.<a class="cite" href="#ref1">[1]</a></td>
        <td>Keep AES-256-GCM data encryption keys (DEKs); focus rotation on legacy AES-128 or 3DES volumes.</td>
      </tr>
      <tr>
        <td><strong>KEK Envelope Wrapping</strong></td>
        <td>Asymmetric RSA-OAEP / ECDH key transport for DEKs is vulnerable to Shor's algorithm.</td>
        <td>Wrap DEKs using ML-KEM-1024 or symmetric KMS root keys inside FIPS 140-3 / CloudHSM boundaries.</td>
      </tr>
      <tr>
        <td><strong>BYOK / HYOK Sovereign Keys</strong></td>
        <td>External key-import tokens traditionally wrap customer key material with RSA-2048/4096.</td>
        <td>Audit HSM vendor PQC firmware roadmaps and establish dual-custody re-wrapping workflows.</td>
      </tr>
      <tr>
        <td><strong>Edge Load Balancers (ALB)</strong></td>
        <td>Default TLS security policies lag behind <code class="inline">X25519MLKEM768</code> hybrid key share groups.</td>
        <td>Enable PQC-capable TLS 1.3 policies on edge listeners and verify via live handshake probes.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Storage Migration Efficiency</div>
    <p>Organizations do not need to decrypt and re-encrypt petabytes of AES-256-GCM banking data at rest; upgrading the asymmetric key-encapsulation layer (KEK) and transport TLS eliminates the primary quantum exposure at low cost.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - AIR-GAPPED SOVEREIGN PERIMETER
    pages.append(
        page_chrome(
            "SECTION 07 · AIR-GAPPED DEPLOYMENT",
            9,
            f"""
  <div class="kicker">Section 07 &middot; Sovereign Perimeter Security</div>
  <h1 class="page-title">Air-Gapped &amp; On-Premises Perimeter Architecture for Regulated Enclaves</h1>
  <p>
    Core banking datacenters, defense networks, and national digital public infrastructure strictly prohibit sending proprietary source code, compiled binaries, network topologies, or cryptographic inventories to third-party cloud SaaS platforms. Security tooling must execute natively inside air-gapped or private-VPC perimeters with zero external dependencies.
  </p>
  <div class="figure-wrap">
    {svg_airgap_perimeter()}
    <div class="fig-cap">Figure 1.4: Sovereign on-premises deployment executing AST, binary CBOM, eBPF telemetry, and sandboxed validation with zero outbound data transfer.</div>
  </div>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">Zero Cloud Telemetry</div>
      <p>All AST parsers, binary scanners, and policy evaluators run locally with outbound internet disabled and deterministic rulepacks.</p>
    </div>
    <div class="card">
      <div class="card-title">Zero Secret Extraction</div>
      <p>Cloud/HSM metadata connectors inspect key algorithms and rotation states without reading private key bytes or secret values.</p>
    </div>
    <div class="card">
      <div class="card-title">Portable Evidence Packs</div>
      <p>Export self-contained CycloneDX 1.6 CBOMs and SHA-256 signed compliance reports across air-gap transfer gates for auditors.</p>
    </div>
  </div>
  <h2 class="sub">Deterministic Fallback Under Offline Constraints</h2>
  <p>
    AI-assisted remediation copilots inside regulated enclaves must support local or VPC-hosted models alongside deterministic rule-based fallbacks. If an internal LLM endpoint is unavailable or throttled during an incident, core discovery, buffer-agility scoring, and compliance evidence generation continue uninterrupted.
  </p>
""",
        )
    )

    # PAGE 10: SECTION 08 - SANDBOXED MIGRATION & VERIFICATION
    pages.append(
        page_chrome(
            "SECTION 08 · SANDBOXED CUTOVER",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Safe Rollout Engineering</div>
  <h1 class="page-title">Sandboxed PQC Migration, OpenSSL 3.5+ Self-Tests &amp; Canary Rollback</h1>
  <p>
    Even well-engineered cryptographic patches can fail under subtle build flags, missing shared-library symbols, or unexpected latency spikes. Zero-downtime PQC migration treats every algorithm upgrade as a verifiable software release tested first inside an isolated sandbox and validated via live capability self-tests before production traffic shifts.
  </p>
  <div class="figure-wrap">
    {svg_sandbox_verification()}
    <div class="fig-cap">Figure 1.5: Four-gate migration workflow from code-diff simulation and Linux bubblewrap regression tests to OpenSSL 3.5+ verification and canary cutover.</div>
  </div>
  <h2 class="sub">Fail-Closed Verification Controls</h2>
  <ul class="clean-list">
    <li><strong>Live Diff Simulation (<code class="inline">/code-simulate</code>):</strong> Preview exact buffer widenings and PQC library replacements across C/C++, Java, Go, Python, and JS/TS before touching source branches.</li>
    <li><strong>Linux <code class="inline">bubblewrap</code> Regression Sandbox:</strong> Execute unit tests and compiler checks inside read-only rootfs and <code class="inline">--unshare-all</code> namespaces so untrusted build scripts cannot escape to host systems.</li>
    <li><strong>OpenSSL 3.5+ Provider Roundtrips:</strong> Verify runtime <code class="inline">ML-KEM-768</code> encapsulation/decapsulation and <code class="inline">ML-DSA-65</code> sign/verify roundtrips on the target OS image prior to deployment.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a></li>
    <li><strong>Canary &amp; Instant Rollback Gate:</strong> Shift 1% of gateway TLS/API traffic while monitoring handshake error rates, TCP retransmits, and p99 latency, with automated fallback to classical TLS 1.3 on anomaly.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Human-in-the-Loop Gate</div>
    <p>Automated migration engines stage verified patches and regression proofs; human platform engineers retain final merge approval and canary promotion authority.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - QUANTUM RESOURCE ESTIMATION
    pages.append(
        page_chrome(
            "SECTION 09 · QUANTUM RISK MODELING",
            11,
            """
  <div class="kicker">Section 09 &middot; Evidence-Based Prioritization</div>
  <h1 class="page-title">Quantum Resource Estimation, Mosca Risk Scoring &amp; Asset Ranking</h1>
  <p>
    Enterprise boards often confuse speculative media predictions about quantum hardware arrival dates with actionable engineering prioritization. Responsible PQC governance separates <strong>fault-tolerant quantum resource estimates</strong> from <strong>regulatory transition deadlines</strong> and <strong>data confidentiality lifespans</strong>.
  </p>
  <h2 class="sub">Mosca's Theorem &amp; Fault-Tolerant Resource Modeling</h2>
  <p>
    Under Mosca's inequality (<code class="inline">X + Y &gt; Z</code>), an asset requires urgent migration whenever its required confidentiality horizon (<code class="inline">X</code> years) plus migration execution time (<code class="inline">Y</code> years) exceeds the time until quantum threat (<code class="inline">Z</code> years).<a class="cite" href="#ref7">[7]</a> Published fault-tolerant research (such as Gidney and Ekera's analysis of factoring 2048-bit RSA integers) quantifies the physical qubit and runtime scale required for Shor's algorithm, while educational IBM Qiskit statevector circuits demonstrate Shor period-finding and Grover search scaling interactively.<a class="cite" href="#ref11">[11]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Asset Tier</th>
        <th style="width:21%;">Retention (<code class="inline">X</code>)</th>
        <th style="width:26%;">Primary Classical Exposure</th>
        <th style="width:30%;">Recommended Migration Priority</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Tier 1: Sovereign &amp; Core KYC</strong></td>
        <td class="num">15 to 25+ years</td>
        <td>RSA-2048 / ECDHE external TLS &amp; backup KEKs</td>
        <td><strong>Immediate (Wave 1):</strong> Hybrid TLS + ML-KEM wrapping + CBOM lock.</td>
      </tr>
      <tr>
        <td><strong>Tier 2: Payment APIs &amp; Switch</strong></td>
        <td class="num">7 to 10 years</td>
        <td>mTLS chains, OAuth/JWT RS256, fixed buffers</td>
        <td><strong>Near-Term (Wave 1/2):</strong> Buffer remediation + dual-stack hybrid edge.</td>
      </tr>
      <tr>
        <td><strong>Tier 3: Ephemeral Telemetry</strong></td>
        <td class="num">&lt; 1 year</td>
        <td>Internal observability &amp; short-lived caches</td>
        <td><strong>Standard Cycle (Wave 3):</strong> Upgrade during routine OS/OpenSSL refresh.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Board Clarity</div>
    <p>Anchor PQC roadmaps on immutable data-retention horizons and published regulatory gates (DPDP 2027, NIST IR 8547 2030, CNSA 2.0 2027 to 2031) rather than speculative hardware arrival predictions.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - AUTONOMOUS VERIFICATION & AUDIT CHAINS
    pages.append(
        page_chrome(
            "SECTION 10 · VERIFICATION & AUDIT",
            12,
            """
  <div class="kicker">Section 10 &middot; Continuous Assurance</div>
  <h1 class="page-title">Continuous Red-Team Verification &amp; SHA-256 Audit Receipts</h1>
  <p>
    Post-quantum posture decays silently whenever a DevOps engineer provisions a new ingress endpoint with an outdated TLS template or reintroduces a legacy JWT dependency. Continuous verification pairs SSRF-safe autonomous probing with tamper-evident audit logging so compliance posture remains provable between annual audits.
  </p>
  <h2 class="sub">SSRF-Hardened Autonomous Endpoint Probing</h2>
  <p>
    Non-destructive Red Agents continuously verify authorized banking and cloud endpoints for <code class="inline">X25519MLKEM768</code> negotiation, TLS 1.0/1.1/1.2 downgrade acceptance, certificate chain validity, and weak API authentication configurations. Strict DNS-pinning and RFC 1918 / link-local (<code class="inline">169.254.0.0/16</code>) blocklists prevent Server-Side Request Forgery (SSRF) pivoting inside sensitive internal networks.
  </p>
  <div class="code-block"><span class="code-cm">// Tamper-evident SHA-256 hash-chained PQC verification receipt</span>
{
  <span class="code-kw">"seq"</span>: <span class="code-num">9042</span>,
  <span class="code-kw">"asset"</span>: <span class="code-ty">"upi-gateway-prod-01.bank.internal:443"</span>,
  <span class="code-kw">"verified_group"</span>: <span class="code-ty">"X25519MLKEM768"</span>,
  <span class="code-kw">"cbom_digest"</span>: <span class="code-ty">"sha256:4b81...9e20"</span>,
  <span class="code-kw">"prev_hash"</span>: <span class="code-ty">"sha256:7d12...08af"</span>,
  <span class="code-kw">"entry_hash"</span>: <span class="code-ty">"sha256:c3f9...51b4"</span>
}</div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Non-Repudiation Hash Chain</div>
      <p>Each verification event links to the prior record via SHA-256 and can be anchored with ML-DSA-65 signatures for external regulator inspection.</p>
    </div>
    <div class="card">
      <div class="card-title">Zero Production Disruption</div>
      <p>Read-only handshake probes and rate-capped API checks validate real cryptographic posture without fuzzing settlement queues or locking accounts.</p>
    </div>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - REGULATORY CONVERGENCE
    pages.append(
        page_chrome(
            "SECTION 11 · REGULATORY CONVERGENCE",
            13,
            """
  <div class="kicker">Section 11 &middot; Global &amp; Regional Mandates</div>
  <h1 class="page-title">Regulatory Convergence: RBI Q-SAFE, DPDP, NIST IR 8547 &amp; EU DORA</h1>
  <p>
    Financial institutions and sovereign cloud operators operate across overlapping cryptographic governance mandates. Treating CBOM visibility, agility remediation, and hash-chained verification as shared engineering infrastructure satisfies multiple global regulators from a single evidence pipeline.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Framework</th>
        <th style="width:22%;">Jurisdiction &amp; Gate</th>
        <th style="width:54%;">Cryptographic &amp; Operational Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>RBI Q-SAFE &amp; UCB Framework</strong></td>
        <td>India (May 2026+)<a class="cite" href="#ref6">[6]</a></td>
        <td>Financial-sector quantum readiness roadmap, CBOM evaluation, recurring VAPT, API/TLS hygiene, and CERT-In 6-hour/180-day logging.</td>
      </tr>
      <tr>
        <td><strong>India DPDP Act &amp; Rules</strong></td>
        <td>India (May 13, 2027)</td>
        <td>Reasonable security safeguards (encryption, key management, cryptographic hygiene) backed by verifiable breach and audit controls.</td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547 &amp; FIPS 203/204/205</strong></td>
        <td>United States (2030/2031)<a class="cite" href="#ref10">[10]</a></td>
        <td>Deprecation of RSA/ECC after 2030; federal high-value key establishment by Dec 2030 and digital signatures by Dec 2031.</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>US / Allied NSS (2027 to 2033)<a class="cite" href="#ref4">[4]</a></td>
        <td>Acquisition readiness starting Jan 2027; ML-KEM-1024, ML-DSA-87, and LMS/XMSS firmware/software signing transitions.</td>
      </tr>
      <tr>
        <td><strong>EU DORA &amp; EU CRA</strong></td>
        <td>European Union (Active / Dec 2027)<a class="cite" href="#ref12">[12]</a></td>
        <td>ICT third-party resilience, continuous cryptographic risk testing, and SBOM/CBOM lifecycle vulnerability tracking.</td>
      </tr>
      <tr>
        <td><strong>PCI-DSS v4.0 &amp; MAS TRM</strong></td>
        <td>Global Payments / SG</td>
        <td>Documented cipher inventories, key-custody separation, strong TLS 1.2/1.3 enforcement, and cryptographic agility governance.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Unified Evidence Pack</div>
    <p>One CycloneDX 1.6 CBOM paired with continuous SHA-256 verification receipts eliminates duplicate audit spreadsheets across RBI, DPDP, PCI-DSS, DORA, and US federal compliance teams.</p>
  </div>
""",
        )
    )

    # PAGE 14: SECTION 12 - HOW QUANTZEN OPERATIONALIZES THIS
    pages.append(
        page_chrome(
            "SECTION 12 · QUANTZEN PLATFORM",
            14,
            """
  <div class="kicker">Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove</div>
  <h1 class="page-title">How QuantZen Operationalizes Zero-Downtime PQC Migration</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> as a sovereign, on-premises and private-cloud platform implementing the complete <strong>Verify &rarr; Route &rarr; Prove</strong> pipeline without requiring organizations to rip and replace existing core banking or cloud applications. Below we separate capabilities built and verified today from planned 2027+ enterprise extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>6-Language AST &amp; Binary CBOM:</strong> Parses C/C++, Java, Kotlin, Go, Python, and JS/TS plus <code class="inline">.jar/.war/.class/.so/.dll/.exe</code> artifacts into CycloneDX 1.6 CBOMs.</li>
        <li><strong>Buffer Agility &amp; Key Custody:</strong> Flags fixed-byte overflow friction (<code class="inline">/cbom/agility</code>), weak PRNGs (<code class="inline">CWE-338</code>), and hardcoded keys (<code class="inline">/cbom/provenance</code>) with zero secret leaks.</li>
        <li><strong>11-Service AWS &amp; Linux eBPF Probes:</strong> Read-only cloud discovery plus opt-in <code class="inline">libssl</code> wire probes and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code>/<code class="inline">ML-DSA-65</code> self-tests.</li>
        <li><strong>Bubblewrap Sandbox, Qiskit &amp; Red Agent:</strong> Runs <code class="inline">/code-simulate</code> migration tests, Gidney-Ekera / Qiskit risk modeling, SSRF-safe checks, and SHA-256 audit chains across 19 regulatory mappings.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Financial &amp; Sovereign Extensions</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>HSM Vendor PQC Envelope Connectors (2027):</strong> Turnkey PKCS#11 / KMIP adapters for automated ML-KEM key-wrapping verification across banking HSM fleets.</li>
        <li><strong>Multi-Tenant SI Migration Workbench (2028):</strong> Dedicated partner orchestration plane enabling global system integrators to manage multi-bank PQC rollouts.</li>
        <li><strong>Two-Sided Supplier Attestation Portal (2029):</strong> Verifiable cryptographic readiness exchange between core banking vendors, PSPs, and regulated institutions.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign Deployment Guarantee</div>
    <p>QuantZen runs cleanly inside air-gapped banking datacenters and private sovereign clouds, keeping all source code, binaries, cloud topology, and audit chains strictly inside client control.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build Unified Static + Binary CBOM", "Scan 6-language source ASTs and compiled .jar/.so artifacts into CycloneDX 1.6."),
        ("Correlate With eBPF Wire Telemetry", "Attach read-only libssl probes to expose live TLS 1.2 fallbacks and cipher drift."),
        ("Eliminate Fixed-Buffer Bottlenecks", "Expand C/Java buffers, HTTP header caps, and SQL columns before ML-DSA rollout."),
        ("Audit Key Custody & CWE-338 Hygiene", "Move hardcoded PEMs into HSM/KMS vaults and replace weak non-CSPRNG token calls."),
        ("Map Cloud KMS & HSM Envelopes", "Run read-only discovery across KMS, CloudHSM, ACM, ALB, S3, and RDS hierarchies."),
        ("Enable X25519MLKEM768 at Edge", "Deploy hybrid TLS 1.3 with PSK session resumption on banking APIs and ingress proxies."),
        ("Preserve AES-256-GCM Bulk Ciphers", "Focus asymmetric PQC upgrades on KEK wrapping and transport rather than re-encrypting petabytes."),
        ("Validate Patches in Bubblewrap", "Execute /code-simulate diffs, regression suites, and OpenSSL 3.5+ roundtrips offline."),
        ("Roll Out Behind Canary Gates", "Shift 1% traffic with automated p99 latency checks and instant classical TLS fallback."),
        ("Emit SHA-256 Hash-Chained Proofs", "Generate tamper-evident compliance packs mapped to RBI Q-SAFE, DPDP, NIST, and DORA."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("X25519MLKEM768:", "IETF hybrid TLS 1.3 key exchange combining X25519 ECDH with NIST FIPS 203 ML-KEM-768 against HNDL threats."),
        ("Fixed-Buffer Friction:", "Overflow or truncation risk when legacy fixed memory/DB fields receive larger PQC keys or signatures."),
        ("eBPF Wire Probe:", "Kernel-level read-only uprobe on libssl recording negotiated TLS groups without decrypting payloads."),
        ("KEK Envelope Wrapping:", "Protecting symmetric AES-256 data keys using PQC ML-KEM or HSM-backed key encryption keys."),
        ("Mosca's Theorem:", "Prioritization rule flagging assets where retention (X) plus migration time (Y) exceeds quantum horizon (Z)."),
        ("Bubblewrap Sandbox:", "Unprivileged Linux namespace jail isolating builds and migration tests with read-only mounts and no network."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[5]", "Reserve Bank of India (RBI): Financial Sector Quantum Readiness & Cyber Resilience", "https://www.rbi.org.in/"),
        ("[6]", "Ministry of Electronics & IT (India): Digital Personal Data Protection Act & Rules", "https://www.meity.gov.in/data-protection-framework"),
        ("[7]", "Michele Mosca: Cybersecurity in an Era with Quantum Computers (IEEE Security & Privacy)", "https://ieeexplore.ieee.org/document/8490169"),
        ("[8]", "IETF RFC 8446 & Hybrid Post-Quantum Key Exchange in TLS 1.3 (X25519MLKEM768)", "https://datatracker.ietf.org/doc/html/rfc8446"),
        ("[9]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[10]", "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
        ("[11]", "Gidney & Ekera (2021): How to Factor 2048-Bit RSA Integers in 8 Hours Using 20 Million Noisy Qubits", "https://quantum-journal.org/papers/q-2021-04-15-433/"),
        ("[12]", "Regulation (EU) 2022/2554: Digital Operational Resilience Act (DORA, EUR-Lex)", "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"),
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
  <div class="kicker">Section 13 &middot; Cutover Plan, Glossary &amp; Sources</div>
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Zero-Downtime Banking &amp; Sovereign PQC Checklist</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10pt;">Banking &amp; Sovereign PQC Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.35; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 006 (December 10, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/pqc-migration-banking-payment-sovereign-cloud">quantzenpqc.com/whitepapers/pqc-migration-banking-payment-sovereign-cloud</a>. Provided for educational and architectural planning purposes; regulatory timelines and vendor profiles may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure | QuantZen Whitepaper 006</title>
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
h1 {{ font-family: 'InterDisplay', sans-serif; font-size: 46px; font-weight: 700; line-height: 1.08; letter-spacing: -0.028em; color: #071B35; margin-bottom: 18px; }}
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 21.5px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
.tags {{ display: flex; gap: 12px; flex-wrap: wrap; }}
.tag-dark {{ background: #071B35; color: #FFFFFF; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-out {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #1262C5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-cyan {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #13BCE5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.diagram-card {{ background: #FFFFFF; border: 2px solid #D5E2F0; border-radius: 20px; padding: 20px; }}
.ftr {{ border-top: 1.5px solid #DCE6F2; padding-top: 18px; display: flex; align-items: center; justify-content: space-between; font-size: 15.5px; color: #4A5D78; white-space: nowrap; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 006</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Zero-Downtime PQC Migration for Banking, Payment Rails &amp; Sovereign Cloud</h1>
        <div class="sub">Hybrid TLS 1.3, HSM/KMS Envelope Modernization, eBPF Telemetry &amp; Sandboxed Cutover</div>
        <div class="tags">
          <span class="tag-dark">X25519MLKEM768 &amp; HSM</span>
          <span class="tag-out">eBPF &amp; Buffer Agility</span>
          <span class="tag-cyan">Air-Gapped &amp; RBI Q-SAFE</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_architecture()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/pqc-migration-banking-payment-sovereign-cloud</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_006.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Hybrid TLS 1.3, HSM & KMS Envelope Modernization, eBPF Live-Wire Telemetry, Fixed-Buffer Agility, and Sandboxed Verification (QuantZen Knowledge Series: Whitepaper 006)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Banking PQC", "Payment Rails Security", "Sovereign Cloud", "Hybrid TLS 1.3", "X25519MLKEM768", "ML-DSA", "HSM Envelope", "eBPF CBOM", "Bubblewrap Sandbox", "QuantZen"]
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
