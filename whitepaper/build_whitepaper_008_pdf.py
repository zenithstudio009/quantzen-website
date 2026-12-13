#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 008
POST-QUANTUM API SECURITY AND SERVICE MESH ARCHITECTURE:
ML-DSA TOKENS, HYBRID MTLS, AND RUNTIME TELEMETRY
PQC JWT and OAuth2 Sizing, East-West X25519MLKEM768 Service Meshes,
eBPF Shadow-API Discovery, Fixed-Buffer Header Agility, and Autonomous Verification
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_008_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-007)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_008_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp008_build")
TMP_HTML = BUILD_DIR / "whitepaper_008.html"
TMP_COVER_HTML = BUILD_DIR / "cover_008.html"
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
    (1, "Cover: Post-Quantum API Security & Service Mesh Architecture"),
    (2, "Executive Summary: Why APIs & East-West Meshes Face Immediate PQC Risk"),
    (3, "01 · API & Service Mesh Post-Quantum Threat Model"),
    (4, "02 · Post-Quantum JWT, JWS, COSE & OAuth2 Token Sizing"),
    (5, "03 · Hybrid X25519MLKEM768 East-West Service Mesh mTLS"),
    (6, "04 · Correlating Static 6-Language AST CBOM with Live Wire Telemetry"),
    (7, "05 · Shadow API Discovery, Weak PRNGs (CWE-338) & Secret Provenance"),
    (8, "06 · Fixed-Buffer Header & Socket Agility (/cbom/agility)"),
    (9, "07 · gRPC, GraphQL & High-Throughput Gateway Performance Tuning"),
    (10, "08 · Sandboxed Middleware Migration (bubblewrap) & /code-simulate"),
    (11, "09 · Continuous API Verification via SSRF-Safe Autonomous Red Agent"),
    (12, "10 · Quantum Risk Scoring & Prioritization (Mosca & Qiskit)"),
    (13, "11 · Tamper-Evident Audit Chains & Global API Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum API & Mesh Security"),
    (15, "13 · 10-Step API & Service Mesh PQC Checklist, Glossary & References"),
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
  font-size: 8.25pt;
  margin: 6px 0 8px 0;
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
  padding: 5px 7.5px;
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
  padding: 8px 11px;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 7.65pt;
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
  font-size: 25.5pt;
  line-height: 1.09;
  letter-spacing: -0.028em;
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
  font-size: 7.95pt;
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
  font-size: 7.75pt;
  line-height: 1.29;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.25pt;
  line-height: 1.32;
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
    <div class="hdr-right">Post-Quantum API Security &amp; Service Mesh</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 008 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum API security and service mesh architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">API &amp; MESH PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">AST + eBPF Telemetry</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">Shadow API &amp; CBOM Map</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Buffer Agility Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">Header &amp; Socket Sizing</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Bubblewrap Sandbox</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/code-simulate Verify</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">Red Agent + Audit</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">SHA-256 Proof Chain</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Autonomous Red Agent &amp; Hash-Chained Compliance</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">SSRF-safe API probes, TLS downgrade tests, DPDP / RBI Q-SAFE / DORA receipts</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; Fixed-Buffer Header Agility &amp; Sandboxed Patching</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Pre-cutover /cbom/agility checks on 4-8 KB proxy headers &amp; C/Java/SQL stores</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Runtime eBPF libssl &amp; 6-Language CBOM Correlation</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Exposes shadow APIs, CWE-338 PRNG nonces &amp; hardcoded token secrets</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; Quantum-Safe API Auth (ML-DSA JWT, COSE &amp; OAuth2)</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Compact ML-DSA-44/65 assertions &amp; opaque reference tokens avoiding 431 errors</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; Hybrid East-West Service Mesh mTLS (X25519MLKEM768)</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">Zero-downtime ingress &amp; microservice encryption blocking HNDL wire capture</text>
</svg>
"""


def svg_api_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="API and service mesh cryptographic threat vectors from ingress capture to east-west lateral movement">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="144" height="62" rx="8" fill="#071B35"/>
  <text x="86" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">1. Ingress HNDL Tap</text>
  <text x="86" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">Classical ECDHE API traffic</text>
  <text x="86" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#E2EEF9">recorded at WAN / IXP</text>

  <line x1="158" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#7A4600">2. Header &amp; Buffer Drop</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">3,309 B ML-DSA JWTs hit</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#5A3908">4-8 KB proxy header caps</text>

  <line x1="340" y1="49" x2="366" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,45 374,49 366,53" fill="#1262C5"/>

  <rect x="374" y="18" width="142" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#991B1B">3. Shadow East-West</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">Uninventoried TLS / gRPC</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#7F1D1D">hops bypass mesh policy</text>

  <line x1="516" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">4. Weak Token Seed</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">CWE-338 PRNG or</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#243247">static HMAC secrets</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">QuantZen Verify -&gt; Route -&gt; Prove API &amp; Mesh Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Static + eBPF CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Shadow API Visibility</text>
  <text x="266" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">/cbom/agility Gates</text>
  <text x="266" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Header &amp; Buffer Sizing</text>
  <text x="432" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Bubblewrap Simulate</text>
  <text x="432" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Zero-Outage Cutover</text>
  <text x="588" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">Red Agent + Audit</text>
  <text x="588" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#4A5D78">Continuous PQC Proof</text>
</svg>
"""


def svg_mesh_handshake() -> str:
    return """
<svg viewBox="0 0 680 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="East-west service mesh hybrid TLS 1.3 handshake with X25519MLKEM768 and session resumption">
  <rect x="0" y="0" width="680" height="164" rx="8" fill="#FBFDFF"/>
  <rect x="16" y="18" width="142" height="128" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Caller Sidecar</text>
  <text x="87" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#354760">Envoy / OpenSSL 3.5+</text>
  <rect x="28" y="70" width="118" height="30" rx="5" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="87" y="84" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#1262C5">X25519 (32 B) +</text>
  <text x="87" y="95" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#1262C5">ML-KEM-768 (1,184 B)</text>
  <rect x="28" y="108" width="118" height="26" rx="5" fill="#EDF7FD" stroke="#9BD9F2"/>
  <text x="87" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="700" fill="#071B35">ClientHello ~1.5 KB</text>

  <line x1="158" y1="54" x2="270" y2="54" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="270,50 278,54 270,58" fill="#1262C5"/>
  <text x="218" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="600" fill="#0E4D9C">1. Hybrid KeyShare (1-RTT)</text>

  <line x1="278" y1="108" x2="166" y2="108" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="166,104 158,108 166,112" fill="#0E6942"/>
  <text x="218" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="600" fill="#0E6942">2. KEM CT (1,088 B) +</text>
  <text x="218" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#0E6942">ML-DSA Chain (~5.5 KB)</text>

  <rect x="278" y="18" width="166" height="128" rx="8" fill="#071B35"/>
  <text x="361" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Responder Mesh Node</text>
  <text x="361" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#C9DCF2">Terminates &amp; Verifies</text>
  <rect x="292" y="70" width="138" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="361" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Fits Inside TCP IW10</text>
  <text x="361" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#9BD9F2">~7 KB &lt; 14.6 KB Window</text>
  <rect x="292" y="109" width="138" height="25" rx="5" fill="#1262C5"/>
  <text x="361" y="125" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" font-weight="700" fill="#FFFFFF">Issues PSK Ticket (0/1-RTT)</text>

  <line x1="444" y1="82" x2="478" y2="82" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="478,78 486,82 478,86" fill="#1262C5"/>

  <rect x="486" y="18" width="178" height="128" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="575" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Amortized Steady State</text>
  <text x="575" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">HTTP/2 &amp; gRPC pooled streams</text>
  <text x="575" y="73" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#1E2D44">reuse hybrid session keys</text>
  <rect x="502" y="88" width="146" height="44" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="575" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">AES-256-GCM Record Layer</text>
  <text x="575" y="121" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.4" fill="#0E6942">Zero Per-Call PQC Overhead</text>
</svg>
"""


