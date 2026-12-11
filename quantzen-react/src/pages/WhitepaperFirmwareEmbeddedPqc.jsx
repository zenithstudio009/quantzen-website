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
  Cpu,
  AlertTriangle,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import WhitepaperContentGate from "../components/WhitepaperContentGate";
import { WHITEPAPERS } from "../data/whitepapersData";
import { trackEvent } from "../lib/analytics";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const WP = WHITEPAPERS.find((w) => w.number === "004");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Why Embedded PQC Differs From Cloud" },
  { id: "audit-cbom", num: "02", label: "Auditing Cryptography First (CBOM & Buffers)" },
  { id: "algorithm-selection", num: "03", label: "Choosing PQC Algorithms for Silicon" },
  { id: "mcu-tiers", num: "04", label: "MCU Tiers, Memory Budgets & pqm4" },
  { id: "secure-boot", num: "05", label: "Quantum-Safe Secure Boot & Signing" },
  { id: "buffers-flash", num: "06", label: "Buffers, TLV Framing & Flash Layouts" },
  { id: "constrained-links", num: "07", label: "Hybrid TLS 1.3, DTLS 1.3 & Low-MTU Radios" },
  { id: "silicon-offload", num: "08", label: "Secure Elements, Accelerators & SP 800-90B" },
  { id: "side-channel", num: "09", label: "Side-Channel Resistance & C Pitfalls" },
  { id: "toolchains-psa", num: "10", label: "PQC Libraries & PSA Crypto Abstraction" },
  { id: "hil-ota-rollout", num: "11", label: "HIL Verification & Staged Canary OTA" },
  { id: "standards-compliance", num: "12", label: "Standards & Regulatory Alignment" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Accelerates Readiness" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist, Glossary & Sources" },
];

const ALGORITHM_ROWS = [
  [
    "ECDSA P-256 / ECDH",
    "Classical Baseline",
    "64 B",
    "64 B",
    "Compact legacy baseline, vulnerable to Shor's algorithm on future cryptographically relevant quantum computers.",
  ],
  [
    "ML-KEM-512 / 768 (FIPS 203)",
    "KEM · Level 1 / 3",
    "800 B / 1,184 B",
    "768 B / 1,088 B",
    "Primary choice for hybrid TLS 1.3 key establishment; ML-KEM-768 is the IETF hybrid default.",
  ],
  [
    "ML-KEM-1024 (FIPS 203)",
    "KEM · Level 5",
    "1,568 B",
    "1,568 B",
    "High-assurance and CNSA 2.0 target for long-lived gateways, industrial controllers, and defense hardware.",
  ],
  [
    "ML-DSA-44 / 65 / 87 (FIPS 204)",
    "Stateless Sig · Lvl 2 / 3 / 5",
    "1,312 / 1,952 / 2,592 B",
    "2,420 / 3,309 / 4,627 B",
    "General-purpose stateless signatures for device identity certs, OTA packages, and mTLS on Tier 2 and Tier 3 devices.",
  ],
  [
    "SLH-DSA-128s / 128f (FIPS 205)",
    "Stateless Hash · Level 1",
    "32 B",
    "7,856 B / 17,088 B",
    "Conservative hash-only backup with a tiny 32-byte public key, though large signatures and slower signing limit broad IoT use.",
  ],
  [
    "LMS-SHA256-M32 (SP 800-208 / RFC 8554)",
    "Stateful Hash · H10 / H15 (W8)",
    "56 B",
    "1,452 B / 1,612 B",
    "Ideal for constrained Secure Boot verification: tiny 56 B public key, SHA-256-only verifier, CNSA 2.0 firmware choice. Requires HSM state enforcement during signing.",
  ],
];

const SIDE_CHANNEL_ROWS = [
  [
    "Secret-Dependent Branches & Divides",
    "Variable-cycle if branches or hardware UDIV/SDIV instructions on secret coefficients leak bits through execution timing.",
    "Use constant-time Barrett or Montgomery modular reduction and bitwise masking; inspect compiled assembly at target flags.",
  ],
  [
    "Unmasked NTT Butterfly Arithmetic",
    "Intermediate values in a' = a + w*b (mod q) correlate directly with secret key shares in Differential Power Analysis (DPA) traces.",
    "Apply TRNG-seeded arithmetic and Boolean masking plus randomized operation shuffling on physically exposed devices.",
  ],
  [
    "Compiler Removing Secret Zeroization",
    "Optimizing compilers (-O2/-O3) eliminate trailing memset(sk, 0, n) calls as dead stores, leaving secret polynomials in SRAM.",
    "Call mbedtls_platform_zeroize(), wc_ForceZero(), or a volatile memory barrier before returning from every cryptographic routine.",
  ],
  [
    "Broken ML-KEM Implicit Rejection",
    "Returning an early error code on malformed ciphertext creates a decryption oracle that extracts the ML-KEM secret key.",
    "Strictly enforce FIPS 203 constant-time re-encryption and implicit pseudorandom shared-secret derivation on decapsulation mismatch.",
  ],
  [
    "Single-Check Boot Verification (Fault Injection)",
    "A timed voltage or clock glitch skips a single if (verify() == 0) branch, permitting unsigned malicious firmware to boot.",
    "Use hardened non-trivial return constants (e.g., 0xA5C35A3C), redundant double verification, and random boot execution jitter.",
  ],
];

