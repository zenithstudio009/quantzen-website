#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 002
WHY IoT MANUFACTURERS NEED A CRYPTOGRAPHIC BILL OF MATERIALS
Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets
-----------------------------------------------------------------------------
Generates the print-ready & web-optimised 15-page A4 educational whitepaper:
- Exact 15 A4 portrait pages (210 x 297 mm)
- Local embedded Inter & InterDisplay fonts
- Original consistent vector SVG diagrams across Pages 1-14
- Verified corporate logos & credential badges
- Clickable internal citations & external reference links
- Swift PDFKit post-processing for PDF Bookmarks (Outline) & Metadata
"""

import base64
import re
import shutil
import subprocess
from pathlib import Path

ROOT_DIR = Path("/Users/ashu2793/Documents/quantzen-website")
PUBLIC_DIR = ROOT_DIR / "quantzen-react" / "public"
OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_002_IoT_CBOM.pdf"

BUILD_DIR = Path(
    "/Users/ashu2793/.gemini/antigravity/brain/ae76b761-37ee-42f2-aa60-5a49eca7471f/scratch/qz_wp002_build"
)
TMP_HTML = BUILD_DIR / "whitepaper_002.html"
TMP_RAW_PDF = BUILD_DIR / "raw.pdf"

LOGO_QZ = PUBLIC_DIR / "Logo.png"
LOGO_QN = PUBLIC_DIR / "quantnexus-logo.png"
BADGE_ISO9001 = PUBLIC_DIR / "badge-iso9001.png"
BADGE_ISO27001 = PUBLIC_DIR / "badge-iso27001.png"
BADGE_DPIIT = PUBLIC_DIR / "badge-dpiit.png"
BADGE_PATENT = PUBLIC_DIR / "badge-patent.png"

FONTS_DIR = Path("/Users/ashu2793/Library/Fonts")

BLOCKED_LEAKS = [
    "nayak",
    "sun icon",
    "$200,000",
    "$200k",
    "$2.30",
    "$2.50",
    "8.00%",
    "68.00%",
    "ashish.janghel@",
    "8147875359",
    "q-day countdown",
    "100% unbreakable",
    "unbreakable guarantee",
]

BOOKMARK_TITLES = [
    (1, "Cover: Why IoT Manufacturers Need a Cryptographic Bill of Materials"),
    (2, "01 · Connected Products Live Longer Than Their Cryptography"),
    (3, "02 · Where Cryptography Hides Inside an IoT Device"),
    (4, "03 · Why an SBOM Alone Is Not Enough for Manufacturers"),
    (5, "04 · What Is a Cryptographic Bill of Materials (CBOM)?"),
    (6, "05 · The Hidden Supply-Chain Blind Spot in OEM Firmware"),
    (7, "06 · Harvest Now, Decrypt Later and Long-Lived Field Fleets"),
    (8, "07 · The Physics of PQC on Constrained Devices"),
    (9, "08 · Regulatory Mandates Driving IoT Cryptographic Visibility"),
    (10, "09 · Real-World Failure Modes Without a Device CBOM"),
    (11, "10 · How Manufacturers Build and Maintain a Firmware CBOM"),
    (12, "11 · From Visibility to Crypto-Agile Product Architecture"),
    (13, "12 · Myths and Practical Facts for IoT Teams"),
    (14, "13 · How QuantZen Supports Connected Hardware Manufacturers"),
    (15, "14 · Glossary, Readiness Checklist & Primary References"),
]


def resize_png_b64(src_path: Path, max_w: int = 560) -> str:
    """Resize large PNG assets cleanly via sips into BUILD_DIR so PDF stays < 5 MB."""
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
    data = resized.read_bytes()
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii")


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
  font-size: 10.8pt;
  line-height: 1.48;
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
  padding: 23mm 18mm 18mm 18mm;
}
.page:last-child {
  page-break-after: auto;
}
.hdr {
  position: absolute;
  top: 9mm;
  left: 18mm;
  right: 18mm;
  height: 9mm;
  border-bottom: 1px solid #DCE6F2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 8.4pt;
  color: #52647D;
}
.hdr-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'InterDisplay', sans-serif;
  font-weight: 600;
  color: #071B35;
  letter-spacing: 0.02em;
}
.hdr-brand img {
  width: 14px;
  height: 14px;
  object-fit: contain;
}
.ftr {
  position: absolute;
  bottom: 9mm;
  left: 18mm;
  right: 18mm;
  height: 7.5mm;
  border-top: 1px solid #DCE6F2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 8.4pt;
  color: #52647D;
}
.ftr a {
  color: #1262C5;
  text-decoration: none;
}
.pg-badge {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 600;
  color: #071B35;
}
.kicker {
  font-size: 8.8pt;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 4px;
}
h1.page-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 23pt;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #071B35;
  margin: 0 0 9px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.6pt;
  line-height: 1.25;
  color: #071B35;
  margin: 11px 0 5px 0;
}
p {
  margin: 0 0 8px 0;
}
.lead {
  font-size: 11.2pt;
  line-height: 1.5;
  color: #1B2C45;
  margin-bottom: 9px;
}
a.cite {
  color: #1262C5;
  text-decoration: none;
  font-weight: 600;
  font-size: 8.8pt;
  vertical-align: super;
  margin-left: 1px;
}
a.ext-link {
  color: #1262C5;
  text-decoration: underline;
}
.callout {
  background: #EAF4FC;
  border-left: 3.5px solid #1262C5;
  border-radius: 0 8px 8px 0;
  padding: 9px 13px;
  margin-top: 9px;
}
.callout-label {
  font-size: 8.2pt;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 3px;
}
.callout p {
  margin: 0;
  font-size: 10.2pt;
  line-height: 1.42;
  color: #071B35;
  font-weight: 500;
}
.scenario-box {
  background: #F5F9FE;
  border: 1px solid #C9DDF4;
  border-radius: 8px;
  padding: 9px 13px;
  margin: 8px 0;
}
.scenario-tag {
  display: inline-block;
  background: #071B35;
  color: #FFFFFF;
  font-size: 7.8pt;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 4px;
}
.figure-wrap {
  background: #FFFFFF;
  border: 1px solid #DCE6F2;
  border-radius: 10px;
  padding: 8px 10px 6px 10px;
  margin: 9px 0 7px 0;
}
.figure-wrap svg {
  display: block;
  width: 100%;
  height: auto;
}
.fig-cap {
  font-size: 8.9pt;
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
  border-radius: 8px;
  padding: 8px 10px;
}
.card-title {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 600;
  font-size: 10.4pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p {
  margin: 0;
  font-size: 9.4pt;
  line-height: 1.38;
  color: #243247;
}
ul.clean-list {
  margin: 4px 0 7px 0;
  padding-left: 17px;
}
ul.clean-list li {
  margin-bottom: 4px;
  font-size: 10.2pt;
  line-height: 1.42;
}
table.data-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 9pt;
  margin: 7px 0;
}
table.data-tbl th {
  background: #071B35;
  color: #FFFFFF;
  text-align: left;
  padding: 6px 8px;
  font-weight: 600;
}
table.data-tbl td {
  padding: 5.5px 8px;
  border-bottom: 1px solid #DCE6F2;
  vertical-align: top;
}
table.data-tbl tr:nth-child(even) td {
  background: #F8FBFF;
}
.cover-page {
  background: #071B35 !important;
  color: #FFFFFF;
  padding: 18mm 18mm 16mm 18mm;
}
.cover-logos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(19, 188, 229, 0.28);
}
.cover-brand-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cover-brand-left img {
  width: 38px;
  height: 38px;
  background: #FFFFFF;
  border-radius: 50%;
  padding: 2px;
}
.cover-brand-name {
  font-family: 'InterDisplay', sans-serif;
  font-size: 15pt;
  font-weight: 700;
  color: #FFFFFF;
}
.cover-brand-sub {
  font-size: 8.5pt;
  color: #A8CBE8;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.cover-qn-pill {
  background: #FFFFFF;
  border-radius: 8px;
  padding: 5px 11px;
  display: flex;
  align-items: center;
}
.cover-qn-pill img {
  height: 28px;
  width: auto;
  object-fit: contain;
}
.cover-pill {
  display: inline-block;
  margin-top: 20px;
  border: 1px solid rgba(19, 188, 229, 0.55);
  background: rgba(18, 98, 197, 0.28);
  color: #8DE4FA;
  font-size: 9pt;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 20px;
}
.cover-h1 {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 700;
  font-size: 31pt;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #FFFFFF;
  margin: 14px 0 9px 0;
}
.cover-sub {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 500;
  font-size: 16.5pt;
  line-height: 1.26;
  color: #13BCE5;
  margin: 0 0 11px 0;
}
.cover-desc {
  font-size: 11.2pt;
  line-height: 1.48;
  color: #DCE9F7;
  max-width: 162mm;
  margin: 0;
}
.cover-art-box {
  margin: 16px 0 10px 0;
  border: 1px solid rgba(19, 188, 229, 0.25);
  border-radius: 12px;
  background: rgba(11, 37, 74, 0.55);
  padding: 11px;
}
.cover-meta {
  position: absolute;
  bottom: 16mm;
  left: 18mm;
  right: 18mm;
  border-top: 1px solid rgba(19, 188, 229, 0.30);
  padding-top: 11px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  font-size: 8.4pt;
  color: #BBD4EE;
  white-space: nowrap;
}
.cover-meta a {
  color: #13BCE5;
  text-decoration: none;
  font-weight: 600;
}
.mf-banner {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 8px;
  margin-bottom: 6px;
}
.mf-banner-m {
  background: #FFF1F1;
  border: 1px solid #F3D1D1;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: 'InterDisplay', sans-serif;
  font-size: 8.8pt;
  font-weight: 700;
  color: #9E2626;
  text-transform: uppercase;
}
.mf-banner-f {
  background: #071B35;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: 'InterDisplay', sans-serif;
  font-size: 8.8pt;
  font-weight: 700;
  color: #13BCE5;
  text-transform: uppercase;
}
.mf-row {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 8px;
  margin-bottom: 5.5px;
}
.mf-myth {
  background: #FFF9F9;
  border: 1px solid #F3D1D1;
  border-left: 3.5px solid #B93838;
  border-radius: 6px;
  padding: 5.5px 8px;
}
.mf-fact {
  background: #F4FAFF;
  border: 1px solid #C8E2F8;
  border-left: 3.5px solid #1262C5;
  border-radius: 6px;
  padding: 5.5px 8px;
}
.mf-tag-m { font-size: 7.2pt; font-weight: 700; text-transform: uppercase; color: #9E2626; }
.mf-tag-f { font-size: 7.2pt; font-weight: 700; text-transform: uppercase; color: #1262C5; }
.mf-head { font-weight: 600; font-size: 9pt; color: #071B35; margin: 1px 0 2px 0; line-height: 1.24; }
.mf-body { font-size: 8.2pt; line-height: 1.28; color: #243247; margin: 0; }
.badge-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 8px 0 6px 0;
}
.badge-item {
  border: 1px solid #DCE6F2;
  border-radius: 8px;
  background: #FFFFFF;
  padding: 5px;
  text-align: center;
}
.badge-item img {
  width: 100%;
  height: 44px;
  object-fit: contain;
  display: block;
}
.badge-item div {
  font-size: 7.6pt;
  color: #243247;
  margin-top: 3px;
  line-height: 1.2;
  font-weight: 600;
}
.gloss-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 9px;
  margin-bottom: 8px;
}
.gloss-item {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 6px;
  padding: 4px 7px;
  font-size: 8.3pt;
  line-height: 1.3;
}
.gloss-term {
  font-weight: 700;
  color: #071B35;
}
.ref-list {
  margin: 4px 0 6px 0;
  padding-left: 0;
  list-style: none;
  font-size: 7.9pt;
  line-height: 1.32;
}
.ref-list li {
  margin-bottom: 2.5px;
}
.ref-num {
  font-weight: 700;
  color: #1262C5;
  margin-right: 4px;
}
.code-box {
  background: #071B35;
  color: #DCE9F7;
  border-radius: 8px;
  padding: 9px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 8.2pt;
  line-height: 1.42;
  white-space: pre;
  overflow: hidden;
  margin: 7px 0;
}
"""


