#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 014
POST-QUANTUM TELECOM, 5G CORE, OPEN RAN, AND ESIM INFRASTRUCTURE SECURITY
5G Service-Based Architecture mTLS, SUCI Quantum-Safe Subscriber Privacy,
GSMA SGP.32 eSIM Sizing, Fixed ASN.1 Buffer Agility, and Sovereign Carrier Resilience
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_014_Telecom_5G_OpenRAN_eSIM_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_014_Telecom_5G_OpenRAN_eSIM_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_014_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-013)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_014_Telecom_5G_OpenRAN_eSIM_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_014_Telecom_5G_OpenRAN_eSIM_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_014_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp014_build")
TMP_HTML = BUILD_DIR / "whitepaper_014.html"
TMP_COVER_HTML = BUILD_DIR / "cover_014.html"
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
    (1, "Cover: Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security"),
    (2, "Executive Summary: Why Telecom Core Networks Require Quantum-Safe Modernization"),
    (3, "01 · Telecom Adversary Model: SUPI/SUCI HNDL, SEPP Roaming & Baseband Spoofing"),
    (4, "02 · NIST FIPS 203/204/205 Sizing Across 3GPP 5G & Constrained Radio Links"),
    (5, "03 · 5G Service-Based Architecture (SBA) mTLS & Inter-PLMN SEPP N32 Roaming"),
    (6, "04 · Subscriber Privacy (SUPI/SUCI) & GSMA SGP.32 eSIM Provisioning Agility"),
    (7, "05 · Open RAN (O-RAN) Disaggregation, Edge MEC & Fronthaul Latency"),
    (8, "06 · Telecom Protocol & 3GPP ASN.1 Fixed-Buffer Agility (/cbom/agility)"),
    (9, "07 · Baseband, VNF & Telco Cloud Key Custody and Entropy (/cbom/provenance)"),
    (10, "08 · Unified Telecom CBOM: AST, Vendor CNF Binaries, AWS & eBPF Telemetry"),
    (11, "09 · Zero-Outage Telecom Patch Verification with OpenSSL 3.5+ & Bubblewrap"),
    (12, "10 · Prioritizing Carrier & RAN Rollouts with Mosca X+Y>Z & IBM Qiskit"),
    (13, "11 · Continuous Open Gateway Red-Agent Verification, Audit Chains & Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum Telecom & 5G Security"),
    (15, "13 · 10-Step Telecom PQC Checklist, Glossary & Primary References"),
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
  font-size: 24.5pt;
  line-height: 1.1;
  letter-spacing: -0.026em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 11.8pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.5pt;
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
    <div class="hdr-right">Post-Quantum Telecom, 5G Core, Open RAN &amp; eSIM</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 014 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum telecom, 5G core, Open RAN, and eSIM security architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">5G / TELCO PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Telco CNF CBOM</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">AST + Bins + eBPF</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">3GPP Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/cbom/agility + PRNG</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">SBA &amp; SEPP Hybrid</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">ML-KEM + ML-DSA-65</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">GSMA PQ.11 / CRA / DoT</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Carrier Governance, Open Gateway Red Agent &amp; Audit Proof</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Continuous API probes, Qiskit risk ranking, GSMA PQ.11, CNSA 2.0 &amp; DPDP</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; 5G SBA Core (NRF, AUSF, UDM) &amp; Inter-PLMN SEPP N32 Roaming</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">X25519MLKEM768 HTTP/2 mTLS &amp; ML-DSA-65 JOSE roaming protection</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Subscriber Privacy (SUPI/SUCI) &amp; GSMA SGP.32 eSIM Provisioning</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">ML-KEM SUCI concealment &amp; eIM/SM-DP+ profile signing without APDU drops</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; Open RAN (O1/E2/F1) Gateways, ASN.1 Buffers &amp; Bubblewrap Tests</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Keep eCPRI fast loops symmetric while protecting RIC/CU/DU control planes</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; Vendor CNF/VNF Binary CBOM, Key Custody &amp; eBPF Wire Probes</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">Inspect .so/.dll/.exe baseband binaries, block CWE-338 &amp; monitor UPF TLS</text>
</svg>
"""


def svg_telecom_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Telecom quantum threat path mapped to QuantZen Verify Route Prove controls">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">1. RF &amp; Fiber Capture</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">Recorded SUCI air traffic,</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">SEPP N32 &amp; O-RAN links</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. Static SIM &amp; Core Keys</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">ECIES home-network keys,</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">ECC SBA roots &amp; CWE-338</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">3. CRQC Key Recovery</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">Shor breaks Curve25519</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">SUCI &amp; SBA/eSIM anchors</text>

  <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">4. Carrier Breach</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Retroactive SUPI tracking,</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">forged eSIM &amp; NF tokens</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#0E6942">QuantZen Sovereign Telecom Defense-in-Depth Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Multi-Plane CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AST + CNF Bins + eBPF</text>
  <text x="270" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Buffer &amp; Secret Gate</text>
  <text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">/cbom/agility + /cbom/provenance</text>
  <text x="440" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Hybrid SBA &amp; SUCI</text>
  <text x="440" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">ML-KEM + ML-DSA-65 Route</text>
  <text x="592" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Continuous Proof</text>
  <text x="592" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Bubblewrap + SHA-256 Chain</text>
</svg>
"""


def svg_5g_sba_sepp_flow() -> str:
    return """
<svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5G Service-Based Architecture and inter-PLMN SEPP N32 hybrid ML-KEM and ML-DSA flow">
  <rect x="0" y="0" width="680" height="174" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="172" height="138" rx="9" fill="#071B35"/>
  <text x="100" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Home PLMN 5G SBA</text>
  <rect x="28" y="54" width="144" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="100" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">NRF / AUSF / UDM</text>
  <text x="100" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">X25519MLKEM768 mTLS</text>
  <rect x="28" y="102" width="144" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="100" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">NF OAuth2 &amp; SCP Mesh</text>
  <text x="100" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">ML-DSA-65 / COSE Tokens</text>

  <line x1="186" y1="68" x2="226" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="226,64 234,68 226,72" fill="#1262C5"/>
  <line x1="234" y1="118" x2="194" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="194,114 186,118 194,122" fill="#0E6942"/>

  <rect x="234" y="18" width="212" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="340" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">N32 Inter-PLMN SEPP Edge</text>
  <rect x="248" y="52" width="184" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">N32-c TLS + N32-f JOSE</text>
  <text x="340" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">ML-KEM-768 + >=32 KB Header Cap</text>
  <rect x="248" y="102" width="184" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">UPF &amp; SEPP Wire Telemetry</text>
  <text x="340" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">Linux eBPF libssl + Red Agent</text>

  <line x1="446" y1="68" x2="486" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="486,64 494,68 486,72" fill="#1262C5"/>
  <line x1="494" y1="118" x2="454" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="454,114 446,118 454,122" fill="#0E6942"/>

  <rect x="494" y="18" width="172" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="580" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Visited / Open Gateway</text>
  <rect x="508" y="54" width="144" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="580" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Partner SEPP &amp; IPX</text>
  <text x="580" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Dual-Root ML-DSA / ECDSA</text>
  <rect x="508" y="102" width="144" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="580" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">GSMA Open Gateway</text>
  <text x="580" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">CAMARA API + SHA-256 Proof</text>
</svg>
"""