const LIBRARY_ROWS = [
  [
    "wolfSSL / wolfCrypt / wolfBoot",
    "Tier 2 & Tier 3 (RTOS / Bare-Metal)",
    "ML-KEM, ML-DSA, LMS/HSS, XMSS, SLH-DSA; experimental Falcon",
    "Mature native C/assembly embedded implementations, FIPS 140-3 readiness paths, verify-only build macros, and PQC-capable bootloader.",
  ],
  [
    "mbedTLS + PSA Crypto API",
    "Tier 2 & Tier 3 (Zephyr / FreeRTOS)",
    "PSA Crypto driver layer supporting pluggable ML-KEM / ML-DSA providers",
    "Standard abstraction across Arm Cortex-M / TF-M ecosystems; cleanly routes calls between software backends and hardware Secure Elements.",
  ],
  [
    "pqm4 & PQClean",
    "Tier 2 (ARM Cortex-M4 / M33)",
    "ML-KEM, ML-DSA, SLH-DSA reference & ARMv7E-M assembly",
    "Gold-standard reference for cycle and stack optimization (m4fstack / m4fspeed); integrate inside audited wrappers.",
  ],
  [
    "OpenSSL 3.5+ / liboqs",
    "Tier 3 (Embedded Linux)",
    "Native FIPS 203, 204, 205 + X25519MLKEM768 TLS 1.3",
    "Best suited for Yocto/Buildroot gateways, telecom edge nodes, and industrial Linux controllers; too heavy for bare-metal MCUs.",
  ],
  [
    "Silicon Vendor PQC SDKs",
    "Tier 2 & Tier 3 (NXP, ST, Infineon, TI)",
    "Hardware-accelerated SHAKE / NTT + LMS / ML-DSA boot libraries",
    "Best speed and energy profile on target silicon; wrap behind PSA Crypto or PKCS#11 to prevent single-vendor lock-in.",
  ],
];

const REGULATORY_ROWS = [
  [
    "NIST FIPS 203, 204, 205",
    "Final U.S. Federal Standards",
    "Published August 13, 2024",
    "Authorizes ML-KEM, ML-DSA, and SLH-DSA for federal, critical infrastructure, library, and FIPS 140-3 CAVP roadmaps.",
  ],
  [
    "NIST SP 800-208",
    "Final NIST Standard",
    "Published Oct 2020 (Active)",
    "Standardizes stateful hash-based LMS and XMSS signatures with strict HSM key-state rules for firmware and code signing.",
  ],
  [
    "NSA CNSA 2.0",
    "U.S. NSS Procurement Mandate",
    "Prefer 2025; New NSS Jan 1, 2027; Exclusive 2030",
    "Mandates SP 800-208 LMS/XMSS for National Security System firmware signing; shapes aerospace, defense, and telecom OEM roadmaps.",
  ],
  [
    "EU Cyber Resilience Act (Reg. (EU) 2024/2847)",
    "Binding EU Law",
    "Reporting Sep 11, 2026; Full Dec 11, 2027",
    "Mandates secure-by-default connected products, SBOM documentation, vulnerability handling, secure updates, and state-of-the-art cryptography.",
  ],
  [
    "NIST IR 8547 (Initial Public Draft)",
    "Draft Transition Guidance",
    "Deprecate 2030; Disallow 2035",
    "Proposes deprecating classical RSA/ECDSA/ECDH after 2030 and disallowing them after 2035; critical planning horizon for 10 to 20 year hardware.",
  ],
  [
    "UK NCSC PQC Migration Timelines",
    "National Technical Guidance",
    "Discovery by 2028; Complete by 2035",
    "Guides UK critical infrastructure and enterprise buyers to complete cryptographic discovery by 2028 and prioritize high-risk systems by 2031.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Generate a Firmware CBOM",
    "Inventory all C/C++, bootloader, RTOS, and vendor binary cryptographic primitives in CycloneDX 1.6 format.",
  ],
  [
    "2. Eliminate Fixed Byte Buffers",
    "Replace hardcoded 64-byte or 256-byte signature/key structs with bounds-checked TLV or CBOR envelopes.",
  ],
  [
    "3. Classify Fleet Silicon Tiers",
    "Assign every SKU to Tier 1 (AES-256 PSK / gateway), Tier 2 (stack-tuned MCU PQC), or Tier 3 (full hybrid Linux).",
  ],
  [
    "4. Anchor Quantum-Safe Boot",
    "Burn 32-byte SHA-256 OTP public-key hashes with revocation fuses; adopt LMS (SP 800-208) or ML-DSA verification.",
  ],
  [
    "5. Size Dual A/B Flash Early",
    "Reserve +16 to +32 KB bootloader code and +8 KB per image slot before finalizing flash part numbers.",
  ],
  [
    "6. Adopt PSA Crypto Handles",
    "Decouple application and OTA logic from crypto providers so software and Secure Element drivers swap cleanly.",
  ],
  [
    "7. Match Transport to Radio MTU",
    "Deploy X25519MLKEM768 on IP/WAN uplinks; use AES-256 PSK resumption or Raw Public Keys on 127-byte radio hops.",
  ],
  [
    "8. Verify Silicon Entropy",
    "Replace weak PRNGs (CWE-338) with NIST SP 800-90B hardware TRNGs running continuous RCT and APT health tests.",
  ],
  [
    "9. Harden Against Side Channels",
    "Use audited constant-time PQC libraries, explicit memory zeroization, and masking on physically exposed hardware.",
  ],
  [
    "10. Gate Releases via HIL & Canary",
    "Measure target stack high-water marks, run power-cut rollback drills, and ship via staged canary OTA cohorts.",
  ],
];

