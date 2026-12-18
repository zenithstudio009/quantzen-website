#!/usr/bin/env python3
"""
QuantZen Knowledge Series: Whitepaper 012
POST-QUANTUM IDENTITY, IAM, PASSKEYS, AND ZERO-TRUST FEDERATION
Hybrid FIDO2 WebAuthn Attestation, OpenSSH ML-KEM Bastions, Kerberos PKINIT,
SAML and OIDC Token Agility, and Privileged Credential Provenance
-----------------------------------------------------------------------------
Generates:
1. Exact 15-page A4 matte-finish PDF (210 x 297 mm) saved to:
   - quantzen-react/public/QuantZen_Whitepaper_012_Identity_IAM_Federation_PQC.pdf
   - /Users/ashu2793/Documents/Quantnexus tech pvt ltd/QuantZen_Whitepaper_012_Identity_IAM_Federation_PQC.pdf
2. Retina 3200 x 1680 OG/Hub Cover PNG saved to:
   - quantzen-react/public/QuantZen_Whitepaper_012_Cover.png

Enforces:
- Matte-white editorial styling aligned with QuantZen Whitepaper Series (003-011)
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

OUT_WEB_PDF = PUBLIC_DIR / "QuantZen_Whitepaper_012_Identity_IAM_Federation_PQC.pdf"
OUT_WS_PDF = WORKSPACE_DIR / "QuantZen_Whitepaper_012_Identity_IAM_Federation_PQC.pdf"
OUT_COVER_PNG = PUBLIC_DIR / "QuantZen_Whitepaper_012_Cover.png"

BUILD_DIR = Path("/tmp/qz_wp012_build")
TMP_HTML = BUILD_DIR / "whitepaper_012.html"
TMP_COVER_HTML = BUILD_DIR / "cover_012.html"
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
    (1, "Cover: Post-Quantum Identity, IAM, Passkeys & Zero-Trust Federation"),
    (2, "Executive Summary: Why Identity Planes Are the First Quantum Breach Target"),
    (3, "01 · Identity Adversary Model: Forged Root Assertions, Ticket Replay & HNDL"),
    (4, "02 · NIST FIPS 203/204/205 Sizing Across Identity & Federation Protocols"),
    (5, "03 · FIDO2, WebAuthn Passkeys & Hardware Authenticator Attestation Agility"),
    (6, "04 · OpenSSH ML-KEM Hybrid Key Exchange & Bastion Certificate Migration"),
    (7, "05 · Kerberos PKINIT, Active Directory & LDAPS Directory Modernization"),
    (8, "06 · SAML 2.0, OIDC Assertions & Parser Buffer Agility (/cbom/agility)"),
    (9, "07 · PAM Vaults, CWE-338 PKCE/Nonces & AWS IAM Custody (/cbom/provenance)"),
    (10, "08 · Unified Identity CBOM: AST, Binary PAM/SSH, AWS IAM & eBPF Telemetry"),
    (11, "09 · Sandboxed IdP & Bastion Migration with OpenSSL 3.5+ and Bubblewrap"),
    (12, "10 · Prioritizing Identity Federation Waves with Mosca X+Y>Z & IBM Qiskit"),
    (13, "11 · Continuous IAM Red-Agent Verification, Audit Chains & Global Mandates"),
    (14, "12 · How QuantZen Operationalizes Post-Quantum Identity & Federation"),
    (15, "13 · 10-Step Identity PQC Checklist, Glossary & Primary References"),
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
  font-size: 25.0pt;
  line-height: 1.1;
  letter-spacing: -0.026em;
  color: #071B35;
  margin: 0 0 10px 0;
}
.cover-sub {
  font-family: 'InterDisplay', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 12.0pt;
  line-height: 1.32;
  color: #1262C5;
  margin: 0 0 9px 0;
}
.cover-desc {
  font-size: 9.55pt;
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
    <div class="hdr-right">Post-Quantum Identity, IAM, Passkeys &amp; Zero-Trust Federation</div>
  </header>
  {inner_html}
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 012 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
    <span class="pg-badge">Page {page_num} of 15</span>
  </footer>
</section>
"""


def svg_cover_stack() -> str:
    return """
<svg viewBox="0 0 660 276" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-layer post-quantum identity, IAM, FIDO2 passkey, and zero-trust federation architecture">
  <rect x="0" y="0" width="660" height="276" rx="8" fill="#FBFDFF"/>
  <rect x="20" y="22" width="156" height="232" rx="10" fill="#071B35"/>
  <text x="98" y="50" text-anchor="middle" font-family="InterDisplay, Inter, sans-serif" font-size="11" font-weight="700" fill="#8DE4FA" letter-spacing="1.1">IDENTITY PQC</text>
  <text x="98" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" fill="#C9DCF2">Verify &middot; Route &middot; Prove</text>
  <rect x="34" y="84" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Identity CBOM</text>
  <text x="98" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">AST + AWS IAM + eBPF</text>
  <rect x="34" y="124" width="128" height="32" rx="6" fill="#0E2E57" stroke="#3B82F6" stroke-width="1"/>
  <text x="98" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Claim Buffer Gate</text>
  <text x="98" y="151" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">/cbom/agility + PRNG</text>
  <rect x="34" y="164" width="128" height="32" rx="6" fill="#0E2E57" stroke="#13BCE5" stroke-width="1"/>
  <text x="98" y="179" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Hybrid Auth Planes</text>
  <text x="98" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" fill="#9BD9F2">FIDO2, SSH &amp; PKINIT</text>
  <rect x="34" y="204" width="128" height="34" rx="6" fill="#1262C5"/>
  <text x="98" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.8" font-weight="700" fill="#FFFFFF">SHA-256 Audit Chain</text>
  <text x="98" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.6" fill="#DCEEFF">Red Agent + DPDP/CNSA</text>

  <rect x="196" y="22" width="444" height="40" rx="8" fill="#EDF7FD" stroke="#9BD9F2" stroke-width="1.2"/>
  <text x="212" y="40" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L5 &middot; Zero-Trust Federation Governance, Mosca Waves &amp; Audit Proof</text>
  <text x="212" y="54" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">24/7 Red Agent IdP probes, Qiskit modeling, DPDP, eIDAS 2.0 &amp; CNSA 2.0</text>

  <rect x="196" y="70" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="88" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L4 &middot; SAML 2.0 XMLDSig &amp; OIDC Assertion Header Sizing</text>
  <text x="212" y="102" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Absorb 4.4 KB ML-DSA signatures with artifact binding &amp; widened proxies</text>

  <rect x="196" y="118" width="444" height="40" rx="8" fill="#FFFFFF" stroke="#D7E3F1" stroke-width="1.2"/>
  <text x="212" y="136" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L3 &middot; Kerberos PKINIT, Active Directory &amp; LDAPS Modernization</text>
  <text x="212" y="150" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Enforce TCP/88 KDC transport and ML-KEM/ML-DSA trust anchors</text>

  <rect x="196" y="166" width="444" height="40" rx="8" fill="#F8FBFF" stroke="#BFD9F7" stroke-width="1.2"/>
  <text x="212" y="184" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#071B35">L2 &middot; OpenSSH mlkem768x25519 Bastions &amp; FIDO2 Passkey Agility</text>
  <text x="212" y="198" font-family="Inter, sans-serif" font-size="8.5" fill="#354760">Stop SSH HNDL session capture and size RP schemas for COSE PQC keys</text>

  <rect x="196" y="214" width="444" height="40" rx="8" fill="#071B35"/>
  <text x="212" y="232" font-family="InterDisplay, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">L1 &middot; PAM Secret Custody, CSPRNG PKCE Hygiene &amp; eBPF Wire Telemetry</text>
  <text x="212" y="246" font-family="Inter, sans-serif" font-size="8.5" fill="#9BD9F2">Eliminate hardcoded OAuth secrets &amp; CWE-338 nonces; verify IdP TLS live</text>
</svg>
"""


def svg_identity_threat_flow() -> str:
    return """
<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Identity plane HNDL and future forgery exposure mapped to QuantZen Verify Route Prove controls">
  <rect x="0" y="0" width="680" height="176" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" stroke-width="1.2"/>
  <text x="87" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#7A4600">1. Credential &amp; SSH Capture</text>
  <text x="87" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">Recorded SSH KEX, PKINIT</text>
  <text x="87" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#5A3908">and OIDC JWKS public keys</text>

  <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="184,45 192,49 184,53" fill="#1262C5"/>

  <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="266" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#071B35">2. Trust Anchor Exposure</text>
  <text x="266" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">Static SAML IdP certs, root</text>
  <text x="266" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">SSH CAs &amp; PAM vault keys</text>

  <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,45 372,49 364,53" fill="#1262C5"/>

  <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
  <text x="445" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#991B1B">3. CRQC Key Recovery</text>
  <text x="445" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">Shor derives RSA/ECDSA</text>
  <text x="445" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#7F1D1D">IdP private signing keys</text>

  <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="542,45 550,49 542,53" fill="#1262C5"/>

  <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35"/>
  <text x="608" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.3" font-weight="700" fill="#8DE4FA">4. Forged Federation</text>
  <text x="608" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Golden SAML tickets,</text>
  <text x="608" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">admin IAM impersonation</text>

  <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="340" y="120" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.4" font-weight="700" fill="#0E6942">QuantZen Identity, IAM &amp; Federation Defense-in-Depth Controls</text>
  <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Identity CBOM</text>
  <text x="108" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">AST + AWS IAM + eBPF</text>
  <text x="270" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Custody &amp; PRNG Gate</text>
  <text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Block CWE-338 &amp; Hardcoded Keys</text>
  <text x="440" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Claim Buffer Sizing</text>
  <text x="440" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">SAML, OIDC, FIDO2 &amp; SSH</text>
  <text x="592" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Verifiable Proof</text>
  <text x="592" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
</svg>
"""