def svg_unified_telecom_cbom() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified Telecom CBOM correlating 6-language CNF AST, offline vendor binaries, 11-service AWS Telco discovery, and eBPF libssl wire probes">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. 6-Lang AST + CNF Binaries</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">Go/C++ 5G NFs, .so/.dll/.jar</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">KMS, ACM-PCA, CloudHSM, ALB, IAM</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">SBA proxies, SEPP &amp; UPF edges</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35"/>
  <text x="357" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">QuantZen Telco Asset Graph</text>
  <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Sovereign Core Execution</text>
  <text x="357" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#9BD9F2">Zero packet loss on radio links</text>
  <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5"/>
  <text x="357" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Prioritization</text>
  <text x="577" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Hardcoded OPc / NF Keys</text>
  <text x="577" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed 1-4 KB ASN.1 Buffers</text>
  <text x="577" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. CWE-338 Baseband Nonces</text>
  <text x="577" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. SUCI &amp; SEPP Migration Waves</text>
</svg>
"""


def svg_sandbox_telecom_pipeline() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-KEM-768 and ML-DSA-65 telecom NF patches before carrier maintenance windows">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. CNF / SEPP Diff</text>
  <text x="87" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage X25519MLKEM768,</text>
  <text x="87" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">32 KB JOSE/ASN.1 buffers</text>
  <text x="87" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">&amp; CSPRNG nonce patches</text>
  <text x="87" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">zero live carrier traffic</text>
  <text x="266" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Crypto Parity Test</text>
  <text x="446" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
  <text x="446" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">plus roaming fallback</text>
  <text x="446" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,74 550,78 542,82" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Canary Cutover</text>
  <text x="608" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Call Drops</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 014</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security</h1>
  <div class="cover-sub">5G Service-Based Architecture mTLS, SUCI Quantum-Safe Subscriber Privacy, GSMA SGP.32 eSIM Sizing, Fixed ASN.1 Buffer Agility, and Sovereign Carrier Resilience</div>
  <p class="cover-desc">
    Mobile network operators, sovereign 5G core builders, Open RAN integrators, and eSIM manufacturers anchor national connectivity on millions of long-lived SIM/eUICC roots, 3GPP Service-Based Architecture (SBA) trust chains, and inter-PLMN roaming proxies. Because intercepted radio frames and roaming sessions can be stored today for future quantum decryption, uninventoried NF binaries, fixed ASN.1 buffers, and ECC-only SUCI concealment create immediate exposure. This 15-page architectural guide details how telecom operators transition to NIST post-quantum standards without dropping calls or breaking constrained UICC links.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture for post-quantum 5G Core, Open RAN, SEPP roaming, and GSMA SGP.32 eSIM resilience.</div>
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
      <div class="meta-val">Telecom Security Architects, 5G Core &amp; O-RAN Leads, Carrier CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 20, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 014 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Telecom Core Networks &amp; Subscriber Identities Require Quantum-Safe Modernization</h1>
  <div class="lead-bar">
    Telecom networks combine cloud-native 5G Core microservices with hundreds of millions of field SIMs, eUICCs, and basebands that stay in circulation for 10 to 15 years. While symmetric 5G radio ciphers (256-bit NEA/NIA) resist Grover's algorithm, asymmetric 5G SBA mTLS, ECIES SUCI subscriber concealment, SEPP N32 roaming, and SGP.32 eSIM provisioning rely directly on ECC and RSA primitives vulnerable to Shor's algorithm.
  </div>
  <p>
    Applying <strong>Mosca's inequality</strong> (<code class="inline">X + Y &gt; Z</code>) to carrier infrastructure highlights three acute pressures: long-lived home-network root keys and cellular IoT eUICCs (<code class="inline">X</code>, 10 to 15 years), multi-vendor CNF/VNF and roaming partner migration windows (<code class="inline">Y</code>, 3 to 6 years), and binding regulatory cutoffs (<code class="inline">Z</code>) led by NSA CNSA 2.0 (2027), EU CRA (Dec 11, 2027), and NIST IR 8547 (2030/2031).<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <p>
    Blindly swapping PQC keys into 3GPP and GSMA stacks breaks live networks: multi-kilobyte ML-KEM and ML-DSA payloads overflow fixed 1 to 4 KB ASN.1, HTTP/2 header, and UICC APDU buffers, while naive PQC additions on sub-millisecond Open RAN fronthaul loops violate strict latency budgets. Sovereign carriers need multi-plane CBOM visibility, buffer agility gates, and sandboxed verification before cutover.<a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Where Telecom PQC Fails Without Agility</div>
      <p>Fixed <code class="inline">uint8_t</code> 3GPP ASN.1 buffers, 8 KB SEPP N32 JSON proxy caps, and 256-byte SIM APDU chaining limits silently truncate <code class="inline">ML-DSA-65</code> (3,309 B) and <code class="inline">ML-KEM-768</code> (1,184 B) payloads unless detected early via <code class="inline">/cbom/agility</code>.</p>
    </div>
    <div class="card">
      <div class="card-title">Symmetric Radio vs. Asymmetric Core</div>
      <p>256-bit 5G air-interface ciphers and Milenage symmetric AKA remain strong against quantum search, letting operators concentrate PQC upgrades on SBA mTLS, SUCI concealment, SEPP N32, O-RAN O1/E2, and SGP.32 eSIM roots.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref6">[6]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Architectural Mandate</div>
    <p>QuantZen operationalizes Verify &rarr; Route &rarr; Prove across telecom estates: correlating 6-language CNF ASTs, compiled vendor binaries, AWS Telco metadata, and passive Linux eBPF <code class="inline">libssl</code> probes, eliminating fixed-buffer and <code class="inline">CWE-338</code> flaws, and verifying OpenSSL 3.5+ PQC patches inside <code class="inline">bubblewrap</code> sandboxes.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - TELECOM ADVERSARY MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · TELECOM ADVERSARY MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Carrier Threat Surface</div>
  <h1 class="page-title">Telecom Adversary Model: SUPI/SUCI HNDL, SEPP Roaming &amp; Baseband Spoofing</h1>
  <p>
    Telecom operators defend simultaneously against passive radio/fiber interception (Harvest Now, Decrypt Later) and active trust-anchor forgery across disaggregated 5G cores, third-party Open RAN software, and remote eSIM platforms.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_telecom_threat_flow()}
    <div class="fig-cap">Figure 1.2: Telecom HNDL and trust-forgery path mapped to QuantZen Verify, Route, and Prove safeguards.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Telecom Surface</th>
        <th style="width:41%;">Quantum &amp; Cryptographic Exposure</th>
        <th style="width:36%;">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>5G SBA (NRF/AUSF/UDM)</strong></td>
        <td>Classical ECDHE/ECDSA mTLS and NF OAuth2 tokens expose core signaling to retroactive key recovery and token forgery.</td>
        <td>Enforce hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 and <code class="inline">ML-DSA-65</code> NF signing verified via eBPF <code class="inline">libssl</code> probes.</td>
      </tr>
      <tr>
        <td><strong>SUPI / SUCI Identity</strong></td>
        <td>Captured over-the-air ECIES Profile A/B SUCI frames can be decrypted later to reveal permanent subscriber IMSIs.<a class="cite" href="#ref6">[6]</a></td>
        <td>Inventory home-network SUCI key usage across core CNFs and route hybrid <code class="inline">ML-KEM-768</code> concealment waves.</td>
      </tr>
      <tr>
        <td><strong>SEPP N32 Roaming</strong></td>
        <td>Cross-border IPX transit exposes N32-c TLS and N32-f JOSE signaling payloads to state-level traffic harvesting.</td>
        <td>Upgrade SEPP edges to <code class="inline">X25519MLKEM768</code> + <code class="inline">ML-DSA</code> JOSE and widen proxy headers via <code class="inline">/cbom/agility</code>.</td>
      </tr>
      <tr>
        <td><strong>O-RAN E2 / O1 / F1 Links</strong></td>
        <td>Disaggregated multi-vendor RIC, CU, and DU stacks ship compiled <code class="inline">.so</code> crypto libs with hardcoded keys or <code class="inline">CWE-338</code> PRNGs.</td>
        <td>Run offline binary CBOMs + <code class="inline">/cbom/provenance</code> audits without disrupting real-time fronthaul cells.</td>
      </tr>
      <tr>
        <td><strong>GSMA SGP.32 eSIM</strong></td>
        <td>Forged SM-DP+ / eIM ECC signatures or weak OTA session entropy allow malicious carrier profile injection.<a class="cite" href="#ref5">[5]</a></td>
        <td>Audit provisioning servers via 6-language AST, anchor <code class="inline">SLH-DSA</code> roots, and verify Open Gateway APIs.</td>
      </tr>
    </tbody>
  </table>
""",
        )
    )

    # PAGE 4: SECTION 02 - NIST PQC SIZING IN TELECOM
    pages.append(
        page_chrome(
            "SECTION 02 · NIST PQC TELECOM SIZING",
            4,
            """
  <div class="kicker">Section 02 &middot; Wire Footprints Across Core &amp; Radio</div>
  <h1 class="page-title">NIST FIPS 203/204/205 Sizing Across 3GPP 5G &amp; Constrained Radio Links</h1>
  <p>
    Replacing compact 32-to-65-byte ECC keys and 64-byte ECDSA signatures with NIST FIPS 203 (<code class="inline">ML-KEM</code>), FIPS 204 (<code class="inline">ML-DSA</code>), and FIPS 205 (<code class="inline">SLH-DSA</code>) impacts HTTP/2 SBA signaling, NGAP/RRC air-interface frames, and UICC APDU transport very differently.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">Algorithm / Standard</th>
        <th style="width:14%;">Public Key</th>
        <th style="width:16%;">CT / Signature</th>
        <th style="width:48%;">3GPP 5G, Open RAN &amp; eSIM Deployment Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>X25519 / ECDSA P-256</strong></td>
        <td class="num">32 B / 65 B</td>
        <td class="num">32 B / 64 B</td>
        <td><span class="pill-sm pill-amber">Hybrid Only</span> Shor-vulnerable alone; pair in <code class="inline">X25519MLKEM768</code> or legacy SIM fallback bridges.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-768 (FIPS 203)</strong></td>
        <td class="num">1,184 B</td>
        <td class="num">1,088 B CT</td>
        <td><span class="pill-sm pill-green">Core Default</span> Fits easily in 5G SBA HTTP/2, SEPP N32-c, Open RAN O1/E2, and SUCI paging blocks with framing tuning.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024 (FIPS 203)</strong></td>
        <td class="num">1,568 B</td>
        <td class="num">1,568 B CT</td>
        <td><span class="pill-sm pill-blue">CNSA 2.0 Core</span> Recommended for sovereign backbone trunks, lawful-intercept vaults, and long-term KMS DEKs.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (FIPS 204)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B sig</td>
        <td><span class="pill-sm pill-cyan">NF &amp; eIM Signer</span> Primary cert and token signer for 5G NRF/SCP, SEPP N32-f JOSE, and GSMA SGP.32 SM-DP+ servers.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA (FIPS 205)</strong></td>
        <td class="num">32 to 64 B</td>
        <td class="num">7.8 to 49.8 KB</td>
        <td><span class="pill-sm pill-navy">Offline Roots</span> Ideal for 15-year operator root CAs, eUICC CI roots, and baseband firmware anchors; avoid in live RRC frames.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">5G SBA &amp; Roaming Overhead (Low Impact)</div>
      <p>Inside fiber-backed 5G cores and SEPP edges, <code class="inline">X25519MLKEM768</code> adds roughly 2.3 KB to TLS 1.3 handshakes and <code class="inline">ML-DSA-65</code> chains add 10 to 14 KB. With HTTP/2 connection reuse and TLS session resumption, steady-state NF throughput remains unaffected once buffers are widened.</p>
    </div>
    <div class="card">
      <div class="card-title">Air-Interface &amp; APDU Constraints (High Impact)</div>
      <p>Over-the-air RRC/NAS initial registration messages, NB-IoT frames, and ISO 7816-4 UICC APDUs (255-byte standard / extended chaining) cannot absorb multi-KB PQC chains unsegmented. Compression, stateful profile IDs, or hybrid key-ID references are mandatory.<a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref6">[6]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Design Principle: Right-Size by Interface Tier</div>
    <p>Deploy <code class="inline">ML-KEM-768/1024</code> and <code class="inline">ML-DSA-65</code> across fiber-backed SBA, SEPP, and O-RAN O1/E2 links today while applying segmented key-IDs and <code class="inline">SLH-DSA</code> / LMS roots to constrained radio and UICC personalization workflows.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - 5G SBA & SEPP ROAMING
    pages.append(
        page_chrome(
            "SECTION 03 · 5G CORE SBA & SEPP N32",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Cloud-Native 5G Core Signaling</div>
  <h1 class="page-title">5G Service-Based Architecture (SBA) mTLS &amp; Inter-PLMN SEPP N32 Roaming</h1>
  <p>
    In 3GPP Release 16 through 19, every 5G Core Network Function (AMF, SMF, AUSF, UDM, NRF, PCF) communicates over RESTful HTTP/2 APIs protected by mTLS and NRF-issued OAuth2 JSON Web Tokens, while cross-operator roaming traverses Security Edge Protection Proxies (SEPP) over N32-c and N32-f.<a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_5g_sba_sepp_flow()}
    <div class="fig-cap">Figure 1.3: End-to-end 5G SBA hybrid mTLS, ML-DSA NF OAuth2 tokens, and inter-PLMN SEPP N32 roaming architecture.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">5G Core / Roaming Link</th>
        <th style="width:36%;">Classical Bottleneck &amp; Risk</th>
        <th style="width:40%;">Post-Quantum Migration Pattern</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NRF &amp; SCP Service Mesh</strong></td>
        <td>ECDSA P-256 NF certificates and ES256 OAuth2 access tokens break under future CRQC forgery.</td>
        <td>Enable <code class="inline">X25519MLKEM768</code> mTLS via Envoy/OpenSSL 3.5+ and dual-issuer <code class="inline">ML-DSA-65</code> / COSE tokens with HTTP/2 pooling.</td>
      </tr>
      <tr>
        <td><strong>N32-c Control Handshake</strong></td>
        <td>Inter-PLMN IPX proxies inspect or terminate legacy TLS 1.2 without PQC negotiation support.</td>
        <td>Enforce end-to-end <code class="inline">X25519MLKEM768</code> TLS 1.3 between home and visited SEPPs, verified via eBPF <code class="inline">libssl</code> probes.</td>
      </tr>
      <tr>
        <td><strong>N32-f JOSE Payload Protection</strong></td>
        <td>JWE/JWS JSON patches carry roaming auth vectors with 8 KB HTTP header limits on ingress proxies.</td>
        <td>Move to <code class="inline">ML-DSA-65</code> JWS signing (or opaque key-ID headers), raising SEPP proxy header buffers to &gt;=32 KB.</td>
      </tr>
      <tr>
        <td><strong>GSMA Open Gateway APIs</strong></td>
        <td>External CAMARA APIs (SIM Swap, Number Verify, QoD) rely on classical TLS ALBs and static OAuth keys.</td>
        <td>Verify AWS/cloud edge listeners via read-only 11-service discovery and monitor continuously with Red Agent.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Downtime Roaming Coexistence</div>
    <p>Dual-profile SEPP configurations negotiate <code class="inline">X25519MLKEM768</code> and <code class="inline">ML-DSA-65</code> with PQC-ready roaming partners while cleanly isolating legacy IPX peers under strict cipher telemetry.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - SUPI/SUCI & ESIM SGP.32
    pages.append(
        page_chrome(
            "SECTION 04 · SUCI PRIVACY & GSMA SGP.32 eSIM",
            6,
            """
  <div class="kicker">Section 04 &middot; Subscriber Privacy &amp; Constrained Provisioning</div>
  <h1 class="page-title">Subscriber Privacy (SUPI/SUCI) &amp; GSMA SGP.32 eSIM Provisioning Agility</h1>
  <p>
    Two telecom domains directly tie long-lived hardware roots to subscriber identity: <strong>SUCI (Subscription Concealed Identifier)</strong> calculation in 5G UE/USIMs, and <strong>GSMA SGP.22 / SGP.32</strong> Remote SIM Provisioning (RSP) for consumer and massive IoT eUICCs.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Identity / Provisioning Domain</th>
        <th style="width:37%;">Classical Constraint &amp; Exposure</th>
        <th style="width:39%;">PQC Transition &amp; Buffer Engineering</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>5G SUPI / SUCI Concealment</strong></td>
        <td>3GPP Profile A (Curve25519) and Profile B (P-256) ECIES protect IMSI over the air, but captured SUCI frames are HNDL-exposed.</td>
        <td>Adopt hybrid <code class="inline">ML-KEM-768</code> SUCI profiles in next-gen 3GPP releases; widen UDM SIDF decryption buffers beyond 1.2 KB.<a class="cite" href="#ref6">[6]</a></td>
      </tr>
      <tr>
        <td><strong>GSMA SGP.32 IoT eSIM</strong></td>
        <td>eSIM IoT Manager (eIM) and SM-DP+ deliver encrypted operator profiles via constrained cellular IoT links and IP-less SMS/CoAP.</td>
        <td>Keep bulk profile encryption symmetric (AES-256) while upgrading SM-DP+ / CI roots to <code class="inline">ML-DSA-65</code> or stateful LMS.<a class="cite" href="#ref5">[5]</a></td>
      </tr>
      <tr>
        <td><strong>UICC APDU &amp; NVRAM Limits</strong></td>
        <td>Legacy smartcards enforce 255-byte ISO 7816-4 APDUs and tight EEPROM/RAM budgets unable to parse 4 KB cert chains in one frame.</td>
        <td>Use hash-referenced CI trust anchors, extended-length APDU chaining, and pre-validated key-ID descriptors.</td>
      </tr>
      <tr>
        <td><strong>5G AKA &amp; Symmetric Milenage</strong></td>
        <td>128-bit or 256-bit shared Ki secrets inside USIM and UDM/ARPF handle mutual authentication and session key derivation.</td>
        <td>Preserve 256-bit symmetric AKA keys (Grover-resistant) so air-interface attach latency stays unchanged during PQC rollout.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Constrained IoT &amp; Narrowband Fragmentation Trap</div>
    <p>Pushing a 3,309-byte <code class="inline">ML-DSA-65</code> signature plus 1,952-byte public key across 128-byte NB-IoT / LTE-M MTUs triggers dozens of retransmissions and battery drain. Operators should terminate heavy PQC handshakes at the eIM / APN gateway and deliver compact authenticated profile manifests to constrained eUICCs.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a></p>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Protecting 15-Year SIM Cohorts</div>
    <p>Rotating UDM home-network keys cleanly via SGP.32 over-the-air updates and eliminating hardcoded vendor provisioning secrets ensures today's cellular IoT deployments remain recoverable when PQC SUCI profiles activate.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - OPEN RAN & EDGE MEC
    pages.append(
        page_chrome(
            "SECTION 05 · OPEN RAN & EDGE MEC",
            7,
            """
  <div class="kicker">Section 05 &middot; Disaggregated Radio Access Security</div>
  <h1 class="page-title">Open RAN (O-RAN) Disaggregation, Edge MEC &amp; Deterministic Fronthaul Latency</h1>
  <p>
    Open RAN splits monolithic base stations into Radio Units (O-RU), Distributed Units (O-DU), Centralized Units (O-CU), and Near-Real-Time / Non-Real-Time RAN Intelligent Controllers (RICs). Each interface has sharply different timing tolerances that dictate where PQC belongs.<a class="cite" href="#ref7">[7]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">O-RAN Interface</th>
        <th style="width:22%;">Latency Budget</th>
        <th style="width:56%;">Post-Quantum Cryptographic Architecture</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Open Fronthaul (CUS-Plane)</strong></td>
        <td class="num">100 to 250 &mu;s</td>
        <td><strong>Keep Symmetric Fast Path:</strong> Protect eCPRI frames with hardware L2 MACsec (AES-256-GCM) and rotate session keys via an out-of-band PQC M-plane channel.</td>
      </tr>
      <tr>
        <td><strong>M-Plane (O-RU Management)</strong></td>
        <td class="num">10 to 500 ms</td>
        <td><strong>NETCONF / TLS 1.3 PQC:</strong> Upgrade O-RU/SMO management sessions to <code class="inline">X25519MLKEM768</code> and <code class="inline">ML-DSA-65</code> device certificates with widened NETCONF buffers.</td>
      </tr>
      <tr>
        <td><strong>F1 / E1 / Xn Midhaul</strong></td>
        <td class="num">1 to 10 ms</td>
        <td><strong>RFC 9370 IKEv2 ML-KEM:</strong> Rekey IPsec ESP (AES-256-GCM) tunnels between O-DU and O-CU using <code class="inline">IKE_INTERMEDIATE</code> ML-KEM-768 plus RFC 7383 fragmentation.</td>
      </tr>
      <tr>
        <td><strong>O1 / E2 / A1 RIC Interfaces</strong></td>
        <td class="num">10 ms to 1 s</td>
        <td><strong>Zero-Trust RIC mTLS:</strong> Enforce hybrid PQC mTLS and signed xApp/rApp containers (<code class="inline">ML-DSA-65</code>) to block rogue RAN steering policies.<a class="cite" href="#ref7">[7]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Multi-Vendor Binary Blind Spots</div>
      <p>O-RAN ecosystems assemble containerized C/C++, Go, and Java xApps alongside proprietary <code class="inline">.so</code> baseband drivers. QuantZen's offline binary scanner extracts exact OpenSSL/wolfSSL symbol versions without requiring vendor source code.</p>
    </div>
    <div class="card">
      <div class="card-title">Multi-Access Edge Computing (MEC)</div>
      <p>Local UPF breakout nodes host enterprise private-5G workloads. Running passive Linux eBPF <code class="inline">libssl</code> probes on MEC hosts detects TLS 1.2 downgrades on local traffic without touching radio scheduling.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Preserve Fronthaul Determinism</div>
    <p>Never place heavy asymmetric PQC handshakes inside 100-microsecond eCPRI fronthaul loops. Anchor PQC key establishment in M-plane, F1 IPsec, and RIC mTLS while keeping data-plane encryption at line-rate AES-256.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - FIXED BUFFER AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · 3GPP & ASN.1 BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; Preventing Silent Truncation Outages</div>
  <h1 class="page-title">Telecom Protocol &amp; 3GPP ASN.1 Fixed-Buffer Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Carrier-grade C/C++ network functions, Go SBA gateways, and Java/Kotlin OSS/BSS mediation platforms frequently pre-allocate fixed byte arrays tuned for 64-byte ECDSA signatures or 1.2 KB RSA X.509 certificates. Under NIST PQC sizes, these buffers overflow or silently fail ASN.1 parsing.<a class="cite" href="#ref2">[2]</a>
  </p>
  <div class="code-block"><span class="code-cm">// QuantZen /cbom/agility flags fixed C/C++ 3GPP / NGAP / SEPP certificate &amp; signature buffers</span>
<span class="code-kw">#define</span> <span class="code-ty">NGAP_CERT_MAX</span> <span class="code-num">1024</span>  <span class="code-cm">// FAILS: ML-DSA-65 cert + chain requires 8,000-14,000 B</span>
<span class="code-ty">uint8_t</span> nf_cert_buf[NGAP_CERT_MAX];  <span class="code-cm">// Truncates SEPP N32 / SBA mTLS handshake</span>
<span class="code-cm">// Remediation: dynamic allocation or >= 32768 B crypto-agile TLV &amp; ASN.1 buffers</span></div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Telecom Code Layer</th>
        <th style="width:36%;">Fixed-Buffer Pattern Detected</th>
        <th style="width:40%;">Operational Failure &amp; Remediation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C/C++ 3GPP ASN.1 &amp; NGAP</strong></td>
        <td><code class="inline">uint8_t cert_buf[1024]</code> or fixed 2 KB Diameter / GTP-C security payload structs.</td>
        <td>Aborts AMF/SMF peer registration on PQC cert chains; refactor to dynamic buffers &gt;=32 KB via <code class="inline">/cbom/agility</code>.</td>
      </tr>
      <tr>
        <td><strong>Go / Rust 5G SBA Proxies</strong></td>
        <td>Fixed 4 KB TLS ClientHello read buffers or <code class="inline">make([]byte, 2048)</code> JWS verifiers.</td>
        <td>Drops <code class="inline">X25519MLKEM768</code> handshakes and N32-f JOSE signatures; raise read limits to &gt;=16 KB and test in sandbox.</td>
      </tr>
      <tr>
        <td><strong>Java / Kotlin OSS &amp; SM-DP+</strong></td>
        <td><code class="inline">ByteBuffer.allocate(1024)</code> or <code class="inline">VARCHAR(2048)</code> subscriber cert DB columns.</td>
        <td>Throws <code class="inline">BufferOverflowException</code> or SQL truncation during eSIM profile signing; migrate to <code class="inline">BYTEA/BLOB</code>.</td>
      </tr>
      <tr>
        <td><strong>SEPP &amp; Open Gateway NGINX</strong></td>
        <td>Default 8 KB <code class="inline">large_client_header_buffers</code> on ingress mTLS / CAMARA gateways.</td>
        <td>Returns HTTP 431/400 on forwarded <code class="inline">ML-DSA</code> client certs or OAuth2 tokens; raise caps to 32 KB.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Catch PQC Breakage in Source Before Cutover</div>
    <p>QuantZen's <code class="inline">/cbom/agility</code> engine automatically scores every fixed <code class="inline">char[]</code>, <code class="inline">uint8_t[]</code>, <code class="inline">ByteBuffer</code>, and <code class="inline">Buffer.alloc</code> declaration across 6 languages against target ML-KEM and ML-DSA sizes before any lab or production upgrade.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - KEY CUSTODY & CWE-338
    pages.append(
        page_chrome(
            "SECTION 07 · KEY CUSTODY & CWE-338",
            9,
            """
  <div class="kicker">Section 07 &middot; Secret Hygiene Without Extraction</div>
  <h1 class="page-title">Baseband, VNF &amp; Telco Cloud Key Custody and Entropy (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Deploying ML-KEM or ML-DSA cannot protect a 5G core if NF signing keys sit hardcoded inside Helm charts, vendor basebands reuse predictable session nonces (<code class="inline">CWE-338</code>), or telco cloud KMS policies never rotate.<a class="cite" href="#ref8">[8]</a> QuantZen's <code class="inline">/cbom/provenance</code> engine audits custody and entropy while keeping raw secrets inside the operator perimeter.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Custody Domain</th>
        <th style="width:39%;">Common Telecom Finding</th>
        <th style="width:38%;">QuantZen Provenance Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>5G Core CNF Repos</strong></td>
        <td><code class="inline">HARDCODED_IN_CODE</code> NF TLS PEMs, static Milenage OPc test vectors, or unencrypted Secrets in GitOps repos.</td>
        <td>Classify custody state without printing secret values; migrate keys to CloudHSM / Kubernetes KMS envelopes.</td>
      </tr>
      <tr>
        <td><strong>Baseband &amp; O-RAN RIC</strong></td>
        <td><code class="inline">CWE-338</code> <code class="inline">rand()</code> / <code class="inline">Math.random()</code> nonce generation and non-constant-time signature comparisons.<a class="cite" href="#ref8">[8]</a></td>
        <td>Flag weak PRNGs and timing side channels in AST; generate fail-closed <code class="inline">CSPRNG</code> patches for sandbox validation.</td>
      </tr>
      <tr>
        <td><strong>SIM / eSIM Provisioning</strong></td>
        <td>Long-lived SM-DP+ signing keys stored on local disk instead of FIPS 140-3 Level 3 HSM partitions.</td>
        <td>Map local PEM/PKCS#12 custody gaps and track migration into hardware-backed HSM + <code class="inline">SLH-DSA</code> roots.</td>
      </tr>
      <tr>
        <td><strong>AWS Telco Cloud</strong></td>
        <td>Uninventoried KMS keys, ACM-PCA hierarchies, CloudHSM clusters, Secrets Manager vaults, and S3 CDR buckets.</td>
        <td>Execute read-only 11-service AWS discovery (never calling <code class="inline">get_secret_value</code>) for complete custody mapping.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why CWE-338 Defeats Lattice Cryptography</div>
      <p>ML-KEM encapsulation and ML-DSA signing depend critically on fresh cryptographic randomness. A weak <code class="inline">CWE-338</code> PRNG inside a VNF container or baseband daemon leaks private signing keys or session secrets even with post-quantum algorithms enabled.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref8">[8]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Zero-Secret AWS &amp; On-Prem Telemetry</div>
      <p>QuantZen's 11-service AWS adapter inspects KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, and Secrets Manager metadata strictly read-only, preserving sovereign carrier compliance.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Fix Custody &amp; Entropy Before Upgrading Ciphers</div>
    <p>Eliminating hardcoded CNF keys, migrating SM-DP+ roots into HSM custody, and patching <code class="inline">CWE-338</code> PRNGs removes immediate classical exploits while preparing clean foundations for ML-KEM and ML-DSA.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - UNIFIED TELECOM CBOM
    pages.append(
        page_chrome(
            "SECTION 08 · UNIFIED TELECOM CBOM",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Eliminating Multi-Vendor Blind Spots</div>
  <h1 class="page-title">Unified Telecom CBOM: AST, Vendor CNF Binaries, AWS &amp; eBPF Telemetry</h1>
  <p>
    Mobile operators run heterogeneous stacks spanning in-house Go/Java CAMARA APIs, third-party C++ CNF/VNF containers, AWS Telco Cloud services, and live UPF/SEPP Linux hosts. Correlating all four layers produces one verifiable <strong>CycloneDX 1.6 CBOM</strong>.<a class="cite" href="#ref9">[9]</a>
  </p>
  <div class="figure-wrap">
    {svg_unified_telecom_cbom()}
    <div class="fig-cap">Figure 1.4: Unified Telecom CBOM uniting 6-language AST, offline CNF binaries, 11-service AWS discovery, and eBPF libssl wire probes.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Discovery Plane</th>
        <th style="width:38%;">Telecom Artifacts Inspected</th>
        <th style="width:38%;">Hidden Cryptographic Risk Exposed</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>6-Language Tree-sitter AST</strong></td>
        <td>C/C++, Java, Kotlin, Go, Python, and JS/TS 5G NFs, CAMARA APIs, and OSS/BSS mediation code.</td>
        <td>Fixed 1-4 KB ASN.1/HTTP2 buffers, <code class="inline">CWE-338</code> PRNGs, hardcoded keys, and SHA-1/RSA-1024 pins.</td>
      </tr>
      <tr>
        <td><strong>Offline Binary Scanner</strong></td>
        <td>Compiled <code class="inline">.so</code>, <code class="inline">.dll</code>, <code class="inline">.exe</code>, and <code class="inline">.jar</code> baseband libraries, O-RAN xApps, and vendor CNFs.</td>
        <td>Statically linked legacy OpenSSL/BouncyCastle runtimes lacking <code class="inline">ML-KEM</code> or <code class="inline">ML-DSA</code> support.</td>
      </tr>
      <tr>
        <td><strong>AWS 11-Service Discovery</strong></td>
        <td>KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager.</td>
        <td>Classical-only Telco private CAs, TLS 1.2 Open Gateway ALBs, and unrotated CDR KMS keys.</td>
      </tr>
      <tr>
        <td><strong>Linux eBPF <code class="inline">libssl</code> Probe</strong></td>
        <td>Opt-in read-only BCC kernel uprobes on Linux SBA pods, SEPP proxies, and MEC UPF hosts.</td>
        <td>Captures live TLS 1.2 ECDHE fallbacks or rogue non-PQC roaming handshakes without packet drops.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Total Visibility Across Proprietary &amp; Open Stacks</div>
    <p>Pairing offline binary inspection for closed-source vendor CNFs with passive eBPF <code class="inline">libssl</code> telemetry on live Linux gateways exposes real-world cipher posture with zero active scanning of radio nodes.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - BUBBLEWRAP SANDBOX & OPENSSL 3.5+
    pages.append(
        page_chrome(
            "SECTION 09 · SANDBOXED TELECOM VERIFICATION",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Zero-Outage Canary Readiness</div>
  <h1 class="page-title">Zero-Outage Telecom Patch Verification with OpenSSL 3.5+ &amp; Bubblewrap</h1>
  <p>
    Carrier maintenance windows tolerate zero unplanned signaling drops across millions of active subscribers. Before promoting an updated SEPP proxy, 5G SBA ingress, or O-RAN gateway configuration, QuantZen's <code class="inline">/code-simulate</code> engine executes proposed diffs and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> self-tests inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_telecom_pipeline()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened 32 KB telecom buffers prior to canary rollout.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ PQC Parity Self-Tests</div>
      <p>Capability-gated OpenSSL 3.5+ checks confirm <code class="inline">ML-KEM-768</code> key encapsulation and <code class="inline">ML-DSA-65</code> signing roundtrips pass inside the exact container base image used by SBA NFs and SEPP proxies.</p>
    </div>
    <div class="card">
      <div class="card-title">Fail-Closed <code class="inline">--unshare-all</code> Isolation</div>
      <p>Simulated patches run with read-only rootfs, ephemeral tmpfs, and zero live carrier network access, verifying widened 32 KB JOSE/ASN.1 buffers and CSPRNG replacements before human PR approval.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Evidence-Backed Canary Cutover</div>
    <p>Every buffer resize, CSPRNG fix, and hybrid TLS policy ships to carrier staging and canary clusters accompanied by a deterministic sandbox test pass and human-approved pull request.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT WAVES
    pages.append(
        page_chrome(
            "SECTION 10 · MOSCA & QISKIT CARRIER WAVES",
            12,
            """
  <div class="kicker">Section 10 &middot; Quantitative Carrier Prioritization</div>
  <h1 class="page-title">Prioritizing Carrier &amp; RAN Rollouts with Mosca <code class="inline">X+Y&gt;Z</code> &amp; IBM Qiskit</h1>
  <p>
    Tier-1 and regional operators manage thousands of base stations, roaming interconnects, and legacy SIM cohorts. Combining <strong>Mosca's inequality</strong> (<code class="inline">X + Y &gt; Z</code>) with <strong>IBM Qiskit</strong> fault-tolerant resource modeling lets carrier CISOs rank migration waves by actual HNDL shelf-life and vendor turnaround complexity.<a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    QuantZen's <code class="inline">quantzen/quantum/</code> module executes IBM Qiskit <code class="inline">StatevectorSampler</code> Shor and Grover circuits alongside Gidney-Ekera 2021 logical-qubit estimates while strictly separating hardware CRQC timelines from binding regulatory mandates (CNSA 2.0, NIST IR 8547, EU CRA, NIS2, India DoT/DPDP).
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:15%;">Wave</th>
        <th style="width:24%;">Asset Lifespan (X)</th>
        <th style="width:33%;">Target Telecom Assets</th>
        <th style="width:28%;">Engineering Deliverable</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill-sm pill-navy">Wave 1</span></td>
        <td><strong>10 to 15 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Subscriber &amp; Roaming Roots</span></td>
        <td>SEPP N32 roaming links, SUCI home-network keys, SGP.32 CI/SM-DP+ roots, and <code class="inline">CWE-338</code> / hardcoded key fixes.</td>
        <td>Deploy <code class="inline">X25519MLKEM768</code> SEPP edges, offline <code class="inline">SLH-DSA</code> roots, and CSPRNG patches.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-blue">Wave 2</span></td>
        <td><strong>5 to 10 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">5G SBA &amp; O-RAN Core</span></td>
        <td>NRF/AUSF/UDM mTLS meshes, O-RAN O1/E2/F1 gateways, and AWS Telco KMS/ACM-PCA hierarchies.</td>
        <td>Widen buffers &gt;=32 KB via <code class="inline">/cbom/agility</code>, deploy <code class="inline">ML-DSA-65</code> certs, and verify in <code class="inline">bubblewrap</code>.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-cyan">Wave 3</span></td>
        <td><strong>&lt; 5 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Open Gateway &amp; Tenders</span></td>
        <td>GSMA Open Gateway CAMARA APIs, BSS portals, and next-gen 5G/6G RAN &amp; eUICC vendor RFPs.</td>
        <td>Mandate CycloneDX 1.6 CBOMs and PQC-capable silicon/software in all carrier procurement tenders.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Stopping New Classical Technical Debt</div>
      <p>Requiring CycloneDX 1.6 CBOMs and ML-KEM/ML-DSA readiness in every new O-RAN, CNF, and eSIM tender blocks fresh 10-year RSA/ECC lock-in ahead of EU CRA (Dec 11, 2027).<a class="cite" href="#ref9">[9]</a><a class="cite" href="#ref11">[11]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Protecting Roaming Traffic First</div>
      <p>Upgrading Wave 1 SEPP N32 interconnects and lawful-intercept trunks immediately neutralizes state-level fiber HNDL exposure while Wave 2 SBA meshes roll out safely.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Disciplined Multi-Wave Execution</div>
    <p>Close Wave 1 roaming and subscriber HNDL gaps now, modernize Wave 2 SBA and O-RAN control planes in scheduled CNF releases, and lock Wave 3 PQC requirements into every carrier RFP.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - RED AGENT, AUDIT CHAINS & MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · CONTINUOUS PROOF & MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; Continuous API Verification &amp; Telecom Compliance</div>
  <h1 class="page-title">Continuous Open Gateway Red-Agent Verification, Audit Chains &amp; Mandates</h1>
  <p>
    Carrier CNF upgrades and roaming failovers can quietly re-enable TLS 1.2 downgrades or expose CAMARA API endpoints. QuantZen's <strong>24/7 SSRF-safe Autonomous Red Agent</strong> (with deterministic fallback) probes authorized telecom edge and Open Gateway endpoints under strict RFC 1918/metadata SSRF guards, sealing every CBOM, eBPF wire snapshot, and sandbox proof into a <strong>SHA-256 hash-chained audit trail</strong>.<a class="cite" href="#ref9">[9]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:25%;">Mandate / Standard</th>
        <th style="width:22%;">Effective Window</th>
        <th style="width:53%;">Telecom, 5G &amp; eSIM Audit Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>GSMA PQ.11 / PQ.14 &amp; 3GPP</strong></td>
        <td>Active Industry Guidance</td>
        <td>Requires crypto inventory across 5G SBA, SUCI, SEPP N32, and SGP.32 eSIM ecosystems with hybrid PQC readiness.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a></td>
      </tr>
      <tr>
        <td><strong>EU CRA &amp; EU NIS2</strong></td>
        <td>NIS2 Active; CRA Dec 11, 2027</td>
        <td>Mandates SBOM/CBOM lifecycle tracking, secure-by-design crypto-agility, and essential telecom infrastructure resilience.<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 2027 Gate to 2030/33</td>
        <td>Mandates <code class="inline">ML-DSA-87</code> / LMS firmware signing and <code class="inline">ML-KEM-1024</code> networking for defense and carrier NSS.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547</strong></td>
        <td>2030 / 2031 Federal Cutoff</td>
        <td>Deprecates classical RSA and ECC across key establishment (2030) and digital signatures (2031).</td>
      </tr>
      <tr>
        <td><strong>India DoT, CERT-In &amp; DPDP</strong></td>
        <td>DPDP Rules May 13, 2027</td>
        <td>Mandates telecom subscriber data encryption safeguards, 6-hour incident reporting, and 180-day forensic log retention.</td>
      </tr>
      <tr>
        <td><strong>UK TSA / NCSC &amp; UAE Policy</strong></td>
        <td>Active National Frameworks</td>
        <td>Enforces telecom vendor cryptographic transparency, PQC transition roadmaps, and regulated key custody proof.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">19-Framework Audit Evidence Pack</div>
    <p>One tamper-evident SHA-256 hash chain uniting CycloneDX 1.6 telecom CBOMs, AWS Telco custody maps, eBPF wire snapshots, and OpenSSL 3.5+ sandbox receipts satisfies GSMA, EU CRA/NIS2, CNSA 2.0, and national telecom regulators together.</p>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum Telecom &amp; 5G Security</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a sovereign <strong>Verify &rarr; Route &rarr; Prove</strong> software platform running inside carrier private clouds or air-gapped labs without extracting private keys or interrupting live radio traffic. Below we separate verified capabilities built in software today from planned 2027+ telecom roadmap extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Multi-Plane Telecom CBOM:</strong> Scans 6-language 5G NF/API codebases, compiled <code class="inline">.so/.dll/.exe/.jar</code> vendor binaries, and 11 AWS Telco services (zero <code class="inline">get_secret_value</code> calls) into CycloneDX 1.6.</li>
        <li><strong>3GPP Buffer &amp; Custody Gates:</strong> Detects fixed ASN.1/HTTP2 cert buffers (<code class="inline">/cbom/agility</code>), hardcoded keys, and <code class="inline">CWE-338</code> PRNGs (<code class="inline">/cbom/provenance</code>).</li>
        <li><strong>eBPF Wire Probe &amp; Bubblewrap Sandbox:</strong> Monitors live <code class="inline">libssl</code> TLS on Linux SBA/SEPP/UPF hosts and validates OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> diffs via <code class="inline">/code-simulate</code>.</li>
        <li><strong>Qiskit Lab, Red Agent &amp; Audit Chain:</strong> Models Mosca/Gidney-Ekera carrier waves, probes authorized Open Gateway APIs safely, and exports 19-framework SHA-256 receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Telecom &amp; Embedded Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Partner-Gated eSIM &amp; Baseband Sizing (2027+):</strong> Scoped <code class="inline">Device Route v1</code> RAM/flash/APDU/128B-MTU profiling for constrained cellular IoT modules and eUICCs alongside active OEM/telecom pilots.</li>
        <li><strong>SEPP N32 &amp; O-RAN Proxy Blueprints (2027+):</strong> Pre-validated hybrid <code class="inline">X25519MLKEM768</code> / <code class="inline">ML-DSA-65</code> N32-f JOSE and O-RAN O1/E2 gateway reference configurations.</li>
        <li><strong>Vendor Attestation &amp; SI Workbench (2028+):</strong> Multi-operator supplier portal verifying third-party CNF/VNF and eSIM vendor CBOMs prior to core deployment.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign Carrier Resilience at Scale</div>
    <p>QuantZen unifies code-to-wire cryptographic visibility, deterministic 3GPP buffer safety, sandbox-verified PQC patches, and continuous SHA-256 compliance proof across modern 5G and sovereign telecom infrastructure.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build a Multi-Plane Telco CBOM", "Inventory 6-language 5G NF code, .so/.dll/.jar vendor CNFs, and AWS Telco metadata."),
        ("Probe Live Core TLS Passively", "Deploy opt-in Linux eBPF libssl uprobes on SBA, SEPP, and MEC UPF hosts without dropping frames."),
        ("Protect SEPP N32 Roaming First", "Upgrade inter-PLMN N32-c TLS to X25519MLKEM768 and N32-f JOSE signing to ML-DSA-65."),
        ("Plan Hybrid SUCI Concealment", "Prepare UDM SIDF pipelines and future UE/USIM profiles for ML-KEM-768 SUCI protection."),
        ("Right-Size SGP.32 eSIM Flows", "Keep constrained OTA payloads symmetric while anchoring SM-DP+ / CI roots to ML-DSA or LMS."),
        ("Preserve O-RAN Fronthaul Speed", "Keep 100-250 us eCPRI CUS-plane loops symmetric while upgrading O1/E2/M-plane to PQC."),
        ("Widen Fixed 3GPP ASN.1 Buffers", "Run /cbom/agility to expand 1-4 KB NGAP, Diameter, and SEPP proxy buffers to >=32 KB."),
        ("Purge Hardcoded Keys & CWE-338", "Use /cbom/provenance to remove embedded OPc/TLS secrets and weak PRNGs in CNFs/basebands."),
        ("Verify in Bubblewrap First", "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 patches via /code-simulate before canary cutovers."),
        ("Seal SHA-256 Audit Receipts", "Probe Open Gateway APIs with Red Agent and export GSMA, CRA, CNSA 2.0, and DPDP proof."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("5G SBA (Service-Based Arch.):", "HTTP/2 RESTful 5G core control plane connecting NRF, AUSF, UDM, AMF, and SMF over mTLS."),
        ("SUPI / SUCI:", "Permanent 5G subscriber ID concealed over radio via ECIES today and targeted for ML-KEM hybrid protection."),
        ("SEPP (N32-c / N32-f):", "Security Edge Protection Proxy securing inter-PLMN 5G roaming signaling and JOSE patches."),
        ("GSMA SGP.32:", "IoT eSIM Remote SIM Provisioning architecture pairing eIM agents and SM-DP+ servers."),
        ("Open RAN (O1 / E2 / F1):", "Disaggregated RAN interfaces separating sub-ms eCPRI fronthaul from PQC-ready control links."),
        ("CWE-338 Weak PRNG:", "Predictable random number generators compromising nonces and keys, caught by QuantZen AST checks."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "GSMA PQ.11: Post-Quantum Cryptography Guidelines for Telecom Networks & Use Cases", "https://www.gsma.com/security/resources/post-quantum-telco-network-taskforce/"),
        ("[5]", "GSMA SGP.32: eSIM IoT Technical Specification & Remote Provisioning Architecture", "https://www.gsma.com/solutions-and-impact/technologies/esim/esim-for-iot/"),
        ("[6]", "3GPP TS 33.501: Security Architecture and Procedures for 5G System (SBA, SUCI & N32)", "https://www.3gpp.org/specifications-technologies/specifications-by-series"),
        ("[7]", "O-RAN Alliance Security Work Group (WG11): Open RAN Security Specifications", "https://www.o-ran.org/specifications"),
        ("[8]", "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[9]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "Regulation (EU) 2024/2847 (Cyber Resilience Act) & Directive (EU) 2022/2555 (NIS2)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Telecom, 5G &amp; eSIM PQC Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Telecom, 5G &amp; Post-Quantum Security Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 014 (December 20, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security">quantzenpqc.com/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security | QuantZen Whitepaper 014</title>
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
h1 {{ font-family: 'InterDisplay', sans-serif; font-size: 44px; font-weight: 700; line-height: 1.09; letter-spacing: -0.026em; color: #071B35; margin-bottom: 18px; }}
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 21px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 014</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum Telecom, 5G Core, Open RAN &amp; eSIM Security</h1>
        <div class="sub">5G SBA mTLS, SUCI Subscriber Privacy, GSMA SGP.32 eSIM Sizing, ASN.1 Buffer Agility &amp; Carrier Resilience</div>
        <div class="tags">
          <span class="tag-dark">5G SBA &amp; SEPP N32</span>
          <span class="tag-out">SUCI &amp; SGP.32 eSIM</span>
          <span class="tag-cyan">Open RAN &amp; eBPF CBOM</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_014.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "5G Service-Based Architecture mTLS, SUCI Quantum-Safe Subscriber Privacy, GSMA SGP.32 eSIM Sizing, Fixed ASN.1 Buffer Agility, and Sovereign Carrier Resilience (QuantZen Knowledge Series: Whitepaper 014)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Telecom Security", "5G Core", "Open RAN", "GSMA SGP.32", "eSIM", "SUCI", "SEPP N32", "ML-KEM", "ML-DSA", "SLH-DSA", "CBOM", "QuantZen"]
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
