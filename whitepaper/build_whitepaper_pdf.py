#!/usr/bin/env python3
"""
QuantZen Knowledge Series — Whitepaper 001: THE QUANTUM ERA
Understanding the Future of Digital Security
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
import io
import os
import re
import shutil
import subprocess
from pathlib import Path

ROOT_DIR = Path("/Users/ashu2793/Documents/quantzen-website")
PUBLIC_DIR = ROOT_DIR / "quantzen-react" / "public"
OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_001_The_Quantum_Era.pdf"
OUT_WS_PDF = Path("/Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_001_The_Quantum_Era.pdf")

BUILD_DIR = Path("/tmp/qz_wp001_build")
TMP_HTML = BUILD_DIR / "whitepaper_001.html"
TMP_RAW_PDF = BUILD_DIR / "raw.pdf"

LOGO_QZ = PUBLIC_DIR / "Logo.png"
LOGO_QN = PUBLIC_DIR / "quantnexus-logo.png"
BADGE_ISO9001 = PUBLIC_DIR / "badge-iso9001.png"
BADGE_ISO27001 = PUBLIC_DIR / "badge-iso27001.png"
BADGE_DPIIT = PUBLIC_DIR / "badge-dpiit.png"
BADGE_PATENT = PUBLIC_DIR / "badge-patent.png"

FONTS_DIR = Path("/Users/ashu2793/Library/Fonts")

# Strictly block confidential investor, customer, or unverified marketing leaks
BLOCKED_LEAKS = [
    "nayak", "sun icon", "$200,000", "$200k", "$2.30", "$2.50", "8.00%",
    "68.00%", "ashish.janghel@", "8147875359", "q-day countdown", "100% unbreakable",
    "unbreakable guarantee", "buy a quantum computer",
]

BOOKMARK_TITLES = [
    (1, "Cover — The Quantum Era: Understanding the Future of Digital Security"),
    (2, "01 · Our World Runs on Digital Trust"),
    (3, "02 · What Keeps Our Digital World Safe?"),
    (4, "03 · What Is a Quantum Computer?"),
    (5, "04 · Why Today's Digital Locks May Not Be Enough"),
    (6, "05 · Steal Today. Decrypt Tomorrow."),
    (7, "06 · What Is Post-Quantum Cryptography?"),
    (8, "07 · The World Is Already Preparing"),
    (9, "08 · Who Needs to Prepare?"),
    (10, "09 · You Cannot Protect What You Cannot See"),
    (11, "10 · How AI Can Help Protect the Digital World"),
    (12, "11 · The Journey Towards Quantum-Safe Security"),
    (13, "12 · Myths and Facts"),
    (14, "13 · Building the Next Generation of Digital Trust (QuantZen)"),
    (15, "14 · Knowledge Is the First Step: Glossary & References"),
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
  font-size: 11pt;
  line-height: 1.5;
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

/* ---------------- RUNNING HEADER & FOOTER ---------------- */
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
  font-size: 8.5pt;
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
  font-size: 8.5pt;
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

/* ---------------- TYPOGRAPHY HIERARCHY ---------------- */
.kicker {
  font-size: 9pt;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 4px;
}
h1.page-title {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 24.5pt;
  line-height: 1.14;
  letter-spacing: -0.02em;
  color: #071B35;
  margin: 0 0 10px 0;
}
h2.sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 13pt;
  line-height: 1.25;
  color: #071B35;
  margin: 12px 0 5px 0;
}
p {
  margin: 0 0 8.5px 0;
}
.lead {
  font-size: 11.4pt;
  line-height: 1.52;
  color: #1B2C45;
  margin-bottom: 10px;
}
a.cite {
  color: #1262C5;
  text-decoration: none;
  font-weight: 600;
  font-size: 9pt;
  vertical-align: super;
  margin-left: 1px;
}
a.ext-link {
  color: #1262C5;
  text-decoration: underline;
}

/* ---------------- CALLOUTS, CARDS & GRIDS ---------------- */
.callout {
  background: #EAF4FC;
  border-left: 3.5px solid #1262C5;
  border-radius: 0 8px 8px 0;
  padding: 10px 14px;
  margin-top: 10px;
}
.callout-label {
  font-size: 8.5pt;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #1262C5;
  margin-bottom: 3px;
}
.callout p {
  margin: 0;
  font-size: 10.6pt;
  line-height: 1.44;
  color: #071B35;
  font-weight: 500;
}
.scenario-box {
  background: #F5F9FE;
  border: 1px solid #C9DDF4;
  border-radius: 8px;
  padding: 10px 14px;
  margin: 9px 0;
}
.scenario-tag {
  display: inline-block;
  background: #071B35;
  color: #FFFFFF;
  font-size: 8pt;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 5px;
}
.figure-wrap {
  background: #FFFFFF;
  border: 1px solid #DCE6F2;
  border-radius: 10px;
  padding: 9px 11px 7px 11px;
  margin: 10px 0 8px 0;
}
.figure-wrap svg {
  display: block;
  width: 100%;
  height: auto;
}
.fig-cap {
  font-size: 9.2pt;
  line-height: 1.35;
  color: #4A5D78;
  margin-top: 6px;
  text-align: center;
}
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 8px 0;
}
.grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 9px;
  margin: 8px 0;
}
.card {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 8px;
  padding: 9px 11px;
}
.card-title {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 600;
  font-size: 10.8pt;
  color: #071B35;
  margin-bottom: 3px;
}
.card p {
  margin: 0;
  font-size: 9.8pt;
  line-height: 1.4;
  color: #243247;
}
.ex-note {
  margin-top: 4px !important;
  font-size: 9pt !important;
  color: #1262C5 !important;
}
ul.clean-list {
  margin: 5px 0 8px 0;
  padding-left: 18px;
}
ul.clean-list li {
  margin-bottom: 4.5px;
  font-size: 10.5pt;
  line-height: 1.44;
}

/* ---------------- COVER PAGE ---------------- */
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
  letter-spacing: -0.01em;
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
  margin-top: 22px;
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
  font-size: 38pt;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: #FFFFFF;
  margin: 14px 0 8px 0;
}
.cover-sub {
  font-family: 'InterDisplay', sans-serif;
  font-weight: 500;
  font-size: 19pt;
  line-height: 1.24;
  color: #13BCE5;
  margin: 0 0 12px 0;
}
.cover-desc {
  font-size: 11.8pt;
  line-height: 1.5;
  color: #DCE9F7;
  max-width: 155mm;
  margin: 0;
}
.cover-art-box {
  margin: 18px 0 12px 0;
  border: 1px solid rgba(19, 188, 229, 0.25);
  border-radius: 12px;
  background: rgba(11, 37, 74, 0.55);
  padding: 12px;
}
.cover-meta {
  position: absolute;
  bottom: 16mm;
  left: 18mm;
  right: 18mm;
  border-top: 1px solid rgba(19, 188, 229, 0.30);
  padding-top: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 8.6pt;
  color: #BBD4EE;
  white-space: nowrap;
}
.cover-meta a {
  color: #13BCE5;
  text-decoration: none;
  font-weight: 600;
}

/* ---------------- MYTH VS FACT & TABLES ---------------- */
.mf-banner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 6px;
}
.mf-banner-m {
  background: #FFF1F1;
  border: 1px solid #F3D1D1;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: 'InterDisplay', sans-serif;
  font-size: 9pt;
  font-weight: 700;
  color: #9E2626;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mf-banner-f {
  background: #071B35;
  border: 1px solid #071B35;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: 'InterDisplay', sans-serif;
  font-size: 9pt;
  font-weight: 700;
  color: #13BCE5;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mf-row {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 8px;
  margin-bottom: 5px;
}
.mf-myth {
  background: #FFF9F9;
  border: 1px solid #F3D1D1;
  border-left: 3.5px solid #B93838;
  border-radius: 6px;
  padding: 5px 8px;
}
.mf-fact {
  background: #F4FAFF;
  border: 1px solid #C8E2F8;
  border-left: 3.5px solid #1262C5;
  border-radius: 6px;
  padding: 5px 8px;
}
.mf-tag-m {
  font-size: 7.4pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9E2626;
}
.mf-tag-f {
  font-size: 7.4pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #1262C5;
}
.mf-head {
  font-weight: 600;
  font-size: 9pt;
  color: #071B35;
  margin: 1px 0 1.5px 0;
  line-height: 1.24;
}
.mf-body {
  font-size: 8.2pt;
  line-height: 1.28;
  color: #243247;
  margin: 0;
}

/* ---------------- CREDENTIALS & GLOSSARY ---------------- */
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
  font-size: 7.8pt;
  color: #243247;
  margin-top: 3px;
  line-height: 1.2;
  font-weight: 600;
}
.gloss-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5.5px 10px;
  margin-bottom: 9px;
}
.gloss-item {
  background: #F8FBFF;
  border: 1px solid #DCE6F2;
  border-radius: 6px;
  padding: 4.5px 8px;
  font-size: 8.6pt;
  line-height: 1.32;
}
.gloss-term {
  font-weight: 700;
  color: #071B35;
}
.ref-list {
  margin: 4px 0 7px 0;
  padding: 0;
  list-style: none;
}
.ref-list li {
  font-size: 8pt;
  line-height: 1.32;
  margin-bottom: 2.5px;
  color: #243247;
}
.ref-num {
  font-weight: 700;
  color: #1262C5;
}
"""


def page_chrome(page_num: int, chapter_label: str, qz_b64: str) -> tuple[str, str]:
    hdr = f"""
    <div class="hdr">
      <div class="hdr-brand">
        <img src="{qz_b64}" alt="QuantZen"/>
        <span>QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 001</span>
      </div>
      <span>{chapter_label}</span>
    </div>"""
    ftr = f"""
    <div class="ftr">
      <span>QuantNexus Technology Private Limited &middot; <a href="https://www.quantzenpqc.com/">www.quantzenpqc.com</a></span>
      <span class="pg-badge">Page {page_num} of 15</span>
    </div>"""
    return hdr, ftr


# ==================== SVG ILLUSTRATIONS ====================