def svg_federation_flow() -> str:
    return """
<svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-quantum authentication and federation flow spanning FIDO2 passkey, OpenSSH ML-KEM bastion, and artifact-bound SAML/OIDC IdP">
  <rect x="0" y="0" width="680" height="174" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35"/>
  <text x="94" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">Workforce &amp; Passkey</text>
  <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="94" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">FIDO2 / WebAuthn</text>
  <text x="94" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">Hybrid ES256 + ML-DSA COSE</text>
  <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6"/>
  <text x="94" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#FFFFFF">OpenSSH Bastion Client</text>
  <text x="94" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#C9DCF2">mlkem768x25519-sha256</text>

  <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="220,64 228,68 220,72" fill="#1262C5"/>
  <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="182,114 174,118 182,122" fill="#0E6942"/>

  <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" stroke-width="1.2"/>
  <text x="340" y="39" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#071B35">Transport &amp; Binding Guardrails</text>
  <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="69" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">X25519MLKEM768 IdP TLS 1.3</text>
  <text x="340" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">Protects OIDC codes &amp; PKINIT TCP/88</text>
  <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7"/>
  <text x="340" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.0" font-weight="700" fill="#071B35">SAML Artifact &amp; 16 KB Buffers</text>
  <text x="340" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#354760">Avoids 4 KB cookie &amp; HTTP 431 drops</text>

  <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" stroke-width="1.7"/>
  <polygon points="498,64 506,68 498,72" fill="#1262C5"/>
  <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" stroke-width="1.7"/>
  <polygon points="460,114 452,118 460,122" fill="#0E6942"/>

  <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" stroke-width="1.2"/>
  <text x="586" y="40" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Sovereign IdP &amp; Cloud IAM</text>
  <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">KMS/HSM ML-DSA Sign</text>
  <text x="586" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">Offline SLH-DSA Trust Root</text>
  <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE"/>
  <text x="586" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.1" font-weight="700" fill="#071B35">Short-Lived IAM Role</text>
  <text x="586" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" fill="#4A5D78">CSPRNG PKCE + Zero Static Keys</text>
</svg>
"""


def svg_unified_identity_cbom() -> str:
    return """
<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified Identity CBOM correlating 6-language AST, PAM and SSH binaries, AWS IAM discovery, and eBPF libssl wire probes">
  <rect x="0" y="0" width="680" height="162" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="113" y="31" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
  <text x="113" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#354760">SAML/OIDC parsers, PAM, SSH bins</text>

  <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="113" y="78" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
  <text x="113" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">IAM IdPs, KMS, Secrets, ACM, CloudHSM</text>

  <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5"/>
  <text x="113" y="125" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9" font-weight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
  <text x="113" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#243247">Live IdP, LDAPS &amp; OAuth handshakes</text>

  <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" stroke-width="1.5"/>
  <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" stroke-width="1.5"/>
  <polygon points="252,77 262,81 252,85" fill="#1262C5"/>

  <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35"/>
  <text x="357" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#8DE4FA">QuantZen Identity Graph</text>
  <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5"/>
  <text x="357" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">IdP-to-Workload Map</text>
  <text x="357" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
  <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5"/>
  <text x="357" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>

  <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="480,77 488,81 480,85" fill="#0E6942"/>

  <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="577" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.5" font-weight="700" fill="#0E6942">Actionable Prioritization</text>
  <text x="577" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">1. Hardcoded IdP &amp; SSH Keys</text>
  <text x="577" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">2. Fixed 1-4 KB Claim Buffers</text>
  <text x="577" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">3. CWE-338 PKCE &amp; Session IDs</text>
  <text x="577" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">4. Long-Lived Root IdP Waves</text>
</svg>
"""


