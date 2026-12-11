import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  ExternalLink,
  BookOpen,
  Clock,
  Calendar,
  Share2,
  Check,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import WhitepaperContentGate from "../components/WhitepaperContentGate";
import { WHITEPAPERS } from "../data/whitepapersData";
import { trackEvent } from "../lib/analytics";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const WP = WHITEPAPERS.find((w) => w.number === "003");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Executive Summary: Continuous Device Security" },
  { id: "imagine-scenario", num: "02", label: "Imagine a Smart Meter Fifteen Years From Today" },
  { id: "product-anatomy", num: "03", label: "Anatomy of a Connected Product (Six Layers)" },
  { id: "supply-chain", num: "04", label: "Hidden Complexity of Modern Supply Chains" },
  { id: "secure-by-design", num: "05", label: "Security Starts Before Manufacturing" },
  { id: "device-trust", num: "06", label: "Establishing Device Trust: The Passport Analogy" },
  { id: "sbom-and-cbom", num: "07", label: "SBOM vs. CBOM & Illustrative Gateway Inventory" },
  { id: "secure-deployment", num: "08", label: "Secure Deployment & Mutual Cloud Authentication" },
  { id: "post-deployment", num: "09", label: "Security After Deployment: OTA Updates & Retirement" },
  { id: "quantum-threat", num: "10", label: "The Quantum Threat Explained Simply" },
  { id: "crypto-agility", num: "11", label: "Cryptographic Agility & Constrained Hardware" },
  { id: "regulatory-landscape", num: "12", label: "Regulatory & Standards Landscape" },
  { id: "quantzen-approach", num: "13", label: "From Fragmented Tools to Verify → Route → Prove" },
  { id: "checklist-references", num: "14", label: "Readiness Checklist & Authoritative References" },
];

const ARCHITECTURE_LAYERS = [
  [
    "1. Hardware & Silicon Chips",
    "Provide an immutable Root of Trust, tamper-resistant key storage, true random number generation (TRNG), and disabled manufacturing debug interfaces.",
    "Unprotected flash memory or exposed serial/JTAG ports enable physical key extraction or unsigned code flashing.",
  ],
  [
    "2. Operating System & Firmware",
    "Enforce Secure Boot signature checks, privilege separation, memory safety hardening, and fail-safe dual-bank firmware partitions.",
    "Buffer overflows or unverified bootloader stages permit attackers to persist inside critical control routines.",
  ],
  [
    "3. Cryptographic Libraries",
    "Implement vetted encryption, digital signature, and key-exchange primitives with proper entropy seeding and abstracted key/signature buffers.",
    "Deprecated hashes, predictable RNGs (CWE-338), or hardcoded 64-byte/256-byte C structs block security upgrades.",
  ],
  [
    "4. Network Communication",
    "Enforce mutual authentication, encrypt links in transit, verify certificate chains strictly, and accommodate low-bandwidth link frames.",
    "Unencrypted local interfaces or skipped hostname validation expose fleets to eavesdropping and broker spoofing.",
  ],
  [
    "5. Cloud Infrastructure",
    "Manage per-device Public Key Infrastructure (PKI), isolate telemetry topics by device identity, sign OTA updates, and support fast revocation.",
    "Shared fleet credentials allow one extracted secret from a single unit to compromise thousands of deployed devices.",
  ],
  [
    "6. Applications & AI",
    "Sanitize telemetry prior to automated control decisions, detect fleet behavioural anomalies, and safeguard enterprise APIs and analytics.",
    "Spoofed field measurements corrupt forecasting dashboards or trigger unauthorized operational actions.",
  ],
];

const GATEWAY_CBOM_ROWS = [
  [
    "ROM Bootloader",
    "vendor-boot v1.4",
    "RSA-2048 + SHA-256",
    "Firmware Root Public Key Hash (OTP)",
    "Mask ROM stores a hardcoded 256-byte signature struct with no post-quantum path.",
  ],
  [
    "OTA Verifier",
    "mcuboot-mod v1.9",
    "ECDSA P-256",
    "OTA Signing Public Cert (exp. 2029)",
    "Fixed 64-byte C buffer rejects larger signatures such as ML-DSA-65 without bootloader update.",
  ],
  [
    "Cloud Telemetry",
    "mbedTLS 3.5.x",
    "TLS 1.3 / ECDHE-P256 / AES-128-GCM",
    "Device ID Cert inside Secure Element",
    "Prepared for hybrid key exchange once cloud broker policies rotate.",
  ],
  [
    "Sub-GHz Radio",
    "radio-blob v2.1 (bin)",
    "AES-128-CCM",
    "Pre-shared Network Key reference",
    "Opaque binary module exhibits non-cryptographic rand() usage flagged under CWE-338.",
  ],
  [
    "Local Diagnostics",
    "http-diag v0.8",
    "SHA-1 digest + TLS 1.1 fallback",
    "Self-signed service cert metadata",
    "Deprecated digest and legacy TLS fallback remain reachable on local port.",
  ],
];