def page_chrome(logo_b64: str, chapter_label: str, page_num: int, inner: str) -> str:
    return f"""
<section class="page">
  <div class="hdr">
    <div class="hdr-brand">
      <img src="{logo_b64}" alt="QuantZen"/>
      <span>QuantZen&#8482; Knowledge Series &middot; Whitepaper 002</span>
    </div>
    <span>{chapter_label}</span>
  </div>
  {inner}
  <div class="ftr">
    <span>Why IoT Manufacturers Need a Cryptographic Bill of Materials &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </div>
</section>
"""


def build_html() -> tuple[str, list[str]]:
    logo_qz = resize_png_b64(LOGO_QZ, 220)
    logo_qn = resize_png_b64(LOGO_QN, 380)
    b_iso9001 = resize_png_b64(BADGE_ISO9001, 460)
    b_iso27001 = resize_png_b64(BADGE_ISO27001, 460)
    b_dpiit = resize_png_b64(BADGE_DPIIT, 460)
    b_patent = resize_png_b64(BADGE_PATENT, 460)

    pages: list[str] = []

    # PAGE 1: COVER
    cover_svg = """
    <svg viewBox="0 0 660 270" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="660" height="270" rx="10" fill="#092140"/>
      <circle cx="330" cy="130" r="102" fill="none" stroke="#1262C5" stroke-width="1.3" stroke-dasharray="5 5"/>
      <circle cx="330" cy="130" r="72" fill="none" stroke="#13BCE5" stroke-width="1.5" opacity="0.85"/>
      <rect x="266" y="84" width="128" height="92" rx="12" fill="#0C2E59" stroke="#13BCE5" stroke-width="2.2"/>
      <text x="330" y="114" text-anchor="middle" fill="#8DE4FA" font-size="9.5" font-weight="700" letter-spacing="1.4">CYCLONEDX 1.6</text>
      <text x="330" y="138" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="700">IoT CBOM</text>
      <text x="330" y="158" text-anchor="middle" fill="#DCE9F7" font-size="9">Keys · Algos · Certs · Buffers</text>
      <line x1="164" y1="68" x2="266" y2="108" stroke="#13BCE5" stroke-width="1.5"/>
      <line x1="164" y1="130" x2="266" y2="130" stroke="#1262C5" stroke-width="1.8"/>
      <line x1="164" y1="192" x2="266" y2="152" stroke="#13BCE5" stroke-width="1.5"/>
      <line x1="394" y1="108" x2="496" y2="68" stroke="#13BCE5" stroke-width="1.5"/>
      <line x1="394" y1="130" x2="496" y2="130" stroke="#1262C5" stroke-width="1.8"/>
      <line x1="394" y1="152" x2="496" y2="192" stroke="#13BCE5" stroke-width="1.5"/>
      <rect x="24" y="50" width="140" height="36" rx="8" fill="#0F315D" stroke="#1262C5"/>
      <text x="94" y="72" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Industrial &amp; IIoT Sensors</text>
      <rect x="24" y="112" width="140" height="36" rx="8" fill="#0F315D" stroke="#13BCE5"/>
      <text x="94" y="134" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Connected Medical IoT</text>
      <rect x="24" y="174" width="140" height="36" rx="8" fill="#0F315D" stroke="#1262C5"/>
      <text x="94" y="196" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Smart Grid &amp; Metering</text>
      <rect x="496" y="50" width="140" height="36" rx="8" fill="#0F315D" stroke="#1262C5"/>
      <text x="566" y="72" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Automotive &amp; Telematics</text>
      <rect x="496" y="112" width="140" height="36" rx="8" fill="#0F315D" stroke="#13BCE5"/>
      <text x="566" y="134" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Telecom CPE &amp; Routers</text>
      <rect x="496" y="174" width="140" height="36" rx="8" fill="#0F315D" stroke="#1262C5"/>
      <text x="566" y="196" text-anchor="middle" fill="#EAF4FC" font-size="10.8" font-weight="600">Secure Boot &amp; OTA PKI</text>
      <text x="330" y="250" text-anchor="middle" fill="#8DE4FA" font-size="10" letter-spacing="1.8">
        FIRMWARE VISIBILITY &middot; EU CRA COMPLIANCE &middot; QUANTUM-SAFE HARDWARE
      </text>
    </svg>
    """
    pages.append(
        f"""
<section class="page cover-page">
  <div class="cover-logos">
    <div class="cover-brand-left">
      <img src="{logo_qz}" alt="QuantZen"/>
      <div>
        <div class="cover-brand-name">QuantZen&#8482;</div>
        <div class="cover-brand-sub">Post-Quantum Cybersecurity &amp; Cryptographic Intelligence</div>
      </div>
    </div>
    <div class="cover-qn-pill">
      <img src="{logo_qn}" alt="QuantNexus Technology Private Limited"/>
    </div>
  </div>
  <div class="cover-pill">QuantZen Knowledge Series &middot; Whitepaper 002</div>
  <h1 class="cover-h1">Why IoT Manufacturers Need a Cryptographic Bill of Materials</h1>
  <div class="cover-sub">Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets</div>
  <p class="cover-desc">
    A 15-page practical briefing for IoT OEMs, embedded engineers, product security architects, and regulatory leaders. Learn why SBOMs alone leave blind spots inside connected firmware, how 10 to 20 year hardware lifespans collide with NIST post-quantum deadlines, and how CycloneDX 1.6 CBOMs unlock crypto-agility.
  </p>
  <div class="cover-art-box">{cover_svg}</div>
  <div class="cover-meta">
    <span><strong>Published:</strong> November 29, 2026 &middot; 15-Page Edition</span>
    <span><strong>Author:</strong> QuantNexus Technology Private Limited Research Team</span>
    <span><a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
  </div>
</section>
"""
    )

    # PAGE 2: CHAPTER 01
    fig1 = """
    <svg viewBox="0 0 640 168" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="168" rx="8" fill="#F8FBFF"/>
      <text x="20" y="24" fill="#071B35" font-size="10.5" font-weight="700">Hardware Lifespan vs Cryptographic Obsolescence Window</text>
      <line x1="150" y1="142" x2="615" y2="142" stroke="#94A3B8" stroke-width="1.2"/>
      <text x="150" y="157" fill="#52647D" font-size="8.8">2026</text>
      <text x="266" y="157" fill="#52647D" font-size="8.8">2030 (NIST Deprecate)</text>
      <text x="415" y="157" fill="#52647D" font-size="8.8">2035 (NIST Disallow)</text>
      <text x="565" y="157" fill="#52647D" font-size="8.8">2042+</text>
      <text x="18" y="54" fill="#243247" font-size="9.5" font-weight="600">Smart Meters / Grid</text>
      <rect x="150" y="40" width="445" height="20" rx="5" fill="#1262C5"/>
      <text x="372" y="54" text-anchor="middle" fill="#FFFFFF" font-size="8.8" font-weight="600">15 to 20 Year Operational Field Lifespan</text>
      <text x="18" y="84" fill="#243247" font-size="9.5" font-weight="600">Industrial / Medical</text>
      <rect x="150" y="70" width="380" height="20" rx="5" fill="#0284C7"/>
      <text x="340" y="84" text-anchor="middle" fill="#FFFFFF" font-size="8.8" font-weight="600">10 to 15 Year Regulated Service Life</text>
      <text x="18" y="114" fill="#243247" font-size="9.5" font-weight="600">RSA-2048 / ECC P-256</text>
      <rect x="150" y="100" width="150" height="20" rx="5" fill="#0D9488"/>
      <rect x="300" y="100" width="130" height="20" rx="5" fill="#F59E0B"/>
      <rect x="430" y="100" width="165" height="20" rx="5" fill="#DC2626"/>
      <text x="225" y="114" text-anchor="middle" fill="#FFFFFF" font-size="8.4" font-weight="600">Current Use</text>
      <text x="365" y="114" text-anchor="middle" fill="#FFFFFF" font-size="8.4" font-weight="600">Deprecated</text>
      <text x="512" y="114" text-anchor="middle" fill="#FFFFFF" font-size="8.4" font-weight="600">Disallowed / Exposed</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 01 · The Hardware-Cryptography Lifespan Gap",
            2,
            f"""
  <div class="kicker">Chapter 01 &middot; The Core Challenge</div>
  <h1 class="page-title">Connected Products Live Longer Than Their Cryptography</h1>
  <p class="lead">
    When an enterprise web server requires a cryptographic upgrade, operators patch TLS libraries in hours. When an IoT manufacturer ships 250,000 industrial controllers, medical infusion pumps, automotive telematics modules, or smart grid meters, those devices often remain powered on for 10 to 20 years.
  </p>
  <p>
    Every connected product shipping in 2026 carries cryptographic commitments baked into read-only bootloaders, microcontroller flash memory, hardware secure elements, radio modules, and cloud onboarding certificates. Yet NIST IR 8547 proposes deprecating classical RSA-2048 and 256-bit ECC after 2030 and disallowing them after 2035<a class="cite" href="#ref5">[5]</a>. Devices entering production today will still be operating in the field long after those algorithms lose compliance approval.
  </p>
  <div class="figure-wrap">
    {fig1}
    <div class="fig-cap">Figure 1. Connected hardware deployed in 2026 outlives classical RSA and ECC approval windows under NIST IR 8547 and NSA CNSA 2.0.</div>
  </div>
  <h2 class="sub">Three Structural Pressures Facing Every OEM</h2>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">1. Immutable Silicon &amp; Boot</div>
      <p>Root public keys burned into OTP fuses or ROM bootloaders cannot be swapped cleanly without field recalls unless agility slots were designed early.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Multi-Tier Firmware Chains</div>
      <p>A single IoT product merges vendor silicon HALs, RTOS kernels, Wi-Fi/BLE blobs, TLS stacks, and application C/C++ code from half a dozen suppliers.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Mandatory Disclosure</div>
      <p>The EU Cyber Resilience Act (December 2027), UK PSTI, and US Cyber Trust Mark turn hidden firmware vulnerabilities into market-access blockers<a class="cite" href="#ref7">[7]</a>.</p>
    </div>
  </div>
  <div class="callout">
    <div class="callout-label">Executive Takeaway</div>
    <p>An IoT manufacturer cannot plan safe OTA migrations, verify EU CRA readiness, or answer customer security questionnaires without first knowing every algorithm, key, certificate, and crypto library inside every SKU.</p>
  </div>
