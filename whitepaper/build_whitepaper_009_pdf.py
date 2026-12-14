#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 009
POST-QUANTUM PKI AND AUTOMATED CERTIFICATE LIFECYCLE MANAGEMENT:
HYBRID X.509 CHAINS, HSM CUSTODY, AND ZERO-OUTAGE ROTATION
ML-DSA and SLH-DSA Certificate Sizing, Composite and Dual-Root CA Hierarchies,
ACME and EST Protocol Agility, ASN.1 Fixed-Buffer Audits, and Continuous Rotation Proof
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_009_PKI_Certificate_Lifecycle_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_009_PKI_Certificate_Lifecycle_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_009_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-008)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_009_PKI_Certificate_Lifecycle_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_009_PKI_Certificate_Lifecycle_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_009_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp009_build")
TMP_HTML = BUILD_DIR / "whitepaper_009.html"
TMP_COVER_HTML = BUILD_DIR / "cover_009.html"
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
    (1, "Cover: Post-Quantum PKI & Automated Certificate Lifecycle Management"),
    (2, "Executive Summary: Why Enterprise PKI & Short-Lived Certs Collide with PQC"),
    (3, "01 · Post-Quantum PKI & Machine Identity Threat Model"),
    (4, "02 · X.509 Certificate Chain, CRL & OCSP Sizing Under ML-DSA & SLH-DSA"),
    (5, "03 · Root, Intermediate & Hybrid CA Hierarchies (Composite vs. Parallel)"),
    (6, "04 · Automated CLM Protocols: ACME, EST, SCEP & CMPv2 Under PQC"),
    (7, "05 · Cloud CA, HSM Custody & PKCS#11 Key Wrapping (/cbom/provenance)"),
    (8, "06 · ASN.1, PEM & Trust-Store Fixed-Buffer Agility (/cbom/agility)"),
    (9, "07 · Discovery Across Source, Binaries, AWS ACM-PCA & Live eBPF Probes"),
    (10, "08 · Sandboxed CA Rollover & Rotation Simulation (bubblewrap /code-simulate)"),
    (11, "09 · Continuous PKI Assurance via SSRF-Safe Autonomous Red Agent"),
    (12, "10 · Prioritizing PKI Waves with Mosca X+Y>Z & IBM Qiskit Modeling"),
    (13, "11 · Tamper-Evident Audit Chains & Global PKI Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum PKI & CLM"),
    (15, "13 · 10-Step Post-Quantum PKI Checklist, Glossary & Primary References"),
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
  font-size: 8.1pt;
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
  font-size: 11.1pt;
  line-height: 1.24;
  color: #071B35;
  margin: 9px 0 5px 0;
}
p { margin: 0 0 7px 0; }
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 2px 0 2px 12px;
  margin: 7px 0 9px 0;
  font-size: 10.1pt;
  line-height: 1.44;
  color: #0F2340;
  font-weight: 500;
}
a.cite {
  color: #1262C5;
  text-decoration: none;
  font-weight: 700;
  font-size: 7.7pt;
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
  padding: 8px 10px 7px 10px;
  margin: 7px 0 8px 0;
}
.figure-wrap svg { display: block; width: 100%; height: auto; }
.fig-cap {
  font-size: 8.0pt;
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
  font-size: 8.65pt;
  line-height: 1.38;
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
  padding: 8px 11px;
  margin: 8px 0;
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
  line-height: 1.37;
  color: #3A2A0D;
}
ul.clean-list { margin: 4px 0 7px 0; padding-left: 16px; }
ul.clean-list li { margin-bottom: 4px; font-size: 9.0pt; line-height: 1.39; }
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.2pt;
  margin: 6px 0 8px 0;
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
  padding: 5px 7.5px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
  line-height: 1.34;
}
table.data-tbl tr:nth-child(even) td { background: #F8FBFF; }
.num {
  font-variant-numeric: tabular-nums;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.8pt;
}
.pill-sm {
  display: inline-block;
  font-size: 6.95pt;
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
  font-size: 7.55pt;
  line-height: 1.38;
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
  font-size: 25.0pt;
  line-height: 1.09;
  letter-spacing: -0.028em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 11.9pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.55pt;
  line-height: 1.43;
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
  font-size: 7.9pt;
  line-height: 1.31;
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
  padding: 4.5px 8px;
  font-size: 7.7pt;
  line-height: 1.29;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.2pt;
  line-height: 1.31;
}
ul.ref-list li { margin-bottom: 2.1px; color: #2B3B52; }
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
    <div class="hdr-right">Post-Quantum PKI &amp; Certificate Lifecycle</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 009 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum PKI and automated certificate lifecycle management architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.0">PKI &amp; CLM PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">CA + eBPF Discovery</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">ACM-PCA &amp; Live Certs</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">ASN.1 Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">12 KB+ Chain Sizing</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Bubblewrap Rollover</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">OpenSSL 3.5+ Simulate</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Red Agent + Audit</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">SHA-256 Proof Chain</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Continuous Rotation Proof &amp; Compliance Receipts</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">SSRF-safe cert probes, Mosca risk ranking, NIST IR 8547 &amp; CNSA 2.0 chains</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; Automated CLM &amp; Short-Lived Renewal (ACME / EST)</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Zero-touch 47-day cert cadence, OCSP stapling &amp; sandboxed CA rollover</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; ASN.1 Parser Agility &amp; Key Custody Provenance</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">/cbom/agility PEM buffer checks &amp; /cbom/provenance HSM vs. hardcoded keys</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; Hybrid, Composite &amp; Parallel X.509 Hierarchies</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">SLH-DSA offline roots, ML-DSA-65 issuing CAs &amp; X.509 v3 extension compatibility</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; HSM Roots of Trust, Cloud KMS &amp; PKCS#11 Custody</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">AWS CloudHSM / ACM-PCA discovery, CKM_ML_DSA readiness &amp; zero secret leaks</text>
</svg>
"""


def svg_pki_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PKI and certificate lifecycle threat vectors from long-lived RSA roots to parser crashes">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#071B35"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">1. 20-Yr RSA/ECC Roots</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">Offline roots issued today</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">outlive 2031 PQC gates</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#7A4600">2. ASN.1 &amp; Store Crash</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">11 KB+ ML-DSA chains hit</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">2-4 KB PEM/SQL caps</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="144" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="444" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#991B1B">3. Shadow Private Keys</text>
  <text x="444" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">Orphaned certs &amp; hardcoded</text>
  <text x="444" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">PEM keys miss rotation</text>

  <line x1="516" y1="49" x2="540" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="540,45 548,49 540,53" fill="#1262C5"/>

  <rect x="548" y="18" width="118" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="607" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">4. 47-Day Churn</text>
  <text x="607" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">Manual CSR ops break</text>
  <text x="607" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">under rapid renewals</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">QuantZen Verify -&gt; Route -&gt; Prove PKI &amp; CLM Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">AST + Cloud + eBPF</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Full CA &amp; Cert Inventory</text>
  <text x="266" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">/cbom/agility &amp; Custody</text>
  <text x="266" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Parser &amp; HSM Checks</text>
  <text x="432" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Bubblewrap Simulate</text>
  <text x="432" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Zero-Outage Rotation</text>
  <text x="588" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Red Agent + Audit</text>
  <text x="588" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">SHA-256 Compliance Proof</text>
</svg>
"""


def svg_ca_hierarchy() -> str:
    return """
<svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dual-tier post-quantum CA hierarchy pairing SLH-DSA offline root with ML-DSA-65 issuing CA and automated CLM">
  <rect x="0" y="0" width="680" height="166" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="16" width="188" height="134" rx="8" fill="#071B35"/>
  <text x="110" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Tier 1: Offline Root CA</text>
  <text x="110" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C9DCF2">15 to 25 Yr Trust Anchor</text>
  <rect x="30" y="66" width="160" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="110" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#FFFFFF">SLH-DSA-128s / ML-DSA-87</text>
  <text x="110" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#9BD9F2">Stored in Trust Store Only</text>
  <rect x="30" y="106" width="160" height="30" rx="5" fill="#1262C5"/>
  <text x="110" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="700" fill="#FFFFFF">Never Transmitted on Wire</text>

  <line x1="204" y1="83" x2="238" y2="83" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="238,79 246,83 238,87" fill="#1262C5"/>
  <text x="225" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" font-weight="600" fill="#0E4D9C">Signs</text>

  <rect x="246" y="16" width="196" height="134" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="344" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Tier 2: Online Issuing CA</text>
  <text x="344" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">HSM / CloudHSM / ACM-PCA</text>
  <rect x="260" y="66" width="168" height="34" rx="5" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="344" y="81" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#1262C5">ML-DSA-65 or Parallel</text>
  <text x="344" y="93" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#354760">Classical + PQC Dual Chain</text>
  <rect x="260" y="108" width="168" height="28" rx="5" fill="#071B35"/>
  <text x="344" y="125" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#8DE4FA">ACME / EST / SCEP Issuance</text>

  <line x1="442" y1="83" x2="476" y2="83" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="476,79 484,83 476,87" fill="#0E6942"/>
  <text x="463" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" font-weight="600" fill="#0E6942">47d</text>

  <rect x="484" y="16" width="180" height="134" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="574" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Tier 3: Leaf Endpoints</text>
  <text x="574" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Gateways, Meshes &amp; Devices</text>
  <rect x="498" y="66" width="152" height="34" rx="5" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="574" y="81" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#0E6942">ML-DSA-44 / ML-DSA-65</text>
  <text x="574" y="93" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#354760">~11.2 KB Wire Chain</text>
  <rect x="498" y="108" width="152" height="28" rx="5" fill="#E8F8F0" stroke="#0E6942"/>
  <text x="574" y="125" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#0E6942">Short-Lived Auto-Rotation</text>
</svg>
"""


def svg_clm_discovery_pipeline() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified PKI discovery combining 6-language AST, 11-service AWS ACM-PCA/KMS, and read-only Linux eBPF libssl telemetry">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.0" font-weight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">PEM pins, trust stores, .jar/.so/.exe</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.0" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">ACM, ACM-PCA, KMS, CloudHSM, ALB</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.0" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">Live X.509 chains, SANs &amp; expiry</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="22" width="190" height="118" rx="9" fill="#071B35"/>
  <text x="357" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.6" font-weight="700" fill="#8DE4FA">QuantZen PKI Graph</text>
  <rect x="276" y="57" width="162" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CA-to-Workload Map</text>
  <text x="357" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#9BD9F2">Zero get_secret_value calls</text>
  <rect x="276" y="97" width="162" height="30" rx="5" fill="#1262C5"/>
  <text x="357" y="115" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="22" width="178" height="118" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="45" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Migration Readiness</text>
  <text x="577" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Shadow &amp; Expiring Certs</text>
  <text x="577" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed PEM Buffer Risks</text>
  <text x="577" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. Hardcoded Private Keys</text>
  <text x="577" y="115" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. Wave 1-3 CA Cutover</text>
</svg>
"""


def svg_sandbox_rotation() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox and OpenSSL 3.5+ roundtrip simulation for PQC CA rollover">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. CA Policy Diff</text>
  <text x="87" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage ML-DSA-65 profile,</text>
  <text x="87" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">ACME renewal timer &amp;</text>
  <text x="87" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">ASN.1 buffer widenings</text>
  <text x="87" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="77" x2="182" y2="77" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,73 190,77 182,81" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="114" rx="8" fill="#071B35"/>
  <text x="266" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">dropped Linux caps</text>
  <text x="266" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="77" x2="364" y2="77" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,73 372,77 364,81" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Chain &amp; OCSP Test</text>
  <text x="446" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-DSA-65</text>
  <text x="446" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">X.509 sign/verify &amp;</text>
  <text x="446" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">16 KB+ chain stress</text>
  <text x="446" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,73 550,77 542,81" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Canary Cutover</text>
  <text x="608" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Cert Outage</text>
</svg>
"""


def svg_red_agent_pki_loop() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSRF-safe Autonomous Red Agent verifying live PKI chains, revocation stapling, and PQC handshake parity">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="150" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="89" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. SSRF &amp; Scope Guard</text>
  <text x="89" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Deny RFC 1918, loopback,</text>
  <text x="89" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">and 169.254.169.254;</text>
  <text x="89" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">enforce rate &amp; scope caps</text>
  <text x="89" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">Authorized Targets Only</text>

  <line x1="164" y1="77" x2="186" y2="77" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="186,73 194,77 186,81" fill="#1262C5"/>

  <rect x="194" y="20" width="150" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="269" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">2. Live Chain Probes</text>
  <text x="269" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Inspect X.509 sig alg,</text>
  <text x="269" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OCSP stapling, expiry,</text>
  <text x="269" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and weak RSA-1024/SHA-1</text>
  <text x="269" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Non-Destructive TLS</text>

  <line x1="344" y1="77" x2="366" y2="77" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,73 374,77 366,81" fill="#1262C5"/>

  <rect x="374" y="20" width="146" height="114" rx="8" fill="#071B35"/>
  <text x="447" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">3. CBOM Correlation</text>
  <text x="447" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Map rogue cert back to</text>
  <text x="447" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">ACM-PCA issuer, Git repo,</text>
  <text x="447" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">and eBPF host PID</text>
  <text x="447" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Deterministic Fallback</text>

  <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,73 550,77 542,81" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Signed Receipt</text>
  <text x="608" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Append SHA-256</text>
  <text x="608" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit link &amp; trigger</text>
  <text x="608" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">CLM rotation PR</text>
  <text x="608" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Audit-Ready Proof</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 009</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum PKI and Automated Certificate Lifecycle Management</h1>
  <div class="cover-sub">Hybrid X.509 Chains, HSM Custody, ASN.1 Buffer Agility, and Zero-Outage Rotation</div>
  <p class="cover-desc">
    Enterprise Public Key Infrastructure (PKI) anchors every TLS server, code-signing pipeline, VPN, and machine workload, yet long-lived RSA and ECDSA Certificate Authorities face simultaneous pressures: post-quantum deprecation timelines under NIST IR 8547 and NSA CNSA 2.0, multi-kilobyte ML-DSA and SLH-DSA X.509 chain bloat, and industry compression toward 47-day certificate lifetimes. This 15-page architectural guide details how engineering and security teams modernize CAs, HSM custody, and automated rotation without outages.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture uniting HSM key custody, post-quantum X.509 CA hierarchies, ASN.1 buffer agility, and automated CLM proof.</div>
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
      <div class="meta-val">PKI &amp; IAM Architects, Platform &amp; Cloud Security Leads, HSM Engineers, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 14, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 009 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Enterprise PKI &amp; Short-Lived Certs Collide with PQC</h1>
  <div class="lead-bar">
    Root and intermediate Certificate Authorities issued today carry 10 to 25 year trust lifetimes that overlap directly with 2030 to 2031 classical signature deprecation deadlines. Simultaneously, automated renewal cycles are compressing toward 47 days, forcing organizations to solve cryptographic visibility, HSM custody, and X.509 payload bloat together.
  </div>
  <p>
    Every digital trust boundary in a modern enterprise, from public TLS endpoints and internal private CAs to VPN gateways, database clients, and code signing, relies on X.509 certificates signed with RSA-2048/4096 or ECDSA P-256/P-384.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref4">[4]</a> Under NIST IR 8547 and NSA CNSA 2.0, classical public-key signatures face binding transition gates beginning in 2027 and culminating in post-2030 deprecation.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    Unlike symmetric ciphers, PKI cannot be swapped overnight. Moving from 64-byte ECDSA signatures to NIST FIPS 204 (<code class="inline">ML-DSA</code>) and FIPS 205 (<code class="inline">SLH-DSA</code>) expands full X.509 certificate chains from ~2 KB to 11 KB to 20 KB+.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a> Legacy ASN.1 parsers, TLS trust stores, Certificate Revocation Lists (CRLs), and SQL certificate columns frequently truncate or crash on multi-kilobyte chains, while manual CSR workflows collapse as public TLS lifetimes compress toward 47 days by 2029.<a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Long-Lived Root Debt</div>
      <p>RSA-4096 roots minted in 2026 remain embedded in OS, browser, and appliance trust stores past 2040 unless dual-root PQC anchors are staged early.</p>
    </div>
    <div class="card">
      <div class="card-title">2. 5x to 10x X.509 Chain Bloat</div>
      <p>ML-DSA-65 leaf plus intermediate chains exceed 11 KB, breaking fixed 4 KB PEM buffers, LDAP attributes, and unoptimized OCSP/CRL responders.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Orphaned Keys &amp; Outages</div>
      <p>Hardcoded PEM pins in application code and unmanaged private CAs cause surprise outages when automated ACME/EST rotation accelerates.</p>
    </div>
    <div class="card">
      <div class="card-title">4. HSM &amp; PKCS#11 Readiness</div>
      <p>Hardware Security Modules require firmware upgrades to support <code class="inline">CKM_ML_DSA</code> and <code class="inline">CKM_SLH_DSA</code> without breaking existing key custody.</p>
    </div>
  </div>
  <h2 class="sub">Four Engineering Pillars for Post-Quantum PKI Modernization</h2>
  <ul class="clean-list">
    <li><strong>Map Every CA, Cert &amp; Pin:</strong> Correlate 6-language AST source discovery, binary trust-store scans, 11-service AWS ACM/ACM-PCA/CloudHSM telemetry, and Linux eBPF <code class="inline">libssl</code> probes.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>Design Size-Aware CA Hierarchies:</strong> Pair offline <code class="inline">SLH-DSA</code> or <code class="inline">ML-DSA-87</code> roots (kept in trust stores, omitted from wire) with compact <code class="inline">ML-DSA-65</code> issuing CAs.</li>
    <li><strong>Widen ASN.1 &amp; Database Buffers First:</strong> Run <code class="inline">/cbom/agility</code> and <code class="inline">/cbom/provenance</code> to fix fixed-size PEM arrays and eliminate hardcoded private keys before CA cutover.</li>
    <li><strong>Automate &amp; Prove Every Rotation:</strong> Test ACME/EST rollovers inside <code class="inline">bubblewrap</code> sandboxes and continuously verify live chains via SSRF-safe Red Agents.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Post-quantum PKI modernization is both a cryptographic upgrade and an operational automation imperative: inventory every certificate and key custodian first, engineer compact chains and wide buffers, and prove zero-outage rotation continuously.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - PKI & MACHINE IDENTITY THREAT MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · PKI THREAT MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Adversary &amp; Operational Mechanics</div>
  <h1 class="page-title">Post-Quantum PKI &amp; Machine Identity Threat Model</h1>
  <p>
    An enterprise PKI fails in two ways: cryptographically, when an adversary with quantum or classical access forges certificates or impersonates an issuer; and operationally, when certificate bloat or missed renewals take down revenue-critical services.<a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <div class="figure-wrap">
    {svg_pki_threat_flow()}
    <div class="fig-cap">Figure 1.2: Compounding PKI threat chain from long-lived RSA trust anchors and ASN.1 truncation to orphaned keys and rapid-renewal outages.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">PKI &amp; CLM Layer</th>
        <th style="width:40%;">Classical &amp; Transition Failure Mode</th>
        <th style="width:38%;">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Offline &amp; Issuing CAs</strong></td>
        <td>15-25 year RSA/ECC roots exceed NIST IR 8547 horizons; uninventoried shadow CAs issue untracked certs.<a class="cite" href="#ref12">[12]</a></td>
        <td>Inventory AWS ACM-PCA, internal CA configs, and binary trust anchors into a unified CycloneDX 1.6 CBOM.</td>
      </tr>
      <tr>
        <td><strong>X.509 Chains &amp; Parsers</strong></td>
        <td>11 KB+ ML-DSA chains overflow fixed <code class="inline">char[]</code> PEM arrays, LDAP cert fields, or legacy TLS client buffers.</td>
        <td>Detect truncation patterns pre-cutover with <code class="inline">/cbom/agility</code> across 6 languages and native binaries.</td>
      </tr>
      <tr>
        <td><strong>Private Key Custody</strong></td>
        <td>Hardcoded <code class="inline">.pem</code> private keys in Git/containers or <code class="inline">CWE-338</code> weak PRNGs allow immediate impersonation.<a class="cite" href="#ref5">[5]</a></td>
        <td>Flag <code class="inline">HARDCODED_IN_CODE</code> keys and weak PRNGs via <code class="inline">/cbom/provenance</code>; route to CloudHSM / KMS.</td>
      </tr>
      <tr>
        <td><strong>Revocation (CRL / OCSP)</strong></td>
        <td>Large ML-DSA signatures inflate CRLs to megabytes during mass revocation events, saturating edge caches.</td>
        <td>Adopt short-lived 7 to 47 day automated certificates and compact OCSP stapling validated in staging.</td>
      </tr>
      <tr>
        <td><strong>Automated Renewal Ops</strong></td>
        <td>Unvalidated ACME/EST client updates or hardcoded cert pins break silent machine-to-machine authentication.</td>
        <td>Simulate rollovers in fail-closed <code class="inline">bubblewrap</code> (<code class="inline">/code-simulate</code>) and verify live via SSRF-safe Red Agent.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Threat Modeling Rule</div>
    <p>Treat certificate discovery, parser buffer safety, and automated rotation as one coupled system: an organization that cannot reliably rotate classical certificates every 47 days cannot safely migrate its PKI to post-quantum algorithms.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - X.509 CHAIN, CRL & OCSP SIZING
    pages.append(
        page_chrome(
            "SECTION 02 · X.509 & REVOCATION SIZING",
            4,
            """
  <div class="kicker">Section 02 &middot; Wire &amp; Storage Footprints</div>
  <h1 class="page-title">X.509 Chain, CRL &amp; OCSP Sizing Under ML-DSA &amp; SLH-DSA</h1>
  <p>
    An X.509 certificate chain transmitted during TLS 1.3 or mTLS authentication includes the leaf certificate (containing the leaf public key and the issuing CA signature) plus each intermediate CA certificate (each adding an intermediate public key and signature).<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref9">[9]</a> Because the root CA certificate resides in the verifier's local trust store, omitting the root from the TLS <code class="inline">Certificate</code> flight saves critical kilobytes.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Chain Signature Profile</th>
        <th style="width:15%;">Public Key</th>
        <th style="width:15%;">Signature</th>
        <th style="width:18%;">2-Cert Wire Chain</th>
        <th style="width:29%;">PKI &amp; Transport Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ECDSA P-256 (Baseline)</strong></td>
        <td class="num">64 B</td>
        <td class="num">64 B</td>
        <td class="num">~1.5 KB</td>
        <td><span class="pill-sm pill-amber">Classical</span> Fits single 1,500 B MTU packet; vulnerable to Shor's algorithm.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-44 (FIPS 204)</strong></td>
        <td class="num">1,312 B</td>
        <td class="num">2,420 B</td>
        <td class="num">~8.2 KB</td>
        <td><span class="pill-sm pill-blue">Cat 2 Compact</span> Fits inside TCP IW10 (~14.6 KB); good for leaf/mesh tiers.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (FIPS 204)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B</td>
        <td class="num">~11.3 KB</td>
        <td><span class="pill-sm pill-cyan">Cat 3 Enterprise</span> Default enterprise PKI target; fits IW10 with <code class="inline">X25519MLKEM768</code>.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-87 (FIPS 204)</strong></td>
        <td class="num">2,592 B</td>
        <td class="num">4,627 B</td>
        <td class="num">~15.4 KB</td>
        <td><span class="pill-sm pill-navy">CNSA 2.0</span> Exceeds TCP IW10 when paired with KEM; needs certificate compression.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s (Root)</strong></td>
        <td class="num">32 B</td>
        <td class="num">7,856 B</td>
        <td class="num">~11.3 KB*</td>
        <td><span class="pill-sm pill-green">Conservative Root</span> *When SLH-DSA root stays in trust store &amp; intermediate uses ML-DSA-65.</td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">Revocation &amp; Certificate Compression Trade-Offs</h2>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">1. CRL Amplification</div>
      <p>A CRL signed with ML-DSA-65 adds ~3.3 KB once, but 10,000 revoked serials plus delta CRL polling still multiply CDN bandwidth unless sharded.</p>
    </div>
    <div class="card">
      <div class="card-title">2. OCSP Stapling</div>
      <p>An ML-DSA-65 OCSP response adds ~5.3 KB to the TLS handshake. Pre-fetch stapled responses at the gateway and enforce short cert lifetimes.</p>
    </div>
    <div class="card">
      <div class="card-title">3. RFC 8879 Compression</div>
      <p>TLS Certificate Compression (Brotli/Zlib) shrinks ASN.1 boilerplate and repeated OIDs, though high-entropy lattice keys compress minimally (~10-15%).</p>
    </div>
  </div>
  <div class="warn-box">
    <div class="warn-lbl">Do Not Send SLH-DSA Intermediates Over TLS</div>
    <p>Reserve stateless hash-based <code class="inline">SLH-DSA</code> (7.8 KB to 17 KB signatures) for offline Root CAs and code-signing roots stored locally. Using <code class="inline">SLH-DSA</code> on online TLS intermediates pushes 2-cert chains past 25 KB and causes extra TCP round trips.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - CA HIERARCHIES (COMPOSITE VS PARALLEL)
    pages.append(
        page_chrome(
            "SECTION 03 · CA HIERARCHY DESIGN",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Trust Anchors &amp; Migration Topologies</div>
  <h1 class="page-title">Root, Intermediate &amp; Hybrid CA Hierarchies</h1>
  <p>
    Organizations transitioning from classical PKI cannot invalidate millions of deployed clients simultaneously. Architects must select between three transitional CA topologies based on client ecosystem control, regulatory mandates, and hardware HSM capabilities.<a class="cite" href="#ref6">[6]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_ca_hierarchy()}
    <div class="fig-cap">Figure 1.3: Recommended three-tier post-quantum CA architecture pairing an offline SLH-DSA or ML-DSA-87 root with ML-DSA-65 issuing CAs and automated 47-day leaf rotation.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">CA Topology</th>
        <th style="width:28%;">Cryptographic Structure</th>
        <th style="width:25%;">Best Fit Environment</th>
        <th style="width:25%;">Operational Caveats</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Parallel Dual-Stack</strong></td>
        <td>Separate ECDSA P-256 and ML-DSA-65 CA trees issuing distinct leaf certs to endpoints.</td>
        <td>Web gateways, CDNs, and heterogeneous enterprise fleets with mixed legacy clients.</td>
        <td>Doubles certificate inventory; requires automated CLM to renew both leaf certs cleanly.</td>
      </tr>
      <tr>
        <td><strong>Composite Signatures</strong></td>
        <td>Single X.509 cert combining ML-DSA + ECDSA in one IETF composite OID signature.<a class="cite" href="#ref8">[8]</a></td>
        <td>Closed B2B ecosystems and defense/sovereign meshes requiring simultaneous dual-proof.</td>
        <td>Non-PQC parsers fail hard on unknown OIDs; requires uniform verifier upgrades first.</td>
      </tr>
      <tr>
        <td><strong>Pure PQC Hierarchy</strong></td>
        <td><code class="inline">SLH-DSA</code> or <code class="inline">ML-DSA-87</code> offline root signing <code class="inline">ML-DSA-65</code> issuing CAs.</td>
        <td>Greenfield cloud-native meshes, CNSA 2.0 enclaves, and modern OpenSSL 3.5+ workloads.</td>
        <td>Requires every relying party trust store to support FIPS 204/205 OIDs before cutover.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Architecture Decision Rule</div>
    <p>Deploy parallel dual-stack CAs for external and mixed enterprise estates today so legacy clients keep connecting via ECDSA while OpenSSL 3.5+ and modern browsers negotiate ML-DSA leaf chains seamlessly.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - AUTOMATED CLM PROTOCOLS (ACME, EST, SCEP, CMPV2)
    pages.append(
        page_chrome(
            "SECTION 04 · CLM PROTOCOLS",
            6,
            """
  <div class="kicker">Section 04 &middot; Enrollment &amp; Short-Lived Automation</div>
  <h1 class="page-title">Automated CLM Protocols: ACME, EST, SCEP &amp; CMPv2 Under PQC</h1>
  <p>
    With the CA/Browser Forum ballot schedule compressing public TLS certificate maximum validity from 398 days to 200 days (2026), 100 days (2027), and 47 days by 2029, manual ticket-based CSR generation is operationally obsolete.<a class="cite" href="#ref8">[8]</a> Post-quantum migration magnifies this shift because larger keys, CSRs, and dual-stack renewals must traverse enrollment protocols reliably.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:18%;">Protocol</th>
        <th style="width:24%;">RFC &amp; Auth Model</th>
        <th style="width:30%;">PQC CSR &amp; Payload Behavior</th>
        <th style="width:28%;">Modernization Guidance</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ACME (RFC 8555)</strong></td>
        <td>HTTP/JSON REST; JWS-signed orders + DNS-01/HTTP-01 challenges.</td>
        <td>Supports ML-DSA JWS account keys &amp; CSRs cleanly; HTTP POST body handles 3-5 KB CSRs without header overflow.</td>
        <td>Preferred CLM standard for ingress, Kubernetes (<code class="inline">cert-manager</code>), and automated server workloads.</td>
      </tr>
      <tr>
        <td><strong>EST (RFC 7030)</strong></td>
        <td>HTTPS + mTLS or HTTP Basic bootstrap; PKCS#10 CSR + PKCS#7 response.</td>
        <td>TLS transport handles multi-KB ML-DSA responses cleanly; supports server-side keygen if devices lack entropy.</td>
        <td>Recommended replacement for legacy SCEP across industrial gateways, VPN appliances, and OT fleets.</td>
      </tr>
      <tr>
        <td><strong>CMPv2 (RFC 4210)</strong></td>
        <td>ASN.1/HTTP or TCP; rich CA management, key update &amp; KEM pop.</td>
        <td>Supports KEM proof-of-possession (<code class="inline">ML-KEM</code> encryption certs) and composite signatures natively via RFC 9480.</td>
        <td>Strong fit for telecom 5G/LTE base stations and complex multi-tier enterprise PKI fabrics.</td>
      </tr>
      <tr>
        <td><strong>SCEP (RFC 8894)</strong></td>
        <td>HTTP GET/POST with legacy PKCS#7 envelopes.</td>
        <td>HTTP GET query-string encoding breaks on multi-KB ML-DSA CSRs; lacks native modern PQC extensions.</td>
        <td>Deprecate and migrate SCEP endpoints to EST or ACME during PQC readiness waves.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Automated Renewal Windows</div>
      <p>Renew certificates at one-third lifetime (e.g., every 15 days for 47-day certs, or hourly for SPIFFE workload SVIDs) so any CA outage leaves 30+ days of automated retry headroom.</p>
    </div>
    <div class="card">
      <div class="card-title">Zero-Downtime Hot Reload</div>
      <p>Verify that Nginx, Envoy, HAProxy, and Java keystores reload updated ML-DSA certificates via SIGHUP or SDS gRPC streams without dropping active TLS connections.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Protocol Modernization</div>
    <p>Eliminate SCEP HTTP GET bottlenecks and manual CSR tickets now: standardizing on ACME and EST with automated 1/3-lifetime renewal turns future PQC algorithm cutovers into routine scheduled certificate rotations.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - CLOUD CA, HSM CUSTODY & PKCS#11
    pages.append(
        page_chrome(
            "SECTION 05 · HSM & KEY CUSTODY",
            7,
            """
  <div class="kicker">Section 05 &middot; Hardware Roots &amp; Secret Hygiene</div>
  <h1 class="page-title">Cloud CA, HSM Custody &amp; PKCS#11 Key Wrapping (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Upgrading X.509 signature algorithms means little if issuing CA private keys sit unencrypted on build servers or if application TLS keys are committed to repositories. QuantZen's <code class="inline">/cbom/provenance</code> engine classifies private key custody across source repositories and cloud infrastructure without printing raw secret material, while 11 read-only AWS adapters map KMS, ACM, ACM-PCA, and CloudHSM custody.<a class="cite" href="#ref5">[5]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Custody / Risk Class</th>
        <th style="width:37%;">Real-World PKI Anti-Pattern</th>
        <th style="width:39%;">QuantZen Detection &amp; Target Architecture</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Hardcoded Key Material</strong></td>
        <td>Private CA or TLS leaf keys (<code class="inline">-----BEGIN PRIVATE KEY-----</code>) stored in source repos or container images (<code class="inline">HARDCODED_IN_CODE</code>).</td>
        <td>Detected and flagged by <code class="inline">/cbom/provenance</code> with zero secret echo; migrate keys to CloudHSM, KMS, or ephemeral ACME/SPIFFE issuance.</td>
      </tr>
      <tr>
        <td><strong>Weak Entropy (<code class="inline">CWE-338</code>)</strong></td>
        <td>Generating keypairs, CSR nonces, or serial numbers with <code class="inline">Math.random()</code>, Python <code class="inline">random</code>, or <code class="inline">math/rand</code>.</td>
        <td>Blocked pre-merge by AST provenance rules; enforce OS CSPRNGs or FIPS 140-3 HSM DRBGs (<code class="inline">SP 800-90A/B</code>).</td>
      </tr>
      <tr>
        <td><strong>HSM PKCS#11 Readiness</strong></td>
        <td>Legacy HSM partitions lacking PKCS#11 v3.2 <code class="inline">CKM_ML_DSA</code> / <code class="inline">CKM_ML_KEM</code> mechanisms or partition RAM for 4 KB keys.</td>
        <td>Audit HSM vendor firmware gates in the CBOM and validate software-HSM parity using OpenSSL 3.5+ providers.</td>
      </tr>
      <tr>
        <td><strong>Unmonitored Cloud CAs</strong></td>
        <td>Shadow AWS ACM-PCA subordinates, orphaned IAM server certs, and unrotated Secrets Manager PEM bundles.</td>
        <td>Inventoried via read-only AWS discovery across 11 services without ever calling <code class="inline">get_secret_value</code>.</td>
      </tr>
    </tbody>
  </table>
  <div class="code-block"><span class="code-cm"># Sample /cbom/provenance &amp; AWS PKI custody summary (synthetic, zero raw secrets)</span>
{{
  <span class="code-kw">"ca_asset"</span>: <span class="code-ty">"arn:aws:acm-pca:ap-south-1:000000000000:certificate-authority/internal-prod"</span>,
  <span class="code-kw">"custody_tier"</span>: <span class="code-ty">"MANAGED_HSM_BOUND"</span>, <span class="code-kw">"key_alg"</span>: <span class="code-ty">"EC_prime256v1"</span>,
  <span class="code-kw">"repo_pin_defect"</span>: <span class="code-num">"HARDCODED_IN_CODE at deploy/tls/fallback.key (redacted)"</span>
}}</div>
  <div class="takeaway">
    <div class="takeaway-lbl">Custody First</div>
    <p>Never migrate a compromised or hardcoded key pattern to ML-DSA: enforce hardware-backed or ephemeral workload key custody first, and audit every repository and cloud CA read-only without extracting secrets.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - ASN.1, PEM & TRUST-STORE FIXED-BUFFER AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · ASN.1 & BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; Preventing Parser &amp; Store Crashes</div>
  <h1 class="page-title">ASN.1, PEM &amp; Trust-Store Fixed-Buffer Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Even when a CA and ACME client support ML-DSA, downstream consumers routinely fail when parsing 11 KB to 20 KB X.509 certificate chains. Decades of classical PKI tooling assumed an X.509 certificate fits within 1.5 KB to 2 KB. QuantZen's <code class="inline">/cbom/agility</code> analyzer scans source code and binaries to uncover fixed-capacity certificate, PEM, and ASN.1 buffers before cutover.<a class="cite" href="#ref4">[4]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">PKI / App Component</th>
        <th style="width:37%;">Typical Fixed-Buffer Anti-Pattern</th>
        <th style="width:40%;">PQC Chain Failure &amp; Required Refactoring</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C / C++ TLS Wrappers</strong></td>
        <td><code class="inline">char pem_buf[4096];</code> or <code class="inline">uint8_t der_cert[2048];</code> in custom OpenSSL BIO callbacks.</td>
        <td>Truncates single ML-DSA-65 leaf certs (~5.6 KB DER) or 11 KB+ chains; widen to dynamic allocation or &gt;=32 KB limits.</td>
      </tr>
      <tr>
        <td><strong>Java / Kotlin Keystores</strong></td>
        <td>Fixed <code class="inline">ByteBuffer.allocate(4096)</code> in custom X.509 trust managers, SAML/mTLS filters, or Netty pipelines.</td>
        <td>Throws <code class="inline">BufferOverflowException</code> during TLS handshake; refactor to dynamically expanding frame buffers.</td>
      </tr>
      <tr>
        <td><strong>Node / Go / Python Agents</strong></td>
        <td>4 KB <code class="inline">bufio.Scanner</code> line caps or <code class="inline">Buffer.alloc(2048)</code> reading PEM chains or OCSP staples.</td>
        <td>Fails silent verification on PQC intermediate bundles; raise scanner limits to &gt;=64 KB with strict depth checks.</td>
      </tr>
      <tr>
        <td><strong>Ingress &amp; mTLS Headers</strong></td>
        <td>Nginx/Envoy <code class="inline">X-SSL-Client-Cert</code> forwarded headers capped at 4 KB to 8 KB.</td>
        <td>Triggers HTTP 400/431 when passing URL-encoded PQC client certs; forward cert SHA-256 fingerprint or raise to 32 KB+.</td>
      </tr>
      <tr>
        <td><strong>CMDB &amp; SQL Cert Stores</strong></td>
        <td><code class="inline">VARCHAR(2048)</code> or LDAP schema attributes storing full PEM certificates.</td>
        <td>Silent truncation corrupting CLM renewal records; migrate columns to <code class="inline">TEXT</code> / <code class="inline">BYTEA</code>.</td>
      </tr>
    </tbody>
  </table>
  <div class="code-block"><span class="code-cm"># Example Nginx mTLS client-certificate forwarding safety for PQC X.509 chains</span>
<span class="code-kw">server</span> {{
  <span class="code-ty">ssl_verify_client</span>     <span class="code-num">on</span>;
  <span class="code-ty">ssl_verify_depth</span>      <span class="code-num">3</span>;
  <span class="code-cm"># Pass $ssl_client_fingerprint256 (64 hex chars) instead of raw multi-KB $ssl_client_escaped_cert</span>
  <span class="code-ty">proxy_set_header</span>      <span class="code-kw">X-Client-Cert-SHA256</span> $ssl_client_fingerprint256;
}}</div>
  <div class="warn-box">
    <div class="warn-lbl">Header Forwarding Trap</div>
    <p>Forwarding full URL-encoded client certificates in <code class="inline">X-Forwarded-Client-Cert</code> headers pushes ML-DSA-65 chains past 16 KB. Pass the SHA-256 certificate fingerprint and verified SAN subject instead of raw PEM bytes.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - UNIFIED PKI DISCOVERY (AST, BINARY, AWS, EBPF)
    pages.append(
        page_chrome(
            "SECTION 07 · UNIFIED PKI DISCOVERY",
            9,
            f"""
  <div class="kicker">Section 07 &middot; Eliminating Shadow CAs &amp; Rogue Certs</div>
  <h1 class="page-title">Discovery Across Source, Binaries, AWS ACM-PCA &amp; Live eBPF Probes</h1>
  <p>
    Enterprise CLM tools that only scan public IP ranges miss internal Kubernetes CAs, hardcoded trust anchors inside compiled <code class="inline">.jar</code> and <code class="inline">.so</code> artifacts, and expired fallback certs tucked inside legacy scripts. Conversely, source-only scanners miss live TLS endpoints operated by shadow cloud teams.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="figure-wrap">
    {svg_clm_discovery_pipeline()}
    <div class="fig-cap">Figure 1.4: Unified PKI inventory fusing 6-language AST, offline binary scans, 11-service AWS discovery, and read-only Linux eBPF libssl telemetry.</div>
  </div>
  <h2 class="sub">Four Correlated Discovery Lenses</h2>
  <ul class="clean-list">
    <li><strong>6-Language Tree-sitter AST:</strong> Scans <code class="inline">C/C++, Java, Kotlin, Go, Python, JS/TS</code> for pinned certificate hashes, custom <code class="inline">TrustManager</code> bypasses, CSR generation profiles, and fixed PEM buffers.</li>
    <li><strong>Offline Compiled Binary Inspection:</strong> Inspects <code class="inline">.jar, .war, .class, .so, .dll, .exe</code> artifacts to extract embedded X.509 trust bundles, signature OIDs, and statically linked OpenSSL/BoringSSL versions.</li>
    <li><strong>11-Service Read-Only AWS Discovery:</strong> Maps <code class="inline">ACM, ACM-PCA, KMS, CloudHSM, ALB/ELB, EC2/EBS, IAM, S3, RDS, Lambda, Secrets Manager</code> without touching plaintext secret values.</li>
    <li><strong>Read-Only Linux eBPF <code class="inline">libssl</code> Wire Probe:</strong> Observes live negotiated certificate key types, SNI hostnames, and expiry dates directly on Linux hosts without decrypting application payloads.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Single Source of Truth</div>
    <p>Exporting static code, binary, cloud CA, and live eBPF certificate findings into one CycloneDX 1.6 CBOM exposes every expiring or quantum-vulnerable trust chain before an incident occurs.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - SANDBOXED CA ROLLOVER & ROTATION SIMULATION
    pages.append(
        page_chrome(
            "SECTION 08 · SANDBOXED CA SIMULATION",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Safe Automated Remediation</div>
  <h1 class="page-title">Sandboxed CA Rollover &amp; Rotation Simulation (<code class="inline">bubblewrap</code>)</h1>
  <p>
    Rotating an issuing CA or changing certificate signature profiles across hundreds of services is high-stakes: a single misconfigured trust anchor, missing <code class="inline">KeyUsage</code> extension, or truncated buffer locks out production traffic. QuantZen simulates CA profile updates, ACME/EST configuration diffs, and parser patches inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox (<code class="inline">/code-simulate</code>) prior to human approval.<a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_rotation()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-DSA-65 X.509 signing, chain validation, and buffer tolerances before canary cutover.</div>
  </div>
  <h2 class="sub">Verification Gates Inside <code class="inline">/code-simulate</code></h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ Chain Roundtrips</div>
      <p>Generates test root, intermediate, and leaf certificates using <code class="inline">ML-DSA-65</code> and <code class="inline">ML-KEM-768</code> transport profiles, executing full cryptographic chain and CRL/OCSP verification inside the sandbox.</p>
    </div>
    <div class="card">
      <div class="card-title">Kernel-Isolated Regression Runs</div>
      <p>Runs under <code class="inline">bwrap --unshare-all --cap-drop ALL</code> with read-only OS mounts and zero outbound network access, confirming widened PEM/ASN.1 buffers pass unit and integration tests.</p>
    </div>
  </div>
  <div class="code-block"><span class="code-cm"># Fail-closed bubblewrap verification for ML-DSA-65 PKI rotation &amp; parser patch</span>
bwrap --ro-bind /usr /usr --ro-bind /lib /lib --ro-bind /repo /workspace \
  --tmpfs /tmp --proc /proc --dev /dev --unshare-all --die-with-parent \
  --cap-drop ALL /workspace/scripts/verify_pki_pqc_chain --openssl35 --max-chain-kb 16</div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Outage Cutover</div>
    <p>Never push automated PKI configuration or parser updates straight to production CAs: prove every ML-DSA chain, X.509 extension, and buffer boundary inside a fail-closed sandbox with human sign-off.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - AUTONOMOUS RED AGENT PKI ASSURANCE
    pages.append(
        page_chrome(
            "SECTION 09 · CONTINUOUS PKI ASSURANCE",
            11,
            f"""
  <div class="kicker">Section 09 &middot; 24/7 Verification &amp; Drift Detection</div>
  <h1 class="page-title">Continuous PKI Assurance via SSRF-Safe Autonomous Red Agent</h1>
  <p>
    PKI posture drifts silently: engineers spin up emergency self-signed certs, load balancers revert to older RSA profiles after failovers, and OCSP stapling expires undetected. Point-in-time certificate spreadsheets go stale within days. QuantZen pairs static CBOMs with a 24/7 SSRF-safe Autonomous Red Agent that continuously probes authorized endpoints for certificate and TLS regressions.<a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="figure-wrap">
    {svg_red_agent_pki_loop()}
    <div class="fig-cap">Figure 1.6: SSRF-safe Autonomous Red Agent checking live X.509 signature algorithms, OCSP stapling, and weak RSA/SHA-1 fallbacks with deterministic fallback.</div>
  </div>
  <h2 class="sub">Non-Destructive PKI &amp; Certificate Verification Checks</h2>
  <ul class="clean-list">
    <li><strong>Strict SSRF &amp; Scope Guardrails:</strong> Resolves target hostnames against deny-lists blocking loopback, RFC 1918 private subnets, and cloud metadata IPs (<code class="inline">169.254.169.254</code>) before initiating any TLS handshake.</li>
    <li><strong>Certificate &amp; Chain Drift Detection:</strong> Verifies leaf and intermediate signature algorithms, flags approaching 47-day/30-day expirations, detects rogue self-signed issuers, and confirms <code class="inline">X25519MLKEM768</code> hybrid key exchange parity.</li>
    <li><strong>Revocation &amp; Downgrade Hygiene:</strong> Validates OCSP stapling freshness and ensures servers reject deprecated TLS 1.0/1.1, SHA-1 signatures, or 1024-bit RSA keys.</li>
    <li><strong>Deterministic Air-Gapped Fallback:</strong> Executes deterministic verification playbooks even when external LLM endpoints are disabled inside sovereign or air-gapped networks.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Continuous Proof</div>
    <p>Close the loop between issuance and runtime truth: when an automated rotation misses an edge proxy or an expired OCSP responder breaks stapling, the Red Agent links the live finding directly to the owning Git repo and CA record.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT PRIORITIZATION
    pages.append(
        page_chrome(
            "SECTION 10 · QUANTUM RISK MODELING",
            12,
            """
  <div class="kicker">Section 10 &middot; Prioritizing PKI Migration Waves</div>
  <h1 class="page-title">Prioritizing PKI Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit Modeling</h1>
  <p>
    Large enterprises operate dozens of internal CAs, third-party public certificates, and embedded device trust anchors. Sequencing migration requires separating long-lived trust anchors and high-exposure endpoints from short-lived internal workloads using Mosca's Theorem (<code class="inline">X + Y &gt; Z</code>) and IBM Qiskit fault-tolerant resource modeling.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:19%;">PKI Wave</th>
        <th style="width:31%;">CA &amp; Certificate Tier</th>
        <th style="width:25%;">Mosca Drivers (X + Y &gt; Z)</th>
        <th style="width:25%;">Target Engineering Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Wave 1 (Immediate)</strong></td>
        <td>Offline Root CAs (15-25 yr), Code-Signing Roots, and Firmware Trust Anchors.</td>
        <td>Longest cryptographic shelf life (<code class="inline">X</code>); trust-store rollout lead time (<code class="inline">Y</code>) spans years.</td>
        <td>Stand up <code class="inline">SLH-DSA</code> / <code class="inline">ML-DSA-87</code> roots now; embed PQC trust anchors in OS/device builds.</td>
      </tr>
      <tr>
        <td><strong>Wave 2 (Near-Term)</strong></td>
        <td>External TLS Gateways, VPN/IPsec CAs, and Partner B2B mTLS Issuing CAs.</td>
        <td>Direct HNDL exposure on WANs + 2027-2030 regulatory gates (<code class="inline">CNSA 2.0, DPDP, DORA</code>).</td>
        <td>Enable <code class="inline">X25519MLKEM768</code> immediately; deploy parallel ML-DSA-65 CAs + ACME/EST automation.</td>
      </tr>
      <tr>
        <td><strong>Wave 3 (Planned)</strong></td>
        <td>Internal East-West Service CAs and Dev/Staging Ephemeral PKI.</td>
        <td>Short certificate validity (hours to 47 days); moderate refactoring effort via <code class="inline">/cbom/agility</code>.</td>
        <td>Migrate automatically via OpenSSL 3.5+ base images and Kubernetes <code class="inline">cert-manager</code> / SPIRE policies.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Qiskit + Gidney-Ekera Context</div>
      <p>QuantZen executes real IBM Qiskit <code class="inline">StatevectorSampler</code> Shor/Grover circuits paired with Gidney-Ekera 2021 fault-tolerant estimates so boards understand RSA-2048 break requirements objectively.</p>
    </div>
    <div class="card">
      <div class="card-title">Mandate-Driven Deadlines</div>
      <p>Statutory migration gates (CNSA 2.0, NIST IR 8547, RBI Q-SAFE, EU CRA) are tracked independently of speculative CRQC arrival dates, keeping execution anchored to verifiable compliance dates.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Wave Sequencing Insight</div>
    <p>Start with Root CAs and code-signing trust anchors (Wave 1) even before flipping leaf TLS endpoints: trust stores take years to propagate across enterprise endpoints and shipped hardware.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - AUDIT TRAILS & GLOBAL MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · COMPLIANCE & AUDIT",
            13,
            """
  <div class="kicker">Section 11 &middot; Verifiable PKI Governance</div>
  <h1 class="page-title">Tamper-Evident Audit Chains &amp; Global PKI Mandates</h1>
  <p>
    Regulators and external auditors no longer accept manual spreadsheet inventories of SSL certificates. Financial authorities and cyber resilience laws expect continuous evidence of key custody, timely rotation, cryptographic agility, and PQC transition planning. QuantZen links CycloneDX 1.6 CBOMs, AWS ACM-PCA snapshots, <code class="inline">/cbom/agility</code> scans, <code class="inline">bubblewrap</code> tests, and Red-Agent proofs into one append-only SHA-256 hash chain.<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref11">[11]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Standard</th>
        <th style="width:22%;">Effective Horizon</th>
        <th style="width:54%;">PKI, Key Custody &amp; Rotation Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NIST IR 8547 &amp; FIPS 203/204/205</strong></td>
        <td>2026 - 2031 / 2035<a class="cite" href="#ref12">[12]</a></td>
        <td>Transition of federal and high-value enterprise PKI/CAs away from RSA/ECC key establishment (2030) and digital signatures (2031).</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 1, 2027 - Dec 31, 2030<a class="cite" href="#ref10">[10]</a></td>
        <td>CNSA 2.0 readiness for NSS software/firmware signing (<code class="inline">ML-DSA-87</code> / <code class="inline">LMS</code>) and networking PKI infrastructure.</td>
      </tr>
      <tr>
        <td><strong>CA/B Forum Short Lifetimes</strong></td>
        <td>2026 (200d) - 2029 (47d)<a class="cite" href="#ref8">[8]</a></td>
        <td>Automated ACME/CLM renewal proof, domain validation automation, and zero-outage certificate rotation telemetry.</td>
      </tr>
      <tr>
        <td><strong>India DPDP Rules &amp; RBI Q-SAFE</strong></td>
        <td>May 2026 / May 13, 2027</td>
        <td>Reasonable encryption and key-custody safeguards for banking/fintech CAs, CERT-In 6-hr / 180-day logs, and Q-SAFE CBOM readiness.</td>
      </tr>
      <tr>
        <td><strong>EU DORA &amp; EU CRA</strong></td>
        <td>Active / Dec 11, 2027<a class="cite" href="#ref11">[11]</a></td>
        <td>ICT operational resilience against cert-expiry outages (DORA) and CycloneDX CBOM + authenticated update PKI for connected products (CRA).</td>
      </tr>
    </tbody>
  </table>
  <div class="code-block"><span class="code-cm">// Append-only SHA-256 compliance receipt for PKI &amp; CA rotation audit</span>
{{
  <span class="code-kw">"seq"</span>: <span class="code-num">4820</span>, <span class="code-kw">"ca_hierarchy"</span>: <span class="code-ty">"corp-issuing-mldsa65-v2"</span>,
  <span class="code-kw">"checks"</span>: [<span class="code-ty">"acm_pca_custody_hsm"</span>, <span class="code-ty">"agility_32kb_ok"</span>, <span class="code-ty">"bwrap_openssl35_pass"</span>, <span class="code-ty">"red_agent_ocsp_ok"</span>],
  <span class="code-kw">"prev_hash"</span>: <span class="code-ty">"sha256:91f4...3c08"</span>, <span class="code-kw">"entry_hash"</span>: <span class="code-ty">"sha256:e40b...77a1"</span>
}}</div>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum PKI &amp; CLM</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a three-stage <strong>Verify &rarr; Route &rarr; Prove</strong> platform operating inside client-controlled or air-gapped perimeters with zero private-key extraction. Below is the clear distinction between software capabilities built and tested today and planned 2027+ extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Verify (AST, Binary, AWS &amp; eBPF):</strong> 6-language Tree-sitter AST, offline binary trust-store scanning, 11-service read-only AWS discovery (<code class="inline">ACM, ACM-PCA, KMS, CloudHSM</code>), and Linux eBPF <code class="inline">libssl</code> live cert telemetry producing CycloneDX 1.6 CBOMs.</li>
        <li><strong>Verify (Agility &amp; Provenance):</strong> <code class="inline">/cbom/agility</code> ASN.1/PEM fixed-buffer scoring and <code class="inline">/cbom/provenance</code> custody + <code class="inline">CWE-338</code> PRNG detection with zero raw secret output.</li>
        <li><strong>Route (Sandbox &amp; OpenSSL 3.5+):</strong> Fail-closed Linux <code class="inline">bubblewrap</code> migration sandbox with <code class="inline">/code-simulate</code> diffing and native <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> roundtrips.</li>
        <li><strong>Prove (Red Agent, Qiskit &amp; Audit):</strong> 24/7 SSRF-safe Red Agent certificate checks, IBM Qiskit risk modeling, 19-framework catalog, and SHA-256 hash-chained receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ PKI &amp; CLM Extensions</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Turnkey ACME / EST PQC Policy Adapters (2027):</strong> Reference connectors for <code class="inline">cert-manager</code>, HashiCorp Vault, and enterprise CAs automating parallel ECDSA + ML-DSA-65 issuance.</li>
        <li><strong>HSM PKCS#11 v3.2 Verification Packs (2027):</strong> Automated readiness suites benchmarking <code class="inline">CKM_ML_DSA</code> and <code class="inline">CKM_SLH_DSA</code> throughput across partner HSMs.</li>
        <li><strong>Multi-Tenant SI PKI Workbench (2028+):</strong> Federated CA inventory, renewal posture, and compliance evidence management for system integrators across multi-enterprise estates.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign, Zero-Rip-and-Replace Deployment</div>
    <p>QuantZen runs inside your private VPC, data center, or air-gapped PKI enclave without extracting private keys or modifying production CAs in place, converting fragmented certificate telemetry into audit-ready proof.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Inventory Every CA & Cert", "Correlate 6-language AST, binary trust stores, AWS ACM-PCA, and eBPF libssl probes into one CBOM."),
        ("Eliminate Hardcoded PEM Keys", "Run /cbom/provenance to move repository private keys into HSMs, Cloud KMS, or ephemeral issuance."),
        ("Fix CWE-338 Key Generation", "Block weak PRNGs in CSR, nonce, and serial-number code using AST pre-merge gates."),
        ("Audit ASN.1 & PEM Buffers", "Run /cbom/agility to widen 2-4 KB C/Java/Go buffers and SQL cert columns to >=32 KB."),
        ("Stop Raw Header Cert Forwarding", "Replace multi-KB X-SSL-Client-Cert HTTP headers with SHA-256 fingerprints and verified SANs."),
        ("Stage SLH-DSA / ML-DSA-87 Roots", "Mint offline PQC Root CAs early and keep root certs in trust stores rather than on the TLS wire."),
        ("Deploy Parallel Issuing CAs", "Run ECDSA P-256 and ML-DSA-65 issuing CAs in parallel while legacy clients upgrade."),
        ("Automate ACME / EST for 47d", "Retire SCEP and manual CSRs; enforce 1/3-lifetime automated renewals across all endpoints."),
        ("Simulate Rollovers in Bubblewrap", "Validate CA profiles, OpenSSL 3.5+ roundtrips, and hot reloads inside /code-simulate first."),
        ("Verify 24/7 & Export SHA-256 Proof", "Run SSRF-safe Red Agent cert/OCSP checks and export immutable hash-chained audit receipts."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("ML-DSA (FIPS 204):", "NIST lattice signature standard (ML-DSA-44/65/87) replacing RSA/ECDSA in X.509 CAs and leaf certificates."),
        ("SLH-DSA (FIPS 205):", "Stateless hash-based signature standard suited for conservative offline Root CAs and code-signing trust anchors."),
        ("ACME / EST:", "Automated certificate enrollment protocols (RFC 8555 / RFC 7030) replacing manual CSRs and legacy SCEP."),
        ("Composite Certificate:", "Experimental X.509 profile combining a classical and post-quantum signature inside a single certificate OID."),
        ("PKCS#11 v3.2:", "Cryptographic token interface adding CKM_ML_KEM and CKM_ML_DSA mechanisms for hardware HSM custody."),
        ("47-Day Lifetime:", "CA/Browser Forum compression schedule cutting max public TLS validity to 47 days by 2029, requiring full CLM automation."),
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
        ("[5]", "OWASP Cryptographic Failures & Weak PRNG Guidance (CWE-338)", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[6]", "IETF RFC 5280: Internet X.509 Public Key Infrastructure Certificate and CRL Profile", "https://datatracker.ietf.org/doc/html/rfc5280"),
        ("[7]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[8]", "IETF RFC 8555 (ACME) & RFC 7030 (EST): Automated Certificate Enrollment Standards", "https://datatracker.ietf.org/doc/html/rfc8555"),
        ("[9]", "IETF RFC 8446 (TLS 1.3) & RFC 8879 (TLS Certificate Compression)", "https://datatracker.ietf.org/doc/html/rfc8879"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "Regulation (EU) 2022/2554 (DORA) & Regulation (EU) 2024/2847 (EU Cyber Resilience Act)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Post-Quantum PKI &amp; CLM Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">PKI &amp; Certificate Lifecycle Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.2pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 009 (December 14, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-pki-automated-certificate-lifecycle">quantzenpqc.com/whitepapers/post-quantum-pki-automated-certificate-lifecycle</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum PKI and Automated Certificate Lifecycle Management | QuantZen Whitepaper 009</title>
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
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 21px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
.tags {{ display: flex; gap: 12px; flex-wrap: wrap; }}
.tag-dark {{ background: #071B35; color: #FFFFFF; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-out {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #1262C5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.tag-cyan {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #13BCE5; font-size: 17px; font-weight: 600; padding: 11px 20px; border-radius: 10px; }}
.diagram-card {{ background: #FFFFFF; border: 2px solid #D5E2F0; border-radius: 20px; padding: 20px; }}
.ftr {{ border-top: 1.5px solid #DCE6F2; padding-top: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 15.5px; color: #4A5D78; white-space: nowrap; gap: 16px; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 009</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum PKI and Automated Certificate Lifecycle Management</h1>
        <div class="sub">Hybrid X.509 Chains, HSM Custody, ACME &amp; EST Agility &amp; Zero-Outage Rotation</div>
        <div class="tags">
          <span class="tag-dark">ML-DSA &amp; SLH-DSA CAs</span>
          <span class="tag-out">HSM &amp; ASN.1 Agility</span>
          <span class="tag-cyan">47-Day CLM Automation</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-pki-automated-certificate-lifecycle</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_009.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum PKI and Automated Certificate Lifecycle Management"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Hybrid X.509 Chains, HSM Custody, ACME and EST Agility, ASN.1 Fixed-Buffer Audits, and Zero-Outage Rotation (QuantZen Knowledge Series: Whitepaper 009)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Post-Quantum PKI", "Certificate Lifecycle Management", "ML-DSA", "SLH-DSA", "X.509", "ACME", "EST", "HSM", "CBOM", "Buffer Agility", "Bubblewrap Sandbox", "QuantZen"]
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
