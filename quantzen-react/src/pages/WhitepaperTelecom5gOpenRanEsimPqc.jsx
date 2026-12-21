import { Link } from "react-router-dom";
import {
  Download,
  Lock,
  BookOpen,
  Clock,
  Calendar,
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

const WP = WHITEPAPERS.find((w) => w.number === "014");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Telecom Lifecycles & Quantum Risk" },
  { id: "threat-model", num: "02", label: "Telecom & 5G Adversary Model" },
  { id: "protocol-sizing", num: "03", label: "NIST PQC Telecom Sizing" },
  { id: "sba-sepp-roaming", num: "04", label: "5G SBA mTLS & SEPP N32" },
  { id: "suci-esim-sgp32", num: "05", label: "SUCI Privacy & GSMA SGP.32" },
  { id: "open-ran-mec", num: "06", label: "Open RAN & Fronthaul Latency" },
  { id: "asn1-buffer-agility", num: "07", label: "3GPP ASN.1 Buffer Agility" },
  { id: "custody-entropy", num: "08", label: "VNF Custody, CWE-338 & Telco Cloud" },
  { id: "unified-telco-cbom", num: "09", label: "Unified AST, Binary & eBPF CBOM" },
  { id: "sandbox-simulation", num: "10", label: "Bubblewrap & OpenSSL 3.5+ Tests" },
  { id: "mosca-qiskit-waves", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Red Agent, Audit & Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "5G SBA (NRF / AUSF / UDM)",
    "Classical ECDHE/ECDSA mTLS and NF OAuth2 tokens expose core signaling to retroactive key recovery and token forgery.",
    "Enforce hybrid X25519MLKEM768 TLS 1.3 and ML-DSA-65 NF signing verified via eBPF libssl probes.",
  ],
  [
    "SUPI / SUCI Identity",
    "Captured over-the-air ECIES Profile A/B SUCI frames can be decrypted later to reveal permanent subscriber IMSIs.",
    "Inventory home-network SUCI key usage across core CNFs and route hybrid ML-KEM-768 concealment waves.",
  ],
  [
    "SEPP N32 Roaming",
    "Cross-border IPX transit exposes N32-c TLS and N32-f JOSE signaling payloads to state-level traffic harvesting.",
    "Upgrade SEPP edges to X25519MLKEM768 + ML-DSA JOSE and widen proxy headers via /cbom/agility.",
  ],
  [
    "O-RAN E2 / O1 / F1 Links",
    "Disaggregated multi-vendor RIC, CU, and DU stacks ship compiled .so crypto libs with hardcoded keys or CWE-338 PRNGs.",
    "Run offline binary CBOMs + /cbom/provenance audits without disrupting real-time fronthaul cells.",
  ],
  [
    "GSMA SGP.32 eSIM",
    "Forged SM-DP+ / eIM ECC signatures or weak OTA session entropy allow malicious carrier profile injection.",
    "Audit provisioning servers via 6-language AST, anchor SLH-DSA roots, and verify Open Gateway APIs.",
  ],
];

const SIZING_ROWS = [
  [
    "X25519 / ECDSA P-256",
    "32 B / 65 B",
    "32 B / 64 B",
    "Hybrid Only: Shor-vulnerable alone; pair in X25519MLKEM768 or legacy SIM fallback bridges.",
  ],
  [
    "ML-KEM-768 (FIPS 203)",
    "1,184 B",
    "1,088 B CT",
    "Core Default: Fits 5G SBA HTTP/2, SEPP N32-c, Open RAN O1/E2, and SUCI paging with framing tuning.",
  ],
  [
    "ML-KEM-1024 (FIPS 203)",
    "1,568 B",
    "1,568 B CT",
    "CNSA 2.0 Core: Recommended for sovereign backbone trunks, lawful-intercept vaults, and KMS DEKs.",
  ],
  [
    "ML-DSA-65 (FIPS 204)",
    "1,952 B",
    "3,309 B sig",
    "NF & eIM Signer: Primary cert and token signer for 5G NRF/SCP, SEPP N32-f JOSE, and SGP.32 SM-DP+ servers.",
  ],
  [
    "SLH-DSA (FIPS 205)",
    "32 to 64 B",
    "7.8 to 49.8 KB",
    "Offline Roots: Ideal for 15-year operator root CAs, eUICC CI roots, and baseband firmware anchors.",
  ],
];