def svg_sandbox_identity_pipeline() -> str:
    return """
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-DSA-65 IdP signing and widened assertion buffers">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#FBFDFF"/>
  <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7"/>
  <text x="87" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">1. Auth &amp; Config Diff</text>
  <text x="87" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">Stage mlkem768x25519,</text>
  <text x="87" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">16 KB SAML/OIDC parsers</text>
  <text x="87" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#354760">&amp; CSPRNG PKCE patches</text>
  <text x="87" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#1262C5">/code-simulate Input</text>

  <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="182,74 190,78 182,82" fill="#1262C5"/>

  <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35"/>
  <text x="266" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
  <text x="266" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
  <text x="266" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
  <text x="266" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#E2EEF9">zero live IdP secrets</text>
  <text x="266" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>

  <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" stroke-width="1.6"/>
  <polygon points="364,74 372,78 364,82" fill="#1262C5"/>

  <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5"/>
  <text x="446" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#071B35">3. Crypto Parity Test</text>
  <text x="446" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
  <text x="446" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
  <text x="446" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#243247">plus legacy SSO fallback</text>
  <text x="446" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E4D9C">Roundtrip Verified</text>

  <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" stroke-width="1.6"/>
  <polygon points="542,74 550,78 542,82" fill="#0E6942"/>

  <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942"/>
  <text x="608" y="43" text-anchor="middle" font-family="InterDisplay, sans-serif" font-size="9.2" font-weight="700" fill="#0E6942">4. Canary Cutover</text>
  <text x="608" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">Human-approved PR</text>
  <text x="608" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">plus SHA-256</text>
  <text x="608" y="89" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.9" fill="#1E2D44">audit receipt</text>
  <text x="608" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.3" fill="#0E6942">Zero Auth Lockout</text>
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
    <div class="cover-series-pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 012</div>
  </div>
  <div class="cover-bar"></div>
  <h1 class="cover-title">Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation</h1>
  <div class="cover-sub">Hybrid FIDO2 WebAuthn Attestation, OpenSSH ML-KEM Bastions, Kerberos PKINIT, SAML and OIDC Token Agility, and Privileged Credential Provenance</div>
  <p class="cover-desc">
    Every zero-trust control plane rests on asymmetric cryptography: FIDO2 passkey attestations, OpenSSH bastion handshakes, Kerberos PKINIT tickets, and cross-cloud SAML/OIDC federation tokens. If classical RSA, ECDSA, or Curve25519 identity primitives remain uninventoried inside directory servers, PAM vaults, and RP databases, Harvest Now, Decrypt Later capture of SSH/PKINIT sessions and future signing-key forgery threaten enterprise-wide authentication. This engineering guide details how to modernize identity infrastructure without locking out workforce or machine access.
  </p>
  <div class="figure-wrap" style="margin:6px 0 8px 0;">
    {svg_cover_stack()}
    <div class="fig-cap">Figure 1.1: Five-layer defense-in-depth architecture for post-quantum identity, IAM, passkeys, and zero-trust federation.</div>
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
      <div class="meta-val">IAM &amp; Zero-Trust Architects, PAM/Directory Leads, AppSec Teams, CISOs</div>
    </div>
    <div>
      <div class="meta-lbl">Publication &amp; Edition</div>
      <div class="meta-val">December 18, 2026 &middot; Edition 1.0<br/>15-Page Technical Whitepaper</div>
    </div>
    <div>
      <div class="meta-lbl">Authored By</div>
      <div class="meta-val">QuantNexus Technology Pvt. Ltd.<br/>Bengaluru, India</div>
    </div>
  </div>
  <footer class="ftr">
    <span>QuantZen&trade; Knowledge Series &middot; Whitepaper 012 &middot; <a href="https://www.quantzenpqc.com/resources/whitepapers">www.quantzenpqc.com</a></span>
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
  <h1 class="page-title">Why Identity Planes Are the First Quantum Breach Target</h1>
  <div class="lead-bar">
    Modern zero-trust networks replaced perimeter firewalls with cryptographic identity: FIDO2 WebAuthn passkeys, OpenSSH jump hosts, Kerberos PKINIT domain controllers, and federated SAML 2.0 / OIDC trust anchors. Every authorization decision across human users and cloud workloads now hinges on RSA, ECDSA, or Ed25519 signatures and classical key exchange.
  </div>
  <p>
    Quantum risk hits identity planes through two distinct mechanisms. First, passive Harvest Now, Decrypt Later (HNDL) collection targets interactive OpenSSH sessions, Kerberos <code class="inline">PKINIT</code> key exchanges, LDAPS directory binds, and OIDC authorization code exchanges whose encrypted traffic can be archived today and decrypted once a cryptographically relevant quantum computer (CRQC) executes Shor's algorithm.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref6">[6]</a>
  </p>
  <p>
    Second, long-lived trust anchors, including SAML IdP signing certificates, hardware passkey attestation roots, SSH Certificate Authorities, and PAM vault master keys, carry multi-year rotation lifetimes. Migrating them to NIST FIPS 203 (<code class="inline">ML-KEM</code>), FIPS 204 (<code class="inline">ML-DSA</code>), and FIPS 205 (<code class="inline">SLH-DSA</code>) expands credential payloads from 64 bytes to 2.4 to 4.6 KB, breaking 4 KB browser cookies, UDP Kerberos packets, CTAP2 hardware buffers, and relying-party (RP) schemas.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. OpenSSH &amp; Bastion HNDL Capture</div>
      <p>Classical <code class="inline">curve25519-sha256</code> SSH handshakes allow passive recorders to reconstruct privileged admin sessions later unless upgraded to hybrid <code class="inline">mlkem768x25519-sha256</code>.<a class="cite" href="#ref4">[4]</a></p>
    </div>
    <div class="card">
      <div class="card-title">2. FIDO2 &amp; RP Schema Friction</div>
      <p>Moving WebAuthn COSE credentials from 64-byte P-256 to multi-kilobyte ML-DSA signatures strains hardware authenticator flash, HID/BLE framing, and SQL/JSON columns.<a class="cite" href="#ref5">[5]</a></p>
    </div>
    <div class="card">
      <div class="card-title">3. SAML / OIDC HTTP 431 Drops</div>
      <p>Base64-encoded ML-DSA-65 SAML signatures (~4.4 KB) plus X.509 metadata overflow default 4 KB cookies, 8 KB proxy headers, and redirect URL caps cleanly.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Static Secrets &amp; CWE-338 Nonces</div>
      <p>Hardcoded OAuth client secrets, unrotated SSH keys, and <code class="inline">CWE-338</code> weak PRNGs for PKCE verifiers or session tokens compromise IAM even before CRQCs arrive.<a class="cite" href="#ref7">[7]</a></p>
    </div>
  </div>
  <h2 class="sub">Four Engineering Pillars of Post-Quantum Identity</h2>
  <ul class="clean-list">
    <li><strong>Full-Stack Identity CBOM:</strong> Correlate 6-language ASTs, PAM/SSH binaries, 11-service AWS IAM/KMS metadata, and Linux eBPF <code class="inline">libssl</code> probes into CycloneDX 1.6.<a class="cite" href="#ref8">[8]</a></li>
    <li><strong>Hybrid KEX Before Auth Bloat:</strong> Deploy <code class="inline">mlkem768x25519-sha256</code> on OpenSSH bastions and <code class="inline">X25519MLKEM768</code> TLS 1.3 on IdPs immediately while staging ML-DSA roots.</li>
    <li><strong>Buffer &amp; Custody Pre-Checks:</strong> Detect fixed 512-to-4,096 B claim/ASN.1 buffers (<code class="inline">/cbom/agility</code>), hardcoded secrets, and <code class="inline">CWE-338</code> PRNGs (<code class="inline">/cbom/provenance</code>).</li>
    <li><strong>Sandboxed Verification &amp; Audit Proof:</strong> Validate OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> roundtrips inside <code class="inline">bubblewrap</code>, probe IdPs safely, and anchor SHA-256 receipts.</li>
  </ul>
  <div class="takeaway">
    <div class="takeaway-lbl">Executive Takeaway</div>
    <p>Zero-trust architectures collapse if authentication fails open or locks out administrators during PQC cutover. Pair hybrid SSH/TLS confidentiality today with buffer-agility audits, CSPRNG gates, and sandboxed IdP canary rollouts.</p>
  </div>
""",
        )
    )

    # PAGE 3: SECTION 01 - IDENTITY ADVERSARY MODEL
    pages.append(
        page_chrome(
            "SECTION 01 · IDENTITY ADVERSARY MODEL",
            3,
            f"""
  <div class="kicker">Section 01 &middot; Authentication, Federation &amp; Trust Anchor Threats</div>
  <h1 class="page-title">Identity Adversary Model: Forged Root Assertions, Ticket Replay &amp; HNDL</h1>
  <p>
    Enterprise identity traffic crosses public SSO endpoints, cloud federation metadata exchanges, remote SSH bastions, and branch directory replications. Unlike ephemeral TLS sessions, a single long-lived IdP signing certificate, SSH CA key, or hardware passkey root governs access across thousands of downstream applications for years.<a class="cite" href="#ref9">[9]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_identity_threat_flow()}
    <div class="fig-cap">Figure 1.2: HNDL and future signing-key forgery path against classical identity planes mapped to QuantZen Verify, Route, and Prove controls.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:22%;">Identity Plane</th>
        <th style="width:39%;">Classical Failure &amp; Quantum Exposure</th>
        <th style="width:39%;">QuantZen Post-Quantum Countermeasure</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>OpenSSH &amp; PAM Bastions</strong></td>
        <td>Pure Curve25519 KEX exposes recorded admin terminal sessions and forwarded secrets to CRQC decryption.</td>
        <td>Mandate <code class="inline">mlkem768x25519-sha256</code> KEX and inventory static SSH host/user keys via AST and binary CBOMs.<a class="cite" href="#ref4">[4]</a></td>
      </tr>
      <tr>
        <td><strong>SAML 2.0 / OIDC IdPs</strong></td>
        <td>Static RSA-2048/ECDSA IdP signing keys in JWKS or SAML metadata enable future Golden SAML token forgery.</td>
        <td>Audit fixed header/cookie buffers (<code class="inline">/cbom/agility</code>), deploy KMS-backed ML-DSA signing, and test in <code class="inline">bubblewrap</code>.</td>
      </tr>
      <tr>
        <td><strong>FIDO2 / WebAuthn</strong></td>
        <td>Hardware-bound P-256 passkey roots and COSE attestation schemas lack storage or framing for 2.4 to 3.3 KB signatures.</td>
        <td>Verify RP database/JSON claim limits and design dual-stack P-256 + ML-DSA enrollment migrations cleanly.<a class="cite" href="#ref5">[5]</a></td>
      </tr>
      <tr>
        <td><strong>Kerberos &amp; Active Directory</strong></td>
        <td>UDP/88 <code class="inline">PKINIT</code> and RC4/AES-128 tickets break under Shor (PKINIT DH/ECDH) or fail MTU fragmentation limits.</td>
        <td>Enforce TCP/88 KDC transport, AES-256-CTS-HMAC-SHA1-96/SHA-384, and hybrid ML-KEM PKINIT readiness.</td>
      </tr>
      <tr>
        <td><strong>OAuth Apps &amp; PAM Scripts</strong></td>
        <td>Hardcoded client secrets, static API tokens, and <code class="inline">CWE-338</code> PKCE/state PRNGs allow immediate session hijack.</td>
        <td>Run <code class="inline">/cbom/provenance</code> and 11-service AWS IAM/Secrets discovery without <code class="inline">GetSecretValue</code>.<a class="cite" href="#ref7">[7]</a></td>
      </tr>
    </tbody>
  </table>
  <div class="warn-box">
    <div class="warn-lbl">Golden Ticket &amp; Offline JWKS Reality</div>
    <p>Every SAML metadata XML file and OIDC <code class="inline">/.well-known/jwks.json</code> endpoint publishes the IdP's public key openly. Any adversary can archive an organization's long-lived RSA/ECDSA verification keys today and know the exact migration window required before a CRQC threatens forgery.</p>
  </div>
""",
        )
    )

    # PAGE 4: SECTION 02 - PROTOCOL SIZING
    pages.append(
        page_chrome(
            "SECTION 02 · PQC SIZING ACROSS IDENTITY PROTOCOLS",
            4,
            """
  <div class="kicker">Section 02 &middot; NIST FIPS 203, 204 &amp; 205 Footprint Analysis</div>
  <h1 class="page-title">NIST FIPS 203/204/205 Sizing Across Identity &amp; Federation Protocols</h1>
  <p>
    Identity protocols transmit keys and signatures inside tightly bounded envelopes: 1,472-byte UDP Kerberos frames, 4,096-byte browser <code class="inline">Set-Cookie</code> limits, 64-byte HID CTAP2 USB reports, and 8 KB HTTP reverse-proxy header buffers. Quantifying exact NIST byte footprints prevents authentication blackholes during migration.<a class="cite" href="#ref1">[1]</a><a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref3">[3]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">NIST PQC Primitive</th>
        <th style="width:16%;">Public Key</th>
        <th style="width:18%;">Sig / Ciphertext</th>
        <th style="width:42%;">Identity Protocol Fit &amp; Engineering Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ECDSA P-256 / Ed25519</strong></td>
        <td class="num">65 B / 32 B</td>
        <td class="num">64 B</td>
        <td><span class="pill-sm pill-amber">Retire Alone</span> Baseline for FIDO2, JWT <code class="inline">ES256</code>, SSH; retain only inside hybrid paths.</td>
      </tr>
      <tr>
        <td><strong>ML-KEM-768 (FIPS 203)</strong></td>
        <td class="num">1,184 B</td>
        <td class="num">1,088 B</td>
        <td><span class="pill-sm pill-blue">Default KEX</span> Powers OpenSSH <code class="inline">mlkem768x25519-sha256</code> and IdP TLS 1.3 <code class="inline">X25519MLKEM768</code>.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-44 (FIPS 204)</strong></td>
        <td class="num">1,312 B</td>
        <td class="num">2,420 B</td>
        <td><span class="pill-sm pill-cyan">Constrained Auth</span> Candidate for FIDO2/COSE assertions and latency-sensitive OIDC tokens.</td>
      </tr>
      <tr>
        <td><strong>ML-DSA-65 (FIPS 204)</strong></td>
        <td class="num">1,952 B</td>
        <td class="num">3,309 B</td>
        <td><span class="pill-sm pill-blue">Enterprise Standard</span> Primary IdP SAML/JWT signer and SSH CA leaf/intermediate certs.</td>
      </tr>
      <tr>
        <td><strong>SLH-DSA (FIPS 205)</strong></td>
        <td class="num">32 to 64 B</td>
        <td class="num">7.8 to 49.8 KB</td>
        <td><span class="pill-sm pill-navy">Root Anchors</span> Ideal for offline SSH CAs and long-lived federation trust anchors, not per-login cookies.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why Symmetric Session Keys Survive</div>
      <p>Once an IdP issues an opaque session handle or AES-256-GCM encrypted cookie, symmetric verification retains &gt;=128-bit post-quantum strength against Grover's search. Keeping browser cookies opaque eliminates 4 KB header overflow completely.</p>
    </div>
    <div class="card">
      <div class="card-title">Signature Verification Speed vs. Size</div>
      <p>ML-DSA-65 signs and verifies in sub-millisecond software loops on modern x86_64/ARM64 CPUs, meaning IdP throughput bottlenecks stem from network framing, Base64 XML/JSON bloat, and parser buffer caps rather than raw CPU math.<a class="cite" href="#ref2">[2]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Protocol-Appropriate Algorithm Selection</div>
    <p>Reserve <code class="inline">SLH-DSA</code> for offline root federation CAs, adopt <code class="inline">ML-DSA-44/65</code> for high-frequency assertions and host certificates behind widened buffers, and keep browser session cookies opaque.</p>
  </div>
""",
        )
    )

    # PAGE 5: SECTION 03 - FIDO2 & WEBAUTHN PASSKEYS
    pages.append(
        page_chrome(
            "SECTION 03 · FIDO2 PASSKEYS & ATTESTATION AGILITY",
            5,
            """
  <div class="kicker">Section 03 &middot; Hardware Authenticators &amp; Relying-Party Readiness</div>
  <h1 class="page-title">FIDO2, WebAuthn Passkeys &amp; Hardware Authenticator Attestation Agility</h1>
  <p>
    FIDO2/WebAuthn passkeys enforce phishing-resistant authentication across workforce SSO, banking portals, and privileged consoles. Today, roaming hardware tokens (USB/NFC/BLE) and platform authenticators rely on COSE algorithm <code class="inline">-7</code> (ECDSA P-256) or <code class="inline">-8</code> (Ed25519), producing compact 64-byte assertions that fit comfortably inside single-slot secure elements.<a class="cite" href="#ref5">[5]</a>
  </p>
  <p>
    While passive HNDL capture cannot break a past WebAuthn challenge-response login retroactively, hardware keys shipped in 2026 remain deployed in regulated enterprises for 5 to 10 years. Preparing Relying Parties (RPs) and attestation pipelines for post-quantum COSE algorithms prevents brittle lock-in.<a class="cite" href="#ref11">[11]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">FIDO2 Component</th>
        <th style="width:36%;">Classical Assumption (P-256 / Ed25519)</th>
        <th style="width:40%;">Post-Quantum Constraint &amp; Agile Design</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CTAP2 Transport Framing</strong></td>
        <td>64-byte USB HID packets and BLE GATT MTU carry 64 B signatures in 2 to 3 frames.</td>
        <td>2.4 to 3.3 KB ML-DSA assertions require multi-frame CTAP2 chaining and higher BLE/NFC timeout tolerances.</td>
      </tr>
      <tr>
        <td><strong>Authenticator Flash &amp; RAM</strong></td>
        <td>Resident passkeys store ~128 bytes of key metadata per credential slot.</td>
        <td>ML-DSA-44/65 keys expand per-credential NV storage; enterprise tokens need >=32 KB resident-key headroom.</td>
      </tr>
      <tr>
        <td><strong>RP Database Columns</strong></td>
        <td><code class="inline">credential_public_key VARCHAR(256)</code> or fixed <code class="inline">VARBINARY(512)</code> schemas.</td>
        <td>Truncates 1,312 to 1,952 B COSE public keys silently; expand columns to <code class="inline">VARBINARY(4096)</code> or <code class="inline">BLOB</code>.</td>
      </tr>
      <tr>
        <td><strong>MDS Attestation Chains</strong></td>
        <td>X.509 ECDSA attestation roots verified against FIDO Metadata Service (MDS).</td>
        <td>Size RP attestation verifiers for multi-kilobyte ML-DSA attestation certs and hybrid composite roots.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Algorithm Negotiation via <code class="inline">pubKeyCredParams</code></div>
      <p>WebAuthn <code class="inline">navigator.credentials.create()</code> accepts an ordered list of COSE algorithm IDs. RPs can advertise future PQC COSE IDs ahead of classical <code class="inline">-7</code> (ES256) so hybrid/PQC authenticators negotiate seamlessly when firmware updates arrive.<a class="cite" href="#ref5">[5]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Dual-Passkey Enrollment Policy</div>
      <p>Keep multi-credential binding active in RP accounts so administrators can enroll a PQC-capable platform or roaming key alongside existing hardware tokens without triggering recovery lockouts.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">RP Engineering Priority</div>
    <p>Before hardware PQC passkeys ship at scale, audit WebAuthn Relying Party codebases with <code class="inline">/cbom/agility</code> to widen COSE public-key buffers, SQL credential columns, and JSON payload limits beyond 4,096 bytes.</p>
  </div>
""",
        )
    )

    # PAGE 6: SECTION 04 - OPENSSH HYBRID KEX & BASTIONS
    pages.append(
        page_chrome(
            "SECTION 04 · OPENSSH ML-KEM & BASTION MIGRATION",
            6,
            f"""
  <div class="kicker">Section 04 &middot; Privileged Shell &amp; Git Transport Protection</div>
  <h1 class="page-title">OpenSSH ML-KEM Hybrid Key Exchange &amp; Bastion Certificate Migration</h1>
  <p>
    Administrative SSH tunnels, bastion jump hosts, Git-over-SSH pipelines, and SFTP financial batch transfers carry root commands, database credentials, and intellectual property across public and carrier links. Unlike WebAuthn logins, an SSH session encrypted with classical <code class="inline">curve25519-sha256</code> is immediately vulnerable to HNDL recording.<a class="cite" href="#ref4">[4]</a>
  </p>
  <div class="figure-wrap">
    {svg_federation_flow()}
    <div class="fig-cap">Figure 1.3: Post-quantum authentication and federation architecture uniting FIDO2 agility, OpenSSH mlkem768x25519-sha256 bastions, and artifact-bound SAML/OIDC IdPs.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">SSH Migration Layer</th>
        <th style="width:36%;">Classical Risk or Operational Trap</th>
        <th style="width:40%;">Production Engineering Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Key Exchange (KEX)</strong></td>
        <td><code class="inline">curve25519-sha256</code> and <code class="inline">ecdh-sha2-nistp256</code> expose recorded sessions to Shor's algorithm.</td>
        <td>Enforce <code class="inline">mlkem768x25519-sha256</code> (OpenSSH 9.9+/10.0) or <code class="inline">sntrup761x25519-sha512</code> first in <code class="inline">KexAlgorithms</code>.<a class="cite" href="#ref4">[4]</a></td>
      </tr>
      <tr>
        <td><strong>Host &amp; User Certificates</strong></td>
        <td>Static <code class="inline">authorized_keys</code> files linger indefinitely; RSA-2048 keys violate NIST IR 8547 post-2030.</td>
        <td>Replace static keys with short-lived (1 to 8 hr) SSH certificates from an ephemeral CA backed by KMS/HSM.</td>
      </tr>
      <tr>
        <td><strong>Legacy Bastion Clients</strong></td>
        <td>Older embedded appliances, Cisco/Juniper switches, or CI containers drop oversized KEX packets.</td>
        <td>Use binary CBOMs to inventory vendor SSH clients and segment legacy gear behind PQC-upgraded jump proxies.</td>
      </tr>
      <tr>
        <td><strong>Static Agent Forwarding</strong></td>
        <td>Unrestricted <code class="inline">ssh-agent</code> forwarding exposes private keys across compromised intermediate servers.</td>
        <td>Disable agent forwarding; combine <code class="inline">ProxyJump</code> with FIDO2 hardware-backed keys (<code class="inline">sk-ssh-ed25519</code>).</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Friction SSH HNDL Defense</div>
    <p>Enabling <code class="inline">mlkem768x25519-sha256</code> in <code class="inline">sshd_config</code> and client configs stops HNDL capture of privileged shell and SFTP sessions immediately, adding only ~1.2 KB to the initial TCP handshake with zero impact on interactive typing latency.</p>
  </div>
""",
        )
    )

    # PAGE 7: SECTION 05 - KERBEROS PKINIT & ACTIVE DIRECTORY
    pages.append(
        page_chrome(
            "SECTION 05 · KERBEROS PKINIT & DIRECTORY SERVICES",
            7,
            """
  <div class="kicker">Section 05 &middot; Enterprise Directory &amp; Domain Controller Security</div>
  <h1 class="page-title">Kerberos PKINIT, Active Directory &amp; LDAPS Directory Modernization</h1>
  <p>
    Enterprise Active Directory (AD) and MIT/Heimdal Kerberos realms govern workstation logons, SQL Server authentication, and legacy banking middleware. Two paths expose directory environments to quantum risk: asymmetric <code class="inline">PKINIT</code> (RFC 4556) certificate/Diffie-Hellman pre-authentication and classical <code class="inline">LDAPS</code> / StartTLS directory binds.<a class="cite" href="#ref6">[6]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Directory Mechanism</th>
        <th style="width:36%;">Quantum or Protocol Failure Mode</th>
        <th style="width:40%;">Post-Quantum Migration Control</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Kerberos PKINIT (RFC 4556)</strong></td>
        <td>Uses RSA/ECDSA CMS signatures and ECDH/DH key exchange inside <code class="inline">AS-REQ</code> / <code class="inline">AS-REP</code> messages.</td>
        <td>Stage hybrid ML-KEM/ML-DSA CMS profiles and force <strong>TCP/88</strong> instead of UDP/88 so multi-KB tickets never fragment.<a class="cite" href="#ref6">[6]</a></td>
      </tr>
      <tr>
        <td><strong>Symmetric Ticket Ciphers</strong></td>
        <td>Legacy <code class="inline">RC4-HMAC</code> or <code class="inline">AES128-CTS-HMAC-SHA1-96</code> falls below 128-bit PQ security margins.</td>
        <td>Deprecate RC4 and enforce <code class="inline">AES256-CTS-HMAC-SHA1-96</code> or <code class="inline">AES256-CTS-HMAC-SHA384-192</code> across all SPNs.</td>
      </tr>
      <tr>
        <td><strong>LDAPS (TCP/636) Binds</strong></td>
        <td>Domain controllers running TLS 1.2 RSA/ECDHE expose credential lookups and directory queries to HNDL.</td>
        <td>Upgrade AD CS / LDAP listeners to TLS 1.3 <code class="inline">X25519MLKEM768</code>; verify negotiated ciphers via eBPF <code class="inline">libssl</code> probes.</td>
      </tr>
      <tr>
        <td><strong>Service Account Keytabs</strong></td>
        <td>Hardcoded keytabs or static LDAP bind passwords in config files bypass MFA and hardware custody.</td>
        <td>Detect static bind secrets via <code class="inline">/cbom/provenance</code> and migrate to gMSA / cloud IAM workload federation.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Why UDP/88 Fails Under PQC PKINIT</div>
      <p>Standard Kerberos clients attempt UDP port 88 first and expect a <code class="inline">KRB_ERR_RESPONSE_TOO_BIG</code> fallback to TCP. In firewalled or NAT environments, oversized PQC <code class="inline">AS-REQ</code> packets trigger silent packet drops unless <code class="inline">udp_preference_limit = 0</code> forces TCP/88 upfront.<a class="cite" href="#ref6">[6]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Sovereign AD CS Template Hygiene</div>
      <p>Audit internal AD Certificate Services templates with QuantZen CBOM and AWS/on-prem scanners to retire legacy 2048-bit RSA smartcard templates and stage dual-root ML-DSA issuance chains cleanly.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Immediate Directory Hardening</div>
    <p>Eliminate <code class="inline">RC4-HMAC</code> and AES-128 Kerberos encryption types, force TCP/88 across KDC client configs, and enforce TLS 1.3 <code class="inline">X25519MLKEM768</code> on every LDAPS directory endpoint ahead of PKINIT PQC extensions.</p>
  </div>
""",
        )
    )

    # PAGE 8: SECTION 06 - SAML, OIDC & BUFFER AGILITY
    pages.append(
        page_chrome(
            "SECTION 06 · SAML, OIDC & CLAIM BUFFER AGILITY",
            8,
            """
  <div class="kicker">Section 06 &middot; QuantZen /cbom/agility Analysis</div>
  <h1 class="page-title">SAML 2.0, OIDC Assertions &amp; Parser Buffer Agility (<code class="inline">/cbom/agility</code>)</h1>
  <p>
    Federated Single Sign-On carries cryptographic proofs inside HTTP headers, cookies, and XML/JSON payloads. When an IdP switches from <code class="inline">RS256</code> or <code class="inline">ES256</code> (64 to 256 B raw signature) to <code class="inline">ML-DSA-65</code> (3,309 B raw; ~4,412 B Base64) plus a 1,952 B public key, fixed-size proxy headers, browser cookies, and custom C/Java/Go token parsers silently truncate or reject logins.<a class="cite" href="#ref2">[2]</a>
  </p>
  <div class="code-block"><span class="code-cm">// Anti-pattern flagged by QuantZen /cbom/agility in custom SSO / PAM token parsers</span>
<span class="code-kw">struct</span> <span class="code-ty">oidc_assertion_buf_v1</span> {
    <span class="code-ty">char</span>  issuer[<span class="code-num">256</span>];
    <span class="code-ty">char</span>  jwt_header_sig[<span class="code-num">1024</span>];   <span class="code-cm">// FAILS: ML-DSA-65 Base64 signature alone is ~4,412 B!</span>
};

<span class="code-cm">// Agile refactoring verified in /code-simulate before IdP cutover</span>
<span class="code-kw">struct</span> <span class="code-ty">oidc_assertion_buf_v2</span> {
    <span class="code-ty">char</span>  issuer[<span class="code-num">256</span>];
    <span class="code-ty">uint32_t</span> sig_len;             <span class="code-cm">// Bounds-checked length supporting ML-DSA-44/65/87</span>
    <span class="code-ty">char</span>  jwt_header_sig[<span class="code-num">16384</span>];  <span class="code-cm">// Safely accommodates PQC JWS + embedded x5c chains</span>
};</div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:23%;">SSO / IAM Component</th>
        <th style="width:38%;">Fixed-Size Trap in Production</th>
        <th style="width:39%;">PQC Auth Failure &amp; Required Fix</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>SAML 2.0 HTTP-Redirect</strong></td>
        <td>URL query caps (~2,048 to 8,192 B) in browsers, WAFs, and legacy SP endpoints.</td>
        <td><code class="inline">ML-DSA-65</code> XMLDSig assertions break URL limits; switch to <strong>HTTP-POST</strong> or <strong>SAML Artifact Binding</strong>.</td>
      </tr>
      <tr>
        <td><strong>Browser Session Cookies</strong></td>
        <td>Storing signed OIDC ID/access JWTs directly inside RFC 6265 cookies (4,096 B max).</td>
        <td>Truncated ML-DSA JWTs loop login endlessly; store an opaque 32 B session ID in cookies + server Redis/DB.</td>
      </tr>
      <tr>
        <td><strong>NGINX / Envoy / ALB</strong></td>
        <td>Default <code class="inline">large_client_header_buffers 4 8k</code> or 8 KB <code class="inline">Authorization</code> header limits.</td>
        <td>Returns <strong>HTTP 431</strong> on multi-claim ML-DSA Bearer tokens; raise proxy header caps to &gt;=16 KB or use opaque tokens.</td>
      </tr>
      <tr>
        <td><strong>C / Java / Go IAM SDKs</strong></td>
        <td><code class="inline">ByteBuffer.allocate(2048)</code> or <code class="inline">char sig[512]</code> inside PAM/OIDC plugins.</td>
        <td>Fails signature decoding on ML-DSA JWKS/SAML; widen buffers via <code class="inline">/cbom/agility</code> and dynamic allocation.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Federation Architecture Rule</div>
    <p>Adopt the <strong>Opaque Edge Session + SAML Artifact</strong> pattern: exchange multi-kilobyte ML-DSA assertions strictly over back-channel TLS 1.3 (<code class="inline">X25519MLKEM768</code>) or HTTP-POST while keeping browser cookies compact and symmetric.</p>
  </div>
""",
        )
    )

    # PAGE 9: SECTION 07 - PAM CUSTODY, CWE-338 & AWS IAM
    pages.append(
        page_chrome(
            "SECTION 07 · PAM CUSTODY, CWE-338 & AWS IAM PROVENANCE",
            9,
            """
  <div class="kicker">Section 07 &middot; QuantZen /cbom/provenance &amp; AWS IAM Discovery</div>
  <h1 class="page-title">PAM Vaults, <code class="inline">CWE-338</code> PKCE/Nonces &amp; AWS IAM Custody (<code class="inline">/cbom/provenance</code>)</h1>
  <p>
    Quantum-safe algorithms cannot rescue an identity plane whose OAuth client secrets are committed to repositories, whose OIDC <code class="inline">code_verifier</code>, <code class="inline">state</code>, or session IDs are drawn from predictable PRNGs (<code class="inline">CWE-338</code>), or whose cloud IAM trust policies trust stale classical OIDC providers.<a class="cite" href="#ref7">[7]</a>
  </p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Hardcoded IdP &amp; SSH Keys</div>
      <p>QuantZen's <code class="inline">/cbom/provenance</code> classifies private keys and client credentials across 6-language ASTs (<code class="inline">HARDCODED_IN_CODE</code>, PEM, env configs vs. Cloud KMS/HSM handles) without ever printing raw secret payloads, plus detects non-constant-time HMAC/token comparisons.</p>
    </div>
    <div class="card">
      <div class="card-title"><code class="inline">CWE-338</code> PKCE, State &amp; Nonce PRNGs</div>
      <p>Using <code class="inline">Math.random()</code>, C <code class="inline">rand()</code>, or Python <code class="inline">random</code> to generate OAuth2 PKCE verifiers, CSRF <code class="inline">state</code>, OIDC <code class="inline">nonce</code>, or password-reset tokens allows state-recovery attacks. QuantZen flags <code class="inline">CWE-338</code> at pre-merge CI gates.<a class="cite" href="#ref7">[7]</a></p>
    </div>
  </div>
  <h2 class="sub">Read-Only 11-Service AWS IAM &amp; Identity Custody Discovery</h2>
  <p>
    QuantZen's <code class="inline">quantzen/aws_discovery/</code> engine performs strictly read-only metadata discovery across 11 AWS services without ever invoking <code class="inline">secretsmanager:GetSecretValue</code>:
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">AWS Identity Plane</th>
        <th style="width:38%;">Metadata Inspected (Read-Only)</th>
        <th style="width:38%;">Custody &amp; Federation Findings</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>AWS IAM &amp; Federation</strong></td>
        <td>IAM OIDC/SAML identity providers, role trust policies, access-key ages, and MFA posture.</td>
        <td>Inventories external SAML XML trust anchors, legacy RSA-only OIDC thumbprints, and stale long-lived IAM keys.</td>
      </tr>
      <tr>
        <td><strong>KMS &amp; CloudHSM</strong></td>
        <td>Asymmetric CMK key specs (RSA/ECC), key rotation schedules, and CloudHSM cluster state.</td>
        <td>Maps IdP token-signing keys to HSM/KMS custody and identifies non-rotating signing roots pre-cutover.</td>
      </tr>
      <tr>
        <td><strong>Secrets Manager, ACM &amp; ALB</strong></td>
        <td>Secret rotation metadata (zero secret reads), ACM cert algorithms, and ALB Cognito/OIDC TLS policies.</td>
        <td>Flags unrotated PAM/OAuth secrets and classical TLS 1.2 listeners terminating federated SSO logins.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Secret Identity Audit Guarantee</div>
    <p>QuantZen maps federated OIDC/SAML trust relationships, KMS signing custody, and secret rotation cadence using strictly read-only metadata APIs, ensuring production credentials and private keys never leave customer custody.</p>
  </div>
""",
        )
    )

    # PAGE 10: SECTION 08 - UNIFIED IDENTITY CBOM
    pages.append(
        page_chrome(
            "SECTION 08 · UNIFIED IDENTITY CBOM",
            10,
            f"""
  <div class="kicker">Section 08 &middot; Eliminating Shadow Identity Dependencies</div>
  <h1 class="page-title">Unified Identity CBOM: AST, Binary PAM/SSH, AWS IAM &amp; eBPF Telemetry</h1>
  <p>
    Enterprise identity stacks sprawl across custom OIDC microservices, C-based PAM modules (<code class="inline">pam_pkcs11</code>, <code class="inline">sssd</code>), OpenSSH binaries, cloud IAM trust policies, and reverse proxies. Unifying static code, compiled binaries, cloud IAM metadata, and live Linux eBPF telemetry into one <strong>CycloneDX 1.6 CBOM</strong> uncovers shadow cryptographic dependencies.<a class="cite" href="#ref8">[8]</a>
  </p>
  <div class="figure-wrap">
    {svg_unified_identity_cbom()}
    <div class="fig-cap">Figure 1.4: Unified Identity CBOM correlating 6-language AST, PAM/SSH binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.</div>
  </div>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Discovery Plane</th>
        <th style="width:38%;">Artifacts &amp; Telemetry Inspected</th>
        <th style="width:38%;">Hidden Identity Risk Exposed</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>6-Language Tree-sitter AST</strong></td>
        <td>Python, Go, JS/TS, Java, Kotlin, and C/C++ auth middleware, JWT verifiers, and WebAuthn RPs.</td>
        <td><code class="inline">CWE-338</code> PKCE/nonce generators, hardcoded OAuth secrets, fixed 1 KB claim buffers, and <code class="inline">RS256</code> pins.</td>
      </tr>
      <tr>
        <td><strong>Offline Binary Scanner</strong></td>
        <td>Compiled <code class="inline">.so</code> PAM modules, <code class="inline">sshd</code>/<code class="inline">sssd</code> binaries, Java <code class="inline">.jar</code> IdP plugins, and Windows/Linux agents.</td>
        <td>Statically linked legacy OpenSSL/PKCS#11 libraries lacking <code class="inline">ML-KEM</code> or <code class="inline">ML-DSA</code> symbols.</td>
      </tr>
      <tr>
        <td><strong>AWS 11-Service Discovery</strong></td>
        <td>IAM IdPs, KMS, CloudHSM, Secrets Manager, ACM, ACM-PCA, ELB/ALB, EC2, S3, RDS, Lambda.</td>
        <td>Stale IAM access keys, unrotated OAuth secrets, RSA-2048 SAML trust roots, and TLS 1.2 ALB SSO listeners.</td>
      </tr>
      <tr>
        <td><strong>Linux eBPF <code class="inline">libssl</code> Probe</strong></td>
        <td>Opt-in read-only BCC uprobes observing live TLS handshakes on IdP, LDAPS, and OAuth token endpoints.</td>
        <td>Detects legacy partner IdP or LDAP clients silently negotiating TLS 1.2 ECDHE despite PQC-ready configs.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Air-Gapped Sovereign Visibility</div>
    <p>All AST, binary, and eBPF <code class="inline">libssl</code> correlation runs inside air-gapped or private VPC perimeters, preserving strict confidentiality over directory topologies, IAM role graphs, and federation partners.</p>
  </div>
""",
        )
    )

    # PAGE 11: SECTION 09 - SANDBOXED MIGRATION & OPENSSL 3.5+
    pages.append(
        page_chrome(
            "SECTION 09 · SANDBOXED IDP & BASTION MIGRATION",
            11,
            f"""
  <div class="kicker">Section 09 &middot; Safe Automated Remediation</div>
  <h1 class="page-title">Sandboxed IdP &amp; Bastion Migration with OpenSSL 3.5+ and Bubblewrap</h1>
  <p>
    A broken SAML signature parser, truncated WebAuthn key column, or misconfigured <code class="inline">sshd_config</code> can lock every engineer and customer out of production systems simultaneously. QuantZen's <code class="inline">/code-simulate</code> engine tests proposed parser diffs, CSPRNG fixes, and OpenSSL 3.5+ <code class="inline">ML-KEM-768</code> / <code class="inline">ML-DSA-65</code> capability self-tests inside a fail-closed Linux <code class="inline">bubblewrap</code> sandbox prior to human approval.<a class="cite" href="#ref2">[2]</a><a class="cite" href="#ref10">[10]</a>
  </p>
  <div class="figure-wrap">
    {svg_sandbox_identity_pipeline()}
    <div class="fig-cap">Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 identity roundtrips and widened claim buffers pre-cutover.</div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">OpenSSL 3.5+ PQC Parity Self-Tests</div>
      <p>Capability-gated OpenSSL 3.5+ checks verify <code class="inline">ML-KEM-768</code> encapsulation and <code class="inline">ML-DSA-65</code> token signing/verification roundtrips inside the target runtime image before any IdP container or bastion AMI deploys.</p>
    </div>
    <div class="card">
      <div class="card-title">Dual-Signing &amp; Fallback Regression</div>
      <p>Simulated migration diffs test widened 16 KB assertion buffers, opaque session cookies, and dual <code class="inline">ES256</code>+<code class="inline">ML-DSA-65</code> JWKS key rollover so legacy relying parties keep authenticating cleanly during phased migration.</p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Lockout Identity Cutover Gate</div>
    <p>Fail-closed <code class="inline">bubblewrap</code> isolation (<code class="inline">--unshare-all</code>, read-only rootfs, private <code class="inline">tmpfs</code>, zero production keys) proves buffer safety, CSPRNG compliance, and OpenSSL 3.5+ parity deterministically before human merge sign-off.</p>
  </div>
""",
        )
    )

    # PAGE 12: SECTION 10 - MOSCA & QISKIT WAVE PLANNING
    pages.append(
        page_chrome(
            "SECTION 10 · MOSCA & QISKIT FEDERATION WAVES",
            12,
            """
  <div class="kicker">Section 10 &middot; Quantitative Quantum Risk Modeling</div>
  <h1 class="page-title">Prioritizing Identity Federation Waves with Mosca <code class="inline">X+Y&gt;Z</code> &amp; IBM Qiskit</h1>
  <p>
    Enterprises operate hundreds of SaaS SAML apps, legacy Kerberos realms, SSH bastions, and workforce passkey stores. Applying <strong>Mosca's inequality</strong> (<code class="inline">X + Y &gt; Z</code>) alongside <strong>IBM Qiskit</strong> fault-tolerant resource modeling lets IAM architects prioritize long-lived trust roots and HNDL-exposed interactive sessions first.<a class="cite" href="#ref12">[12]</a>
  </p>
  <p>
    QuantZen's <code class="inline">quantzen/quantum/</code> module executes IBM Qiskit <code class="inline">StatevectorSampler</code> Shor and Grover demonstration circuits plus Gidney-Ekera 2021 logical-qubit estimates while strictly separating hardware CRQC projections from binding regulatory cutoffs (NSA CNSA 2.0, NIST IR 8547, RBI Q-SAFE, DPDP Rules).
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:15%;">Wave</th>
        <th style="width:24%;">Trust Lifespan (X)</th>
        <th style="width:33%;">Target Identity &amp; IAM Assets</th>
        <th style="width:28%;">Engineering Deliverable</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill-sm pill-navy">Wave 1</span></td>
        <td><strong>10 to 25+ Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Root Trust &amp; Privileged Access</span></td>
        <td>OpenSSH bastions, SAML/OIDC root IdPs, hardware FIDO2 fleet procurement, PAM vaults, and <code class="inline">CWE-338</code> fixes.</td>
        <td>Enable <code class="inline">mlkem768x25519-sha256</code>, fix static secrets &amp; PRNGs, widen RP/proxy claim buffers &gt;=16 KB.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-blue">Wave 2</span></td>
        <td><strong>3 to 10 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Directory &amp; Workforce SSO</span></td>
        <td>Kerberos PKINIT / AD CS, LDAPS domain controllers, AWS IAM OIDC roles, and customer-facing OAuth2 edges.</td>
        <td>Enforce TCP/88 + AES-256 Kerberos, <code class="inline">X25519MLKEM768</code> LDAPS/IdP TLS 1.3, and KMS-backed ML-DSA signing.</td>
      </tr>
      <tr>
        <td><span class="pill-sm pill-cyan">Wave 3</span></td>
        <td><strong>&lt; 3 Years</strong><br/><span style="font-size:7.6pt;color:#4A5D78;">Ephemeral Dev &amp; Internal SSO</span></td>
        <td>Short-lived staging OIDC clients, sandboxed internal portals, and ephemeral CI federation roles.</td>
        <td>Standardize OpenSSL 3.5+ base images and pre-merge AST/CBOM agility gates across all templates.</td>
      </tr>
    </tbody>
  </table>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">Authenticator Hardware Cycle Alignment</div>
      <p>Because enterprise FIDO2 hardware keys and HSMs carry 5-to-10-year hardware depreciation cycles, Wave 1 aligns procurement specs early so new tokens support agile/PQC firmware paths.<a class="cite" href="#ref11">[11]</a></p>
    </div>
    <div class="card">
      <div class="card-title">Strict Timeline Separation</div>
      <p>QuantZen keeps Qiskit research-grade qubit scaling distinct from mandatory compliance gates such as India's DPDP Rules (May 13, 2027) and NIST IR 8547's 2030/2031 transition deadlines.<a class="cite" href="#ref11">[11]</a></p>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Risk-Weighted IAM Sequencing</div>
    <p>Stop HNDL capture on OpenSSH bastions and IdP TLS 1.3 in Wave 1 alongside hardcoded-secret and <code class="inline">CWE-338</code> remediation, while rolling out widened SAML/OIDC ML-DSA assertion verification across Wave 2 workloads.</p>
  </div>
""",
        )
    )

    # PAGE 13: SECTION 11 - RED AGENT, AUDIT CHAINS & MANDATES
    pages.append(
        page_chrome(
            "SECTION 11 · VERIFICATION & GLOBAL MANDATES",
            13,
            """
  <div class="kicker">Section 11 &middot; Continuous IAM Proof &amp; Regulatory Alignment</div>
  <h1 class="page-title">Continuous IAM Red-Agent Verification, Audit Chains &amp; Global Mandates</h1>
  <p>
    Identity drift occurs silently whenever a developer spins up a shadow OIDC client, a bastion reverts to weak SSH KEX algorithms, or an ALB listener falls back to TLS 1.2. QuantZen's <strong>24/7 SSRF-safe Autonomous Red Agent</strong> (with deterministic fallback) probes authorized IdP, JWKS, and IAM edge endpoints under strict RFC 1918/metadata SSRF guards, sealing every CycloneDX CBOM, eBPF wire check, and sandbox result into a <strong>SHA-256 hash-chained audit trail</strong>.<a class="cite" href="#ref8">[8]</a>
  </p>
  <table class="data-tbl">
    <thead>
      <tr>
        <th style="width:24%;">Mandate / Standard</th>
        <th style="width:22%;">Effective Window</th>
        <th style="width:54%;">Identity, IAM &amp; Federation Evidence Required</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NSA CNSA 2.0</strong></td>
        <td>Jan 2027 Gate to 2030/33</td>
        <td>Mandates ML-DSA-87 / LMS code/credential signing and ML-KEM-1024 network/SSH key exchange for NSS systems.<a class="cite" href="#ref9">[9]</a></td>
      </tr>
      <tr>
        <td><strong>NIST IR 8547</strong></td>
        <td>2030 / 2031 Federal Cutoff</td>
        <td>Deprecates RSA/ECDSA signatures and ECDH across federal IAM and federation infrastructure by 2030/2031.<a class="cite" href="#ref11">[11]</a></td>
      </tr>
      <tr>
        <td><strong>India DPDP Act &amp; Rules</strong></td>
        <td>May 13, 2027 (Full Rules)</td>
        <td>Requires reasonable cryptographic and access-control safeguards protecting personal data against statutory penalties.</td>
      </tr>
      <tr>
        <td><strong>India RBI Q-SAFE &amp; CSCRF</strong></td>
        <td>2026 to 2027+ Roadmap</td>
        <td>Requires CBOM inventory, MFA/PAM governance, and quantum-readiness evidence across banking identity planes.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>EU DORA, NIS2 &amp; eIDAS 2.0</strong></td>
        <td>Active Enforcement</td>
        <td>Mandates strong cryptographic lifecycle controls, third-party IdP resilience testing, and verifiable audit trails.<a class="cite" href="#ref10">[10]</a></td>
      </tr>
      <tr>
        <td><strong>UAE Encryption Policy</strong></td>
        <td>Active National Mandate</td>
        <td>Requires post-quantum transition planning and cryptographic inventory across regulated digital identity systems.</td>
      </tr>
    </tbody>
  </table>
  <div class="takeaway">
    <div class="takeaway-lbl">Unified Identity Compliance Ledger</div>
    <p>One tamper-evident SHA-256 hash chain uniting CycloneDX 1.6 identity CBOMs, AWS IAM custody maps, eBPF wire snapshots, and OpenSSL 3.5+ sandbox proofs satisfies DPDP, RBI Q-SAFE, CNSA 2.0, NIST IR 8547, and EU DORA auditors together.</p>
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
  <h1 class="page-title">How QuantZen Operationalizes Post-Quantum Identity &amp; Federation</h1>
  <p>
    QuantNexus Technology builds <strong>QuantZen&trade;</strong> around a unified <strong>Verify &rarr; Route &rarr; Prove</strong> software architecture executing inside private VPCs or air-gapped enterprise perimeters without extracting secrets or directory records. Below we separate verified production capabilities built today from planned 2027+ identity roadmap extensions:
  </p>
  <div class="grid-2">
    <div class="card" style="background:#F1FAFD; border-color:#8BD7EE;">
      <div class="card-title" style="color:#0B5E8A;">Available Today (Production Software Platform)</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>AST, Binary &amp; AWS IAM CBOM:</strong> Scans 6-language SSO/IAM codebases, <code class="inline">.so/.dll/.exe/.jar</code> PAM/SSH binaries, and 11 AWS services (<code class="inline">IAM, KMS, CloudHSM, Secrets Manager, ACM, ALB</code>) with zero <code class="inline">get_secret_value</code> calls.</li>
        <li><strong>Claim Buffer &amp; Custody Gates:</strong> Detects fixed assertion/COSE buffers (<code class="inline">/cbom/agility</code>), hardcoded client secrets, and <code class="inline">CWE-338</code> PKCE/nonce PRNGs (<code class="inline">/cbom/provenance</code>).</li>
        <li><strong>eBPF Live-Wire &amp; Bubblewrap Sandbox:</strong> Correlates Linux eBPF <code class="inline">libssl</code> IdP/LDAP telemetry with CycloneDX CBOMs and verifies OpenSSL 3.5+ <code class="inline">ML-KEM-768/ML-DSA-65</code> roundtrips via <code class="inline">/code-simulate</code>.</li>
        <li><strong>Qiskit Lab, Red Agent &amp; Audit Chain:</strong> Ranks Mosca/Gidney-Ekera federation waves, probes IdP edges safely, and exports 19-framework SHA-256 receipts.</li>
      </ul>
    </div>
    <div class="card" style="background:#FFFCF5; border-color:#F0CFA0;">
      <div class="card-title" style="color:#8A5300;">Planned 2027+ Identity &amp; Federation Roadmap</div>
      <ul class="clean-list" style="margin-top:5px;">
        <li><strong>Multi-IdP Hybrid JWKS &amp; SAML Orchestrator (2027+):</strong> Automated dual-signing key rollover across enterprise IdPs, cloud IAM federation trusts, and reverse-proxy header tiers.</li>
        <li><strong>FIDO2 &amp; Kerberos PKINIT Readiness Profiler (2027+):</strong> Automated RP credential-schema checks, CTAP2 firmware capability tracking, and TCP/88 AD policy validation.</li>
        <li><strong>Federated Sovereign Trust Portal &amp; SI Workbench (2028+):</strong> Multi-tenant cross-organization CBOM attestation for banking networks and global system integrators.</li>
      </ul>
    </div>
  </div>
  <div class="takeaway">
    <div class="takeaway-lbl">Zero-Lockout Identity Evolution</div>
    <p>QuantZen preserves existing workforce IdPs, PAM vaults, and hardware security keys while systematically eliminating hardcoded secrets, <code class="inline">CWE-338</code> nonces, and fixed claim buffers ahead of hybrid PQC federation cutover.</p>
  </div>
""",
        )
    )

    # PAGE 15: SECTION 13 - CHECKLIST, GLOSSARY & REFERENCES
    checklist = [
        ("Build an Identity-to-Wire CBOM", "Correlate 6-language auth AST, PAM/SSH binaries, 11-service AWS IAM posture, and eBPF libssl probes."),
        ("Enable OpenSSH Hybrid KEX", "Enforce mlkem768x25519-sha256 on bastions and SFTP servers to stop SSH HNDL session capture."),
        ("Upgrade IdP & LDAPS TLS 1.3", "Move SSO endpoints and directory listeners from TLS 1.2 to hybrid X25519MLKEM768 with eBPF verification."),
        ("Adopt Opaque Browser Cookies", "Keep RFC 6265 cookies as 32 B opaque session handles and bind SAML via Artifact or HTTP-POST."),
        ("Widen Claim & RP Buffers", "Run /cbom/agility to expand fixed 512-4,096 B JWT, SAML, proxy header, and WebAuthn RP columns to >=16 KB."),
        ("Force Kerberos TCP/88 + AES-256", "Retire RC4/AES-128 Kerberos types and set udp_preference_limit = 0 before PKINIT PQC rollouts."),
        ("Remove Hardcoded OAuth/SSH Keys", "Use /cbom/provenance to migrate repository client secrets and static SSH keys into KMS/HSM custody."),
        ("Block CWE-338 PKCE/Nonce PRNGs", "Enforce CSPRNGs for PKCE code_verifier, OAuth state, OIDC nonce, and reset tokens in CI."),
        ("Verify in Bubblewrap First", "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 roundtrips and dual-JWKS fallbacks via /code-simulate."),
        ("Anchor SHA-256 Audit Proof", "Continuously probe authorized IdP edges with Red Agent and export hash-chained DPDP / CNSA 2.0 receipts."),
    ]
    chk_html = "".join(
        f'<div class="chk-item"><span class="chk-num">{i + 1}</span><strong>{t}:</strong> {d}</div>'
        for i, (t, d) in enumerate(checklist)
    )

    glossary = [
        ("mlkem768x25519-sha256:", "Hybrid OpenSSH key exchange pairing Curve25519 with FIPS 203 ML-KEM-768 to defend sessions against HNDL."),
        ("FIDO2 / WebAuthn COSE:", "Binary CBOR Object Signing and Encryption encoding used by passkeys and hardware authenticators."),
        ("Kerberos PKINIT (RFC 4556):", "Public-key initial authentication in Kerberos/Active Directory requiring TCP/88 for multi-KB PQC tickets."),
        ("SAML Artifact Binding:", "Back-channel SSO exchange retrieving assertions over TLS 1.3 so multi-KB ML-DSA XML never hits URL caps."),
        ("CWE-338 Weak PRNG:", "Predictable random generators used for PKCE verifiers, OAuth state, or session IDs, caught by AST gates."),
        ("eBPF libssl Probe:", "Read-only Linux kernel uprobe verifying live TLS cipher negotiation on IdP and LDAPS sockets."),
    ]
    gloss_html = "".join(
        f'<div class="gloss-item"><span class="gloss-term">{t}</span> {d}</div>'
        for t, d in glossary
    )

    refs = [
        ("[1]", "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)", "https://csrc.nist.gov/pubs/fips/203/final"),
        ("[2]", "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/204/final"),
        ("[3]", "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)", "https://csrc.nist.gov/pubs/fips/205/final"),
        ("[4]", "OpenSSH Release Notes & Post-Quantum Hybrid Key Exchange (mlkem768x25519-sha256)", "https://www.openssh.com/pq.html"),
        ("[5]", "W3C Web Authentication (WebAuthn) & FIDO Alliance CTAP2 Specifications", "https://www.w3.org/TR/webauthn-3/"),
        ("[6]", "IETF RFC 4556: Public Key Cryptography for Initial Authentication in Kerberos (PKINIT)", "https://www.rfc-editor.org/rfc/rfc4556"),
        ("[7]", "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator", "https://cwe.mitre.org/data/definitions/338.html"),
        ("[8]", "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)", "https://cyclonedx.org/capabilities/cbom/"),
        ("[9]", "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance", "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF"),
        ("[10]", "Regulation (EU) 2022/2554 (DORA) & Reserve Bank of India (RBI) IT Governance Master Direction", "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"),
        ("[11]", "NIST IR 8547: Transition to Post-Quantum Cryptography Standards", "https://csrc.nist.gov/pubs/ir/8547/ipd"),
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
  <h1 class="page-title" style="font-size:17.2pt; margin-bottom:5px;">10-Step Identity &amp; Federation PQC Checklist &amp; References</h1>
  <div class="chk-grid">{chk_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Identity, IAM &amp; Post-Quantum Glossary</h2>
  <div class="gloss-grid">{gloss_html}</div>
  <h2 class="sub" style="margin:6px 0 3px 0; font-size:10.0pt;">Primary Authoritative References</h2>
  <ul class="ref-list">{refs_html}</ul>
  <div style="margin-top:6px; background:#F8FBFF; border:1px solid #DCE6F2; border-radius:7px; padding:6px 9px; font-size:7.25pt; line-height:1.34; color:#4A5D78;">
    <strong style="color:#071B35;">Publication &amp; Educational Notice:</strong> QuantZen Knowledge Series &middot; Whitepaper 012 (December 18, 2026 Edition 1.0) &middot; Authored by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a class="ext-link" href="https://www.quantzenpqc.com/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation">quantzenpqc.com/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation</a>. Provided for educational and architectural planning purposes; standards and regulatory deadlines may evolve.
  </div>
""",
        )
    )

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation | QuantZen Whitepaper 012</title>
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
      <div class="pill">QUANTZEN KNOWLEDGE SERIES &middot; WHITEPAPER 012</div>
    </div>
    <div class="mid">
      <div>
        <div class="bar"></div>
        <h1>Post-Quantum Identity, IAM, Passkeys &amp; Zero-Trust Federation</h1>
        <div class="sub">FIDO2 WebAuthn Agility, OpenSSH ML-KEM Bastions, Kerberos PKINIT, SAML/OIDC Buffers &amp; Credential Custody</div>
        <div class="tags">
          <span class="tag-dark">FIDO2 + ML-DSA</span>
          <span class="tag-out">OpenSSH ML-KEM &amp; PKINIT</span>
          <span class="tag-cyan">AWS IAM &amp; Claim Agility</span>
        </div>
      </div>
      <div class="diagram-card">
        {svg_cover_stack()}
      </div>
    </div>
    <div class="ftr">
      <span><strong>QuantNexus Technology Private Limited</strong> &middot; 15-Page Technical Whitepaper</span>
      <span class="url">https://www.quantzenpqc.com/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation</span>
    </div>
  </div>
</body>
</html>"""
    TMP_COVER_HTML.write_text(cover_html, encoding="utf-8")
    cover_pdf = BUILD_DIR / "cover_012.pdf"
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
attrs[PDFDocumentAttribute.titleAttribute] = "Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation"
attrs[PDFDocumentAttribute.authorAttribute] = "QuantNexus Technology Private Limited Research Team"
attrs[PDFDocumentAttribute.subjectAttribute] = "Hybrid FIDO2 WebAuthn Attestation, OpenSSH ML-KEM Bastions, Kerberos PKINIT, SAML and OIDC Token Agility, and Privileged Credential Provenance (QuantZen Knowledge Series: Whitepaper 012)"
attrs[PDFDocumentAttribute.creatorAttribute] = "QuantNexus Technology Private Limited"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Identity Security", "IAM", "FIDO2", "WebAuthn", "OpenSSH", "Kerberos PKINIT", "SAML", "OIDC", "ML-KEM", "ML-DSA", "CBOM", "QuantZen"]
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