""",
        )
    )

    # PAGE 3: CHAPTER 02
    fig2 = """
    <svg viewBox="0 0 640 198" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="198" rx="8" fill="#F8FBFF"/>
      <rect x="20" y="14" width="600" height="30" rx="6" fill="#071B35"/>
      <text x="320" y="33" text-anchor="middle" fill="#13BCE5" font-size="10" font-weight="700">LAYER 5: CLOUD &amp; FLEET APIs (mTLS, MQTT over TLS 1.2/1.3, JWT / Device Provisioning PKI)</text>
      <rect x="20" y="50" width="600" height="30" rx="6" fill="#1262C5"/>
      <text x="320" y="69" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">LAYER 4: APPLICATION FIRMWARE (Custom C/C++/Rust/Python Crypto, AES-CBC/GCM, PRNG Seeds)</text>
      <rect x="20" y="86" width="600" height="30" rx="6" fill="#0284C7"/>
      <text x="320" y="105" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">LAYER 3: TLS &amp; CRYPTO LIBRARIES (mbedTLS, wolfSSL, OpenSSL, TinyCrypt, Vendor SDK Blobs)</text>
      <rect x="20" y="122" width="600" height="30" rx="6" fill="#0D9488"/>
      <text x="320" y="141" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">LAYER 2: RADIO &amp; CONNECTIVITY MODULES (BLE Pairing, Wi-Fi WPA3, Cellular eSIM, LoRaWAN AppKey)</text>
      <rect x="20" y="158" width="600" height="30" rx="6" fill="#334155"/>
      <text x="320" y="177" text-anchor="middle" fill="#EAF4FC" font-size="10" font-weight="700">LAYER 1: BOOTLOADER &amp; SILICON ROOT (Secure Boot ECDSA/RSA Keys, OTP Fuses, TPM/SE, TRNG)</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 02 · Anatomy of Embedded Cryptography",
            3,
            f"""
  <div class="kicker">Chapter 02 &middot; Attack Surface &amp; Blind Spots</div>
  <h1 class="page-title">Where Cryptography Hides Inside an IoT Device</h1>
  <p class="lead">
    Ask most product teams what cryptography their connected device uses, and they mention HTTPS or MQTT over TLS. In practice, cryptography spans five distinct vertical layers from silicon reset vectors all the way to fleet cloud brokers.
  </p>
  <div class="figure-wrap">
    {fig2}
    <div class="fig-cap">Figure 2. Five architectural layers where cryptographic primitives, keys, and certificates reside inside modern IoT products.</div>
  </div>
  <h2 class="sub">Hidden Assets Product Security Audits Frequently Miss</h2>
  <ul class="clean-list">
    <li><strong>Secure Boot &amp; OTA Image Signing:</strong> Asymmetric verification keys (commonly RSA-2048 or ECDSA P-256) validate firmware updates before execution. Under NSA CNSA 2.0, software and firmware signing is one of the earliest workloads targeted for post-quantum transition<a class="cite" href="#ref8">[8]</a>.</li>
    <li><strong>Device Identity Certificates:</strong> Factory-provisioned X.509 client certificates authenticate hardware to cloud IoT hubs. Long validity dates or weak SHA-1/RSA-1024 roots embedded in factory images create silent fleet expiration risks.</li>
    <li><strong>Third-Party Connectivity Stacks:</strong> Pre-compiled Wi-Fi, Bluetooth Low Energy, Zigbee, Thread, and cellular modem binaries ship with internal cryptographic stacks that rarely appear in application package manifests.</li>
    <li><strong>Custom Helpers &amp; Legacy C Buffers:</strong> Inline AES routines, hardcoded symmetric keys in header files, non-cryptographic <code>rand()</code> calls (CWE-338), and fixed <code>uint8_t sig[64]</code> buffers hide outside standard library imports.</li>
  </ul>
  <div class="callout">
    <div class="callout-label">Key Reality</div>
    <p>Cryptography in IoT is never confined to one library. It is distributed across silicon fuses, compiled binary modules, radio firmware, and cloud trust anchors.</p>
  </div>
""",
        )
    )

    # PAGE 4: CHAPTER 03
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 03 · SBOM vs CBOM",
            4,
            """
  <div class="kicker">Chapter 03 &middot; Closing the Visibility Gap</div>
  <h1 class="page-title">Why an SBOM Alone Is Not Enough for Manufacturers</h1>
  <p class="lead">
    Software Bills of Materials (SBOMs) have become an essential baseline for tracking open-source packages and known CVEs. However, knowing that a device includes <code>mbedTLS 3.5.2</code> or <code>OpenSSL 3.0.13</code> tells a manufacturer almost nothing about its actual cryptographic posture.
  </p>
  <p>
    An SBOM answers <em>"Which software components are installed?"</em> A Cryptographic Bill of Materials (CBOM) answers <em>"Which algorithms, key sizes, cipher modes, certificates, protocols, and private key stores are actively compiled, configured, and executed?"</em><a class="cite" href="#ref1">[1]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%">Security Question</th>
        <th style="width:36%">Traditional SBOM Coverage</th>
        <th style="width:40%">CycloneDX 1.6 CBOM Coverage</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Open-Source Packages</strong></td>
        <td>Lists library name and version (e.g. OpenSSL, mbedTLS, wolfSSL).</td>
        <td>Links each library to the exact cryptographic algorithms invoked.</td>
      </tr>
      <tr>
        <td><strong>Algorithm &amp; Key Size</strong></td>
        <td>Not captured. Cannot distinguish RSA-1024 from RSA-4096 or ML-KEM.</td>
        <td>Explicitly records primitive, mode, key length, OID, and quantum safety.</td>
      </tr>
      <tr>
        <td><strong>Certificates &amp; Expiry</strong></td>
        <td>Absent from package dependency graphs.</td>
        <td>Inventories X.509 device/CA certs, issuers, signature algorithms, and expiry dates.</td>
      </tr>
      <tr>
        <td><strong>Hardcoded Secrets &amp; PRNG</strong></td>
        <td>Not detected.</td>
        <td>Flags embedded keys, static IVs, and weak PRNG patterns (CWE-338).</td>
      </tr>
      <tr>
        <td><strong>PQC Buffer Friction</strong></td>
        <td>No visibility into C/C++ memory allocations.</td>
        <td>Highlights fixed-size signature/key buffers that will overflow under ML-DSA/ML-KEM.</td>
      </tr>
      <tr>
        <td><strong>Closed Binary Blobs</strong></td>
        <td>Often missing or listed as an opaque vendor package.</td>
        <td>Detects compiled crypto constants, S-boxes, OIDs, and symbols directly in ELF binaries.</td>
      </tr>
    </tbody>
  </table>
  <div class="scenario-box">
    <div class="scenario-tag">Illustrative OEM Scenario</div>
    <p style="margin:0; font-size:9.8pt;">
      A smart building controller passes SBOM checks with zero critical CVEs because its mbedTLS version is current. A firmware CBOM scan reveals that an application module explicitly configures <code>MBEDTLS_KEY_EXCHANGE_RSA_ENABLED</code> with 1024-bit keys, stores a shared factory AES key in plaintext flash, and allocates a fixed 256-byte signature buffer for OTA verification. None of those risks appeared in the SBOM.
    </p>
  </div>
  <div class="callout">
    <div class="callout-label">Bottom Line</div>
    <p>An SBOM tells you what libraries you shipped. A CBOM tells you whether your device's cryptography can survive today's attackers, tomorrow's regulations, and the post-quantum transition.</p>
  </div>
""",
        )
    )

    # PAGE 5: CHAPTER 04
    cbom_snippet = """{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "components": [
    {
      "type": "cryptographic-asset",
      "name": "ECDSA-P256-OTA-Verifier",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": {
          "primitive": "signature",
          "parameterSetIdentifier": "P-256",
          "executionEnvironment": "firmware-bootloader",
          "nistQuantumSecurityLevel": 0
        },
        "oid": "1.2.840.10045.4.3.2"
      },
      "properties": [
        { "name": "quantzen:agility:fixedBufferBytes", "value": "64" },
        { "name": "quantzen:pqc:targetReplacement", "value": "ML-DSA-65 (3309 B sig)" }
      ]
    }
  ]
}"""
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 04 · Inside CycloneDX 1.6 CBOM",
            5,
            f"""
  <div class="kicker">Chapter 04 &middot; The Open Standard</div>
  <h1 class="page-title">What Is a Cryptographic Bill of Materials (CBOM)?</h1>
  <p class="lead">
    Standardised natively in OWASP CycloneDX 1.6 (ECMA-424), a Cryptographic Bill of Materials is a machine-readable inventory of every cryptographic asset and dependency inside a software build, firmware image, or connected product<a class="cite" href="#ref1">[1]</a>.
  </p>
  <p>
    Because CBOM extends the exact same CycloneDX JSON/XML schema that manufacturers already generate for SBOM compliance, security and DevSecOps teams do not have to maintain an incompatible spreadsheet or proprietary document format.
  </p>
  <h2 class="sub">The Four Core Asset Classes in a CycloneDX 1.6 CBOM</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Algorithms</div>
      <p>Primitive type (KEM, signature, AEAD, hash), parameter set, padding mode, OID, execution environment, and classical/quantum security level.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Certificates</div>
      <p>Device identity and root CA X.509 certificates, subject/issuer names, signature algorithms, validity windows, and chain dependencies.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Related Crypto Material</div>
      <p>Public keys, private key handles, symmetric keys, initialization vectors, and key lifecycle metadata (storage location, rotation state, custody).</p>
    </div>
    <div class="card">
      <div class="card-title">4. Protocols</div>
      <p>TLS 1.2/1.3, DTLS, SSH, IPsec, BLE/WPA3, and MQTT cipher suites negotiated between the edge device and backend cloud services.</p>
    </div>
  </div>
  <h2 class="sub">Sample CycloneDX 1.6 IoT Firmware CBOM Record</h2>
  <div class="code-box">{cbom_snippet}</div>
  <div class="callout">
    <div class="callout-label">Why Standards Matter</div>
    <p>Using open CycloneDX 1.6 CBOM JSON allows IoT OEMs to share machine-verifiable cryptographic evidence with enterprise buyers, medical/automotive auditors, and regulatory assessors without exposing proprietary source code.</p>
  </div>
""",
        )
    )

    # PAGE 6: CHAPTER 05
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 05 · OEM Supply-Chain Blind Spots",
            6,
            """
  <div class="kicker">Chapter 05 &middot; Third-Party Firmware Risk</div>
  <h1 class="page-title">The Hidden Supply-Chain Blind Spot in OEM Firmware</h1>
  <p class="lead">
    Modern IoT hardware is rarely written from scratch by one engineering team. Even flagship OEMs assemble products from multi-tier silicon vendors, original design manufacturers (ODMs), connectivity module houses, and open-source RTOS distributions.
  </p>
  <p>
    Without a structured CBOM across both source repositories and compiled firmware images, OEMs inherit unreviewed cryptographic decisions made three tiers upstream:
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Statically Linked Legacy Forks</div>
      <p>Board support packages (BSPs) frequently bundle modified versions of OpenSSL 1.1.1 or legacy mbedTLS branches statically compiled into vendor libraries, bypassing standard OS package trackers.</p>
    </div>
    <div class="card">
      <div class="card-title">Pre-Compiled Radio &amp; Modem Blobs</div>
      <p>Wi-Fi, cellular, and GNSS modules ship as opaque ELF or binary blobs containing embedded root certificates and TLS clients that the OEM's application developers never inspect.</p>
    </div>
    <div class="card">
      <div class="card-title">Factory Provisioning Drift</div>
      <p>Contract manufacturers (CMs) inject device keys and certificates on factory lines. Without CBOM verification against golden firmware builds, weak test keys or expired roots slip into production batches.</p>
    </div>
    <div class="card">
      <div class="card-title">SKU Fragmentation Across Revisions</div>
      <p>Hardware revision B swaps a microcontroller or flash chip due to component shortages, quietly introducing a different crypto SDK and divergent cipher configuration across the same product model.</p>
    </div>
  </div>
  <div class="scenario-box">
    <div class="scenario-tag">Illustrative OEM Supply-Chain Case</div>
    <p style="margin:0; font-size:9.8pt;">
      An energy metering OEM prepares for a European utility tender requiring quantum-safe migration plans and EU CRA documentation. While the OEM's own application code uses TLS 1.3 with ECDHE, binary CBOM analysis of the full firmware image uncovers an ODM-supplied cellular driver binary still negotiating RSA key exchange and validating an embedded CA certificate expiring in 2028. Discovering this prior to field deployment saves an expensive truck-roll across 80,000 meters.
    </p>
  </div>
  <div class="callout">
    <div class="callout-label">Procurement Insight</div>
    <p>Leading enterprise and government buyers increasingly require hardware suppliers to deliver both an SBOM and a CBOM per firmware release. Manufacturers who automate CBOM generation turn compliance into a competitive sales advantage.</p>
  </div>
""",
        )
    )

    # PAGE 7: CHAPTER 06
    fig5 = """
    <svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="165" rx="8" fill="#F8FBFF"/>
      <rect x="18" y="34" width="142" height="84" rx="8" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.5"/>
      <text x="89" y="57" text-anchor="middle" fill="#1262C5" font-size="8.5" font-weight="700">TODAY (2026)</text>
      <text x="89" y="75" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="700">Field Fleet Active</text>
      <text x="89" y="92" text-anchor="middle" fill="#243247" font-size="8.6">Devices transmit encrypted</text>
      <text x="89" y="105" text-anchor="middle" fill="#243247" font-size="8.6">telemetry via RSA / ECC</text>
      <line x1="162" y1="76" x2="184" y2="76" stroke="#1262C5" stroke-width="2"/>
      <rect x="186" y="34" width="142" height="84" rx="8" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.5"/>
      <text x="257" y="57" text-anchor="middle" fill="#C2410C" font-size="8.5" font-weight="700">INTERCEPTION</text>
      <text x="257" y="75" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="700">Harvest &amp; Archive</text>
      <text x="257" y="92" text-anchor="middle" fill="#243247" font-size="8.6">Encrypted traffic &amp; OTA</text>
      <text x="257" y="105" text-anchor="middle" fill="#243247" font-size="8.6">streams stored passively</text>
      <line x1="330" y1="76" x2="352" y2="76" stroke="#EA580C" stroke-width="2"/>
      <rect x="354" y="34" width="132" height="84" rx="8" fill="#071B35"/>
      <text x="420" y="57" text-anchor="middle" fill="#13BCE5" font-size="8.5" font-weight="700">YEARS LATER</text>
      <text x="420" y="75" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700">CRQC Maturity</text>
      <text x="420" y="92" text-anchor="middle" fill="#DCE9F7" font-size="8.6">Shor's algorithm breaks</text>
      <text x="420" y="105" text-anchor="middle" fill="#DCE9F7" font-size="8.6">captured RSA/ECC keys</text>
      <line x1="488" y1="76" x2="510" y2="76" stroke="#DC2626" stroke-width="2"/>
      <rect x="512" y="34" width="110" height="84" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
      <text x="567" y="57" text-anchor="middle" fill="#B91C1C" font-size="8.5" font-weight="700">IMPACT</text>
      <text x="567" y="75" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="700">Retroactive Leak</text>
      <text x="567" y="92" text-anchor="middle" fill="#243247" font-size="8.4">Sensitive clinical,</text>
      <text x="567" y="105" text-anchor="middle" fill="#243247" font-size="8.4">grid &amp; IP data exposed</text>
      <text x="320" y="145" text-anchor="middle" fill="#1262C5" font-size="9.2" font-weight="700">Mosca Risk Rule: If Data Shelf-Life (X) + Fleet Migration Time (Y) &gt; Quantum Horizon (Z), risk starts NOW.</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 06 · Harvest Now, Decrypt Later in IoT",
            7,
            f"""
  <div class="kicker">Chapter 06 &middot; Long-Term Exposure</div>
  <h1 class="page-title">Harvest Now, Decrypt Later and Long-Lived Field Fleets</h1>
  <p class="lead">
    Many hardware executives assume quantum threats can wait until fault-tolerant quantum computers exist. For connected devices protecting multi-year secrets or running decade-long field lifecycles, that assumption creates immediate strategic exposure.
  </p>
  <div class="figure-wrap">
    {fig5}
    <div class="fig-cap">Figure 3. Harvest Now, Decrypt Later (HNDL) and Mosca's risk equation applied to long-lived IoT and OT hardware fleets.</div>
  </div>
  <h2 class="sub">High-Exposure IoT Sectors Under Mosca's Theorem</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Connected Medical &amp; Healthcare Devices</div>
      <p>Patient monitors, diagnostic imaging systems, and wearable telemetry transmit health records whose confidentiality must hold for decades.</p>
    </div>
    <div class="card">
      <div class="card-title">Industrial OT, Energy &amp; Smart Grids</div>
      <p>Substation RTUs, SCADA gateways, and smart meters operate for 15 to 20 years and rely on signed firmware and authenticated control commands.</p>
    </div>
    <div class="card">
      <div class="card-title">Automotive &amp; Connected Mobility</div>
      <p>Vehicles stay on roads for 12 to 18 years; V2X certificates, OTA update verification keys, and telematics links must remain trustworthy throughout vehicle life.</p>
    </div>
    <div class="card">
      <div class="card-title">Telecom CPE &amp; Edge Gateways</div>
      <p>Enterprise routers, 5G small cells, and industrial gateways aggregate sensitive organizational traffic across multi-year hardware refresh cycles.</p>
    </div>
  </div>
  <div class="callout">
    <div class="callout-label">Why CBOM Comes First</div>
    <p>A CBOM lets manufacturers rank every product line by Mosca risk, prioritizing long-lived confidentiality links and firmware-signing chains first instead of attempting an unfocused rewrite.</p>
  </div>
