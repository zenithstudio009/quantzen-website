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
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const WP = WHITEPAPERS.find((w) => w.number === "002");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "chapter-01", num: "01", label: "Connected Products Live Longer Than Their Cryptography" },
  { id: "chapter-02", num: "02", label: "Where Cryptography Hides Inside an IoT Device" },
  { id: "chapter-03", num: "03", label: "Why an SBOM Alone Is Not Enough for Manufacturers" },
  { id: "chapter-04", num: "04", label: "What Is a Cryptographic Bill of Materials (CBOM)?" },
  { id: "chapter-05", num: "05", label: "The Hidden Supply-Chain Blind Spot in OEM Firmware" },
  { id: "chapter-06", num: "06", label: "Harvest Now, Decrypt Later and Long-Lived Field Fleets" },
  { id: "chapter-07", num: "07", label: "The Physics of PQC on Constrained Devices" },
  { id: "chapter-08", num: "08", label: "Regulatory Mandates Driving IoT Visibility" },
  { id: "chapter-09", num: "09", label: "Real-World Failure Modes Without a Device CBOM" },
  { id: "chapter-10", num: "10", label: "How Manufacturers Build and Maintain a Firmware CBOM" },
  { id: "chapter-11", num: "11", label: "From Visibility to Crypto-Agile Product Architecture" },
  { id: "chapter-12", num: "12", label: "Common Myths and Practical Facts for IoT Teams" },
  { id: "chapter-13", num: "13", label: "How QuantZen Supports Connected Hardware OEMs" },
  { id: "glossary", num: "14", label: "Glossary & Primary Verified References" },
];

const SBOM_VS_CBOM_ROWS = [
  [
    "Open-Source Packages",
    "Lists library name and version (e.g. OpenSSL, mbedTLS, wolfSSL).",
    "Links each library to the exact cryptographic algorithms invoked.",
  ],
  [
    "Algorithm & Key Size",
    "Not captured. Cannot distinguish RSA-1024 from RSA-4096 or ML-KEM.",
    "Records primitive, mode, key length, OID, and quantum security level.",
  ],
  [
    "Certificates & Expiry",
    "Absent from package dependency graphs.",
    "Inventories X.509 device/CA certs, issuers, signature algorithms, and expiry.",
  ],
  [
    "Hardcoded Keys & PRNG",
    "Not detected.",
    "Flags embedded keys, static IVs, and weak PRNG calls (CWE-338).",
  ],
  [
    "PQC Buffer Friction",
    "No visibility into C/C++ memory allocations.",
    "Highlights fixed-size signature/key buffers that overflow under ML-DSA/ML-KEM.",
  ],
  [
    "Closed Binary Blobs",
    "Often missing or listed as an opaque vendor package.",
    "Detects compiled crypto constants, S-boxes, OIDs, and symbols in ELF binaries.",
  ],
];

const MANDATES = [
  {
    name: "EU Cyber Resilience Act (CRA)",
    region: "EU · Dec 2027 (full)",
    impact:
      "Mandates machine-readable SBOMs, state-of-the-art cryptography, vulnerability reporting (from Sep 2026), and technical files across products with digital elements sold in the EU.",
  },
  {
    name: "NSA CNSA 2.0",
    region: "US · 2025 to 2033",
    impact:
      "Prioritizes quantum-resistant software and firmware signing first (preferred 2025, exclusive 2030), directly affecting networking, telecom, and critical infrastructure hardware.",
  },
  {
    name: "NIST IR 8547 & NISTIR 8259",
    region: "US / Global · 2030 / 2035",
    impact:
      "Establishes foundational IoT cybersecurity activities alongside deprecation (2030) and disallowance (2035) targets for classical RSA and ECC cryptography.",
  },
  {
    name: "UK NCSC PQC & PSTI Act",
    region: "UK · Active / 2028 to 2035",
    impact:
      "Enforces baseline consumer IoT security obligations and defines 2028 discovery and 2031 priority migration milestones for post-quantum readiness.",
  },
  {
    name: "India DPDP Rules & Sector Frameworks",
    region: "India · May 2027",
    impact:
      "Requires reasonable security safeguards including encryption and verifiable logs for connected systems handling personal data, alongside RBI Q-SAFE and telecom security checks.",
  },
];

const MYTHS_AND_FACTS = [
  {
    num: "1",
    myth: "We already generate an SBOM for EU CRA, so our cryptography is covered.",
    factTitle: "SBOMs list software packages, not cryptographic usage.",
    factBody:
      "An SBOM does not reveal key sizes, cipher modes, certificate expiration dates, hardcoded factory keys, weak PRNGs, or fixed-size C signature buffers.",
  },
  {
    num: "2",
    myth: "Small microcontrollers cannot participate in post-quantum readiness.",
    factTitle: "Readiness starts with inventory, symmetric hygiene, and architecture.",
    factBody:
      "Even constrained MCUs can use AES-256, verify hash-based firmware signatures, offload hybrid TLS to edge gateways, and plan next-generation memory budgets.",
  },
  {
    num: "3",
    myth: "We should wait until silicon vendors ship PQC hardware accelerators.",
    factTitle: "Discovery and buffer remediation take years before silicon ships.",
    factBody:
      "Products designed in 2026 operate past 2035. Waiting leaves current firmware blind to EU CRA (2027) audits and hidden supply-chain crypto debt.",
  },
  {
    num: "4",
    myth: "PQC migration means replacing every deployed device in the field.",
    factTitle: "Many devices upgrade via OTA or gateway proxies once mapped.",
    factBody:
      "A CBOM separates OTA-capable Linux/RTOS products from constrained legacy units so OEMs avoid unnecessary recalls.",
  },
  {
    num: "5",
    myth: "Generating a CBOM requires uploading firmware to a third-party cloud.",
    factTitle: "Private-perimeter and air-gapped CBOM scanning keeps IP in-house.",
    factBody:
      "AST and offline ELF binary scanners run entirely inside on-premises CI runners with zero source code or key exfiltration.",
  },
  {
    num: "6",
    myth: "IoT devices only send low-value telemetry, so HNDL does not apply.",
    factTitle: "Firmware signing, medical, industrial, and grid links carry high impact.",
    factBody:
      "Even when telemetry is short-lived, forged firmware updates or compromised device identity keys can hijack physical fleets.",
  },
];

