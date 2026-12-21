#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 015
GLOBAL CYBER INCIDENT & POST-QUANTUM THREAT BRIEFING (DECEMBER 2026)
Plain-Language Guide to Active Ransomware Attacks, Major Data Breaches,
Urgent Quantum Security Advisories, and How QuantZen Helps Protect Organizations
-----------------------------------------------------------------------------
Generates:
1. Exact 5-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_015_Cyber_Incident_PQC_Brief_Dec_2026.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_015_Cyber_Incident_PQC_Brief_Dec_2026.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_015_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series
- Simple, plain-English writing style across exactly 5 pages
- Local embedded Inter & InterDisplay fonts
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_015_Cyber_Incident_PQC_Brief_Dec_2026.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_015_Cyber_Incident_PQC_Brief_Dec_2026.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_015_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp015_build")
TMP_HTML = BUILD_DIR / "whitepaper_015.html"
TMP_COVER_HTML = BUILD_DIR / "cover_015.html"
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
    (1, "Cover: Global Cyber Incident & Post-Quantum Threat Briefing (December 2026)"),
    (2, "01 · What Is Happening Now: Ransomware & Major Breaches"),
    (3, "02 · Urgent Quantum & AI Security Warnings (Dec 2026 Reports)"),
    (4, "03 · How QuantZen Helps Organizations Stay Protected"),
    (5, "04 · 5-Step Action Plan, Plain-English Glossary & Verified Sources"),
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
  line-height: 1.15;
  letter-spacing: -0.022em;
  color: #071B35;
  margin: 0 0 8px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 11.2pt;
  line-height: 1.25;
  color: #071B35;
  margin: 10px 0 5px 0;
}
p { margin: 0 0 7px 0; }
.lead-bar {
  border-left: 3.5px solid #13BCE5;
  padding: 3px 0 3px 12px;
  margin: 7px 0 9px 0;
  font-size: 10.1pt;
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
a.ext-link { color: #1262C5; text-decoration: underline; }
.figure-wrap {
  background: #FFFFFF;
  border: 1px solid #D7E3F1;
  border-radius: 10px;
  padding: 8px 10px 7px 10px;
  margin: 8px 0 9px 0;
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
  margin: 8px 0;
}
.grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
  margin: 8px 0;
}
.card {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 9px;
  padding: 9px 11px;
}
.card-title {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 700;
  font-size: 9.6pt;
  color: #071B35;
  margin-bottom: 4px;
}
.card p {
  margin: 0;
  font-size: 8.85pt;
  line-height: 1.4;
  color: #2B3B52;
}
.stat-box {
  background: #071B35;
  color: #FFFFFF;
  border-radius: 9px;
  padding: 9px 11px;
}
.stat-num {
  font-family: 'InterDisplay', sans-serif;
  font-size: 16.5pt;
  font-weight: 700;
  color: #13BCE5;
  line-height: 1.1;
  margin-bottom: 3px;
}
.stat-lbl {
  font-size: 8.2pt;
  line-height: 1.32;
  color: #DCEEFF;
}
.takeaway {
  background: #EDF7FD;
  border: 1px solid #BCE0F5;
  border-left: 3.5px solid #1262C5;
  border-radius: 8px;
  padding: 8px 12px;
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
  font-size: 9.0pt;
  line-height: 1.4;
  color: #071B35;
  font-weight: 500;
}
.warn-box {
  background: #FFF9EE;
  border: 1px solid #F3D9A4;
  border-left: 3.5px solid #C67A00;
  border-radius: 8px;
  padding: 8px 12px;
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
  line-height: 1.4;
  color: #3A2A0D;
}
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
  padding: 5.5px 8px;
  font-weight: 600;
  font-size: 7.9pt;
}
table.data-tbl td {
  padding: 5px 8px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
  line-height: 1.36;
}
table.data-tbl tr:nth-child(even) td { background: #F8FBFF; }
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
.pill-amber { background: #FFF4DF; color: #8A5300; border: 1px solid #F0CFA0; }
.pill-green { background: #E8F8F0; color: #0E6942; border: 1px solid #B5E6CE; }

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
  font-size: 12.2pt;
  line-height: 1.34;
  color: #1262C5;
  margin: 0 0 10px 0;
}
.cover-desc {
  font-size: 9.8pt;
  line-height: 1.48;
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
.badge-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 9px;
  padding: 7px 10px;
  margin-top: 8px;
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
.chk-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 6px 0 8px 0;
}
.chk-row {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 8px;
  padding: 6.5px 10px;
  font-size: 8.6pt;
  line-height: 1.36;
}
.chk-num {
  display: inline-block;
  width: 18px;
  height: 18px;
  line-height: 18px;
  text-align: center;
  border-radius: 5px;
  background: #071B35;
  color: #FFFFFF;
  font-size: 7.5pt;
  font-weight: 700;
  margin-right: 7px;
}
.gloss-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 10px;
  margin: 5px 0 7px 0;
}
.gloss-item {
  background: #FFFFFF;
  border: 1px solid #DCE6F2;
  border-radius: 7px;
  padding: 5.5px 8.5px;
  font-size: 8.1pt;
  line-height: 1.32;
}
.gloss-term { font-weight: 700; color: #071B35; }
ul.ref-list {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 7.5pt;
  line-height: 1.34;
}
ul.ref-list li { margin-bottom: 2.2px; color: #2B3B52; }
.ref-num { font-weight: 700; color: #1262C5; margin-right: 4px; }
"""


def page_chrome(section_label: str, page_num: int, inner_html: str) -> str:
    return f"""
<section class="page">
  <div class="top-accent"></div>
  <header class="hdr">
    <div class="hdr-left">
      <span class="hdr-series">QUANTZEN THREAT BRIEFING</span>
      <span class="hdr-sep">|</span>
      <span class="hdr-sec">{section_label}</span>
    </div>
    <div class="hdr-right">Global Cyber Incident &amp; PQC Report &middot; Dec 2026</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 015 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 5</span>
  </footer>
</section>
"""


def svg_cover_overview() -> str:
    return """
<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plain-language summary showing current cyberattacks, quantum encryption urgency, and QuantZen protection">
  <rect x="0" y="0" width="660" height="250" rx="8" fill="#FBFDFF"/>
  <rect x="18" y="22" width="194" height="206" rx="10" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.3"/>
  <text x="115" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="11" font-weight="700" fill="#7A4600">1. Ongoing Cyberattacks</text>
  <text x="115" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.7" fill="#4A320A">Ransomware &amp; Data Theft</text>
  <rect x="32" y="84" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#F0CFA0"/>
  <text x="115" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">100 Claims in 4 Days</text>
  <text x="115" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#5A3908">Dec 17-20 on ransomware.live</text>
  <rect x="32" y="130" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#F0CFA0"/>
  <text x="115" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">Major Dec 2026 Breaches</text>
  <text x="115" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#5A3908">Retail, Factories, Health, Firms</text>
  <rect x="32" y="176" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#F0CFA0"/>
  <text x="115" y="192" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">Faster AI-Driven Exploits</text>
  <text x="115" y="205" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#5A3908">Less time to patch weak spots</text>

  <line x1="212" y1="125" x2="230" y2="125" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="230,121 238,125 230,129" fill="#1262C5"/>

  <rect x="238" y="22" width="194" height="206" rx="10" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.3"/>
  <text x="335" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="11" font-weight="700" fill="#071B35">2. Urgent PQC Warnings</text>
  <text x="335" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.7" fill="#1262C5">Dec 2026 Government Alerts</text>
  <rect x="252" y="84" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="335" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">NSA &amp; NIST Updates</text>
  <text x="335" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#354760">Move faster off old RSA/ECC</text>
  <rect x="252" y="130" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="335" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">CERT-In &amp; RBI Q-SAFE</text>
  <text x="335" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#354760">Inventory locks via CBOM</text>
  <rect x="252" y="176" width="166" height="36" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="335" y="192" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#071B35">Steal Today, Unlock Later</text>
  <text x="335" y="205" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#354760">Stolen files need future-safe locks</text>

  <line x1="432" y1="125" x2="450" y2="125" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="450,121 458,125 450,129" fill="#0E6942"/>

  <rect x="458" y="22" width="184" height="206" rx="10" fill="#071B35"/>
  <text x="550" y="48" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA">3. How QuantZen Helps</text>
  <text x="550" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.7" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="472" y="84" width="156" height="36" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="550" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Find Hidden Weak Locks</text>
  <text x="550" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#9BD9F2">Code, apps, cloud &amp; binaries</text>
  <rect x="472" y="130" width="156" height="36" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="550" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Safe Sandbox Fixes</text>
  <text x="550" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#9BD9F2">Test upgrades before cutover</text>
  <rect x="472" y="176" width="156" height="36" rx="6" fill="#1262C5"/>
  <text x="550" y="192" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">24/7 Checks &amp; Proof</text>
  <text x="550" y="205" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">Red Agent + tamper-proof logs</text>
</svg>
"""


def svg_quantzen_simple_flow() -> str:
    return """
<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three simple steps showing how QuantZen finds risks, tests fixes safely, and proves compliance">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="16" width="198" height="116" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="113" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#071B35">Step 1: Verify (Find Risks)</text>
  <text x="113" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#243247">Scans code, apps, cloud, and</text>
  <text x="113" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#243247">live network connections inside</text>
  <text x="113" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#243247">your own private network.</text>
  <text x="113" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#1262C5">Spots old locks &amp; leaked keys</text>

  <line x1="212" y1="74" x2="233" y2="74" stroke="#1262C5" stroke-width="1.8"/>
  <polygon points="233,70 241,74 233,78" fill="#1262C5"/>

  <rect x="241" y="16" width="198" height="116" rx="9" fill="#071B35"/>
  <text x="340" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#8DE4FA">Step 2: Route (Fix Safely)</text>
  <text x="340" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#E2EEF9">Tests upgrades to new NIST</text>
  <text x="340" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#E2EEF9">quantum-safe encryption inside</text>
  <text x="340" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#E2EEF9">an isolated sandbox first.</text>
  <text x="340" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#6BE2F7">Prevents system crashes</text>

  <line x1="439" y1="74" x2="460" y2="74" stroke="#0E6942" stroke-width="1.8"/>
  <polygon points="460,70 468,74 460,78" fill="#0E6942"/>

  <rect x="468" y="16" width="198" height="116" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="567" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="10.2" font-weight="700" fill="#0E6942">Step 3: Prove (Stay Ready)</text>
  <text x="567" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#1E2D44">Runs safe 24/7 security checks</text>
  <text x="567" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#1E2D44">on public endpoints and creates</text>
  <text x="567" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.2" fill="#1E2D44">tamper-proof audit records.</text>
  <text x="567" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#0E6942">Ready for RBI / CERT-In audits</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 015</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Global Cyber Incident &amp; Post-Quantum Threat Briefing: December 2026</h1>
  <div class="cover-sub">A Plain-Language Guide to Active Ransomware Attacks, Major Data Breaches, Urgent Quantum Security Reports, and Practical Protection</div>
  <p class="cover-desc">
    Cyberattacks are moving faster than ever. In December 2026 alone, trackers like ransomware.live recorded dozens of new corporate extortion claims every few days, major companies halted factories or lost millions of customer records, and government agencies in the US and India warned that artificial intelligence and future quantum computers are shortening the life of today's encryption locks. This short 5-page guide explains what is happening around the world in plain English and shows how organizations can protect their data and systems using QuantZen.
  </p>
  <div class="figure-wrap" style="margin:8px 0 10px 0;">
    {svg_cover_overview()}
    <div class="fig-cap">Figure 1: Connecting today's cyberattacks and new government quantum warnings to practical protection with QuantZen.</div>
  </div>
  <div class="badge-row">
    <div class="badge-item"><img src="{b_iso9001}" alt="ISO 9001"/><span class="badge-txt">ISO 9001:2015<br/>E20260852167</span></div>
    <div class="badge-item"><img src="{b_iso27001}" alt="ISO 27001"/><span class="badge-txt">ISO/IEC 27001:2022<br/>ECI/2608/4684</span></div>
    <div class="badge-item"><img src="{b_dpiit}" alt="DPIIT"/><span class="badge-txt">DPIIT Startup India<br/>DIPP285619</span></div>
    <div class="badge-item"><img src="{b_patent}" alt="Patent Pending"/><span class="badge-txt">Indian Patent App.<br/>202641078837</span></div>
  </div>
  <div class="cover-meta">
    <div>
      <div class="meta-lbl">Written For</div>
      <div class="meta-val">Business Leaders, IT Managers, Security Teams &amp; Everyday Readers</div>
    </div>
    <div>
      <div class="meta-lbl">Edition &amp; Format</div>
      <div class="meta-val">December 21, 2026 &middot; Edition 1.0<br/>5-Page Plain-Language Briefing</div>
    </div>
    <div>
      <div class="meta-lbl">Published By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 015 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page 1 of 5</span>
  </footer>
</section>
"""
    )

    # PAGE 2: WHAT IS HAPPENING NOW (RANSOMWARE & MAJOR INCIDENTS)
    pages.append(
        page_chrome(
            "01 · LIVE CYBER INCIDENTS",
            2,
            """
  <div class="kicker">Section 01 &middot; Global Incident Snapshot (December 2026)</div>
  <h1 class="page-title">What Is Happening Now: Ransomware Surges &amp; Major Breaches</h1>
  <div class="lead-bar">
    Even when organizations have good backups, modern attackers do not just lock computers. They quietly copy sensitive files first and threaten to leak them online unless a ransom is paid.
  </div>
  <div class="grid-3">
    <div class="stat-box">
      <div class="stat-num">100 Victims</div>
      <div class="stat-lbl">New extortion claims logged on ransomware.live in just 4 days (Dec 17 to Dec 20, 2026).<a class="cite" href="#ref1">[1]</a></div>
    </div>
    <div class="stat-box">
      <div class="stat-num">12,000+</div>
      <div class="stat-lbl">Total leak-site claims tracked across 2026, roughly 40% higher than the year before.<a class="cite" href="#ref2">[2]</a></div>
    </div>
    <div class="stat-box">
      <div class="stat-num">~28% Paid</div>
      <div class="stat-lbl">Fewer victims pay ransoms today, pushing criminals to steal and leak private data instead.<a class="cite" href="#ref3">[3]</a></div>
    </div>
  </div>
  <p>
    Live monitoring on <strong>ransomware.live</strong> between December 17 and December 20, 2026 shows active groups such as <strong>MedusaLocker</strong>, <strong>Rhysida</strong>, <strong>Ven0m</strong>, and <strong>LockBit5</strong> hitting everyday businesses across the United States, Europe, the UK, Latin America, and Asia.<a class="cite" href="#ref1">[1]</a> The most targeted industries in that window were <strong>Professional Services</strong>, <strong>Technology</strong>, <strong>Financial Services</strong>, <strong>Government &amp; Defense</strong>, <strong>Manufacturing</strong>, and <strong>Education</strong>.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Recent Dec 2026 Event</th>
        <th style="width:43%;">What Happened in Plain Language</th>
        <th style="width:33%;">Key Lesson for Everyone</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Woolworths (Australia)</strong><a class="cite" href="#ref4">[4]</a></td>
        <td>A cyberattack disrupted online shopping apps and compromised roughly 14 million customer loyalty records.</td>
        <td>Retail and customer databases are prime targets for data theft.</td>
      </tr>
      <tr>
        <td><strong>LG Energy Solution</strong><a class="cite" href="#ref4">[4]</a></td>
        <td>An intrusion forced the battery maker to isolate networks and temporarily halt 15 factories across 6 countries.</td>
        <td>One network weakness can stop physical factories worldwide.</td>
      </tr>
      <tr>
        <td><strong>Deloitte &amp; Quest</strong><a class="cite" href="#ref3">[3]</a></td>
        <td>Payroll data for ~390,000 Deloitte staff and medical records for ~2.45 million Quest patients were exposed.</td>
        <td>Personal ID, health, and payroll records stay valuable for decades.</td>
      </tr>
      <tr>
        <td><strong>AI-Powered Exploits</strong><a class="cite" href="#ref3">[3]</a><a class="cite" href="#ref5">[5]</a></td>
        <td>Attackers used automated AI tools to exploit legacy software bugs in minutes, including a US DOJ system breach.</td>
        <td>Teams can no longer wait months to find and patch weak spots.</td>
      </tr>
      <tr>
        <td><strong>Akira Takedown (Dec 9)</strong><a class="cite" href="#ref6">[6]</a></td>
        <td>Police across 12 countries (Europol and FBI) seized servers and crypto wallets used by the Akira ransomware gang.</td>
        <td>Global cooperation helps, yet new crime groups quickly take over.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Why This Matters to You</div>
    <p>Ransomware groups and AI-assisted hackers look for forgotten servers, outdated software, and weak passwords or keys. If encrypted files are stolen today, weak digital locks also leave that data exposed in the future.</p>
  </div>
""",
        )
    )

    # PAGE 3: URGENT QUANTUM & AI SECURITY REPORTS (DEC 2026)
    pages.append(
        page_chrome(
            "02 · QUANTUM & PQC REPORTS",
            3,
            """
  <div class="kicker">Section 02 &middot; Why Governments Issued Urgent Warnings in December 2026</div>
  <h1 class="page-title">Why Everyone Is Talking About Post-Quantum Security Now</h1>
  <div class="lead-bar">
    In December 2026, security agencies in both the United States and India issued major alerts telling organizations to stop delaying encryption upgrades. New AI tools are speeding up code-breaking research, while attackers are already hoarding stolen encrypted data to unlock later.
  </div>
  <p>
    Most websites, banks, and apps still rely on older digital locks called <strong>RSA</strong> and <strong>ECC</strong> (Elliptic Curve Cryptography). These locks work well against normal computers, but future quantum computers will be able to open them. Because health, financial, and government records must stay secret for 10 to 30 years, data stolen during a breach today can be saved and unlocked once quantum machines mature. Security teams call this <strong>Steal Today, Unlock Later</strong> (Harvest Now, Decrypt Later).<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">December 2026 Report</th>
        <th style="width:43%;">What the Report Said</th>
        <th style="width:33%;">What Organizations Must Do</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NSA Advisory (Dec 2)</strong><a class="cite" href="#ref7">[7]</a></td>
        <td>Urged government and defense teams to speed up switching to quantum-safe standards (CNSA 2.0) after AI research found new weaknesses in older math.</td>
        <td>Start replacing old encryption keys and network links now, not in 2030.</td>
      </tr>
      <tr>
        <td><strong>NIST Standards Update</strong><a class="cite" href="#ref9">[9]</a></td>
        <td>Confirmed its new quantum-safe locks (ML-KEM and ML-DSA) remain strong and signaled faster retirement dates for older RSA and ECC locks.</td>
        <td>Use NIST-approved algorithms as the standard target for upgrades.</td>
      </tr>
      <tr>
        <td><strong>CERT-In Advisory (Dec 4)</strong><a class="cite" href="#ref8">[8]</a></td>
        <td>India's national cyber agency issued critical alert CIAD-2026-0063 warning against AI + quantum threats and Harvest Now, Decrypt Later attacks.</td>
        <td>Make a full list of all encryption used today and plan hybrid upgrades.</td>
      </tr>
      <tr>
        <td><strong>RBI Q-SAFE Report (Dec 9)</strong><a class="cite" href="#ref10">[10]</a></td>
        <td>India's central bank released 21 recommendations (the SETU framework) for banks and fintechs to build quantum-safe payment and banking systems.</td>
        <td>Banks must build a cryptographic inventory (CBOM) and test vendor readiness.</td>
      </tr>
      <tr>
        <td><strong>NidhiNetra Drill &amp; 6-Hr Rule</strong><a class="cite" href="#ref11">[11]</a></td>
        <td>Over 400 Indian financial firms drilled against AI cyberattacks and ransomware; RBI rules require reporting major incidents within 6 hours.</td>
        <td>Keep continuous monitoring and clear incident logs ready at all times.</td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">The Hidden Upgrade Trap</div>
    <p>You cannot simply "flip a switch" to turn on new quantum-safe encryption. New quantum-safe keys and signatures are much bigger than older ones. Old code, gateways, and databases often crash or silently drop connections if teams do not check their software first.</p>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Simple Summary</div>
    <p>Ransomware steals data right now, AI finds software bugs faster, and new government rules from NIST, NSA, CERT-In, and RBI require organizations to know where their encryption lives and upgrade safely.</p>
  </div>
""",
        )
    )

    # PAGE 4: HOW QUANTZEN HELPS MITIGATE THESE THREATS
    pages.append(
        page_chrome(
            "03 · HOW QUANTZEN HELPS",
            4,
            f"""
  <div class="kicker">Section 03 &middot; Practical Protection Without Disrupting Operations</div>
  <h1 class="page-title">How QuantZen Helps Mitigate Today's Threats &amp; Quantum Risks</h1>
  <div class="lead-bar">
    QuantZen&trade; is a software platform built by QuantNexus Technology that runs safely inside your own company network or private cloud. It helps teams find hidden weaknesses before attackers do and upgrade encryption without breaking live systems.
  </div>
  <div class="figure-wrap">
    {svg_quantzen_simple_flow()}
    <div class="fig-cap">Figure 2: QuantZen's simple three-step Verify, Route, and Prove workflow keeps sensitive source code and keys inside your perimeter.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Finds Weak Keys &amp; Hidden Locks</div>
      <p>Scans source code (6 languages), compiled vendor files, cloud settings (11 AWS services), and live Linux network traffic to create one clear inventory (CBOM). It flags hardcoded passwords or keys left in code and weak random number generators (CWE-338) that hackers abuse.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Stops Upgrade Crashes Before Cutover</div>
      <p>Checks whether fixed memory buffers inside your apps will overflow when larger NIST quantum-safe keys arrive. Every suggested code fix is tested inside a locked sandbox (bubblewrap) with OpenSSL 3.5+ before an engineer approves it.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Watches Public Endpoints 24/7</div>
      <p>QuantZen's safe automated Red Agent tests authorized public web and API endpoints around the clock under strict safety guardrails, helping teams catch exposed gateways or outdated TLS settings before ransomware groups find them.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Creates Ready-Made Audit Proof</div>
      <p>Saves every scan, risk ranking (including Mosca and IBM Qiskit modeling), and verified fix into a tamper-proof SHA-256 log mapped to 19 frameworks, helping teams answer RBI 6-hour incident checks, CERT-In, DPDP, and global audits.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Your Data Never Leaves Your Control</div>
    <p>QuantZen runs locally in private clouds or offline air-gapped networks and never prints or extracts your secret keys. Teams keep full human approval over every code change.</p>
  </div>
""",
        )
    )

    # PAGE 5: 5-STEP CHECKLIST, GLOSSARY & SOURCES
    checklist = [
        ("Lock Down Everyday Entry Points", "Turn on phishing-resistant MFA, test offline backups regularly, and patch internet-facing servers immediately so ransomware groups cannot walk in."),
        ("List All Encryption & Keys (CBOM)", "Know every app, API, vendor binary, and cloud certificate in your organization before an incident or audit forces you to scramble."),
        ("Remove Hardcoded Secrets & Weak Randomness", "Never store passwords or private keys inside source code, and fix weak random number generators that weaken logins and encryption."),
        ("Test Quantum-Safe Locks in a Sandbox First", "Adopt NIST ML-KEM and ML-DSA using hybrid mode alongside current locks, and test buffer sizes in a sandbox so live services never drop."),
        ("Keep Continuous Checks & 6-Hour Logs Ready", "Monitor public APIs continuously and keep tamper-proof evidence ready for CERT-In, RBI, DPDP, and international security reviews."),
    ]
    chk_html = "".join(
        f'<div class="chk-row"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("Ransomware Extortion:", "Attackers steal private data and threaten to leak it online unless paid, even if you have backups."),
        ("Steal Today, Unlock Later:", "Saving stolen encrypted data now so future quantum computers can break the old lock later."),
        ("CBOM (Crypto Inventory):", "A clear list of every encryption method, key, and certificate hidden inside your software and cloud."),
        ("Post-Quantum Encryption (PQC):", "New NIST-approved digital locks (ML-KEM and ML-DSA) designed to resist both normal and quantum computers."),
        ("Sandbox Testing:", "Testing software fixes inside a locked, isolated copy so live customer systems never crash."),
        ("Tamper-Proof Audit Log:", "A chained digital record proving when systems were checked, fixed, and verified for regulators."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "ransomware.live: Real-time Ransomware Victim & Group Tracker (Dec 17-20, 2026 live feed)", "https://www.ransomware.live/"),
        ("[2]", "RansomNews / Industry Ransomware Tracking: 2026 Global Victim Volume Trends", "https://www.ransomware.live/"),
        ("[3]", "BleepingComputer & The Hacker News: Dec 2026 Breach, AI Exploit & Payment Rate Reports", "https://www.bleepingcomputer.com/"),
        ("[4]", "Global Corporate Incident Summaries (Woolworths, LG Energy Solution, Dec 2026)", "https://thehackernews.com/"),
        ("[5]", "US DOJ & Critical Software Vulnerability Disclosures (Dec 2026)", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"),
        ("[6]", "Europol & FBI Joint Operation: 12-Country Takedown of Akira Ransomware (Dec 9, 2026)", "https://www.europol.europa.eu/media-press/newsroom"),
        ("[7]", "US NSA Advisory: Immediate Actions to Push Toward Post-Quantum CNSA 2.0 (Dec 2, 2026)", "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/"),
        ("[8]", "CERT-In Advisory CIAD-2026-0063: Cryptographic Security in the Era of AI & Quantum (Dec 4, 2026)", "https://www.cert-in.org.in/"),
        ("[9]", "NIST Post-Quantum Cryptography Standards (FIPS 203 ML-KEM & FIPS 204 ML-DSA)", "https://csrc.nist.gov/projects/post-quantum-cryptography"),
        ("[10]", "Reserve Bank of India (RBI): Q-SAFE Expert Committee SETU Framework Report (Dec 9, 2026)", "https://www.rbi.org.in/"),
        ("[11]", "PIB / CERT-In: Cyber NidhiNetra-2026 BFSI Exercise & 6-Hour Reporting Rules (Dec 2026)", "https://www.pib.gov.in/"),
    ]
    refs_html = "".join(
        f'<li id="ref{i + 1}"><span class="ref-num">{num}</span>{label}: <a class="ext-link" href="{url}">{url}</a></li>'
        for i, (num, label, url) in enumerate(refs)
    )

    pages.append(
        page_chrome(
            "04 · ACTION PLAN & SOURCES",
            5,
            f"""
  <div class="kicker">Section 04 &middot; Simple Steps, Key Terms &amp; Verified Sources</div>
  <h1 class="page-title" style="font-size:17.5pt; margin-bottom:5px;">5 Practical Steps to Protect Your Organization</h1>
  <div class="chk-list">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 4px 0; font-size:10.2pt;">Plain-English Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.2pt;">Public News &amp; Government Sources Reviewed (December 2026)</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.35pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 015 (December 21, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026">quantzenpqc.com/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026</a>. Provided for public cybersecurity awareness and educational planning; contact <a class="ext-link" href="mailto:support@quantzenpqc.com">support@quantzenpqc.com</a> for questions.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Global Cyber Incident &amp; Post-Quantum Threat Briefing: December 2026 | QuantZen Whitepaper 015</title>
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 015</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Global Cyber Incident &amp; Post-Quantum Threat Briefing</h1>
        <div class="sub">5-Page Plain-Language Report on Active Ransomware, Major Data Breaches, NSA/NIST/CERT-In/RBI Quantum Warnings, and Practical Protection</div>
        <div class="tags">
          <span class="tag-dark">5-Page Plain Guide</span>
          <span class="tag-out">Live Threat Intel</span>
          <span class="tag-cyan">QuantZen Verify-Route-Prove</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_overview()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 5-Page Awareness Briefing</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_015.pdf"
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
    assert len(pages) == 5, f"Expected 5 pages, found {len(pages)}"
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
    print(f"[validate] 5 pages verified | Editorial words: {len(words)} | Zero dashes | Zero leaks")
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

if doc.pageCount != 5 {{
    fputs("Expected 5 PDF pages, got \\(doc.pageCount)\\n", stderr)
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
attrs[PDFDocumentAttribute.titleAttribute] = "Global Cyber Incident and Post-Quantum Threat Briefing: December 2026"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Plain-Language Guide to Active Ransomware Attacks, Major Data Breaches, Urgent Quantum Security Reports, and How QuantZen Helps Protect Organizations (QuantZen Knowledge Series: Whitepaper 015)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Cybersecurity Awareness", "Ransomware", "PQC", "CERT-In", "RBI Q-SAFE", "NSA CNSA 2.0", "NIST", "CBOM", "QuantZen"]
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