const REFERENCES = [
  {
    id: "ref-1",
    num: "[1]",
    label: "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM, Aug 2024)",
    url: "https://csrc.nist.gov/pubs/fips/203/final",
  },
  {
    id: "ref-2",
    num: "[2]",
    label: "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)",
    url: "https://csrc.nist.gov/pubs/fips/204/final",
  },
  {
    id: "ref-3",
    num: "[3]",
    label: "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA, Aug 2024)",
    url: "https://csrc.nist.gov/pubs/fips/205/final",
  },
  {
    id: "ref-4",
    num: "[4]",
    label: "NIST SP 800-208: Recommendation for Stateful Hash-Based Signature Schemes (LMS & XMSS)",
    url: "https://csrc.nist.gov/pubs/sp/800/208/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "IETF RFC 8554: Leighton-Micali Hash-Based Signatures (LMS Byte Specifications)",
    url: "https://datatracker.ietf.org/doc/html/rfc8554",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "pqm4: Post-Quantum Cryptography Testing and Benchmarking Framework for ARM Cortex-M4",
    url: "https://github.com/mupq/pqm4",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "Arm & GlobalPlatform PSA Crypto API Specifications",
    url: "https://arm-software.github.io/psa-api/",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "IETF RFC 9147 (DTLS 1.3) & Hybrid Post-Quantum Key Exchange (X25519MLKEM768)",
    url: "https://datatracker.ietf.org/doc/html/rfc9147",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "NIST SP 800-90B: Recommendation for the Entropy Sources Used for Random Bit Generation",
    url: "https://csrc.nist.gov/pubs/sp/800/90/b/final",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Firmware Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-11",
    num: "[11]",
    label: "European Union Cyber Resilience Act, Regulation (EU) 2024/2847 (EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-12",
    num: "[12]",
    label: "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
  },
];