def svg_cover_trust() -> str:
    return """<svg viewBox="0 0 680 265" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="680" height="265" rx="8" fill="#092140"/>
  <circle cx="340" cy="132" r="108" fill="none" stroke="#1262C5" stroke-width="1.2" stroke-dasharray="5 5"/>
  <circle cx="340" cy="132" r="78" fill="none" stroke="#13BCE5" stroke-width="1.4" opacity="0.8"/>
  <path d="M340 48 L402 74 V130 C402 172 375 202 340 218 C305 202 278 172 278 130 V74 Z" fill="#0C2E59" stroke="#13BCE5" stroke-width="2.2"/>
  <rect x="319" y="122" width="42" height="34" rx="5" fill="#1262C5" stroke="#EAF4FC" stroke-width="1.6"/>
  <path d="M327 122 V110 C327 101 353 101 353 110 V122" fill="none" stroke="#EAF4FC" stroke-width="2.2"/>
  <circle cx="340" cy="139" r="4" fill="#FFFFFF"/>
  <!-- Left & Right Trust Nodes -->
  <line x1="145" y1="80" x2="278" y2="105" stroke="#13BCE5" stroke-width="1.4" opacity="0.7"/>
  <line x1="145" y1="132" x2="278" y2="132" stroke="#1262C5" stroke-width="1.6"/>
  <line x1="145" y1="184" x2="278" y2="158" stroke="#13BCE5" stroke-width="1.4" opacity="0.7"/>
  <line x1="402" y1="105" x2="535" y2="80" stroke="#13BCE5" stroke-width="1.4" opacity="0.7"/>
  <line x1="402" y1="132" x2="535" y2="132" stroke="#1262C5" stroke-width="1.6"/>
  <line x1="402" y1="158" x2="535" y2="184" stroke="#13BCE5" stroke-width="1.4" opacity="0.7"/>

  <rect x="38" y="64" width="110" height="32" rx="6" fill="#0F315D" stroke="#1262C5"/>
  <text x="93" y="84" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Banking &amp; Payments</text>
  <rect x="38" y="116" width="110" height="32" rx="6" fill="#0F315D" stroke="#13BCE5"/>
  <text x="93" y="136" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Private Messaging</text>
  <rect x="38" y="168" width="110" height="32" rx="6" fill="#0F315D" stroke="#1262C5"/>
  <text x="93" y="188" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Health &amp; Identity</text>

  <rect x="532" y="64" width="110" height="32" rx="6" fill="#0F315D" stroke="#1262C5"/>
  <text x="587" y="84" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Cloud &amp; Enterprise</text>
  <rect x="532" y="116" width="110" height="32" rx="6" fill="#0F315D" stroke="#13BCE5"/>
  <text x="587" y="136" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Quantum Resilience</text>
  <rect x="532" y="168" width="110" height="32" rx="6" fill="#0F315D" stroke="#1262C5"/>
  <text x="587" y="188" text-anchor="middle" fill="#EAF4FC" font-size="11" font-family="Inter,sans-serif" font-weight="600">Public Services</text>

  <text x="340" y="246" text-anchor="middle" fill="#8DE4FA" font-size="10" font-family="Inter,sans-serif" letter-spacing="2">CONFIDENTIALITY  &middot;  INTEGRITY  &middot;  AUTHENTICATION  &middot;  CRYPTO-AGILITY</text>
</svg>"""


def svg_page2_society() -> str:
    nodes = [
        (95, 42, "Internet Banking", "Account balances & transfers"),
        (95, 118, "Mobile Payments", "Card & instant checkout"),
        (95, 194, "Private Messaging", "Family & work conversations"),
        (565, 42, "Medical Records", "Appointments & lab history"),
        (565, 118, "Business Systems", "Payroll, emails & contracts"),
        (565, 194, "Government Services", "Digital ID & civic portals"),
    ]
    lines = "".join(
        f'<line x1="{230 if x<330 else 430}" y1="118" x2="{x+78 if x<330 else x-78}" y2="{y}" '
        f'stroke="#1262C5" stroke-width="1.6" stroke-dasharray="4 3"/>'
        for x, y, _, _ in nodes
    )
    boxes = "".join(
        f'<rect x="{x-82}" y="{y-23}" width="164" height="46" rx="8" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.2"/>'
        f'<text x="{x}" y="{y-4}" text-anchor="middle" fill="#071B35" font-size="11" font-weight="600" font-family="Inter,sans-serif">{t}</text>'
        f'<text x="{x}" y="{y+12}" text-anchor="middle" fill="#4A5D78" font-size="9" font-family="Inter,sans-serif">{s}</text>'
        for x, y, t, s in nodes
    )
    return f"""<svg viewBox="0 0 660 236" xmlns="http://www.w3.org/2000/svg">
  {lines}
  <circle cx="330" cy="118" r="68" fill="#071B35"/>
  <circle cx="330" cy="118" r="76" fill="none" stroke="#13BCE5" stroke-width="1.6"/>
  <circle cx="330" cy="96" r="13" fill="#EAF4FC"/>
  <path d="M306 135 C306 119 354 119 354 135" fill="#EAF4FC"/>
  <text x="330" y="155" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Everyday Citizen</text>
  <text x="330" y="169" text-anchor="middle" fill="#13BCE5" font-size="8.5" font-family="Inter,sans-serif">Digital Trust Core</text>
  {boxes}
</svg>"""


def svg_page3_crypto() -> str:
    return """<svg viewBox="0 0 660 228" xmlns="http://www.w3.org/2000/svg">
  <!-- Part A: Encryption -->
  <text x="14" y="18" fill="#1262C5" font-size="10" font-weight="700" font-family="Inter,sans-serif">A. ENCRYPTION: KEEPING INFORMATION PRIVATE IN TRANSIT</text>
  <rect x="14" y="28" width="132" height="72" rx="8" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="80" y="57" text-anchor="middle" fill="#071B35" font-size="11.5" font-weight="600" font-family="Inter,sans-serif">Sender</text>
  <text x="80" y="74" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Places readable data</text>
  <text x="80" y="86" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">into a locked box</text>

  <line x1="146" y1="64" x2="214" y2="64" stroke="#1262C5" stroke-width="2" marker-end="url(#arrB)"/>
  <rect x="218" y="28" width="224" height="72" rx="8" fill="#071B35"/>
  <rect x="236" y="47" width="32" height="28" rx="4" fill="#13BCE5"/>
  <path d="M243 47 V40 C243 33 261 33 261 40 V47" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <text x="348" y="57" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="600" font-family="Inter,sans-serif">Protected Message</text>
  <text x="348" y="74" text-anchor="middle" fill="#A8CBE8" font-size="9.2" font-family="Inter,sans-serif">Scrambled content unreadable</text>
  <text x="348" y="86" text-anchor="middle" fill="#A8CBE8" font-size="9.2" font-family="Inter,sans-serif">to unauthorised observers</text>

  <line x1="442" y1="64" x2="510" y2="64" stroke="#1262C5" stroke-width="2" marker-end="url(#arrB)"/>
  <rect x="514" y="28" width="132" height="72" rx="8" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="580" y="57" text-anchor="middle" fill="#071B35" font-size="11.5" font-weight="600" font-family="Inter,sans-serif">Intended Recipient</text>
  <text x="580" y="74" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Unlocks the box with</text>
  <text x="580" y="86" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">the matching secret key</text>

  <!-- Part B: Digital Signatures -->
  <line x1="14" y1="118" x2="646" y2="118" stroke="#DCE6F2" stroke-width="1"/>
  <text x="14" y="138" fill="#1262C5" font-size="10" font-weight="700" font-family="Inter,sans-serif">B. DIGITAL SIGNATURE: PROVING SENDER AUTHENTICITY AND INTEGRITY</text>
  <rect x="14" y="148" width="194" height="66" rx="8" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="111" y="173" text-anchor="middle" fill="#071B35" font-size="10.8" font-weight="600" font-family="Inter,sans-serif">1. Tamper-Evident Seal</text>
  <text x="111" y="191" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Signed by author with private key</text>

  <line x1="208" y1="181" x2="230" y2="181" stroke="#1262C5" stroke-width="2" marker-end="url(#arrB)"/>
  <rect x="234" y="148" width="194" height="66" rx="8" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="331" y="173" text-anchor="middle" fill="#071B35" font-size="10.8" font-weight="600" font-family="Inter,sans-serif">2. Alteration Detection</text>
  <text x="331" y="191" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Even one changed word breaks seal</text>

  <line x1="428" y1="181" x2="450" y2="181" stroke="#1262C5" stroke-width="2" marker-end="url(#arrB)"/>
  <rect x="454" y="148" width="192" height="66" rx="8" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="550" y="173" text-anchor="middle" fill="#071B35" font-size="10.8" font-weight="600" font-family="Inter,sans-serif">3. Verified Origin</text>
  <text x="550" y="191" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Proves identity (even if readable)</text>

  <defs>
    <marker id="arrB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def svg_page4_classical_vs_quantum() -> str:
    return """<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg">
  <!-- Classical Box -->
  <rect x="12" y="12" width="305" height="196" rx="10" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.4"/>
  <rect x="12" y="12" width="305" height="34" rx="10" fill="#1262C5"/>
  <text x="164" y="34" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="600" font-family="InterDisplay,sans-serif">CLASSICAL COMPUTER (Everyday Systems)</text>
  <rect x="50" y="64" width="60" height="34" rx="6" fill="#FFFFFF" stroke="#1262C5"/>
  <text x="80" y="86" text-anchor="middle" fill="#071B35" font-size="13" font-weight="700" font-family="Inter,sans-serif">Bit: 0</text>
  <text x="164" y="86" text-anchor="middle" fill="#52647D" font-size="11" font-family="Inter,sans-serif">OR</text>
  <rect x="218" y="64" width="60" height="34" rx="6" fill="#071B35"/>
  <text x="248" y="86" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700" font-family="Inter,sans-serif">Bit: 1</text>
  <text x="164" y="122" text-anchor="middle" fill="#071B35" font-size="10.2" font-weight="600" font-family="Inter,sans-serif">Clear, definite switch states (0 or 1)</text>
  <text x="164" y="144" text-anchor="middle" fill="#243247" font-size="9.4" font-family="Inter,sans-serif">&bull; Banking apps, payroll, video calls &amp; web browsers</text>
  <text x="164" y="160" text-anchor="middle" fill="#243247" font-size="9.4" font-family="Inter,sans-serif">&bull; Reliable general-purpose daily workhorse</text>
  <text x="164" y="182" text-anchor="middle" fill="#1262C5" font-size="9.4" font-weight="600" font-family="Inter,sans-serif">Remains essential for modern life</text>

  <!-- Quantum Box -->
  <rect x="343" y="12" width="305" height="196" rx="10" fill="#071B35"/>
  <rect x="343" y="12" width="305" height="34" rx="10" fill="#13BCE5"/>
  <text x="495" y="34" text-anchor="middle" fill="#071B35" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">QUANTUM COMPUTER (Specialised Lab Tool)</text>
  <circle cx="495" cy="82" r="24" fill="none" stroke="#13BCE5" stroke-width="1.6"/>
  <ellipse cx="495" cy="82" rx="24" ry="8" fill="none" stroke="#8DE4FA" stroke-width="1.2"/>
  <circle cx="495" cy="82" r="4.5" fill="#FFFFFF"/>
  <text x="495" y="122" text-anchor="middle" fill="#FFFFFF" font-size="10.2" font-weight="600" font-family="Inter,sans-serif">Qubits using quantum wave interference</text>
  <text x="495" y="144" text-anchor="middle" fill="#DCE9F7" font-size="9.4" font-family="Inter,sans-serif">&bull; Chemistry, materials science &amp; physics simulation</text>
  <text x="495" y="160" text-anchor="middle" fill="#DCE9F7" font-size="9.4" font-family="Inter,sans-serif">&bull; Specialised factoring &amp; mathematical problems</text>
  <text x="495" y="182" text-anchor="middle" fill="#8DE4FA" font-size="9.4" font-weight="600" font-family="Inter,sans-serif">Works alongside classical systems, never replaces all</text>