def svg_ebpf_correlation() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Correlating static 6-language AST and binary CBOM with read-only Linux eBPF libssl wire telemetry">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="196" height="60" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="112" y="36" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">Static 6-Lang AST + Binary</text>
  <text x="112" y="51" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Python, JS/TS, Go, Java, Kotlin, C/C++</text>
  <text x="112" y="64" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">.jar / .so / .dll -&gt; CycloneDX 1.6</text>

  <rect x="14" y="88" width="196" height="60" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="112" y="108" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">Read-Only Linux eBPF Probe</text>
  <text x="112" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">BCC uprobe on libssl / BoringSSL</text>
  <text x="112" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Observes live TLS groups &amp; SNI</text>

  <line x1="210" y1="46" x2="254" y2="72" stroke="#1262C5" stroke-width="1.6"/>
  <line x1="210" y1="118" x2="254" y2="92" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="254,68 262,74 252,76" fill="#1262C5"/>
  <polygon points="252,88 262,90 254,96" fill="#1262C5"/>

  <rect x="262" y="24" width="186" height="116" rx="9" fill="#071B35"/>
  <text x="355" y="46" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.6" font-weight="700" fill="#8DE4FA">QuantZen Correlation</text>
  <rect x="276" y="58" width="158" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="355" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#FFFFFF">Static vs. Wire Diff</text>
  <text x="355" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#9BD9F2">Detects shadow &amp; fallback hops</text>
  <rect x="276" y="98" width="158" height="30" rx="5" fill="#1262C5"/>
  <text x="355" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Zero Payload Decryption</text>

  <line x1="448" y1="82" x2="478" y2="82" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="478,78 486,82 478,86" fill="#0E6942"/>

  <rect x="486" y="24" width="180" height="116" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="576" y="46" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Output</text>
  <text x="576" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Unlisted Shadow APIs</text>
  <text x="576" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. TLS 1.2 / RSA Downgrades</text>
  <text x="576" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. Plaintext East-West Hops</text>
  <text x="576" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. Runtime-Verified CBOM</text>
</svg>
"""


def svg_sandbox_migration() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox and /code-simulate middleware migration workflow">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. Middleware Diff</text>
  <text x="87" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Propose ML-DSA JWT or</text>
  <text x="87" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">X25519MLKEM768 Envoy</text>
  <text x="87" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">/ Nginx buffer updates</text>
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
  <text x="446" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Roundtrip Test</text>
  <text x="446" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">&amp; ML-DSA-65 verify plus</text>
  <text x="446" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">8 KB+ header stress</text>
  <text x="446" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Regression Suite Pass</text>

  <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,73 550,77 542,81" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Human Merge</text>
  <text x="608" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Canary rollout PR</text>
  <text x="608" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">with SHA-256</text>
  <text x="608" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Prod Blindness</text>
</svg>
"""


