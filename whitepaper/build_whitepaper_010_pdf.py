#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 010
POST-QUANTUM DATA-AT-REST, DATABASE ENCRYPTION, AND SOVEREIGN STORAGE SECURITY
ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Column Agility, Cloud KMS Custody,
Air-Gapped Backup Provenance, and Long-Term HNDL Defense
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_010_Data_At_Rest_KMS_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_010_Data_At_Rest_KMS_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_010_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-009)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_010_Data_At_Rest_KMS_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_010_Data_At_Rest_KMS_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_010_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp010_build")
TMP_HTML = BUILD_DIR / "whitepaper_010.html"
TMP_COVER_HTML = BUILD_DIR / "cover_010.html"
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
    (1, "Cover: Post-Quantum Data-at-Rest, Database Encryption & Sovereign Storage"),
    (2, "Executive Summary: Why Stored Archives Face the Highest HNDL Exposure"),
    (3, "01 · Data-at-Rest Threat Model: Snapshots, Backups, Replicas & HNDL"),
    (4, "02 · Symmetric vs. Asymmetric Storage Cryptography (Grover vs. Shor)"),
    (5, "03 · ML-KEM Envelope Encryption & DEK Re-Wrapping Architecture"),
    (6, "04 · Database TDE, Column-Level Encryption & Searchable Stores"),
    (7, "05 · Object Storage, Block Volumes & Sovereign Air-Gapped Backups"),
    (8, "06 · Wrapped-DEK Buffer & Schema Agility (/cbom/agility)"),
    (9, "07 · Key Custody, Weak PRNGs & KMS Provenance (/cbom/provenance)"),
    (10, "08 · Unified Storage CBOM: AST, Binary, Cloud & eBPF Correlation"),
    (11, "09 · Sandboxed Envelope Migration & OpenSSL 3.5+ Verification"),
    (12, "10 · Prioritizing Storage Waves with Mosca X+Y>Z & IBM Qiskit"),
    (13, "11 · Continuous Verification, Audit Chains & Global Data Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum Data-at-Rest Security"),
    (15, "13 · 10-Step Data-at-Rest Checklist, Glossary & Primary References"),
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
  font-size: 9.65pt;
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
  font-size: 19.5pt;
  line-height: 1.14;
  letter-spacing: -0.022em;
  color: #071B35;
  margin: 0 0 8px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 11.1pt;
  line-height: 1.24;
  color: #071B35;
  margin: 9px 0 5px 0;
}
p { margin: 0 0 6.5px 0; }
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 2px 0 2px 12px;
  margin: 6px 0 8px 0;
  font-size: 10.1pt;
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
  font-size: 9.5pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p, .card-white p {
  margin: 0;
  font-size: 8.65pt;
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
  font-size: 8.95pt;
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
  font-size: 8.75pt;
  line-height: 1.38;
  color: #3A2A0D;
}
ul.clean-list { margin: 4px 0 6px 0; padding-left: 16px; }
ul.clean-list li { margin-bottom: 3.8px; font-size: 8.95pt; line-height: 1.38; }
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.2pt;
  margin: 6px 0 7px 0;
  border: 1px solid #D7E3F1;
}
table.data-tbl th {
  background: #071B35;
  color: #FFFFFF;
  text-align: left;
  padding: 5.5px 7.5px;
  font-weight: 600;
  font-size: 7.9pt;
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
  font-size: 7.65pt;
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
  font-size: 9.65pt;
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
  font-size: 8.7pt;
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
  font-size: 7.95pt;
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
    <div class="hdr-right">Post-Quantum Data-at-Rest &amp; KMS Security</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 010 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum data-at-rest and KMS envelope architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">STORAGE PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Storage CBOM</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">AST + AWS KMS/S3/RDS</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">DEK Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/cbom/agility &amp; Schema</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">ML-KEM Envelope</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">AES-256-GCM + FIPS 203</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">WORM + DPDP Evidence</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Sovereign Governance, Retention Policy &amp; Audit Proof</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Mosca X+Y&gt;Z prioritization, Qiskit modeling, DPDP, RBI Q-SAFE &amp; CNSA 2.0</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; Air-Gapped Backup Provenance &amp; Manifest Signing</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Immutable WORM snapshots signed with ML-DSA-65 and SLH-DSA roots</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Database TDE, Column Encryption &amp; DEK Schema Sizing</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Expand VARBINARY/char[] wrapped-DEK headers for 1,088-1,568 B KEMs</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; ML-KEM-768/1024 Envelope Wrapping &amp; Cloud KMS Custody</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Eliminate hardcoded keys &amp; CWE-338 IVs; re-wrap DEKs without bulk re-copy</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; 256-Bit Symmetric Bulk Cipher &amp; HSM Root Custody</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">AES-256-GCM / XChaCha20-Poly1305 retaining 128-bit post-Grover security</text>
</svg>
"""


def svg_hndl_storage_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HNDL attack path against stored backups and RSA-wrapped DEKs versus ML-KEM defense">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">1. Exfiltrated Snapshot</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">Misconfigured S3, replica,</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">or stolen backup image</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. Header Extraction</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Ciphertext contains</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">RSA-2048 / ECDH wrapped DEK</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">3. Future CRQC Break</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">Shor recovers KEK, then</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">unwraps plaintext AES DEK</text>

  <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">4. 20-Yr Exposure</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Health, financial &amp; IP</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">records breached later</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#0E6942">QuantZen Data-at-Rest Defense-in-Depth Control Points</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Storage CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AWS KMS/S3/RDS + AST</text>
  <text x="270" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Custody &amp; PRNG Gate</text>
  <text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Block CWE-338 &amp; Hardcoded Keys</text>
  <text x="440" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">DEK Envelope Sizing</text>
  <text x="440" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">ML-KEM-1024 + AES-256-GCM</text>
  <text x="592" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Verifiable Proof</text>
  <text x="592" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
</svg>
"""


def svg_mlkem_envelope() -> str:
    return """
<svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ML-KEM envelope re-wrapping architecture for stored data encryption keys">
  <rect x="0" y="0" width="680" height="174" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="168" height="138" rx="9" fill="#071B35"/>
  <text x="98" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">HSM / Cloud KMS Root</text>
  <rect x="28" y="52" width="140" height="40" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="98" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">ML-KEM-1024 KEK</text>
  <text x="98" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#C9DCF2">pk: 1,568 B | ct: 1,568 B</text>
  <rect x="28" y="102" width="140" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="98" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">ML-DSA-65 Policy Sig</text>
  <text x="98" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#C9DCF2">Binds KEK version &amp; TTL</text>

  <line x1="182" y1="87" x2="216" y2="87" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="216,83 224,87 216,91" fill="#1262C5"/>

  <rect x="224" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="336" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">PQ Envelope Metadata Header</text>
  <rect x="240" y="52" width="192" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="336" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">1. KEM Encapsulate + HKDF-SHA384</text>
  <text x="336" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">Derives 256-bit wrapping key (KEK_wrap)</text>
  <rect x="240" y="102" width="192" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="336" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">2. Re-Wrap Existing 256-bit DEK</text>
  <text x="336" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">Header grows 0.3 KB -&gt; 1.6 KB; zero data copy</text>

  <line x1="448" y1="87" x2="482" y2="87" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="482,83 490,87 482,91" fill="#0E6942"/>

  <rect x="490" y="18" width="176" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="578" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Bulk Encrypted Payload</text>
  <rect x="504" y="54" width="148" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="578" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">AES-256-GCM / XChaCha20</text>
  <text x="578" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">96-bit CSPRNG / counter IV</text>
  <rect x="504" y="102" width="148" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="578" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Petabyte Objects &amp; DB</text>
  <text x="578" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AAD binds tenant &amp; key ID</text>
</svg>
"""


def svg_unified_storage_cbom() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified storage CBOM correlation across AST, binaries, AWS services, and eBPF probes">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">Ciphers, DEK buffers, CWE-338 IVs</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">KMS, S3, RDS, EBS, CloudHSM, Secrets</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">Live DB &amp; KMS TLS session ciphers</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35"/>
  <text x="357" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">QuantZen Storage Graph</text>
  <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">KMS-to-Bucket &amp; DB Map</text>
  <text x="357" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
  <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5"/>
  <text x="357" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Prioritization</text>
  <text x="577" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Weak AES-128 / 3DES Stores</text>
  <text x="577" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed 256 B DEK Columns</text>
  <text x="577" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. Hardcoded Keys &amp; Bad IVs</text>
  <text x="577" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. Mosca 20-Yr Retention Rank</text>
</svg>
"""


def svg_sandbox_envelope_pipeline() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox verifying ML-KEM envelope wrapping and schema migrations">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. Envelope &amp; DDL Diff</text>
  <text x="87" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage AES-256-GCM,</text>
  <text x="87" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">ML-KEM-768 wrapper &amp;</text>
  <text x="87" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">BYTEA / 4 KB DEK columns</text>
  <text x="87" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">zero production secrets</text>
  <text x="266" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Wrap/Unwrap Test</text>
  <text x="446" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">encapsulate/decapsulate</text>
  <text x="446" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">&amp; AAD integrity checks</text>
  <text x="446" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,74 550,78 542,82" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Safe Rollout</text>
  <text x="608" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Data Loss</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 010</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security</h1>
  <div class="cover-sub">ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Column Agility, Cloud KMS Custody, Air-Gapped Backup Provenance, and Long-Term HNDL Defense</div>
  <p class="cover-desc">
    Upgrading network TLS links does not protect database snapshots, object buckets, disaster-recovery backups, or regulated archives already stored on disk. Because financial ledgers, medical records, and sovereign datasets remain confidential for 10 to 30 years, classical RSA and ECDH key-wrapping envelopes expose stored archives to Harvest Now, Decrypt Later (HNDL) capture unless organizations transition to 256-bit symmetric ciphers, NIST FIPS 203 ML-KEM key encapsulation, and verifiable KMS custody.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture for post-quantum data-at-rest, database encryption, and KMS custody.</div>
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
      <div class="meta-val">Data Security Architects, Cloud &amp; DBAs, KMS/HSM Engineers, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 15, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 010 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Stored Archives Face the Highest HNDL Exposure</h1>
  <div class="lead-bar">
    Enterprise post-quantum roadmaps often prioritize external TLS handshakes while leaving petabytes of database backups, object buckets, and replica snapshots protected by classical RSA-2048 or ECDH key wrapping and 128-bit symmetric keys. Stored data carries the longest confidentiality shelf life in any enterprise.
  </div>
  <p>
    Under Mosca's inequality (<code class="inline">X + Y &gt; Z</code>), an organization is already exposed if data retention time (<code class="inline">X</code>) plus cryptographic migration lead time (<code class="inline">Y</code>) exceeds the arrival of a cryptographically relevant quantum computer (<code class="inline">Z</code>). Whereas an API session token expires in minutes, regulated banking ledgers, tax filings, clinical records, semiconductor masks, and defense archives carry statutory retention mandates of 7 to 30 years.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    Many security teams assume that using AES-256 on disk makes their storage automatically quantum-safe. In practice, production storage relies on two-tier <strong>envelope encryption</strong>: bulk data is encrypted with a Data Encryption Key (DEK), and that DEK is wrapped by an asymmetric Key Encryption Key (KEK) or replicated via classical TLS and cross-region KMS sync. If an adversary exfiltrates an encrypted snapshot, backup tape, or object blob today, breaking the RSA or ECC KEK in the future unwraps the DEK and reveals the entire dataset.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Asymmetric KEK Bottleneck</div>
      <p>RSA-OAEP and ECDH-ES envelopes used in cloud BYOK, S/MIME archives, and backup agents break completely under Shor's algorithm.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Fixed-Size DEK Columns</div>
      <p>Database columns (<code class="inline">VARBINARY(256)</code>) and C/Java buffers sized for 256-byte RSA-wrapped DEKs truncate 1,088-1,568 B ML-KEM ciphertexts.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Weak PRNGs &amp; Static Keys</div>
      <p>Hardcoded AES keys in configuration files or <code class="inline">CWE-338</code> weak PRNGs generating AES-GCM nonces compromise confidentiality immediately.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Unverified Backup Provenance</div>
      <p>Disaster-recovery tapes, S3 replicas, and air-gapped snapshots frequently outlive the KMS policies and rotation records that created them.</p>
    </div>
  </div>
  <h2 class="sub">Four Pillars of Quantum-Safe Storage Architecture</h2>
  <ul class="clean-list">
    <li><strong>Full-Stack Storage CBOM:</strong> Correlate application ASTs, native binaries, 11-service AWS KMS/S3/RDS/EBS posture, and live eBPF telemetry into one CycloneDX 1.6 inventory.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>256-Bit Symmetric + ML-KEM Envelopes:</strong> Pair AES-256-GCM or XChaCha20-Poly1305 bulk encryption with NIST FIPS 203 <code class="inline">ML-KEM-768</code> or <code class="inline">ML-KEM-1024</code> KEK wrapping.<a class="cite" href="#ref1">[1]</a></li>
    <li><strong>Schema &amp; Custody Pre-Checks:</strong> Detect fixed wrapped-DEK buffers (<code class="inline">/cbom/agility</code>), hardcoded keys, and weak PRNG IVs (<code class="inline">/cbom/provenance</code>) before re-keying.<a class="cite" href="#ref5">[5]</a></li>
    <li><strong>Sandboxed Re-Wrap &amp; Audit Proof:</strong> Validate OpenSSL 3.5+ ML-KEM wrap/unwrap roundtrips in fail-closed <code class="inline">bubblewrap</code> sandboxes and emit SHA-256 audit chains.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>You do not need to re-encrypt petabytes of bulk ciphertext overnight to neutralize asymmetric HNDL exposure on stored data. Re-wrapping DEK headers with ML-KEM-1024 inside widened schemas, verifying 256-bit bulk ciphers, and eliminating hardcoded keys secures long-term archives with minimal storage downtime.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - THREAT MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · DATA-AT-REST THREAT MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Storage Adversary Mechanics</div>
  <h1 class="page-title">Data-at-Rest Threat Model: Snapshots, Backups, Replicas &amp; HNDL</h1>
  <p>
    Unlike transient network traffic, stored data is replicated across primary SSDs, read replicas, WAL logs, object storage tiers, cross-region disaster-recovery buckets, and offline backup media. An attacker needs only one leaked copy or intercepted replication stream to mount an offline decryption campaign.<a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_hndl_storage_flow()}
    <div class="fig-cap">Figure 1.2: HNDL attack path against exfiltrated snapshots and RSA/ECDH-wrapped DEKs mapped to QuantZen control points.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">Storage Asset</th>
        <th style="width:39%;">Classical Failure &amp; HNDL Exposure</th>
        <th style="width:39%;">QuantZen Post-Quantum Countermeasure</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Cloud Object &amp; Block</strong></td>
        <td>BYOK imports encrypted under RSA-2048/4096, legacy AES-128 defaults, or misconfigured cross-account KMS grants.</td>
        <td>Inventory S3, EBS, and KMS policies via read-only 11-service AWS discovery; enforce 256-bit + ML-KEM wrapping.</td>
      </tr>
      <tr>
        <td><strong>Relational &amp; NoSQL DBs</strong></td>
        <td>TDE tablespaces and column-level encryption store wrapped DEKs in fixed 256-byte columns that break on PQC upgrade.</td>
        <td>Run <code class="inline">/cbom/agility</code> across SQL/ORM schemas and app buffers before deploying 1,088-1,568 B ML-KEM headers.</td>
      </tr>
      <tr>
        <td><strong>App-Level Encryption</strong></td>
        <td>Hardcoded AES keys in YAML/code, ECB mode leaks, or <code class="inline">CWE-338</code> weak PRNGs producing colliding GCM nonces.</td>
        <td>Flag <code class="inline">HARDCODED_IN_CODE</code> keys and weak PRNGs via <code class="inline">/cbom/provenance</code>; migrate custody to HSM/KMS.</td>
      </tr>
      <tr>
        <td><strong>Replicas &amp; WAL Streams</strong></td>
        <td>Cross-DC database replication and backup uploads run over classical ECDHE TLS 1.2/1.3, exposing raw WAL traffic to HNDL.</td>
        <td>Verify hybrid <code class="inline">X25519MLKEM768</code> on DB/storage transport via Linux eBPF <code class="inline">libssl</code> probes and Red Agent checks.</td>
      </tr>
      <tr>
        <td><strong>Offline &amp; WORM Archives</strong></td>
        <td>7-to-30 year regulatory archives rely on RSA/ECDSA signatures for integrity; keys expire or crack before retention ends.</td>
        <td>Sign WORM manifests with NIST FIPS 204/205 (<code class="inline">ML-DSA-65</code> / <code class="inline">SLH-DSA</code>) and record SHA-256 audit chains.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Critical Engineering Reality</div>
    <p>Encrypting a database volume with AES-256 does not protect application-layer fields if the backup utility wraps DEKs with RSA-2048, or if an unauthenticated backup restore script trusts classical ECDSA signatures across decades.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - SYMMETRIC VS ASYMMETRIC
    pages.append(
        page_chrome(
            "SECTION 02 · GROVER VS. SHOR CRYPTOGRAPHY",
            4,
            """
  <div class="kicker">Section 02 &middot; Mathematical Foundations</div>
  <h1 class="page-title">Symmetric vs. Asymmetric Storage Cryptography (Grover vs. Shor)</h1>
  <p>
    Quantum computers impact symmetric bulk storage ciphers and asymmetric key-wrapping algorithms through fundamentally different quantum algorithms. Understanding that asymmetry prevents wasted re-encryption projects while targeting genuine quantum weaknesses.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    <strong>Grover's Algorithm (Symmetric Search):</strong> Provides at most a quadratic speedup (<code class="inline">O(2^(n/2))</code>) for unstructured key search, effectively halving brute-force bit strength in an idealized parallel-depth model. Consequently, <strong>AES-128</strong> drops toward 64-bit classical work equivalence (below NSA CNSA 2.0 thresholds), whereas <strong>AES-256</strong> and <strong>SHA-384 / SHA-512</strong> retain >=128-bit post-quantum security. <strong>Shor's Algorithm (Asymmetric Factoring &amp; Discrete Log):</strong> Breaks RSA, Diffie-Hellman, and ECC in polynomial time regardless of practical classical key size.<a class="cite" href="#ref10">[10]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Primitive &amp; Role</th>
        <th style="width:17%;">Quantum Threat</th>
        <th style="width:22%;">Effective Security</th>
        <th style="width:38%;">Data-at-Rest Migration Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>3DES / RC4 / AES-128-ECB</strong></td>
        <td>Classical + Grover</td>
        <td>Broken / &lt; 64-bit</td>
        <td><span class="pill-sm pill-amber">Immediate Retire</span> Re-encrypt stored records to AES-256-GCM.</td>
      </tr>
      <tr>
        <td><strong>AES-128-GCM / CBC</strong></td>
        <td>Grover Quadratic</td>
        <td>~64-bit idealized</td>
        <td><span class="pill-sm pill-blue">Upgrade to 256-bit</span> Rotate DEKs to AES-256 on next lifecycle cycle.</td>
      </tr>
      <tr>
        <td><strong>AES-256-GCM / XChaCha20</strong></td>
        <td>Grover Quadratic</td>
        <td>&gt;= 128-bit PQ safe</td>
        <td><span class="pill-sm pill-green">Retain &amp; Harden</span> Keep bulk cipher; enforce CSPRNG/counter nonces.</td>
      </tr>
      <tr>
        <td><strong>SHA-256 / SHA-384 / SHA-512</strong></td>
        <td>Grover / BHT</td>
        <td>128-bit to 192-bit</td>
        <td><span class="pill-sm pill-green">CNSA 2.0 Aligned</span> Use SHA-384/512 for KDFs and long-term MACs.</td>
      </tr>
      <tr>
        <td><strong>RSA-2048/4096 &amp; ECDH Wrap</strong></td>
        <td>Shor Polynomial</td>
        <td>0-bit vs. CRQC</td>
        <td><span class="pill-sm pill-amber">Replace KEK</span> Migrate key wrapping to ML-KEM-768 / ML-KEM-1024.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024 + AES-256</strong></td>
        <td>Lattice + Grover</td>
        <td>NIST Cat 5 / CNSA 2.0</td>
        <td><span class="pill-sm pill-navy">Target Standard</span> Quantum-safe KEK + bulk encryption pair.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why AES-256 Does Not Need Replacement</div>
      <p>Quantum circuit depth constraints for Grover search make exhaustive AES-256 key recovery infeasible under physical gate-time limits. NIST IR 8547 and NSA CNSA 2.0 both confirm AES-256 for long-term data at rest.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Why KDFs &amp; HMACs Still Matter</div>
      <p>HKDF-SHA256/SHA384 key derivation and AEAD authentication tags (128-bit GHASH / Poly1305) bind metadata headers so attackers cannot swap wrapped DEKs or tamper with AAD key-version fields.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Architectural Principle</div>
    <p>Separate bulk symmetric encryption (retain AES-256-GCM, retire 3DES/AES-128) from asymmetric key encapsulation (replace RSA/ECDH KEKs with ML-KEM-768/1024). This cuts migration compute cost by orders of magnitude.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - ML-KEM ENVELOPE ENCRYPTION
    pages.append(
        page_chrome(
            "SECTION 03 · ML-KEM ENVELOPE ARCHITECTURE",
            5,
            f"""
  <div class="kicker">Section 03 &middot; NIST FIPS 203 Key Wrapping</div>
  <h1 class="page-title">ML-KEM Envelope Encryption &amp; DEK Re-Wrapping Architecture</h1>
  <p>
    In classical envelope encryption, a storage engine encrypts a 10 GB database backup with a random 256-bit DEK and then encrypts that 32-byte DEK using an RSA-2048 or ECDH public key. Under NIST FIPS 203, <strong>ML-KEM</strong> replaces RSA/ECDH key transport with an encapsulation step that outputs a shared secret plus a fixed-length ciphertext (<code class="inline">ct</code>), from which HKDF-SHA384 derives the DEK-wrapping key.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_mlkem_envelope()}
    <div class="fig-cap">Figure 1.3: ML-KEM-1024 envelope re-wrapping updating the metadata header without re-copying petabyte bulk payloads.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:26%;">Wrapping Scheme</th>
        <th style="width:16%;">Public Key</th>
        <th style="width:18%;">Wrapped Header</th>
        <th style="width:40%;">Operational Tradeoff for Storage Systems</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>RSA-2048 OAEP (Baseline)</strong></td>
        <td class="num">256 B</td>
        <td class="num">256 B</td>
        <td>Classical compact envelope; vulnerable to Shor's algorithm on archived backups.</td>
      </tr>
      <tr>
        <td><strong>ECDH P-256 + AES-KW</strong></td>
        <td class="num">65 B</td>
        <td class="num">105 B</td>
        <td>Smallest classical header; breaks against CRQCs and triggers fixed-buffer risks later.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-768 (FIPS 203)</strong></td>
        <td class="num">1,184 B</td>
        <td class="num">1,128 B*</td>
        <td>Category 3 default: 1,088 B KEM ct + 40 B AES-256-GCM wrapped DEK/nonce.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-1024 (FIPS 203)</strong></td>
        <td class="num">1,568 B</td>
        <td class="num">1,608 B*</td>
        <td>Category 5 / CNSA 2.0 target: 1,568 B KEM ct + 40 B wrapped DEK; ideal for HSM roots.</td>
      </tr>
      <tr>
        <td><strong>Hybrid X25519 + ML-KEM-768</strong></td>
        <td class="num">1,216 B</td>
        <td class="num">1,160 B*</td>
        <td>Dual-defense transition header combining classical X25519 share + ML-KEM-768 ct.</td>
      </tr>
    </tbody>
  </table>
  <p style="font-size:8.2pt; color:#4A5D78;">
    *Includes 32-byte AES-256 DEK wrapped via AES-256-GCM/AES-KW plus 12-16 B tag/nonce overhead (excluding JSON/CBOR field labels or base64 encoding, which adds +33%).
  </p>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Copy Re-Wrapping Strategy</div>
    <p>For archives already encrypted with clean AES-256-GCM and unique CSPRNG nonces, security teams can decrypt only the 32-byte DEK inside a trusted KMS/HSM boundary and re-wrap it under ML-KEM-1024 without touching terabytes of ciphertext.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - DATABASE TDE & COLUMN ENCRYPTION
    pages.append(
        page_chrome(
            "SECTION 04 · DATABASE TDE & COLUMN CRYPTO",
            6,
            """
  <div class="kicker">Section 04 &middot; Relational, Document &amp; Vector Stores</div>
  <h1 class="page-title">Database TDE, Column-Level Encryption &amp; Searchable Stores</h1>
  <p>
    Enterprise databases enforce encryption across three distinct layers: Transparent Data Encryption (TDE) at the storage engine, client-side column/field encryption for PII and payment tokens, and encrypted vector/search indices for AI workloads. Each layer reacts differently to post-quantum key sizes and rotation cadence.<a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref11">[11]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Transparent Data Encryption (TDE)</div>
      <p>Page-level AES-256-XTS or AES-256-GCM encrypts tablespaces and WAL files using a Database Encryption Key (DEK) wrapped by a KMS Master Key. Upgrading TDE to PQC requires migrating the KMS wrapper to ML-KEM-1024, rotating the Master Key, and ensuring cross-region replica KMS peering uses hybrid <code class="inline">X25519MLKEM768</code> TLS.</p>
    </div>
    <div class="card">
      <div class="card-title">Client-Side Field / Column Encryption</div>
      <p>Applications encrypt sensitive columns (national IDs, PANs, clinical notes) before SQL <code class="inline">INSERT</code>. Here, wrapped DEKs or per-row key-ID headers reside inside application tables or envelope metadata JSON. Legacy <code class="inline">VARBINARY(256)</code> columns silently fail or corrupt payloads when ML-KEM headers exceed 1.1 KB.</p>
    </div>
  </div>
  <h2 class="sub">Common Anti-Patterns in Database Encryption Modernization</h2>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Database Pattern</th>
        <th style="width:38%;">Security or Operational Pitfall</th>
        <th style="width:38%;">Recommended Quantum-Safe Design</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Per-Row ML-KEM Headers</strong></td>
        <td>Storing a 1.6 KB ML-KEM ciphertext inside every 100-byte PII cell bloats table size by 16x and thrashes B-tree indexes.</td>
        <td>Share a tenant or time-window DEK cached in memory; store only an 8-16 byte <code class="inline">key_id</code> reference per row.</td>
      </tr>
      <tr>
        <td><strong>Deterministic / OPE Crypto</strong></td>
        <td>Deterministic encryption leaks equality frequency across PII columns; Order-Preserving Encryption leaks range ordering.</td>
        <td>Use randomized AES-256-GCM with blind HMAC-SHA384 index tokens keyed separately in KMS.</td>
      </tr>
      <tr>
        <td><strong>Unencrypted WAL / Temp</strong></td>
        <td>Column encryption protects base tables while sort spills, write-ahead logs, and crash dumps write plaintext to disk.</td>
        <td>Pair client-side field encryption with OS/volume AES-256-XTS and encrypted WAL archiving.</td>
      </tr>
      <tr>
        <td><strong>Inline Key Rotation Locks</strong></td>
        <td>Full-table re-encryption during peak banking hours triggers replication lag and multi-hour table locks.</td>
        <td>Implement dual-versioned <code class="inline">key_version</code> columns with background batch re-wrapping throttled by IOPS.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Per-Row Storage Efficiency</div>
    <p>Never embed full 1.1-1.6 KB ML-KEM ciphertexts into every database row. Reference a versioned, ML-KEM-wrapped tenant DEK via a compact key-identifier header so index locality and row density remain intact.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - OBJECT STORAGE & AIR-GAPPED BACKUPS
    pages.append(
        page_chrome(
            "SECTION 05 · OBJECT STORAGE & AIR-GAPPED BACKUPS",
            7,
            """
  <div class="kicker">Section 05 &middot; Cloud Buckets, Snapshots &amp; WORM Media</div>
  <h1 class="page-title">Object Storage, Block Volumes &amp; Sovereign Air-Gapped Backups</h1>
  <p>
    Backup infrastructure and cloud object stores concentrate an enterprise's entire historical state in one target. Ransomware operators and state-level HNDL collectors routinely target S3 buckets, EBS snapshot exports, and off-site disaster-recovery vaults because backup retention outlives production servers by years.<a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">Server-Side KMS (SSE-KMS)</div>
      <p>Cloud object encryption isolates keys in regional KMS HSMs. Enforce <strong>Bucket Key</strong> caching to cut KMS wrap calls while verifying key policies block unencrypted <code class="inline">PutObject</code> uploads and cross-tenant exports.</p>
    </div>
    <div class="card">
      <div class="card-title">Customer-Managed / BYOK</div>
      <p>Importing sovereign root material into cloud KMS historically used RSA-2048/4096 wrapping tokens. Transition BYOK import pipelines to hybrid or ML-KEM wrapping specs as providers roll out FIPS 203 import support.<a class="cite" href="#ref1">[1]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Immutable WORM Archives</div>
      <p>Object Lock (Compliance Mode) and air-gapped tape/disk vaults protect against ransomware deletion, but require post-quantum signatures so recovery teams can verify integrity 15 years later.</p>
    </div>
  </div>
  <h2 class="sub">Securing Long-Lived Air-Gapped Backup Manifests with ML-DSA &amp; SLH-DSA</h2>
  <p>
    A backup stored for 20 years faces two distinct quantum threats: confidentiality loss via Shor-broken KEKs, and <strong>integrity forgery</strong> if an attacker forges an RSA/ECDSA-signed restore catalog or software recovery image. Pairing <strong>ML-KEM-1024</strong> envelope encryption with <strong>NIST FIPS 205 SLH-DSA</strong> (stateless hash-based signatures) or <strong>FIPS 204 ML-DSA-87</strong> manifest signatures guarantees both secrecy and restore authenticity.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Backup Tier</th>
        <th style="width:20%;">Retention</th>
        <th style="width:28%;">Recommended Confidentiality</th>
        <th style="width:28%;">Manifest &amp; Restore Integrity</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Hot EBS / DB Snapshots</strong></td>
        <td>7 to 90 days</td>
        <td>AES-256-XTS / GCM + KMS CMK</td>
        <td>IAM-pinned KMS policy + SHA-256 checksums</td>
      </tr>
      <tr>
        <td><strong>Warm Object Replicas</strong></td>
        <td>1 to 7 years</td>
        <td>AES-256-GCM + ML-KEM-768/1024</td>
        <td>ML-DSA-65 signed catalog + Object Lock</td>
      </tr>
      <tr>
        <td><strong>Sovereign Cold / Tape</strong></td>
        <td>10 to 30 years</td>
        <td>AES-256-GCM + ML-KEM-1024 + offline HSM split</td>
        <td>SLH-DSA-128s/256s root + SHA-384 Merkle tree</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Air-Gapped Sovereign Rule</div>
    <p>Never store the unwrapping KEK or backup signing private key inside the same cloud account or backup appliance as the snapshot. Split sovereign key custody via offline HSMs and verify restore manifests with SLH-DSA or ML-DSA-87.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - BUFFER & SCHEMA AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · WRAPPED-DEK BUFFER & SCHEMA AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; QuantZen /cbom/agility Analysis</div>
  <h1 class="page-title">Wrapped-DEK Buffer &amp; Schema Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Even when engineering teams select ML-KEM-768 or ML-KEM-1024 for envelope encryption, cutovers routinely fail at runtime because storage drivers, backup daemons, and SQL metadata schemas hardcode classical 128-to-512-byte buffer sizes for wrapped DEKs and public keys. QuantZen's <code class="inline">/cbom/agility</code> analyzer scans 6-language ASTs and binaries to catch these silent truncation traps before deployment.
  </p>
  <div class="code-block"><span class="code-cm">// Anti-pattern flagged by QuantZen /cbom/agility in C/C++ storage &amp; backup agents</span>
<span class="code-kw">struct</span> <span class="code-ty">dek_envelope_hdr_v1</span> {
    <span class="code-ty">uint32_t</span> key_version;
    <span class="code-ty">uint8_t</span>  wrapped_dek[<span class="code-num">256</span>];   <span class="code-cm">// FAILS: ML-KEM-768 ct is 1,088 B; ML-KEM-1024 ct is 1,568 B!</span>
    <span class="code-ty">uint8_t</span>  gcm_iv[<span class="code-num">12</span>];
};

<span class="code-cm">// Agile refactoring verified in /code-simulate before cutover</span>
<span class="code-kw">struct</span> <span class="code-ty">dek_envelope_hdr_v2</span> {
    <span class="code-ty">uint16_t</span> alg_id;             <span class="code-cm">// 0x0203 = ML-KEM-1024 + AES-256-GCM</span>
    <span class="code-ty">uint16_t</span> kem_ct_len;         <span class="code-cm">// Explicit length field (1,088 or 1,568 B)</span>
    <span class="code-ty">uint8_t</span>  wrapped_buf[<span class="code-num">2048</span>];  <span class="code-cm">// Accommodates ML-KEM-1024 ct + wrapped 32-B DEK + tag</span>
};</div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Storage Layer</th>
        <th style="width:38%;">Fixed-Buffer / Schema Anti-Pattern</th>
        <th style="width:39%;">PQC Envelope Failure &amp; Required Fix</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C / C++ Backup Agents</strong></td>
        <td><code class="inline">uint8_t wrapped_dek[256];</code> or <code class="inline">char kek_pem[1024];</code> in custom disk headers.</td>
        <td>Truncates 1,088-1,568 B ML-KEM ciphertexts; adopt TLV framing with >=2,048 B or dynamic heap buffers.</td>
      </tr>
      <tr>
        <td><strong>Java / Kotlin Crypto</strong></td>
        <td><code class="inline">ByteBuffer.allocate(512)</code> in custom JCA key-unwrapping filters or Kafka payload headers.</td>
        <td>Throws <code class="inline">BufferOverflowException</code> on ML-KEM envelopes; size dynamically from header length.</td>
      </tr>
      <tr>
        <td><strong>Go / Node / Python SDKs</strong></td>
        <td><code class="inline">Buffer.alloc(512)</code> or fixed Redis/S3 object metadata header assumptions (&lt;= 2 KB total).</td>
        <td>Base64-encoded ML-KEM-1024 metadata exceeds 2 KB user-metadata caps; store header in binary sidecar.</td>
      </tr>
      <tr>
        <td><strong>SQL / ORM Key Tables</strong></td>
        <td><code class="inline">VARBINARY(256)</code> or <code class="inline">VARCHAR(512)</code> storing base64 wrapped DEKs in key-ring tables.</td>
        <td>Silent truncation corrupts decrypt keys; migrate columns to <code class="inline">VARBINARY(4096)</code> / <code class="inline">BYTEA</code> pre-rollout.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Truncation Discipline</div>
    <p>Never assume an encrypted blob header will stay under 512 bytes. Audit C structs, JVM ByteBuffers, S3 user-metadata limits, and SQL key columns with <code class="inline">/cbom/agility</code> before enabling ML-KEM wrapping.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - KEY CUSTODY & KMS PROVENANCE
    pages.append(
        page_chrome(
            "SECTION 07 · KEY CUSTODY & PROVENANCE",
            9,
            """
  <div class="kicker">Section 07 &middot; QuantZen /cbom/provenance &amp; AWS Discovery</div>
  <h1 class="page-title">Key Custody, Weak PRNGs &amp; KMS Provenance (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Transitioning to quantum-safe algorithms delivers zero security if the underlying AES-256 keys are committed in source repositories, if AES-GCM nonces repeat due to weak random number generators, or if cloud KMS permissions allow lateral decryption across tenants.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Hardcoded Keys &amp; Custody Classification</div>
      <p>QuantZen's <code class="inline">/cbom/provenance</code> endpoint classifies key material locations across source trees and configs (<code class="inline">HARDCODED_IN_CODE</code>, PEM blobs, environment files vs. Cloud KMS/HSM handles) without ever printing or exfiltrating raw secret values.</p>
    </div>
    <div class="card">
      <div class="card-title">CWE-338 Weak PRNG &amp; Nonce Reuse</div>
      <p>Using <code class="inline">Math.random()</code>, Python <code class="inline">random</code>, or predictable timestamps to generate a 256-bit DEK or 96-bit AES-GCM IV enables immediate key recovery or authentication-tag forgery classically. AST checks block <code class="inline">CWE-338</code> pre-merge.<a class="cite" href="#ref5">[5]</a></p>
    </div>
  </div>
  <h2 class="sub">Read-Only 11-Service AWS Storage &amp; KMS Posture Correlation</h2>
  <p>
    In cloud environments, cryptographic custody spans multiple managed services. QuantZen's <code class="inline">quantzen/aws_discovery/</code> engine performs read-only metadata inspection across 11 AWS services without ever calling <code class="inline">secretsmanager:GetSecretValue</code> or reading customer plaintext:
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">AWS Service Tier</th>
        <th style="width:38%;">Metadata Inspected (Read-Only)</th>
        <th style="width:38%;">PQC &amp; Custody Findings Surfaced</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>KMS &amp; CloudHSM</strong></td>
        <td>Key specs (RSA vs. SYMMETRIC_DEFAULT), key rotation status, origin (<code class="inline">EXTERNAL</code>/HSM), and key policies.</td>
        <td>Flags non-rotating CMKs, overly broad <code class="inline">kms:Decrypt</code> principals, and classical asymmetric KEKs.</td>
      </tr>
      <tr>
        <td><strong>S3, EBS &amp; RDS</strong></td>
        <td>Default bucket encryption, SSE-KMS bindings, EBS snapshot encryption flags, and RDS storage KMS ARNs.</td>
        <td>Identifies unencrypted snapshots, legacy SSE-S3/AES-128 drift, and cross-account snapshot shares.</td>
      </tr>
      <tr>
        <td><strong>IAM, Lambda &amp; Secrets</strong></td>
        <td>Execution roles, KMS policy wildcards, Secrets Manager rotation cadence (never <code class="inline">get_secret_value</code>).</td>
        <td>Maps which workloads can unwrap which storage DEKs, prioritizing blast-radius reduction.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Secret Inspection Guarantee</div>
    <p>QuantZen verifies key custody, rotation state, and KMS-to-storage blast radius using strictly read-only metadata APIs and local AST inspection, keeping raw secrets and plaintext records completely untouched.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - UNIFIED STORAGE CBOM
    pages.append(
        page_chrome(
            "SECTION 08 · UNIFIED STORAGE CBOM",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Eliminating Shadow Encryption</div>
  <h1 class="page-title">Unified Storage CBOM: AST, Binary, Cloud &amp; eBPF Correlation</h1>
  <p>
    Point-in-time spreadsheets fail because storage cryptography hides across four separate planes: application code, compiled database/storage drivers, cloud KMS/storage configurations, and live TLS connections carrying replication and KMS API traffic. Correlating all four into one <strong>CycloneDX 1.6 CBOM</strong> establishes ground truth.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="figure-wrap">
    {svg_unified_storage_cbom()}
    <div class="fig-cap">Figure 1.4: Unified Storage CBOM fusing 6-language AST, offline binary inspection, 11-service AWS discovery, and eBPF libssl probes.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Discovery Plane</th>
        <th style="width:38%;">Artifacts &amp; Telemetry Inspected</th>
        <th style="width:38%;">Shadow Risk Uncovered</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>6-Language Tree-sitter AST</strong></td>
        <td>Python, JS/TS, Go, Java, Kotlin, and C/C++ repositories, ORM models, and backup scripts.</td>
        <td>Legacy <code class="inline">AES/ECB</code>, hardcoded keys, <code class="inline">CWE-338</code> IV generators, and fixed wrapped-DEK arrays.</td>
      </tr>
      <tr>
        <td><strong>Offline Binary Scanner</strong></td>
        <td>Compiled <code class="inline">.so</code>, <code class="inline">.dll</code>, <code class="inline">.exe</code>, and <code class="inline">.jar/.war</code> storage connectors and vendor backup appliances.</td>
        <td>Vendored classical OpenSSL/BouncyCastle versions lacking ML-KEM support inside closed drivers.</td>
      </tr>
      <tr>
        <td><strong>AWS 11-Service Discovery</strong></td>
        <td>KMS, CloudHSM, S3, EBS/EC2, RDS, Secrets Manager, IAM, ACM, ACM-PCA, ELB/ALB, Lambda.</td>
        <td>Unencrypted EBS/RDS replicas, missing CMK rotation, and stale external BYOK import tokens.</td>
      </tr>
      <tr>
        <td><strong>Linux eBPF <code class="inline">libssl</code> Probe</strong></td>
        <td>Opt-in read-only BCC uprobes observing live TLS handshakes to KMS, S3, and database clusters.</td>
        <td>Reveals classical ECDHE/RSA replication or KMS-API wires missed by static config reviews.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Air-Gapped Sovereign Execution</div>
    <p>All AST, binary, and eBPF CBOM generation runs locally inside the client's air-gapped or private perimeter, ensuring sensitive database topologies and KMS key hierarchies never leave sovereign control.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - SANDBOXED ENVELOPE MIGRATION
    pages.append(
        page_chrome(
            "SECTION 09 · SANDBOXED MIGRATION & OPENSSL 3.5+",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Safe Automated Remediation</div>
  <h1 class="page-title">Sandboxed Envelope Migration &amp; OpenSSL 3.5+ Verification</h1>
  <p>
    Modifying key-wrapping formats or database column definitions directly in production risks permanent data unrecoverability if a serialization offset or AAD tag mismatches. QuantZen's <code class="inline">/code-simulate</code> engine validates proposed storage code changes, schema migrations, and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> roundtrips inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox before any human approves a pull request.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_envelope_pipeline()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox verifying ML-KEM-768 wrap/unwrap roundtrips and widened DEK buffers before canary rollout.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ ML-KEM Roundtrip Self-Tests</div>
      <p>QuantZen executes capability-gated OpenSSL 3.5+ self-tests confirming <code class="inline">ML-KEM-768</code> keygen, encapsulation, decapsulation, and <code class="inline">ML-DSA-65</code> manifest verification succeed deterministically inside the target runtime image, eliminating missing-provider errors in production.</p>
    </div>
    <div class="card">
      <div class="card-title">EBS / EC2 PQC &amp; Backward-Read Checks</div>
      <p>Every migration patch is tested against dual-read fixtures containing both legacy v1 (RSA/ECDH-wrapped) and v2 (ML-KEM-wrapped) envelopes, verifying zero data loss across mixed-version restore scenarios alongside AWS EBS/EC2 PQC simulations.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Human-in-the-Loop Re-Keying Gate</div>
    <p>Automated remediation stages diffs and regression results inside isolated namespaces with read-only root filesystems and no network access, requiring explicit human engineering approval before production KMS or database cutover.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT WAVE PLANNING
    pages.append(
        page_chrome(
            "SECTION 10 · MOSCA & QISKIT WAVE PRIORITIZATION",
            12,
            """
  <div class="kicker">Section 10 &middot; Quantitative Quantum Risk Modeling</div>
  <h1 class="page-title">Prioritizing Storage Waves with Mosca <code class="inline">X+Y&gt;Z</code> &amp; IBM Qiskit</h1>
  <p>
    Not every bucket or database requires immediate re-wrapping. By combining <strong>Mosca's theorem</strong> with data-retention classification and <strong>IBM Qiskit</strong> resource modeling, CISOs allocate engineering capacity to datasets where archive shelf life makes HNDL exposure urgent.<a class="cite" href="#ref9">[9]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    QuantZen's <code class="inline">quantzen/quantum/</code> module executes real IBM Qiskit <code class="inline">StatevectorSampler</code> Shor and Grover demonstration circuits alongside Gidney-Ekera 2021 fault-tolerant resource estimates, explicitly separating hardware qubit timelines from binding regulatory compliance dates (NIST IR 8547, CNSA 2.0, RBI Q-SAFE, DPDP Rules).
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:16%;">Wave</th>
        <th style="width:24%;">Data Retention (X)</th>
        <th style="width:32%;">Target Storage &amp; KMS Assets</th>
        <th style="width:28%;">Engineering Deliverable</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill-sm pill-navy">Wave 1</span></td>
        <td><strong>15 to 30+ Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Sovereign, EHR, Core Ledger</span></td>
        <td>Long-term archives, WORM backups, BYOK RSA KEKs, hardcoded keys, and <code class="inline">CWE-338</code> IV generators.</td>
        <td>Eliminate weak keys/PRNGs; widen DEK schemas; adopt ML-KEM-1024 + SLH-DSA manifests.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-blue">Wave 2</span></td>
        <td><strong>5 to 15 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">BFSI, Enterprise SaaS, PII</span></td>
        <td>Production RDS/Postgres TDE, S3/EBS fleets, cross-region DB replication, and Secrets Manager rotations.</td>
        <td>Upgrade AES-128 to AES-256-GCM; enforce <code class="inline">X25519MLKEM768</code> on DB/KMS wires via eBPF proof.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-cyan">Wave 3</span></td>
        <td><strong>&lt; 5 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Ephemeral Logs &amp; Cache</span></td>
        <td>Short-lived analytics caches, transient temp volumes, and internal non-PII staging buckets.</td>
        <td>Enforce crypto-agile defaults (<code class="inline">alg_id</code> headers + dynamic buffers) during standard refreshes.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Board-Ready Risk Justification</div>
      <p>Pairing Qiskit resource modeling with concrete retention years translates abstract quantum physics into auditable Mosca <code class="inline">X+Y&gt;Z</code> priorities for risk committees and regulators.</p>
    </div>
    <div class="card">
      <div class="card-title">Zero Speculative Timelines</div>
      <p>QuantZen keeps CRQC hardware forecasts strictly separated from statutory compliance gates, anchoring execution on published mandates from NIST, NSA, RBI, and the EU.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Risk-Weighted Migration</div>
    <p>Start with 15-to-30 year sovereign, healthcare, and financial archives plus any <code class="inline">CWE-338</code> or hardcoded-key findings, while enforcing crypto-agile schema standards across every new database deployment.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - CONTINUOUS VERIFICATION & GLOBAL MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · VERIFICATION & GLOBAL MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; Audit Chains &amp; Regulatory Alignment</div>
  <h1 class="page-title">Continuous Verification, Audit Chains &amp; Global Data Mandates</h1>
  <p>
    Data-at-rest compliance cannot rely on annual manual screenshots. QuantZen's <strong>24/7 SSRF-safe Autonomous Red Agent</strong> (with deterministic fallback) continuously verifies storage-adjacent APIs and KMS/DB transport endpoints against RFC 1918/metadata SSRF guards, appending every CycloneDX CBOM, agility check, and sandboxed OpenSSL simulation to an immutable <strong>SHA-256 hash-chained audit trail</strong>.<a class="cite" href="#ref7">[7]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Framework</th>
        <th style="width:22%;">Effective Window</th>
        <th style="width:54%;">Data-at-Rest, KMS &amp; Cryptographic Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>India DPDP Act &amp; Rules</strong></td>
        <td>May 13, 2027 (Full Rules)</td>
        <td>Reasonable security safeguards (encryption, key custody, breach logging) protecting personal data at rest against statutory penalties.</td>
      </tr>
      <tr>
        <td><strong>India RBI Q-SAFE &amp; CSCRF</strong></td>
        <td>2026 to 2027+ Roadmap</td>
        <td>CBOM visibility, payment/ledger encryption hygiene, air-gapped banking readiness, and verifiable key-rotation governance.<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 2027 Gate to 2030/33</td>
        <td>Mandates AES-256 symmetric bulk encryption, SHA-384/512 hashing, ML-KEM-1024 key establishment, and ML-DSA-87 / LMS signing.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547</strong></td>
        <td>2030 / 2031 Federal Cutoff</td>
        <td>Deprecates RSA and ECC across all key sizes post-2030; requires transition of asymmetric key wrapping protecting long-lived assets.<a class="cite" href="#ref12">[12]</a></td>
      </tr>
      <tr>
        <td><strong>EU DORA &amp; GDPR</strong></td>
        <td>Active Enforcement</td>
        <td>State-of-the-art encryption of stored personal/financial data, ICT third-party key-custody oversight, and resilience testing.<a class="cite" href="#ref8">[8]</a></td>
      </tr>
      <tr>
        <td><strong>PCI-DSS v4.0 &amp; HIPAA</strong></td>
        <td>Active / 2025+ Controls</td>
        <td>Documented cryptographic inventory, strong key-management procedures for stored cardholder/ePHI data, and rotation logs.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Unified Evidence Pack</div>
    <p>A single SHA-256 hash-chained ledger uniting CycloneDX 1.6 storage CBOMs, AWS KMS custody audits, <code class="inline">/cbom/agility</code> schema checks, and sandbox verification receipts satisfies DPDP, RBI, CNSA 2.0, and DORA examiners together.</p>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum Data-at-Rest Security</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a unified <strong>Verify &rarr; Route &rarr; Prove</strong> architecture that runs inside private, on-premises, or air-gapped environments without extracting raw keys or customer data. Below we distinguish production capabilities built and verified today from planned 2027+ storage roadmap extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>6-Language AST, Binary &amp; AWS Storage CBOM:</strong> Scans Python, JS/TS, Go, Java, Kotlin, and C/C++ codebases, <code class="inline">.so/.dll/.exe/.jar</code> binaries, and 11 AWS services (<code class="inline">KMS, S3, RDS, EBS/EC2, CloudHSM, Secrets Manager</code>) with zero <code class="inline">get_secret_value</code> calls.</li>
        <li><strong>DEK Buffer Agility &amp; Custody Provenance:</strong> Flags fixed wrapped-DEK buffers (<code class="inline">/cbom/agility</code>), hardcoded keys, and <code class="inline">CWE-338</code> weak PRNGs (<code class="inline">/cbom/provenance</code>) pre-cutover.</li>
        <li><strong>Bubblewrap Sandbox &amp; OpenSSL 3.5+ Verification:</strong> Validates <code class="inline">ML-KEM-768</code> and <code class="inline">ML-DSA-65</code> self-tests, EBS/EC2 PQC simulation, and <code class="inline">/code-simulate</code> diffs inside fail-closed Linux namespaces.</li>
        <li><strong>Qiskit Lab, Red Agent &amp; SHA-256 Audit Chain:</strong> Models Shor/Grover + Gidney-Ekera timelines, probes storage APIs safely, and exports 19-framework audit chains.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Data-at-Rest &amp; KMS Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Multi-Cloud ML-KEM BYOK &amp; KMS Orchestrator (2027+):</strong> Automated key-wrapping policy orchestration across AWS KMS, Azure Key Vault, and GCP Cloud KMS as FIPS 203 import APIs stabilize.</li>
        <li><strong>Zero-Downtime DB &amp; Object Envelope Re-Wrapper (2027+):</strong> IOPS-throttled background workers re-wrapping dual-versioned DEK headers in Postgres, object stores, and backup catalogs.</li>
        <li><strong>Sovereign WORM &amp; SI Evidence Workbench (2028+):</strong> Federated multi-tenant archival verification and SLH-DSA backup manifest attestation for system integrators.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero Rip-and-Replace Storage Modernization</div>
    <p>QuantZen keeps existing databases, object stores, and HSM investments intact while systematically removing weak PRNGs, hardcoded keys, and fixed-buffer bottlenecks ahead of ML-KEM envelope cutover.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build a Storage & KMS CBOM", "Correlate 6-language AST, binary drivers, 11-service AWS discovery, and eBPF probes into CycloneDX 1.6."),
        ("Retire Legacy Bulk Ciphers", "Inventory and migrate 3DES, RC4, ECB, and AES-128 stores to AES-256-GCM or XChaCha20-Poly1305."),
        ("Eliminate Hardcoded Keys", "Run /cbom/provenance to move repository keys and static salts into HSM or Cloud KMS custody."),
        ("Fix CWE-338 IV Generators", "Replace non-CSPRNG DEK and nonce generators in AST pre-merge gates to prevent AES-GCM nonce reuse."),
        ("Widen Wrapped-DEK Buffers", "Use /cbom/agility to expand 256-byte C/Java buffers and SQL VARBINARY columns for 1.6 KB ML-KEM headers."),
        ("Use Key-ID Row References", "Avoid per-row 1.6 KB ML-KEM headers in databases; bind rows to versioned, cached tenant DEKs."),
        ("Re-Wrap Archives with ML-KEM", "Decrypt and re-wrap 256-bit DEKs under ML-KEM-1024 inside KMS/HSM without bulk data recopying."),
        ("Sign WORM Backup Manifests", "Protect 10-to-30 year sovereign restore catalogs with NIST FIPS 204 ML-DSA-87 or FIPS 205 SLH-DSA."),
        ("Verify in Bubblewrap First", "Test OpenSSL 3.5+ ML-KEM wrap/unwrap roundtrips and legacy v1/v2 dual reads via /code-simulate."),
        ("Export SHA-256 Audit Proof", "Anchor CBOMs, KMS posture, and Red Agent transport checks into hash-chained DPDP/CNSA 2.0 receipts."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("Envelope Encryption:", "Two-tier encryption where a bulk DEK encrypts data and an asymmetric or KMS KEK wraps the DEK."),
        ("DEK / KEK:", "Data Encryption Key (256-bit symmetric bulk key) and Key Encryption Key (ML-KEM/HSM wrapper)."),
        ("ML-KEM (FIPS 203):", "Module-Lattice Key-Encapsulation Mechanism replacing RSA/ECDH key transport against Shor's algorithm."),
        ("Grover's Speedup:", "Quadratic quantum search speedup leaving 256-bit symmetric ciphers (AES-256) with >=128-bit security."),
        ("TDE (Transparent Data Enc.):", "Database engine page-level encryption protecting tablespaces and WAL files under a KMS-wrapped DEK."),
        ("WORM Archive:", "Write-Once-Read-Many immutable storage protecting long-term backups from tampering or ransomware."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management", "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"),
        ("[5]", "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[6]", "NIST SP 800-38D: Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM)", "https://csrc.nist.gov/pubs/sp/800/38/d/final"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Data-at-Rest PQC Security Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Data-at-Rest &amp; Post-Quantum KMS Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 010 (December 15, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security">quantzenpqc.com/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security | QuantZen Whitepaper 010</title>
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 010</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum Data-at-Rest, Database Encryption &amp; Sovereign Storage</h1>
        <div class="sub">ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Agility, Cloud KMS Custody &amp; Long-Term HNDL Defense</div>
        <div class="tags">
          <span class="tag-dark">ML-KEM-1024 + AES-256</span>
          <span class="tag-out">DEK Schema Agility</span>
          <span class="tag-cyan">AWS KMS &amp; WORM Proof</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_010.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Column Agility, Cloud KMS Custody, Air-Gapped Backup Provenance, and Long-Term HNDL Defense (QuantZen Knowledge Series: Whitepaper 010)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Data-at-Rest Security", "Post-Quantum Cryptography", "ML-KEM", "Envelope Encryption", "Database TDE", "Cloud KMS", "CBOM", "CWE-338", "QuantZen"]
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