</svg>"""


def svg_page5_three_stages() -> str:
    return """<svg viewBox="0 0 660 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="22" width="186" height="118" rx="10" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.4"/>
  <text x="107" y="48" text-anchor="middle" fill="#1262C5" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 1 &middot; PRESENT</text>
  <text x="107" y="72" text-anchor="middle" fill="#071B35" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Today's Cryptographic</text>
  <text x="107" y="88" text-anchor="middle" fill="#071B35" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Protection</text>
  <text x="107" y="114" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">RSA &amp; ECC protect websites,</text>
  <text x="107" y="126" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">apps, and emails reliably today.</text>

  <line x1="202" y1="81" x2="232" y2="81" stroke="#1262C5" stroke-width="2.2" marker-end="url(#arrP5)"/>

  <rect x="237" y="22" width="186" height="118" rx="10" fill="#F8FBFF" stroke="#13BCE5" stroke-width="1.6"/>
  <text x="330" y="48" text-anchor="middle" fill="#1262C5" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 2 &middot; HORIZON</text>
  <text x="330" y="72" text-anchor="middle" fill="#071B35" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Future Quantum</text>
  <text x="330" y="88" text-anchor="middle" fill="#071B35" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Capability</text>
  <text x="330" y="114" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">Large fault-tolerant machines</text>
  <text x="330" y="126" text-anchor="middle" fill="#243247" font-size="9.2" font-family="Inter,sans-serif">could solve these specific puzzles.</text>

  <line x1="425" y1="81" x2="455" y2="81" stroke="#1262C5" stroke-width="2.2" marker-end="url(#arrP5)"/>

  <rect x="460" y="22" width="186" height="118" rx="10" fill="#071B35"/>
  <text x="553" y="48" text-anchor="middle" fill="#13BCE5" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 3 &middot; RESPONSE</text>
  <text x="553" y="72" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Need for Updated</text>
  <text x="553" y="88" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="InterDisplay,sans-serif">Protection</text>
  <text x="553" y="114" text-anchor="middle" fill="#DCE9F7" font-size="9.2" font-family="Inter,sans-serif">Transition complex systems early</text>
  <text x="553" y="126" text-anchor="middle" fill="#DCE9F7" font-size="9.2" font-family="Inter,sans-serif">before hardware matures.</text>

  <defs>
    <marker id="arrP5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def svg_page6_hndl() -> str:
    return """<svg viewBox="0 0 660 155" xmlns="http://www.w3.org/2000/svg">
  <line x1="40" y1="54" x2="620" y2="54" stroke="#1262C5" stroke-width="3"/>
  <circle cx="105" cy="54" r="14" fill="#1262C5"/>
  <text x="105" y="58" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter,sans-serif">1</text>
  <circle cx="330" cy="54" r="14" fill="#13BCE5"/>
  <text x="330" y="58" text-anchor="middle" fill="#071B35" font-size="11" font-weight="700" font-family="Inter,sans-serif">2</text>
  <circle cx="555" cy="54" r="14" fill="#071B35"/>
  <text x="555" y="58" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter,sans-serif">3</text>

  <text x="105" y="28" text-anchor="middle" fill="#1262C5" font-size="10.5" font-weight="700" font-family="InterDisplay,sans-serif">TODAY</text>
  <text x="330" y="28" text-anchor="middle" fill="#1262C5" font-size="10.5" font-weight="700" font-family="InterDisplay,sans-serif">INTERVENING YEARS</text>
  <text x="555" y="28" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="700" font-family="InterDisplay,sans-serif">FUTURE</text>

  <rect x="20" y="80" width="170" height="62" rx="8" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="105" y="101" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Data Collected</text>
  <text x="105" y="118" text-anchor="middle" fill="#243247" font-size="8.8" font-family="Inter,sans-serif">Unauthorised party intercepts</text>
  <text x="105" y="130" text-anchor="middle" fill="#243247" font-size="8.8" font-family="Inter,sans-serif">encrypted traffic over networks.</text>

  <rect x="245" y="80" width="170" height="62" rx="8" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="330" y="101" text-anchor="middle" fill="#071B35" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Encrypted Data Retained</text>
  <text x="330" y="118" text-anchor="middle" fill="#243247" font-size="8.8" font-family="Inter,sans-serif">Data remains stored safely on</text>
  <text x="330" y="130" text-anchor="middle" fill="#243247" font-size="8.8" font-family="Inter,sans-serif">cheap long-term storage media.</text>

  <rect x="470" y="80" width="170" height="62" rx="8" fill="#071B35"/>
  <text x="555" y="101" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Potential Decryption</text>
  <text x="555" y="118" text-anchor="middle" fill="#DCE9F7" font-size="8.8" font-family="Inter,sans-serif">Exposed if cryptography weakens</text>
  <text x="555" y="130" text-anchor="middle" fill="#DCE9F7" font-size="8.8" font-family="Inter,sans-serif">while secret still retains value.</text>
</svg>"""


def svg_page7_pqc() -> str:
    return """<svg viewBox="0 0 660 198" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="12" width="302" height="174" rx="10" fill="#F8FBFF" stroke="#B7CAE0"/>
  <rect x="14" y="12" width="302" height="32" rx="10" fill="#52647D"/>
  <text x="165" y="33" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="600" font-family="InterDisplay,sans-serif">TRADITIONAL PUBLIC-KEY LOCKS</text>
  <text x="34" y="68" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">&bull; Mathematical basis: Factoring &amp; curves</text>
  <text x="34" y="92" fill="#243247" font-size="9.6" font-family="Inter,sans-serif">&bull; Conventional computers: Very strong today</text>
  <text x="34" y="116" fill="#9E2626" font-size="9.6" font-weight="600" font-family="Inter,sans-serif">&bull; Large quantum systems: Known weakness</text>
  <text x="34" y="140" fill="#243247" font-size="9.6" font-family="Inter,sans-serif">&bull; Hardware required: Standard servers &amp; devices</text>
  <text x="34" y="164" fill="#52647D" font-size="9.2" font-family="Inter,sans-serif">Analogous to a strong mechanical lock before new tools</text>

  <rect x="344" y="12" width="302" height="174" rx="10" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.6"/>
  <rect x="344" y="12" width="302" height="32" rx="10" fill="#1262C5"/>
  <text x="495" y="33" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="600" font-family="InterDisplay,sans-serif">POST-QUANTUM CRYPTOGRAPHY (PQC)</text>
  <text x="364" y="68" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">&bull; Mathematical basis: Lattices &amp; hash structures</text>
  <text x="364" y="92" fill="#243247" font-size="9.6" font-family="Inter,sans-serif">&bull; Conventional computers: Very strong today</text>
  <text x="364" y="116" fill="#0B5F47" font-size="9.6" font-weight="600" font-family="Inter,sans-serif">&bull; Quantum systems: Engineered to resist known attacks</text>
  <text x="364" y="140" fill="#071B35" font-size="9.6" font-weight="600" font-family="Inter,sans-serif">&bull; Hardware required: Ordinary servers &amp; phones</text>
  <text x="364" y="164" fill="#1262C5" font-size="9.2" font-weight="600" font-family="Inter,sans-serif">Deployable now without waiting for quantum hardware</text>
</svg>"""


def svg_page8_timeline() -> str:
    items = [
        (68, "2023-2031", "India NQM", "National R&D programme"),
        (178, "Aug 2024", "NIST Standards", "FIPS 203, 204 & 205"),
        (292, "Mar 2025", "UK NCSC Guide", "Roadmap published"),
        (406, "2028", "UK Phase 1", "Discovery & planning"),
        (510, "2031", "UK Phase 2", "Priority migration"),
        (606, "2035", "UK Target", "Migration completion"),
    ]
    pts = []
    for x, yr, title, sub in items:
        pts.append(
            f'<circle cx="{x}" cy="58" r="7" fill="#1262C5" stroke="#FFFFFF" stroke-width="2"/>'
            f'<rect x="{x-46}" y="12" width="92" height="32" rx="6" fill="#071B35"/>'
            f'<text x="{x}" y="32" text-anchor="middle" fill="#13BCE5" font-size="10" font-weight="700" font-family="InterDisplay,sans-serif">{yr}</text>'
            f'<text x="{x}" y="82" text-anchor="middle" fill="#071B35" font-size="9.5" font-weight="700" font-family="Inter,sans-serif">{title}</text>'
            f'<text x="{x}" y="95" text-anchor="middle" fill="#52647D" font-size="8.2" font-family="Inter,sans-serif">{sub}</text>'
        )
    return f"""<svg viewBox="0 0 660 112" xmlns="http://www.w3.org/2000/svg">
  <line x1="36" y1="58" x2="626" y2="58" stroke="#13BCE5" stroke-width="2.5"/>
  {''.join(pts)}
</svg>"""


