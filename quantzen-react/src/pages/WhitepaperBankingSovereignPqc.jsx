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
  ShieldCheck,
  Shield,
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

const WP = WHITEPAPERS.find((w) => w.number === "006");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Zero-Downtime Imperative" },
  { id: "threat-surface", num: "02", label: "Banking & Sovereign Threat Map" },
  { id: "static-vs-ebpf", num: "03", label: "6-Language AST & eBPF Wire Probes" },
  { id: "buffer-custody", num: "04", label: "Fixed Buffers & Key Custody" },
  { id: "hybrid-tls", num: "05", label: "Hybrid TLS 1.3 & Gateway Sizing" },
  { id: "payment-rails", num: "06", label: "Payment Switches & ISO 20022" },
  { id: "cloud-kms-hsm", num: "07", label: "Cloud KMS & HSM Envelopes" },
  { id: "air-gap-sovereign", num: "08", label: "Air-Gapped Sovereign Enclaves" },
  { id: "sandbox-cutover", num: "09", label: "Bubblewrap & Canary Rollback" },
  { id: "quantum-risk", num: "10", label: "Mosca & Qiskit Resource Ranking" },
  { id: "red-agent-audit", num: "11", label: "Red Agent & SHA-256 Receipts" },
  { id: "regulatory-convergence", num: "12", label: "RBI Q-SAFE, DPDP, NIST & DORA" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes PQC" },
  { id: "checklist-references", num: "14", label: "10-Step Cutover Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "API Gateways & Mobile Apps",
    "Classical ECDHE/RSA TLS 1.2/1.3 handshakes captured for HNDL decryption of PII and session credentials.",
    "Deploy hybrid X25519MLKEM768 TLS 1.3 at ingress load balancers with PSK session resumption.",
  ],
  [
    "Payment Switches (UPI / ISO 20022)",
    "Fixed 2 KB to 4 KB header buffers and partner mTLS caches failing under ML-DSA-65 certificate chains.",
    "Pre-audit buffer limits via /cbom/agility and run staged dual-certificate canary endpoints.",
  ],
  [
    "Core Banking & Legacy Binaries",
    "Compiled .jar/.so dependencies calling deprecated SHA-1, 3DES, or CWE-338 non-CSPRNG token generators.",
    "Offline binary CBOM inspection inside air-gapped perimeters paired with provider abstraction.",
  ],
  [
    "Cloud KMS & Hardware HSMs",
    "Unmapped RSA-2048 key-wrapping trees across EBS, RDS, S3, and Secrets Manager without rotation readiness.",
    "Read-only metadata custody mapping (/cbom/provenance) and hybrid ML-KEM-1024 envelope wrapping.",
  ],
  [
    "Regulatory & KYC Archives",
    "10-to-25-year retention requirements exceeding Mosca's theorem threshold (X + Y > Z).",
    "Prioritize archive re-encryption and PQC-signed SHA-256 integrity proofs ahead of external rails.",
  ],
];