""",
        )
    )

    # PAGE 8: CHAPTER 07
    fig6 = """
    <svg viewBox="0 0 640 176" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="176" rx="8" fill="#F8FBFF"/>
      <text x="18" y="22" fill="#071B35" font-size="10.2" font-weight="700">Public Key + Signature / Ciphertext Footprint (Bytes) - Log-Proportion Visual</text>
      <text x="18" y="49" fill="#243247" font-size="9" font-weight="600">ECC P-256 (ECDSA)</text>
      <rect x="175" y="37" width="16" height="16" rx="3" fill="#0D9488"/>
      <text x="198" y="49" fill="#071B35" font-size="8.6">64 B pubkey + 64 B sig = 128 B total</text>
      <text x="18" y="76" fill="#243247" font-size="9" font-weight="600">RSA-2048</text>
      <rect x="175" y="64" width="42" height="16" rx="3" fill="#64748B"/>
      <text x="224" y="76" fill="#071B35" font-size="8.6">256 B pubkey + 256 B sig = 512 B total</text>
      <text x="18" y="103" fill="#243247" font-size="9" font-weight="600">ML-KEM-768 (FIPS 203)</text>
      <rect x="175" y="91" width="180" height="16" rx="3" fill="#1262C5"/>
      <text x="362" y="103" fill="#071B35" font-size="8.6">1,184 B pubkey + 1,088 B ciphertext = 2,272 B (17.7x ECC)</text>
      <text x="18" y="130" fill="#243247" font-size="9" font-weight="600">ML-DSA-65 (FIPS 204)</text>
      <rect x="175" y="118" width="286" height="16" rx="3" fill="#4F46E5"/>
      <text x="468" y="130" fill="#071B35" font-size="8.6">1,952 B pubkey + 3,309 B sig = 5,261 B (41x ECC)</text>
      <text x="18" y="157" fill="#243247" font-size="9" font-weight="600">SLH-DSA-128s (FIPS 205)</text>
      <rect x="175" y="145" width="340" height="16" rx="3" fill="#071B35"/>
      <text x="522" y="157" fill="#071B35" font-size="8.6">32 B pubkey + 7,856 B sig = 7,888 B</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 07 · PQC Hardware Constraints",
            8,
            f"""
  <div class="kicker">Chapter 07 &middot; Embedded Engineering Physics</div>
  <h1 class="page-title">The Physics of PQC on Constrained Devices: Buffers, Flash, RAM, and MTU</h1>
  <p class="lead">
    Post-quantum algorithms finalized by NIST in FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) run efficiently on standard CPUs without quantum hardware<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a><a class="cite" href="#ref4">[4]</a>. For embedded IoT engineers, the primary migration obstacle is not raw math speed: it is byte footprint.
  </p>
  <div class="figure-wrap">
    {fig6}
    <div class="fig-cap">Figure 4. Exact key, ciphertext, and signature byte sizes comparing classical ECC/RSA with NIST FIPS 203, 204, and 205 standards.</div>
  </div>
  <h2 class="sub">Four Embedded Failure Points Exposed by Agility-Aware CBOMs</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Fixed-Size C/C++ Buffers</div>
      <p>Legacy firmware frequently declares <code>uint8_t sig_buf[64]</code> or <code>char cert[2048]</code>. Dropping in a 3,309-byte ML-DSA-65 signature or multi-kilobyte PQC X.509 certificate chain triggers immediate truncation or memory overflow.</p>
    </div>
    <div class="card">
      <div class="card-title">SRAM Stack &amp; Flash Ceilings</div>
      <p>Class-1 and Class-2 microcontrollers (Cortex-M0/M4 with 64 KB to 256 KB SRAM) must budget stack frames carefully during lattice key generation and signature verification, especially when running hybrid classical + PQC modes.</p>
    </div>
    <div class="card">
      <div class="card-title">128-Byte LPWAN &amp; Mesh MTUs</div>
      <p>IEEE 802.15.4, Thread, Zigbee, and LoRaWAN operate over 51 to 222 byte frames. Multi-kilobyte PQC TLS/DTLS handshakes fragment across dozens of packets, draining battery life unless protocols use session resumption or gateway offloading.</p>
    </div>
    <div class="card">
      <div class="card-title">Certificate Chain Bloat</div>
      <p>A 3-level X.509 chain signed with ML-DSA-65 can exceed 14 KB. Flash partitions sized tightly for 3 KB ECC certificate chains cannot store PQC credentials without partition table planning.</p>
    </div>
  </div>
  <div class="callout">
    <div class="callout-label">Engineering Advantage</div>
    <p>Pairing a CBOM with buffer-agility analysis tells embedded architects which SKUs can upgrade via OTA software patches, which need hybrid gateway proxies, and which next-generation boards need larger flash/RAM budgets.</p>
  </div>
""",
        )
    )

    # PAGE 9: CHAPTER 08
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 08 · Global Regulatory Drivers",
            9,
            """
  <div class="kicker">Chapter 08 &middot; Compliance &amp; Market Access</div>
  <h1 class="page-title">Regulatory Mandates Driving IoT Cryptographic Visibility</h1>
  <p class="lead">
    Across Europe, North America, the UK, and India, governments are shifting connected-product security from voluntary guidelines to enforceable statutory obligations. A living CBOM directly underpins compliance documentation across five major frameworks.
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%">Regulation / Mandate</th>
        <th style="width:16%">Region &amp; Date</th>
        <th style="width:62%">Why IoT Manufacturers Need a CBOM</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>EU Cyber Resilience Act (CRA)</strong><a class="cite" href="#ref7">[7]</a></td>
        <td>EU &middot; Dec 2027 (full)</td>
        <td>Mandates machine-readable SBOMs, state-of-the-art cryptography, vulnerability handling (from Sep 2026), and technical documentation across products with digital elements sold in the EU.</td>
      </tr>
      <tr>
        <td><strong>NSA CNSA 2.0</strong><a class="cite" href="#ref8">[8]</a></td>
        <td>US &middot; 2025 to 2033</td>
        <td>Prioritizes quantum-resistant software and firmware signing first (preferred 2025, exclusive 2030), directly affecting networking, telecom, and critical infrastructure hardware vendors.</td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547 &amp; NISTIR 8259</strong><a class="cite" href="#ref5">[5]</a><a class="cite" href="#ref6">[6]</a></td>
        <td>US / Global &middot; 2030 / 2035</td>
        <td>Establishes IoT device cybersecurity baselines alongside deprecation (2030) and disallowance (2035) targets for 112-bit/128-bit classical RSA and ECC cryptography.</td>
      </tr>
      <tr>
        <td><strong>UK NCSC PQC &amp; PSTI Act</strong><a class="cite" href="#ref9">[9]</a></td>
        <td>UK &middot; Active / 2028 to 2035</td>
        <td>Enforces baseline consumer IoT security (banning default passwords, requiring security update disclosures) and sets 2028 discovery and 2031 priority PQC migration milestones.</td>
      </tr>
      <tr>
        <td><strong>India DPDP Rules &amp; Sector Frameworks</strong></td>
        <td>India &middot; May 2027</td>
        <td>Requires reasonable security safeguards including encryption and verifiable audit logs for connected devices processing personal data, alongside RBI Q-SAFE and telecom security evaluations.</td>
      </tr>
    </tbody>
  </table>
  <h2 class="sub">How a CBOM Streamlines Audit Readiness</h2>
  <ul class="clean-list">
    <li><strong>Rapid Vulnerability Response:</strong> Under EU CRA 24-hour early warning rules, a searchable CBOM database lets OEMs determine in minutes which hardware SKUs and firmware versions are exposed to a newly disclosed cryptographic flaw.</li>
    <li><strong>Defensible Technical Files:</strong> Attaching signed CycloneDX 1.6 CBOM artifacts to each firmware release provides verifiable proof of state-of-the-art cryptography for conformity assessments and enterprise procurement questionnaires.</li>
    <li><strong>Clear Post-Quantum Roadmaps:</strong> Enterprise buyers in banking, utilities, and telecom increasingly require written PQC migration schedules from IoT suppliers before awarding multi-year contracts.</li>
  </ul>
  <div class="callout">
    <div class="callout-label">Compliance Reality</div>
    <p>Cryptographic visibility is no longer optional paperwork. By 2027, manufacturers lacking structured software and cryptographic inventories risk delayed CE markings, failed enterprise security reviews, and costly emergency patches.</p>
  </div>
""",
        )
    )

    # PAGE 10: CHAPTER 09
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 09 · Operational Failure Modes",
            10,
            """
  <div class="kicker">Chapter 09 &middot; Avoiding Costly Field Incidents</div>
  <h1 class="page-title">Real-World Failure Modes Without a Device CBOM</h1>
  <p class="lead">
    Post-quantum readiness is only half the business case. Every year, connected-product manufacturers suffer painful operational outages and public recalls caused by ordinary, preventable cryptographic blind spots inside deployed firmware.
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Silent Certificate Expiration Outages</div>
      <p>Pinned intermediate or root CA certificates baked into firmware expire years after shipment. Without a CBOM tracking every embedded X.509 expiry across SKUs, entire fleets silently disconnect from cloud brokers and lose OTA reachability.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Hardcoded Factory Private Keys</div>
      <p>A single shared private key or static AES key compiled into firmware lets an attacker extract flash memory from one unit and impersonate or decrypt traffic from every device in the product line.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Weak PRNG Entropy (CWE-338)</div>
      <p>Constrained MCUs booting without hardware TRNG initialization frequently seed key generators from predictable boot timers or <code>srand(time(NULL))</code>, producing duplicate or guessable RSA/ECC keys across devices.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Bricked OTA Signature Rollovers</div>
      <p>Upgrading signing algorithms or key sizes without knowing every bootloader parser constraint causes devices in the field to reject valid security updates, stranding fleets permanently on vulnerable firmware.</p>
    </div>
  </div>
  <div class="scenario-box">
    <div class="scenario-tag">Illustrative Fleet-Recovery Cost Comparison</div>
    <p style="margin:0; font-size:9.7pt;">
      Discovering an expiring pinned CA certificate or hardcoded key during pre-release CI CBOM verification costs engineering hours. Discovering it three years later after 50,000 remote industrial sensors drop offline requires manual on-site service visits, RMA swaps, and regulatory incident notifications costing orders of magnitude more.
    </p>
  </div>
  <h2 class="sub">Immediate Value Before Quantum Computers Arrive</h2>
  <p>
    Because a CBOM immediately catches expired certificates, deprecated SHA-1/MD5/3DES usage, hardcoded credentials, and weak PRNGs, manufacturers recover their investment in cryptographic visibility during their very first firmware audit cycle, long before full PQC cutover.
  </p>
  <div class="callout">
    <div class="callout-label">Risk Reduction Today</div>
    <p>A firmware CBOM prevents today's fleet outages and supply-chain breaches while simultaneously laying the exact engineering foundation required for tomorrow's post-quantum upgrade.</p>
  </div>
""",
        )
    )

    # PAGE 11: CHAPTER 10
    fig8 = """
    <svg viewBox="0 0 640 164" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="164" rx="8" fill="#F8FBFF"/>
      <rect x="14" y="26" width="114" height="106" rx="8" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.4"/>
      <text x="71" y="48" text-anchor="middle" fill="#1262C5" font-size="8.4" font-weight="700">1. SOURCE AST</text>
      <text x="71" y="68" text-anchor="middle" fill="#071B35" font-size="9.6" font-weight="700">Firmware Code</text>
      <text x="71" y="85" text-anchor="middle" fill="#243247" font-size="8.2">C/C++, Rust, Go,</text>
      <text x="71" y="98" text-anchor="middle" fill="#243247" font-size="8.2">Python, JS/Java</text>
      <text x="71" y="114" text-anchor="middle" fill="#1262C5" font-size="7.8">Buffers + CWE-338</text>
      <line x1="128" y1="79" x2="144" y2="79" stroke="#1262C5" stroke-width="2"/>
      <rect x="144" y="26" width="114" height="106" rx="8" fill="#EAF4FC" stroke="#0284C7" stroke-width="1.4"/>
      <text x="201" y="48" text-anchor="middle" fill="#0284C7" font-size="8.4" font-weight="700">2. BINARY SCAN</text>
      <text x="201" y="68" text-anchor="middle" fill="#071B35" font-size="9.6" font-weight="700">Compiled Images</text>
      <text x="201" y="85" text-anchor="middle" fill="#243247" font-size="8.2">ELF, vendor SDKs,</text>
      <text x="201" y="98" text-anchor="middle" fill="#243247" font-size="8.2">radio blobs, OIDs,</text>
      <text x="201" y="114" text-anchor="middle" fill="#0284C7" font-size="7.8">embedded X.509</text>
      <line x1="258" y1="79" x2="274" y2="79" stroke="#0284C7" stroke-width="2"/>
      <rect x="274" y="26" width="118" height="106" rx="8" fill="#1262C5"/>
      <text x="333" y="48" text-anchor="middle" fill="#A8D8FF" font-size="8.4" font-weight="700">3. MERGE &amp; SCORE</text>
      <text x="333" y="68" text-anchor="middle" fill="#FFFFFF" font-size="9.6" font-weight="700">CycloneDX 1.6</text>
      <text x="333" y="85" text-anchor="middle" fill="#EAF4FC" font-size="8.2">Unified SKU CBOM,</text>
      <text x="333" y="98" text-anchor="middle" fill="#EAF4FC" font-size="8.2">agility &amp; quantum</text>
      <text x="333" y="114" text-anchor="middle" fill="#8DE4FA" font-size="7.8">risk prioritization</text>
      <line x1="392" y1="79" x2="408" y2="79" stroke="#13BCE5" stroke-width="2"/>
      <rect x="408" y="26" width="102" height="106" rx="8" fill="#071B35"/>
      <text x="459" y="48" text-anchor="middle" fill="#13BCE5" font-size="8.4" font-weight="700">4. CI/CD GATE</text>
      <text x="459" y="68" text-anchor="middle" fill="#FFFFFF" font-size="9.6" font-weight="700">Release Policy</text>
      <text x="459" y="85" text-anchor="middle" fill="#DCE9F7" font-size="8.2">Block weak algos,</text>
      <text x="459" y="98" text-anchor="middle" fill="#DCE9F7" font-size="8.2">hardcoded keys &amp;</text>
      <text x="459" y="114" text-anchor="middle" fill="#8DE4FA" font-size="7.8">expiring certs</text>
      <line x1="510" y1="79" x2="526" y2="79" stroke="#0D9488" stroke-width="2"/>
      <rect x="526" y="26" width="100" height="106" rx="8" fill="#ECFDF5" stroke="#0D9488" stroke-width="1.4"/>
      <text x="576" y="48" text-anchor="middle" fill="#047857" font-size="8.4" font-weight="700">5. FLEET LEDGER</text>
      <text x="576" y="68" text-anchor="middle" fill="#071B35" font-size="9.6" font-weight="700">Signed Proof</text>
      <text x="576" y="85" text-anchor="middle" fill="#243247" font-size="8.2">Versioned CBOM</text>
      <text x="576" y="98" text-anchor="middle" fill="#243247" font-size="8.2">archive per SKU</text>
      <text x="576" y="114" text-anchor="middle" fill="#047857" font-size="7.8">CRA &amp; Buyer Ready</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 10 · Building a Firmware CBOM Pipeline",
            11,
            f"""
  <div class="kicker">Chapter 10 &middot; Engineering Implementation</div>
  <h1 class="page-title">How Manufacturers Build and Maintain a Firmware CBOM</h1>
  <p class="lead">
    Manual spreadsheets decay the moment an engineer bumps an SDK or swaps a certificate. Reliable IoT cryptographic inventories are generated automatically inside existing firmware build pipelines on every release candidate.
  </p>
  <div class="figure-wrap">
    {fig8}
    <div class="fig-cap">Figure 5. Automated five-stage firmware CBOM generation pipeline combining source AST analysis, compiled binary inspection, and CI policy gates.</div>
  </div>
  <h2 class="sub">Five Practical Engineering Rules for OEM Teams</h2>
  <ul class="clean-list">
    <li><strong>Scan Both Source and Compiled Binaries:</strong> Source AST parsing catches C/C++ buffer sizes, hardcoded secrets, and CWE-338 PRNG usage; offline ELF/binary scanning catches statically linked SDKs and vendor blobs that never appear in your repository.</li>
    <li><strong>Keep Scans Inside Your Private Perimeter:</strong> Proprietary firmware source and hardware keys must never leave on-premises or air-gapped build servers. Run CBOM generators locally inside CI runners.</li>
    <li><strong>Bind CBOMs to Hardware Revision + Firmware Version:</strong> Store one signed CycloneDX 1.6 JSON artifact per SKU and release tag so security teams can query fleet-wide exposure in seconds.</li>
    <li><strong>Request Supplier CBOM Attestations:</strong> Update ODM and radio-module procurement contracts to require CycloneDX SBOM + CBOM disclosures alongside every SDK drop.</li>
    <li><strong>Enforce Non-Regression CI Policies:</strong> Automatically flag any pull request that introduces SHA-1, MD5, RSA-1024, hardcoded keys, or fixed buffers smaller than ML-DSA/ML-KEM requirements.</li>
  </ul>
  <div class="callout">
    <div class="callout-label">Operational Principle</div>
    <p>Treat the CBOM like a compiler output: automatically generated, cryptographically hashed, versioned alongside the firmware binary, and archived for the full product support lifecycle.</p>
  </div>