def svg_page9_sectors() -> str:
    return """<svg viewBox="0 0 660 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="330" cy="75" r="46" fill="#071B35" stroke="#13BCE5" stroke-width="2"/>
  <text x="330" y="71" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="InterDisplay,sans-serif">QUANTUM-SAFE</text>
  <text x="330" y="85" text-anchor="middle" fill="#13BCE5" font-size="9" font-weight="600" font-family="Inter,sans-serif">ECOSYSTEM</text>

  <line x1="284" y1="58" x2="180" y2="30" stroke="#1262C5" stroke-width="1.4"/>
  <line x1="280" y1="75" x2="180" y2="75" stroke="#1262C5" stroke-width="1.4"/>
  <line x1="284" y1="92" x2="180" y2="120" stroke="#1262C5" stroke-width="1.4"/>
  <line x1="376" y1="58" x2="480" y2="30" stroke="#1262C5" stroke-width="1.4"/>
  <line x1="380" y1="75" x2="480" y2="75" stroke="#1262C5" stroke-width="1.4"/>
  <line x1="376" y1="92" x2="480" y2="120" stroke="#1262C5" stroke-width="1.4"/>

  <rect x="20" y="13" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="100" y="33" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Banking &amp; Fintech</text>
  <rect x="20" y="59" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="100" y="79" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Telecommunications</text>
  <rect x="20" y="105" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="100" y="125" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Healthcare Systems</text>

  <rect x="480" y="13" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="560" y="33" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Government &amp; Infrastructure</text>
  <rect x="480" y="59" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="560" y="79" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Semiconductors &amp; Embedded</text>
  <rect x="480" y="105" width="160" height="32" rx="6" fill="#EAF4FC" stroke="#1262C5"/>
  <text x="560" y="125" text-anchor="middle" fill="#071B35" font-size="10" font-weight="600" font-family="Inter,sans-serif">Enterprise Software &amp; Cloud</text>
</svg>"""


def svg_page10_cbom() -> str:
    steps = [
        ("1. Discover", "Locate hidden locks"),
        ("2. Inventory", "Build central CBOM"),
        ("3. Assess", "Check dependencies"),
        ("4. Prioritise", "Rank data lifetime"),
        ("5. Modernise", "Enable crypto-agility"),
    ]
    out = []
    for i, (t, s) in enumerate(steps):
        x = 12 + i * 128
        fill = "#071B35" if i == 4 else ("#1262C5" if i == 1 else "#EAF4FC")
        tc = "#FFFFFF" if i in (1, 4) else "#071B35"
        sc = "#C9E6FF" if i in (1, 4) else "#243247"
        out.append(
            f'<rect x="{x}" y="18" width="114" height="72" rx="8" fill="{fill}" stroke="#1262C5" stroke-width="1.2"/>'
            f'<text x="{x+57}" y="47" text-anchor="middle" fill="{tc}" font-size="11" font-weight="700" font-family="InterDisplay,sans-serif">{t}</text>'
            f'<text x="{x+57}" y="66" text-anchor="middle" fill="{sc}" font-size="9" font-family="Inter,sans-serif">{s}</text>'
        )
        if i < 4:
            out.append(f'<line x1="{x+115}" y1="54" x2="{x+126}" y2="54" stroke="#1262C5" stroke-width="2" marker-end="url(#arrP10)"/>')
    return f"""<svg viewBox="0 0 658 108" xmlns="http://www.w3.org/2000/svg">
  {''.join(out)}
  <defs>
    <marker id="arrP10" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def svg_page11_agentic_ai() -> str:
    nodes = [
        ("Discover", "Scan assets & patterns"),
        ("Analyse", "Correlate risk context"),
        ("Recommend", "Rank remediation path"),
        ("Verify", "Confirm upgrade safety"),
    ]
    boxes = []
    for i, (t, s) in enumerate(nodes):
        x = 18 + i * 160
        boxes.append(
            f'<rect x="{x}" y="68" width="136" height="62" rx="8" fill="#F8FBFF" stroke="#1262C5" stroke-width="1.4"/>'
            f'<text x="{x+68}" y="94" text-anchor="middle" fill="#071B35" font-size="11.5" font-weight="700" font-family="InterDisplay,sans-serif">{t}</text>'
            f'<text x="{x+68}" y="112" text-anchor="middle" fill="#243247" font-size="9" font-family="Inter,sans-serif">{s}</text>'
            f'<line x1="{x+68}" y1="48" x2="{x+68}" y2="67" stroke="#13BCE5" stroke-width="1.6" stroke-dasharray="3 2"/>'
        )
        if i < 3:
            boxes.append(f'<line x1="{x+137}" y1="99" x2="{x+158}" y2="99" stroke="#1262C5" stroke-width="2" marker-end="url(#arrP11)"/>')
    return f"""<svg viewBox="0 0 658 144" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="10" width="616" height="38" rx="8" fill="#071B35"/>
  <text x="326" y="33" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="600" font-family="InterDisplay,sans-serif">HUMAN OVERSIGHT, AUTHORISATION &amp; ACCOUNTABILITY LAYER</text>
  {''.join(boxes)}
  <defs>
    <marker id="arrP11" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def svg_page12_roadmap() -> str:
    steps = [
        ("STEP 1", "Understand", "Educate leaders"),
        ("STEP 2", "Discover", "Map digital locks"),
        ("STEP 3", "Prioritise", "Protect long-lived data"),
        ("STEP 4", "Plan", "Engage vendors early"),
        ("STEP 5", "Test & Migrate", "Validate safely first"),
        ("STEP 6", "Verify & Monitor", "Maintain evidence"),
    ]
    cards = []
    for i, (st, t, s) in enumerate(steps):
        col = i % 3
        row = i // 3
        x = 12 + col * 218
        y = 10 + row * 72
        fill = "#071B35" if i == 5 else "#EAF4FC"
        tc = "#FFFFFF" if i == 5 else "#071B35"
        kc = "#13BCE5" if i == 5 else "#1262C5"
        sc = "#DCE9F7" if i == 5 else "#243247"
        cards.append(
            f'<rect x="{x}" y="{y}" width="198" height="58" rx="8" fill="{fill}" stroke="#1262C5" stroke-width="1.2"/>'
            f'<text x="{x+12}" y="{y+18}" fill="{kc}" font-size="8.5" font-weight="700" font-family="Inter,sans-serif">{st}</text>'
            f'<text x="{x+12}" y="{y+35}" fill="{tc}" font-size="11" font-weight="700" font-family="InterDisplay,sans-serif">{t}</text>'
            f'<text x="{x+12}" y="{y+49}" fill="{sc}" font-size="8.8" font-family="Inter,sans-serif">{s}</text>'
        )
        if col < 2:
            cards.append(f'<line x1="{x+199}" y1="{y+29}" x2="{x+216}" y2="{y+29}" stroke="#1262C5" stroke-width="2" marker-end="url(#arrP12)"/>')
    cards.append('<path d="M547 68 V74 H111 V80" fill="none" stroke="#13BCE5" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arrP12)"/>')
    return f"""<svg viewBox="0 0 658 148" xmlns="http://www.w3.org/2000/svg">
  {''.join(cards)}
  <defs>
    <marker id="arrP12" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def svg_page14_quantzen() -> str:
    return """<svg viewBox="0 0 660 156" xmlns="http://www.w3.org/2000/svg">
  <rect x="12" y="14" width="196" height="126" rx="10" fill="#EAF4FC" stroke="#1262C5" stroke-width="1.5"/>
  <text x="110" y="39" text-anchor="middle" fill="#1262C5" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 1</text>
  <text x="110" y="61" text-anchor="middle" fill="#071B35" font-size="16" font-weight="700" font-family="InterDisplay,sans-serif">VERIFY</text>
  <text x="110" y="84" text-anchor="middle" fill="#243247" font-size="9.4" font-family="Inter,sans-serif">Discover cryptographic assets,</text>
  <text x="110" y="98" text-anchor="middle" fill="#243247" font-size="9.4" font-family="Inter,sans-serif">dependencies, and security</text>
  <text x="110" y="112" text-anchor="middle" fill="#243247" font-size="9.4" font-family="Inter,sans-serif">weaknesses in private environments.</text>

  <line x1="210" y1="77" x2="230" y2="77" stroke="#1262C5" stroke-width="2.4" marker-end="url(#arrP14)"/>

  <rect x="234" y="14" width="196" height="126" rx="10" fill="#1262C5"/>
  <text x="332" y="39" text-anchor="middle" fill="#A8D8FF" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 2</text>
  <text x="332" y="61" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700" font-family="InterDisplay,sans-serif">ROUTE</text>
  <text x="332" y="84" text-anchor="middle" fill="#EAF4FC" font-size="9.4" font-family="Inter,sans-serif">Assess crypto-agility readiness</text>
  <text x="332" y="98" text-anchor="middle" fill="#EAF4FC" font-size="9.4" font-family="Inter,sans-serif">and help identify safe migration</text>
  <text x="332" y="112" text-anchor="middle" fill="#EAF4FC" font-size="9.4" font-family="Inter,sans-serif">and remediation pathways.</text>

  <line x1="432" y1="77" x2="452" y2="77" stroke="#13BCE5" stroke-width="2.4" marker-end="url(#arrP14)"/>

  <rect x="456" y="14" width="192" height="126" rx="10" fill="#071B35"/>
  <text x="552" y="39" text-anchor="middle" fill="#13BCE5" font-size="9" font-weight="700" font-family="Inter,sans-serif">STAGE 3</text>
  <text x="552" y="61" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700" font-family="InterDisplay,sans-serif">PROVE</text>
  <text x="552" y="84" text-anchor="middle" fill="#DCE9F7" font-size="9.4" font-family="Inter,sans-serif">Support verification checks,</text>
  <text x="552" y="98" text-anchor="middle" fill="#DCE9F7" font-size="9.4" font-family="Inter,sans-serif">tamper-evident security records,</text>
  <text x="552" y="112" text-anchor="middle" fill="#DCE9F7" font-size="9.4" font-family="Inter,sans-serif">and governance assurance.</text>

  <defs>
    <marker id="arrP14" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5"/>
    </marker>
  </defs>
</svg>"""


def build_html() -> tuple[str, list[str]]:
    qz_b64 = resize_png_b64(LOGO_QZ, 256)
    qn_b64 = resize_png_b64(LOGO_QN, 420)
    b9001 = resize_png_b64(BADGE_ISO9001, 480)
    b27001 = resize_png_b64(BADGE_ISO27001, 480)
    bdpiit = resize_png_b64(BADGE_DPIIT, 480)
    bpat = resize_png_b64(BADGE_PATENT, 480)

    pages: list[str] = []

    # PAGE 01 — COVER
    pages.append(f"""
