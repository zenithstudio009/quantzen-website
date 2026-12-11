#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 007
POST-QUANTUM SOFTWARE SUPPLY CHAIN SECURITY:
SIGNED PROVENANCE, CYCLONEDX CBOM GATES, AND HERMETIC CI/CD PIPELINES
ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry
Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_007_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003 / 004 / 005 / 006 / 007)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_007_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp007_build")
TMP_HTML = BUILD_DIR / "whitepaper_007.html"
TMP_COVER_HTML = BUILD_DIR / "cover_007.html"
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
    (1, "Cover: Post-Quantum Software Supply Chain Security"),
    (2, "Executive Summary: Why Classical Code Signing Fails Long-Horizon Releases"),
    (3, "01 · Threat Model of Modern Software Delivery & Artifact Signing"),
    (4, "02 · NIST FIPS 204 (ML-DSA) & FIPS 205 (SLH-DSA) for Software Artifacts"),
    (5, "03 · Ephemeral OIDC Workload Identity & Keyless PQC Transparency Logs"),
    (6, "04 · Unified CycloneDX 1.6 SBOM + CBOM + VEX in Pull-Request Gates"),
    (7, "05 · Pre-Merge Buffer Agility (/cbom/agility) & Key Custody (/cbom/provenance)"),
    (8, "06 · OCI Container Manifests, COSE/JWS Payloads & Registry Sizing"),
    (9, "07 · Hermetic Build Sandboxes (bubblewrap) & Reproducible Verification"),
    (10, "08 · Air-Gapped Sovereign Mirrors & Offline SLH-DSA Root Ceremonies"),
    (11, "09 · Securing AI-Assisted Code Generation & Dependency Supply Chains"),
    (12, "10 · Tamper-Evident SLSA v1.0 Provenance & SHA-256 Audit Receipts"),
    (13, "11 · Regulatory Convergence: CNSA 2.0, EU CRA, NIST SSDF & India DPDP"),
    (14, "12 · How QuantZen Operationalizes PQC Software Supply Chain Security"),
    (15, "13 · 10-Step Supply Chain Checklist, Glossary & Primary References"),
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
  font-size: 8pt;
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
  line-height: 1.39;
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
  line-height: 1.39;
  color: #071B35;
  font-weight: 500;
}
.warn-box {
  background: #FFF9EE;
  border: 1px solid #F3D9A4;
  border-left: 3.5px solid #C67A00;
  border-radius: 8px;
  padding: 8px 11px;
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
ul.clean-list { margin: 4px 0 7px 0; padding-left: 16px; }
ul.clean-list li { margin-bottom: 4px; font-size: 9pt; line-height: 1.39; }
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
  font-size: 7pt;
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
  font-size: 7.7pt;
  line-height: 1.39;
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
  font-size: 26.5pt;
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
  max-width: 172mm;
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
  font-size: 8.75pt;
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
  font-size: 7.75pt;
  line-height: 1.3;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.25pt;
  line-height: 1.33;
}
ul.ref-list li { margin-bottom: 2px; color: #2B3B52; }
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
    <div class="hdr-right">Post-Quantum Software Supply Chain</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 007 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_architecture() -> str:
    return """
<svg viewBox="0 0 660 246" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-quantum software supply chain security architecture combining Verify CBOM gates, Route hermetic sandboxes, and Prove SLSA and ML-DSA provenance">
  <rect x="0" y="0" width="660" height="246" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="144" height="214" rx="10" fill="#071B35"/>
  <text x="86" y="42" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="10.2" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">SUPPLY CHAIN</text>
  <text x="86" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="26" y="72" width="120" height="33" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="86" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" font-weight="700" fill="#FFFFFF">6-Lang AST &amp; ELF</text>
  <text x="86" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#9BD9F2">CycloneDX 1.6 CBOM</text>
  <rect x="26" y="112" width="120" height="33" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="86" y="127" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" font-weight="700" fill="#FFFFFF">OIDC + ML-DSA-65</text>
  <text x="86" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#9BD9F2">Ephemeral Signing ID</text>
  <rect x="26" y="152" width="120" height="33" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="86" y="167" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.4" font-weight="700" fill="#FFFFFF">Bubblewrap Build</text>
  <text x="86" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#9BD9F2">Hermetic Sandbox</text>
  <rect x="26" y="192" width="120" height="28" rx="6" fill="#1262C5"/>
  <text x="86" y="209" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">SLH-DSA Root &amp; Audit</text>

  <rect x="174" y="16" width="148" height="214" rx="9" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="248" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#0E4D9C">1. VERIFY (PR Gate)</text>
  <rect x="186" y="50" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="248" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">SBOM + CBOM + VEX</text>
  <text x="248" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">AST + .jar / .so / .exe</text>
  <rect x="186" y="94" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="248" y="109" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Buffer Agility Check</text>
  <text x="248" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">/cbom/agility overflow scan</text>
  <rect x="186" y="138" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="248" y="153" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Key Custody &amp; PRNG</text>
  <text x="248" y="165" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">Block CWE-338 &amp; hardcoded PEM</text>
  <rect x="186" y="182" width="124" height="36" rx="6" fill="#EDF7FD" stroke="#9BD9F2"/>
  <text x="248" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#0E4D9C">AI-Patch Validation</text>
  <text x="248" y="210" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#243247">Deterministic policy gate</text>

  <line x1="322" y1="123" x2="340" y2="123" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="340,119 348,123 340,127" fill="#1262C5"/>

  <rect x="348" y="16" width="148" height="214" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="422" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#071B35">2. ROUTE (Hermetic)</text>
  <rect x="360" y="50" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="422" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">Bubblewrap Sandbox</text>
  <text x="422" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">Network-isolated build</text>
  <rect x="360" y="94" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="422" y="109" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">OIDC Ephemeral ID</text>
  <text x="422" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">Short-lived ML-DSA cert</text>
  <rect x="360" y="138" width="124" height="36" rx="6" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="422" y="153" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#071B35">OCI / Package Signing</text>
  <text x="422" y="165" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.3" fill="#4A5D78">ML-DSA-65 + COSE/JWS</text>
  <rect x="360" y="182" width="124" height="36" rx="6" fill="#071B35"/>
  <text x="422" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#8DE4FA">OpenSSL 3.5+ Self-Test</text>
  <text x="422" y="210" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#C9DCF2">Reproducible digest match</text>

  <line x1="496" y1="123" x2="514" y2="123" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="514,119 522,123 514,127" fill="#0E6942"/>

  <rect x="522" y="16" width="124" height="214" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="584" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10" font-weight="700" fill="#0E6942">3. PROVE (Audit)</text>
  <rect x="532" y="50" width="104" height="36" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="584" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#071B35">SLH-DSA Root</text>
  <text x="584" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#4A5D78">Offline release anchor</text>
  <rect x="532" y="94" width="104" height="36" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="584" y="109" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#071B35">SLSA v1.0 Ledger</text>
  <text x="584" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#4A5D78">Signed provenance</text>
  <rect x="532" y="138" width="104" height="36" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="584" y="153" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#071B35">SHA-256 Chain</text>
  <text x="584" y="165" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#4A5D78">Tamper-evident proof</text>
  <rect x="532" y="182" width="104" height="36" rx="6" fill="#0E6942"/>
  <text x="584" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" font-weight="700" fill="#FFFFFF">Admission Policy</text>
  <text x="584" y="210" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#DCFCE7">CNSA 2.0 / EU CRA</text>
</svg>
"""


def svg_supply_chain_threats() -> str:
    return """
<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-quantum and classical compromise vectors across developer commits, CI runners, registries, and long-lived deployments">
  <rect x="0" y="0" width="680" height="170" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="148" height="70" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="88" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#7A4600">Developer &amp; Dependencies</text>
  <text x="88" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#5A3908">Forged RSA/ECDSA commits,</text>
  <text x="88" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#5A3908">typosquatted packages, AI</text>
  <text x="88" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#9A5E00">weak-cipher PR drift</text>

  <line x1="162" y1="51" x2="184" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,47 192,51 184,55" fill="#1262C5"/>

  <rect x="192" y="16" width="148" height="70" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="266" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#991B1B">Shared CI/CD Runners</text>
  <text x="266" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#7F1D1D">Long-lived static signing</text>
  <text x="266" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#7F1D1D">keys in env vars + network</text>
  <text x="266" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#991B1B">egress during build</text>

  <line x1="340" y1="51" x2="362" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="362,47 370,51 362,55" fill="#1262C5"/>

  <rect x="370" y="16" width="148" height="70" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="444" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">Artifact &amp; OCI Registries</text>
  <text x="444" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">Classical signatures valid</text>
  <text x="444" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">for 10+ yr firmware/OS</text>
  <text x="444" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#0E4D9C">Quantum Forgery Window</text>

  <line x1="518" y1="51" x2="540" y2="51" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="540,47 548,51 540,55" fill="#1262C5"/>

  <rect x="548" y="16" width="118" height="70" rx="8" fill="#071B35"/>
  <text x="607" y="38" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">Production Fleet</text>
  <text x="607" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">Fixed 4 KB verify</text>
  <text x="607" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">buffers + unverified</text>
  <text x="607" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#6BE2F7">runtime binaries</text>

  <rect x="14" y="98" width="652" height="56" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="117" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">Quantum-Resilient Supply Chain Controls (Verify -> Route -> Prove)</text>
  <text x="106" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">PR CBOM + /cbom/agility</text>
  <text x="272" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Bubblewrap + OIDC SVID</text>
  <text x="444" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">ML-DSA-65 + SLH-DSA Root</text>
  <text x="594" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">SLSA + SHA-256 Chain</text>
</svg>
"""


def svg_oidc_transparency() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ephemeral OIDC build identity issuing short-lived ML-DSA-65 certificates recorded in a hash-chained transparency log">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. CI/CD Build Runner</text>
  <text x="87" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">Hermetic job requests</text>
  <text x="87" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">signed OIDC identity</text>
  <text x="87" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">token (repo + SHA + ref)</text>
  <rect x="26" y="102" width="122" height="22" rx="4" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="87" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#1262C5">0 Static Signing Keys</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#8DE4FA">2. Ephemeral PQC CA</text>
  <text x="266" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">Verifies OIDC claims,</text>
  <text x="266" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">mints 10-min X.509 cert</text>
  <text x="266" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">with ML-DSA-65 pubkey</text>
  <rect x="202" y="102" width="128" height="22" rx="4" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="266" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#6BE2F7">SLH-DSA Root Chained</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="144" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="444" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Artifact Signing</text>
  <text x="444" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">Signs OCI digest, binary</text>
  <text x="444" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">bundle &amp; CycloneDX 1.6</text>
  <text x="444" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">CBOM; wipes RAM key</text>
  <rect x="384" y="102" width="120" height="22" rx="4" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="444" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#0E4D9C">3,309B ML-DSA-65 Sig</text>

  <line x1="516" y1="78" x2="538" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="538,74 546,78 538,82" fill="#0E6942"/>

  <rect x="546" y="20" width="120" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="606" y="42" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0E6942">4. Transparency Log</text>
  <text x="606" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">Append-only SHA-256</text>
  <text x="606" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">Merkle tree + signed</text>
  <text x="606" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">timestamp proof</text>
  <rect x="556" y="102" width="100" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="606" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#0E6942">Offline Verifiable</text>
</svg>
"""


def svg_cbom_pr_gate() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pull request CI gate fusing 6-language AST parsing, binary inspection, buffer agility checks, and CycloneDX 1.6 CBOM generation">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="144" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="86" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Pull Request Commit</text>
  <text x="86" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">6-Lang Source + Lockfiles</text>
  <text x="86" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">+ Compiled .jar/.so/.exe</text>
  <text x="86" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">+ Container Layers</text>
  <rect x="26" y="102" width="120" height="22" rx="4" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="86" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#1262C5">Deterministic Trigger</text>

  <line x1="158" y1="78" x2="180" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="180,74 188,78 180,82" fill="#1262C5"/>

  <rect x="188" y="20" width="160" height="116" rx="8" fill="#071B35"/>
  <text x="268" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#8DE4FA">QuantZen Verify Gate</text>
  <text x="268" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">Tree-sitter AST (6 langs)</text>
  <text x="268" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">/cbom/agility Buffer Scan</text>
  <text x="268" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">/cbom/provenance CWE-338</text>
  <rect x="200" y="102" width="136" height="22" rx="4" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="268" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#6BE2F7">Zero Secret Printing</text>

  <line x1="348" y1="78" x2="370" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="370,74 378,78 370,82" fill="#1262C5"/>

  <rect x="378" y="20" width="144" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="450" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">Policy Decision</text>
  <text x="450" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">Block new MD5 / SHA-1 /</text>
  <text x="450" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">hardcoded keys / undersized</text>
  <text x="450" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">char[] signature buffers</text>
  <rect x="390" y="102" width="120" height="22" rx="4" fill="#FFF4DF" stroke="#E5B96D"/>
  <text x="450" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#8A5300">Fail-Closed PR Check</text>

  <line x1="522" y1="78" x2="544" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="544,74 552,78 544,82" fill="#0E6942"/>

  <rect x="552" y="20" width="114" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="609" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0E6942">Signed Artifacts</text>
  <text x="609" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">CycloneDX 1.6 JSON</text>
  <text x="609" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">SBOM + CBOM + VEX</text>
  <text x="609" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">attached to OCI tag</text>
  <rect x="562" y="102" width="94" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="609" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#0E6942">ML-DSA Attested</text>
</svg>
"""


def svg_oci_registry_sizing() -> str:
    return """
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OCI container registry layout separating immutable image layers from ML-DSA-65 referrers and CycloneDX CBOM attachments">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="212" height="124" rx="9" fill="#071B35"/>
  <text x="120" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">OCI Image Index &amp; Layers</text>
  <rect x="28" y="51" width="184" height="34" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="120" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">Immutable SHA-256 Digest</text>
  <text x="120" y="78" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#9BD9F2">sha256:9f84...c21a (multi-arch)</text>
  <rect x="28" y="93" width="184" height="34" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="120" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">Application &amp; Runtime Layers</text>
  <text x="120" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#C9DCF2">Unchanged binary footprint</text>

  <line x1="226" y1="68" x2="262" y2="48" stroke="#1262C5" stroke-width="1.6"/>
  <line x1="226" y1="78" x2="262" y2="108" stroke="#0E6942" stroke-width="1.6"/>

  <rect x="262" y="16" width="204" height="58" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="364" y="35" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.9" font-weight="700" fill="#071B35">OCI Referrer: ML-DSA-65 Sig</text>
  <text x="364" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#243247">COSE/JWS payload: 1,952B pk +</text>
  <text x="364" y="62" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#243247">3,309B sig (~6.8 KB total JSON)</text>

  <rect x="262" y="82" width="204" height="58" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="364" y="101" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.9" font-weight="700" fill="#071B35">OCI Referrer: CBOM + SLSA</text>
  <text x="364" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">CycloneDX 1.6 CBOM + SBOM +</text>
  <text x="364" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">SLSA v1.0 provenance (gzipped)</text>

  <line x1="466" y1="45" x2="496" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <line x1="466" y1="111" x2="496" y2="78" stroke="#0E6942" stroke-width="1.6"/>

  <rect x="496" y="16" width="170" height="124" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="581" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">Cluster Admission</text>
  <text x="581" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">1. Fetch tiny 7 KB sig</text>
  <text x="581" y="73" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">2. Verify ML-DSA-65 chain</text>
  <text x="581" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">3. Check CBOM policy</text>
  <rect x="510" y="103" width="142" height="24" rx="4" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="581" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" font-weight="700" fill="#0E6942">&lt;15 ms Cache Verify</text>
</svg>
"""


def svg_hermetic_sandbox() -> str:
    return """
<svg viewBox="0 0 680 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-stage hermetic bubblewrap sandbox pipeline verifying PQC migration diffs and reproducible artifact hashes">
  <rect x="0" y="0" width="680" height="152" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. Input Pinning</text>
  <text x="87" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">Read-only source tree,</text>
  <text x="87" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">locked dependency cache,</text>
  <text x="87" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#354760">fixed SOURCE_DATE_EPOCH</text>
  <text x="87" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#1262C5">Zero Dynamic Fetches</text>

  <line x1="160" y1="75" x2="182" y2="75" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,71 190,75 182,79" fill="#1262C5"/>

  <rect x="190" y="18" width="152" height="114" rx="8" fill="#071B35"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#8DE4FA">2. Bubblewrap Build</text>
  <text x="266" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">Linux --unshare-all,</text>
  <text x="266" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">dropped net namespace,</text>
  <text x="266" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#E2EEF9">clean ephemeral tmpfs</text>
  <text x="266" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#6BE2F7">Fail-Closed Isolation</text>

  <line x1="342" y1="75" x2="364" y2="75" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,71 372,75 364,79" fill="#1262C5"/>

  <rect x="372" y="18" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Crypto Self-Tests</text>
  <text x="446" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">/code-simulate diff test,</text>
  <text x="446" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#243247">&amp; ML-DSA-65 roundtrip</text>
  <text x="446" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#0E4D9C">Reproducible Digest</text>

  <line x1="520" y1="75" x2="542" y2="75" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,71 550,75 542,79" fill="#0E6942"/>

  <rect x="550" y="18" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#0E6942">4. Signed Release</text>
  <text x="608" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">Emit SLSA provenance,</text>
  <text x="608" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">CBOM + ML-DSA sig,</text>
  <text x="608" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#1E2D44">human release sign-off</text>
  <text x="608" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.2" fill="#0E6942">Zero Unpinned Code</text>
</svg>
"""


def svg_audit_chain() -> str:
    return """
<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hash-chained SLSA v1.0 provenance and SHA-256 audit ledger anchored by periodic SLH-DSA root checkpoints">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="150" height="106" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="89" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Event N-1: PR Verify</text>
  <text x="89" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">AST + CBOM + /cbom/agility</text>
  <text x="89" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#354760">pass with 0 weak PRNGs</text>
  <rect x="24" y="88" width="130" height="24" rx="4" fill="#FFFFFF" stroke="#D7E3F1"/>
  <text x="89" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#1262C5">H_prev: sha256(a4f1...)</text>

  <line x1="164" y1="73" x2="188" y2="73" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="188,69 196,73 188,77" fill="#1262C5"/>

  <rect x="196" y="20" width="156" height="106" rx="8" fill="#071B35"/>
  <text x="274" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#8DE4FA">Event N: Hermetic Build</text>
  <text x="274" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#E2EEF9">Bubblewrap digest + SLSA</text>
  <text x="274" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#E2EEF9">v1.0 + OpenSSL 3.5+ pass</text>
  <rect x="206" y="88" width="136" height="24" rx="4" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="274" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#6BE2F7">H_n = sha256(H_prev || data)</text>

  <line x1="352" y1="73" x2="376" y2="73" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="376,69 384,73 376,77" fill="#1262C5"/>

  <rect x="384" y="20" width="148" height="106" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="458" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#071B35">Event N+1: Release Gate</text>
  <text x="458" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#243247">ML-DSA-65 OCI sign +</text>
  <text x="458" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.7" fill="#243247">human approval receipt</text>
  <rect x="394" y="88" width="128" height="24" rx="4" fill="#FFFFFF" stroke="#9BD9F2"/>
  <text x="458" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.1" fill="#0E4D9C">H_n+1 = sha256(H_n || sig)</text>

  <line x1="532" y1="73" x2="554" y2="73" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="554,69 562,73 554,77" fill="#0E6942"/>

  <rect x="562" y="20" width="104" height="106" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="614" y="41" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="8.8" font-weight="700" fill="#0E6942">PQC Checkpoint</text>
  <text x="614" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1E2D44">Offline SLH-DSA</text>
  <text x="614" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1E2D44">epoch anchor for</text>
  <text x="614" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#1E2D44">auditor replay</text>
  <rect x="570" y="96" width="88" height="20" rx="4" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="614" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="6.9" fill="#0E6942">Non-Repudiation</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 007</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates, and Hermetic CI/CD Pipelines</h1>
  <div class="cover-sub">ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains</div>
  <p class="cover-desc">
    Software publishers, DevSecOps teams, and critical infrastructure vendors rely on RSA-2048 and ECDSA code signatures whose trust horizons span 10 to 20 years across container registries, package ecosystems, and firmware updates. This 15-page architectural guide details how to modernize software delivery using NIST FIPS 204/205 signatures, CycloneDX 1.6 CBOM gates, hermetic bubblewrap sandboxes, and SHA-256 hash-chained provenance.
  </p>
  <div class="figure-wrap" style="margin:6px 0 7px 0;">
    {svg_cover_architecture()}
    <div class="fig-cap">Figure 1.1: End-to-end Verify, Route, and Prove architecture securing commits, hermetic CI/CD runners, OCI registries, and release provenance.</div>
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
      <div class="meta-val">Platform &amp; DevSecOps Leads, AppSec Architects, Release Engineers, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 11, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 007 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Classical Code Signing Fails Long-Horizon Software Supply Chains</h1>
  <div class="lead-bar">
    Unlike ephemeral TLS sessions that expire in seconds, software releases, container base images, root CA anchors, and signed firmware binaries carry cryptographic trust commitments lasting a decade or more, making software supply chains an immediate target for post-quantum modernization.
  </div>
  <p>
    Every enterprise build pipeline depends on asymmetric signatures: developers sign Git commits, CI runners sign Open Container Initiative (OCI) images and SLSA provenance statements, and package managers verify cryptographic trust roots before installing dependencies. Today, nearly all of these trust chains rely on RSA-2048, ECDSA P-256, or Ed25519 keys vulnerable to future cryptographically relevant quantum computers running Shor's algorithm.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a>
  </p>
  <p>
    Under NSA CNSA 2.0, software and firmware signing transitions enter acquisition enforcement starting January 1, 2027, while the European Union Cyber Resilience Act (EU CRA, full applicability December 11, 2027) and NIST IR 8547 establish strict vulnerability handling, SBOM/CBOM transparency, and post-quantum transition schedules.<a class="cite" href="#ref4">[4]</a><a class="cite" href="#ref10">[10]</a><a class="cite" href="#ref11">[11]</a> Treating code signing as a last-minute algorithm swap risks breaking CI runners, OCI registries, and verification buffers inside deployed software.
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Long-Lived Trust Anchors</div>
      <p>Package repository root keys and OS distribution anchors shipped today must remain unforgeable throughout 10-to-15-year support lifecycles.<a class="cite" href="#ref3">[3]</a></p>
    </div>
    <div class="card">
      <div class="card-title">2. Blind SBOMs Without CBOMs</div>
      <p>Conventional SBOMs list library versions while missing hardcoded keys, CWE-338 weak PRNGs, and undersized <code class="inline">char[]</code> verification buffers.<a class="cite" href="#ref7">[7]</a></p>
    </div>
    <div class="card">
      <div class="card-title">3. Ephemeral Build Identity</div>
      <p>Static private keys stored in CI secrets invite exfiltration; OIDC-bound short-lived ML-DSA certificates eliminate persistent runner keys.<a class="cite" href="#ref6">[6]</a></p>
    </div>
    <div class="card">
      <div class="card-title">4. Unverified AI Code Drift</div>
      <p>LLM coding assistants frequently reintroduce legacy SHA-1, ECB mode, or unpinned dependencies unless checked by deterministic PR gates.</p>
    </div>
  </div>
  <h2 class="sub">Architectural Blueprint: Verify &rarr; Route &rarr; Prove Across Delivery</h2>
  <ul class="clean-list">
    <li><strong>Verify:</strong> Generate unified CycloneDX 1.6 SBOM + CBOM + VEX inventories from 6-language Tree-sitter ASTs and compiled binaries, scoring fixed-buffer friction (<code class="inline">/cbom/agility</code>) and key custody (<code class="inline">/cbom/provenance</code>) on every pull request.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>Route:</strong> Execute builds and PQC migration diffs inside network-isolated <code class="inline">bubblewrap</code> sandboxes, mint ephemeral ML-DSA-65 signing credentials via OIDC, and anchor roots with stateless hash-based SLH-DSA.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a></li>
    <li><strong>Prove:</strong> Attach SLSA v1.0 provenance and SHA-256 hash-chained audit receipts to OCI referrers so downstream clusters verify every build step offline.<a class="cite" href="#ref5">[5]</a></li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Securing the software supply chain for the post-quantum era requires fusing cryptographic bill-of-materials gating, hermetic sandboxed builds, ephemeral ML-DSA release signing, and conservative SLH-DSA root anchors into one automated pipeline.</p>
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
  <div class="kicker">Section 01 &middot; Delivery Threat Surface</div>
  <h1 class="page-title">Threat Model of Modern Software Delivery &amp; Artifact Signing</h1>
  <p>
    Software supply chain compromise multiplies attacker leverage: subverting a single upstream package, CI/CD runner, or signing key cascades automatically across thousands of downstream builds and production clusters. In the post-quantum transition, both classical pipeline weaknesses and long-horizon cryptographic forgery risks must be addressed together.
  </p>
  <div class="figure-wrap">
    {svg_supply_chain_threats()}
    <div class="fig-cap">Figure 1.2: Exposure points across developer commits, shared CI/CD runners, artifact registries, and downstream production verification buffers.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Delivery Stage</th>
        <th style="width:39%;">Classical &amp; Quantum Compromise Vector</th>
        <th style="width:38%;">Post-Quantum Architectural Mitigation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Source &amp; PR Merges</strong></td>
        <td>Unsigned commits, AI-suggested deprecated algorithms (MD5, RSA-1024), or hardcoded PEM secrets entering repositories.</td>
        <td>Mandatory signed commits plus automated 6-language AST CBOM and <code class="inline">/cbom/provenance</code> PR blockers.</td>
      </tr>
      <tr>
        <td><strong>CI/CD Build Runners</strong></td>
        <td>Long-lived RSA/ECDSA signing keys leaked via poisoned build scripts, SSRF, or unisolated runner egress.</td>
        <td>Ephemeral OIDC workload identity inside fail-closed <code class="inline">bubblewrap</code> namespaces with zero outbound network.</td>
      </tr>
      <tr>
        <td><strong>Package &amp; OCI Registries</strong></td>
        <td>Forged classical signatures on long-lived base images, Helm charts, or firmware blobs once quantum cryptanalysis matures.</td>
        <td>Dual-layer signing using ML-DSA-65 for ephemeral releases anchored to offline SLH-DSA root certificates.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a></td>
      </tr>
      <tr>
        <td><strong>Client &amp; Admission Verifiers</strong></td>
        <td>Fixed 1 KB to 4 KB signature buffers truncating 3,309-byte ML-DSA-65 or 7,856-byte SLH-DSA payloads during updates.</td>
        <td>Pre-release <code class="inline">/cbom/agility</code> buffer sizing and OpenSSL 3.5+ roundtrip verification before rollout.</td>
      </tr>
      <tr>
        <td><strong>Third-Party Vendor Drops</strong></td>
        <td>Opaque compiled <code class="inline">.jar</code>, <code class="inline">.so</code>, and <code class="inline">.dll</code> binaries hiding unpatched OpenSSL forks or weak PRNGs (CWE-338).</td>
        <td>Offline binary CBOM inspection paired with signed CycloneDX 1.6 VEX and SLSA provenance checks.<a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref7">[7]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Architectural Caution</div>
    <p>Unlike encrypted network traffic, where Harvest Now Decrypt Later targets confidentiality, code signing threats target integrity across time: any device or air-gapped node shipped with an immutable RSA-2048 trust store remains permanently vulnerable to forged updates if the root anchor cannot be rotated before Shor-capable hardware arrives.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - ML-DSA & SLH-DSA FOR SOFTWARE ARTIFACTS
    pages.append(
        page_chrome(
            "SECTION 02 · FIPS 204 & 205 SIGNING",
            4,
            """
  <div class="kicker">Section 02 &middot; Algorithm Selection</div>
  <h1 class="page-title">NIST FIPS 204 (ML-DSA) &amp; FIPS 205 (SLH-DSA) for Software Artifacts</h1>
  <p>
    Software supply chains do not need a one-size-fits-all signature primitive. High-frequency CI/CD pipelines verify and sign thousands of container layers, SBOMs, and microservices per hour, where compact signatures and fast signing speed matter. Conversely, offline root certificate authorities and long-lived firmware release anchors prioritize conservative mathematical assumptions over byte size.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:19%;">Algorithm</th>
        <th style="width:18%;">Standard / Family</th>
        <th style="width:18%;">Public Key / Sig Size</th>
        <th style="width:45%;">Recommended Supply Chain Role</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ML-DSA-65</strong></td>
        <td>NIST FIPS 204<br/>Module-Lattice</td>
        <td class="num">1,952 B pk<br/>3,309 B sig</td>
        <td>Default workhorse for CI/CD ephemeral build certificates, OCI image digests, SLSA attestations, and CycloneDX CBOMs (Category 3 security).</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-87</strong></td>
        <td>NIST FIPS 204<br/>Module-Lattice</td>
        <td class="num">2,592 B pk<br/>4,627 B sig</td>
        <td>High-assurance software releases and CNSA 2.0 Category 5 targets across government, defence, and sovereign cloud control planes.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-SHA2-128s</strong></td>
        <td>NIST FIPS 205<br/>Stateless Hash</td>
        <td class="num">32 B pk<br/>7,856 B sig</td>
        <td>Conservative offline root CA certificates, package repository root metadata, and immutable release manifests relying strictly on hash security.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-SHA2-256f</strong></td>
        <td>NIST FIPS 205<br/>Stateless Hash</td>
        <td class="num">64 B pk<br/>49,856 B sig</td>
        <td>Specialized high-security offline manifest signing where maximum hash-only assurance justifies ~50 KB detached signatures.</td>
      </tr>
      <tr>
        <td><strong>LMS / XMSS</strong></td>
        <td>NIST SP 800-208<br/>Stateful Hash</td>
        <td class="num">~60 B pk<br/>~2.5 KB sig</td>
        <td>Bootloaders and constrained hardware roots requiring tiny verification footprints; avoid in distributed CI runners due to state-sync risk.</td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">Dual-Tier Trust Hierarchy: Hash-Based Roots + Lattice Workloads</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why SLH-DSA Anchors Roots</div>
      <p>Stateless hash-based signatures (FIPS 205) depend solely on collision and preimage resistance of SHA-2 or SHAKE, eliminating state-management bugs of LMS/XMSS and hedging against unexpected lattice cryptanalysis over 20-year root lifetimes.<a class="cite" href="#ref3">[3]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Why ML-DSA Powers CI/CD</div>
      <p>ML-DSA-65/87 signs and verifies in sub-millisecond software loops and produces 3.3 KB to 4.6 KB signatures that fit cleanly inside OCI referrers, JWS/COSE envelopes, and Kubernetes admission webhooks without stalling builds.<a class="cite" href="#ref2">[2]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Engineering Rule</div>
    <p>Never deploy stateful hash-based schemes (LMS/XMSS) on elastic, parallel CI/CD runners where snapshot cloning or retry logic can reuse a one-time leaf index and leak the private key; reserve stateful schemes for HSM-locked boot firmware and use stateless SLH-DSA or ML-DSA in CI/CD.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - EPHEMERAL OIDC & TRANSPARENCY LOGS
    pages.append(
        page_chrome(
            "SECTION 03 · EPHEMERAL IDENTITY",
            5,
            f"""
  <div class="kicker">Section 03 &middot; Keyless Build Identity</div>
  <h1 class="page-title">Ephemeral OIDC Workload Identity &amp; Keyless PQC Transparency Logs</h1>
  <p>
    Managing long-lived private signing keys across dozens of microservice repositories creates severe operational risk: keys leak through CI environment dumps, rotate inconsistently, and grant overly broad signing permissions. Modern keyless signing replaces static keys with short-lived certificates minted dynamically from cryptographically verifiable OpenID Connect (OIDC) workload claims.<a class="cite" href="#ref6">[6]</a>
  </p>
  <div class="figure-wrap">
    {svg_oidc_transparency()}
    <div class="fig-cap">Figure 1.3: Keyless PQC signing flow binding OIDC runner claims to a 10-minute ML-DSA-65 certificate and an immutable Merkle transparency log.</div>
  </div>
  <h2 class="sub">Four Hardening Rules for Post-Quantum Keyless Signing</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. PQC-Protected OIDC Token Exchange</div>
      <p>Protect runner-to-CA OIDC token exchanges with hybrid <code class="inline">X25519MLKEM768</code> TLS 1.3 so bearer assertions cannot be harvested or replayed across build enclaves.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a></p>
    </div>
    <div class="card">
      <div class="card-title">2. Strict Claim &amp; SPIFFE Pinning</div>
      <p>Bind ephemeral ML-DSA-65 certificates to exact repository URI, immutable Git commit SHA, workflow path, and SPIFFE workload SVID rather than mutable branch names.<a class="cite" href="#ref6">[6]</a></p>
    </div>
    <div class="card">
      <div class="card-title">3. Hash-Chained Inclusion Proofs</div>
      <p>Record each certificate and artifact signature in an append-only SHA-256 Merkle log signed by an offline SLH-DSA root so misissued certificates are publicly detectable.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Zero-Persistence Ephemeral Keys</div>
      <p>Generate the ML-DSA keypair inside locked runner RAM, sign the artifact bundle and CBOM, publish the signed inclusion receipt, and immediately zeroize memory.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Operational Benefit</div>
    <p>Combining 10-minute ephemeral ML-DSA-65 leaf certificates with an immutable transparency timestamp removes static key custody sprawl from developer laptops while giving auditors cryptographic proof of which exact workflow built every artifact.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - UNIFIED CYCLONEDX 1.6 PR GATES
    pages.append(
        page_chrome(
            "SECTION 04 · CYCLONEDX CBOM GATES",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Continuous PR Inventory</div>
  <h1 class="page-title">Unified CycloneDX 1.6 SBOM + CBOM + VEX in Pull-Request Gates</h1>
  <p>
    Traditional Software Bills of Materials (SBOMs) answer which open-source packages are bundled, but they stay silent on how cryptography is actually invoked inside source files, vendored SDKs, and compiled binaries. A unified CycloneDX 1.6 artifact fuses software components (SBOM), cryptographic assets (CBOM), and exploitability context (VEX) directly inside pull-request checks.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="figure-wrap">
    {svg_cbom_pr_gate()}
    <div class="fig-cap">Figure 1.4: Fail-closed pull-request pipeline uniting 6-language AST scanning, compiled binary analysis, and signed CycloneDX 1.6 export.</div>
  </div>
  <h2 class="sub">What Static Package Manifests Miss vs. Deep AST &amp; Binary CBOMs</h2>
  <ul class="clean-list">
    <li><strong>Six-Language Tree-sitter AST Coverage:</strong> Parsing <code class="inline">C/C++</code>, <code class="inline">Java</code>, <code class="inline">Kotlin</code>, <code class="inline">Go</code>, <code class="inline">Python</code>, and <code class="inline">JS/TS</code> syntax trees locates exact call sites for <code class="inline">EVP_PKEY_CTX_new_id</code>, <code class="inline">KeyPairGenerator.getInstance</code>, <code class="inline">crypto.createSign</code>, and custom wrappers even when package manifests look compliant.</li>
    <li><strong>Compiled Binary Inspection:</strong> Scanning <code class="inline">.jar</code>, <code class="inline">.war</code>, <code class="inline">.class</code>, <code class="inline">.so</code>, <code class="inline">.dll</code>, and <code class="inline">.exe</code> artifacts uncovers statically linked OpenSSL 1.1.1 primitives, legacy <code class="inline">SHA1withRSA</code> OIDs, and vendor SDK cryptography lacking source availability.</li>
    <li><strong>Transitive &amp; Lockfile Resolution:</strong> Correlating <code class="inline">package-lock.json</code>, <code class="inline">go.mod</code>, <code class="inline">pom.xml</code>, and Python lockfiles links every cryptographic primitive to its owning dependency and remediation owner.</li>
    <li><strong>Deterministic VEX Suppression:</strong> Recording verified non-exploitable contexts (such as MD5 used solely as a non-security cache key) prevents alert fatigue while keeping true HNDL and CNSA 2.0 violations blocking.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Pipeline Principle</div>
    <p>Generating CBOMs only once a year for compliance audits guarantees drift; embedding CycloneDX 1.6 CBOM diffs inside every pull request stops cryptographic regressions before bad primitives ever reach the main branch.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - BUFFER AGILITY & KEY CUSTODY
    pages.append(
        page_chrome(
            "SECTION 05 · BUFFER AGILITY & CUSTODY",
            7,
            """
  <div class="kicker">Section 05 &middot; Pre-Merge Safety</div>
  <h1 class="page-title">Pre-Merge Buffer Agility (<code class="inline">/cbom/agility</code>) &amp; Key Custody Provenance</h1>
  <p>
    Even when a team swaps classical ECDSA calls for ML-DSA-65 in a dependency upgrade, surrounding application and verification code frequently assumes classical 64-byte signatures or 32-byte keys. Without pre-merge agility checks, PQC migrations trigger silent truncation, memory corruption, or database insert failures in downstream update agents.
  </p>
  <div class="code-block"><span class="code-cm">/* BLOCKED BY /cbom/agility GATE: fixed buffer overflows under ML-DSA-65 (3,309 bytes) */</span>
<span class="code-kw">typedef struct</span> {
    <span class="code-ty">uint8_t</span> artifact_hash[<span class="code-num">32</span>];
    <span class="code-ty">uint8_t</span> signature[<span class="code-num">256</span>];   <span class="code-cm">/* FAIL: truncates ML-DSA-65 (3,309B) &amp; SLH-DSA (7,856B) */</span>
} manifest_sig_v1_t;

<span class="code-cm">/* PASSING CRYPTO-AGILE DESIGN: algorithm-tagged TLV + dynamic capacity bounds */</span>
<span class="code-kw">typedef struct</span> {
    <span class="code-ty">uint16_t</span> alg_id;          <span class="code-cm">/* 0x0902 = ML-DSA-65, 0x0905 = SLH-DSA-128s */</span>
    <span class="code-ty">uint32_t</span> sig_len;         <span class="code-cm">/* Runtime validated against EVP_PKEY_get_size() */</span>
    <span class="code-ty">uint8_t</span>  sig_buf[<span class="code-num">8192</span>];   <span class="code-cm">/* Sufficient for ML-DSA-65/87 and SLH-DSA-128s */</span>
} manifest_sig_v2_t;</div>
  <h2 class="sub">Four High-Priority PR Checks Before Enabling PQC Signing</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Fixed Buffer Friction (/cbom/agility)</div>
      <p>Flags fixed C/C++ <code class="inline">char[]</code> and <code class="inline">uint8_t[]</code> arrays, Java <code class="inline">ByteBuffer.allocate</code> caps, Node <code class="inline">Buffer.alloc</code> constants, and SQL <code class="inline">VARCHAR</code> signature columns below PQC thresholds.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Key Custody Provenance (/cbom/provenance)</div>
      <p>Classifies every signing and encryption secret as <code class="inline">HARDCODED_IN_CODE</code>, PEM artifact, config variable, or HSM/KMS-backed custody without ever logging raw secret values.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Weak PRNG Detection (CWE-338)</div>
      <p>Blocks non-cryptographic randomness (<code class="inline">rand()</code>, <code class="inline">Math.random()</code>, unseeded <code class="inline">random.Random</code>) anywhere near nonce, token, or key generation paths.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Constant-Time &amp; Algorithm Pinning</div>
      <p>Detects non-constant-time digest comparisons (<code class="inline">memcmp</code> vs. <code class="inline">CRYPTO_memcmp</code>) and enforces explicit <code class="inline">alg</code> / <code class="inline">kid</code> pinning to prevent downgrade confusion.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Engineering Takeaway</div>
    <p>Crypto-agility is verified at the boundary between cryptography and memory allocation: widening fixed buffers and enforcing HSM/OIDC custody in CI prevents PQC adoption from turning into runtime outages.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - OCI REGISTRIES & PAYLOAD SIZING
    pages.append(
        page_chrome(
            "SECTION 06 · OCI & REGISTRY SIZING",
            8,
            f"""
  <div class="kicker">Section 06 &middot; Registry &amp; Artifact Architecture</div>
  <h1 class="page-title">OCI Container Manifests, COSE/JWS Payloads &amp; Registry Sizing</h1>
  <p>
    Migrating container and package ecosystems to post-quantum signatures raises an immediate practical question: how do 3 KB to 8 KB signatures affect OCI registries, CDN caches, Kubernetes admission webhooks, and developer pull times? Storing PQC signatures and CBOMs as decoupled OCI Referrers keeps hot image layers untouched while preserving sub-20 ms verification.<a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="figure-wrap">
    {svg_oci_registry_sizing()}
    <div class="fig-cap">Figure 1.5: OCI Referrers model decoupling immutable multi-arch container layers from compact ML-DSA-65 signatures and CycloneDX 1.6 CBOM metadata.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Artifact Envelope</th>
        <th style="width:18%;">Classical ECDSA P-256</th>
        <th style="width:19%;">Hybrid / ML-DSA-65</th>
        <th style="width:39%;">Registry &amp; Admission Engineering Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>COSE Sign1 (Binary)</strong></td>
        <td class="num">~140 B</td>
        <td class="num">~3,420 B</td>
        <td>Minimal binary overhead; ideal for firmware manifests, edge OTA packages, and bandwidth-constrained mirrors.</td>
      </tr>
      <tr>
        <td><strong>JWS / OCI Signature JSON</strong></td>
        <td class="num">~1.1 KB</td>
        <td class="num">~6.8 KB</td>
        <td>Fits comfortably inside standard OCI Referrer descriptors and HTTP/2 headers without altering registry MTU settings.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA-128s Root Bundle</strong></td>
        <td class="num">~1.4 KB</td>
        <td class="num">~9.8 KB</td>
        <td>Cached once per cluster or mirror epoch; never downloaded per container pull when chained to short-lived ML-DSA certs.</td>
      </tr>
      <tr>
        <td><strong>CycloneDX 1.6 CBOM + SLSA</strong></td>
        <td class="num">15-60 KB (gz)</td>
        <td class="num">18-65 KB (gz)</td>
        <td>Gzipped OCI attachment fetched asynchronously by security policy engines; does not block container runtime image pulls.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Scaling Insight</div>
    <p>Across typical 100 MB to 800 MB container images, a 6.8 KB ML-DSA-65 OCI signature adds less than 0.007% storage overhead while delivering quantum-resistant integrity verification across every cluster admission gate.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - HERMETIC BUILD SANDBOXES
    pages.append(
        page_chrome(
            "SECTION 07 · HERMETIC SANDBOXES",
            9,
            f"""
  <div class="kicker">Section 07 &middot; Isolated Build Execution</div>
  <h1 class="page-title">Hermetic Build Sandboxes (<code class="inline">bubblewrap</code>) &amp; Reproducible Verification</h1>
  <p>
    Even the strongest ML-DSA signature is meaningless if the build environment itself was tampered with before signing. If a malicious dependency install script reaches out over the internet during compilation, alters compiler flags, or modifies generated bytecode in memory, the CI runner will faithfully sign a compromised binary.
  </p>
  <div class="figure-wrap">
    {svg_hermetic_sandbox()}
    <div class="fig-cap">Figure 1.6: Fail-closed Linux bubblewrap build and PQC migration sandbox isolating inputs, disabling network egress, and verifying reproducible digests.</div>
  </div>
  <h2 class="sub">Enforcing Fail-Closed Build &amp; Migration Verification</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Namespace &amp; Network Isolation</div>
      <p>Running build and migration workers inside Linux <code class="inline">bubblewrap</code> (<code class="inline">--unshare-all</code>) with a read-only source mount and no network namespace eliminates build-time C2 callbacks and unpinned fetches.</p>
    </div>
    <div class="card">
      <div class="card-title">Deterministic Reproducibility</div>
      <p>Pinning compiler toolchains, lockfile SHA-256 hashes, and <code class="inline">SOURCE_DATE_EPOCH</code> enables independent rebuild nodes to verify identical artifact digests before signing.<a class="cite" href="#ref5">[5]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Live Diff Simulation (/code-simulate)</div>
      <p>Before proposing any PQC upgrade PR, candidate patches execute inside the sandbox against full unit and integration test suites to prove zero functional regression.</p>
    </div>
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ Crypto Self-Tests</div>
      <p>Sandboxed regression runs execute live <code class="inline">ML-KEM-768</code> key-encapsulation and <code class="inline">ML-DSA-65</code> sign/verify roundtrips against target OpenSSL 3.5+ providers before merge.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Trust Boundary Rule</div>
    <p>Never grant signing privileges to a build step that still holds outbound internet access; separate dependency retrieval (verified against pinned SHA-256 digests) from hermetic compilation and OIDC signing.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - AIR-GAPPED SOVEREIGN MIRRORS
    pages.append(
        page_chrome(
            "SECTION 08 · AIR-GAPPED MIRRORS",
            10,
            """
  <div class="kicker">Section 08 &middot; Sovereign &amp; Regulated Enclaves</div>
  <h1 class="page-title">Air-Gapped Sovereign Mirrors &amp; Offline SLH-DSA Root Ceremonies</h1>
  <p>
    Defence networks, core banking zones, energy grid operators, and national sovereign clouds frequently prohibit CI/CD runners from reaching public package registries or external SaaS transparency logs. In these enclaves, post-quantum supply chain security must run completely offline while preserving strict cryptographic chain-of-custody across physical or unidirectional data diodes.
  </p>
  <h2 class="sub">Four-Stage Air-Gapped Artifact Ingestion Architecture</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Quarantine Staging Zone</div>
      <p>Upstream OS packages, Python wheels, container images, and vendor <code class="inline">.jar/.so</code> archives enter a dedicated DMZ staging server where full binary CBOM + SBOM + malware scans run offline.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Offline SLH-DSA Root Ceremony</div>
      <p>An air-gapped hardware token or HSM holds the organization's SLH-DSA root key, signing mirror-promotion manifests and intermediate ML-DSA-87 signing certificates on a scheduled cadence.<a class="cite" href="#ref3">[3]</a></p>
    </div>
    <div class="card">
      <div class="card-title">3. Local Registry &amp; Rekor Mirror</div>
      <p>Approved artifacts, CycloneDX 1.6 CBOMs, and SLSA provenance bundles sync into an internal OCI registry and private transparency ledger verified solely against local trust roots.<a class="cite" href="#ref5">[5]</a></p>
    </div>
    <div class="card">
      <div class="card-title">4. Zero Outbound Telemetry</div>
      <p>Local AST, binary, and buffer-agility engines operate entirely inside the private perimeter, exporting only signed compliance evidence packs without leaking proprietary source code.</p>
    </div>
  </div>
  <h2 class="sub">Handling Legacy Vendor Binaries Inside Sovereign Enclaves</h2>
  <p>
    When third-party core banking or industrial vendors deliver closed-source binaries signed only with RSA-2048, sovereign operators should not blindly re-sign them as first-party PQC builds. Instead, wrap incoming drops with a counter-signature envelope: record the vendor's original digest, attach the offline binary CBOM inspection result, and countersign the verified intake bundle with an internal ML-DSA-87 ingestion key.
  </p>
  <div class="takeaway">
    <div class="takeaway-lbl">Sovereign Guarantee</div>
    <p>Air-gapped organizations achieve full post-quantum provenance by pairing offline SLH-DSA root ceremonies with local binary CBOM quarantine gates, ensuring every internal mirror pull is cryptographically accountable.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - SECURING AI-ASSISTED CODE & DEPENDENCIES
    pages.append(
        page_chrome(
            "SECTION 09 · AI CODE & DEPENDENCY SECURITY",
            11,
            """
  <div class="kicker">Section 09 &middot; Securing AI-Driven Delivery</div>
  <h1 class="page-title">Securing AI-Assisted Code Generation &amp; Dependency Supply Chains</h1>
  <p>
    Engineering organizations increasingly rely on AI coding assistants and autonomous migration agents to write boilerplate services, upgrade dependencies, and author cryptographic glue code. Without deterministic guardrails, LLM-generated pull requests frequently copy deprecated cryptographic idioms from legacy training corpora or hallucinate nonexistent package names (slopsquatting).<a class="cite" href="#ref12">[12]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Blocking Hallucinated Dependencies</div>
      <p>Pin every package manager to private verified mirrors and verify lockfile SHA-256 digests before hermetic sandbox execution, neutralizing AI-invented typosquatted packages.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Catching Legacy Crypto Regressions</div>
      <p>Run 6-language Tree-sitter AST checks on every AI-authored commit to reject <code class="inline">AES/ECB</code>, <code class="inline">SHA-1</code>, <code class="inline">RSA-1024</code>, <code class="inline">CWE-338</code> weak PRNGs, and unpadded signing calls.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Human-in-the-Loop PQC Diffs</div>
      <p>Require autonomous migration agents to stage PQC code updates inside <code class="inline">bubblewrap</code> via <code class="inline">/code-simulate</code>, presenting passing test logs before human PR merge approval.</p>
    </div>
    <div class="card">
      <div class="card-title">4. SSRF-Safe Continuous Red Testing</div>
      <p>Pair CI verification with SSRF-hardened Red Agents that probe staging APIs for TLS downgrade, JWT <code class="inline">alg:none</code> confusion, and missing <code class="inline">X25519MLKEM768</code> negotiation while blocking RFC 1918 pivots.</p>
    </div>
  </div>
  <div class="warn-box">
    <div class="warn-lbl">AI Security Boundary</div>
    <p>Never allow an AI coding or DevOps agent direct access to production HSMs, long-lived OIDC signing tokens, or unreviewed merge rights. Agents propose deterministic patches inside sandboxed branches; cryptographic signing occurs only after deterministic policy gates and human approval pass.</p>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Governance Principle</div>
    <p>Deterministic CBOM, buffer-agility, and hermetic sandbox gates turn AI-assisted engineering from a supply chain liability into an audited accelerator for post-quantum code modernization.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - TAMPER-EVIDENT SLSA PROVENANCE & SHA-256 AUDIT TRAILS
    pages.append(
        page_chrome(
            "SECTION 10 · SLSA & AUDIT CHAINS",
            12,
            f"""
  <div class="kicker">Section 10 &middot; Non-Repudiation Evidence</div>
  <h1 class="page-title">Tamper-Evident SLSA v1.0 Provenance &amp; SHA-256 Audit Receipts</h1>
  <p>
    Regulatory examiners and enterprise customers increasingly demand proof not only that a binary is signed, but that every verification, build, and approval gate occurred in the declared sequence without retroactive log tampering. Linking SLSA v1.0 provenance predicates into a SHA-256 hash-chained audit ledger with periodic SLH-DSA checkpoints delivers end-to-end non-repudiation.<a class="cite" href="#ref5">[5]</a>
  </p>
  <div class="figure-wrap">
    {svg_audit_chain()}
    <div class="fig-cap">Figure 1.7: Append-only SHA-256 hash-chained pipeline ledger linking PR CBOM verification, hermetic sandbox builds, and ML-DSA/SLH-DSA signatures.</div>
  </div>
  <h2 class="sub">Minimum Verifiable Fields in a Post-Quantum Provenance Receipt</h2>
  <ul class="clean-list">
    <li><strong>Subject Digest &amp; Builder Identity:</strong> Exact SHA-256/SHA-512 artifact digest paired with the OIDC/SPIFFE builder URI, Git commit hash, and hermetic <code class="inline">bubblewrap</code> policy profile.<a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref6">[6]</a></li>
    <li><strong>Linked CycloneDX 1.6 CBOM Digest:</strong> Cryptographic hash of the build-time SBOM + CBOM + VEX bundle proving zero unwaived <code class="inline">CWE-338</code>, hardcoded secret, or fixed-buffer failures.<a class="cite" href="#ref7">[7]</a></li>
    <li><strong>OpenSSL 3.5+ Self-Test Attestation:</strong> Recorded pass receipt for <code class="inline">ML-KEM-768</code> and <code class="inline">ML-DSA-65</code> roundtrip verification inside the release build environment.</li>
    <li><strong>Chained Audit Link &amp; PQC Signature:</strong> <code class="inline">prev_hash</code> pointer linking to the prior pipeline event plus an ML-DSA-65 attestation countersigned at epoch boundaries by an offline SLH-DSA root.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Audit Readiness</div>
    <p>Hash-chained provenance transforms release compliance from manual screenshot collection into an automated, cryptographically verifiable ledger exported on demand for auditors and downstream buyers.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - REGULATORY CONVERGENCE
    pages.append(
        page_chrome(
            "SECTION 11 · GLOBAL MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; Regulatory &amp; Standards Alignment</div>
  <h1 class="page-title">Global Mandate Convergence: CNSA 2.0, EU CRA, NIST SSDF &amp; India DPDP</h1>
  <p>
    Software publishers and critical infrastructure suppliers face overlapping global deadlines across North America, Europe, and India. Designing one unified CycloneDX 1.6 CBOM, SLSA v1.0 provenance, and PQC signing pipeline satisfies multiple regulatory regimes simultaneously without duplicating engineering effort.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">Framework / Mandate</th>
        <th style="width:17%;">Key Milestone</th>
        <th style="width:60%;">Software Supply Chain &amp; PQC Engineering Requirement</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NSA CNSA 2.0</strong><br/><span class="pill-sm pill-navy">United States</span></td>
        <td class="num">Jan 1, 2027<br/>(Software Gate)</td>
        <td>Mandates transition to quantum-resistant software and firmware signing (LMS/XMSS or ML-DSA/SLH-DSA alignment) for National Security Systems acquisition and full enforcement through 2030.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>EU Cyber Resilience Act</strong><br/><span class="pill-sm pill-blue">European Union</span></td>
        <td class="num">Dec 11, 2027<br/>(Full Rules)</td>
        <td>Requires products with digital elements to ship SBOMs, enforce cryptographic security-by-design, eliminate known exploitable weaknesses, and deliver authenticated updates.<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547 &amp; SSDF</strong><br/><span class="pill-sm pill-cyan">US / Global</span></td>
        <td class="num">2030 / 2031<br/>Transition</td>
        <td>Deprecates classical RSA/ECC after 2030 (2031 for signatures) while NIST SP 800-218 (SSDF) mandates artifact provenance, build isolation, and vulnerability gating.<a class="cite" href="#ref4">[4]</a></td>
      </tr>
      <tr>
        <td><strong>India DPDP Rules &amp; RBI</strong><br/><span class="pill-sm pill-green">India</span></td>
        <td class="num">May 13, 2027<br/>(DPDP Rules)</td>
        <td>Enforces reasonable security safeguards (encryption, key hygiene, breach accountability) alongside RBI Q-SAFE cryptographic readiness and CERT-In 180-day forensic log retention.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Single-Pipeline Compliance Mapping</div>
      <p>Every PR CBOM diff, hermetic <code class="inline">bubblewrap</code> build log, and ML-DSA provenance receipt maps directly to control families across CNSA 2.0, EU CRA, NIST SSDF, and India DPDP.</p>
    </div>
    <div class="card">
      <div class="card-title">Evidence vs. Formal Certification</div>
      <p>QuantZen supplies verifiable engineering evidence packs and audit trails; formal statutory conformity assessments or third-party certifications remain the role of accredited assessors.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Strategic Advantage</div>
    <p>Building PQC artifact signing and CBOM gates into CI/CD before January and December 2027 compliance gates turns regulatory mandates into an automated engineering baseline rather than an emergency retrofit.</p>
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
  <h1 class="page-title">How QuantZen Operationalizes PQC Software Supply Chain Security</h1>
  <p>
    QuantZen&trade;, developed by QuantNexus Technology Private Limited, delivers a local-first, perimeter-safe platform uniting cryptographic discovery, sandboxed PQC migration verification, and hash-chained compliance evidence across code repositories, build pipelines, cloud infrastructure, and air-gapped sovereign enclaves.
  </p>
  <div class="grid-2">
    <div class="card" style="border-color:#13BCE5; background:#F1FAFD;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:4px;">
        <li><strong>6-Language AST &amp; Binary CBOM:</strong> Tree-sitter parsing across C/C++, Java, Kotlin, Go, Python, JS/TS plus offline <code class="inline">.jar/.war/.so/.dll/.exe</code> inspection exporting CycloneDX 1.6 CBOMs.<a class="cite" href="#ref7">[7]</a></li>
        <li><strong>Pre-Merge Agility &amp; Custody Gates:</strong> <code class="inline">/cbom/agility</code> fixed-buffer overflow scoring and <code class="inline">/cbom/provenance</code> hardcoded key &amp; CWE-338 PRNG detection without printing secrets.</li>
        <li><strong>Hermetic Bubblewrap &amp; OpenSSL 3.5+:</strong> Fail-closed <code class="inline">/code-simulate</code> diff execution, regression testing, and live <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> self-tests.</li>
        <li><strong>Cloud, eBPF, Qiskit &amp; Red Agent:</strong> Read-only 11-service AWS posture, Linux eBPF <code class="inline">libssl</code> telemetry, Gidney-Ekera resource ranking, SSRF-safe Red Agent, and SHA-256 audit chains.</li>
      </ul>
    </div>
    <div class="card-white" style="border-color:#E5B96D; background:#FFFCF5;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Supply Chain Extensions</div>
      <ul class="clean-list" style="margin-top:4px;">
        <li><strong>OCI &amp; CI Signing Connectors (2027):</strong> Native GitHub Actions, GitLab CI, and OCI Referrer adapters emitting ML-DSA-65 signatures paired with SLSA v1.0 provenance.</li>
        <li><strong>Partner Device Route v1 (2027):</strong> Pilot-triggered RTOS/ELF RAM, flash, and 128-byte MTU sizing mapping constrained firmware builds to partner PQC libraries.</li>
        <li><strong>Multi-Tenant SI Workbench (2028):</strong> White-label governance plane enabling system integrators to manage multi-enterprise PQC delivery pipelines.</li>
        <li><strong>Supplier Attestation Portal (2029):</strong> Two-sided cryptographic readiness exchange verifying upstream vendor CBOM and VEX attestations.</li>
      </ul>
    </div>
  </div>
  <h2 class="sub">Deploying Inside Private &amp; Air-Gapped Build Pipelines</h2>
  <p>
    Because QuantZen runs locally inside customer-controlled virtual machines, Kubernetes clusters, or air-gapped sovereign build enclaves, proprietary source code, internal dependencies, and signing metadata never leave the client perimeter. Every run produces machine-readable CycloneDX 1.6 JSON alongside executive and auditor-ready SHA-256 evidence packs.
  </p>
  <div class="takeaway">
    <div class="takeaway-lbl">Summary Value</div>
    <p>QuantZen bridges the critical gap between static SBOM scanners and production cryptography by verifying buffer agility, testing PQC patches in hermetic sandboxes, and anchoring tamper-evident audit receipts across the software lifecycle.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("1. Generate Unified SBOM + CBOM", "Scan 6-language source ASTs and compiled binaries into CycloneDX 1.6 on every pull request."),
        ("2. Gate Fixed-Buffer Overflows", "Run /cbom/agility checks to widen C/Java/SQL buffers before ML-DSA or SLH-DSA rollout."),
        ("3. Block CWE-338 & Static Secrets", "Enforce /cbom/provenance PR rules rejecting weak PRNGs and hardcoded PEM keys."),
        ("4. Replace Static CI Signing Keys", "Adopt ephemeral OIDC workload certificates bound to immutable Git commit SHAs and SPIFFE IDs."),
        ("5. Adopt Dual-Tier PQC Signing", "Use ML-DSA-65 for high-velocity OCI/CI builds and offline SLH-DSA for long-lived root anchors."),
        ("6. Isolate Builds in Bubblewrap", "Execute compilation and /code-simulate migration diffs inside network-disabled sandboxes."),
        ("7. Decouple OCI Referrers", "Attach compact 6.8 KB ML-DSA-65 signatures and gzipped CBOMs as OCI Referrer artifacts."),
        ("8. Verify OpenSSL 3.5+ Roundtrips", "Run automated ML-KEM-768 and ML-DSA-65 self-tests as mandatory release gate checks."),
        ("9. Secure Air-Gapped Mirrors", "Quarantine vendor binaries with offline CBOM scans and internal SLH-DSA counter-signatures."),
        ("10. Export SHA-256 Audit Chains", "Bind SLSA v1.0 provenance and CBOM digests into hash-chained receipts for CNSA 2.0 / EU CRA."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t.split(". ", 1)[1]}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("ML-DSA (FIPS 204):", "NIST module-lattice digital signature standard suited for fast CI/CD, container, and API signing."),
        ("SLH-DSA (FIPS 205):", "NIST stateless hash-based signature standard ideal for long-lived offline roots and release anchors."),
        ("SLSA v1.0:", "Supply-chain Levels for Software Artifacts framework defining tamper-resistant build provenance."),
        ("OCI Referrers:", "Standard registry mechanism attaching signatures, SBOMs, and CBOMs without altering image digests."),
        ("Hermetic Sandbox:", "Network-isolated build container (e.g., bubblewrap --unshare-all) blocking unpinned external fetches."),
        ("CycloneDX CBOM:", "Machine-readable Cryptographic Bill of Materials inventorying algorithms, keys, certs, and agility risks."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "NIST IR 8547 & SP 800-218 (SSDF): Transition to PQC & Secure Software Development Framework", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
        ("[5]", "OpenSSF SLSA v1.0: Supply-chain Levels for Software Artifacts Specification", "https://slsa.dev/spec/v1.0/"),
        ("[6]", "CNCF SPIFFE & Sigstore: Ephemeral Workload Identity and Keyless Transparency Architecture", "https://spiffe.io/docs/latest/spiffe-about/overview/"),
        ("[7]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM & VEX)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[8]", "OCI Distribution Specification v1.1 (Referrers API) & IETF COSE / JWS Standards", "https://github.com/opencontainers/distribution-spec"),
        ("[9]", "IETF RFC 8446 & Hybrid Post-Quantum Key Exchange in TLS 1.3 (X25519MLKEM768)", "https://datatracker.ietf.org/doc/html/rfc8446"),
        ("[10]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Software & Firmware Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[11]", "Regulation (EU) 2024/2847: European Union Cyber Resilience Act (EU CRA, EUR-Lex)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
        ("[12]", "OWASP Top 10 for Large Language Model & Generative AI Applications (Supply Chain Risks)", "https://genai.owasp.org/llm-top-10/"),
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
  <h1 class="page-title" style="font-size:17pt; margin-bottom:5px;">10-Step Post-Quantum Software Supply Chain Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:5px 0 3px 0; font-size:10pt;">PQC Supply Chain &amp; Provenance Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:5px 0 3px 0; font-size:10pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:5px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:5.5px 9px; font-size:7.2pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 007 (December 11, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance">quantzenpqc.com/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum Software Supply Chain Security | QuantZen Whitepaper 007</title>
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
.tag-dark {{ background: #071B35; color: #FFFFFF; font-size: 16.5px; font-weight: 600; padding: 11px 18px; border-radius: 10px; }}
.tag-out {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #1262C5; font-size: 16.5px; font-weight: 600; padding: 11px 18px; border-radius: 10px; }}
.tag-cyan {{ background: #FFFFFF; color: #071B35; border: 1.8px solid #13BCE5; font-size: 16.5px; font-weight: 600; padding: 11px 18px; border-radius: 10px; }}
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 007</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum Software Supply Chain Security</h1>
        <div class="sub">Signed Provenance, CycloneDX CBOM Gates, ML-DSA &amp; SLH-DSA Signing, and Hermetic CI/CD Pipelines</div>
        <div class="tags">
          <span class="tag-dark">ML-DSA &amp; SLH-DSA</span>
          <span class="tag-out">CycloneDX 1.6 CBOM</span>
          <span class="tag-cyan">Bubblewrap &amp; SLSA v1.0</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_architecture()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_007.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates, and Hermetic CI/CD Pipelines"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains (QuantZen Knowledge Series: Whitepaper 007)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Software Supply Chain Security", "Post-Quantum Cryptography", "ML-DSA", "SLH-DSA", "CycloneDX CBOM", "SLSA", "OIDC", "Bubblewrap Sandbox", "OCI", "QuantZen"]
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