""",
        )
    )

    # PAGE 12: CHAPTER 11
    fig9 = """
    <svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="640" height="144" rx="8" fill="#F8FBFF"/>
      <rect x="16" y="20" width="142" height="104" rx="8" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.4"/>
      <text x="87" y="42" text-anchor="middle" fill="#1262C5" font-size="8.4" font-weight="700">PHASE 1 (0-3 MO)</text>
      <text x="87" y="61" text-anchor="middle" fill="#071B35" font-size="10.4" font-weight="700">Inventory</text>
      <text x="87" y="79" text-anchor="middle" fill="#243247" font-size="8.3">Generate CBOMs for top</text>
      <text x="87" y="92" text-anchor="middle" fill="#243247" font-size="8.3">SKUs; find certs, weak</text>
      <text x="87" y="105" text-anchor="middle" fill="#243247" font-size="8.3">PRNGs &amp; fixed buffers.</text>
      <rect x="172" y="20" width="142" height="104" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.4"/>
      <text x="243" y="42" text-anchor="middle" fill="#0284C7" font-size="8.4" font-weight="700">PHASE 2 (3-9 MO)</text>
      <text x="243" y="61" text-anchor="middle" fill="#071B35" font-size="10.4" font-weight="700">Crypto-Agility</text>
      <text x="243" y="79" text-anchor="middle" fill="#243247" font-size="8.3">Abstract crypto APIs,</text>
      <text x="243" y="92" text-anchor="middle" fill="#243247" font-size="8.3">resize key/sig buffers,</text>
      <text x="243" y="105" text-anchor="middle" fill="#243247" font-size="8.3">size next-gen flash/RAM.</text>
      <rect x="328" y="20" width="142" height="104" rx="8" fill="#1262C5"/>
      <text x="399" y="42" text-anchor="middle" fill="#A8D8FF" font-size="8.4" font-weight="700">PHASE 3 (9-18 MO)</text>
      <text x="399" y="61" text-anchor="middle" fill="#FFFFFF" font-size="10.4" font-weight="700">Hybrid Pilot</text>
      <text x="399" y="79" text-anchor="middle" fill="#EAF4FC" font-size="8.3">Test ML-DSA OTA signing</text>
      <text x="399" y="92" text-anchor="middle" fill="#EAF4FC" font-size="8.3">&amp; hybrid ML-KEM TLS in</text>
      <text x="399" y="105" text-anchor="middle" fill="#EAF4FC" font-size="8.3">sandboxed lab benches.</text>
      <rect x="484" y="20" width="140" height="104" rx="8" fill="#071B35"/>
      <text x="554" y="42" text-anchor="middle" fill="#13BCE5" font-size="8.4" font-weight="700">PHASE 4 (ONGOING)</text>
      <text x="554" y="61" text-anchor="middle" fill="#FFFFFF" font-size="10.4" font-weight="700">Continuous Proof</text>
      <text x="554" y="79" text-anchor="middle" fill="#DCE9F7" font-size="8.3">Publish CBOMs per release,</text>
      <text x="554" y="92" text-anchor="middle" fill="#DCE9F7" font-size="8.3">monitor fleet certs, meet</text>
      <text x="554" y="105" text-anchor="middle" fill="#DCE9F7" font-size="8.3">CRA &amp; CNSA 2.0 gates.</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 11 · Crypto-Agile Hardware Architecture",
            12,
            f"""
  <div class="kicker">Chapter 11 &middot; From Discovery to Resilience</div>
  <h1 class="page-title">From Visibility to Crypto-Agile Product Architecture</h1>
  <p class="lead">
    A CBOM is the compass; crypto-agility is the capability to act on it without redesigning hardware every time an algorithm ages out. Manufacturers can adopt four pragmatic architectural patterns across current and upcoming product lines.
  </p>
  <div class="figure-wrap">
    {fig9}
    <div class="fig-cap">Figure 6. Four-phase IoT manufacturer transition roadmap from baseline CBOM inventory to continuous post-quantum assurance.</div>
  </div>
  <h2 class="sub">Four Concrete Patterns for Connected Product Teams</h2>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Cryptographic Abstraction Layer</div>
      <p>Route firmware crypto calls through a unified wrapper (e.g. PSA Crypto API or internal abstraction) rather than scattering direct algorithm-specific structs throughout application code.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Dual-Slot &amp; Agile Secure Boot</div>
      <p>Design next-generation bootloaders with algorithm-identifier metadata and sufficient verification buffer headroom to support hash-based (LMS/XMSS/SLH-DSA) or lattice (ML-DSA) OTA verification keys.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Gateway-Assisted Hybrid Protection</div>
      <p>For legacy field sensors that physically lack RAM for ML-KEM, terminate PQC hybrid TLS (X25519MLKEM768) at nearby edge gateways while isolating local links with strong symmetric AES-256 keys.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Sandboxed Upgrade Verification</div>
      <p>Validate hybrid TLS handshakes, certificate chain parsing, and OTA signature checks inside isolated test harnesses before rolling firmware updates to production fleets.</p>
    </div>
  </div>
  <div class="callout">
    <div class="callout-label">Strategic Payoff</div>
    <p>Crypto-agility protects IoT roadmaps not only against quantum computers, but against any future protocol flaw, CA distrust event, or regional cryptographic mandate.</p>
  </div>
""",
        )
    )

    # PAGE 13: CHAPTER 12 (MYTHS & FACTS)
    myths = [
        (
            "1",
            "We already generate an SBOM for EU CRA, so our cryptography is covered.",
            "SBOMs list software packages, not cryptographic usage.",
            "An SBOM cannot tell you key sizes, cipher modes, certificate expiry dates, hardcoded secrets, weak PRNGs, or fixed-size C signature buffers.",
        ),
        (
            "2",
            "Small microcontrollers cannot participate in post-quantum readiness.",
            "Readiness starts with inventory, symmetric hygiene, and architecture.",
            "Even Class-1 MCUs can use AES-256, verify hash-based firmware signatures, offload hybrid TLS to edge gateways, and plan next-gen silicon budgets.",
        ),
        (
            "3",
            "We should wait until our silicon vendor ships PQC hardware accelerators.",
            "Discovery and buffer remediation take years before silicon ships.",
            "Products designed in 2026 ship into 2035+ fields. Waiting for new silicon leaves current firmware blind to EU CRA (2027) and hidden crypto debt.",
        ),
        (
            "4",
            "PQC migration means replacing every deployed device in the field.",
            "Many devices upgrade via OTA or gateway proxies once mapped.",
            "A CBOM separates OTA-capable Linux/RTOS devices from constrained legacy units, avoiding unnecessary hardware recalls.",
        ),
        (
            "5",
            "Generating a CBOM requires uploading proprietary firmware to a third-party cloud.",
            "Private-perimeter and air-gapped CBOM scanning keeps code in-house.",
            "Modern AST and offline ELF binary scanners run entirely inside local CI runners with zero source or key exfiltration.",
        ),
        (
            "6",
            "IoT devices only transmit low-value telemetry, so HNDL does not apply.",
            "Firmware signing, medical, industrial, and grid links carry high impact.",
            "Even when telemetry is short-lived, forged firmware updates or compromised long-lived identity keys can hijack entire physical fleets.",
        ),
    ]
    mf_html = "".join(
        f"""
  <div class="mf-row">
    <div class="mf-myth">
      <div class="mf-tag-m">Myth {num}</div>
      <div class="mf-head">{myth}</div>
    </div>
    <div class="mf-fact">
      <div class="mf-tag-f">Practical Fact {num}</div>
      <div class="mf-head">{ftitle}</div>
      <p class="mf-body">{fbody}</p>
    </div>
  </div>"""
        for num, myth, ftitle, fbody in myths
    )
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 12 · Myths and Facts for IoT Teams",
            13,
            f"""
  <div class="kicker">Chapter 12 &middot; Clarity Over Hype</div>
  <h1 class="page-title">Common Myths and Practical Facts for IoT Teams</h1>
  <p class="lead">
    Product leaders and embedded engineering managers often hear conflicting claims about CBOMs and post-quantum security. Separating myth from operational reality keeps roadmaps grounded and cost-effective.
  </p>
  <div class="mf-banner">
    <div class="mf-banner-m">Common Misconception</div>
    <div class="mf-banner-f">Engineering Reality</div>
  </div>
  {mf_html}
  <div class="callout">
    <div class="callout-label">Pragmatic Mindset</div>
    <p>Start with deterministic cryptographic visibility across your highest-volume and longest-lived product lines. Measured engineering beats panic or procrastination.</p>
  </div>
""",
        )
    )

    # PAGE 14: CHAPTER 13 (QUANTZEN)
    fig10 = """
    <svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="196" height="120" rx="10" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.5"/>
      <text x="106" y="35" text-anchor="middle" fill="#1262C5" font-size="8.8" font-weight="700">STAGE 1</text>
      <text x="106" y="56" text-anchor="middle" fill="#071B35" font-size="15.5" font-weight="700">VERIFY</text>
      <text x="106" y="77" text-anchor="middle" fill="#243247" font-size="8.9">6-language AST &amp; ELF binary</text>
      <text x="106" y="90" text-anchor="middle" fill="#243247" font-size="8.9">CycloneDX 1.6 CBOM, buffer</text>
      <text x="106" y="103" text-anchor="middle" fill="#243247" font-size="8.9">friction &amp; CWE-338 discovery.</text>
      <line x1="206" y1="72" x2="222" y2="72" stroke="#1262C5" stroke-width="2.2"/>
      <rect x="222" y="12" width="196" height="120" rx="10" fill="#1262C5"/>
      <text x="320" y="35" text-anchor="middle" fill="#A8D8FF" font-size="8.8" font-weight="700">STAGE 2</text>
      <text x="320" y="56" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="700">ROUTE</text>
      <text x="320" y="77" text-anchor="middle" fill="#EAF4FC" font-size="8.9">Prioritize SKU remediation,</text>
      <text x="320" y="90" text-anchor="middle" fill="#EAF4FC" font-size="8.9">sandboxed hybrid ML-KEM/</text>
      <text x="320" y="103" text-anchor="middle" fill="#EAF4FC" font-size="8.9">ML-DSA testing &amp; roadmaps.</text>
      <line x1="420" y1="72" x2="436" y2="72" stroke="#13BCE5" stroke-width="2.2"/>
      <rect x="436" y="12" width="196" height="120" rx="10" fill="#071B35"/>
      <text x="534" y="35" text-anchor="middle" fill="#13BCE5" font-size="8.8" font-weight="700">STAGE 3</text>
      <text x="534" y="56" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="700">PROVE</text>
      <text x="534" y="77" text-anchor="middle" fill="#DCE9F7" font-size="8.9">Signed CycloneDX exports,</text>
      <text x="534" y="90" text-anchor="middle" fill="#DCE9F7" font-size="8.9">SHA-256 audit chains &amp; 24/7</text>
      <text x="534" y="103" text-anchor="middle" fill="#DCE9F7" font-size="8.9">autonomous API verification.</text>
    </svg>
    """
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 13 · QuantZen for IoT & Embedded OEMs",
            14,
            f"""
  <div class="kicker">Chapter 13 &middot; Private-Perimeter Readiness</div>
  <h1 class="page-title">How QuantZen&#8482; Supports Connected Hardware Manufacturers</h1>
  <p class="lead">
    <strong>QuantZen&#8482;</strong>, developed by <strong>QuantNexus Technology Private Limited</strong> in Bengaluru, India, brings automated CycloneDX 1.6 CBOM discovery, crypto-agility buffer analysis, sandboxed PQC migration verification, and autonomous AI security assurance inside your private or air-gapped perimeter.
  </p>
  <div class="figure-wrap">
    {fig10}
    <div class="fig-cap">Figure 7. QuantZen's Verify &rarr; Route &rarr; Prove workflow connects firmware discovery to auditable compliance proof.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Built &amp; Tested Software Capabilities</div>
      <p>6-language AST discovery (including C/C++ and Rust), offline ELF/PE/Mach-O binary CBOM scanning, fixed-buffer overflow scoring (<code>/cbom/agility</code>), hardcoded key and CWE-338 PRNG detection, fail-closed <code>bubblewrap</code> PQC sandbox migration, and SHA-256 audit chains.</p>
    </div>
    <div class="card">
      <div class="card-title">Partner-Scoped Hardware Extensions</div>
      <p>Deep RTOS and silicon-level profiling (RAM/flash budgets, 128-byte MTU modeling, NIST SP 800-90B entropy validation, and 5-stage semiconductor co-design advisory) are delivered progressively through scoped OEM pilot engagements.</p>
    </div>
  </div>
  <h2 class="sub">Verified Corporate Credentials &amp; Management System Scope</h2>
  <div class="badge-row">
    <div class="badge-item"><img src="{b_patent}" alt="Patent Pending"/><div>Indian Patent App.<br/>202641078837</div></div>
    <div class="badge-item"><img src="{b_iso9001}" alt="ISO 9001:2015"/><div>ISO 9001:2015<br/>E20260852167</div></div>
    <div class="badge-item"><img src="{b_iso27001}" alt="ISO/IEC 27001:2022"/><div>ISO/IEC 27001:2022<br/>ECI/2608/4684</div></div>
    <div class="badge-item"><img src="{b_dpiit}" alt="DPIIT Startup India"/><div>DPIIT Recognized<br/>DIPP285619</div></div>
  </div>
  <p style="font-size:8.6pt; color:#52647D; line-height:1.38; margin-top:4px;">
    ISO 9001:2015 and ISO/IEC 27001:2022 certifications apply to QuantNexus Technology Private Limited's organisational quality and information security management systems and do not represent product security certification of QuantZen software. Learn more at <a class="ext-link" href="https://www.quantzenpqc.com/">www.quantzenpqc.com</a>.
  </p>
""",
        )
    )

    # PAGE 15: CHAPTER 14 (GLOSSARY & REFERENCES)
    glossary = [
        ("CBOM (Cryptographic Bill of Materials)", "Machine-readable inventory of algorithms, keys, certificates, and protocols inside software or firmware (CycloneDX 1.6)."),
        ("SBOM (Software Bill of Materials)", "List of software libraries and versions in a product; complements but does not replace a CBOM."),
        ("Crypto-Agility", "Ability to swap algorithms, key sizes, or certificates cleanly without major hardware or application rewrites."),
        ("HNDL (Harvest Now, Decrypt Later)", "Capturing encrypted communications today to decrypt once cryptographically relevant quantum computers emerge."),
        ("ML-KEM (NIST FIPS 203)", "Module-Lattice Key Encapsulation Mechanism standardized for quantum-resistant key establishment."),
        ("ML-DSA (NIST FIPS 204)", "Module-Lattice Digital Signature Algorithm standardized for quantum-resistant signatures and authentication."),
        ("SLH-DSA (NIST FIPS 205)", "Stateless Hash-Based Digital Signature Algorithm suited for long-lived trust anchors and firmware signing."),
        ("CWE-338 (Weak PRNG)", "Use of cryptographically weak pseudo-random number generators that create predictable keys or nonces."),
        ("EU Cyber Resilience Act (CRA)", "EU Regulation 2024/2847 enforcing cybersecurity, SBOM, and vulnerability obligations for connected products."),
        ("MTU (Maximum Transmission Unit)", "Largest frame payload a network link transmits without fragmentation (e.g., 127 B PHY in IEEE 802.15.4)."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}:</span> {d}</div>' for t, d in glossary
    )
    refs = [
        ("[1]", "OWASP CycloneDX 1.6 Cryptographic Bill of Materials (CBOM) Specification", "https://cyclonedx.org/capabilities/cbom/"),
        ("[2]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[3]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[4]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[5]", "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
        ("[6]", "NISTIR 8259: Foundational Cybersecurity Activities for IoT Device Manufacturers", "https://csrc.nist.gov/pubs/ir/8259/final"),
        ("[7]", "European Union Cyber Resilience Act, Regulation (EU) 2024/2847 (EUR-Lex)", "https://eur-lex.europa.eu/eli/reg/2024/2847/oj"),
        ("[8]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[9]", "UK NCSC: Timelines for Migration to Post-Quantum Cryptography", "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines"),
        ("[10]", "ENISA: IoT and Smart Infrastructures Cybersecurity Guidance", "https://www.enisa.europa.eu/topics/iot-and-smart-infrastructures"),
    ]
    refs_html = "".join(
        f'<li id="ref{i + 1}"><span class="ref-num">{num}</span>{label}: <a class="ext-link" href="{url}">{url}</a></li>'
        for i, (num, label, url) in enumerate(refs)
    )
    pages.append(
        page_chrome(
            logo_qz,
            "Chapter 14 · Glossary & Verified References",
            15,
            f"""
  <div class="kicker">Chapter 14 &middot; Reference Guide</div>
  <h1 class="page-title">Glossary &amp; Primary Verified References</h1>
  <h2 class="sub" style="margin-top:4px;">Plain-English IoT &amp; CBOM Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin-top:6px;">Primary Verified Sources</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div class="scenario-box" style="margin-top:8px; padding:8px 11px;">
    <p style="margin:0; font-size:8.4pt; line-height:1.38;">
      <strong>Publication:</strong> QuantZen Knowledge Series &middot; Whitepaper 002: <em>Why IoT Manufacturers Need a Cryptographic Bill of Materials</em> (November 29, 2026 Edition) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com/resources/whitepapers</a>
    </p>
    <p style="margin:4px 0 0 0; font-size:8pt; color:#52647D; line-height:1.35;">
      <strong>Educational Disclaimer:</strong> Provided for general educational and engineering planning purposes. It does not constitute legal, regulatory, or organisation-specific compliance advice. Standards and deadlines may evolve over time.
    </p>
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Why IoT Manufacturers Need a Cryptographic Bill of Materials | QuantZen Whitepaper 002</title>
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

var attrs = doc.documentAttributes ?? [:]
attrs[PDFDocumentAttribute.titleAttribute] = "Why IoT Manufacturers Need a Cryptographic Bill of Materials"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets (QuantZen Knowledge Series: Whitepaper 002)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["IoT Security", "CBOM", "CycloneDX 1.6", "Post-Quantum Cryptography", "EU CRA", "Embedded Firmware", "QuantZen"]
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
print("POSTPROCESS_OK pages=\\(doc.pageCount) outline_children=\\(root.numberOfChildren)")
"""
    swift_src.write_text(swift_code, encoding="utf-8")
    subprocess.run(["swift", str(swift_src)], check=True)


def main():
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    html, pages = build_html()
    wc = validate_content(html, pages)
    TMP_HTML.write_text(html, encoding="utf-8")

    cmd = [
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={TMP_RAW_PDF}",
        f"file://{TMP_HTML}",
    ]
    subprocess.run(cmd, check=True)

    OUT_WEB_PDF.parent.mkdir(parents=True, exist_ok=True)
    postprocess_pdf_metadata_and_bookmarks(TMP_RAW_PDF, OUT_WEB_PDF)

    size_mb = OUT_WEB_PDF.stat().st_size / (1024 * 1024)
    print(f"[pdf] Output -> {OUT_WEB_PDF} ({size_mb:.2f} MB) | Words: {wc}")
    assert size_mb < 5.0, f"PDF exceeds 5 MB limit: {size_mb:.2f} MB"


if __name__ == "__main__":
    main()