const REGULATORY_ROWS = [
  [
    "EU Cyber Resilience Act (CRA) (Reg. (EU) 2024/2847)",
    "Binding EU Law (EU market access)",
    "Entered into force Dec 2024; vulnerability reporting Sept 11, 2026; full essential requirements & SBOM Dec 11, 2027",
    "Mandates secure-by-design hardware/software, technical documentation including SBOM, vulnerability handling, and state-of-the-art cryptography (does not mandate universal PQC cutover in 2027).",
  ],
  [
    "NIST IR 8259 Revision 1",
    "Voluntary Technical Guidance",
    "Final publication April 20, 2026",
    "Defines foundational cybersecurity capabilities and non-technical lifecycle support activities for IoT product manufacturers.",
  ],
  [
    "NIST SP 800-218 (SSDF)",
    "Voluntary Framework (Procurement-cited)",
    "v1.1 Feb 2022; Rev. 1 (v1.2) IPD Dec 17, 2025",
    "Provides repeatable secure software development practices covering organization prep, build hygiene, release verification, and response.",
  ],
  [
    "NIST FIPS 203, 204, 205",
    "U.S. Federal Cryptographic Standards",
    "Finalized August 13, 2024",
    "Authorizes ML-KEM, ML-DSA, and SLH-DSA for federal, critical infrastructure, and global PQC transition roadmaps.",
  ],
  [
    "NIST CSWP 39 & NIST IR 8547",
    "Voluntary & Transition Guidance",
    "CSWP 39 finalized Dec 2025",
    "Guides engineering teams on crypto-agile architectures and structured deprecation of quantum-vulnerable public-key algorithms.",
  ],
  [
    "OWASP CycloneDX v1.6 / v1.7 (ECMA-424 2nd Ed.)",
    "Open Technical Schema Standard",
    "v1.6 (CBOM intro); v1.7 / ECMA-424 2nd Ed. Dec 2025",
    "Unifies Software Bill of Materials (SBOM) dependency graphs with structured Cryptographic Bill of Materials (CBOM) inventories.",
  ],
];

