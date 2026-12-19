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

const WP = WHITEPAPERS.find((w) => w.number === "013");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "OT Lifecycles & Quantum Risk" },
  { id: "threat-model", num: "02", label: "OT & ICS Adversary Model" },
  { id: "protocol-sizing", num: "03", label: "NIST PQC Protocol Sizing" },
  { id: "opc-ua-brokers", num: "04", label: "OPC UA & Broker Agility" },
  { id: "purdue-proxies", num: "05", label: "IEC 62351, DNP3 & Purdue Proxies" },
  { id: "dmz-historians", num: "06", label: "Air-Gapped DMZ & Historians" },
  { id: "plc-buffer-agility", num: "07", label: "PLC/HMI Fixed-Buffer Agility" },
  { id: "vendor-custody", num: "08", label: "Vendor Custody, CWE-338 & IIoT" },
  { id: "unified-ot-cbom", num: "09", label: "Unified AST, Binary & eBPF CBOM" },
  { id: "sandbox-simulation", num: "10", label: "Bubblewrap & OpenSSL 3.5+ Tests" },
  { id: "mosca-qiskit-waves", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Red Agent, Audit & Global Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "WAN SCADA & Grid Trunks",
    "Pure ECDHE/RSA TLS and IPsec links allow passive capture of grid topology, relay settings, and process formulas.",
    "Enforce hybrid X25519MLKEM768 TLS 1.3 and RFC 9370 ML-KEM VPNs at Level 3.5 DMZ gateways.",
  ],
  [
    "OPC UA & IEC 62351 Brokers",
    "20-year RSA-2048 X.509 device certs and Basic256Sha256 policies break under Shor's algorithm.",
    "Stage dual-root ML-DSA CA hierarchies and widen OPC UA ASN.1 cert buffers via /cbom/agility.",
  ],
  [
    "PLC / RTU Firmware Updates",
    "Forged RSA/ECDSA firmware signatures or stale vendor root keys permit malicious ladder-logic loading.",
    "Inventory signing toolchains via offline binary CBOMs and anchor offline SLH-DSA verification roots.",
  ],
  [
    "DMZ Jump Hosts & HMIs",
    "Classical SSH jump tunnels and hardcoded vendor DB/SCADA passwords expose plant engineering consoles.",
    "Enforce mlkem768x25519-sha256 SSH and detect hardcoded secrets / CWE-338 via /cbom/provenance.",
  ],
  [
    "Cloud IIoT Historians",
    "Shadow AWS IoT/S3 telemetry pipelines rely on classical TLS 1.2 ALBs and non-rotating KMS keys.",
    "Run read-only 11-service AWS discovery (zero GetSecretValue calls) and upgrade edge listeners.",
  ],
];

const SIZING_ROWS = [
  [
    "ECDSA P-256 / RSA-2048",
    "65 B / 256 B",
    "64 B / 256 B",
    "Retire Alone: Vulnerable to Shor; keep only inside Level 0-2 bridges or hybrid profiles.",
  ],
  [
    "ML-KEM-768 (FIPS 203)",
    "1,184 B",
    "1,088 B",
    "Default KEX: Powers X25519MLKEM768 TLS 1.3 for OPC UA, IEC 62351, and DMZ historians.",
  ],
  [
    "ML-KEM-1024 (FIPS 203)",
    "1,568 B",
    "1,568 B",
    "CNSA 2.0 Grid: High-assurance national grid trunks, defense OT, and long-term backup DEK wrapping.",
  ],
  [
    "ML-DSA-65 (FIPS 204)",
    "1,952 B",
    "3,309 B",
    "Gateway Certs: Primary X.509 signer for OPC UA brokers, substation gateways, and SCADA servers.",
  ],
  [
    "SLH-DSA (FIPS 205)",
    "32 to 64 B",
    "7.8 to 49.8 KB",
    "Offline Roots: Ideal for 25-year plant root CAs and PLC/RTU firmware release anchors, not live frames.",
  ],
];