const PRIMITIVE_ROWS = [
  [
    "X25519MLKEM768",
    "IETF + NIST FIPS 203",
    "1,216 B share / 1,120 B ct",
    "Fits inside standard 10-packet TCP IW10 window; minimal impact on 1-RTT gateway latency.",
  ],
  [
    "ML-KEM-1024",
    "NIST FIPS 203",
    "1,568 B pk / 1,568 B ct",
    "CNSA 2.0 Level 5 target for sovereign backbones and KMS/HSM envelope key wrapping.",
  ],
  [
    "ML-DSA-65",
    "NIST FIPS 204",
    "1,952 B pk / 3,309 B sig",
    "Requires wider TLS server-cert fragment buffers and HTTP/gRPC header limits (16 KB+).",
  ],
  [
    "SLH-DSA-128s",
    "NIST FIPS 205",
    "32 B pk / 7,856 B sig",
    "Conservative stateless hash-based signature for offline root CAs and release manifests.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build Unified Static + Binary CBOM",
    "Scan 6-language source ASTs and compiled .jar/.so artifacts into CycloneDX 1.6.",
  ],
  [
    "2. Correlate With eBPF Wire Telemetry",
    "Attach read-only libssl probes to expose live TLS 1.2 fallbacks and cipher drift.",
  ],
  [
    "3. Eliminate Fixed-Buffer Bottlenecks",
    "Expand C/Java buffers, HTTP header caps, and SQL columns before ML-DSA rollout.",
  ],
  [
    "4. Audit Key Custody & CWE-338 Hygiene",
    "Move hardcoded PEMs into HSM/KMS vaults and replace weak non-CSPRNG token calls.",
  ],
  [
    "5. Map Cloud KMS & HSM Envelopes",
    "Run read-only discovery across KMS, CloudHSM, ACM, ALB, S3, and RDS hierarchies.",
  ],
  [
    "6. Enable X25519MLKEM768 at Edge",
    "Deploy hybrid TLS 1.3 with PSK session resumption on banking APIs and ingress proxies.",
  ],
  [
    "7. Preserve AES-256-GCM Bulk Ciphers",
    "Focus asymmetric PQC upgrades on KEK wrapping and transport rather than re-encrypting petabytes.",
  ],
  [
    "8. Validate Patches in Bubblewrap",
    "Execute /code-simulate diffs, regression suites, and OpenSSL 3.5+ roundtrips offline.",
  ],
  [
    "9. Roll Out Behind Canary Gates",
    "Shift 1% traffic with automated p99 latency checks and instant classical TLS fallback.",
  ],
  [
    "10. Emit SHA-256 Hash-Chained Proofs",
    "Generate tamper-evident compliance packs mapped to RBI Q-SAFE, DPDP, NIST, and DORA.",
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
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "Reserve Bank of India (RBI): Financial Sector Quantum Readiness & Cyber Resilience",
    url: "https://www.rbi.org.in/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "Ministry of Electronics & IT (India): Digital Personal Data Protection Act & Rules",
    url: "https://www.meity.gov.in/data-protection-framework",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "Michele Mosca: Cybersecurity in an Era with Quantum Computers (IEEE Security & Privacy)",
    url: "https://ieeexplore.ieee.org/document/8490169",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "IETF RFC 8446 & Hybrid Post-Quantum Key Exchange in TLS 1.3 (X25519MLKEM768)",
    url: "https://datatracker.ietf.org/doc/html/rfc8446",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
  },
  {
    id: "ref-11",
    num: "[11]",
    label: "Gidney & Ekera (2021): How to Factor 2048-Bit RSA Integers in 8 Hours Using 20 Million Noisy Qubits",
    url: "https://quantum-journal.org/papers/q-2021-04-15-433/",
  },
  {
    id: "ref-12",
    num: "[12]",
    label: "Regulation (EU) 2022/2554: Digital Operational Resilience Act (DORA, EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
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

export default function WhitepaperBankingSovereignPqc() {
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
    openDownloadModal(WP, `wp006_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Zero-Downtime Post-Quantum Migration for Banking, Payment Rails & Sovereign Cloud Infrastructure (QuantZen Whitepaper 006)"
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
          { name: "Whitepaper 006 · Banking & Sovereign Cloud PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 006: Banking &amp; Sovereign Cloud PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 006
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

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  Hybrid TLS 1.3, HSM &amp; KMS Envelope Modernization, eBPF Live-Wire Telemetry,
                  Fixed-Buffer Agility, and Sandboxed Verification
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for banking CISOs, payment switch architects,
                and sovereign cloud operators migrating high-availability systems to NIST PQC
                without rip-and-replace downtime or perimeter secret exposure.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  {WP.edition}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  {WP.readTime} &middot; 15-page A4 architecture guide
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
                  src="/QuantZen_Whitepaper_006_Cover.png"
                  alt="QuantZen Whitepaper 006 cover illustrating zero-downtime Verify, Route, and Prove PQC migration for banking and sovereign cloud"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">X25519MLKEM768 &middot; eBPF &middot; HSM</span>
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
                    Post on X
                  </a>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-9 max-w-none space-y-12 text-[#243247] leading-relaxed">
              {/* 01 Executive Summary */}
              <section id="executive-summary" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Executive Summary
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Modernizing High-Availability Infrastructure Without Rip-and-Replace
                </h2>
                <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                  Banks, payment networks, and sovereign cloud operators cannot halt settlement rails
                  for multi-year rewrites, yet leaving RSA-2048 and ECDSA P-256 uninventoried exposes
                  multi-decade financial and citizen archives to Harvest Now, Decrypt Later (HNDL)
                  capture and converging regulatory gates.
                </div>
                <p className="mb-4">
                  Public-key cryptography underpins every interbank TLS tunnel, UPI and ISO 20022 API
                  gateway, card HSM key-wrapping hierarchy, and cloud KMS envelope. Under NIST IR
                  8547 and NSA CNSA 2.0, classical RSA and elliptic-curve systems face structured
                  deprecation starting in 2030, while India&apos;s RBI Q-SAFE committee, DPDP Rules
                  (full enforcement May 13, 2027), and EU DORA already require verifiable
                  cryptographic visibility and safeguard governance.
                </p>
                <p>
                  Upgrading financial infrastructure demands surgical precision: a 2,420-byte
                  ML-DSA-44 or 3,309-byte ML-DSA-65 signature can overflow a fixed 512-byte C buffer
                  or SQL certificate column inside payment middleware, causing outages during peak
                  settlement windows. Zero-downtime migration pairs local Verify discovery, sandboxed
                  Route upgrades, and hash-chained Prove evidence.
                </p>
              </section>

              {/* 02 Threat Surface */}
              <section id="threat-surface" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Financial &amp; Sovereign Risk Map
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Threat Surface Across Core Banking, Payment Rails &amp; Sovereign Clouds
                </h2>
                <DiagramFrame caption="Figure 1.2: End-to-end cryptographic exposure from mobile and API ingress through payment switches, HSMs, and multi-decade archives.">
                  <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Banking and payment infrastructure cryptographic exposure points">
                    <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="18" width="146" height="70" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                    <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">Mobile &amp; API Ingress</text>
                    <text x="87" y="55" textAnchor="middle" fontSize="8" fill="#5A3908">ECDHE P-256 TLS 1.3 &amp;</text>
                    <text x="87" y="68" textAnchor="middle" fontSize="8" fill="#5A3908">RS256 OAuth / JWT</text>
                    <text x="87" y="80" textAnchor="middle" fontSize="7.3" fill="#9A5E00">HNDL Wire Target</text>
                    <line x1="160" y1="53" x2="184" y2="53" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,49 192,53 184,57" fill="#1262C5" />
                    <rect x="192" y="18" width="150" height="70" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                    <text x="267" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">Payment Switch Bus</text>
                    <text x="267" y="55" textAnchor="middle" fontSize="8" fill="#243247">ISO 8583 / ISO 20022</text>
                    <text x="267" y="68" textAnchor="middle" fontSize="8" fill="#243247">fixed 4 KB mTLS buffers</text>
                    <text x="267" y="80" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Truncation Risk</text>
                    <line x1="342" y1="53" x2="366" y2="53" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,49 374,53 366,57" fill="#1262C5" />
                    <rect x="374" y="18" width="144" height="70" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                    <text x="446" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">Core Banking &amp; HSM</text>
                    <text x="446" y="55" textAnchor="middle" fontSize="8" fill="#7F1D1D">RSA-2048 key wrapping</text>
                    <text x="446" y="68" textAnchor="middle" fontSize="8" fill="#7F1D1D">&amp; legacy PKCS#11 calls</text>
                    <text x="446" y="80" textAnchor="middle" fontSize="7.3" fill="#991B1B">Custody Bottleneck</text>
                    <line x1="518" y1="53" x2="542" y2="53" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="542,49 550,53 542,57" fill="#1262C5" />
                    <rect x="550" y="18" width="116" height="70" rx="8" fill="#071B35" />
                    <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">Archive Lake</text>
                    <text x="608" y="55" textAnchor="middle" fontSize="8" fill="#E2EEF9">10-25 yr KYC, ledger</text>
                    <text x="608" y="68" textAnchor="middle" fontSize="8" fill="#E2EEF9">&amp; forensic logs</text>
                    <text x="608" y="80" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Long-Horizon PII</text>
                    <rect x="14" y="102" width="652" height="58" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="340" y="121" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#0E6942">Zero-Downtime Mitigation Controls (Phased Without Rip-and-Replace)</text>
                    <text x="112" y="142" textAnchor="middle" fontSize="8" fill="#1E2D44">X25519MLKEM768 Edge</text>
                    <text x="274" y="142" textAnchor="middle" fontSize="8" fill="#1E2D44">Buffer &amp; Schema Expansion</text>
                    <text x="444" y="142" textAnchor="middle" fontSize="8" fill="#1E2D44">Hybrid KMS / HSM Envelope</text>
                    <text x="592" y="142" textAnchor="middle" fontSize="8" fill="#1E2D44">SHA-256 + ML-DSA Proof</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Infrastructure Layer</th>
                        <th className="p-3 font-semibold">Primary Quantum &amp; Agility Vulnerability</th>
                        <th className="p-3 font-semibold">Zero-Downtime Architectural Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      {THREAT_ROWS.map(([layer, vuln, ctrl]) => (
                        <tr key={layer} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{layer}</td>
                          <td className="p-3">{vuln}</td>
                          <td className="p-3">{ctrl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-[#F3D9A4] border-l-4 border-l-[#C67A00] bg-[#FFF9EE] p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#9A5E00] shrink-0 mt-0.5" />
                  <p className="m-0 text-[14px] text-[#3A2A0D]">
                    <strong>Operational Caution:</strong> In high-volume payment switching, an
                    unannounced certificate size jump or strict mutual-TLS buffer failure causes
                    immediate settlement timeouts. Agility verification must precede every production
                    cryptographic upgrade.
                  </p>
                </div>
              </section>

              {/* 03 Static vs eBPF */}
              <section id="static-vs-ebpf" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Cryptographic Visibility
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Static Discovery vs. Live-Wire Reality: 6-Language AST &amp; eBPF Telemetry
                </h2>
                <p>
                  Package-manifest scans miss compiled vendor libraries and runtime{" "}
                  <code className="font-mono text-[13px]">LD_LIBRARY_PATH</code> overrides. Combining
                  6-language Tree-sitter AST parsing (C/C++, Java, Kotlin, Go, Python, JS/TS) and
                  offline binary inspection (<code className="font-mono text-[13px]">.jar</code>,{" "}
                  <code className="font-mono text-[13px]">.war</code>,{" "}
                  <code className="font-mono text-[13px]">.so</code>,{" "}
                  <code className="font-mono text-[13px]">.dll</code>) with read-only Linux BCC
                  eBPF uprobes on <code className="font-mono text-[13px]">libssl</code> reveals
                  actual negotiated TLS protocols and key-exchange groups without decrypting
                  customer payloads.
                </p>
              </section>

              {/* 04 Buffer & Custody */}
              <section id="buffer-custody" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Pre-Migration Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Fixed-Buffer Agility Friction &amp; Cryptographic Key Custody Provenance
                </h2>
                <p>
                  Fixed C/C++ arrays (<code className="font-mono text-[13px]">char sig[256]</code>),
                  Java <code className="font-mono text-[13px]">ByteBuffer</code> caps, and SQL{" "}
                  <code className="font-mono text-[13px]">VARCHAR(2048)</code> certificate columns
                  overflow when ML-KEM-768 and ML-DSA-65 expand key and signature byte footprints by
                  10x to 50x. Simultaneously, key custody provenance separates{" "}
                  <code className="font-mono text-[13px]">HARDCODED_IN_CODE</code> secrets and{" "}
                  <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs from
                  HSM-backed custody without printing raw key material.
                </p>
              </section>

              {/* 05 Hybrid TLS */}
              <section id="hybrid-tls" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Wire-Speed PQC Transport
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Hybrid TLS 1.3 (X25519MLKEM768) &amp; High-Throughput Gateway Sizing
                </h2>
                <DiagramFrame caption="Figure 1.3: 1-RTT hybrid TLS 1.3 negotiation at the gateway edge with eBPF cipher verification and zero-downtime partner fallback.">
                  <svg viewBox="0 0 680 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hybrid TLS 1.3 X25519MLKEM768 gateway handshake">
                    <rect x="0" y="0" width="680" height="168" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="18" width="176" height="132" rx="9" fill="#F8FBFF" stroke="#BFD9F7" strokeWidth="1.2" />
                    <text x="104" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Payment / API Client</text>
                    <rect x="30" y="52" width="148" height="36" rx="6" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="104" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">ClientHello KeyShare</text>
                    <text x="104" y="80" textAnchor="middle" fontSize="7.4" fill="#1262C5">X25519 (32B) + ML-KEM (1184B)</text>
                    <rect x="30" y="98" width="148" height="38" rx="6" fill="#EDF7FD" stroke="#9BD9F2" />
                    <text x="104" y="114" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#0E4D9C">Dual Key Derivation</text>
                    <text x="104" y="126" textAnchor="middle" fontSize="7.4" fill="#243247">HKDF(ss_x25519 || ss_mlkem)</text>
                    <line x1="192" y1="68" x2="246" y2="68" stroke="#1262C5" strokeWidth="1.8" />
                    <polygon points="246,64 254,68 246,72" fill="#1262C5" />
                    <text x="223" y="60" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#1262C5">1-RTT</text>
                    <rect x="254" y="18" width="176" height="132" rx="9" fill="#071B35" />
                    <text x="342" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Crypto-Agile TLS Gateway</text>
                    <rect x="268" y="52" width="148" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="342" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">OpenSSL 3.5+ Provider</text>
                    <text x="342" y="80" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Hybrid KEM + ECDSA/ML-DSA</text>
                    <rect x="268" y="98" width="148" height="38" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                    <text x="342" y="114" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">eBPF Live Wire Probe</text>
                    <text x="342" y="126" textAnchor="middle" fontSize="7.4" fill="#9BD9F2">Verify negotiated group</text>
                    <line x1="430" y1="84" x2="484" y2="84" stroke="#0E6942" strokeWidth="1.8" />
                    <polygon points="484,80 492,84 484,88" fill="#0E6942" />
                    <text x="461" y="76" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0E6942">mTLS</text>
                    <rect x="492" y="18" width="172" height="132" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="578" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Core Switch / Microservice</text>
                    <rect x="506" y="54" width="144" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="578" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">Zero-Downtime Fallback</text>
                    <text x="578" y="82" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Legacy partners keep TLS 1.3</text>
                    <rect x="506" y="100" width="144" height="36" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="578" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">Session Ticket Reuse</text>
                    <text x="578" y="128" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Amortizes KEM CPU cost</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">NIST / IETF Primitive</th>
                        <th className="p-3 font-semibold">Standard</th>
                        <th className="p-3 font-semibold">Key / Ciphertext or Sig</th>
                        <th className="p-3 font-semibold">Production Gateway Engineering Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRIMITIVE_ROWS.map(([prim, std, sz, note]) => (
                        <tr key={prim} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{prim}</td>
                          <td className="p-3">{std}</td>
                          <td className="p-3 font-mono text-[12.5px]">{sz}</td>
                          <td className="p-3">{note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 06 Payment Rails */}
              <section id="payment-rails" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Financial Rail Modernization
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Payment Switches, ISO 20022 Messaging &amp; Interbank API Modernization
                </h2>
                <p>
                  Because payment clearing networks connect hundreds of heterogeneous banks and PSPs,
                  zero-downtime cutovers begin on internally controlled east-west switch tunnels,
                  advance to dual-stack hybrid TLS 1.3 gateways and detached JWS/XMLDSig dual
                  signatures on ISO 20022 batches, and preserve strict{" "}
                  <code className="font-mono text-[13px]">kid</code> algorithm pinning so JWT/OAuth
                  downgrade attacks are impossible during co-existence.
                </p>
              </section>

              {/* 07 Cloud KMS & HSM */}
              <section id="cloud-kms-hsm" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Cloud &amp; Envelope Architecture
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Sovereign Cloud KMS, CloudHSM &amp; Hybrid Envelope Key Wrapping
                </h2>
                <p>
                  Read-only discovery across 11 AWS cryptographic services (KMS, ACM, ACM-PCA,
                  CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, and Secrets Manager) maps
                  encryption posture without calling{" "}
                  <code className="font-mono text-[13px]">get_secret_value</code>. Bulk
                  AES-256-GCM data encryption keys retain 128-bit post-quantum strength against
                  Grover&apos;s algorithm, allowing teams to focus PQC upgrades on asymmetric KEK
                  key-wrapping hierarchies and edge TLS listeners without re-encrypting petabytes.
                </p>
              </section>

              {/* 08 Air-Gapped Sovereign Enclaves */}
              <section id="air-gap-sovereign" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Sovereign Perimeter Security
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Air-Gapped &amp; On-Premises Perimeter Architecture for Regulated Enclaves
                </h2>
                <DiagramFrame caption="Figure 1.4: Sovereign on-premises deployment executing AST, binary CBOM, eBPF telemetry, and sandboxed validation with zero outbound data transfer.">
                  <svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Air-gapped sovereign perimeter deployment">
                    <rect x="0" y="0" width="680" height="166" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="16" width="430" height="134" rx="10" fill="#F8FBFF" stroke="#1262C5" strokeWidth="1.5" strokeDasharray="5,3" />
                    <text x="229" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Sovereign / Banking Air-Gapped Enclave (No Outbound Internet)</text>
                    <rect x="28" y="48" width="124" height="86" rx="7" fill="#FFFFFF" stroke="#BFD9F7" />
                    <text x="90" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#071B35">Code &amp; Binaries</text>
                    <text x="90" y="84" textAnchor="middle" fontSize="7.7" fill="#354760">6-Lang AST + .jar/.so</text>
                    <text x="90" y="97" textAnchor="middle" fontSize="7.7" fill="#354760">Local eBPF Wire Hook</text>
                    <text x="90" y="118" textAnchor="middle" fontSize="7.2" fill="#1262C5">Read-Only Mount</text>
                    <line x1="152" y1="91" x2="174" y2="91" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="174,87 182,91 174,95" fill="#1262C5" />
                    <rect x="182" y="48" width="124" height="86" rx="7" fill="#071B35" />
                    <text x="244" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#8DE4FA">Local QuantZen Core</text>
                    <text x="244" y="84" textAnchor="middle" fontSize="7.7" fill="#E2EEF9">Offline CBOM Engine</text>
                    <text x="244" y="97" textAnchor="middle" fontSize="7.7" fill="#E2EEF9">Bubblewrap Sandbox</text>
                    <text x="244" y="118" textAnchor="middle" fontSize="7.2" fill="#6BE2F7">Deterministic Mode</text>
                    <line x1="306" y1="91" x2="328" y2="91" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="328,87 336,91 328,95" fill="#1262C5" />
                    <rect x="336" y="48" width="94" height="86" rx="7" fill="#FFFFFF" stroke="#BFD9F7" />
                    <text x="383" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#071B35">Local HSM</text>
                    <text x="383" y="84" textAnchor="middle" fontSize="7.7" fill="#354760">Metadata Only</text>
                    <text x="383" y="97" textAnchor="middle" fontSize="7.7" fill="#354760">0 Secret Reads</text>
                    <text x="383" y="118" textAnchor="middle" fontSize="7.2" fill="#0E6942">Key Custody Map</text>
                    <line x1="444" y1="91" x2="478" y2="91" stroke="#0E6942" strokeWidth="1.8" />
                    <polygon points="478,87 486,91 478,95" fill="#0E6942" />
                    <rect x="486" y="24" width="180" height="118" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="576" y="46" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#0E6942">Signed Evidence Export</text>
                    <text x="576" y="66" textAnchor="middle" fontSize="8" fill="#1E2D44">CycloneDX 1.6 CBOM JSON</text>
                    <text x="576" y="81" textAnchor="middle" fontSize="8" fill="#1E2D44">SHA-256 Hash-Chained Log</text>
                    <text x="576" y="96" textAnchor="middle" fontSize="8" fill="#1E2D44">Board / RBI Q-SAFE Dossier</text>
                    <rect x="506" y="108" width="140" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="576" y="122" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0E6942">Zero Raw Source Exits</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 09 Sandbox Cutover */}
              <section id="sandbox-cutover" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Safe Rollout Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Sandboxed PQC Migration, OpenSSL 3.5+ Self-Tests &amp; Canary Rollback
                </h2>
                <DiagramFrame caption="Figure 1.5: Four-gate migration workflow from code-diff simulation and Linux bubblewrap regression tests to OpenSSL 3.5+ verification and canary cutover.">
                  <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-gate zero-downtime PQC migration pipeline">
                    <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="22" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="89" y="45" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. Buffer &amp; Patch Stage</text>
                    <text x="89" y="65" textAnchor="middle" fontSize="7.9" fill="#354760">Widen fixed buffers,</text>
                    <text x="89" y="78" textAnchor="middle" fontSize="7.9" fill="#354760">inject hybrid KEM/DSA</text>
                    <text x="89" y="91" textAnchor="middle" fontSize="7.9" fill="#354760">provider config</text>
                    <text x="89" y="117" textAnchor="middle" fontSize="7.4" fill="#1262C5">/code-simulate Diff</text>
                    <line x1="162" y1="79" x2="184" y2="79" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,75 192,79 184,83" fill="#1262C5" />
                    <rect x="192" y="22" width="152" height="114" rx="8" fill="#071B35" />
                    <text x="268" y="45" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Build</text>
                    <text x="268" y="65" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Compile &amp; run regression</text>
                    <text x="268" y="78" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tests in fail-closed</text>
                    <text x="268" y="91" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Linux namespaces</text>
                    <text x="268" y="117" textAnchor="middle" fontSize="7.4" fill="#6BE2F7">--unshare-all Sandbox</text>
                    <line x1="344" y1="79" x2="366" y2="79" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,75 374,79 366,83" fill="#1262C5" />
                    <rect x="374" y="22" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="448" y="45" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. OpenSSL 3.5+ Probe</text>
                    <text x="448" y="65" textAnchor="middle" fontSize="7.9" fill="#243247">ML-KEM-768 &amp; ML-DSA-65</text>
                    <text x="448" y="78" textAnchor="middle" fontSize="7.9" fill="#243247">roundtrip + p99 latency</text>
                    <text x="448" y="91" textAnchor="middle" fontSize="7.9" fill="#243247">budget check</text>
                    <text x="448" y="117" textAnchor="middle" fontSize="7.4" fill="#0E4D9C">Canary 1% Traffic</text>
                    <line x1="522" y1="79" x2="544" y2="79" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="544,75 552,79 544,83" fill="#0E6942" />
                    <rect x="552" y="22" width="112" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="45" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Signed Cutover</text>
                    <text x="608" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human PR sign-off</text>
                    <text x="608" y="78" textAnchor="middle" fontSize="7.9" fill="#1E2D44">+ instant fallback</text>
                    <text x="608" y="91" textAnchor="middle" fontSize="7.9" fill="#1E2D44">+ audit receipt</text>
                    <text x="608" y="117" textAnchor="middle" fontSize="7.4" fill="#0E6942">Zero Outage SLA</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 10 Quantum Risk Modeling */}
              <section id="quantum-risk" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Evidence-Based Prioritization
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Quantum Resource Estimation, Mosca Risk Scoring &amp; Asset Ranking
                </h2>
                <p>
                  Separating speculative hardware forecasts from Mosca&apos;s inequality (X + Y &gt;
                  Z), Gidney-Ekera fault-tolerant resource estimates, and educational IBM Qiskit
                  Shor/Grover circuits gives CISOs a defensible wave sequence: sovereign and KYC
                  archives first, payment APIs second, and ephemeral internal telemetry on normal
                  refresh cycles.
                </p>
              </section>

              {/* 11 Red Agent & Audit */}
              <section id="red-agent-audit" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Continuous Assurance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Continuous Red-Team Verification &amp; SHA-256 Audit Receipts
                </h2>
                <p>
                  SSRF-safe Red Agents verify live <code className="font-mono text-[13px]">X25519MLKEM768</code>{" "}
                  negotiation, TLS downgrade resistance, and JWT hygiene across authorized gateways
                  while blocking RFC 1918 and cloud metadata SSRF targets. Every check appends a
                  SHA-256 hash-chained receipt suitable for external regulator review.
                </p>
              </section>

              {/* 12 Regulatory Convergence */}
              <section id="regulatory-convergence" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Global &amp; Regional Mandates
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Regulatory Convergence: RBI Q-SAFE, DPDP, NIST IR 8547 &amp; EU DORA
                </h2>
                <p>
                  One unified CycloneDX 1.6 CBOM and SHA-256 verification ledger simultaneously
                  supports India&apos;s RBI Q-SAFE expert committee expectations, DPDP Rules (May 13,
                  2027), US NIST IR 8547 and NSA CNSA 2.0 transition timelines, EU DORA and EU CRA
                  (Dec 11, 2027), and PCI-DSS v4.0 cryptographic inventory mandates.
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen Operationalizes Zero-Downtime PQC Migration
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Available Today (Production Software Platform)
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>6-Language AST &amp; Binary CBOM:</strong> CycloneDX 1.6 discovery,{" "}
                        <span className="font-mono">/cbom/agility</span> fixed-buffer scoring, and{" "}
                        <span className="font-mono">CWE-338</span> key custody checks.
                      </li>
                      <li>
                        <strong>11-Service AWS &amp; Linux eBPF Probes:</strong> Read-only cloud
                        metadata inventory plus live <span className="font-mono">libssl</span> wire
                        telemetry and OpenSSL 3.5+ roundtrips.
                      </li>
                      <li>
                        <strong>Bubblewrap Sandbox, Qiskit &amp; Red Agent:</strong> Fail-closed{" "}
                        <span className="font-mono">/code-simulate</span> diffs, Gidney-Ekera
                        modeling, SSRF-safe checks, and SHA-256 audit chains.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ Financial &amp; Sovereign Extensions
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>HSM Envelope Connectors (2027):</strong> PKCS#11 and KMIP adapters
                        for automated ML-KEM key-wrapping verification across banking HSMs.
                      </li>
                      <li>
                        <strong>Multi-Tenant SI Workbench (2028):</strong> Orchestration plane for
                        global system integrators managing multi-bank PQC rollouts.
                      </li>
                      <li>
                        <strong>Supplier Attestation Portal (2029):</strong> Cryptographic
                        readiness exchange across core banking vendors and PSP partners.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 14 Checklist & References */}
              <section id="checklist-references" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 13 &middot; Cutover Plan &amp; Primary Sources
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  10-Step Zero-Downtime Banking &amp; Sovereign PQC Checklist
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
                      to="/whitepapers/securing-agentic-ai-post-quantum-era"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 005: Agentic AI &amp; PQC Security <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/banking-fintech"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Banking &amp; Fintech Solutions <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/deployment"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Air-Gapped &amp; On-Prem Deployment <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ Banking & Sovereign PQC Briefing"
                heading="Planning a zero-downtime PQC migration inside your private perimeter?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for air-gapped CBOM discovery, eBPF telemetry, and hybrid TLS cutover planning."
                ctaLabel="Request Architecture Briefing →"
              />
            </article>
          </div>
        </Wrap>
      </Section>
      </WhitepaperContentGate>
    </>
  );
}