const SBA_ROWS = [
  [
    "NRF & SCP Service Mesh",
    "ECDSA P-256 NF certificates and ES256 OAuth2 access tokens break under future CRQC forgery.",
    "Enable X25519MLKEM768 mTLS via Envoy/OpenSSL 3.5+ and dual-issuer ML-DSA-65 / COSE tokens.",
  ],
  [
    "N32-c Control Handshake",
    "Inter-PLMN IPX proxies inspect or terminate legacy TLS 1.2 without PQC negotiation support.",
    "Enforce end-to-end X25519MLKEM768 TLS 1.3 between home and visited SEPPs via eBPF libssl verification.",
  ],
  [
    "N32-f JOSE Protection",
    "JWE/JWS JSON patches carry roaming auth vectors with 8 KB HTTP header limits on ingress proxies.",
    "Move to ML-DSA-65 JWS signing (or opaque key-ID headers), raising SEPP proxy buffers to >=32 KB.",
  ],
  [
    "GSMA Open Gateway APIs",
    "External CAMARA APIs (SIM Swap, Number Verify, QoD) rely on classical TLS ALBs and static OAuth keys.",
    "Verify AWS/cloud edge listeners via read-only 11-service discovery and monitor with Red Agent.",
  ],
];

const AGILITY_ROWS = [
  [
    "C/C++ 3GPP ASN.1 & NGAP",
    "uint8_t cert_buf[1024] or fixed 2 KB Diameter / GTP-C security payload structs.",
    "Aborts AMF/SMF peer registration on PQC cert chains; refactor to dynamic buffers >=32 KB via /cbom/agility.",
  ],
  [
    "Go / Rust 5G SBA Proxies",
    "Fixed 4 KB TLS ClientHello read buffers or make([]byte, 2048) JWS verifiers.",
    "Drops X25519MLKEM768 handshakes and N32-f JOSE signatures; raise read limits to >=16 KB and test in sandbox.",
  ],
  [
    "Java / Kotlin OSS & SM-DP+",
    "ByteBuffer.allocate(1024) or VARCHAR(2048) subscriber cert DB columns.",
    "Throws BufferOverflowException or SQL truncation during eSIM profile signing; migrate to BYTEA/BLOB.",
  ],
  [
    "SEPP & Open Gateway NGINX",
    "Default 8 KB large_client_header_buffers on ingress mTLS / CAMARA gateways.",
    "Returns HTTP 431/400 on forwarded ML-DSA client certs or OAuth2 tokens; raise caps to >=32 KB.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build a Multi-Plane Telco CBOM",
    "Inventory 6-language 5G NF code, .so/.dll/.jar vendor CNFs, and AWS Telco metadata.",
  ],
  [
    "2. Probe Live Core TLS Passively",
    "Deploy opt-in Linux eBPF libssl uprobes on SBA, SEPP, and MEC UPF hosts without dropping frames.",
  ],
  [
    "3. Protect SEPP N32 Roaming First",
    "Upgrade inter-PLMN N32-c TLS to X25519MLKEM768 and N32-f JOSE signing to ML-DSA-65.",
  ],
  [
    "4. Plan Hybrid SUCI Concealment",
    "Prepare UDM SIDF pipelines and future UE/USIM profiles for ML-KEM-768 SUCI protection.",
  ],
  [
    "5. Right-Size SGP.32 eSIM Flows",
    "Keep constrained OTA payloads symmetric while anchoring SM-DP+ / CI roots to ML-DSA or LMS.",
  ],
  [
    "6. Preserve O-RAN Fronthaul Speed",
    "Keep 100-250 us eCPRI CUS-plane loops symmetric while upgrading O1/E2/M-plane to PQC.",
  ],
  [
    "7. Widen Fixed 3GPP ASN.1 Buffers",
    "Run /cbom/agility to expand 1-4 KB NGAP, Diameter, and SEPP proxy buffers to >=32 KB.",
  ],
  [
    "8. Purge Hardcoded Keys & CWE-338",
    "Use /cbom/provenance to remove embedded OPc/TLS secrets and weak PRNGs in CNFs/basebands.",
  ],
  [
    "9. Verify in Bubblewrap First",
    "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 patches via /code-simulate before canary cutovers.",
  ],
  [
    "10. Seal SHA-256 Audit Receipts",
    "Probe Open Gateway APIs with Red Agent and export GSMA, CRA, CNSA 2.0, and DPDP proof.",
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
    label: "GSMA PQ.11: Post-Quantum Cryptography Guidelines for Telecom Networks & Use Cases",
    url: "https://www.gsma.com/security/resources/post-quantum-telco-network-taskforce/",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "GSMA SGP.32: eSIM IoT Technical Specification & Remote Provisioning Architecture",
    url: "https://www.gsma.com/solutions-and-impact/technologies/esim/esim-for-iot/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "3GPP TS 33.501: Security Architecture and Procedures for 5G System (SBA, SUCI & N32)",
    url: "https://www.3gpp.org/specifications-technologies/specifications-by-series",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "O-RAN Alliance Security Work Group (WG11): Open RAN Security Specifications",
    url: "https://www.o-ran.org/specifications",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator",
    url: "https://cwe.mitre.org/data/definitions/338.html",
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
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-11",
    num: "[11]",
    label: "Regulation (EU) 2024/2847 (Cyber Resilience Act) & Directive (EU) 2022/2555 (NIS2)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-12",
    num: "[12]",
    label: "Gidney & Ekera (2021): How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits",
    url: "https://quantum-journal.org/papers/q-2021-04-15-433/",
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

export default function WhitepaperTelecom5gOpenRanEsimPqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp014_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security: 5G SBA mTLS, SUCI Privacy, GSMA SGP.32 & ASN.1 Buffer Agility (QuantZen Whitepaper 014)"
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
          { name: "Whitepaper 014 · Telecom, 5G Core, Open RAN & eSIM PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 014: Telecom, 5G Core, Open RAN &amp; eSIM PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 014
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  5G Service-Based Architecture mTLS, SUCI Quantum-Safe Subscriber Privacy, GSMA
                  SGP.32 eSIM Sizing, Fixed ASN.1 Buffer Agility, and Sovereign Carrier Resilience
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for telecom security architects, 5G core
                and Open RAN leads, eSIM vendors, and carrier CISOs migrating SBA mTLS, SUCI
                privacy, SEPP N32 roaming, and SGP.32 provisioning to NIST PQC without dropping
                calls or overflowing ASN.1 buffers.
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
                  onClick={() => trackDownload("hero_unlock")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-6 py-3 text-[14px] font-semibold text-[#071B35] border-0 cursor-pointer shadow-sm transition-colors"
                >
                  <Lock size={16} />
                  <span>Unlock Full WhitePaper</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#13BCE5]/35 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                <img
                  src="/QuantZen_Whitepaper_014_Cover.png"
                  alt="QuantZen Whitepaper 014 cover illustrating Verify, Route, and Prove post-quantum telecom, 5G core SBA, SEPP N32, SUCI privacy, Open RAN, and GSMA SGP.32 eSIM security architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">5G SBA &middot; Open RAN &middot; eSIM</span>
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
                    Why Telecom Core Networks &amp; Subscriber Identities Require Quantum-Safe Modernization
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    Telecom networks combine cloud-native 5G Core microservices with hundreds of
                    millions of field SIMs, eUICCs, and basebands staying in circulation for 10 to
                    15 years. While symmetric 5G radio ciphers (256-bit NEA/NIA) resist Grover&apos;s
                    algorithm, asymmetric 5G SBA mTLS, ECIES SUCI subscriber concealment, SEPP N32
                    roaming, and SGP.32 eSIM provisioning rely directly on ECC and RSA primitives
                    vulnerable to Shor&apos;s algorithm.
                  </div>
                  <p className="mb-4">
                    Applying Mosca&apos;s inequality (<code className="font-mono text-[13px]">X + Y &gt; Z</code>)
                    to carrier infrastructure highlights three acute pressures: long-lived
                    home-network root keys and cellular IoT eUICCs (10 to 15 years) plus
                    multi-vendor CNF/VNF and roaming partner migration windows (3 to 6 years)
                    already press against binding regulatory cutoffs led by NSA CNSA 2.0 (2027), EU
                    CRA (Dec 11, 2027), and NIST IR 8547 (2030/2031).
                  </p>
                  <p>
                    Blindly swapping PQC keys into 3GPP and GSMA stacks breaks live networks:
                    multi-kilobyte ML-KEM and ML-DSA payloads overflow fixed 1 to 4 KB ASN.1, HTTP/2
                    header, and UICC APDU buffers, while naive PQC additions on sub-millisecond Open
                    RAN fronthaul loops violate strict latency budgets.
                  </p>
                </section>

                {/* 02 Threat Model */}
                <section id="threat-model" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; SUPI/SUCI HNDL, SEPP Roaming &amp; Baseband Spoofing
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Telecom Adversary Model: SUPI/SUCI HNDL, SEPP Roaming &amp; Baseband Spoofing
                  </h2>
                  <DiagramFrame caption="Figure 1.2: Telecom HNDL and trust-forgery path mapped to QuantZen Verify, Route, and Prove safeguards.">
                    <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Telecom quantum threat flow">
                      <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                      <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">1. RF &amp; Fiber Capture</text>
                      <text x="87" y="55" textAnchor="middle" fontSize="7.9" fill="#5A3908">Recorded SUCI air traffic,</text>
                      <text x="87" y="67" textAnchor="middle" fontSize="7.9" fill="#5A3908">SEPP N32 &amp; O-RAN links</text>
                      <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                      <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="266" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. Static SIM &amp; Core Keys</text>
                      <text x="266" y="55" textAnchor="middle" fontSize="7.9" fill="#243247">ECIES home-network keys,</text>
                      <text x="266" y="67" textAnchor="middle" fontSize="7.9" fill="#243247">ECC SBA roots &amp; CWE-338</text>
                      <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                      <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                      <text x="445" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">3. CRQC Key Recovery</text>
                      <text x="445" y="55" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">Shor breaks Curve25519</text>
                      <text x="445" y="67" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">SUCI &amp; SBA/eSIM anchors</text>
                      <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                      <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35" />
                      <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">4. Carrier Breach</text>
                      <text x="608" y="55" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Retroactive SUPI tracking,</text>
                      <text x="608" y="67" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">forged eSIM &amp; NF tokens</text>
                      <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="340" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#0E6942">QuantZen Sovereign Telecom Defense-in-Depth Controls</text>
                      <text x="108" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Multi-Plane CBOM</text>
                      <text x="108" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AST + CNF Bins + eBPF</text>
                      <text x="270" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Buffer &amp; Secret Gate</text>
                      <text x="270" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">/cbom/agility + /cbom/provenance</text>
                      <text x="440" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Hybrid SBA &amp; SUCI</text>
                      <text x="440" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">ML-KEM + ML-DSA-65 Route</text>
                      <text x="592" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Continuous Proof</text>
                      <text x="592" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Bubblewrap + SHA-256 Chain</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Telecom Surface</th>
                          <th className="p-3 font-semibold">Quantum &amp; Cryptographic Exposure</th>
                          <th className="p-3 font-semibold">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
                        </tr>
                      </thead>
                      <tbody>
                        {THREAT_ROWS.map(([plane, fail, ctrl]) => (
                          <tr key={plane} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{plane}</td>
                            <td className="p-3">{fail}</td>
                            <td className="p-3">{ctrl}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 03 Protocol Sizing */}
                <section id="protocol-sizing" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 02 &middot; NIST FIPS 203, 204 &amp; 205 Footprint Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    NIST FIPS 203/204/205 Sizing Across 3GPP 5G &amp; Constrained Radio Links
                  </h2>
                  <p className="mb-5">
                    Inside fiber-backed 5G cores and SEPP edges, <code className="font-mono text-[13px]">X25519MLKEM768</code>{" "}
                    adds roughly 2.3 KB to TLS 1.3 handshakes and <code className="font-mono text-[13px]">ML-DSA-65</code>{" "}
                    chains add 10 to 14 KB. By contrast, over-the-air RRC/NAS messages and ISO 7816-4
                    UICC APDUs require segmented key-IDs and symmetric bulk links.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">NIST PQC Primitive</th>
                          <th className="p-3 font-semibold">Public Key</th>
                          <th className="p-3 font-semibold">CT / Signature</th>
                          <th className="p-3 font-semibold">3GPP 5G, Open RAN &amp; eSIM Deployment Profile</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZING_ROWS.map(([prim, pk, sig, note]) => (
                          <tr key={prim} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{prim}</td>
                            <td className="p-3 font-mono text-[12.5px]">{pk}</td>
                            <td className="p-3 font-mono text-[12.5px]">{sig}</td>
                            <td className="p-3">{note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 04 5G SBA & SEPP N32 */}
                <section id="sba-sepp-roaming" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; Cloud-Native 5G Core Signaling
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    5G Service-Based Architecture (SBA) mTLS &amp; Inter-PLMN SEPP N32 Roaming
                  </h2>
                  <DiagramFrame caption="Figure 1.3: End-to-end 5G SBA hybrid mTLS, ML-DSA NF OAuth2 tokens, and inter-PLMN SEPP N32 roaming architecture.">
                    <svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5G SBA and SEPP N32 PQC architecture">
                      <rect x="0" y="0" width="680" height="174" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="172" height="138" rx="9" fill="#071B35" />
                      <text x="100" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Home PLMN 5G SBA</text>
                      <rect x="28" y="54" width="144" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="100" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">NRF / AUSF / UDM</text>
                      <text x="100" y="83" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">X25519MLKEM768 mTLS</text>
                      <rect x="28" y="102" width="144" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                      <text x="100" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">NF OAuth2 &amp; SCP Mesh</text>
                      <text x="100" y="132" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">ML-DSA-65 / COSE Tokens</text>
                      <line x1="186" y1="68" x2="226" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="226,64 234,68 226,72" fill="#1262C5" />
                      <line x1="234" y1="118" x2="194" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="194,114 186,118 194,122" fill="#0E6942" />
                      <rect x="234" y="18" width="212" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="340" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">N32 Inter-PLMN SEPP Edge</text>
                      <rect x="248" y="52" width="184" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="69" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">N32-c TLS + N32-f JOSE</text>
                      <text x="340" y="82" textAnchor="middle" fontSize="7.4" fill="#354760">ML-KEM-768 + &gt;=32 KB Header Cap</text>
                      <rect x="248" y="102" width="184" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="119" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">UPF &amp; SEPP Wire Telemetry</text>
                      <text x="340" y="132" textAnchor="middle" fontSize="7.4" fill="#354760">Linux eBPF libssl + Red Agent</text>
                      <line x1="446" y1="68" x2="486" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="486,64 494,68 486,72" fill="#1262C5" />
                      <line x1="494" y1="118" x2="454" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="454,114 446,118 454,122" fill="#0E6942" />
                      <rect x="494" y="18" width="172" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="580" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Visited / Open Gateway</text>
                      <rect x="508" y="54" width="144" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="580" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Partner SEPP &amp; IPX</text>
                      <text x="580" y="83" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Dual-Root ML-DSA / ECDSA</text>
                      <rect x="508" y="102" width="144" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="580" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">GSMA Open Gateway</text>
                      <text x="580" y="132" textAnchor="middle" fontSize="7.4" fill="#4A5D78">CAMARA API + SHA-256 Proof</text>
                    </svg>
                  </DiagramFrame>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">5G Core / Roaming Link</th>
                          <th className="p-3 font-semibold">Classical Bottleneck &amp; Risk</th>
                          <th className="p-3 font-semibold">Post-Quantum Migration Pattern</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SBA_ROWS.map(([link, risk, pat]) => (
                          <tr key={link} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{link}</td>
                            <td className="p-3">{risk}</td>
                            <td className="p-3">{pat}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 05 SUCI & GSMA SGP.32 */}
                <section id="suci-esim-sgp32" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; Subscriber Privacy &amp; Constrained Provisioning
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Subscriber Privacy (SUPI/SUCI) &amp; GSMA SGP.32 eSIM Provisioning Agility
                  </h2>
                  <p className="mb-4">
                    Two telecom domains directly tie long-lived hardware roots to subscriber
                    identity: <strong>SUCI</strong> concealment in 5G UE/USIMs, and{" "}
                    <strong>GSMA SGP.32</strong> Remote SIM Provisioning for massive cellular IoT
                    eUICCs. While 256-bit symmetric Milenage AKA remains Grover-resistant, ECIES
                    Profile A/B SUCI frames require hybrid{" "}
                    <code className="font-mono text-[13px]">ML-KEM-768</code> migration paths, and
                    SM-DP+ / eIM servers require <code className="font-mono text-[13px]">ML-DSA-65</code>{" "}
                    or stateful LMS root anchors without overflowing 128-byte NB-IoT MTUs or
                    255-byte UICC APDUs.
                  </p>
                </section>

                {/* 06 Open RAN & Fronthaul Latency */}
                <section id="open-ran-mec" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 05 &middot; Disaggregated Radio Access Security
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Open RAN (O-RAN) Disaggregation, Edge MEC &amp; Deterministic Fronthaul Latency
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Symmetric Fronthaul vs. PQC Control Plane
                      </h3>
                      <p className="text-[14px]">
                        Keep 100-to-250 microsecond eCPRI CUS-plane fronthaul loops on hardware L2
                        MACsec (<code className="font-mono text-[12.5px]">AES-256-GCM</code>) while
                        upgrading M-plane NETCONF/TLS (<code className="font-mono text-[12.5px]">X25519MLKEM768</code>),
                        F1/E1 IPsec (<code className="font-mono text-[12.5px]">RFC 9370</code>), and
                        O1/E2 RIC mTLS (<code className="font-mono text-[12.5px]">ML-DSA-65</code>).
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Multi-Vendor Binary &amp; MEC Visibility
                      </h3>
                      <p className="text-[14px]">
                        Inspect proprietary <code className="font-mono text-[12.5px]">.so/.dll</code>{" "}
                        baseband and xApp binaries offline without vendor source code, and monitor
                        live MEC UPF TLS handshakes via passive Linux eBPF{" "}
                        <code className="font-mono text-[12.5px]">libssl</code> uprobes.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 07 ASN.1 Fixed-Buffer Agility */}
                <section id="asn1-buffer-agility" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 06 &middot; QuantZen /cbom/agility Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Telecom Protocol &amp; 3GPP ASN.1 Fixed-Buffer Agility (
                    <code className="font-mono text-[22px]">/cbom/agility</code>)
                  </h2>
                  <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>3GPP ASN.1 &amp; SEPP Header Truncation Trap:</strong> Fixed{" "}
                      <code className="font-mono text-[12.5px]">uint8_t nf_cert_buf[1024]</code> and
                      8 KB SEPP <code className="font-mono text-[12.5px]">large_client_header_buffers</code>{" "}
                      silently drop 8 to 14 KB <code className="font-mono text-[12.5px]">ML-DSA-65</code>{" "}
                      certificate chains and N32-f JOSE tokens. Widen buffers to &gt;=32 KB via{" "}
                      <code className="font-mono text-[12.5px]">/cbom/agility</code>.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Telecom Code Layer</th>
                          <th className="p-3 font-semibold">Fixed-Buffer Pattern Detected</th>
                          <th className="p-3 font-semibold">Operational Failure &amp; Remediation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {AGILITY_ROWS.map(([comp, trap, fix]) => (
                          <tr key={comp} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{comp}</td>
                            <td className="p-3 font-mono text-[12.5px]">{trap}</td>
                            <td className="p-3">{fix}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 08 Key Custody, CWE-338 & AWS Telco Cloud */}
                <section id="custody-entropy" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 07 &middot; QuantZen /cbom/provenance &amp; AWS Telco Discovery
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Baseband, VNF &amp; Telco Cloud Key Custody and Entropy (
                    <code className="font-mono text-[22px]">/cbom/provenance</code>)
                  </h2>
                  <p className="mb-4">
                    QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                    classifies private key custody (<code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>,
                    PEM, Helm configs vs. Cloud KMS/HSM handles) without printing raw secret material
                    and catches <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs in
                    baseband daemons and SM-DP+ servers. Read-only 11-service AWS discovery (
                    <code className="font-mono text-[13px]">KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager</code>)
                    audits telco cloud posture without ever calling{" "}
                    <code className="font-mono text-[13px]">GetSecretValue</code>.
                  </p>
                </section>

                {/* 09 Unified Telecom CBOM */}
                <section id="unified-telco-cbom" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 08 &middot; Eliminating Multi-Vendor Blind Spots
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Unified Telecom CBOM: AST, Vendor CNF Binaries, AWS &amp; eBPF Telemetry
                  </h2>
                  <DiagramFrame caption="Figure 1.4: Unified Telecom CBOM uniting 6-language AST, offline CNF binaries, 11-service AWS discovery, and eBPF libssl wire probes.">
                    <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified Telecom CBOM pipeline">
                      <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + CNF Binaries</text>
                      <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">Go/C++ 5G NFs, .so/.dll/.jar</text>
                      <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                      <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">KMS, ACM-PCA, CloudHSM, ALB, IAM</text>
                      <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                      <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                      <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">SBA proxies, SEPP &amp; UPF edges</text>
                      <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                      <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                      <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35" />
                      <text x="357" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">QuantZen Telco Asset Graph</text>
                      <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="357" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Sovereign Core Execution</text>
                      <text x="357" y="82" textAnchor="middle" fontSize="7.1" fill="#9BD9F2">Zero packet loss on radio links</text>
                      <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5" />
                      <text x="357" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                      <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                      <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="577" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Prioritization</text>
                      <text x="577" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Hardcoded OPc / NF Keys</text>
                      <text x="577" y="81" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed 1-4 KB ASN.1 Buffers</text>
                      <text x="577" y="97" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. CWE-338 Baseband Nonces</text>
                      <text x="577" y="113" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. SUCI &amp; SEPP Migration Waves</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 10 Bubblewrap & OpenSSL 3.5+ */}
                <section id="sandbox-simulation" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 09 &middot; Zero-Outage Canary Readiness
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Zero-Outage Telecom Patch Verification with OpenSSL 3.5+ &amp; Bubblewrap
                  </h2>
                  <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened 32 KB telecom buffers prior to canary rollout.">
                    <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for telecom PQC verification">
                      <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="87" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. CNF / SEPP Diff</text>
                      <text x="87" y="63" textAnchor="middle" fontSize="7.9" fill="#354760">Stage X25519MLKEM768,</text>
                      <text x="87" y="76" textAnchor="middle" fontSize="7.9" fill="#354760">32 KB JOSE/ASN.1 buffers</text>
                      <text x="87" y="89" textAnchor="middle" fontSize="7.9" fill="#354760">&amp; CSPRNG nonce patches</text>
                      <text x="87" y="118" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                      <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                      <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                      <text x="266" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                      <text x="266" y="63" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                      <text x="266" y="76" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                      <text x="266" y="89" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">zero live carrier traffic</text>
                      <text x="266" y="118" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                      <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                      <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="446" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Crypto Parity Test</text>
                      <text x="446" y="63" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                      <text x="446" y="76" textAnchor="middle" fontSize="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
                      <text x="446" y="89" textAnchor="middle" fontSize="7.9" fill="#243247">plus roaming fallback</text>
                      <text x="446" y="118" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                      <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="542,74 550,78 542,82" fill="#0E6942" />
                      <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="608" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Canary Cutover</text>
                      <text x="608" y="63" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                      <text x="608" y="76" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                      <text x="608" y="89" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                      <text x="608" y="118" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Call Drops</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 11 Mosca & Qiskit */}
                <section id="mosca-qiskit-waves" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 10 &middot; Quantitative Carrier Prioritization
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Prioritizing Carrier &amp; RAN Rollouts with Mosca X+Y&gt;Z &amp; IBM Qiskit
                  </h2>
                  <p>
                    Wave 1 targets SEPP N32 roaming trunks, SUCI home-network keys, SGP.32 SM-DP+
                    signing roots, and <code className="font-mono text-[13px]">CWE-338</code> or
                    hardcoded OPc/TLS flaws. Wave 2 upgrades 5G SBA NRF/AUSF mTLS meshes, O-RAN
                    O1/E2/F1 gateways, and AWS Telco KMS/ACM-PCA hierarchies, backed by IBM Qiskit{" "}
                    <code className="font-mono text-[13px]">StatevectorSampler</code> and
                    Gidney-Ekera resource modeling while separating CRQC forecasts from binding
                    regulatory deadlines.
                  </p>
                </section>

                {/* 12 Audit & Mandates */}
                <section id="audit-mandates" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 11 &middot; Continuous API Verification &amp; Telecom Compliance
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Continuous Open Gateway Red-Agent Verification, Audit Chains &amp; Mandates
                  </h2>
                  <p>
                    QuantZen&apos;s 24/7 SSRF-safe Autonomous Red Agent continuously verifies
                    authorized telecom edge and GSMA Open Gateway endpoints under strict RFC
                    1918/metadata SSRF guards, anchoring CycloneDX 1.6 telecom CBOMs, AWS Telco
                    custody maps, eBPF wire snapshots, and OpenSSL 3.5+ sandbox proofs into a
                    SHA-256 hash chain aligned with GSMA PQ.11/PQ.14, 3GPP TS 33.501, EU CRA (Dec 11,
                    2027), EU NIS2, NSA CNSA 2.0, NIST IR 8547, India DoT/CERT-In/DPDP Rules (May
                    13, 2027), UK TSA/NCSC, and the UAE Encryption Policy.
                  </p>
                </section>

                {/* 13 QuantZen Approach */}
                <section id="quantzen-approach" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Operationalizes Post-Quantum Telecom &amp; 5G Security
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                        Available Today (Production Software Platform)
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Multi-Plane Telecom CBOM:</strong> CycloneDX 1.6 CBOMs across
                          6-language 5G NF/API code,{" "}
                          <span className="font-mono">.so/.dll/.exe/.jar</span> vendor CNF binaries,
                          and 11 AWS Telco/KMS services (zero{" "}
                          <span className="font-mono">get_secret_value</span> calls).
                        </li>
                        <li>
                          <strong>3GPP Buffer, Custody &amp; Bubblewrap:</strong>{" "}
                          <span className="font-mono">/cbom/agility</span> fixed ASN.1/HTTP2 buffer
                          checks, <span className="font-mono">/cbom/provenance</span> hardcoded key +{" "}
                          <span className="font-mono">CWE-338</span> detection, and{" "}
                          <span className="font-mono">/code-simulate</span> OpenSSL 3.5+ tests.
                        </li>
                        <li>
                          <strong>eBPF Wire Probe, Red Agent &amp; Audit Chain:</strong> Passive
                          Linux <span className="font-mono">libssl</span> telemetry, 24/7 SSRF-safe
                          Red Agent probing, Qiskit modeling, and SHA-256 receipts.
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                        Planned 2027+ Telecom &amp; Embedded Extensions
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Partner-Gated eSIM &amp; Baseband Sizing (2027+):</strong> Scoped{" "}
                          <span className="font-mono">Device Route v1</span> RAM/flash/APDU/128B-MTU
                          profiling for constrained cellular IoT modules and eUICCs.
                        </li>
                        <li>
                          <strong>SEPP N32 &amp; O-RAN Proxy Blueprints (2027+):</strong>{" "}
                          Pre-validated hybrid <span className="font-mono">X25519MLKEM768</span> /{" "}
                          <span className="font-mono">ML-DSA-65</span> N32-f JOSE and O-RAN O1/E2
                          gateway reference configurations.
                        </li>
                        <li>
                          <strong>Vendor Attestation &amp; SI Workbench (2028+):</strong>{" "}
                          Multi-operator supplier portal verifying third-party CNF/VNF and eSIM
                          vendor CBOMs prior to core deployment.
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
                    10-Step Telecom, 5G &amp; eSIM PQC Security Checklist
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
                        to="/whitepapers/post-quantum-ot-ics-critical-infrastructure-security"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 013: OT, ICS &amp; Critical Infrastructure PQC{" "}
                        <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/crypto-agility-key-provenance"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Crypto-Agility &amp; Key Provenance <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/pqc-migration-verification"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Sandboxed PQC Verification <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </section>

                <CtaBand
                  eyebrow="QuantZen™ Telecom & 5G Core Briefing"
                  heading="Ready to protect 5G SBA, SUCI subscriber privacy, Open RAN, and eSIM infrastructure?"
                  body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for CNF/binary CBOM discovery, 3GPP ASN.1 fixed-buffer audits, and sandboxed OpenSSL 3.5+ verification."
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