def svg_red_agent_api_loop() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSRF-safe Autonomous Red Agent verifying live API gateways and service mesh posture">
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
  <text x="269" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">2. API &amp; TLS Probing</text>
  <text x="269" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Verify ML-KEM negotiation,</text>
  <text x="269" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">JWT alg:none / confusion,</text>
  <text x="269" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and debug route leaks</text>
  <text x="269" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Non-Destructive HTTP</text>

  <line x1="344" y1="77" x2="366" y2="77" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="366,73 374,77 366,81" fill="#1262C5"/>

  <rect x="374" y="20" width="146" height="114" rx="8" fill="#071B35"/>
  <text x="447" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">3. CBOM Correlation</text>
  <text x="447" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Map live finding back to</text>
  <text x="447" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">exact Git file, AST node,</text>
  <text x="447" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">and eBPF wire flow</text>
  <text x="447" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Deterministic Fallback</text>

  <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,73 550,77 542,81" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Signed Receipt</text>
  <text x="608" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Append SHA-256</text>
  <text x="608" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit link &amp; open</text>
  <text x="608" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">reviewed fix PR</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 008</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum API Security and Service Mesh Architecture</h1>
  <div class="cover-sub">ML-DSA Tokens, Hybrid X25519MLKEM768 mTLS, eBPF Shadow-API Telemetry, Fixed-Buffer Header Agility, and Autonomous Verification</div>
  <p class="cover-desc">
    Modern cloud-native and sovereign platforms exchange regulated payloads across thousands of REST, gRPC, and microservice APIs. Upgrading ingress gateways, service meshes, and OAuth2/JWT tokens to NIST post-quantum standards introduces subtle failures: 4 KB proxy header truncation, shadow east-west hops, weak PRNG session nonces, and TLS handshake fragmentation. This architectural guide details how engineering teams transition production API fabrics without downtime.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture uniting post-quantum API authentication, hybrid service-mesh mTLS, and runtime telemetry.</div>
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
      <div class="meta-val">API Security Architects, Platform &amp; Service-Mesh Leads, AppSec Engineers, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 12, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 008 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why APIs and East-West Meshes Are the Next PQC Chokepoint</h1>
  <div class="lead-bar">
    Enterprise encryption does not fail only at perimeter TLS terminators. Every microservice hop, OAuth2 authorization server, gRPC payload, and undocumented shadow API relies on RSA or ECDSA keys that must survive both Harvest Now, Decrypt Later (HNDL) capture and the operational shock of 20x to 50x larger post-quantum signatures.
  </div>
  <p>
    Over the past decade, cloud-native architectures decomposed monolithic applications into hundreds of loosely coupled APIs coordinated across Kubernetes clusters, API gateways, and service meshes. Those systems authenticate users with JSON Web Tokens (JWTs), bind microservices with mutual TLS (mTLS), and exchange data over HTTP/2 and gRPC. Yet nearly all deployed JWT signers (RS256, ES256) and service-mesh certificate authorities rely on classical public-key cryptography vulnerable to Shor's algorithm.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a>
  </p>
  <p>
    Simply swapping classical primitives for NIST FIPS 203 (<code class="inline">ML-KEM</code>) and FIPS 204 (<code class="inline">ML-DSA</code>) inside an API gateway without architectural preparation causes immediate production outages. HTTP reverse proxies enforce strict 4 KB to 8 KB header buffer limits, legacy database columns truncate multi-kilobyte tokens, and sidecar meshes can hit TLS record fragmentation under high connection churn.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. North-South &amp; East-West HNDL</div>
      <p>Cross-region API gateways and multi-cloud microservice trunks carry long-retention PII, telemetry, and financial payloads exposed to passive wire capture.<a class="cite" href="#ref10">[10]</a></p>
    </div>
    <div class="card">
      <div class="card-title">2. Token &amp; Header Bloat (HTTP 431)</div>
      <p>Replacing a 64-byte ES256 signature with a 3,309-byte ML-DSA-65 signature pushes Authorization headers past standard Ingress and WAF limits.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Shadow API Blind Spots</div>
      <p>Static repository scans miss dynamically loaded native TLS wrappers, sidecar misconfigurations, and deprecated TLS 1.2 fallback endpoints.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Weak Entropy &amp; Custody</div>
      <p>Hardcoded HMAC secrets and CWE-338 non-cryptographic PRNGs undermine API authentication long before a quantum computer arrives.<a class="cite" href="#ref5">[5]</a></p>
    </div>
  </div>
  <h2 class="sub">Four Engineering Imperatives for Quantum-Safe API Fabrics</h2>
  <ul class="clean-list">
    <li><strong>Correlate Static CBOM with Live Wire Telemetry:</strong> Combine 6-language AST discovery with read-only Linux eBPF <code class="inline">libssl</code> probes to map every API endpoint and negotiated cipher.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>Eliminate Fixed-Buffer Truncation Before Rollout:</strong> Audit header parsers, socket buffers, and token columns via <code class="inline">/cbom/agility</code> prior to enabling ML-DSA tokens.</li>
    <li><strong>Adopt Hybrid X25519MLKEM768 Service Meshes:</strong> Pair hybrid TLS 1.3 key exchange with HTTP/2 connection pooling and PSK resumption to amortize handshake cost.<a class="cite" href="#ref9">[9]</a></li>
    <li><strong>Verify Continuously Inside Sandboxes &amp; Live Probes:</strong> Test gateway upgrades inside fail-closed <code class="inline">bubblewrap</code> sandboxes and monitor endpoints with SSRF-safe Red Agents.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Post-quantum API migration is an engineering telemetry and buffer-agility challenge first: discover every live cryptographic dependency, widen fixed buffers, deploy hybrid mTLS and compact ML-DSA patterns in sandboxes, and verify continuously.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - THREAT MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · API & MESH THREAT MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Adversary &amp; Operational Mechanics</div>
  <h1 class="page-title">API &amp; Service Mesh Post-Quantum Threat Model</h1>
  <p>
    Securing an API estate against quantum-capable adversaries requires addressing both cryptographic breakability and the operational fragility exposed during PQC transition. Attackers do not wait for fault-tolerant quantum hardware to exploit weak API authentication, shadow endpoints, or downgraded TLS negotiation.<a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_api_threat_flow()}
    <div class="fig-cap">Figure 1.2: Compounding API threat chain from HNDL wire interception and proxy buffer overflow to shadow east-west hops, mapped to QuantZen controls.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:21%;">API Fabric Layer</th>
        <th style="width:40%;">Classical &amp; Transition Failure Mode</th>
        <th style="width:39%;">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>North-South API Gateways</strong></td>
        <td>ECDHE-only TLS 1.3 allows HNDL recording of regulated customer and partner API traffic across public WANs.<a class="cite" href="#ref9">[9]</a></td>
        <td>Enforce hybrid <code class="inline">X25519MLKEM768</code> termination and verify live negotiation with OpenSSL 3.5+ probes.</td>
      </tr>
      <tr>
        <td><strong>OAuth2 / JWT Identity Plane</strong></td>
        <td>RS256/ES256 tokens become forgeable post-CRQC, while naive ML-DSA-65 JWTs trigger HTTP 431 header rejections.</td>
        <td>Audit header buffers via <code class="inline">/cbom/agility</code> and route to compact COSE, ML-DSA-44, or opaque reference tokens.</td>
      </tr>
      <tr>
        <td><strong>East-West Service Mesh</strong></td>
        <td>Undocumented pod-to-pod calls or TLS 1.2 fallbacks bypass ingress policy and expose internal microservice traffic.</td>
        <td>Correlate 6-language AST CBOMs against read-only Linux eBPF <code class="inline">libssl</code> wire probes to eliminate shadow hops.</td>
      </tr>
      <tr>
        <td><strong>Session &amp; Nonce Generation</strong></td>
        <td>Predictable <code class="inline">CWE-338</code> PRNGs or hardcoded HMAC signing secrets inside microservice repos allow instant token forgery.</td>
        <td>Block weak PRNGs and hardcoded keys pre-merge using <code class="inline">/cbom/provenance</code> static AST gates.</td>
      </tr>
      <tr>
        <td><strong>Middleware Upgrades</strong></td>
        <td>Unvalidated Envoy, Nginx, or SDK crypto patches cause silent auth bypasses or production handshake timeouts.</td>
        <td>Validate diffs in fail-closed <code class="inline">bubblewrap</code> (<code class="inline">/code-simulate</code>) and run 24/7 SSRF-safe Red Agent checks.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Threat Modeling Rule</div>
    <p>Treat east-west microservice traffic and API authorization tokens with the same cryptographic rigor as external perimeter gateways: an adversary inside one compromised pod or passive network tap targets the weakest hop first.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - PQC JWT, JWS, COSE & OAUTH2 TOKEN SIZING
    pages.append(
        page_chrome(
            "SECTION 02 · PQC TOKEN SIZING",
            4,
            """
  <div class="kicker">Section 02 &middot; Identity &amp; Authorization Payloads</div>
  <h1 class="page-title">Post-Quantum JWT, JWS, COSE &amp; OAuth2 Token Sizing</h1>
  <p>
    Every REST and GraphQL call carries bearer credentials in HTTP <code class="inline">Authorization</code> headers, cookies, or gRPC metadata. Classical ES256 (ECDSA P-256) signatures consume 64 bytes (86 Base64url characters). Moving to NIST FIPS 204 <code class="inline">ML-DSA</code> expands signature payloads by 37x to 72x, creating immediate compatibility challenges across reverse proxies, browser cookies, and Identity Providers (IdPs).<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:20%;">Signing Algorithm</th>
        <th style="width:17%;">Public Key</th>
        <th style="width:17%;">Signature</th>
        <th style="width:18%;">Est. JWT Header+Sig</th>
        <th style="width:28%;">API &amp; Proxy Compatibility Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ES256 (Classical)</strong></td>
        <td class="num">64 B</td>
        <td class="num">64 B</td>
        <td class="num">~220 B</td>
        <td><span class="pill-sm pill-amber">Baseline</span> Vulnerable to Shor; fits any HTTP header or 4 KB cookie.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-44 (Cat 2)</strong></td>
        <td class="num">1,312 B</td>
        <td class="num">2,420 B</td>
        <td class="num">~3,420 B</td>
        <td><span class="pill-sm pill-blue">Compact PQC</span> Fits default 8 KB Nginx/Envoy headers with minimal claims; exceeds 4 KB cookies.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (Cat 3)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B</td>
        <td class="num">~4,610 B</td>
        <td><span class="pill-sm pill-cyan">Enterprise PQC</span> Breaks 4 KB buffers; requires 16 KB+ header budgets when paired with rich RBAC claims.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-87 (Cat 5)</strong></td>
        <td class="num">2,592 B</td>
        <td class="num">4,627 B</td>
        <td class="num">~6,370 B</td>
        <td><span class="pill-sm pill-navy">CNSA 2.0 Target</span> Near 8 KB limit alone; best carried via COSE binary or reference token exchange.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s</strong></td>
        <td class="num">32 B</td>
        <td class="num">7,856 B</td>
        <td class="num">~10,680 B</td>
        <td><span class="pill-sm pill-amber">Root / Offline</span> Exceeds 8 KB default HTTP headers; reserve for offline CA roots &amp; policy bundles.<a class="cite" href="#ref3">[3]</a></td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">Three Proven Patterns to Avoid HTTP 431 &amp; Header Overflow</h2>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">1. Opaque Edge + PQC Mesh</div>
      <p>Issue compact 256-bit CSPRNG opaque tokens to external browsers and mobile apps; exchange at the API gateway for internal ML-DSA assertions over mTLS.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Binary COSE Sign1 (RFC 9052)</div>
      <p>Replace Base64url JSON overhead (~33% inflation) with binary CBOR Object Signing and Encryption (<code class="inline">COSE</code>) inside gRPC and binary service buses.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Explicit Proxy Buffer Tuning</div>
      <p>Audit <code class="inline">large_client_header_buffers</code>, Envoy <code class="inline">max_request_headers_kb</code>, and AWS ALB limits before enabling ML-DSA-65 OIDC ID tokens.</p>
    </div>
  </div>
  <div class="warn-box">
    <div class="warn-lbl">Header &amp; Cookie Trap</div>
    <p>Browser cookies remain capped near 4,096 bytes per cookie in major user agents. Never stuff a raw ML-DSA-44/65 JWT into a session cookie; use an encrypted HTTP-only opaque session handle backed by a gateway token-introspection cache.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - HYBRID EAST-WEST SERVICE MESH MTLS
    pages.append(
        page_chrome(
            "SECTION 03 · SERVICE MESH MTLS",
            5,
            f"""
  <div class="kicker">Section 03 &middot; East-West Transport Security</div>
  <h1 class="page-title">Hybrid X25519MLKEM768 East-West Service Mesh mTLS</h1>
  <p>
    Service meshes such as Envoy, Istio, Linkerd, and Cilium secure pod-to-pod traffic using mutual TLS 1.3 and SPIFFE workload identities.<a class="cite" href="#ref6">[6]</a><a class="cite" href="#ref9">[9]</a> Transitioning east-west mTLS to post-quantum cryptography protects internal service calls from passive network taps and rogue infrastructure sniffing without altering application business logic.
  </p>
  <div class="figure-wrap">
    {svg_mesh_handshake()}
    <div class="fig-cap">Figure 1.3: East-west TLS 1.3 hybrid mTLS handshake (X25519MLKEM768 + ML-DSA chain) fitting within TCP IW10 and amortized via PSK session resumption.</div>
  </div>
  <h2 class="sub">Handshake Sizing, TCP IW10 &amp; CPU Amortization</h2>
  <p>
    In a standard Linux kernel configured with TCP Initial Congestion Window 10 (IW10), a server can transmit roughly 14.6 KB in the first flight without waiting for an extra round-trip ACK. Pairing <code class="inline">X25519MLKEM768</code> key exchange (1,184-byte client share, 1,088-byte server ciphertext) with a compact <code class="inline">ML-DSA-65</code> leaf plus intermediate certificate chain keeps the full handshake near 7 KB to 9 KB, completing in a single round trip inside low-latency VPC networks.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref9">[9]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Hybrid Key Exchange First</div>
      <p>Enable <code class="inline">X25519MLKEM768</code> immediately for forward-secret HNDL defense while maintaining classical ECDSA leaf certs during phased client upgrades, then layer in ML-DSA workload SVIDs.</p>
    </div>
    <div class="card">
      <div class="card-title">Connection Pooling &amp; PSK Reuse</div>
      <p>Keep persistent HTTP/2 and gRPC channels open between sidecars and enable TLS 1.3 PSK session tickets so 99%+ of RPCs run purely over symmetric AES-256-GCM.<a class="cite" href="#ref9">[9]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Mesh Rollout Sequence</div>
    <p>Prioritize hybrid KEM (<code class="inline">X25519MLKEM768</code>) first to stop HNDL collection today, keep persistent HTTP/2 pools to eliminate per-RPC KEM latency, and verify OpenSSL 3.5+ / BoringSSL sidecar parity in staging.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - STATIC AST CBOM + EBPF LIVE TELEMETRY
    pages.append(
        page_chrome(
            "SECTION 04 · RUNTIME TELEMETRY",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Bridging Code &amp; Wire Truth</div>
  <h1 class="page-title">Correlating Static 6-Language AST CBOM with Live Wire Telemetry</h1>
  <p>
    Static code scanners alone cannot prove what cryptographic ciphers a microservice actually negotiates in production. Container base images pull precompiled C shared libraries (<code class="inline">libssl.so</code>), runtime flags override cipher lists, and third-party SDKs open outbound connections to undocumented partner APIs. Conversely, network sniffers alone cannot point an engineer to the exact source file or dependency causing a TLS 1.2 downgrade.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="figure-wrap">
    {svg_ebpf_correlation()}
    <div class="fig-cap">Figure 1.4: Correlating static 6-language AST and offline binary CycloneDX 1.6 CBOMs with read-only Linux eBPF libssl uprobes without decrypting payloads.</div>
  </div>
  <h2 class="sub">How Read-Only Linux eBPF Uprobes Eliminate Blind Spots</h2>
  <ul class="clean-list">
    <li><strong>Zero Sidecar Recompilation:</strong> Linux BCC uprobes attach cleanly to <code class="inline">SSL_CTX_set_cipher_list</code>, <code class="inline">SSL_do_handshake</code>, and <code class="inline">SSL_get_current_cipher</code> in user-space TLS libraries without modifying application code or inserting MITM proxies.</li>
    <li><strong>Metadata Only, Zero Payload Exposure:</strong> Probes record process ID, SNI hostname, TLS version, negotiated KEM group, and certificate key type while never capturing decrypted HTTP bodies or credentials.</li>
    <li><strong>Static-to-Runtime Reconciliation:</strong> Comparing observed wire handshakes against the CycloneDX 1.6 CBOM instantly surfaces shadow APIs, legacy partner integrations still negotiating RSA key exchange, and unused crypto libraries ready for removal.</li>
  </ul>
  <div class="code-block"><span class="code-cm"># Sample static + runtime CBOM correlation output (synthetic illustrative record)</span>
{{
  <span class="code-kw">"service"</span>: <span class="code-ty">"payments-ledger-api"</span>,
  <span class="code-kw">"ast_cbom_finding"</span>: <span class="code-ty">"src/clients/partner_tls.go:48 (MinVersion=TLS12, ECDHE-RSA)"</span>,
  <span class="code-kw">"ebpf_wire_probe"</span>: <span class="code-ty">"pid=4182 sni=settlement.partner.example group=secp256r1 (no ML-KEM)"</span>,
  <span class="code-kw">"correlation_status"</span>: <span class="code-num">"CONFIRMED_ACTIVE_HNDL_EXPOSURE"</span>
}}</div>
""",
        )
    )

    # PAGE 7: SECTION 05 - SHADOW API, WEAK PRNG & KEY CUSTODY
    pages.append(
        page_chrome(
            "SECTION 05 · PROVENANCE & SHADOW APIS",
            7,
            """
  <div class="kicker">Section 05 &middot; Cryptographic Hygiene in API Codebases</div>
  <h1 class="page-title">Shadow API Discovery, Weak PRNGs (CWE-338) &amp; Secret Provenance</h1>
  <p>
    Before migrating an API gateway to post-quantum algorithms, engineering teams must eliminate immediate classical vulnerabilities hiding in microservice codebases. QuantZen's <code class="inline">/cbom/provenance</code> engine pairs 6-language Tree-sitter AST analysis (<code class="inline">C/C++, Java, Kotlin, Go, Python, JS/TS</code>) with offline binary inspection (<code class="inline">.jar, .war, .class, .so, .dll, .exe</code>) to classify key custody and entropy defects without printing raw secrets.<a class="cite" href="#ref5">[5]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Defect Class</th>
        <th style="width:38%;">How It Appears in API Microservices</th>
        <th style="width:39%;">Automated Detection &amp; Remediation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Hardcoded Key Custody</strong></td>
        <td>Private PEM blocks, symmetric AES keys, or static JWT HMAC secrets committed in source or config YAML (<code class="inline">HARDCODED_IN_CODE</code>).</td>
        <td>Classify custody posture without echoing secret values; migrate signing keys to Cloud KMS / HSM or ephemeral OIDC/SPIFFE certs.</td>
      </tr>
      <tr>
        <td><strong>Weak PRNG (<code class="inline">CWE-338</code>)</strong></td>
        <td>Using <code class="inline">Math.random()</code>, Python <code class="inline">random</code>, or <code class="inline">math/rand</code> for OAuth <code class="inline">state</code>, API keys, CSRF tokens, or session IDs.</td>
        <td>Flag <code class="inline">CWE-338</code> in pull requests and replace with OS CSPRNGs (<code class="inline">crypto.randomBytes</code>, <code class="inline">secrets</code>, <code class="inline">crypto/rand</code>).</td>
      </tr>
      <tr>
        <td><strong>Timing Side Channels</strong></td>
        <td>Comparing HMAC signatures or API bearer tokens using non-constant-time <code class="inline">==</code> or <code class="inline">Arrays.equals()</code>.</td>
        <td>Detect naive equality checks on digest/MAC variables; enforce <code class="inline">hmac.compare_digest</code> or <code class="inline">MessageDigest.isEqual</code>.</td>
      </tr>
      <tr>
        <td><strong>Shadow &amp; Zombie Routes</strong></td>
        <td>Unauthenticated <code class="inline">/v1/debug</code> or deprecated mobile API endpoints still reachable behind load balancers.</td>
        <td>Cross-check OpenAPI specs and AST route decorators against eBPF wire telemetry and Red-Agent surface probes.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Cloud API &amp; KMS Discovery</div>
      <p>Read-only discovery across 11 cloud services (<code class="inline">KMS, ACM, ACM-PCA, CloudHSM, ALB/ELB, IAM, Lambda, Secrets Manager</code>) maps API gateway certs and signing keys without calling <code class="inline">get_secret_value</code>.</p>
    </div>
    <div class="card">
      <div class="card-title">Zero-Secret Reporting</div>
      <p>Provenance reports record file path, line number, custody tier, and remediation diff while redacting all secret material from logs, CBOM exports, and audit chains.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Hygiene Before PQC</div>
    <p>An ML-DSA certificate cannot protect an API whose session IDs come from <code class="inline">Math.random()</code> or whose private key sits in a public Git commit. Fix custody and entropy defects alongside PQC migration.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - FIXED-BUFFER HEADER & SOCKET AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; Preventing Runtime Truncation</div>
  <h1 class="page-title">Fixed-Buffer Header &amp; Socket Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Post-quantum migration fails silently when legacy byte arrays, database columns, and proxy header limits remain sized for 256-byte RSA-2048 signatures or 64-byte ECDSA tokens. QuantZen's <code class="inline">/cbom/agility</code> analyzer scans multi-language ASTs and configuration manifests to detect fixed-capacity structures before an ML-KEM or ML-DSA rollout reaches production.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">System Component</th>
        <th style="width:36%;">Typical Fixed-Buffer Anti-Pattern</th>
        <th style="width:40%;">PQC Impact &amp; Required Refactoring</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>C / C++ API Proxies</strong></td>
        <td><code class="inline">char sig_buf[512];</code> or <code class="inline">uint8_t pk[256];</code> stack allocations in custom auth modules.</td>
        <td>Truncates 1,952 B ML-DSA-65 public keys and 3,309 B signatures; refactor to dynamic or >=16 KB bounds-checked buffers.</td>
      </tr>
      <tr>
        <td><strong>Java / Kotlin Gateways</strong></td>
        <td><code class="inline">ByteBuffer.allocate(1024)</code> in Netty/gRPC custom token or mTLS metadata codecs.</td>
        <td>Throws <code class="inline">BufferOverflowException</code> on PQC cert chains; move to dynamically sized codec frames.</td>
      </tr>
      <tr>
        <td><strong>Node / Go Auth Middleware</strong></td>
        <td><code class="inline">Buffer.alloc(1024)</code> or fixed <code class="inline">bufio.Scanner</code> 4 KB line limits on PEM/JWT parsing.</td>
        <td>Fails token verification on ML-DSA-65/87; lift scanner caps to >=64 KB with strict max-depth limits.</td>
      </tr>
      <tr>
        <td><strong>Token &amp; Cert Stores (SQL)</strong></td>
        <td><code class="inline">VARCHAR(512)</code> or <code class="inline">VARCHAR(2048)</code> columns storing issued JWTs or client X.509 certs.</td>
        <td>Silent SQL truncation or write errors; widen to <code class="inline">TEXT</code> / <code class="inline">BYTEA</code> or store SHA-256 token digests.</td>
      </tr>
    </tbody>
  </table>
  <div class="code-block"><span class="code-cm"># Example Nginx / Envoy gateway buffer adjustments for PQC JWTs and mTLS cert chains</span>
<span class="code-kw">http</span> {{
  <span class="code-ty">large_client_header_buffers</span> <span class="code-num">4 32k</span>;   <span class="code-cm"># Avoid HTTP 431 / 400 on ML-DSA-65 Authorization headers</span>
  <span class="code-ty">proxy_buffer_size</span>           <span class="code-num">32k</span>;     <span class="code-cm"># Accommodate PQC OIDC ID tokens from upstream IdPs</span>
  <span class="code-ty">ssl_buffer_size</span>             <span class="code-num">16k</span>;     <span class="code-cm"># Optimize TLS 1.3 record framing for X25519MLKEM768</span>
}}</div>
  <div class="warn-box">
    <div class="warn-lbl">Gateway Canary Check</div>
    <p>Always test the exact maximum expected JWT + X.509 certificate chain size across every hop (CDN, WAF, API Gateway, Ingress Controller, and sidecar proxy) in staging before switching production IdPs to ML-DSA.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - GRPC, GRAPHQL & HIGH-THROUGHPUT TUNING
    pages.append(
        page_chrome(
            "SECTION 07 · GATEWAY PERFORMANCE",
            9,
            """
  <div class="kicker">Section 07 &middot; Latency &amp; Protocol Engineering</div>
  <h1 class="page-title">gRPC, GraphQL &amp; High-Throughput Gateway Performance Tuning</h1>
  <p>
    High-volume financial, telecom, and AI inference APIs process tens of thousands of requests per second with tight p99 latency budgets. Benchmarks of NIST-standardized lattice algorithms confirm that <code class="inline">ML-KEM-768</code> and <code class="inline">ML-DSA-65</code> execute rapidly in software (sub-millisecond key generation, encapsulation, and verification on modern x86_64/ARM64 CPUs), meaning network round-trips and memory allocation patterns dominate real-world overhead rather than raw CPU math.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">HTTP/2 HPACK &amp; Header Caching</div>
      <p>Repeated ML-DSA tokens in HTTP/2 headers strain fixed 4 KB HPACK dynamic tables. Use short-lived gateway session binding or compressed COSE metadata headers on internal gRPC trunks.</p>
    </div>
    <div class="card">
      <div class="card-title">gRPC Metadata &amp; Frame Caps</div>
      <p>Default gRPC <code class="inline">max_metadata_size</code> (typically 8 KB) can saturate when carrying multiple PQC-signed tracing and auth headers. Profile metadata budgets and raise limits explicitly where needed.</p>
    </div>
    <div class="card">
      <div class="card-title">TLS 1.3 Session Resumption</div>
      <p>For short-lived serverless or batch API clients that cannot hold persistent TCP pools, TLS 1.3 PSK resumption skips asymmetric ML-KEM exchange on repeat connections while preserving periodic rekeying.<a class="cite" href="#ref9">[9]</a></p>
    </div>
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ Provider Self-Tests</div>
      <p>Verify host and container OpenSSL 3.5+ cryptographic providers execute native <code class="inline">ML-KEM-768</code> and <code class="inline">ML-DSA-65</code> encapsulation/signing roundtrips before enabling hybrid suites in production.</p>
    </div>
  </div>
  <h2 class="sub">Recommended Latency &amp; Overhead Guardrails</h2>
  <ul class="clean-list">
    <li><strong>Avoid Per-Request Asymmetric Verification Where Stateful Sessions Suffice:</strong> Cache verified ML-DSA public keys (JWKS) in local gateway memory and verify tokens in-process rather than calling remote IdPs synchronously per API hop.</li>
    <li><strong>Monitor TLS Handshake Packet Count:</strong> Track <code class="inline">ServerHello</code> + <code class="inline">Certificate</code> flight sizes via eBPF and staging synthetic probes to ensure hybrid mTLS chains never trigger path-MTU fragmentation.</li>
    <li><strong>Benchmark Under Realistic Concurrency:</strong> Run load tests simulating TLS reconnect storms (pod autoscaling, node drain) to size ingress CPU headroom accurately.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Performance Insight</div>
    <p>Lattice operations in ML-KEM and ML-DSA are fast; production slowdowns come from unpooled TLS reconnects, HPACK table thrashing, and proxy header rejections. Tune connection reuse and header caches before cutover.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - SANDBOXED MIDDLEWARE MIGRATION
    pages.append(
        page_chrome(
            "SECTION 08 · SANDBOXED MIGRATION",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Safe Automated Remediation</div>
  <h1 class="page-title">Sandboxed Middleware Migration (<code class="inline">bubblewrap</code>) &amp; <code class="inline">/code-simulate</code></h1>
  <p>
    Updating cryptographic middleware across dozens of API repositories carries high regression risk: changing a TLS minimum version, widening an auth buffer, or swapping an outdated JWT library can break legacy client contracts. QuantZen isolates proposed PQC code and configuration updates inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox (<code class="inline">/code-simulate</code>) before any human engineer approves a merge.<a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_migration()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox and /code-simulate pipeline validating OpenSSL 3.5+ PQC roundtrips and proxy buffer tolerances before merge.</div>
  </div>
  <h2 class="sub">What <code class="inline">/code-simulate</code> Verifies Before Canary Deployment</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Zero-Egress Kernel Isolation</div>
      <p>Executes builds and regression suites inside <code class="inline">bwrap --unshare-all --cap-drop ALL</code> with read-only OS mounts, ephemeral <code class="inline">/tmp</code>, and zero outbound network access.</p>
    </div>
    <div class="card">
      <div class="card-title">Cryptographic Contract Tests</div>
      <p>Runs OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> and <code class="inline">ML-DSA-65</code> roundtrips alongside simulated 8 KB+ JWT headers and legacy client negotiation fallback rules.</p>
    </div>
  </div>
  <div class="code-block"><span class="code-cm"># Fail-closed bubblewrap verification for API gateway &amp; middleware PQC patch</span>
bwrap --ro-bind /usr /usr --ro-bind /lib /lib --ro-bind /repo /workspace \
  --tmpfs /tmp --proc /proc --dev /dev --unshare-all --die-with-parent \
  --cap-drop ALL /workspace/scripts/verify_api_pqc_patch --check-buffers --openssl35</div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Outage Cutover</div>
    <p>Never apply AI-generated or automated PQC patches directly to production branches: simulate every middleware diff inside an isolated kernel sandbox and require explicit human sign-off.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - AUTONOMOUS RED AGENT API VERIFICATION
    pages.append(
        page_chrome(
            "SECTION 09 · AUTONOMOUS VERIFICATION",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Continuous Runtime Assurance</div>
  <h1 class="page-title">Continuous API Verification via SSRF-Safe Autonomous Red Agent</h1>
  <p>
    API estates drift constantly: new microservices ship weekly, ingress annotations get overwritten during incidents, and deprecated cipher suites reappear during emergency rollbacks. Point-in-time penetration tests leave months-long blind spots. Continuous verification requires an autonomous security agent operating under strict non-destructive and SSRF-safe guardrails.<a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="figure-wrap">
    {svg_red_agent_api_loop()}
    <div class="fig-cap">Figure 1.6: SSRF-safe Autonomous Red Agent verifying live API gateways, TLS hybrid KEM negotiation, and JWT hygiene with deterministic fallback.</div>
  </div>
  <h2 class="sub">Non-Destructive API &amp; Cryptographic Verification Playbooks</h2>
  <ul class="clean-list">
    <li><strong>Hardened SSRF Protection:</strong> Before every outbound probe, target DNS resolution is validated against deny-lists blocking loopback, RFC 1918 private ranges, and cloud metadata endpoints (<code class="inline">169.254.169.254</code>).</li>
    <li><strong>TLS &amp; Hybrid KEM Regression Checks:</strong> Verifies that public and partner API gateways advertise <code class="inline">X25519MLKEM768</code>, reject TLS 1.0/1.1 and weak CBC/RC4 ciphers, and present valid certificate chains.</li>
    <li><strong>JWT &amp; OAuth2 Hygiene Tests:</strong> Audits endpoints for <code class="inline">alg:none</code> acceptance, RS256-to-HS256 key-confusion flaws, leaked JWKS private fields, and verbose cryptographic error traces.</li>
    <li><strong>Deterministic Fallback Execution:</strong> If external LLM reasoning endpoints are unreachable or air-gapped, deterministic probe playbooks continue verifying API cryptographic posture without interruption.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Continuous Assurance</div>
    <p>Pair static CBOM discovery with 24/7 SSRF-safe active verification so every TLS downgrade, misconfigured header cap, or weak JWT validator is caught within hours rather than at the next annual audit.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - QUANTUM RISK SCORING & PRIORITIZATION
    pages.append(
        page_chrome(
            "SECTION 10 · QUANTUM RISK MODELING",
            12,
            """
  <div class="kicker">Section 10 &middot; Prioritizing Migration Waves</div>
  <h1 class="page-title">Quantum Risk Scoring &amp; Prioritization (Mosca &amp; Qiskit)</h1>
  <p>
    Enterprise API platforms rarely migrate hundreds of microservices simultaneously. Architects need an objective, quantitative rubric to sequence migration waves based on data shelf-life, exposure surface, and migration lead time rather than speculation. QuantZen combines Mosca's Theorem (<code class="inline">X + Y &gt; Z</code>) with IBM Qiskit quantum circuit simulation and Gidney-Ekera fault-tolerant resource estimation.<a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref12">[12]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:20%;">Migration Wave</th>
        <th style="width:30%;">API &amp; Mesh Asset Profile</th>
        <th style="width:25%;">Risk Drivers (X + Y &gt; Z)</th>
        <th style="width:25%;">Target Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Wave 1 (Immediate)</strong></td>
        <td>External WAN APIs, payment/banking gateways, and cross-region data replication trunks.</td>
        <td>High HNDL exposure + 7 to 25-year data confidentiality shelf life + hard 2027 mandates.</td>
        <td>Enable <code class="inline">X25519MLKEM768</code> TLS 1.3 and fix <code class="inline">CWE-338</code> / custody defects immediately.</td>
      </tr>
      <tr>
        <td><strong>Wave 2 (Near-Term)</strong></td>
        <td>OAuth2/OIDC Identity Providers, internal east-west service meshes, and gRPC buses.</td>
        <td>High blast radius for credential forgery; moderate buffer/header refactoring effort (<code class="inline">Y</code>).</td>
        <td>Widen proxy buffers via <code class="inline">/cbom/agility</code> and deploy ML-DSA-44/65 or opaque-edge patterns.</td>
      </tr>
      <tr>
        <td><strong>Wave 3 (Planned)</strong></td>
        <td>Ephemeral telemetry APIs, internal dev tooling, and short-lived cache links.</td>
        <td>Low multi-year confidentiality value; upgrades ride standard platform OS/mesh cycles.</td>
        <td>Adopt PQC defaults automatically via updated base images and OpenSSL 3.5+ runtime packs.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Qiskit Resource Estimation</div>
      <p>Models Shor and Grover circuit depth and logical qubit requirements using Qiskit <code class="inline">StatevectorSampler</code> alongside Gidney-Ekera benchmarks to ground executive briefings in physics rather than hype.</p>
    </div>
    <div class="card">
      <div class="card-title">Separated Regulatory Timelines</div>
      <p>Tracks binding statutory compliance dates (CNSA 2.0, DPDP Rules, RBI Q-SAFE, EU CRA, NIST IR 8547) independently from speculative hardware CRQC arrival forecasts.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Risk-Based Sequencing</div>
    <p>Separate HNDL key-exchange migration (Wave 1) from long-tail internal signature refactoring (Wave 2-3): securing external and cross-AZ wires with hybrid ML-KEM removes urgent harvest risk immediately.</p>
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
  <div class="kicker">Section 11 &middot; Verifiable Governance</div>
  <h1 class="page-title">Tamper-Evident Audit Chains &amp; Global API Mandates</h1>
  <p>
    Financial regulators, national cybersecurity agencies, and enterprise customers increasingly demand machine-verifiable proof that APIs enforce quantum-ready encryption, protect personal data, and log remediation decisions without alteration. QuantZen binds static CBOMs, eBPF telemetry snapshots, sandbox test passes, and Red-Agent checks into an append-only SHA-256 hash chain.<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref11">[11]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Standard</th>
        <th style="width:22%;">Effective Horizon</th>
        <th style="width:54%;">API, Service Mesh &amp; Telemetry Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>India DPDP Rules &amp; RBI Q-SAFE</strong></td>
        <td>May 2026 / May 13, 2027</td>
        <td>Reasonable encryption safeguards for APIs handling personal/payment data, key custody hygiene, and CERT-In 6-hr / 180-day forensic logging.</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 1, 2027 - Dec 31, 2030<a class="cite" href="#ref10">[10]</a></td>
        <td>Transition of networking, TLS/IPsec gateways, and software signing in NSS environments to ML-KEM-1024 and ML-DSA-87.</td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547 &amp; FIPS 203/204</strong></td>
        <td>2026 - 2031/2035<a class="cite" href="#ref12">[12]</a></td>
        <td>Deprecation of classical RSA/ECC key establishment and signatures across federal and high-value enterprise API infrastructure.</td>
      </tr>
      <tr>
        <td><strong>EU DORA &amp; EU CRA</strong></td>
        <td>Active / Dec 11, 2027<a class="cite" href="#ref11">[11]</a></td>
        <td>Continuous ICT resilience testing for financial APIs (DORA) and CycloneDX CBOM + vulnerability lifecycle governance for connected products (CRA).</td>
      </tr>
      <tr>
        <td><strong>PCI-DSS v4.0 &amp; OWASP API</strong></td>
        <td>Active</td>
        <td>Cryptographic inventory of cardholder APIs, strong TLS 1.3 cipher governance, shadow API elimination, and broken-auth prevention.</td>
      </tr>
    </tbody>
  </table>
  <div class="code-block"><span class="code-cm">// Append-only SHA-256 compliance receipt for API gateway PQC verification</span>
{{
  <span class="code-kw">"seq"</span>: <span class="code-num">9104</span>, <span class="code-kw">"asset"</span>: <span class="code-ty">"api-gateway-prod-ap-south-1"</span>,
  <span class="code-kw">"checks"</span>: [<span class="code-ty">"ast_cbom_clean"</span>, <span class="code-ty">"ebpf_x25519mlkem768_ok"</span>, <span class="code-ty">"agility_buffer_32kb"</span>, <span class="code-ty">"red_agent_pass"</span>],
  <span class="code-kw">"prev_hash"</span>: <span class="code-ty">"sha256:6b81...4e02"</span>, <span class="code-kw">"entry_hash"</span>: <span class="code-ty">"sha256:d93a...119c"</span>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum API &amp; Mesh Security</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a three-stage <strong>Verify &rarr; Route &rarr; Prove</strong> platform operating inside client-controlled or air-gapped perimeters with zero secret extraction. Below is the clear distinction between software capabilities built and tested today and planned 2027+ extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Verify (AST, Binary, Cloud &amp; eBPF):</strong> 6-language Tree-sitter AST, offline binary inspection, 11-service read-only AWS API/KMS discovery, and Linux eBPF <code class="inline">libssl</code> live wire telemetry producing CycloneDX 1.6 CBOMs.</li>
        <li><strong>Verify (Agility &amp; Provenance):</strong> <code class="inline">/cbom/agility</code> fixed-buffer overflow scoring and <code class="inline">/cbom/provenance</code> custody + <code class="inline">CWE-338</code> weak PRNG detection without printing raw secrets.</li>
        <li><strong>Route (Sandbox &amp; OpenSSL 3.5+):</strong> Fail-closed Linux <code class="inline">bubblewrap</code> migration sandbox with <code class="inline">/code-simulate</code> diffing and native <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> self-tests.</li>
        <li><strong>Prove (Red Agent, Qiskit &amp; Audit):</strong> 24/7 SSRF-safe Autonomous Red Agent, IBM Qiskit risk simulation, 19-framework catalog, and SHA-256 hash-chained audit receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ API &amp; Mesh Extensions</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Kubernetes &amp; Envoy PQC Mesh Policy Adapters (2027):</strong> Turnkey Helm and Istio/Envoy control-plane templates enforcing <code class="inline">X25519MLKEM768</code> and automated proxy buffer baselines.</li>
        <li><strong>OAuth2 / OIDC ML-DSA Verifier Packs (2027):</strong> Reference gateway plugins supporting compact ML-DSA-44/65 token introspection and opaque-edge exchange.</li>
        <li><strong>Multi-Tenant SI Governance Workbench (2028+):</strong> Federated policy, CBOM aggregation, and compliance evidence management for system integrators across multi-cluster estates.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign, Zero-Rip-and-Replace Deployment</div>
    <p>QuantZen runs inside your private VPC, Kubernetes cluster, or air-gapped enclave without decrypting API payloads or extracting KMS private keys, turning fragmented API telemetry into audit-ready post-quantum proof.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Correlate AST + eBPF CBOM", "Combine 6-language AST and binary scans with read-only eBPF libssl probes to uncover shadow APIs."),
        ("Eliminate CWE-338 & Static Keys", "Block weak PRNGs and hardcoded JWT/TLS secrets via /cbom/provenance pre-merge checks."),
        ("Audit Fixed Header Buffers", "Run /cbom/agility to widen 4-8 KB proxy headers, Netty/C buffers, and SQL token columns."),
        ("Decouple Edge Cookies from ML-DSA", "Keep external browser/mobile tokens opaque; exchange for internal PQC assertions inside the mesh."),
        ("Adopt COSE for Internal RPCs", "Use compact binary COSE Sign1 instead of Base64url JSON inside high-throughput gRPC buses."),
        ("Enable X25519MLKEM768 First", "Deploy hybrid TLS 1.3 key exchange across ingress gateways and cross-AZ meshes to stop HNDL."),
        ("Amortize with HTTP/2 & PSK", "Maintain persistent sidecar pools and TLS 1.3 PSK resumption to keep p99 RPC latency flat."),
        ("Simulate Patches in Bubblewrap", "Validate gateway and middleware PQC diffs with /code-simulate and OpenSSL 3.5+ roundtrips."),
        ("Run SSRF-Safe Red Agent", "Continuously probe live APIs for TLS downgrades, alg:none JWT flaws, and debug leaks."),
        ("Export SHA-256 Audit Receipts", "Chain CBOM, wire telemetry, and test proofs into immutable records for DPDP, RBI, and CNSA 2.0."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("X25519MLKEM768:", "Hybrid TLS 1.3 key exchange pairing classical X25519 with NIST FIPS 203 ML-KEM-768 against HNDL."),
        ("eBPF Uprobe:", "Read-only Linux kernel hook inspecting user-space libssl TLS metadata without modifying binaries or decrypting bodies."),
        ("HTTP 431 Overflow:", "Proxy rejection triggered when large ML-DSA JWTs or cert chains exceed default 4-8 KB header buffers."),
        ("COSE Sign1 (RFC 9052):", "Compact binary CBOR signature format avoiding Base64url expansion in internal gRPC and service buses."),
        ("Shadow API:", "Undocumented or uninventoried endpoint observed on live wire telemetry that is absent from static OpenAPI catalogs."),
        ("Mosca Risk Model:", "Prioritization rule (X + Y > Z) comparing data shelf-life plus migration lead time against quantum threat horizons."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST SP 800-204D: Strategies for Integration of Software Supply Chain Security in DevSecOps CI/CD & Service Mesh", "https://csrc.nist.gov/pubs/sp/800/204/d/final"),
        ("[5]", "OWASP API Security Top 10 (2023) & Cryptographic Weaknesses (CWE-338)", "https://owasp.org/API-Security/"),
        ("[6]", "CNCF SPIFFE & SPIRE: Workload Identity & Mutual TLS Federation Specification", "https://spiffe.io/docs/latest/spiffe-about/overview/"),
        ("[7]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[8]", "IETF RFC 9052 (COSE) & RFC 7519 (JSON Web Token) Standards", "https://datatracker.ietf.org/doc/html/rfc9052"),
        ("[9]", "IETF RFC 8446 (TLS 1.3) & Hybrid Key Exchange in TLS 1.3 (X25519MLKEM768)", "https://datatracker.ietf.org/doc/html/rfc8446"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Post-Quantum API &amp; Service Mesh Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">API Security &amp; Service Mesh PQC Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.2pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 008 (December 12, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-api-security-service-mesh-telemetry">quantzenpqc.com/whitepapers/post-quantum-api-security-service-mesh-telemetry</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum API Security and Service Mesh Architecture | QuantZen Whitepaper 008</title>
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
h1 {{ font-family: 'InterDisplay', sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; letter-spacing: -0.028em; color: #071B35; margin-bottom: 18px; }}
.sub {{ font-family: 'InterDisplay', sans-serif; font-size: 21.5px; font-weight: 600; line-height: 1.32; color: #1262C5; margin-bottom: 24px; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 008</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum API Security and Service Mesh Architecture</h1>
        <div class="sub">ML-DSA Tokens, Hybrid X25519MLKEM768 mTLS, eBPF Telemetry &amp; Autonomous Verification</div>
        <div class="tags">
          <span class="tag-dark">ML-DSA &amp; COSE Tokens</span>
          <span class="tag-out">Hybrid Mesh mTLS</span>
          <span class="tag-cyan">eBPF &amp; Red Agent</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-api-security-service-mesh-telemetry</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_008.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum API Security and Service Mesh Architecture"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "ML-DSA Tokens, Hybrid X25519MLKEM768 mTLS, eBPF Shadow-API Telemetry, Fixed-Buffer Header Agility, and Autonomous Verification (QuantZen Knowledge Series: Whitepaper 008)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Post-Quantum API Security", "Service Mesh mTLS", "ML-DSA JWT", "X25519MLKEM768", "eBPF Telemetry", "CBOM", "Buffer Agility", "Bubblewrap Sandbox", "Autonomous Red Agent", "QuantZen"]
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