<div class="page cover-page">
  <div class="cover-logos">
    <div class="cover-brand-left">
      <img src="{qz_b64}" alt="QuantZen Logo"/>
      <div>
        <div class="cover-brand-name">QuantZen&trade;</div>
        <div class="cover-brand-sub">Digital Security Knowledge Series</div>
      </div>
    </div>
    <div class="cover-qn-pill">
      <img src="{qn_b64}" alt="QuantNexus Technology Private Limited Logo"/>
    </div>
  </div>

  <div class="cover-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 001</div>
  <h1 class="cover-h1">THE QUANTUM ERA</h1>
  <div class="cover-sub">Understanding the Future of Digital Security</div>
  <p class="cover-desc">
    A non-technical guide to quantum computing, post-quantum cryptography, artificial intelligence and the future of digital trust. Designed for citizens, business leaders, banking directors, educators, policymakers and technology stewards.
  </p>

  <div class="cover-art-box">
    {svg_cover_trust()}
  </div>

  <div class="cover-meta">
    <div>
      <strong>November 2026 Edition</strong> &nbsp;&middot;&nbsp; Knowledge Series 001
    </div>
    <div>
      QuantNexus Technology Private Limited &nbsp;&middot;&nbsp; <a href="https://www.quantzenpqc.com/">www.quantzenpqc.com</a>
    </div>
  </div>