const GLOSSARY = [
  [
    "CBOM (Cryptographic Bill of Materials)",
    "Machine-readable inventory of algorithms, keys, certificates, and protocols inside software or firmware (CycloneDX 1.6).",
  ],
  [
    "SBOM (Software Bill of Materials)",
    "List of software packages and versions inside a product; complements but does not replace a CBOM.",
  ],
  [
    "Crypto-Agility",
    "Ability to swap algorithms, key lengths, or certificates cleanly without major hardware or application rewrites.",
  ],
  [
    "HNDL (Harvest Now, Decrypt Later)",
    "Capturing encrypted communications today to decrypt once cryptographically relevant quantum computers mature.",
  ],
  [
    "ML-KEM (NIST FIPS 203)",
    "Module-Lattice Key Encapsulation Mechanism standardized for quantum-resistant key establishment.",
  ],
  [
    "ML-DSA (NIST FIPS 204)",
    "Module-Lattice Digital Signature Algorithm standardized for quantum-resistant authentication and signing.",
  ],
  [
    "SLH-DSA (NIST FIPS 205)",
    "Stateless Hash-Based Digital Signature Algorithm suited for long-lived trust anchors and firmware signing.",
  ],
  [
    "CWE-338 (Weak PRNG)",
    "Use of cryptographically weak pseudo-random number generators that create predictable keys or nonces.",
  ],
  [
    "EU Cyber Resilience Act (CRA)",
    "EU Regulation 2024/2847 enforcing cybersecurity, SBOM, and vulnerability obligations for products with digital elements.",
  ],
  [
    "MTU (Maximum Transmission Unit)",
    "Largest frame payload a link transmits without fragmentation (e.g., 127 B PHY frame in IEEE 802.15.4).",
  ],
];