const OPCUA_ROWS = [
  [
    "SecureChannel Asymmetric",
    "RSA-OAEP key wrapping and RSA-PKCS#1 v1.5 / PSS signatures in OpenSecureChannel.",
    "Transition to hybrid ML-KEM-768 key establishment and ML-DSA channel auth or TLS 1.3 transport.",
  ],
  [
    "Chunk & Buffer Limits",
    "Default 8 KB or 64 KB MaxMessageSize / SendBufferSize on embedded PLC servers.",
    "Multi-KB PQC certs and chains overflow 8 KB chunk limits; audit SDK buffers via /cbom/agility.",
  ],
  [
    "GDS & Trust Lists",
    "Global Discovery Server (GDS) pushes 2 KB trust lists with manual HMI thumbprint approvals.",
    "Size GDS repositories and PLC NVRAM trust stores for 3x to 5x larger CRLs and ML-DSA cert bundles.",
  ],
  [
    "PubSub Broker Security",
    "OPC UA PubSub over MQTT/AMQP relying on classical TLS 1.2 brokers and static UADP keys.",
    "Terminate X25519MLKEM768 TLS 1.3 at the MQTT/AMQP broker and rotate symmetric UADP group keys frequently.",
  ],
];

const AGILITY_ROWS = [
  [
    "C/C++ OPC UA & IEC 62351",
    "uint8_t cert_buf[2048] or fixed 4 KB TLS BIO buffers in gateway daemons.",
    "Drops substation TLS handshakes during cert verification; widen buffers to >=16 KB via /cbom/agility.",
  ],
  [
    "Java / Kotlin SCADA HMIs",
    "ByteBuffer.allocate(1024) or fixed DB VARCHAR(2048) cert columns.",
    "Throws BufferOverflowException on PQC cert ingestion; switch to dynamic buffers / BLOB storage.",
  ],
  [
    "Vendor DLL / SO Plugins",
    "Statically compiled legacy OpenSSL 1.0.2/1.1.1 shared libraries inside HMI suites.",
    "Lacks ML-KEM/ML-DSA OIDs completely; flag via QuantZen offline binary inspection before upgrade.",
  ],
  [
    "DMZ Reverse Proxies",
    "Default 8 KB header and 16 KB TLS record caps on historian API gateways.",
    "Rejects PQC client-cert mTLS headers with HTTP 431/400; raise limits to >=32 KB and validate in sandbox.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build an Air-Gapped OT CBOM",
    "Inventory 6-language SCADA/HMI code, .so/.dll/.exe vendor binaries, and AWS IIoT metadata.",
  ],
  [
    "2. Ban Active PLC Scanning",
    "Use passive Linux DMZ eBPF libssl probes and offline binary inspection instead of live PLC polling.",
  ],
  [
    "3. Harden Level 3.5 DMZ Links",
    "Enable OpenSSH mlkem768x25519-sha256 and TLS 1.3 X25519MLKEM768 on jump hosts and historians.",
  ],
  [
    "4. Deploy Purdue PQC Proxies",
    "Wrap legacy Level 0-2 PLCs and IEC 62351/OPC UA links behind Level 3 hybrid ML-KEM/ML-DSA gateways.",
  ],
  [
    "5. Widen Fixed Protocol Buffers",
    "Run /cbom/agility to expand 512-4,096 B ASN.1, OPC UA, and proxy header buffers to >=16 KB.",
  ],
  [
    "6. Preserve Symmetric Fast Loops",
    "Keep sub-4 ms IEC 61850 GOOSE/SV and DNP3 serial links symmetric while upgrading KEX at IP gateways.",
  ],
  [
    "7. Purge Hardcoded Vendor Keys",
    "Use /cbom/provenance to eliminate embedded credentials, default PEMs, and static HMI passwords.",
  ],
  [
    "8. Eliminate CWE-338 PRNGs",
    "Replace predictable rand()/random() session nonces in gateways and web HMIs with CSPRNGs.",
  ],
  [
    "9. Verify in Bubblewrap First",
    "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 patches via /code-simulate before scheduled turnarounds.",
  ],
  [
    "10. Seal SHA-256 Compliance Proof",
    "Probe DMZ edges with SSRF-safe Red Agent and archive hash-chained IEC 62443 / CRA receipts.",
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
    label: "NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security",
    url: "https://csrc.nist.gov/pubs/sp/800/82/r3/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "OPC Foundation: OPC Unified Architecture (IEC 62541) Security Specifications",
    url: "https://reference.opcfoundation.org/Core/Part2/v105/docs/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "IEC 62351 Power Systems Management and Associated Information Exchange Data & Communications Security",
    url: "https://webstore.iec.ch/en/publication/6912",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator",
    url: "https://cwe.mitre.org/data/definitions/338.html",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "Regulation (EU) 2024/2847 (Cyber Resilience Act) & Directive (EU) 2022/2555 (NIS2)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-11",
    num: "[11]",
    label: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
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

export default function WhitepaperOtIcsCriticalInfrastructurePqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp013_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum OT, ICS, and Critical Infrastructure Security: IEC 62443 Purdue-Zone Defense, OPC UA, IEC 62351 & PLC Buffer Agility (QuantZen Whitepaper 013)"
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
          { name: "Whitepaper 013 · OT, ICS & Critical Infrastructure PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 013: OT, ICS &amp; Critical Infrastructure PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 013
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum OT, ICS, and Critical Infrastructure Security
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  IEC 62443 Purdue-Zone Defense, OPC UA and IEC 62351 Modernization, Fixed PLC
                  Buffer Agility, Air-Gapped Telemetry, and Long-Lifecycle Grid Resilience
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for OT/ICS security architects, SCADA and
                substation leads, and critical infrastructure CISOs modernizing 15-to-30-year
                industrial assets to NIST PQC without halting physical operations, overflowing PLC
                buffers, or exposing air-gapped plant data.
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
                  src="/QuantZen_Whitepaper_013_Cover.png"
                  alt="QuantZen Whitepaper 013 cover illustrating Verify, Route, and Prove post-quantum OT, ICS, IEC 62443 Purdue-zone, OPC UA, IEC 62351, and air-gapped critical infrastructure architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">IEC 62443 &middot; OPC UA &middot; Air-Gap</span>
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
                    Why Operational Technology Outlives Classical Cryptography
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    Enterprise cloud services rotate certificates weekly and rebuild containers
                    daily. Critical infrastructure does not. Substations, pipeline telemetry RTUs,
                    manufacturing cells, and water SCADA systems commissioned in 2026 will still
                    execute physical control loops well past 2040, far beyond NIST IR 8547 and NSA
                    CNSA 2.0 deprecation cutoffs for RSA and ECC.
                  </div>
                  <p className="mb-4">
                    Applying Mosca&apos;s inequality (<code className="font-mono text-[13px]">X + Y &gt; Z</code>)
                    to industrial control systems makes the urgency clear: an asset&apos;s
                    cryptographic shelf-life and physical deployment span (15 to 25 years) plus
                    multi-year OT outage-window migration time (3 to 7 years across scheduled
                    maintenance turnarounds) already exceeds the regulatory transition window.
                  </p>
                  <p>
                    Achieving quantum-safe critical infrastructure requires air-gapped discovery
                    without active PLC polling, Purdue-zone proxy containment at Level 3/3.5,
                    fixed-buffer agility checks (<code className="font-mono text-[13px]">/cbom/agility</code>),
                    and fail-closed <code className="font-mono text-[13px]">bubblewrap</code> sandbox
                    testing prior to any maintenance window.
                  </p>
                </section>

                {/* 02 Threat Model */}
                <section id="threat-model" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; Telemetry HNDL, Forged Control Commands &amp; Safety Risk
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    OT Adversary Model: Telemetry HNDL, Forged Control Commands &amp; Safety Risk
                  </h2>
                  <DiagramFrame caption="Figure 1.2: Industrial telemetry HNDL and future command/firmware forgery path mapped to QuantZen Verify, Route, and Prove controls.">
                    <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OT and ICS quantum threat flow">
                      <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                      <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">1. Grid Telemetry Capture</text>
                      <text x="87" y="55" textAnchor="middle" fontSize="7.9" fill="#5A3908">Recorded SCADA WAN,</text>
                      <text x="87" y="67" textAnchor="middle" fontSize="7.9" fill="#5A3908">OPC UA &amp; historian links</text>
                      <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                      <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="266" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. 20-Yr Static Trust Roots</text>
                      <text x="266" y="55" textAnchor="middle" fontSize="7.9" fill="#243247">Substation RSA-2048 certs,</text>
                      <text x="266" y="67" textAnchor="middle" fontSize="7.9" fill="#243247">PLC OTA signing &amp; CWE-338</text>
                      <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                      <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                      <text x="445" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">3. CRQC Command Forgery</text>
                      <text x="445" y="55" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">Shor breaks RSA/ECDSA</text>
                      <text x="445" y="67" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">control &amp; firmware anchors</text>
                      <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                      <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35" />
                      <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">4. Physical Disruption</text>
                      <text x="608" y="55" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Spoofed breaker trips,</text>
                      <text x="608" y="67" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">rogue PLC ladder updates</text>
                      <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="340" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#0E6942">QuantZen Air-Gapped OT / ICS Defense-in-Depth Controls</text>
                      <text x="108" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Offline OT CBOM</text>
                      <text x="108" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AST + Vendor Binaries + eBPF</text>
                      <text x="270" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Buffer &amp; Secret Gate</text>
                      <text x="270" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">/cbom/agility + /cbom/provenance</text>
                      <text x="440" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Purdue Zone Proxies</text>
                      <text x="440" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Wrap Legacy PLCs Safely</text>
                      <text x="592" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Verifiable Proof</text>
                      <text x="592" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Bubblewrap + SHA-256 Chain</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">OT / ICS Plane</th>
                          <th className="p-3 font-semibold">Classical Failure &amp; Quantum Exposure</th>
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
                    NIST FIPS 203/204/205 Sizing Across Industrial Control &amp; Grid Protocols
                  </h2>
                  <p className="mb-5">
                    Industrial protocols prioritize bounded deterministic framing and tight cyclic
                    latency. Once a gateway establishes an <code className="font-mono text-[13px]">AES-256-GCM</code>{" "}
                    session key via <code className="font-mono text-[13px]">ML-KEM</code>, cyclic
                    operational frames preserve sub-4 ms timing without asymmetric bloat.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">NIST PQC Primitive</th>
                          <th className="p-3 font-semibold">Public Key</th>
                          <th className="p-3 font-semibold">Sig / Ciphertext</th>
                          <th className="p-3 font-semibold">OT / ICS Protocol Fit &amp; Engineering Impact</th>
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

                {/* 04 OPC UA & Broker Agility */}
                <section id="opc-ua-brokers" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; Industrial Interoperability &amp; Broker Agility
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    OPC UA Security Policies, Certificate Sizing &amp; Broker Migration
                  </h2>
                  <p className="mb-5">
                    OPC UA (<code className="font-mono text-[13px]">IEC 62541</code>) connects smart
                    manufacturing cells and SCADA servers using X.509 Application Instance
                    Certificates. Expanding certs from ~1.1 KB to ~6 KB+ under{" "}
                    <code className="font-mono text-[13px]">ML-DSA-65</code> overflows fixed 8 KB
                    chunk limits unless SDK buffers and GDS trust stores are widened upfront.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">OPC UA Layer</th>
                          <th className="p-3 font-semibold">Classical Assumption (RSA-2048 / ECC)</th>
                          <th className="p-3 font-semibold">Post-Quantum Constraint &amp; Agile Design</th>
                        </tr>
                      </thead>
                      <tbody>
                        {OPCUA_ROWS.map(([layer, cls, pq]) => (
                          <tr key={layer} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{layer}</td>
                            <td className="p-3">{cls}</td>
                            <td className="p-3">{pq}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 05 IEC 62351, DNP3 & Purdue Proxies */}
                <section id="purdue-proxies" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; Substation, Grid &amp; Fieldbus Containment
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    IEC 62351 Substation Security, DNP3 SAv6 &amp; Purdue-Zone PQC Proxies
                  </h2>
                  <DiagramFrame caption="Figure 1.3: IEC 62443 Purdue-Zone PQC proxy pattern terminating hybrid ML-KEM and ML-DSA at Level 3/3.5 conduits without halting Level 0-2 PLCs.">
                    <svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Purdue-Zone PQC proxy architecture">
                      <rect x="0" y="0" width="680" height="174" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35" />
                      <text x="94" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Purdue L0-L2 Cell Zone</text>
                      <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="94" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">Legacy PLCs &amp; IEDs</text>
                      <text x="94" y="83" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Modbus / IEC 61850 / DNP3</text>
                      <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                      <text x="94" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">Deterministic Local LAN</text>
                      <text x="94" y="132" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Sub-4 ms protection loops</text>
                      <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="220,64 228,68 220,72" fill="#1262C5" />
                      <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="182,114 174,118 182,122" fill="#0E6942" />
                      <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="340" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Purdue L3 / L3.5 PQC Conduit</text>
                      <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="69" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">IEC 62351 &amp; OPC UA PQC Proxy</text>
                      <text x="340" y="82" textAnchor="middle" fontSize="7.4" fill="#354760">X25519MLKEM768 + ML-DSA-65</text>
                      <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="119" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">DMZ Jump Host &amp; Diode Buffer</text>
                      <text x="340" y="132" textAnchor="middle" fontSize="7.4" fill="#354760">mlkem768x25519 SSH + eBPF Probe</text>
                      <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="498,64 506,68 498,72" fill="#1262C5" />
                      <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="460,114 452,118 460,122" fill="#0E6942" />
                      <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="586" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Purdue L4-L5 Enterprise</text>
                      <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Control Center &amp; SOC</text>
                      <text x="586" y="83" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Offline SLH-DSA Root CA</text>
                      <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Cloud IIoT &amp; KMS Vault</text>
                      <text x="586" y="132" textAnchor="middle" fontSize="7.4" fill="#4A5D78">ML-KEM-1024 Telemetry Wrap</text>
                    </svg>
                  </DiagramFrame>
                  <p>
                    Purdue Level 3/3.5 PQC proxies terminate hybrid{" "}
                    <code className="font-mono text-[13px]">X25519MLKEM768</code> and{" "}
                    <code className="font-mono text-[13px]">ML-DSA-65</code> across wide-area
                    substation (IEC 62351-3) and DNP3 IP trunks immediately while keeping sub-4 ms
                    IEC 61850 GOOSE/SV and serial last-mile frames symmetric and deterministic.
                  </p>
                </section>

                {/* 06 Air-Gapped DMZ & Historians */}
                <section id="dmz-historians" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 05 &middot; IEC 62443 Level 3.5 Perimeter Architecture
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Air-Gapped OT-IT DMZs, Historians &amp; Engineering Workstation Hardening
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        DMZ Jump Hosts &amp; Data Diodes
                      </h3>
                      <p className="text-[14px]">
                        Upgrade Level 3.5 SSH bastions to{" "}
                        <code className="font-mono text-[12.5px]">mlkem768x25519-sha256</code> and
                        pair unidirectional data diodes with{" "}
                        <code className="font-mono text-[12.5px]">ML-DSA</code> signed manifest
                        digests and <code className="font-mono text-[12.5px]">ML-KEM-1024</code>{" "}
                        historian archive envelopes.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        100% Local Air-Gapped Execution
                      </h3>
                      <p className="text-[14px]">
                        QuantZen operates locally inside air-gapped DMZ enclaves so SCADA code,
                        engineering workstation <code className="font-mono text-[12.5px]">.dll/.exe</code>{" "}
                        binaries, and substation CBOMs never leave plant custody.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 07 PLC/HMI Fixed-Buffer Agility */}
                <section id="plc-buffer-agility" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 06 &middot; QuantZen /cbom/agility Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    PLC, RTU &amp; HMI Fixed-Buffer Agility (
                    <code className="font-mono text-[22px]">/cbom/agility</code>)
                  </h2>
                  <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>Substation &amp; OPC UA Buffer Truncation Trap:</strong> Fixed{" "}
                      <code className="font-mono text-[12.5px]">uint8_t der_cert[2048]</code> and
                      1 KB <code className="font-mono text-[12.5px]">ByteBuffer</code> allocations in
                      SCADA HMIs and OT gateways silently fail on 6 KB+{" "}
                      <code className="font-mono text-[12.5px]">ML-DSA-65</code> certificate chains.
                      Widen buffers to &gt;=16 KB via <code className="font-mono text-[12.5px]">/cbom/agility</code>.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">OT Software / Protocol</th>
                          <th className="p-3 font-semibold">Fixed-Size Trap in Production</th>
                          <th className="p-3 font-semibold">PQC Failure Mode &amp; Required Fix</th>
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

                {/* 08 Vendor Custody, CWE-338 & AWS IIoT */}
                <section id="vendor-custody" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 07 &middot; QuantZen /cbom/provenance &amp; AWS IIoT Discovery
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Hardcoded Vendor Credentials, <code className="font-mono text-[22px]">CWE-338</code>{" "}
                    &amp; IIoT Custody (<code className="font-mono text-[22px]">/cbom/provenance</code>)
                  </h2>
                  <p className="mb-4">
                    QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                    classifies private keys and vendor credentials (
                    <code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>, PEM, env
                    configs vs. Cloud KMS/HSM handles) without printing raw secret material and
                    eliminates <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs
                    generating predictable OPC UA or web-HMI session nonces. For cloud-connected
                    historians, read-only 11-service AWS discovery (
                    <code className="font-mono text-[13px]">KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager</code>)
                    maps key posture without ever calling{" "}
                    <code className="font-mono text-[13px]">GetSecretValue</code>.
                  </p>
                </section>

                {/* 09 Unified OT CBOM */}
                <section id="unified-ot-cbom" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 08 &middot; Eliminating Blind Spots Across Plant &amp; DMZ Stacks
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Unified OT/ICS CBOM: AST, Vendor Binaries, AWS IIoT &amp; eBPF Telemetry
                  </h2>
                  <DiagramFrame caption="Figure 1.4: Unified OT/ICS CBOM correlating 6-language AST, offline vendor binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.">
                    <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified OT CBOM pipeline">
                      <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
                      <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">SCADA, HMI, .so/.dll/.exe drivers</text>
                      <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                      <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">KMS, ACM-PCA, CloudHSM, S3, RDS</text>
                      <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                      <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                      <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">OT historians, gateways &amp; jump hosts</text>
                      <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                      <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                      <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35" />
                      <text x="357" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">QuantZen OT Asset Graph</text>
                      <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="357" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Air-Gapped Perimeter Run</text>
                      <text x="357" y="82" textAnchor="middle" fontSize="7.1" fill="#9BD9F2">Zero production PLC polling</text>
                      <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5" />
                      <text x="357" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                      <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                      <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="577" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Prioritization</text>
                      <text x="577" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Hardcoded Vendor Keys</text>
                      <text x="577" y="81" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed 512-2,048 B Buffers</text>
                      <text x="577" y="97" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. CWE-338 Session Nonces</text>
                      <text x="577" y="113" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. 20-Yr Substation Proxy Waves</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 10 Bubblewrap & OpenSSL 3.5+ */}
                <section id="sandbox-simulation" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 09 &middot; Safe Automated Remediation Before Maintenance Windows
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Zero-Downtime Sandboxed Patch Verification with OpenSSL 3.5+ &amp; Bubblewrap
                  </h2>
                  <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened OT gateway buffers prior to plant turnarounds.">
                    <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for OT PQC verification">
                      <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="87" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. OT Gateway Diff</text>
                      <text x="87" y="63" textAnchor="middle" fontSize="7.9" fill="#354760">Stage X25519MLKEM768,</text>
                      <text x="87" y="76" textAnchor="middle" fontSize="7.9" fill="#354760">16 KB OPC UA buffers</text>
                      <text x="87" y="89" textAnchor="middle" fontSize="7.9" fill="#354760">&amp; CSPRNG nonce patches</text>
                      <text x="87" y="118" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                      <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                      <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                      <text x="266" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                      <text x="266" y="63" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                      <text x="266" y="76" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                      <text x="266" y="89" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">zero live plant links</text>
                      <text x="266" y="118" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                      <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                      <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="446" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Crypto Parity Test</text>
                      <text x="446" y="63" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                      <text x="446" y="76" textAnchor="middle" fontSize="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
                      <text x="446" y="89" textAnchor="middle" fontSize="7.9" fill="#243247">plus legacy RTU fallback</text>
                      <text x="446" y="118" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                      <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="542,74 550,78 542,82" fill="#0E6942" />
                      <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="608" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Outage Window</text>
                      <text x="608" y="63" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                      <text x="608" y="76" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                      <text x="608" y="89" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                      <text x="608" y="118" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Plant Halt</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 11 Mosca & Qiskit */}
                <section id="mosca-qiskit-waves" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 10 &middot; Quantitative Quantum Risk Modeling
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Prioritizing Critical Infrastructure Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit
                  </h2>
                  <p>
                    Wave 1 targets substation WAN trunks, Level 3.5 DMZ jump hosts, offline firmware
                    signing CAs, and any <code className="font-mono text-[13px]">CWE-338</code> or
                    hardcoded vendor credential flaws. Wave 2 upgrades OPC UA aggregation brokers,
                    IEC 62351 gateways, historian mirrors, and AWS IIoT KMS/ACM-PCA hierarchies,
                    backed by IBM Qiskit <code className="font-mono text-[13px]">StatevectorSampler</code>{" "}
                    and Gidney-Ekera resource modeling while separating hardware projections from
                    binding regulatory deadlines.
                  </p>
                </section>

                {/* 12 Audit & Mandates */}
                <section id="audit-mandates" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 11 &middot; DMZ Verification &amp; Critical Infrastructure Compliance
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Continuous DMZ Red-Agent Verification, Audit Chains &amp; Global Mandates
                  </h2>
                  <p>
                    QuantZen&apos;s 24/7 SSRF-safe Autonomous Red Agent continuously verifies
                    authorized Level 3.5/4 DMZ and IIoT cloud endpoints under strict RFC
                    1918/metadata SSRF guards, anchoring CycloneDX 1.6 OT CBOMs, AWS IIoT custody
                    maps, eBPF DMZ snapshots, and OpenSSL 3.5+ sandbox proofs into a SHA-256 hash
                    chain aligned with IEC 62443, NERC CIP, EU CRA (Dec 11, 2027), EU NIS2, NSA
                    CNSA 2.0, NIST IR 8547, India NCIIPC/CERT-In/DPDP Rules (May 13, 2027), and the
                    UAE Encryption Policy.
                  </p>
                </section>

                {/* 13 QuantZen Approach */}
                <section id="quantzen-approach" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Operationalizes Post-Quantum OT &amp; Critical Infrastructure
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                        Available Today (Production Software Platform)
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Air-Gapped AST, Binary &amp; AWS CBOM:</strong> CycloneDX 1.6
                          CBOMs across 6-language SCADA/HMI code,{" "}
                          <span className="font-mono">.so/.dll/.exe/.jar</span> vendor binaries, and
                          11 AWS IIoT/KMS services (zero{" "}
                          <span className="font-mono">get_secret_value</span> calls).
                        </li>
                        <li>
                          <strong>PLC Buffer, Custody &amp; Bubblewrap:</strong>{" "}
                          <span className="font-mono">/cbom/agility</span> fixed ASN.1/OPC UA
                          buffer checks, <span className="font-mono">/cbom/provenance</span>{" "}
                          hardcoded vendor key + <span className="font-mono">CWE-338</span>{" "}
                          detection, and <span className="font-mono">/code-simulate</span> OpenSSL
                          3.5+ tests.
                        </li>
                        <li>
                          <strong>eBPF DMZ Probe, Red Agent &amp; Audit Chain:</strong> Passive Linux{" "}
                          <span className="font-mono">libssl</span> telemetry, 24/7 SSRF-safe Red
                          Agent probing, Qiskit modeling, and SHA-256 receipts.
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                        Planned 2027+ OT &amp; Industrial Extensions
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Partner-Gated RTOS &amp; Fieldbus Sizing (2027+):</strong> Scoped{" "}
                          <span className="font-mono">Device Route v1</span> RAM/flash/MTU profiling
                          for constrained ARM Cortex-M and RISC-V industrial controllers.
                        </li>
                        <li>
                          <strong>OPC UA &amp; IEC 62351 Proxy Templates (2027+):</strong>{" "}
                          Pre-validated hybrid <span className="font-mono">X25519MLKEM768</span> /{" "}
                          <span className="font-mono">ML-DSA-65</span> Purdue Level 3/3.5 gateway
                          reference configurations.
                        </li>
                        <li>
                          <strong>Supplier Attestation &amp; SI Workbench (2028+):</strong>{" "}
                          Multi-site utility governance portal verifying third-party OEM CBOMs prior
                          to substation commissioning.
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
                    10-Step OT &amp; Critical Infrastructure PQC Security Checklist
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
                        to="/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 012: Identity, IAM &amp; Federation PQC <ArrowRight size={13} />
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
                  eyebrow="QuantZen™ OT & Critical Infrastructure Briefing"
                  heading="Ready to protect SCADA, OPC UA, IEC 62351, and air-gapped industrial assets?"
                  body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for air-gapped AST/binary CBOM discovery, fixed PLC buffer audits, and sandboxed turnaround verification."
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