</div>""")

    # PAGE 02 — OUR WORLD RUNS ON DIGITAL TRUST
    h, f = page_chrome(2, "Our World Runs on Digital Trust", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 01 &middot; Why Digital Security Matters</div>
  <h1 class="page-title">Our World Runs on Digital Trust</h1>
  <p class="lead">
    Consider an ordinary morning. Within thirty minutes of waking up, a person might check a savings account balance on a smartphone, reply to a private family message, pay for groceries with a mobile app, open work emails, and book a doctor's appointment online. None of those daily steps requires thinking about computer security, yet every step succeeds only because invisible digital safeguards keep information safe.
  </p>
  <p>
    Modern societies depend on digital infrastructure across six pillars: <strong>internet banking</strong> for everyday commerce, <strong>mobile payments</strong> at local shops, <strong>private communications</strong> between families and teams, <strong>medical information</strong> kept confidential between patients and clinics, <strong>business operations</strong> connecting global suppliers, and <strong>government services</strong> issuing identity records and civic benefits.
  </p>

  <div class="figure-wrap">
    {svg_page2_society()}
    <div class="fig-cap">Figure 1. Connected Digital Society: everyday banking, health, messaging, business and civic services rely on three quiet promises of digital trust.</div>
  </div>

  <p>
    At its heart, digital security upholds three simple everyday promises. <strong>Confidentiality</strong> means private details stay readable only to authorised people, like sealing a personal letter inside an opaque envelope. <strong>Integrity</strong> ensures information cannot be silently altered on its way from sender to receiver. <strong>Authentication</strong> confirms you are communicating with your genuine bank, colleague, or hospital rather than an impersonator.
  </p>

  <div class="callout">
    <div class="callout-label">Key Takeaway</div>
    <p>Digital security is not simply an IT problem. It is the invisible foundation of commerce, healthcare, civic life and modern society.</p>
  </div>
  {f}
</div>""")

    # PAGE 03 — WHAT KEEPS OUR DIGITAL WORLD SAFE?
    h, f = page_chrome(3, "What Keeps Our Digital World Safe?", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 02 &middot; Everyday Foundations</div>
  <h1 class="page-title">What Keeps Our Digital World Safe?</h1>
  <p class="lead">
    Behind every banking portal, video call, and hospital record sits <strong>cryptography</strong>, the science of protecting information so unauthorised observers cannot read or forge it.<a class="cite" href="#ref1">[1]</a> Rather than mathematical formulas, everyday physical tools explain clearly how cryptography works in practice.
  </p>

  <div class="grid-3">
    <div class="card">
      <div class="card-title">Encryption (Locked Box)</div>
      <p>Turns a plain message into unreadable scrambled text, much like placing a letter inside a sturdy locked box or sealed envelope that only the right secret key can open.</p>
    </div>
    <div class="card">
      <div class="card-title">Authentication (Verified ID)</div>
      <p>Establishes who or what you are genuinely speaking with before sharing sensitive data, confirming an online banking portal belongs to your real bank.</p>
    </div>
    <div class="card">
      <div class="card-title">Digital Signature (Tamper Seal)</div>
      <p>Functions like a tamper-evident handwritten signature on a contract, proving who approved a digital file and revealing whether a single character was changed.</p>
    </div>
  </div>

  <div class="figure-wrap">
    {svg_page3_crypto()}
    <div class="fig-cap">Figure 2. Encryption protects secrecy during transit (Panel A), whereas digital signatures verify sender authenticity and file integrity (Panel B).</div>
  </div>

  <p>
    A common misconception treats encryption and digital signatures as interchangeable. In reality, different cryptographic methods perform distinct tasks.<a class="cite" href="#ref1">[1]</a> A software update from a laptop manufacturer does not need secrecy when downloaded publicly, yet your computer checks its <strong>digital signature</strong> to verify the file genuinely came from the manufacturer and was not altered along the way. Conversely, when you enter a bank password, your device pairs authentication with <strong>encryption</strong> so nobody along the internet path can inspect what you typed.
  </p>
  {f}
</div>""")

    # PAGE 04 — WHAT IS A QUANTUM COMPUTER?
    h, f = page_chrome(4, "A New Kind of Computer Is Emerging", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 03 &middot; Understanding Quantum Computing</div>
  <h1 class="page-title">What Is a Quantum Computer?</h1>
  <p class="lead">
    Every smartphone, laptop, and corporate server processes information using microscopic switches called <strong>bits</strong>. Each bit holds one clear value at a time, represented as either a zero or a one. Combinations of billions of those switches allow ordinary computers to run banking ledgers, spreadsheets, and video streams reliably.
  </p>
  <p>
    A <strong>quantum computer</strong> operates on completely different physical rules. Instead of standard switches, it stores information in <strong>quantum bits</strong>, known as <strong>qubits</strong>, built from subatomic particles governed by quantum physics. Rather than simply testing every possible answer at once—a popular but inaccurate simplification—quantum machines arrange wave-like probabilities so wrong answers cancel out and useful solutions stand out for specific problem types.
  </p>

  <div class="figure-wrap">
    {svg_page4_classical_vs_quantum()}
    <div class="fig-cap">Figure 3. Classical computers operate on definite binary bits for everyday work, whereas quantum systems apply qubits to specialised scientific and mathematical tasks.</div>
  </div>

  <h2 class="sub">Promising Real-World Applications</h2>
  <p>
    Because quantum computers act as specialised scientific tools rather than faster laptops, researchers expect them to serve specific fields alongside classical systems:<a class="cite" href="#ref12">[12]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Medicine &amp; Materials Discovery</div>
      <p>Simulating molecular behaviour to help design new medicines, battery chemistries, and agricultural fertilisers.</p>
    </div>
    <div class="card">
      <div class="card-title">Scientific Simulation &amp; Optimisation</div>
      <p>Modelling climate systems, complex logistics routing, and mathematical problems studied in cryptography research.</p>
    </div>
  </div>
  <p style="margin-top:6px;">
    Quantum computers are <strong>not universally faster</strong> and will not automatically replace your desktop computer, mobile phone, or core banking database.
  </p>
  {f}
</div>""")

    # PAGE 05 — WHY TODAY'S DIGITAL LOCKS MAY NOT BE ENOUGH
    h, f = page_chrome(5, "Why Today's Digital Locks May Not Be Enough", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 04 &middot; The Cryptographic Challenge</div>
  <h1 class="page-title">Why Today's Digital Locks May Not Be Enough</h1>
  <p class="lead">
    Much of the internet's everyday security depends on a family of techniques called <strong>public-key cryptography</strong>.<a class="cite" href="#ref1">[1]</a> These methods allow two strangers—such as your web browser and a bank website—to verify identities and agree on a private key over an open public network without meeting in person first.
  </p>
  <p>
    Public-key cryptography protects data by relying on mathematical puzzles that conventional computers find extraordinarily slow to reverse. Two prominent global standards built on these puzzles are <strong>RSA</strong> (named after researchers Rivest, Shamir, and Adleman) and <strong>Elliptic-Curve Cryptography</strong> (often shortened to <strong>ECC</strong>). Think of a sturdy steel padlock built to withstand every known hand tool: when an entirely new category of power tool is invented years later, the same lock may no longer offer its original margin of safety.
  </p>

  <div class="figure-wrap">
    {svg_page5_three_stages()}
    <div class="fig-cap">Figure 4. The three-stage risk outlook: transitioning public-key safeguards before future large-scale quantum hardware reaches maturity.</div>
  </div>

  <p>
    Established mathematical research shows that a sufficiently large, stable quantum computer—often called a <strong>cryptographically relevant quantum computer</strong>—could solve the specific mathematical puzzles behind RSA and ECC efficiently.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref8">[8]</a> Achieving that capability requires monumental engineering scale and error correction; <strong>today's experimental quantum hardware cannot break production banking encryption or ECC at scale</strong>. Furthermore, quantum computers affect different types of cryptography differently: public-key locks face fundamental exposure, while symmetric encryption (using shared secret keys) is generally much easier to reinforce with larger keys.<a class="cite" href="#ref1">[1]</a>
  </p>

  <div class="callout">
    <div class="callout-label">Key Takeaway</div>
    <p>The arrival timeline for large-scale quantum computers remains uncertain, but the practical engineering challenge of preparing global systems is real.</p>
  </div>
  {f}
</div>""")

    # PAGE 06 — STEAL TODAY. DECRYPT TOMORROW.
    h, f = page_chrome(6, "Steal Today. Decrypt Tomorrow.", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 05 &middot; Long-Lived Information Risk</div>
  <h1 class="page-title">Steal Today. Decrypt Tomorrow.</h1>
  <p class="lead">
    If sufficiently powerful quantum computers do not exist today, why are national cybersecurity agencies advising organisations to plan ahead now? The answer centres on a long-horizon risk known as <strong>Harvest Now, Decrypt Later</strong> (abbreviated <strong>HNDL</strong>).<a class="cite" href="#ref8">[8]</a>
  </p>

  <div class="scenario-box">
    <div class="scenario-tag">Illustrative Scenario &middot; Hypothetical Example</div>
    <p style="margin-bottom:0; font-size:10.3pt;">
      Imagine a confidential hospital treatment record or a sensitive five-year industrial patent blueprint transmitted across a public network today. Even though the file is properly locked using current encryption, an unauthorised party silently records and saves a copy of that scrambled transmission. Today, the attacker cannot read it. Ten years later, if a stronger computing tool weakens the older public-key method that helped protect that session, and if the attacker retained enough captured data, they could attempt to unlock those archived secrets years after the file was originally sent.
    </p>
  </div>

  <div class="figure-wrap">
    {svg_page6_hndl()}
    <div class="fig-cap">Figure 5. Harvest Now, Decrypt Later (HNDL): information intercepted today can face delayed exposure if its secrecy lifespan outlasts current cryptographic strength.</div>
  </div>

  <h2 class="sub">Information With Long Confidentiality Lifetimes</h2>
  <p>
    No validated calendar date exists for a successful quantum attack against real-world encryption.<a class="cite" href="#ref8">[8]</a> Still, cybersecurity agencies highlight five categories where secrecy must endure for decades, giving Harvest Now, Decrypt Later risks special priority:<a class="cite" href="#ref8">[8]</a>
  </p>
  <ul class="clean-list">
    <li><strong>Medical records and genetic data</strong> that stay personally sensitive throughout a patient's lifetime.</li>
    <li><strong>Government intelligence and civic records</strong> classified for ten to thirty years or longer.</li>
    <li><strong>Intellectual property and trade secrets</strong> covering pharmaceuticals, manufacturing designs, and research.</li>
    <li><strong>Long-term financial dossiers</strong> and corporate merger negotiations spanning multi-year agreements.</li>
    <li><strong>Personal identity credentials</strong> such as passport histories and foundational national ID records.</li>
  </ul>
  {f}
</div>""")

    # PAGE 07 — WHAT IS POST-QUANTUM CRYPTOGRAPHY?
    h, f = page_chrome(7, "What Is Post-Quantum Cryptography?", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 06 &middot; The Solution Path</div>
  <h1 class="page-title">What Is Post-Quantum Cryptography?</h1>
  <p class="lead">
    <strong>Post-quantum cryptography</strong> (widely shortened to <strong>PQC</strong>) refers to a new generation of mathematical locks designed to protect data against known attacks from both today's conventional computers and future large-scale quantum computers.<a class="cite" href="#ref1">[1]</a>
  </p>
  <p>
    Think of upgrading an older front-door lock to a reinforced modern lock built to resist both standard lockpicks and specialised industrial tools—without tearing down or rebuilding the house. Crucially, <strong>post-quantum cryptography runs as software and firmware on ordinary computers</strong>.<a class="cite" href="#ref1">[1]</a> Banks, hospitals, and businesses do not purchase quantum computers to use PQC; their existing laptops, smartphones, and servers perform the upgraded protections.
  </p>

  <div class="figure-wrap">
    {svg_page7_pqc()}
    <div class="fig-cap">Figure 6. Comparing traditional public-key locks with post-quantum cryptography: both operate on conventional hardware, while PQC adds resilience against known quantum algorithms.</div>
  </div>

  <h2 class="sub">What Real-World Migration Actually Involves</h2>
  <p>
    Upgrading to post-quantum security reaches beyond swapping a single line of software code. Across a real organisation, transition planning touches software libraries, secure internet communication protocols, digital identity certificates, specialised banking security chips, and daily engineering checks.<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref10">[10]</a> Some modern cloud tools can upgrade smoothly through software updates, whereas older hardware devices may require structured replacement over time. Moreover, no cryptographic standard is ever described as permanently unbreakable; real security always depends on careful engineering, proper key protection, and periodic review.<a class="cite" href="#ref1">[1]</a>
  </p>

  <div class="callout">
    <div class="callout-label">Key Takeaway</div>
    <p>Quantum-resistant protection can be standardised, tested and deployed on conventional computers long before large-scale quantum hardware arrives.</p>
  </div>
  {f}
</div>""")

    # PAGE 08 — THE WORLD IS ALREADY PREPARING
    h, f = page_chrome(8, "The World Is Already Preparing", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 07 &middot; International Standards &amp; Preparedness</div>
  <h1 class="page-title">The World Is Already Preparing</h1>
  <p class="lead">
    For digital systems across different countries and banks to communicate safely, everyone must follow shared, carefully tested rules called international standards. Over several years of open scientific peer review, global cybersecurity bodies have established the first generation of quantum-resistant standards.<a class="cite" href="#ref2">[2]</a>
  </p>
  <p>
    In August 2024, the United States <strong>National Institute of Standards and Technology</strong> (known as <strong>NIST</strong>) published its first three finalised post-quantum cryptography standards:<a class="cite" href="#ref2">[2]</a>
  </p>

  <div class="grid-3">
    <div class="card">
      <div class="card-title">Secure Key Setup</div>
      <p><strong>FIPS 203 (ML-KEM)</strong> helps two parties agree on a shared secret key safely across open networks for encrypted sessions.<a class="cite" href="#ref3">[3]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Digital Signatures</div>
      <p><strong>FIPS 204 (ML-DSA)</strong> serves as the primary general-purpose standard for authenticating identity and file integrity.<a class="cite" href="#ref4">[4]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Backup Signatures</div>
      <p><strong>FIPS 205 (SLH-DSA)</strong> provides an independent, hash-based signature alternative for long-term diversity.<a class="cite" href="#ref5">[5]</a></p>
    </div>
  </div>

  <div class="figure-wrap">
    {svg_page8_timeline()}
    <div class="fig-cap">Figure 7. Documented international preparedness milestones across India's National Quantum Mission, NIST standards (including IR 8547 transition guidance), and UK NCSC planning dates.</div>
  </div>

  <p>
    Alongside NIST technical guidance (including <strong>NIST IR 8547</strong> on long-term transition planning and NCCoE implementation guides),<a class="cite" href="#ref6">[6]</a><a class="cite" href="#ref7">[7]</a> governments are publishing advisory roadmaps. For example, in March 2025 the <strong>UK National Cyber Security Centre (NCSC)</strong> set illustrative milestones targeting discovery and migration planning by <strong>2028</strong>, priority system upgrades by <strong>2031</strong>, and full completion by <strong>2035</strong>.<a class="cite" href="#ref9">[9]</a> These milestones are UK planning guidance rather than universal mandates or predictions of quantum attacks. Complementing efforts from CISA,<a class="cite" href="#ref8">[8]</a> ENISA,<a class="cite" href="#ref10">[10]</a> and the ITU,<a class="cite" href="#ref11">[11]</a> India's <strong>National Quantum Mission</strong> invests &#8377;6,003.65 crore (2023 to 2031) into quantum computing and secure quantum research.<a class="cite" href="#ref12">[12]</a> <em>(References reflect public documentation and do not imply endorsement of QuantZen.)</em>
  </p>
  {f}
</div>""")

    # PAGE 09 — WHO NEEDS TO PREPARE?
    h, f = page_chrome(9, "Who Needs to Prepare?", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 08 &middot; Sector Impact Overview</div>
  <h1 class="page-title">Who Needs to Prepare?</h1>
  <p class="lead">
    Because digital locks sit inside almost every connected system, post-quantum readiness applies across six major sectors. Actual urgency differs for each organisation based on architecture, data sensitivity, and asset lifespan.<a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref10">[10]</a>
  </p>

  <div class="figure-wrap">
    {svg_page9_sectors()}
    <div class="fig-cap">Figure 8. Six interconnected sectors preparing cryptographic systems for long-term resilience.</div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Banking and Fintech</div>
      <p>Protect payment networks, mobile banking logins, and interbank links.</p>
      <p class="ex-note">Illustrative Example: A retail bank reviews payment gateway certificates that protect customer account requests.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Telecommunications</div>
      <p>Protect national fibre backbones, mobile authentication, and subscriber links.</p>
      <p class="ex-note">Illustrative Example: A mobile operator inventories SIM provisioning keys deployed across regional towers.</p>
    </div>
    <div class="card">
      <div class="card-title">3. Healthcare</div>
      <p>Protect sensitive patient histories requiring privacy for many decades.</p>
      <p class="ex-note">Illustrative Example: A hospital network safeguards long-term diagnostic archives shared between partner clinics.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Government &amp; Critical Infrastructure</div>
      <p>Protect citizen registries, energy grids, and transport controls.</p>
      <p class="ex-note">Illustrative Example: A municipal utility audits digital signatures used before updating grid controllers.</p>
    </div>
    <div class="card">
      <div class="card-title">5. Semiconductors &amp; Embedded Systems</div>
      <p>Plan compatibility for chips and field hardware running for 10 to 15 years.</p>
      <p class="ex-note">Illustrative Example: An industrial sensor maker checks chip memory limits for larger modern signatures.</p>
    </div>
    <div class="card">
      <div class="card-title">6. Enterprise Software &amp; Cloud</div>
      <p>Trace hidden cryptographic dependencies inside software products and APIs.</p>
      <p class="ex-note">Illustrative Example: A business software team discovers an older library hiding inside a third-party toolkit.</p>
    </div>
  </div>
  {f}
</div>""")

    # PAGE 10 — YOU CANNOT PROTECT WHAT YOU CANNOT SEE
    h, f = page_chrome(10, "You Cannot Protect What You Cannot See", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 09 &middot; Cryptographic Visibility &amp; Agility</div>
  <h1 class="page-title">You Cannot Protect What You Cannot See</h1>
  <p class="lead">
    Imagine managing security for a multi-storey office campus. Before hiring locksmiths to install stronger doors, the owner must count every entrance, inspect every existing lock type, and identify which rooms hold confidential files. In software and networks, this essential first stage is called <strong>cryptographic discovery</strong>.<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref8">[8]</a>
  </p>
  <p>
    Over the years, organisations accumulate thousands of hidden digital locks buried across mobile apps, vendor packages, cloud setups, and servers. Recording them in a clear, structured register produces a <strong>Cryptographic Bill of Materials</strong> (abbreviated <strong>CBOM</strong>).<a class="cite" href="#ref13">[13]</a> Much like an ingredient list on packaged food, a CBOM helps leadership answer five critical questions:
  </p>
  <ul class="clean-list">
    <li>Where cryptography is active across applications, servers, and supplier software.</li>
    <li>Which older or modern lock algorithms are currently running.</li>
    <li>Which customer services or internal processes depend directly on each lock.</li>
    <li>Which legacy systems have memory limits or hidden secrets needing investigation.</li>
    <li>Where upgrade priorities matter most for long-lived or regulated information.</li>
  </ul>

  <div class="figure-wrap">
    {svg_page10_cbom()}
    <div class="fig-cap">Figure 9. From hidden complexity to structured agility: building an inventory supports targeted modernisation without guesswork.</div>
  </div>

  <p>
    Closely linked to discovery is <strong>crypto-agility</strong>: designing software and networks so cryptographic mechanisms can be swapped safely whenever standards evolve, without rebuilding entire systems from scratch.<a class="cite" href="#ref10">[10]</a> <em>Note on accuracy:</em> automated discovery greatly improves visibility across software and infrastructure, though no automated scan guarantees every custom asset or undocumented hardware module is detected without complementary human review.
  </p>
  {f}
</div>""")

    # PAGE 11 — HOW AI CAN HELP PROTECT THE DIGITAL WORLD
    h, f = page_chrome(11, "How AI Can Help Protect the Digital World", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 10 &middot; Artificial Intelligence in Security Operations</div>
  <h1 class="page-title">How AI Can Help Protect the Digital World</h1>
  <p class="lead">
    Many organisations oversee thousands of software updates and security alerts every week—far more than small human teams can sort manually. <strong>Artificial intelligence</strong> (<strong>AI</strong>) helps teams spot patterns across huge piles of technical data in seconds, much like an experienced research assistant organising boxes of paperwork before a manager reviews them.
  </p>
  <p>
    A newer capability, known as <strong>Agentic AI</strong>, moves beyond answering one-off questions. Rather than waiting for every tiny instruction, an agentic AI workflow can pursue a defined operational goal through coordinated steps: calling approved diagnostic tools, inspecting what each check found, and adapting its next verification step cleanly under strict rules.
  </p>

  <div class="figure-wrap">
    {svg_page11_agentic_ai()}
    <div class="fig-cap">Figure 10. Multi-step Agentic AI security workflow governed continuously by human authorisation, controls and oversight.</div>
  </div>

  <h2 class="sub">Supporting Security Teams &mdash; With Essential Guardrails</h2>
  <p>
    When properly controlled, AI workflows support teams by discovering exposed security weaknesses, filtering large technical logs, helping prioritise urgent risks, suggesting remediation steps, preparing structured verification evidence, and maintaining continuous checks across releases.
  </p>
  <p>
    Yet clarity about limits matters equally: <strong>AI does not independently guarantee cybersecurity</strong>. Automated models can make mistakes or misread unusual environments. Every security finding still needs structured technical validation, testing must occur only inside strictly authorised environments, confidential keys and personal data must stay protected, and meaningful production changes require deliberate <strong>human accountability and approval</strong>.
  </p>
  {f}
</div>""")

    # PAGE 12 — THE JOURNEY TOWARDS QUANTUM-SAFE SECURITY
    h, f = page_chrome(12, "The Journey Towards Quantum-Safe Security", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 11 &middot; Practical Organisational Roadmap</div>
  <h1 class="page-title">The Journey Towards Quantum-Safe Security</h1>
  <p class="lead">
    Preparing an enterprise for the quantum era does not require panic or costly overnight replacements. Following a disciplined, step-by-step sequence—recommended across international readiness guides<a class="cite" href="#ref7">[7]</a><a class="cite" href="#ref8">[8]</a><a class="cite" href="#ref9">[9]</a>—keeps operations steady while reducing long-term exposure. Exact timelines differ across industries depending on size and system age.
  </p>

  <div class="figure-wrap">
    {svg_page12_roadmap()}
    <div class="fig-cap">Figure 11. A calm six-stage transition roadmap guiding leadership from initial awareness through verified monitoring.</div>
  </div>

  <div class="grid-2" style="margin-top:6px;">
    <div class="card">
      <div class="card-title">Steps 1 to 3 &middot; Visibility First</div>
      <p><strong>1. Understand:</strong> Brief leadership on quantum security in plain terms. <strong>2. Discover:</strong> Build a clear inventory of locks and software dependencies. <strong>3. Prioritise:</strong> Focus first on long-lived data and vital infrastructure.</p>
    </div>
    <div class="card">
      <div class="card-title">Steps 4 to 6 &middot; Safe Transition</div>
      <p><strong>4. Plan:</strong> Align roadmaps with key technology vendors. <strong>5. Test &amp; Migrate:</strong> Validate upgrades safely in isolated tests before rollout. <strong>6. Verify &amp; Monitor:</strong> Keep clear audit evidence and update over time.</p>
    </div>
  </div>

  <div class="callout" style="margin-top:9px;">
    <div class="callout-label">Executive &amp; Board Readiness Checklist</div>
    <ul class="clean-list" style="margin:4px 0 0 0;">
      <li>Who across leadership holds clear accountability for cryptographic security?</li>
      <li>Do we maintain an accurate inventory showing where cryptography is used today?</li>
      <li>Which confidential customer, clinical, or corporate records must remain private for 10+ years?</li>
      <li>Have we formally asked our software, cloud, and hardware vendors about PQC readiness?</li>
      <li>Do we have a controlled testing and phased migration plan before deploying changes?</li>
    </ul>
  </div>
  {f}
</div>""")

    # PAGE 13 — MYTHS AND FACTS
    h, f = page_chrome(13, "Myths and Facts", qz_b64)
    myths = [
        ("1", "Quantum computers will replace all ordinary computers.",
         "Quantum computers are specialised computing systems.",
         "Laptops, phones, and servers remain far better for daily tasks; quantum tools complement them for narrow scientific problems."),
        ("2", "Every existing encryption method will become useless.",
         "Quantum computing affects different mechanisms differently.",
         "Public-key methods (RSA and ECC) face exposure, while many shared-key locks stay resilient with stronger key sizes.[1]"),
        ("3", "We should wait until quantum computers can break current encryption.",
         "Discovery, preparation and migration can take years.",
         "Large enterprises hold complex software chains, and long-lived encrypted data can be captured now before upgrades finish.[8]"),
        ("4", "Using post-quantum cryptography requires purchasing a quantum computer.",
         "PQC runs on conventional computing systems.",
         "Organisations deploy post-quantum software updates across ordinary servers, apps, and cloud setups without quantum hardware.[1]"),
        ("5", "Quantum-safe migration always requires replacing entire IT infrastructures.",
         "Many systems upgrade incrementally; select hardware may need replacement.",
         "Software, configuration gateways, and certificates can often transition step by step once crypto-agility practices are built.[7][10]"),
        ("6", "Artificial intelligence can guarantee complete cybersecurity.",
         "AI is a supporting technology requiring controls and oversight.",
         "Agentic AI accelerates analysis, while testing verification, operational authorisation, and accountability stay with people."),
        ("7", "There is an exact date when all current cybersecurity will fail.",
         "No universally validated date exists for a cryptographically relevant quantum computer.",
         "Guidance dates like UK NCSC 2028 to 2035 support orderly planning rather than predicting an overnight collapse.[9]"),
    ]
    mf_html = "".join(
        f"""<div class="mf-row">
  <div class="mf-myth">
    <div class="mf-tag-m">Myth {n}</div>
    <div class="mf-head">{mh}</div>
  </div>
  <div class="mf-fact">
    <div class="mf-tag-f">Fact {n}</div>
    <div class="mf-head">{fh}</div>
    <p class="mf-body">{fb}</p>
  </div>
</div>"""
        for n, mh, fh, fb in myths
    )
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 12 &middot; Separating Evidence From Hype</div>
  <h1 class="page-title" style="margin-bottom:6px;">Myths and Facts</h1>
  <p style="font-size:10.4pt; margin-bottom:7px;">
    Separating common misconceptions from established cryptography and engineering evidence brings clarity for leadership planning.
  </p>
  <div class="mf-banner">
    <div class="mf-banner-m">Common Misconception (Myth)</div>
    <div class="mf-banner-f">Evidence-Based Reality (Fact)</div>
  </div>
  {mf_html}
  {f}