const REFERENCES = [
  {
    id: "ref-1",
    num: "[1]",
    label: "NIST FIPS 203 (Finalized Aug 13, 2024): Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)",
    url: "https://csrc.nist.gov/pubs/fips/203/final",
  },
  {
    id: "ref-2",
    num: "[2]",
    label: "NIST FIPS 204 (Finalized Aug 13, 2024): Module-Lattice-Based Digital Signature Standard (ML-DSA)",
    url: "https://csrc.nist.gov/pubs/fips/204/final",
  },
  {
    id: "ref-3",
    num: "[3]",
    label: "NIST FIPS 205 (Finalized Aug 13, 2024): Stateless Hash-Based Digital Signature Standard (SLH-DSA)",
    url: "https://csrc.nist.gov/pubs/fips/205/final",
  },
  {
    id: "ref-4",
    num: "[4]",
    label: "NIST IR 8259 Revision 1 (Final April 20, 2026): Foundational Cybersecurity Activities for IoT Product Manufacturers",
    url: "https://csrc.nist.gov/pubs/ir/8259/r1/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "NIST SP 800-218 (SSDF v1.1 & Rev. 1 IPD Dec 17, 2025): Secure Software Development Framework",
    url: "https://csrc.nist.gov/Projects/ssdf",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "NIST CSWP 39 (Finalized Dec 2025): Considerations for Achieving Crypto Agility: Strategies and Practices",
    url: "https://csrc.nist.gov/pubs/cswp/39/final",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "European Union Cyber Resilience Act, Regulation (EU) 2024/2847 (EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "OWASP CycloneDX v1.6 / v1.7 & ECMA-424 (2nd Ed., Dec 2025): Cryptographic Bill of Materials Specification",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
];

function DiagramFrame({ caption, children }) {
  return (
    <figure className="my-7 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 sm:p-6">
      <p className="sm:hidden mb-2 font-mono text-[10.5px] text-slate-500">
        ← Swipe diagram horizontally →
      </p>
      <div className="w-full overflow-x-auto [-webkit-overflow-scrolling:touch] [&_svg]:min-w-[520px] sm:[&_svg]:min-w-0">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-snug text-[#4A5D78]">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function WhitepaperConnectedDeviceLifecycle() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(PAGE_URL);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  };

  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp003_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Securing the Connected Device Lifecycle: Supply Chain Security, Cryptographic Trust & PQC Readiness (QuantZen Whitepaper 003)"
  )}&url=${encodeURIComponent(PAGE_URL)}`;

  return (
    <>
      <PageMeta
        path={WP.path}
        title={WP.seoTitle}
        exactTitle={true}
        description={WP.seoDescription}
        ogType="article"
        ogImage={WP.ogImage}
        schemaType="Article"
        authorKey="researchTeam"
        datePublished={WP.publishedAt}
        dateModified={WP.updatedAt}
        headline={WP.headline}
        breadcrumbs={[
          { name: "Published Whitepapers", path: "/resources/whitepapers" },
          { name: "Whitepaper 003 · Connected Device Lifecycle", path: WP.path },
        ]}
      />

      {/* Publication Hero */}
      <Section className="bg-[#071B35] text-white border-b border-[#1262C5]/30">
        <Wrap>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-sky-200/80"
          >
            <Link to="/" className="hover:text-white no-underline">Home</Link>
            <span>/</span>
            <Link to="/resources/whitepapers" className="hover:text-white no-underline">
              Published Whitepapers
            </Link>
            <span>/</span>
            <span className="text-[#13BCE5]">Whitepaper 003: Connected Device Lifecycle</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  QuantZen Knowledge Series &middot; Whitepaper 003
                </span>
                <div className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1">
                  <img
                    src="/Logo.png"
                    alt="QuantZen™ product mark"
                    width="22"
                    height="22"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
                  <img
                    src="/quantnexus-logo.png"
                    alt="QuantNexus Technology Private Limited corporate logo"
                    width="72"
                    height="20"
                    className="h-5 w-auto object-contain"
                  />
                </div>
              </div>

              <h1 className="font-disp text-[31px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Securing the Connected Device Lifecycle
                <span className="block mt-2.5 text-[18px] sm:text-[22px] font-medium text-[#13BCE5]">
                  An End-to-End Approach to Supply Chain Security, Cryptographic Trust and
                  Post-Quantum Readiness
                </span>
              </h1>

              <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-slate-200">
                An educational 15-page guide for connected product manufacturers, engineering
                managers, semiconductor and telecom leaders, and policymakers managing connected
                systems from pre-manufacturing design through safe end-of-life decommissioning.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  {WP.edition}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  {WP.readTime} &middot; 15-page A4 publication
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={14} className="text-[#13BCE5]" />
                  Email &amp; PDF edition
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => trackDownload("hero_download")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-6 py-3 text-[14px] font-semibold text-[#071B35] border-0 cursor-pointer shadow-sm transition-colors"
                >
                  <Download size={16} />
                  <span>Download 15-Page PDF ({WP.pdfSizeLabel})</span>
                </button>
                <button
                  type="button"
                  onClick={() => trackDownload("hero_open")}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 hover:bg-white/20 px-5 py-3 text-[14px] font-semibold text-white cursor-pointer transition-colors"
                >
                  <span>Email PDF Edition</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>

            {/* Cover Connected-Device Lifecycle Vector Diagram */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#13BCE5]/30 bg-white p-4 shadow-lg">
                <svg
                  viewBox="0 0 500 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Eight-stage connected device lifecycle diagram connecting design, supply chain, identity, SBOM/CBOM, onboarding, OTA updates, crypto-agility, and decommissioning"
                >
                  <circle cx="250" cy="140" r="94" fill="none" stroke="#DCE7F3" strokeWidth="18" />
                  <circle
                    cx="250"
                    cy="140"
                    r="94"
                    fill="none"
                    stroke="#13BCE5"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                  />
                  <circle cx="250" cy="140" r="52" fill="#071B35" />
                  <text
                    x="250"
                    y="132"
                    textAnchor="middle"
                    fill="#8DE4FA"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="1.4"
                  >
                    CONTINUOUS
                  </text>
                  <text x="250" y="147" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
                    DEVICE TRUST
                  </text>
                  <text x="250" y="160" textAnchor="middle" fill="#CBE3F8" fontSize="7.5">
                    Verify · Route · Prove
                  </text>

                  <g fontSize="8" fontWeight="700">
                    <rect x="190" y="10" width="120" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="250" y="27" textAnchor="middle" fill="#071B35">1. Secure by Design</text>

                    <rect x="332" y="42" width="144" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="404" y="59" textAnchor="middle" fill="#071B35">2. Multi-Tier Supply Chain</text>

                    <rect x="358" y="126" width="132" height="28" rx="6" fill="#FFFFFF" stroke="#13BCE5" strokeWidth="1.6" />
                    <text x="424" y="143" textAnchor="middle" fill="#071B35">3. Hardware Identity</text>

                    <rect x="332" y="210" width="144" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="404" y="227" textAnchor="middle" fill="#071B35">4. SBOM &amp; CBOM Audit</text>

                    <rect x="190" y="242" width="120" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="250" y="259" textAnchor="middle" fill="#071B35">5. Mutual TLS Cloud</text>

                    <rect x="24" y="210" width="144" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="96" y="227" textAnchor="middle" fill="#071B35">6. Signed OTA Care</text>

                    <rect x="10" y="126" width="132" height="28" rx="6" fill="#FFFFFF" stroke="#13BCE5" strokeWidth="1.6" />
                    <text x="76" y="143" textAnchor="middle" fill="#071B35">7. PQC Crypto-Agility</text>

                    <rect x="24" y="42" width="144" height="28" rx="6" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="96" y="59" textAnchor="middle" fill="#071B35">8. Safe End-of-Life</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      {/* Main Article + Sticky Table of Contents */}
      <WhitepaperContentGate whitepaper={WP}>
      <Section className="bg-white">
        <Wrap>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-[92px] space-y-6">
                <Link
                  to="/resources/whitepapers"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F2] bg-[#F8FBFF] hover:border-[#1262C5] px-4 py-2 text-[13px] font-semibold text-[#071B35] no-underline transition-colors"
                >
                  <ArrowLeft size={14} className="text-[#1262C5]" />
                  All Published Whitepapers
                </Link>

                <div className="rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Table of Contents
                  </p>
                  <nav aria-label="Whitepaper chapters" className="space-y-1.5">
                    {TOC_ITEMS.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] leading-snug text-[#243247] hover:bg-[#EAF4FC] hover:text-[#071B35] no-underline transition-colors"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#1262C5] pt-0.5 shrink-0">
                          {item.num}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="rounded-2xl border border-[#DCE6F2] bg-white p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1262C5] mb-3 inline-flex items-center gap-1.5">
                    <Share2 size={13} />
                    Share Whitepaper 003
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={linkedinShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#1262C5] px-3 py-2 text-[12.5px] font-semibold text-slate-800 no-underline"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={xShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#1262C5] px-3 py-2 text-[12.5px] font-semibold text-slate-800 no-underline"
                    >
                      X / Twitter
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#1262C5] px-3 py-2 text-[12.5px] font-semibold text-slate-800 cursor-pointer"
                    >
                      {copied ? <Check size={13} className="text-emerald-600" /> : null}
                      {copied ? "Link Copied" : "Copy Link"}
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8 space-y-12 text-[16px] leading-[1.7] text-[#243247]">
              {/* 01 Executive Summary */}
              <section id="executive-summary" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Executive Summary
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Connected Products Demand Continuous Security Across Every Operational Year
                </h2>
                <p>
                  Modern connected products, from industrial controllers and smart utility meters to
                  connected vehicles and telecom gateways, routinely operate in the field for ten
                  to twenty years. Unlike corporate laptops replaced every few years under active IT
                  administration, physical devices are installed inside substations, factories,
                  hospitals, and homes where truck rolls and physical replacement are disruptive and
                  costly.
                </p>
                <p className="mt-4">
                  Enduring product trust depends on five connected practices: managing multi-tier
                  supply-chain provenance, anchoring cryptographic device identity in silicon,
                  maintaining a Software Bill of Materials (SBOM) alongside a Cryptographic Bill of
                  Materials (CBOM), operating safe over-the-air firmware updates, and planning early
                  for long-term cryptographic agility and post-quantum readiness.
                </p>
              </section>

              {/* 02 Imagine Scenario */}
              <section id="imagine-scenario" className="scroll-mt-24">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber-900 mb-3">
                  Illustrative Scenario
                </div>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Imagine a Smart Electricity Meter Fifteen Years From Today
                </h2>
                <blockquote className="rounded-xl border-l-4 border-[#13BCE5] bg-[#F1FAFD] px-5 py-4 text-[17px] font-medium text-[#071B35]">
                  “Imagine a smart electricity meter installed today that must remain operational for
                  the next fifteen years.”
                </blockquote>
                <p className="mt-4">
                  On installation day, the meter looks like a single cohesive unit. Beneath its
                  casing, however, sit hardware, firmware, digital certificates, communication stacks,
                  and cloud links supplied by six or more independent organizations: a semiconductor
                  manufacturer, a pre-certified cellular modem supplier, a firmware contractor, the
                  meter Original Equipment Manufacturer (OEM), a field integrator, and the utility
                  cloud operator.
                </p>
                <p className="mt-4">
                  If a serious Transport Layer Security (TLS) library flaw surfaces in year five, a
                  certification authority retires in year nine, or post-quantum cryptographic
                  requirements arrive in year twelve, teams without component visibility or flexible
                  update buffers cannot quickly tell which deployed batches are affected, nor patch
                  them safely without risking field bricking.
                </p>
              </section>

              {/* 03 Anatomy */}
              <section id="product-anatomy" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Product Architecture
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Anatomy of a Connected Product: Six Layers of Shared Responsibility
                </h2>
                <p>
                  A connected device operates like a multi-story building: upper cloud dashboards
                  and automation remain trustworthy only if silicon roots of trust, operating systems,
                  cryptographic libraries, and communication links below them are intact.
                </p>
                <DiagramFrame caption="Figure 1: Six security layers inside connected products and the corresponding operational responsibilities.">
                  <svg
                    viewBox="0 0 640 220"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Six-layer connected product architecture from hardware and semiconductor chips through operating system, cryptographic libraries, network communication, cloud infrastructure, to applications and AI"
                  >
                    <rect x="0" y="0" width="640" height="220" rx="12" fill="#FFFFFF" />
                    <g fontSize="11.5" fontWeight="700">
                      <rect x="20" y="14" width="600" height="28" rx="6" fill="#E6F8FC" stroke="#13BCE5" />
                      <text x="36" y="32" fill="#071B35">6. Applications &amp; AI</text>
                      <text x="235" y="32" fill="#243247" fontWeight="500">Telemetry analytics, APIs, dashboards &amp; operational automation</text>

                      <rect x="20" y="47" width="600" height="28" rx="6" fill="#F2F7FD" stroke="#1262C5" />
                      <text x="36" y="65" fill="#071B35">5. Cloud Infrastructure</text>
                      <text x="235" y="65" fill="#243247" fontWeight="500">Device registry, fleet PKI, certificate authority &amp; OTA orchestration</text>

                      <rect x="20" y="80" width="600" height="28" rx="6" fill="#E6F8FC" stroke="#13BCE5" />
                      <text x="36" y="98" fill="#071B35">4. Network Communication</text>
                      <text x="235" y="98" fill="#243247" fontWeight="500">Wi-Fi, 5G/LTE, LoRaWAN, Ethernet, TLS / DTLS / MQTT sessions</text>

                      <rect x="20" y="113" width="600" height="28" rx="6" fill="#1262C5" />
                      <text x="36" y="131" fill="#FFFFFF">3. Cryptographic Libraries</text>
                      <text x="235" y="131" fill="#EAF6FF" fontWeight="500">Encryption, signature verification, key exchange &amp; random generation</text>

                      <rect x="20" y="146" width="600" height="28" rx="6" fill="#0C2E59" />
                      <text x="36" y="164" fill="#FFFFFF">2. OS &amp; Firmware</text>
                      <text x="235" y="164" fill="#DCE9F7" fontWeight="500">Bootloader, RTOS or embedded Linux kernel, drivers &amp; A/B partitions</text>

                      <rect x="20" y="179" width="600" height="28" rx="6" fill="#071B35" />
                      <text x="36" y="197" fill="#13BCE5">1. Hardware &amp; Silicon</text>
                      <text x="235" y="197" fill="#FFFFFF" fontWeight="500">Microcontroller, Secure Element / TPM, Root of Trust &amp; debug locks</text>
                    </g>
                  </svg>
                </DiagramFrame>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Layer</th>
                        <th className="px-4 py-3 font-semibold">Primary Responsibility</th>
                        <th className="px-4 py-3 font-semibold">Typical Failure Mode</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {ARCHITECTURE_LAYERS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-4 py-3 font-semibold text-[#071B35] align-top">{row[0]}</td>
                          <td className="px-4 py-3 text-[#243247] align-top">{row[1]}</td>
                          <td className="px-4 py-3 text-[#4A5D78] align-top">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 04 Supply Chain */}
              <section id="supply-chain" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Supply Chain Complexity
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Seven Supply-Chain Roles and Inherited Cryptographic Dependencies
                </h2>
                <p>
                  Every commercial connected device flows from <strong>semiconductor makers</strong>{" "}
                  and <strong>component suppliers</strong> through <strong>firmware stack developers</strong>,{" "}
                  <strong>OEMs</strong>, <strong>system integrators</strong>, and{" "}
                  <strong>cloud providers</strong> to the <strong>end customer</strong>. Pre-compiled
                  wireless module binaries, cloned Board Support Packages (BSPs), and shared integrator
                  credentials regularly carry upstream assumptions into production hardware. Even when a
                  bug stems from a third-tier supplier blob, the finished product manufacturer bears
                  customer and regulatory accountability.
                </p>
              </section>

              {/* 05 Secure by Design */}
              <section id="secure-by-design" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Pre-Manufacturing Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Security Starts Before Manufacturing
                </h2>
                <p>
                  Effective lifecycle resilience starts before hardware layout is locked: threat
                  modelling realistic physical and network adversaries, eliminating weak pseudo-random
                  number generators (<span className="font-mono">CWE-338</span>) and legacy digests,
                  enforcing compiler hardening in C/C++ or memory-safe alternatives, requiring
                  machine-readable SBOMs from module vendors, and provisioning sufficient flash storage
                  for dual A/B partitions and flexible cryptographic signature buffers.
                </p>
              </section>

              {/* 06 Device Trust */}
              <section id="device-trust" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Cryptographic Identity
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Establishing Device Trust: Think of Identity Like a Passport
                </h2>
                <p>
                  Rather than embedding shared fleet passwords, each device benefits from a unique
                  cryptographic identity analogous to an international passport: a{" "}
                  <strong>Hardware Security Module (HSM), Secure Element, or TPM</strong> acts as the
                  tamper-proof chip inside the booklet so private keys never leave silicon; an{" "}
                  <strong>X.509 digital certificate</strong> acts as the official stamp verifying batch
                  origin and validity period; and <strong>Secure Boot + firmware signing</strong> work
                  like passport checks at every boarding gate so unauthorized code cannot start.
                </p>
              </section>

              {/* 07 SBOM and CBOM */}
              <section id="sbom-and-cbom" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Software &amp; Cryptographic Visibility
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  SBOM vs. CBOM: Knowing What Shipped and What Protects It
                </h2>
                <p>
                  A <strong>Software Bill of Materials (SBOM)</strong> lists software components,
                  versions, and licenses. A <strong>Cryptographic Bill of Materials (CBOM)</strong>,
                  standardized under OWASP CycloneDX v1.6/v1.7 and ECMA-424, goes deeper by mapping
                  every algorithm, key size, cipher mode, random number source, digital certificate, and
                  buffer assumption. Read more in our{" "}
                  <Link
                    to="/knowledge/what-is-cryptographic-bill-of-materials"
                    className="text-[#1262C5] font-medium underline"
                  >
                    CBOM Engineering Guide
                  </Link>{" "}
                  or explore an example interactively inside the{" "}
                  <Link to="/tools/cbom-explorer" className="text-[#1262C5] font-medium underline">
                    QuantZen CBOM Explorer
                  </Link>
                  .
                </p>

                <div className="mt-5 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-disp text-[18px] font-bold text-[#071B35]">
                    Illustrative Smart Gateway CBOM Inventory
                  </h3>
                  <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-amber-900">
                    Illustrative Synthetic Data &middot; Zero Private Keys Stored
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Subsystem</th>
                        <th className="px-3.5 py-2.5 font-semibold">Library</th>
                        <th className="px-3.5 py-2.5 font-semibold">Algorithm / Mode</th>
                        <th className="px-3.5 py-2.5 font-semibold">Cert / Key Role</th>
                        <th className="px-3.5 py-2.5 font-semibold">Lifecycle Risk Finding</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {GATEWAY_CBOM_ROWS.map((r) => (
                        <tr key={r[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">{r[0]}</td>
                          <td className="px-3.5 py-2.5 font-mono text-[12px] align-top">{r[1]}</td>
                          <td className="px-3.5 py-2.5 font-mono text-[12px] align-top">{r[2]}</td>
                          <td className="px-3.5 py-2.5 align-top">{r[3]}</td>
                          <td className="px-3.5 py-2.5 text-[#4A5D78] align-top">{r[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 08 Secure Deployment */}
              <section id="secure-deployment" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Cloud Onboarding
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Secure Deployment: Zero-Touch Onboarding and Mutual TLS
                </h2>
                <p>
                  During field commissioning, devices connect automatically over{" "}
                  <strong>Mutual TLS (mTLS)</strong> so both hardware and cloud brokers prove
                  identity before exchanging messages. Telemetry topics must enforce strict per-device
                  authorization, automated certificate renewal, and anomaly monitoring for unexpected
                  cipher downgrades.
                </p>
              </section>

              {/* 09 Post-Deployment */}
              <section id="post-deployment" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Fleet Maintenance &amp; Retirement
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Security After Deployment: Authenticated OTA Updates &amp; End-of-Life
                </h2>
                <p>
                  Across a 10 to 20 year fleet lifetime, archived release SBOMs and CBOMs allow security
                  teams to triage newly disclosed CVEs rapidly. Updates flow through{" "}
                  <strong>HSM-signed builds</strong>, staged canary rollouts,{" "}
                  <strong>dual-bank A/B flash flashing</strong> with bootloader anti-rollback
                  verification, and automatic rollback if post-boot cloud health checks fail, ending
                  in clean certificate revocation and key erasure upon decommissioning.
                </p>
              </section>

              {/* 10 Quantum Threat */}
              <section id="quantum-threat" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Quantum Readiness
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  The Quantum Threat Explained Simply
                </h2>
                <p>
                  Today’s asymmetric cryptography (RSA, ECDSA, ECDH) faces future decryption and forgery
                  risks from cryptanalytically relevant quantum computers, whereas AES-256 and SHA-256
                  retain stronger security margins. For connected hardware, two immediate planning
                  drivers matter today without needing to predict any fixed quantum arrival date:{" "}
                  <strong>Harvest Now, Decrypt Later (HNDL)</strong> capture of sensitive encrypted
                  traffic, and <strong>long-lived hardware trust anchors</strong> baked into products
                  meant to operate past 2035.
                </p>
                <p className="mt-4">
                  Compare finalized <strong>NIST FIPS 203 (ML-KEM)</strong>,{" "}
                  <strong>FIPS 204 (ML-DSA)</strong>, and <strong>FIPS 205 (SLH-DSA)</strong> parameter
                  characteristics using the interactive{" "}
                  <Link
                    to="/tools/pqc-algorithm-comparator"
                    className="text-[#1262C5] font-medium underline"
                  >
                    QuantZen PQC Algorithm Comparator
                  </Link>
                  .
                </p>
              </section>

              {/* 11 Crypto-Agility */}
              <section id="crypto-agility" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Embedded Engineering Constraints
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Cryptographic Agility for Resource-Constrained Hardware
                </h2>
                <p>
                  Post-quantum key-exchange and signature sizes exceed classical elliptic-curve
                  algorithms substantially (for instance, an <strong>ECDSA P-256</strong> signature is
                  64 bytes while an <strong>ML-DSA-65</strong> signature is 3,309 bytes and public key
                  is 1,952 bytes in an illustrative specification comparison). Embedded architects therefore
                  need crypto-agile software abstractions, expandable memory buffers, RAM/flash budgets,
                  and smart fragmentation over 128-byte wireless frames. Explore architectural design
                  patterns in{" "}
                  <Link to="/platform/crypto-agility" className="text-[#1262C5] font-medium underline">
                    QuantZen Crypto-Agility Analysis
                  </Link>
                  .
                </p>
              </section>

              {/* 12 Regulatory Landscape */}
              <section id="regulatory-landscape" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Regulations &amp; Standards
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Global Regulatory &amp; Authoritative Standards Landscape
                </h2>
                <p className="mb-4">
                  Distinguishing mandatory regional laws from voluntary frameworks ensures engineering
                  investment aligns with verified deadlines and scope.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Instrument / Standard</th>
                        <th className="px-3.5 py-2.5 font-semibold">Legal Status</th>
                        <th className="px-3.5 py-2.5 font-semibold">Verified Dates</th>
                        <th className="px-3.5 py-2.5 font-semibold">Operational Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {REGULATORY_ROWS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">{row[0]}</td>
                          <td className="px-3.5 py-2.5 align-top">{row[1]}</td>
                          <td className="px-3.5 py-2.5 align-top">{row[2]}</td>
                          <td className="px-3.5 py-2.5 text-[#4A5D78] align-top">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-[14.5px] text-[#4A5D78]">
                  Related regulatory analysis:{" "}
                  <Link to="/regulations/eu-uk-cra-ncsc" className="text-[#1262C5] underline">
                    EU CRA &amp; UK NCSC Guidance
                  </Link>{" "}
                  &middot;{" "}
                  <Link to="/regulations/us-nist-cnsa" className="text-[#1262C5] underline">
                    US NIST PQC &amp; CNSA 2.0 Guidance
                  </Link>
                  .
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen™ Platform Architecture
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Unifying Visibility and Migration: VERIFY &rarr; ROUTE &rarr; PROVE
                </h2>
                <p>
                  QuantZen™ connects cryptographic discovery, migration staging, and continuous verification
                  under one human-governed workflow (Indian Patent Application No. 202641078837, Patent
                  Pending), clearly distinguishing production software capabilities available today from
                  dedicated embedded silicon roadmap modules:
                </p>
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Current Software &amp; Cloud Capabilities
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5">
                      <li>
                        <strong>Static &amp; Binary Discovery:</strong> 6-language AST source parsing plus
                        offline compiled artifact inspection (<span className="font-mono">.jar/.so/.dll/.exe</span>).
                      </li>
                      <li>
                        <strong>CycloneDX CBOM &amp; Agility:</strong> Fixed-buffer friction analysis, key
                        provenance mapping, and <span className="font-mono">CWE-338</span> PRNG detection.
                      </li>
                      <li>
                        <strong>Runtime &amp; Proof:</strong> Linux eBPF TLS monitoring, read-only AWS
                        discovery, sandboxed OpenSSL 3.5+ hybrid PQC testing, 24/7 SSRF-safe Red Agent
                        checks, and SHA-256 hash-chained evidence.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ Embedded &amp; Silicon Roadmap
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5">
                      <li>
                        <strong>Device Route v1 (2027):</strong> Dedicated RTOS and bare-metal ELF firmware
                        RAM, flash, and 128-byte packet sizing budgets.
                      </li>
                      <li>
                        <strong>Hardware Entropy &amp; Silicon Advisory (2027):</strong> Planned{" "}
                        <span className="font-mono">NIST SP 800-90B</span> hardware entropy testing and
                        five-stage semiconductor engineering advisory modules.
                      </li>
                      <li>
                        <strong>Supply-Chain Portals (2028 to 2029):</strong> System Integrator commissioning
                        workbench and supplier CBOM attestation exchange.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 14 Checklist & References */}
              <section id="checklist-references" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 13 &middot; Action Plan &amp; Sources
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Manufacturer Readiness Checklist &amp; Authoritative References
                </h2>
                <div className="rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5 mb-7">
                  <ul className="space-y-2 text-[14.5px] text-[#1E2D44]">
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <span>
                        <strong>1. Budget Design Headroom:</strong> Reserve dual-bank flash and expandable
                        signature buffers prior to hardware freeze.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <span>
                        <strong>2. Anchor Hardware Identity:</strong> Provision unique X.509 certificates
                        inside Secure Elements or TPMs with Secure Boot enabled.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <span>
                        <strong>3. Mandate Supplier SBOMs &amp; CBOMs:</strong> Require cryptographic
                        algorithm disclosures alongside software inventories across module vendors.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <span>
                        <strong>4. Enforce Mutual Authentication &amp; OTA Drills:</strong> Test signed canary
                        updates, rollback recovery, certificate rotation, and retirement revocation.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <span>
                        <strong>5. Start Quantum Readiness Assessments Early:</strong> Evaluate fleet PQC
                        friction using the{" "}
                        <Link
                          to="/tools/quantum-readiness-assessment"
                          className="text-[#1262C5] underline"
                        >
                          QuantZen Quantum Readiness Assessment
                        </Link>
                        .
                      </span>
                    </li>
                  </ul>
                </div>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                  Primary Verified References
                </h3>
                <ul className="space-y-2 text-[14px]">
                  {REFERENCES.map((ref) => (
                    <li key={ref.id} id={ref.id} className="scroll-mt-24">
                      <span className="font-mono font-bold text-[#1262C5] mr-1.5">{ref.num}</span>
                      <span>{ref.label}: </span>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1262C5] underline [overflow-wrap:anywhere]"
                      >
                        {ref.url}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-2xl border border-[#DCE6F2] bg-[#EAF4FC] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Continue Reading in the QuantZen Knowledge Series
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      to="/resources/whitepapers"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      All Published Whitepapers <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 002: Why IoT Manufacturers Need a CBOM <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/embedded-iot-telecom"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Embedded, IoT &amp; Telecom Solutions <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/platform/cbom-cryptographic-discovery"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      CBOM &amp; Cryptographic Discovery <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ for Connected Device Manufacturers"
                heading="Ready to map supply-chain cryptography and post-quantum readiness?"
                body="Download the complete 15-page PDF whitepaper or schedule an architecture discussion with our Bengaluru cryptography engineering team."
                ctaLabel="Request Lifecycle Security Briefing →"
              />
            </article>
          </div>
        </Wrap>
      </Section>
      </WhitepaperContentGate>
    </>
  );
}