const REFERENCES = [
  {
    id: "ref-1",
    num: "[1]",
    label: "OWASP CycloneDX 1.6 Cryptographic Bill of Materials (CBOM) Specification",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
  {
    id: "ref-2",
    num: "[2]",
    label: "NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)",
    url: "https://csrc.nist.gov/pubs/fips/203/final",
  },
  {
    id: "ref-3",
    num: "[3]",
    label: "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA)",
    url: "https://csrc.nist.gov/pubs/fips/204/final",
  },
  {
    id: "ref-4",
    num: "[4]",
    label: "NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA)",
    url: "https://csrc.nist.gov/pubs/fips/205/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "NIST IR 8547 (Initial Public Draft): Transition to Post-Quantum Cryptography Standards",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "NISTIR 8259: Foundational Cybersecurity Activities for IoT Device Manufacturers",
    url: "https://csrc.nist.gov/pubs/ir/8259/final",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "European Union Cyber Resilience Act, Regulation (EU) 2024/2847 (EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "UK NCSC: Timelines for Migration to Post-Quantum Cryptography",
    url: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "ENISA: IoT and Smart Infrastructures Cybersecurity Guidance",
    url: "https://www.enisa.europa.eu/topics/iot-and-smart-infrastructures",
  },
];

const SAMPLE_CBOM_JSON = `{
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
}`;

function Cite({ n }) {
  return (
    <a
      href={`#ref-${n}`}
      className="text-[#1262C5] hover:underline font-semibold text-[11px] align-super ml-0.5 no-underline"
      aria-label={`Jump to reference ${n}`}
    >
      [{n}]
    </a>
  );
}

function Callout({ label = "Key Takeaway", children }) {
  return (
    <div className="my-5 rounded-r-xl border-l-4 border-[#1262C5] bg-[#EAF4FC] px-5 py-4">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-1">
        {label}
      </p>
      <p className="text-[15px] leading-relaxed font-medium text-[#071B35] m-0">{children}</p>
    </div>
  );
}

function FigureCard({ caption, children }) {
  return (
    <figure className="my-6 rounded-2xl border border-[#DCE6F2] bg-white p-3.5 sm:p-5 shadow-[0_4px_18px_rgba(7,27,53,0.04)]">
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

export default function WhitepaperIotCbom() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(PAGE_URL);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Fallback ignored in non-clipboard environments
    }
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const { openDownloadModal } = useWhitepaperDownload();
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Why IoT Manufacturers Need a Cryptographic Bill of Materials (Whitepaper 002 from QuantZen)"
  )}&url=${encodeURIComponent(PAGE_URL)}`;

  return (
    <>
      <PageMeta
        path={WP.path}
        title={WP.seoTitle}
        exactTitle={true}
        description={WP.seoDescription}
        ogType="article"
        schemaType="Article"
        authorKey="researchTeam"
        datePublished={WP.publishedAt}
        dateModified={WP.updatedAt}
        headline={WP.headline}
        breadcrumbs={[
          { name: "Published Whitepapers", path: "/resources/whitepapers" },
          { name: "Whitepaper 002 · IoT CBOM", path: WP.path },
        ]}
      />

      {/* Publication Cover Hero */}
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
            <span className="text-[#13BCE5]">Whitepaper 002: IoT CBOM</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  QuantZen Knowledge Series &middot; Whitepaper 002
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
                Why IoT Manufacturers Need a Cryptographic Bill of Materials
                <span className="block mt-2.5 text-[18px] sm:text-[22px] font-medium text-[#13BCE5]">
                  Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets
                </span>
              </h1>

              <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-slate-200">
                A practical 15-page whitepaper for IoT OEMs, embedded engineers, product security
                architects, and compliance leaders explaining why SBOMs alone miss critical firmware
                cryptography and how CycloneDX 1.6 CBOMs unlock EU CRA compliance and safe PQC
                readiness.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  {WP.edition}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  {WP.readTime} &middot; 15-page publication
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={14} className="text-[#13BCE5]" />
                  Email &amp; PDF edition
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openDownloadModal(WP, "wp002_hero_download")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-6 py-3 text-[14px] font-semibold text-[#071B35] border-0 cursor-pointer shadow-sm transition-colors"
                >
                  <Download size={16} />
                  <span>Download 15-Page PDF ({WP.pdfSizeLabel})</span>
                </button>
                <button
                  type="button"
                  onClick={() => openDownloadModal(WP, "wp002_hero_email")}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 hover:bg-white/20 px-5 py-3 text-[14px] font-semibold text-white cursor-pointer transition-colors"
                >
                  <span>Email PDF Edition</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>

            {/* Cover Vector IoT CBOM Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#13BCE5]/30 bg-[#092140] p-4 shadow-lg">
                <svg
                  viewBox="0 0 680 340"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Illustration mapping connected industrial, medical, grid, automotive, and telecom hardware fleets into a CycloneDX 1.6 IoT CBOM core"
                >
                  <rect x="0" y="0" width="680" height="340" rx="12" fill="#092140" />
                  <circle cx="340" cy="165" r="118" fill="none" stroke="#1262C5" strokeWidth="1.4" strokeDasharray="6 6" />
                  <circle cx="340" cy="165" r="84" fill="none" stroke="#13BCE5" strokeWidth="1.6" opacity="0.85" />
                  <rect x="270" y="114" width="140" height="102" rx="14" fill="#0C2E59" stroke="#13BCE5" strokeWidth="2.4" />
                  <text x="340" y="146" textAnchor="middle" fill="#8DE4FA" fontSize="10.5" fontWeight="700" letterSpacing="1.6">
                    CYCLONEDX 1.6
                  </text>
                  <text x="340" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="700">
                    IoT CBOM
                  </text>
                  <text x="340" y="196" textAnchor="middle" fill="#DCE9F7" fontSize="10">
                    Keys · Algos · Certs · Buffers
                  </text>
                  <line x1="168" y1="92" x2="270" y2="140" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="168" y1="165" x2="270" y2="165" stroke="#1262C5" strokeWidth="1.8" />
                  <line x1="168" y1="238" x2="270" y2="190" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="410" y1="140" x2="512" y2="92" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="410" y1="165" x2="512" y2="165" stroke="#1262C5" strokeWidth="1.8" />
                  <line x1="410" y1="190" x2="512" y2="238" stroke="#13BCE5" strokeWidth="1.5" />
                  <rect x="22" y="74" width="146" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="95" y="96" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Industrial &amp; IIoT</text>
                  <rect x="22" y="147" width="146" height="36" rx="8" fill="#0F315D" stroke="#13BCE5" />
                  <text x="95" y="169" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Connected Medical</text>
                  <rect x="22" y="220" width="146" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="95" y="242" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Smart Grid &amp; Meters</text>
                  <rect x="512" y="74" width="146" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="585" y="96" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Automotive &amp; V2X</text>
                  <rect x="512" y="147" width="146" height="36" rx="8" fill="#0F315D" stroke="#13BCE5" />
                  <text x="585" y="169" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Telecom CPE &amp; 5G</text>
                  <rect x="512" y="220" width="146" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="585" y="242" textAnchor="middle" fill="#EAF4FC" fontSize="11.2" fontWeight="600">Secure Boot &amp; OTA</text>
                  <text x="340" y="314" textAnchor="middle" fill="#8DE4FA" fontSize="10.5" letterSpacing="2">
                    VISIBILITY &middot; EU CRA READINESS &middot; CRYPTO-AGILITY
                  </text>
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
            {/* Left Sidebar TOC & Share */}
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
                    Share Whitepaper 002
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

            {/* Right Publication Body */}
            <article className="lg:col-span-8 space-y-12 text-[16px] leading-[1.7] text-[#243247]">
              {/* Chapter 01 */}
              <section id="chapter-01" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 01 &middot; The Core Challenge
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Connected Products Live Longer Than Their Cryptography
                </h2>
                <p>
                  When an enterprise web service requires a cryptographic upgrade, operators patch
                  TLS stacks in hours. When an IoT manufacturer ships 250,000 industrial
                  controllers, medical monitors, automotive telematics modules, or smart grid
                  meters, those devices frequently remain active in the field for 10 to 20 years.
                </p>
                <p className="mt-3">
                  Every connected product manufactured in 2026 carries cryptographic commitments
                  embedded inside read-only bootloaders, microcontroller flash partitions, hardware
                  secure elements, radio firmware, and cloud onboarding certificates. Under NIST IR
                  8547, classical RSA-2048 and 256-bit ECC are targeted for deprecation after 2030
                  and disallowance after 2035<Cite n={5} />. Hardware entering production today will
                  still operate long after its built-in classical algorithms lose approval.
                </p>

                <FigureCard caption="Figure 1. Connected hardware deployed in 2026 outlives classical RSA and ECC approval windows under NIST IR 8547 and NSA CNSA 2.0.">
                  <svg viewBox="0 0 640 168" className="w-full h-auto" role="img" aria-label="Hardware lifespan versus cryptographic deprecation timeline">
                    <rect x="0" y="0" width="640" height="168" rx="8" fill="#F8FBFF" />
                    <text x="20" y="24" fill="#071B35" fontSize="10.5" fontWeight="700">Hardware Lifespan vs Cryptographic Obsolescence Window</text>
                    <line x1="150" y1="142" x2="615" y2="142" stroke="#94A3B8" strokeWidth="1.2" />
                    <text x="150" y="157" fill="#52647D" fontSize="8.8">2026</text>
                    <text x="266" y="157" fill="#52647D" fontSize="8.8">2030 (NIST Deprecate)</text>
                    <text x="415" y="157" fill="#52647D" fontSize="8.8">2035 (NIST Disallow)</text>
                    <text x="565" y="157" fill="#52647D" fontSize="8.8">2042+</text>
                    <text x="18" y="54" fill="#243247" fontSize="9.5" fontWeight="600">Smart Meters / Grid</text>
                    <rect x="150" y="40" width="445" height="20" rx="5" fill="#1262C5" />
                    <text x="372" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="600">15 to 20 Year Operational Field Lifespan</text>
                    <text x="18" y="84" fill="#243247" fontSize="9.5" fontWeight="600">Industrial / Medical</text>
                    <rect x="150" y="70" width="380" height="20" rx="5" fill="#0284C7" />
                    <text x="340" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="600">10 to 15 Year Regulated Service Life</text>
                    <text x="18" y="114" fill="#243247" fontSize="9.5" fontWeight="600">RSA-2048 / ECC P-256</text>
                    <rect x="150" y="100" width="150" height="20" rx="5" fill="#0D9488" />
                    <rect x="300" y="100" width="130" height="20" rx="5" fill="#F59E0B" />
                    <rect x="430" y="100" width="165" height="20" rx="5" fill="#DC2626" />
                    <text x="225" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="600">Current Use</text>
                    <text x="365" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="600">Deprecated</text>
                    <text x="512" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="600">Disallowed / Exposed</text>
                  </svg>
                </FigureCard>

                <Callout label="Executive Takeaway">
                  An IoT manufacturer cannot plan safe OTA migrations, verify EU CRA readiness, or
                  answer customer security questionnaires without first knowing every algorithm, key,
                  certificate, and crypto library inside every SKU.
                </Callout>
              </section>

              {/* Chapter 02 */}
              <section id="chapter-02" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 02 &middot; Attack Surface &amp; Blind Spots
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Where Cryptography Hides Inside an IoT Device
                </h2>
                <p>
                  Product teams often associate device security only with cloud TLS connections. In
                  reality, cryptographic primitives, keys, and trust anchors span five vertical
                  layers from silicon fuses to fleet cloud brokers.
                </p>
                <FigureCard caption="Figure 2. Five architectural layers where cryptographic primitives, keys, and certificates reside inside modern connected products.">
                  <svg viewBox="0 0 640 198" className="w-full h-auto" role="img" aria-label="Five vertical layers of IoT device cryptography">
                    <rect x="0" y="0" width="640" height="198" rx="8" fill="#F8FBFF" />
                    <rect x="20" y="14" width="600" height="30" rx="6" fill="#071B35" />
                    <text x="320" y="33" textAnchor="middle" fill="#13BCE5" fontSize="10" fontWeight="700">LAYER 5: CLOUD &amp; FLEET APIs (mTLS, MQTT over TLS 1.2/1.3, Provisioning PKI)</text>
                    <rect x="20" y="50" width="600" height="30" rx="6" fill="#1262C5" />
                    <text x="320" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">LAYER 4: APPLICATION FIRMWARE (C/C++/Rust/Python Crypto, AES Modes, PRNG Seeds)</text>
                    <rect x="20" y="86" width="600" height="30" rx="6" fill="#0284C7" />
                    <text x="320" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">LAYER 3: TLS &amp; CRYPTO LIBRARIES (mbedTLS, wolfSSL, OpenSSL, TinyCrypt, SDK Blobs)</text>
                    <rect x="20" y="122" width="600" height="30" rx="6" fill="#0D9488" />
                    <text x="320" y="141" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">LAYER 2: RADIO &amp; CONNECTIVITY MODULES (BLE Pairing, WPA3, eSIM, LoRaWAN AppKey)</text>
                    <rect x="20" y="158" width="600" height="30" rx="6" fill="#334155" />
                    <text x="320" y="177" textAnchor="middle" fill="#EAF4FC" fontSize="10" fontWeight="700">LAYER 1: BOOTLOADER &amp; SILICON ROOT (Secure Boot ECDSA/RSA Keys, OTP Fuses, TPM/SE)</text>
                  </svg>
                </FigureCard>
                <ul className="list-disc pl-6 space-y-2.5 text-[15px]">
                  <li><strong>Secure Boot &amp; OTA Image Signing:</strong> Asymmetric keys validate firmware updates before boot. NSA CNSA 2.0 specifically prioritizes firmware and software signing among the earliest post-quantum migration milestones<Cite n={8} />.</li>
                  <li><strong>Factory-Provisioned X.509 Identities:</strong> Pinned roots or leaf certificates with legacy SHA-1/RSA-1024 chains or unmonitored expiry dates create silent fleet outages.</li>
                  <li><strong>Connectivity Module Blobs:</strong> Pre-compiled Wi-Fi, BLE, Thread, and cellular modem binaries ship with internal TLS clients rarely visible in application package manifests.</li>
                  <li><strong>Custom C Helpers &amp; Fixed Buffers:</strong> Inline ciphers, hardcoded AES keys, weak <code>rand()</code> calls (CWE-338), and fixed <code>uint8_t sig[64]</code> buffers hide outside library manifests.</li>
                </ul>
              </section>

              {/* Chapter 03 */}
              <section id="chapter-03" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 03 &middot; Closing the Visibility Gap
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Why an SBOM Alone Is Not Enough for Manufacturers
                </h2>
                <p>
                  Software Bills of Materials (SBOMs) track installed libraries and known CVEs, but
                  listing <code>mbedTLS 3.5.2</code> or <code>OpenSSL 3.0.13</code> reveals nothing
                  about which algorithms, key lengths, cipher modes, certificates, or memory buffers
                  a firmware image actually executes<Cite n={1} />.
                </p>
                <p className="sm:hidden mt-4 mb-1.5 font-mono text-[11px] text-slate-500">
                  ← Swipe table horizontally →
                </p>
                <div className="mt-2 sm:mt-4 overflow-x-auto rounded-2xl border border-[#DCE6F2] [-webkit-overflow-scrolling:touch]">
                  <table className="w-full min-w-[580px] border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Security Question</th>
                        <th className="px-4 py-3 font-semibold">Traditional SBOM</th>
                        <th className="px-4 py-3 font-semibold">CycloneDX 1.6 CBOM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SBOM_VS_CBOM_ROWS.map(([q, sbom, cbom], idx) => (
                        <tr key={q} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FBFF]"}>
                          <td className="px-4 py-3 font-semibold text-[#071B35]">{q}</td>
                          <td className="px-4 py-3 text-[#4A5D78]">{sbom}</td>
                          <td className="px-4 py-3 text-[#071B35]">{cbom}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Callout label="Bottom Line">
                  An SBOM tells you which libraries you shipped. A CBOM tells you whether your
                  device cryptography can survive today&rsquo;s attackers, tomorrow&rsquo;s
                  regulations, and the post-quantum transition.
                </Callout>
              </section>

              {/* Chapter 04 */}
              <section id="chapter-04" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 04 &middot; The Open Standard
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  What Is a Cryptographic Bill of Materials (CBOM)?
                </h2>
                <p>
                  Standardised natively in OWASP CycloneDX 1.6 (ECMA-424), a CBOM is a
                  machine-readable inventory of algorithms, certificates, keys, protocols, and
                  cryptographic dependencies inside a firmware image or software release<Cite n={1} />.
                  Because CBOM shares the exact same CycloneDX format used for SBOM reporting, OEMs
                  extend existing compliance pipelines rather than maintaining separate spreadsheets.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-5">
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="text-[16px] font-bold text-[#071B35] m-0">1. Algorithms</h3>
                    <p className="mt-1.5 text-[14px] text-[#243247] m-0">Primitive type (KEM, signature, AEAD, hash), parameter set, padding mode, OID, execution environment, and quantum security level.</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="text-[16px] font-bold text-[#071B35] m-0">2. Certificates</h3>
                    <p className="mt-1.5 text-[14px] text-[#243247] m-0">Device identity and root CA X.509 certificates, issuers, signature algorithms, validity windows, and chain dependencies.</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="text-[16px] font-bold text-[#071B35] m-0">3. Related Crypto Material</h3>
                    <p className="mt-1.5 text-[14px] text-[#243247] m-0">Public keys, private key handles, symmetric keys, initialization vectors, and custody metadata.</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="text-[16px] font-bold text-[#071B35] m-0">4. Protocols</h3>
                    <p className="mt-1.5 text-[14px] text-[#243247] m-0">TLS 1.2/1.3, DTLS, SSH, IPsec, BLE/WPA3, and MQTT cipher suites negotiated between hardware and cloud endpoints.</p>
                  </div>
                </div>
                <p className="sm:hidden mb-1.5 font-mono text-[11px] text-slate-500">
                  ← Swipe code block horizontally →
                </p>
                <pre className="rounded-2xl bg-[#071B35] text-sky-100 p-4 sm:p-5 text-[12.5px] leading-relaxed overflow-x-auto [-webkit-overflow-scrolling:touch]">
                  <code>{SAMPLE_CBOM_JSON}</code>
                </pre>
              </section>

              {/* Chapter 05 */}
              <section id="chapter-05" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 05 &middot; Third-Party Firmware Risk
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  The Hidden Supply-Chain Blind Spot in OEM Firmware
                </h2>
                <p>
                  Connected hardware merges silicon board support packages (BSPs), RTOS kernels,
                  ODM connectivity modules, and open-source stacks. Without automated source and
                  compiled binary CBOM analysis, manufacturers inherit unreviewed legacy forks,
                  opaque modem binaries, factory provisioning drift, and silent crypto changes
                  across hardware revisions.
                </p>
                <div className="my-5 rounded-2xl border border-[#C9DDF4] bg-[#F5F9FE] p-5">
                  <span className="inline-block rounded bg-[#071B35] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white mb-2">
                    Illustrative OEM Supply-Chain Case
                  </span>
                  <p className="text-[14.5px] leading-relaxed text-[#243247] m-0">
                    An energy metering OEM prepares for a European utility tender requiring EU CRA
                    documentation and PQC migration schedules. While the OEM&rsquo;s own firmware
                    uses TLS 1.3 with ECDHE, binary CBOM scanning of the complete build exposes an
                    ODM-supplied cellular driver binary still negotiating RSA key exchange with a
                    pinned CA certificate expiring in 2028. Catching it before shipment prevents
                    costly on-site field servicing across 80,000 meters.
                  </p>
                </div>
              </section>

              {/* Chapter 06 */}
              <section id="chapter-06" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 06 &middot; Long-Term Exposure
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Harvest Now, Decrypt Later and Long-Lived Field Fleets
                </h2>
                <p>
                  Under Mosca&rsquo;s theorem, if data confidentiality shelf-life (X) plus fleet
                  migration time (Y) exceeds the time until cryptographically relevant quantum
                  computers mature (Z), risk begins immediately. Medical monitors, industrial SCADA
                  gateways, connected vehicles, and telecom CPE routers all fall squarely inside
                  this exposure window.
                </p>
                <FigureCard caption="Figure 3. Harvest Now, Decrypt Later (HNDL) and Mosca's risk equation applied to long-lived IoT and OT hardware fleets.">
                  <svg viewBox="0 0 640 165" className="w-full h-auto" role="img" aria-label="Harvest Now Decrypt Later timeline for IoT field fleets">
                    <rect x="0" y="0" width="640" height="165" rx="8" fill="#F8FBFF" />
                    <rect x="18" y="34" width="142" height="84" rx="8" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.5" />
                    <text x="89" y="57" textAnchor="middle" fill="#1262C5" fontSize="8.5" fontWeight="700">TODAY (2026)</text>
                    <text x="89" y="75" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="700">Field Fleet Active</text>
                    <text x="89" y="92" textAnchor="middle" fill="#243247" fontSize="8.6">Devices transmit encrypted</text>
                    <text x="89" y="105" textAnchor="middle" fill="#243247" fontSize="8.6">telemetry via RSA / ECC</text>
                    <line x1="162" y1="76" x2="184" y2="76" stroke="#1262C5" strokeWidth="2" />
                    <rect x="186" y="34" width="142" height="84" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
                    <text x="257" y="57" textAnchor="middle" fill="#C2410C" fontSize="8.5" fontWeight="700">INTERCEPTION</text>
                    <text x="257" y="75" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="700">Harvest &amp; Archive</text>
                    <text x="257" y="92" textAnchor="middle" fill="#243247" fontSize="8.6">Encrypted traffic &amp; OTA</text>
                    <text x="257" y="105" textAnchor="middle" fill="#243247" fontSize="8.6">streams stored passively</text>
                    <line x1="330" y1="76" x2="352" y2="76" stroke="#EA580C" strokeWidth="2" />
                    <rect x="354" y="34" width="132" height="84" rx="8" fill="#071B35" />
                    <text x="420" y="57" textAnchor="middle" fill="#13BCE5" fontSize="8.5" fontWeight="700">YEARS LATER</text>
                    <text x="420" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">CRQC Maturity</text>
                    <text x="420" y="92" textAnchor="middle" fill="#DCE9F7" fontSize="8.6">Shor&apos;s algorithm breaks</text>
                    <text x="420" y="105" textAnchor="middle" fill="#DCE9F7" fontSize="8.6">captured RSA/ECC keys</text>
                    <line x1="488" y1="76" x2="510" y2="76" stroke="#DC2626" strokeWidth="2" />
                    <rect x="512" y="34" width="110" height="84" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
                    <text x="567" y="57" textAnchor="middle" fill="#B91C1C" fontSize="8.5" fontWeight="700">IMPACT</text>
                    <text x="567" y="75" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="700">Retroactive Leak</text>
                    <text x="567" y="92" textAnchor="middle" fill="#243247" fontSize="8.4">Clinical, grid &amp;</text>
                    <text x="567" y="105" textAnchor="middle" fill="#243247" fontSize="8.4">IP data exposed</text>
                    <text x="320" y="145" textAnchor="middle" fill="#1262C5" fontSize="9.2" fontWeight="700">Mosca Risk Rule: If Data Shelf-Life (X) + Fleet Migration Time (Y) &gt; Quantum Horizon (Z), risk starts NOW.</text>
                  </svg>
                </FigureCard>
              </section>

              {/* Chapter 07 */}
              <section id="chapter-07" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 07 &middot; Embedded Engineering Physics
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  The Physics of PQC on Constrained Devices: Buffers, Flash, RAM, and MTU
                </h2>
                <p>
                  NIST standardized ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205) to
                  run on ordinary CPUs without quantum hardware<Cite n={2} /><Cite n={3} /><Cite n={4} />.
                  For embedded OEMs, the primary migration friction is byte size: PQC keys,
                  ciphertexts, and signatures are 10x to 50x larger than ECC P-256, impacting
                  fixed-size C buffers, SRAM stack frames, flash partitions, and 128-byte
                  LoRaWAN/802.15.4 network frames.
                </p>
                <FigureCard caption="Figure 4. Exact key, ciphertext, and signature byte sizes comparing classical ECC/RSA with NIST FIPS 203, 204, and 205 standards.">
                  <svg viewBox="0 0 640 176" className="w-full h-auto" role="img" aria-label="Byte footprint comparison of ECC, RSA, ML-KEM, ML-DSA, and SLH-DSA">
                    <rect x="0" y="0" width="640" height="176" rx="8" fill="#F8FBFF" />
                    <text x="18" y="22" fill="#071B35" fontSize="10.2" fontWeight="700">Public Key + Signature / Ciphertext Footprint (Bytes)</text>
                    <text x="18" y="49" fill="#243247" fontSize="9" fontWeight="600">ECC P-256 (ECDSA)</text>
                    <rect x="175" y="37" width="16" height="16" rx="3" fill="#0D9488" />
                    <text x="198" y="49" fill="#071B35" fontSize="8.6">64 B pubkey + 64 B sig = 128 B total</text>
                    <text x="18" y="76" fill="#243247" fontSize="9" fontWeight="600">RSA-2048</text>
                    <rect x="175" y="64" width="42" height="16" rx="3" fill="#64748B" />
                    <text x="224" y="76" fill="#071B35" fontSize="8.6">256 B pubkey + 256 B sig = 512 B total</text>
                    <text x="18" y="103" fill="#243247" fontSize="9" fontWeight="600">ML-KEM-768 (FIPS 203)</text>
                    <rect x="175" y="91" width="180" height="16" rx="3" fill="#1262C5" />
                    <text x="362" y="103" fill="#071B35" fontSize="8.6">1,184 B pubkey + 1,088 B ciphertext = 2,272 B</text>
                    <text x="18" y="130" fill="#243247" fontSize="9" fontWeight="600">ML-DSA-65 (FIPS 204)</text>
                    <rect x="175" y="118" width="286" height="16" rx="3" fill="#4F46E5" />
                    <text x="468" y="130" fill="#071B35" fontSize="8.6">1,952 B pubkey + 3,309 B sig = 5,261 B</text>
                    <text x="18" y="157" fill="#243247" fontSize="9" fontWeight="600">SLH-DSA-128s (FIPS 205)</text>
                    <rect x="175" y="145" width="340" height="16" rx="3" fill="#071B35" />
                    <text x="522" y="157" fill="#071B35" fontSize="8.6">32 B pubkey + 7,856 B sig = 7,888 B</text>
                  </svg>
                </FigureCard>
              </section>

              {/* Chapter 08 */}
              <section id="chapter-08" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 08 &middot; Compliance &amp; Market Access
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Regulatory Mandates Driving IoT Cryptographic Visibility
                </h2>
                <p>
                  Governments across the EU, US, UK, and India are tying connected-product market
                  access directly to verifiable software inventories, vulnerability disclosure, and
                  post-quantum transition planning<Cite n={6} /><Cite n={7} /><Cite n={9} /><Cite n={10} />.
                </p>
                <div className="space-y-3 my-5">
                  {MANDATES.map((m) => (
                    <div
                      key={m.name}
                      className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5"
                    >
                      <div className="sm:w-[34%] shrink-0">
                        <p className="font-bold text-[15px] text-[#071B35] m-0">{m.name}</p>
                        <p className="font-mono text-[11.5px] font-semibold text-[#1262C5] mt-0.5 m-0">
                          {m.region}
                        </p>
                      </div>
                      <p className="text-[14px] leading-relaxed text-[#243247] m-0 sm:w-[66%]">
                        {m.impact}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 09 */}
              <section id="chapter-09" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 09 &middot; Avoiding Costly Field Incidents
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Real-World Failure Modes Without a Device CBOM
                </h2>
                <p>
                  Even before quantum computers arrive, lacking a firmware CBOM exposes OEMs to
                  immediate operational incidents: silent certificate expiration outages that strand
                  fleets offline, hardcoded factory keys extracted from flash dumps, predictable
                  keys generated by weak CWE-338 PRNGs, and bricked OTA signature rollovers.
                </p>
                <Callout label="Immediate ROI">
                  A CBOM prevents today&rsquo;s fleet outages and supply-chain security findings
                  while laying the exact engineering foundation required for post-quantum migration.
                </Callout>
              </section>

              {/* Chapter 10 */}
              <section id="chapter-10" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 10 &middot; Engineering Implementation
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How Manufacturers Build and Maintain a Firmware CBOM
                </h2>
                <p>
                  Manual spreadsheets decay with every SDK update. High-assurance manufacturers
                  generate signed CycloneDX 1.6 CBOMs automatically inside private CI/CD build
                  runners on every firmware release candidate.
                </p>
                <FigureCard caption="Figure 5. Automated five-stage firmware CBOM generation pipeline combining source AST analysis, compiled binary inspection, and CI policy gates.">
                  <svg viewBox="0 0 640 164" className="w-full h-auto" role="img" aria-label="Five-stage firmware CBOM generation pipeline">
                    <rect x="0" y="0" width="640" height="164" rx="8" fill="#F8FBFF" />
                    <rect x="14" y="26" width="114" height="106" rx="8" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="71" y="48" textAnchor="middle" fill="#1262C5" fontSize="8.4" fontWeight="700">1. SOURCE AST</text>
                    <text x="71" y="68" textAnchor="middle" fill="#071B35" fontSize="9.6" fontWeight="700">Firmware Code</text>
                    <text x="71" y="85" textAnchor="middle" fill="#243247" fontSize="8.2">C/C++, Rust, Go,</text>
                    <text x="71" y="98" textAnchor="middle" fill="#243247" fontSize="8.2">Python, JS/Java</text>
                    <text x="71" y="114" textAnchor="middle" fill="#1262C5" fontSize="7.8">Buffers + CWE-338</text>
                    <line x1="128" y1="79" x2="144" y2="79" stroke="#1262C5" strokeWidth="2" />
                    <rect x="144" y="26" width="114" height="106" rx="8" fill="#EAF4FC" stroke="#0284C7" strokeWidth="1.4" />
                    <text x="201" y="48" textAnchor="middle" fill="#0284C7" fontSize="8.4" fontWeight="700">2. BINARY SCAN</text>
                    <text x="201" y="68" textAnchor="middle" fill="#071B35" fontSize="9.6" fontWeight="700">Compiled Images</text>
                    <text x="201" y="85" textAnchor="middle" fill="#243247" fontSize="8.2">ELF, vendor SDKs,</text>
                    <text x="201" y="98" textAnchor="middle" fill="#243247" fontSize="8.2">radio blobs, OIDs,</text>
                    <text x="201" y="114" textAnchor="middle" fill="#0284C7" fontSize="7.8">embedded X.509</text>
                    <line x1="258" y1="79" x2="274" y2="79" stroke="#0284C7" strokeWidth="2" />
                    <rect x="274" y="26" width="118" height="106" rx="8" fill="#1262C5" />
                    <text x="333" y="48" textAnchor="middle" fill="#A8D8FF" fontSize="8.4" fontWeight="700">3. MERGE &amp; SCORE</text>
                    <text x="333" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="700">CycloneDX 1.6</text>
                    <text x="333" y="85" textAnchor="middle" fill="#EAF4FC" fontSize="8.2">Unified SKU CBOM,</text>
                    <text x="333" y="98" textAnchor="middle" fill="#EAF4FC" fontSize="8.2">agility &amp; quantum</text>
                    <text x="333" y="114" textAnchor="middle" fill="#8DE4FA" fontSize="7.8">risk prioritization</text>
                    <line x1="392" y1="79" x2="408" y2="79" stroke="#13BCE5" strokeWidth="2" />
                    <rect x="408" y="26" width="102" height="106" rx="8" fill="#071B35" />
                    <text x="459" y="48" textAnchor="middle" fill="#13BCE5" fontSize="8.4" fontWeight="700">4. CI/CD GATE</text>
                    <text x="459" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="700">Release Policy</text>
                    <text x="459" y="85" textAnchor="middle" fill="#DCE9F7" fontSize="8.2">Block weak algos,</text>
                    <text x="459" y="98" textAnchor="middle" fill="#DCE9F7" fontSize="8.2">hardcoded keys &amp;</text>
                    <text x="459" y="114" textAnchor="middle" fill="#8DE4FA" fontSize="7.8">expiring certs</text>
                    <line x1="510" y1="79" x2="526" y2="79" stroke="#0D9488" strokeWidth="2" />
                    <rect x="526" y="26" width="100" height="106" rx="8" fill="#ECFDF5" stroke="#0D9488" strokeWidth="1.4" />
                    <text x="576" y="48" textAnchor="middle" fill="#047857" fontSize="8.4" fontWeight="700">5. FLEET LEDGER</text>
                    <text x="576" y="68" textAnchor="middle" fill="#071B35" fontSize="9.6" fontWeight="700">Signed Proof</text>
                    <text x="576" y="85" textAnchor="middle" fill="#243247" fontSize="8.2">Versioned CBOM</text>
                    <text x="576" y="98" textAnchor="middle" fill="#243247" fontSize="8.2">archive per SKU</text>
                    <text x="576" y="114" textAnchor="middle" fill="#047857" fontSize="7.8">CRA &amp; Buyer Ready</text>
                  </svg>
                </FigureCard>
              </section>

              {/* Chapter 11 */}
              <section id="chapter-11" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 11 &middot; From Discovery to Resilience
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  From Visibility to Crypto-Agile Product Architecture
                </h2>
                <p>
                  Once a CBOM exposes cryptographic debt per SKU, embedded engineering teams build
                  long-term resilience using four practical patterns: abstracting cryptographic
                  calls behind a clean provider API, designing dual-slot agile secure bootloaders
                  with larger verification buffers, offloading hybrid PQC TLS to edge gateways for
                  legacy Class-1 sensors, and validating every upgrade inside isolated test
                  sandboxes prior to OTA rollout.
                </p>
              </section>

              {/* Chapter 12 */}
              <section id="chapter-12" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 12 &middot; Clarity Over Hype
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Common Myths and Practical Facts for IoT Teams
                </h2>
                <div className="space-y-3.5">
                  {MYTHS_AND_FACTS.map((item) => (
                    <div key={item.num} className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-5 rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/50 p-4">
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-rose-700 m-0">
                          Myth {item.num}
                        </p>
                        <p className="mt-1 text-[14px] font-semibold text-[#071B35] leading-snug m-0">
                          {item.myth}
                        </p>
                      </div>
                      <div className="md:col-span-7 rounded-xl border border-sky-200 border-l-4 border-l-[#1262C5] bg-[#F4FAFF] p-4">
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#1262C5] m-0">
                          Practical Fact {item.num}
                        </p>
                        <p className="mt-1 text-[14px] font-semibold text-[#071B35] leading-snug m-0">
                          {item.factTitle}
                        </p>
                        <p className="mt-1 text-[13.5px] text-[#243247] leading-relaxed m-0">
                          {item.factBody}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 13 */}
              <section id="chapter-13" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 13 &middot; Private-Perimeter Readiness
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen&trade; Supports Connected Hardware Manufacturers
                </h2>
                <p>
                  <strong>QuantZen&trade;</strong>, developed by{" "}
                  <strong>QuantNexus Technology Private Limited</strong> in Bengaluru, India, brings
                  automated 6-language AST and offline ELF/PE/Mach-O binary CycloneDX 1.6 CBOM
                  discovery, fixed-buffer overflow scoring (<code>/cbom/agility</code>), hardcoded
                  key and CWE-338 PRNG detection, fail-closed <code>bubblewrap</code> sandbox PQC
                  migration testing, and SHA-256 audit chains inside your private or air-gapped
                  perimeter. Deep RTOS and silicon-level profiling (RAM/flash budgets, 128-byte MTU
                  modeling, and NIST SP 800-90B entropy validation) develop progressively alongside
                  scoped OEM partner pilots.
                </p>

                <div className="my-5 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#071B35] mb-3 inline-flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#1262C5]" />
                    Verified Corporate Credentials &amp; Management System Scope
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-patent.png" alt="Indian Patent Application No. 202641078837 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">Patent App. 202641078837</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-iso9001.png" alt="ISO 9001:2015 Certificate No. E20260852167 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">ISO 9001:2015 (E20260852167)</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-iso27001.png" alt="ISO/IEC 27001:2022 Certificate No. ECI/2608/4684 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">ISO/IEC 27001:2022 (ECI/2608/4684)</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-dpiit.png" alt="DPIIT Startup Recognition Certificate No. DIPP285619 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">DPIIT Startup (DIPP285619)</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-[#52647D]">
                    ISO 9001:2015 and ISO/IEC 27001:2022 certifications cover QuantNexus Technology
                    Private Limited&rsquo;s organisational quality and information security
                    management systems and do not represent product security certification of
                    QuantZen software.
                  </p>
                </div>
              </section>

              {/* Glossary & References */}
              <section id="glossary" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 14 &middot; Reference Guide
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Glossary &amp; Primary Verified References
                </h2>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                  Plain-English IoT &amp; CBOM Glossary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {GLOSSARY.map(([term, defn]) => (
                    <div
                      key={term}
                      className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-3.5 text-[13.5px] leading-relaxed"
                    >
                      <strong className="text-[#071B35]">{term}:</strong> {defn}
                    </div>
                  ))}
                </div>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                  Primary Verified Sources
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

                <div className="mt-7 rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5 text-[13.5px] leading-relaxed text-[#243247]">
                  <p>
                    <strong>Publication:</strong> QuantZen Knowledge Series · Whitepaper 002:{" "}
                    <em>Why IoT Manufacturers Need a Cryptographic Bill of Materials</em> ({WP.edition}) &middot;
                    Authored by <strong>QuantNexus Technology Private Limited Research Team</strong>
                  </p>
                  <p className="mt-2 text-[#52647D]">
                    <strong>Educational Disclaimer:</strong> This whitepaper is provided for
                    general educational and engineering planning purposes. It does not constitute
                    legal, regulatory, or organisation-specific compliance advice.
                  </p>
                </div>

                {/* Cross-links to Hub, Whitepaper 001, and Tools */}
                <div className="mt-8 rounded-2xl border border-[#DCE6F2] bg-[#EAF4FC] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Continue Reading &amp; Interactive Engineering Tools
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      to="/resources/whitepapers"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      All Published Whitepapers <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/resources/whitepapers/understanding-post-quantum-cryptography"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 001: The Quantum Era <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/tools/cbom-explorer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Inspect Sample CycloneDX CBOM <ArrowRight size={13} />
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
                eyebrow="QuantZen™ for IoT & Embedded OEMs"
                heading="Ready to generate your first firmware CycloneDX CBOM?"
                body="Download the complete 15-page PDF edition or schedule a private-perimeter CBOM evaluation with our Bengaluru cryptography engineering team."
                ctaLabel="Request OEM CBOM Briefing →"
              />
            </article>
          </div>
        </Wrap>
      </Section>
      </WhitepaperContentGate>
    </>
  );
}