</div>""")

    # PAGE 14 — BUILDING THE NEXT GENERATION OF DIGITAL TRUST (QUANTZEN)
    h, f = page_chrome(14, "Building the Next Generation of Digital Trust", qz_b64)
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker">Chapter 13 &middot; Platform Overview</div>
  <h1 class="page-title" style="font-size:21pt; margin-bottom:7px;">The Autonomous Agentic AI Platform for Post-Quantum Cybersecurity</h1>
  <p style="font-size:10.3pt;">
    <strong>QuantZen&trade;</strong> is developed by <strong>QuantNexus Technology Private Limited</strong>, a cybersecurity technology company headquartered in Bengaluru, India. QuantZen brings together cryptographic intelligence, guided agentic AI security workflows, quantum-readiness assessment, and migration planning inside an organisation's own trusted environment.
  </p>

  <div class="figure-wrap" style="margin:7px 0;">
    {svg_page14_quantzen()}
    <div class="fig-cap">Figure 12. QuantZen's Verify &rarr; Route &rarr; Prove architecture maps cryptographic visibility into tested pathways and verifiable audit evidence.</div>
  </div>

  <p style="font-size:10.2pt;">
    QuantZen's software capabilities—cryptographic asset discovery, structured CBOM generation, agility readiness scoring, isolated upgrade testing, and continuous verification—are designed to integrate without forcing wholesale application replacement. Applicable sectors span <strong>banking, fintech, enterprise software, telecommunications, embedded systems, Internet of Things (IoT) devices, and critical infrastructure</strong>; hardware device sizing and deep semiconductor integrations are developed progressively alongside partner pilot programmes.
  </p>

  <h2 class="sub" style="margin-top:7px;">Verified Corporate Credentials &amp; Scope</h2>
  <div class="badge-row">
    <div class="badge-item"><img src="{bpat}" alt="Indian Patent Application No. 202641078837"/><div>Indian Patent App. 202641078837 (Pending)</div></div>
    <div class="badge-item"><img src="{b9001}" alt="ISO 9001:2015 Certificate E20260852167"/><div>ISO 9001:2015 (E20260852167)</div></div>
    <div class="badge-item"><img src="{b27001}" alt="ISO/IEC 27001:2022 Certificate ECI/2608/4684"/><div>ISO/IEC 27001:2022 (ECI/2608/4684)</div></div>
    <div class="badge-item"><img src="{bdpiit}" alt="DPIIT Startup Recognition DIPP285619"/><div>DPIIT Startup (DIPP285619)</div></div>
  </div>
  <p style="font-size:8.8pt; color:#52647D; line-height:1.35; margin-bottom:7px;">
    <em>Assurance Clarification:</em> ISO 9001:2015 and ISO/IEC 27001:2022 certifications cover QuantNexus Technology Private Limited's organisational quality and information security management systems and do not constitute third-party product certification of QuantZen software.
  </p>

  <div class="callout" style="margin-top:4px; padding:8px 14px;">
    <div class="callout-label">Learn More</div>
    <p>Explore educational resources, interactive readiness tools, and platform documentation at <a class="ext-link" href="https://www.quantzenpqc.com/">www.quantzenpqc.com</a>.</p>
  </div>
  {f}
</div>""")

    # PAGE 15 — GLOSSARY, REFERENCES & CREDITS
    h, f = page_chrome(15, "Glossary, Primary References & Publication Credits", qz_b64)
    glossary = [
        ("Cryptography", "Using mathematical rules to keep data confidential, authentic, and tamper-evident."),
        ("Encryption", "Scrambling readable data so only authorised key holders can read it."),
        ("Authentication", "Confirming the genuine identity of a person, device, or digital service."),
        ("Digital Signature", "A tamper-evident mathematical seal proving who sent a file and that nothing changed."),
        ("Quantum Computing", "Specialised computing using quantum physics (qubits) for certain scientific and math problems."),
        ("Post-Quantum Cryptography (PQC)", "Updated mathematical locks engineered to run on ordinary computers and resist quantum attacks."),
        ("Cryptographic Bill of Materials (CBOM)", "A structured inventory listing every cryptographic lock, key, and protocol in an organisation."),
        ("Crypto-Agility", "Ability to swap cryptographic safeguards smoothly without rebuilding entire systems."),
        ("Agentic AI", "Goal-directed software workflows using approved tools across steps under human oversight."),
        ("Harvest Now, Decrypt Later (HNDL)", "Capturing encrypted data today to attempt decryption years later if older locks weaken."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}:</span> {d}</div>'
        for t, d in glossary
    )
    refs = [
        ("ref1", "[1]", "NIST, Post-Quantum Cryptography Project Overview & What Is Post-Quantum Cryptography?", "https://www.nist.gov/pqc"),
        ("ref2", "[2]", "NIST CSRC, Post-Quantum Cryptography Standardization (FIPS 203, 204, 205; Aug 2024)", "https://csrc.nist.gov/projects/post-quantum-cryptography"),
        ("ref3", "[3]", "NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("ref4", "[4]", "NIST FIPS 204, Module-Lattice-Based Digital Signature Standard (ML-DSA)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("ref5", "[5]", "NIST FIPS 205, Stateless Hash-Based Digital Signature Standard (SLH-DSA)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("ref6", "[6]", "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (2026)", "https://csrc.nist.gov/pubs/ir/8547/final"),
        ("ref7", "[7]", "NIST NCCoE, Migration to Post-Quantum Cryptography (SP 1800-38 Series)", "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/"),
        ("ref8", "[8]", "CISA, NSA & NIST, Quantum-Readiness: Migration to Post-Quantum Cryptography (Aug 2023)", "https://www.cisa.gov/resources-tools/resources/quantum-readiness-migration-post-quantum-cryptography"),
        ("ref9", "[9]", "UK NCSC, Timelines for Migration to Post-Quantum Cryptography (Mar 2025)", "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines"),
        ("ref10", "[10]", "ENISA, Post-Quantum Cryptography: Integration Study (European Union Agency for Cybersecurity)", "https://www.enisa.europa.eu/publications/post-quantum-cryptography-integration-study"),
        ("ref11", "[11]", "International Telecommunication Union (ITU-T), Quantum-Safe Security Standardization", "https://www.itu.int/en/ITU-T/focusgroups/qd/Pages/default.aspx"),
        ("ref12", "[12]", "Department of Science & Technology, Government of India, National Quantum Mission (NQM)", "https://dst.gov.in/national-quantum-mission-nqm"),
        ("ref13", "[13]", "OWASP CycloneDX v1.6, Cryptographic Bill of Materials (CBOM) Specification (Apr 2024)", "https://cyclonedx.org/capabilities/cbom/"),
    ]
    refs_html = "".join(
        f'<li id="{rid}"><span class="ref-num">{num}</span> {txt}: <a class="ext-link" href="{url}">{url}</a></li>'
        for rid, num, txt, url in refs
    )
    pages.append(f"""
<div class="page">
  {h}
  <div class="kicker" style="margin-bottom:2px;">Chapter 14 &middot; Reference Guide</div>
  <h1 class="page-title" style="font-size:20pt; margin-bottom:6px;">Knowledge Is the First Step Towards Security</h1>

  <h2 class="sub" style="margin:4px 0 4px 0; font-size:11.5pt;">Plain-English Glossary</h2>
  <div class="gloss-grid">
    {gloss_html}
  </div>

  <h2 class="sub" style="margin:5px 0 3px 0; font-size:11.5pt;">Primary References (Verified Official Sources)</h2>
  <ul class="ref-list">
    {refs_html}
  </ul>

  <div class="scenario-box" style="margin:6px 0; padding:7px 11px; font-size:8.6pt; line-height:1.36;">
    <strong>Publication Details:</strong> QuantZen Knowledge Series &mdash; Whitepaper 001: <em>The Quantum Era: Understanding the Future of Digital Security</em> (November 2026 Edition). Editorial Authorship &amp; Technical Review: <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; Bengaluru, India &middot; <a class="ext-link" href="https://www.quantzenpqc.com/">www.quantzenpqc.com</a>.<br/>
    <strong>Educational Disclaimer:</strong> This whitepaper is provided for general educational purposes. It does not constitute legal, regulatory or organisation-specific security advice. Technology standards and security recommendations may evolve over time.
  </div>

  <div class="callout" style="margin-top:5px; padding:7px 12px;">
    <p style="font-size:9.6pt; text-align:center;">
      &ldquo;The future of digital security begins with understanding the risks, preparing responsibly and building systems that can adapt.&rdquo;
    </p>
  </div>
  {f}
</div>""")

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>THE QUANTUM ERA: Understanding the Future of Digital Security</title>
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
    # Count unique editorial words (strip repeating hdr/ftr via BeautifulSoup-like split, SVGs, URLs)
    stripped_pages = []
    for p in pages:
        chunk = p
        chunk = re.sub(r'<div class="hdr">[\s\S]*?<\/div>\s*<span>[^<]*<\/span>\s*<\/div>', " ", chunk)
        chunk = re.sub(r'<div class="ftr">[\s\S]*?<\/div>', " ", chunk)
        stripped_pages.append(chunk)
    body_html = " ".join(stripped_pages)
    plain = re.sub(r"<style[\s\S]*?</style>", " ", body_html)
    plain = re.sub(r"<svg[\s\S]*?</svg>", " ", plain)
    plain = re.sub(r"https?://\S+", " ", plain)
    plain = re.sub(r"<[^>]+>", " ", plain)
    plain = re.sub(r"&[a-zA-Z0-9#]+;", " ", plain)
    words = [w for w in plain.split() if re.search(r"[a-zA-Z0-9]", w)]
    wc = len(words)
    low = plain.lower()
    for leak in BLOCKED_LEAKS:
        assert leak not in low, f"Blocked string leaked: {leak}"
    print(f"[validate] 15 pages verified | Unique editorial words (excl. chrome, SVGs & URLs): {wc} words")
    return wc


def postprocess_pdf_metadata_and_bookmarks(raw_pdf: Path, out_pdf: Path) -> None:
    """Inject Document Outline Bookmarks & PDF Metadata via macOS PDFKit in Swift."""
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

// Metadata
var attrs = doc.documentAttributes ?? [:]
attrs[PDFDocumentAttribute.titleAttribute] = "The Quantum Era: Understanding the Future of Digital Security"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "A non-technical guide to quantum computing, post-quantum cryptography, artificial intelligence and digital trust (QuantZen Knowledge Series — Whitepaper 001)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Post-Quantum Cryptography", "Quantum Computing", "Digital Trust", "CBOM", "Agentic AI", "QuantZen"]
doc.documentAttributes = attrs

// Bookmarks (Outline)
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


def render_qa_pngs(pdf_path: Path, png_dir: Path) -> None:
    png_dir.mkdir(parents=True, exist_ok=True)
    swift_render = BUILD_DIR / "render_qa.swift"
    swift_code = f"""import Foundation
import PDFKit
import AppKit

let pdfURL = URL(fileURLWithPath: "{pdf_path}")
guard let doc = PDFDocument(url: pdfURL) else {{ exit(1) }}
let outDir = URL(fileURLWithPath: "{png_dir}")

var totalLinks = 0
for i in 0..<doc.pageCount {{
    guard let page = doc.page(at: i) else {{ continue }}
    for ann in page.annotations {{
        if ann.type == "Link" {{ totalLinks += 1 }}
    }}
    let bounds = page.bounds(for: .mediaBox)
    let scale: CGFloat = 1400.0 / bounds.width
    let w = Int(bounds.width * scale)
    let h = Int(bounds.height * scale)
    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h,
        bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true,
        isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
    ) else {{ exit(1) }}
    NSGraphicsContext.saveGraphicsState()
    let ctx = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = ctx
    ctx.cgContext.setFillColor(NSColor.white.cgColor)
    ctx.cgContext.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.cgContext.scaleBy(x: scale, y: scale)
    page.draw(with: .mediaBox, to: ctx.cgContext)
    NSGraphicsContext.restoreGraphicsState()
    let data = rep.representation(using: .png, properties: [:])!
    let outFile = outDir.appendingPathComponent(String(format: "page_%02d.png", i + 1))
    try data.write(to: outFile)
}}
print("QA_RENDER_OK pages=\\(doc.pageCount) link_annotations=\\(totalLinks)")
"""
    swift_render.write_text(swift_code, encoding="utf-8")
    subprocess.run(["swift", str(swift_render)], check=True)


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
    shutil.copy2(OUT_WEB_PDF, OUT_WS_PDF)

    size_bytes = OUT_WEB_PDF.stat().st_size
    size_mb = size_bytes / (1024 * 1024)
    print(f"[pdf] Output -> {OUT_WEB_PDF} ({size_mb:.2f} MB)")
    print(f"[pdf] Copied -> {OUT_WS_PDF}")
    assert size_mb < 5.0, f"PDF exceeds 5 MB limit: {size_mb:.2f} MB"

    qa_dir = Path("/tmp/qz_wp001_qa")
    render_qa_pngs(OUT_WEB_PDF, qa_dir)
    print(f"[done] Word count: {wc}, Size: {size_mb:.2f} MB, QA PNGs in {qa_dir}")


if __name__ == "__main__":
    main()