function DiagramFrame({ caption, children }) {
  return (
    <figure className="my-7 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 sm:p-6">
      <p className="sm:hidden mb-2 font-mono text-[10.5px] text-slate-500">
        &larr; Swipe diagram horizontally &rarr;
      </p>
      <div className="w-full overflow-x-auto [-webkit-overflow-scrolling:touch] [&_svg]:min-w-[540px] sm:[&_svg]:min-w-0">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-snug text-[#4A5D78]">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function WhitepaperFirmwareEmbeddedPqc() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(PAGE_URL);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp004_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Adding Post-Quantum Cryptography to Firmware & Embedded Designs: Bootloaders, Memory Budgets, Silicon Roots of Trust & Crypto-Agility (QuantZen Whitepaper 004)"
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
          { name: "Whitepaper 004 · Firmware & Embedded PQC", path: WP.path },
        ]}
      />

      {/* Publication Hero */}
      <Section className="bg-[#071B35] text-white border-b border-[#1262C5]/30">
        <Wrap>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-sky-200/80"
          >
            <Link to="/" className="hover:text-white no-underline">
              Home
            </Link>
            <span>/</span>
            <Link to="/resources/whitepapers" className="hover:text-white no-underline">
              Published Whitepapers
            </Link>
            <span>/</span>
            <span className="text-[#13BCE5]">Whitepaper 004: Firmware &amp; Embedded PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Cpu size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 004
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

              <h1 className="font-disp text-[30px] sm:text-[41px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Adding Post-Quantum Cryptography to Firmware and Embedded Designs
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of
                  Trust, and Crypto-Agile Firmware Architecture
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page architectural handbook for embedded systems architects,
                firmware engineers, and semiconductor product teams integrating NIST-standardized
                ML-KEM, ML-DSA, SLH-DSA, and SP 800-208 LMS into constrained microcontrollers and
                edge hardware.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  {WP.edition}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  {WP.readTime} &middot; 15-page A4 engineering guide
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
                  onClick={() => trackDownload("hero_open_tab")}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 hover:bg-white/20 px-5 py-3 text-[14px] font-semibold text-white cursor-pointer transition-colors"
                >
                  <ExternalLink size={15} />
                  <span>Email PDF Edition</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/70 bg-transparent hover:border-sky-300 px-4 py-3 text-[13px] font-semibold text-slate-200 hover:text-white cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-300" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={14} />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#13BCE5]/35 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                <img
                  src="/QuantZen_Whitepaper_004_Cover.png"
                  alt="QuantZen Whitepaper 004 cover showing the five-layer embedded post-quantum cryptography design stack"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">FIPS 203/204/205 &middot; SP 800-208</span>
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      {/* Main Article & Sticky TOC */}
      <WhitepaperContentGate whitepaper={WP}>
      <Section className="bg-white">
        <Wrap>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left TOC */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
              <div className="rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                  Table of Contents
                </p>
                <ol className="space-y-1.5 text-[13px] list-none m-0 p-0">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-[#243247] hover:bg-[#EAF4FC] hover:text-[#1262C5] no-underline transition-colors"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#1262C5] shrink-0 mt-0.5">
                          {item.num}
                        </span>
                        <span className="leading-snug">{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[#DCE6F2] bg-white p-5 space-y-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#071B35] m-0">
                  Download &amp; Share
                </p>
                <button
                  type="button"
                  onClick={() => trackDownload("sidebar_download")}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#071B35] hover:bg-[#1262C5] px-4 py-2.5 text-[13px] font-semibold text-white border-0 cursor-pointer transition-colors"
                >
                  <Download size={14} />
                  <span>Download Full PDF</span>
                </button>
                <div className="flex gap-2">
                  <a
                    href={linkedinShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-700 hover:border-[#1262C5] hover:text-[#1262C5] no-underline"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={xShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-700 hover:border-[#1262C5] hover:text-[#1262C5] no-underline"
                  >
                    Share on X
                  </a>
                </div>
                <Link
                  to="/resources/whitepapers"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1262C5] no-underline hover:underline pt-1"
                >
                  <ArrowLeft size={13} />
                  <span>Back to All Whitepapers</span>
                </Link>
              </div>
            </aside>

            {/* Article Body */}
            <article className="lg:col-span-9 space-y-12 text-[16px] leading-[1.72] text-[#243247]">
              {/* 01 Executive Summary */}
              <section id="executive-summary" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Executive Summary
                </p>
                <h2 className="font-disp text-[26px] sm:text-[31px] font-bold text-[#071B35] mb-4">
                  Why Adding PQC to Embedded Firmware Differs Fundamentally From Cloud Migration
                </h2>
                <div className="border-l-4 border-[#13BCE5] bg-[#F4FAFE] rounded-r-xl p-4 sm:p-5 mb-5 text-[#071B35] font-medium">
                  Enterprise cloud services can swap TLS libraries and allocate extra gigabytes of
                  RAM in a single deployment window. Embedded devices ship into physical
                  infrastructure for ten to twenty years with kilobytes of SRAM, immutable boot
                  ROMs, and tight wireless packet budgets.
                </div>
                <p>
                  With finalized NIST post-quantum standards published in August 2024, specifically{" "}
                  <strong>FIPS 203 (ML-KEM)</strong>, <strong>FIPS 204 (ML-DSA)</strong>, and{" "}
                  <strong>FIPS 205 (SLH-DSA)</strong> alongside <strong>NIST SP 800-208</strong>{" "}
                  for stateful hash-based firmware signing, the engineering question facing embedded
                  teams is no longer <em>which</em> standards will emerge. The challenge is{" "}
                  <em>how</em> to integrate substantially larger keys, signatures, and polynomial
                  transforms into constrained microcontrollers without causing stack overflows,
                  bricked field updates, or missed watchdog deadlines.
                </p>
                <p className="mt-4">
                  Products designed and taped out between 2026 and 2028 will remain operational well
                  into the 2030s and 2040s. Architectural choices made today around boot ROM trust
                  anchors, flash partition sizing, static memory pools, and crypto abstraction APIs
                  determine whether fleets upgrade smoothly over the air or require costly field
                  recalls.
                </p>

                <DiagramFrame caption="Figure 1: Five sequential engineering pillars required to add post-quantum cryptography reliably into embedded firmware designs.">
                  <svg
                    viewBox="0 0 660 148"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Five engineering pillars of embedded PQC migration"
                  >
                    {[
                      ["1. Audit & CBOM", "Map C/C++, ELF, vendor blobs & fixed buffers first", "#071B35", 8],
                      ["2. Secure Boot", "Anchor ROM RoT with LMS or ML-DSA & A/B banks", "#1262C5", 139],
                      ["3. Memory & API", "Adopt PSA Crypto, TLV framing & static stack caps", "#071B35", 270],
                      ["4. Link & Silicon", "Budget MTU/PSK, NTT/SHAKE offload & SP 800-90B", "#1262C5", 401],
                      ["5. HIL & OTA", "Profile WCET & stack on target, canary rollouts", "#071B35", 532],
                    ].map(([title, desc, bg, x]) => (
                      <g key={title}>
                        <rect
                          x={x}
                          y="12"
                          width="121"
                          height="122"
                          rx="10"
                          fill="#FFFFFF"
                          stroke="#1262C5"
                          strokeWidth="1.3"
                        />
                        <path
                          d={`M${x} 22 Q${x} 12 ${x + 10} 12 L${x + 111} 12 Q${x + 121} 12 ${x + 121} 22 L${x + 121} 44 L${x} 44 Z`}
                          fill={bg}
                        />
                        <text
                          x={x + 60.5}
                          y="32"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill="#FFFFFF"
                        >
                          {title}
                        </text>
                        <foreignObject x={x + 8} y="52" width="105" height="74">
                          <div
                            xmlns="http://www.w3.org/1999/xhtml"
                            style={{
                              fontSize: "10.5px",
                              lineHeight: "1.35",
                              color: "#243247",
                              textAlign: "center",
                            }}
                          >
                            {desc}
                          </div>
                        </foreignObject>
                      </g>
                    ))}
                  </svg>
                </DiagramFrame>
              </section>

              {/* 02 Audit & CBOM */}
              <section id="audit-cbom" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Ground Truth First
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Auditing Embedded Cryptography Before Writing PQC Code
                </h2>
                <p>
                  Most embedded PQC migrations stall not because lattice mathematics is opaque, but
                  because engineering teams lack a unified map of every algorithm, key buffer, and
                  PRNG inside their firmware build. A connected device merges C/C++ application
                  code, bootloader trailers, RTOS networking stacks, and opaque vendor binary blobs
                  (<span className="font-mono text-[14px]">.a</span>,{" "}
                  <span className="font-mono text-[14px]">.so</span>,{" "}
                  <span className="font-mono text-[14px]">.elf</span>).
                </p>
                <p className="mt-3">
                  Generate a machine-readable{" "}
                  <strong>CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)</strong> before
                  re-partitioning flash. Explore interactive sample schemas in the{" "}
                  <Link to="/tools/cbom-explorer" className="text-[#1262C5] font-medium underline">
                    QuantZen CBOM Explorer
                  </Link>
                  . Pay special attention to four recurring embedded traps:
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    [
                      "1. Hard-Coded Fixed Byte Buffers",
                      "Legacy C structs frequently declare uint8_t sig[64] for ECDSA P-256. Inserting a 3,309-byte ML-DSA-65 signature causes silent truncation or stack corruption unless every caller is audited.",
                    ],
                    [
                      "2. Opaque Vendor Binary Blobs",
                      "Wi-Fi, Bluetooth, and cellular co-processors embed classical TLS or RSA verifiers outside your primary source tree. Binary OID and symbol inspection exposes these hidden dependencies.",
                    ],
                    [
                      "3. Weak Software PRNGs (CWE-338)",
                      "Lattice key generation and signing fail catastrophically if seeded from rand() or timer jitter. Trace every entropy source down to a hardware TRNG.",
                    ],
                    [
                      "4. Linker Scripts & OTP Fuse Maps",
                      "Audit remaining bootloader flash bytes, verify whether silicon OTP stores raw keys or 32-byte SHA-256 hashes, and confirm whether key-revocation fuses remain unblown.",
                    ],
                  ].map(([title, body]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4"
                    >
                      <h3 className="font-disp text-[16px] font-bold text-[#071B35] mb-1.5">
                        {title}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed text-[#354760] m-0">{body}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 03 Algorithm Selection */}
              <section id="algorithm-selection" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Verified NIST Specifications
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Choosing the Right PQC Algorithms for Constrained Silicon
                </h2>
                <p className="mb-4">
                  Different firmware subsystems have radically different size and statefulness
                  profiles. Matching each task to the right standardized family keeps flash, RAM,
                  and bandwidth budgets manageable. Compare exact parameter footprints interactively
                  with our{" "}
                  <Link
                    to="/tools/pqc-algorithm-comparator"
                    className="text-[#1262C5] font-medium underline"
                  >
                    PQC Algorithm Comparator
                  </Link>
                  .
                </p>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Algorithm &amp; Standard</th>
                        <th className="px-3.5 py-2.5 font-semibold">Role / Level</th>
                        <th className="px-3.5 py-2.5 font-semibold">Public Key</th>
                        <th className="px-3.5 py-2.5 font-semibold">Sig / Ciphertext</th>
                        <th className="px-3.5 py-2.5 font-semibold">Embedded Engineering Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {ALGORITHM_ROWS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">
                            {row[0]}
                          </td>
                          <td className="px-3.5 py-2.5 align-top">{row[1]}</td>
                          <td className="px-3.5 py-2.5 font-mono text-[12.5px] align-top">
                            {row[2]}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono text-[12.5px] align-top">
                            {row[3]}
                          </td>
                          <td className="px-3.5 py-2.5 text-[#4A5D78] align-top">{row[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50/70 p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-[14.5px] leading-relaxed text-amber-950 m-0">
                    <strong>Standards Status Note on NIST FIPS 206 (FN-DSA / Falcon):</strong>{" "}
                    FN-DSA offers smaller combined public-key and signature footprints than ML-DSA,
                    but NIST has been finalizing fixed-point arithmetic specifications to prevent
                    cross-platform floating-point divergence. Benchmark provisional Falcon libraries
                    in labs, but <strong>do not lock draft FIPS 206 formats into immutable ROM</strong>{" "}
                    prior to final NIST publication.
                  </p>
                </div>
              </section>

              {/* 04 MCU Tiers & Memory Budgets */}
              <section id="mcu-tiers" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Hardware Feasibility
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Classifying MCU Tiers &amp; Lessons From pqm4 Benchmarking
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                  <div className="rounded-xl border border-amber-300 bg-amber-50/50 p-4">
                    <p className="font-mono text-[11px] font-bold uppercase text-amber-800 mb-1">
                      Tier 1 &middot; Ultra-Constrained
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#071B35] mb-2">
                      8/16-bit, Cortex-M0/M0+ (&lt;32 KB RAM)
                    </p>
                    <ul className="text-[13.5px] space-y-1 text-[#3A2A0D] list-disc pl-4 m-0">
                      <li>Upgrade symmetric links to AES-256 / PSK</li>
                      <li>LMS verify-only if flash allows</li>
                      <li>Offload hybrid TLS to edge gateway or PQC SE</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#1262C5]/40 bg-[#F4F9FE] p-4">
                    <p className="font-mono text-[11px] font-bold uppercase text-[#1262C5] mb-1">
                      Tier 2 &middot; Mid-Range RTOS MCU
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#071B35] mb-2">
                      Cortex-M4/M33, ESP32, RV32 (64 to 512 KB RAM)
                    </p>
                    <ul className="text-[13.5px] space-y-1 text-[#243247] list-disc pl-4 m-0">
                      <li>LMS or ML-DSA-44/65 Secure Boot</li>
                      <li>Stack-tuned ML-KEM-512/768 (m4fstack)</li>
                      <li>Hybrid TLS 1.3 + session ticket resumption</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#13BCE5]/60 bg-[#EDF7FD] p-4">
                    <p className="font-mono text-[11px] font-bold uppercase text-[#0B6A85] mb-1">
                      Tier 3 &middot; Edge SoC &amp; Linux
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#071B35] mb-2">
                      Cortex-M55/A-Series, RV64 (MB to GB RAM)
                    </p>
                    <ul className="text-[13.5px] space-y-1 text-[#243247] list-disc pl-4 m-0">
                      <li>Full FIPS 203/204/205 + X25519MLKEM768</li>
                      <li>OpenSSL 3.5+ / wolfSSL / TEE hardware keystore</li>
                      <li>Acts as PQC termination proxy for Tier 1 nodes</li>
                    </ul>
                  </div>
                </div>
                <p>
                  Benchmarking from the open-source <strong>pqm4</strong> suite on ARM Cortex-M4
                  microcontrollers proves that unoptimized clean C lattice implementations can
                  consume tens of kilobytes of stack and trigger instant RTOS hard faults. In
                  contrast, streaming stack-optimized assembly builds (such as{" "}
                  <span className="font-mono text-[14px]">m4fstack</span>) bring peak stack usage
                  down to roughly <strong>2 KB to 4 KB for ML-KEM</strong> and roughly{" "}
                  <strong>2.7 KB to 8 KB for ML-DSA</strong>, fitting well inside mainstream
                  Cortex-M4/M33 SRAM budgets alongside 12 KB to 35 KB of flash code space.
                </p>
              </section>

              {/* 05 Secure Boot */}
              <section id="secure-boot" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Priority Number One
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Designing Quantum-Safe Secure Boot &amp; Firmware Signing
                </h2>
                <p>
                  Transport protocols can be patched later via OTA updates, but an immutable Boot
                  ROM anchored exclusively to RSA or ECDSA creates a permanent trust vulnerability.
                  Engineering teams generally choose between two finalized verification families:
                </p>
                <ul className="mt-3 space-y-2.5 list-disc pl-6">
                  <li>
                    <strong>Stateful Hash-Based LMS / HSS (NIST SP 800-208):</strong> Features a
                    tiny 56-byte public key, SHA-256-only verifier (&lt;6 KB code size), and NSA
                    CNSA 2.0 approval for NSS firmware signing. Requires strict FIPS HSM enforcement
                    on build servers so a one-time Merkle leaf index is never reused.
                  </li>
                  <li>
                    <strong>Stateless Lattice ML-DSA-44 / 65 (NIST FIPS 204):</strong> Eliminates
                    signing-server state tracking across distributed CI pipelines and aligns cleanly
                    with FIPS 204 X.509 device identities. Burn only the{" "}
                    <strong>32-byte SHA-256 hash</strong> of the root public key (plus backup key
                    slots and revocation fuses) into silicon OTP fuses rather than raw kilobyte keys.
                  </li>
                </ul>
                <p className="mt-3">
                  For bootloader selection, <strong>wolfBoot</strong> provides native out-of-the-box
                  verification for LMS/HSS, XMSS, and ML-DSA. Teams building on{" "}
                  <strong>MCUboot</strong> (Zephyr, nRF Connect SDK) should architect expandable
                  dual-signature TLV trailers early and track or plug in verified PSA/wolfCrypt
                  verification backends.
                </p>
              </section>

              {/* 06 Buffers & Flash */}
              <section id="buffers-flash" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Embedded C Patterns
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Re-Architecting Buffers, TLV Framing &amp; Dual-Bank Flash Layouts
                </h2>
                <p className="mb-4">
                  Avoid dynamic <span className="font-mono text-[14px]">malloc</span> /{" "}
                  <span className="font-mono text-[14px]">free</span> heap churn for multi-kilobyte
                  PQC keys inside long-running RTOS firmware. Reserve a dedicated static crypto
                  scratchpad union sized for your largest planned signature/KEM, isolate PQC
                  execution inside a dedicated worker thread with MPU stack guards, and serialize
                  firmware signatures using length-prefixed TLV trailers:
                </p>
                <pre className="rounded-xl bg-[#0B1B30] text-[#E2EEF9] p-4 sm:p-5 text-[13px] leading-relaxed overflow-x-auto font-mono">
{`/* Crypto-agile firmware signature envelope (no hardcoded 64-byte assumption) */
typedef enum { ALG_ECDSA_P256 = 0x01, ALG_LMS_H15_W8 = 0x10, ALG_ML_DSA_65 = 0x21 } fw_alg_id_t;

typedef struct {
    uint16_t alg_id;        /* Explicit algorithm registry ID / OID              */
    uint16_t sig_len;       /* Runtime length: 64 B, 1612 B, or 3309 B           */
    uint8_t  key_hash[32];  /* SHA-256 digest matching OTP root or rotating cert */
    uint8_t  sig_bytes[];   /* Flexible array validated against MAX_PQC_SIG_LEN  */
} fw_sig_tlv_t;`}
                </pre>
                <p className="mt-4">
                  Reserve at least <strong>+16 KB to +32 KB</strong> in the bootloader partition for
                  PQC verification logic and <strong>+8 KB per dual-bank A/B slot</strong> for
                  protected hybrid signature trailers, aligned to your flash erase-sector boundary.
                </p>
              </section>

              {/* 07 Constrained Links */}
              <section id="constrained-links" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Transport &amp; RF Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Securing Constrained Links: Hybrid TLS 1.3, DTLS 1.3 &amp; Low-MTU Radios
                </h2>
                <p>
                  On Ethernet, Wi-Fi, and 5G/LTE links (1,500-byte MTU), IETF hybrid key exchange (
                  <strong>X25519MLKEM768</strong>) adds roughly 1.2 KB to ClientHello and 1.1 KB to
                  ServerHello, protecting WAN telemetry against Harvest Now, Decrypt Later capture
                  with minimal latency overhead.
                </p>
                <p className="mt-3">
                  On constrained radios like <strong>IEEE 802.15.4 (127-byte physical MTU)</strong>{" "}
                  or <strong>LoRaWAN (down to 51 bytes)</strong>, pushing multi-kilobyte hybrid
                  handshakes and certificate chains across <strong>DTLS 1.3 (RFC 9147)</strong>{" "}
                  fragments handshakes into dozens of UDP datagrams where a single dropped packet
                  forces costly retransmissions. Apply four RF-aware mitigations:
                </p>
                <ul className="mt-3 space-y-2 list-disc pl-6">
                  <li>
                    <strong>External 256-bit PSKs &amp; Session Resumption:</strong> Eliminates
                    asymmetric key shares on routine sensor wake-ups while retaining strong
                    quantum-resistant confidentiality.
                  </li>
                  <li>
                    <strong>Raw Public Keys (RFC 7250) &amp; Certificate Compression (RFC 8879):</strong>{" "}
                    Cuts certificate transmission payloads by 40% to 75%.
                  </li>
                  <li>
                    <strong>Edge Gateway PQC Termination:</strong> Let Tier 1 battery sensors use
                    AES-256-GCM / OSCORE on the short local hop while a mains-powered Tier 3 gateway
                    terminates hybrid X25519MLKEM768 mTLS to the cloud.
                  </li>
                  <li>
                    <strong>Staggered Re-Keying &amp; Explicit Reassembly Caps:</strong> Prevents
                    thundering-herd renewal storms and RAM exhaustion from malformed fragments.
                  </li>
                </ul>
              </section>

              {/* 08 Silicon Offload */}
              <section id="silicon-offload" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Hardware Roots of Trust
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Secure Elements, PQC Accelerators &amp; NIST SP 800-90B Entropy
                </h2>
                <p>
                  When selecting next-generation MCUs or companion Secure Elements for 2026 to 2029
                  hardware designs, two hardware blocks deliver the highest PQC return on silicon
                  area:
                </p>
                <ul className="mt-3 space-y-2 list-disc pl-6">
                  <li>
                    <strong>Keccak / SHAKE (SHA-3) Accelerators:</strong> Symmetric matrix expansion
                    and hashing account for 50% to 75% of software CPU cycles across ML-KEM, ML-DSA,
                    and SLH-DSA. Hardware SHAKE speeds up every finalized NIST PQC family at once.
                  </li>
                  <li>
                    <strong>Number Theoretic Transform (NTT) Engines:</strong> Dedicated NTT
                    coprocessors (or Cortex-M55 Helium MVE / RISC-V vector extensions) shrink
                    lattice signing and decapsulation latency and dynamic power dramatically.
                  </li>
                  <li>
                    <strong>NIST SP 800-90B TRNG Health Tests:</strong> Pair physical noise sources
                    with continuous online <strong>Repetition Count Tests (RCT)</strong> and{" "}
                    <strong>Adaptive Proportion Tests (APT)</strong> so stuck or environmentally
                    biased entropy halts key generation immediately.
                  </li>
                </ul>
              </section>

              {/* 09 Side-Channel Resistance */}
              <section id="side-channel" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Physical Security Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Side-Channel Resistance &amp; Implementation Pitfalls in Embedded C
                </h2>
                <p className="mb-4">
                  Mathematical post-quantum resilience fails if a deployed microcontroller leaks
                  secret lattice keys through timing differences, power draw, electromagnetic
                  emanations, or voltage glitches. Address these five critical implementation
                  pitfalls systematically:
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Embedded C Pitfall</th>
                        <th className="px-3.5 py-2.5 font-semibold">Failure Mechanism</th>
                        <th className="px-3.5 py-2.5 font-semibold">Verified Mitigation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {SIDE_CHANNEL_ROWS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">
                            {row[0]}
                          </td>
                          <td className="px-3.5 py-2.5 align-top">{row[1]}</td>
                          <td className="px-3.5 py-2.5 text-[#0E4D9C] align-top">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 10 Toolchains & PSA Crypto */}
              <section id="toolchains-psa" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Toolchain Integration
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Integrating PQC Libraries Behind PSA Crypto Abstraction
                </h2>
                <p className="mb-4">
                  Decouple firmware applications, MQTT clients, and OTA verifiers from underlying
                  cryptographic implementations using opaque key handles such as the{" "}
                  <strong>Arm / GlobalPlatform PSA Crypto API</strong>. Swapping software PQC for a
                  hardware Secure Element driver then requires zero application rewrites.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Library / Stack</th>
                        <th className="px-3.5 py-2.5 font-semibold">Target Tiers</th>
                        <th className="px-3.5 py-2.5 font-semibold">PQC Standards</th>
                        <th className="px-3.5 py-2.5 font-semibold">Engineering Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {LIBRARY_ROWS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">
                            {row[0]}
                          </td>
                          <td className="px-3.5 py-2.5 align-top">{row[1]}</td>
                          <td className="px-3.5 py-2.5 align-top">{row[2]}</td>
                          <td className="px-3.5 py-2.5 text-[#4A5D78] align-top">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 11 HIL & OTA Rollout */}
              <section id="hil-ota-rollout" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Zero-Brick Deployment Discipline
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Hardware-in-the-Loop Verification &amp; Staged Canary OTA Rollout
                </h2>
                <p>
                  Desktop x86 tests cannot catch MCU stack overflows or tripped hardware watchdogs
                  during ML-DSA rejection sampling tails. Enforce five release gates before fleet
                  rollout: (1) automated CI CycloneDX CBOM and buffer-friction checks, (2) NIST ACVP
                  Known Answer Tests, (3) target-silicon HIL measurement of stack high-water marks
                  (retaining at least 25% free stack margin) and Worst-Case Execution Time, (4)
                  power-cut drills across 10%/50%/95% of A/B flash swaps, and (5) staged 1% to 10%
                  canary rings gated by automated rollback triggers.
                </p>
              </section>

              {/* 12 Standards & Compliance */}
              <section id="standards-compliance" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Verified Deadlines &amp; Scope
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Standards &amp; Regulatory Alignment for Embedded Teams
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Standard / Regulation</th>
                        <th className="px-3.5 py-2.5 font-semibold">Legal Status</th>
                        <th className="px-3.5 py-2.5 font-semibold">Verified Timeline</th>
                        <th className="px-3.5 py-2.5 font-semibold">Firmware &amp; Hardware Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE6F2]">
                      {REGULATORY_ROWS.map((row) => (
                        <tr key={row[0]} className="even:bg-[#F8FBFF]">
                          <td className="px-3.5 py-2.5 font-semibold text-[#071B35] align-top">
                            {row[0]}
                          </td>
                          <td className="px-3.5 py-2.5 align-top">{row[1]}</td>
                          <td className="px-3.5 py-2.5 align-top">{row[2]}</td>
                          <td className="px-3.5 py-2.5 text-[#4A5D78] align-top">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-[14.5px] text-[#4A5D78]">
                  Deep-dive regulatory guidance:{" "}
                  <Link to="/regulations/us-nist-cnsa" className="text-[#1262C5] underline">
                    US NIST PQC &amp; CNSA 2.0
                  </Link>{" "}
                  &middot;{" "}
                  <Link to="/regulations/eu-uk-cra-ncsc" className="text-[#1262C5] underline">
                    EU CRA &amp; UK NCSC Timelines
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
                  How QuantZen™ Accelerates Embedded PQC Readiness: VERIFY &rarr; ROUTE &rarr; PROVE
                </h2>
                <p>
                  QuantZen™ (Indian Patent Application No. 202641078837, Patent Pending) unifies
                  cryptographic discovery, migration staging, and continuous verification inside one
                  human-governed workflow, transparently distinguishing capabilities available in
                  production today from dedicated bare-metal silicon modules on our 2027+ roadmap:
                </p>
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Available Today (Software, Binary &amp; Linux Edge)
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>6-Language AST &amp; Binary Discovery:</strong> Scans C/C++ source
                        and offline compiled binaries (<span className="font-mono">.so/.dll/.jar/.exe</span>) in air-gapped environments.
                      </li>
                      <li>
                        <strong>CycloneDX 1.6 CBOM &amp; Buffer Agility:</strong> Flags fixed-buffer
                        overflow friction, maps key provenance, and detects weak{" "}
                        <span className="font-mono">CWE-338</span> PRNG calls.
                      </li>
                      <li>
                        <strong>Runtime, Sandbox &amp; Proof:</strong> Linux eBPF TLS handshake
                        telemetry, sandboxed OpenSSL 3.5+ hybrid PQC validation, SSRF-safe Red Agent
                        checks, and SHA-256 hash-chained audit evidence.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ Embedded &amp; Silicon Roadmap
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>Device Route v1 (2027):</strong> Dedicated bare-metal and RTOS ELF
                        analyzers computing MCU stack ceilings, dual-bank flash headroom, and
                        127-byte radio MTU impact budgets.
                      </li>
                      <li>
                        <strong>Hardware Entropy &amp; Silicon Advisory (2027):</strong> Planned{" "}
                        <span className="font-mono">NIST SP 800-90B</span> TRNG evaluation toolkits
                        and PQC Secure Element design-in advisory modules.
                      </li>
                      <li>
                        <strong>OEM Supply-Chain Exchange (2028+):</strong> Multi-tier supplier CBOM
                        attestation portals and commissioning workbenches.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 14 Checklist & References */}
              <section id="checklist-references" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 13 &middot; Action Plan &amp; Primary Sources
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  10-Step Embedded PQC Engineering Checklist &amp; Authoritative References
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {CHECKLIST_ITEMS.map(([title, desc]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 flex items-start gap-2.5"
                    >
                      <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                      <div className="text-[14px] leading-relaxed text-[#1E2D44]">
                        <strong className="text-[#071B35] block">{title}</strong>
                        <span>{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                  Primary Authoritative References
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
                      to="/whitepapers/connected-device-lifecycle-security"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 003: Connected Device Lifecycle <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 002: IoT CBOM <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/embedded-iot-telecom"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Embedded, IoT &amp; Telecom Solutions <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ Embedded & Firmware PQC Advisory"
                heading="Planning PQC for your next firmware release or hardware refresh?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for CBOM discovery, buffer agility audits, and embedded PQC roadmapping."
                ctaLabel="Request Embedded PQC Briefing →"
              />
            </article>
          </div>
        </Wrap>
      </Section>
      </WhitepaperContentGate>
    </>
  );
}
