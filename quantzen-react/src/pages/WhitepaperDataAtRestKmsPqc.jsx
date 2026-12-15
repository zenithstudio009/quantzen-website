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

const WP = WHITEPAPERS.find((w) => w.number === "010");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Stored Archives & HNDL Exposure" },
  { id: "threat-model", num: "02", label: "Data-at-Rest Threat Model" },
  { id: "grover-vs-shor", num: "03", label: "Grover vs. Shor Storage Crypto" },
  { id: "mlkem-envelopes", num: "04", label: "ML-KEM Envelope Re-Wrapping" },
  { id: "database-tde", num: "05", label: "Database TDE & Column Crypto" },
  { id: "object-worm-backups", num: "06", label: "Object, Block & WORM Backups" },
  { id: "dek-buffer-agility", num: "07", label: "Wrapped-DEK Buffer Agility" },
  { id: "custody-provenance", num: "08", label: "Custody, PRNGs & AWS Discovery" },
  { id: "unified-storage-cbom", num: "09", label: "Unified AST, Binary & eBPF CBOM" },
  { id: "sandbox-simulation", num: "10", label: "Bubblewrap & OpenSSL 3.5+ Tests" },
  { id: "mosca-qiskit-waves", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Red Agent, Audit & Global Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "Cloud Object & Block",
    "BYOK imports encrypted under RSA-2048/4096, legacy AES-128 defaults, or overly broad cross-account KMS grants.",
    "Inventory S3, EBS, and KMS policies via read-only 11-service AWS discovery; enforce 256-bit + ML-KEM wrapping.",
  ],
  [
    "Relational & NoSQL DBs",
    "TDE tablespaces and column-level encryption store wrapped DEKs in fixed 256-byte columns that break on PQC upgrade.",
    "Run /cbom/agility across SQL/ORM schemas and app buffers before deploying 1,088-1,568 B ML-KEM headers.",
  ],
  [
    "App-Level Encryption",
    "Hardcoded AES keys in YAML/code, ECB mode leaks, or CWE-338 weak PRNGs producing colliding GCM nonces.",
    "Flag HARDCODED_IN_CODE keys and weak PRNGs via /cbom/provenance; migrate custody to HSM/KMS.",
  ],
  [
    "Replicas & WAL Streams",
    "Cross-DC database replication and backup uploads run over classical ECDHE TLS 1.2/1.3, exposing WAL traffic to HNDL.",
    "Verify hybrid X25519MLKEM768 on DB/storage transport via Linux eBPF libssl probes and Red Agent checks.",
  ],
  [
    "Offline & WORM Archives",
    "7-to-30 year regulatory archives rely on RSA/ECDSA signatures for integrity; keys expire or crack before retention ends.",
    "Sign WORM manifests with NIST FIPS 204/205 (ML-DSA-65 / SLH-DSA) and record SHA-256 audit chains.",
  ],
];

const PRIMITIVE_ROWS = [
  [
    "3DES / RC4 / AES-128-ECB",
    "Classical + Grover",
    "Broken / < 64-bit",
    "Immediate Retire: Re-encrypt stored records to AES-256-GCM.",
  ],
  [
    "AES-128-GCM / CBC",
    "Grover Quadratic",
    "~64-bit idealized",
    "Upgrade to 256-bit: Rotate DEKs to AES-256 on next lifecycle cycle.",
  ],
  [
    "AES-256-GCM / XChaCha20",
    "Grover Quadratic",
    ">= 128-bit PQ safe",
    "Retain & Harden: Keep bulk cipher; enforce CSPRNG/counter nonces.",
  ],
  [
    "SHA-256 / SHA-384 / SHA-512",
    "Grover / BHT",
    "128-bit to 192-bit",
    "CNSA 2.0 Aligned: Use SHA-384/512 for KDFs and long-term MACs.",
  ],
  [
    "RSA-2048/4096 & ECDH Wrap",
    "Shor Polynomial",
    "0-bit vs. CRQC",
    "Replace KEK: Migrate key wrapping to ML-KEM-768 / ML-KEM-1024.",
  ],
  [
    "ML-KEM-1024 + AES-256",
    "Lattice + Grover",
    "NIST Cat 5 / CNSA 2.0",
    "Target Standard: Quantum-safe KEK + bulk encryption pair.",
  ],
];

const ENVELOPE_ROWS = [
  [
    "RSA-2048 OAEP (Baseline)",
    "256 B",
    "256 B",
    "Classical compact envelope; vulnerable to Shor's algorithm on archived backups.",
  ],
  [
    "ECDH P-256 + AES-KW",
    "65 B",
    "105 B",
    "Smallest classical header; breaks against CRQCs and triggers fixed-buffer risks later.",
  ],
  [
    "ML-KEM-768 (FIPS 203)",
    "1,184 B",
    "1,128 B*",
    "Category 3 default: 1,088 B KEM ct + 40 B AES-256-GCM wrapped DEK/nonce.",
  ],
  [
    "ML-KEM-1024 (FIPS 203)",
    "1,568 B",
    "1,608 B*",
    "Category 5 / CNSA 2.0 target: 1,568 B KEM ct + 40 B wrapped DEK; ideal for HSM roots.",
  ],
  [
    "Hybrid X25519 + ML-KEM-768",
    "1,216 B",
    "1,160 B*",
    "Dual-defense transition header combining classical X25519 share + ML-KEM-768 ct.",
  ],
];

const AGILITY_ROWS = [
  [
    "C / C++ Backup Agents",
    "uint8_t wrapped_dek[256]; or char kek_pem[1024]; in custom disk headers.",
    "Truncates 1,088-1,568 B ML-KEM ciphertexts; adopt TLV framing with >=2,048 B or dynamic heap buffers.",
  ],
  [
    "Java / Kotlin Crypto",
    "ByteBuffer.allocate(512) in custom JCA key-unwrapping filters or Kafka payload headers.",
    "Throws BufferOverflowException on ML-KEM envelopes; size dynamically from header length.",
  ],
  [
    "Go / Node / Python SDKs",
    "Buffer.alloc(512) or fixed Redis/S3 object metadata header assumptions (<= 2 KB total).",
    "Base64-encoded ML-KEM-1024 metadata exceeds 2 KB user-metadata caps; store header in binary sidecar.",
  ],
  [
    "SQL / ORM Key Tables",
    "VARBINARY(256) or VARCHAR(512) storing base64 wrapped DEKs in key-ring tables.",
    "Silent truncation corrupts decrypt keys; migrate columns to VARBINARY(4096) / BYTEA pre-rollout.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build a Storage & KMS CBOM",
    "Correlate 6-language AST, binary drivers, 11-service AWS discovery, and eBPF probes into CycloneDX 1.6.",
  ],
  [
    "2. Retire Legacy Bulk Ciphers",
    "Inventory and migrate 3DES, RC4, ECB, and AES-128 stores to AES-256-GCM or XChaCha20-Poly1305.",
  ],
  [
    "3. Eliminate Hardcoded Keys",
    "Run /cbom/provenance to move repository keys and static salts into HSM or Cloud KMS custody.",
  ],
  [
    "4. Fix CWE-338 IV Generators",
    "Replace non-CSPRNG DEK and nonce generators in AST pre-merge gates to prevent AES-GCM nonce reuse.",
  ],
  [
    "5. Widen Wrapped-DEK Buffers",
    "Use /cbom/agility to expand 256-byte C/Java buffers and SQL VARBINARY columns for 1.6 KB ML-KEM headers.",
  ],
  [
    "6. Use Key-ID Row References",
    "Avoid per-row 1.6 KB ML-KEM headers in databases; bind rows to versioned, cached tenant DEKs.",
  ],
  [
    "7. Re-Wrap Archives with ML-KEM",
    "Decrypt and re-wrap 256-bit DEKs under ML-KEM-1024 inside KMS/HSM without bulk data recopying.",
  ],
  [
    "8. Sign WORM Backup Manifests",
    "Protect 10-to-30 year sovereign restore catalogs with NIST FIPS 204 ML-DSA-87 or FIPS 205 SLH-DSA.",
  ],
  [
    "9. Verify in Bubblewrap First",
    "Test OpenSSL 3.5+ ML-KEM wrap/unwrap roundtrips and legacy v1/v2 dual reads via /code-simulate.",
  ],
  [
    "10. Export SHA-256 Audit Proof",
    "Anchor CBOMs, KMS posture, and Red Agent transport checks into hash-chained DPDP/CNSA 2.0 receipts.",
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
    label: "NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management",
    url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "MITRE CWE-338: Use of Cryptographically Weak Pseudo-Random Number Generator",
    url: "https://cwe.mitre.org/data/definitions/338.html",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "NIST SP 800-38D: Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM)",
    url: "https://csrc.nist.gov/pubs/sp/800/38/d/final",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM)",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "Regulation (EU) 2022/2554: Digital Operational Resilience Act (DORA)",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "Gidney & Ekera (2021): How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits",
    url: "https://quantum-journal.org/papers/q-2021-04-15-433/",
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
    label: "Reserve Bank of India (RBI): Master Direction on Information Technology Governance, Risk, Controls and Assurance",
    url: "https://www.rbi.org.in/",
  },
  {
    id: "ref-12",
    num: "[12]",
    label: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards",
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

export default function WhitepaperDataAtRestKmsPqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp010_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security: ML-KEM Envelope Re-Wrapping & KMS Custody (QuantZen Whitepaper 010)"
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
          { name: "Whitepaper 010 · Data-at-Rest & KMS PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 010: Data-at-Rest &amp; KMS PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 010
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Column Agility, Cloud KMS Custody,
                  Air-Gapped Backup Provenance, and Long-Term HNDL Defense
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for data security architects, cloud DBAs,
                KMS/HSM engineers, and CISOs defending multi-decade databases, object buckets, and
                sovereign backups against Harvest Now, Decrypt Later attacks without bulk storage
                re-copy outages.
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
                  src="/QuantZen_Whitepaper_010_Cover.png"
                  alt="QuantZen Whitepaper 010 cover illustrating Verify, Route, and Prove post-quantum data-at-rest, database encryption, and KMS envelope security architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">ML-KEM &middot; KMS &middot; TDE</span>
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
                    Why Stored Archives Face the Highest HNDL Exposure
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    Enterprise post-quantum roadmaps often prioritize external TLS handshakes while
                    leaving petabytes of database backups, object buckets, and replica snapshots
                    protected by classical RSA-2048 or ECDH key wrapping and 128-bit symmetric keys.
                    Stored data carries the longest confidentiality shelf life in any enterprise.
                  </div>
                  <p className="mb-4">
                    Under Mosca&apos;s inequality (<code className="font-mono text-[13px]">X + Y &gt; Z</code>),
                    an organization is already exposed if data retention time (X) plus cryptographic
                    migration lead time (Y) exceeds the arrival of a cryptographically relevant
                    quantum computer (Z). Regulated banking ledgers, tax filings, clinical records,
                    and sovereign archives carry statutory retention mandates of 7 to 30 years.
                  </p>
                  <p>
                    Because production storage relies on two-tier envelope encryption (a bulk Data
                    Encryption Key wrapped by an asymmetric Key Encryption Key), re-wrapping DEK
                    headers with NIST FIPS 203 <code className="font-mono text-[13px]">ML-KEM-1024</code>{" "}
                    inside widened schemas neutralizes asymmetric HNDL exposure without re-copying
                    petabytes of ciphertext.
                  </p>
                </section>

                {/* 02 Threat Model */}
                <section id="threat-model" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; Storage Adversary Mechanics
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Data-at-Rest Threat Model: Snapshots, Backups, Replicas &amp; HNDL
                  </h2>
                  <DiagramFrame caption="Figure 1.2: HNDL attack path against exfiltrated snapshots and RSA/ECDH-wrapped DEKs mapped to QuantZen control points.">
                    <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HNDL attack path against stored backups and RSA-wrapped DEKs">
                      <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                      <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">1. Exfiltrated Snapshot</text>
                      <text x="87" y="55" textAnchor="middle" fontSize="7.9" fill="#5A3908">Misconfigured S3, replica,</text>
                      <text x="87" y="67" textAnchor="middle" fontSize="7.9" fill="#5A3908">or stolen backup image</text>
                      <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                      <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="266" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. Header Extraction</text>
                      <text x="266" y="55" textAnchor="middle" fontSize="7.9" fill="#243247">Ciphertext contains</text>
                      <text x="266" y="67" textAnchor="middle" fontSize="7.9" fill="#243247">RSA-2048 / ECDH wrapped DEK</text>
                      <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                      <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                      <text x="445" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">3. Future CRQC Break</text>
                      <text x="445" y="55" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">Shor recovers KEK, then</text>
                      <text x="445" y="67" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">unwraps plaintext AES DEK</text>
                      <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                      <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35" />
                      <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">4. 20-Yr Exposure</text>
                      <text x="608" y="55" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Health, financial &amp; IP</text>
                      <text x="608" y="67" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">records breached later</text>
                      <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="340" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#0E6942">QuantZen Data-at-Rest Defense-in-Depth Control Points</text>
                      <text x="108" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Storage CBOM</text>
                      <text x="108" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AWS KMS/S3/RDS + AST</text>
                      <text x="270" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Custody &amp; PRNG Gate</text>
                      <text x="270" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Block CWE-338 &amp; Hardcoded Keys</text>
                      <text x="440" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">DEK Envelope Sizing</text>
                      <text x="440" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">ML-KEM-1024 + AES-256-GCM</text>
                      <text x="592" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Verifiable Proof</text>
                      <text x="592" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Storage Asset</th>
                          <th className="p-3 font-semibold">Classical Failure &amp; HNDL Exposure</th>
                          <th className="p-3 font-semibold">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
                        </tr>
                      </thead>
                      <tbody>
                        {THREAT_ROWS.map(([asset, fail, ctrl]) => (
                          <tr key={asset} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{asset}</td>
                            <td className="p-3">{fail}</td>
                            <td className="p-3">{ctrl}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 03 Grover vs Shor */}
                <section id="grover-vs-shor" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 02 &middot; Mathematical Foundations
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Symmetric vs. Asymmetric Storage Cryptography (Grover vs. Shor)
                  </h2>
                  <p className="mb-5">
                    Grover&apos;s algorithm halves symmetric brute-force bit strength in an idealized
                    model, making AES-128 insufficient for long-term CNSA 2.0 compliance while
                    leaving <code className="font-mono text-[13px]">AES-256-GCM</code> and{" "}
                    <code className="font-mono text-[13px]">SHA-384</code> quantum-resistant.
                    Shor&apos;s algorithm breaks RSA and ECC key-wrapping keys in polynomial time.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Primitive &amp; Role</th>
                          <th className="p-3 font-semibold">Quantum Threat</th>
                          <th className="p-3 font-semibold">Effective Security</th>
                          <th className="p-3 font-semibold">Data-at-Rest Migration Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {PRIMITIVE_ROWS.map(([prim, threat, sec, action]) => (
                          <tr key={prim} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{prim}</td>
                            <td className="p-3">{threat}</td>
                            <td className="p-3 font-mono text-[12.5px]">{sec}</td>
                            <td className="p-3">{action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 04 ML-KEM Envelopes */}
                <section id="mlkem-envelopes" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; NIST FIPS 203 Key Wrapping
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    ML-KEM Envelope Encryption &amp; DEK Re-Wrapping Architecture
                  </h2>
                  <DiagramFrame caption="Figure 1.3: ML-KEM-1024 envelope re-wrapping updating the metadata header without re-copying petabyte bulk payloads.">
                    <svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ML-KEM envelope re-wrapping architecture">
                      <rect x="0" y="0" width="680" height="174" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="168" height="138" rx="9" fill="#071B35" />
                      <text x="98" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">HSM / Cloud KMS Root</text>
                      <rect x="28" y="52" width="140" height="40" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="98" y="69" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#FFFFFF">ML-KEM-1024 KEK</text>
                      <text x="98" y="82" textAnchor="middle" fontSize="7.5" fill="#C9DCF2">pk: 1,568 B | ct: 1,568 B</text>
                      <rect x="28" y="102" width="140" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                      <text x="98" y="119" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#FFFFFF">ML-DSA-65 Policy Sig</text>
                      <text x="98" y="132" textAnchor="middle" fontSize="7.5" fill="#C9DCF2">Binds KEK version &amp; TTL</text>
                      <line x1="182" y1="87" x2="216" y2="87" stroke="#1262C5" strokeWidth="1.8" />
                      <polygon points="216,83 224,87 216,91" fill="#1262C5" />
                      <rect x="224" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="336" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">PQ Envelope Metadata Header</text>
                      <rect x="240" y="52" width="192" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="336" y="69" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">1. KEM Encapsulate + HKDF-SHA384</text>
                      <text x="336" y="82" textAnchor="middle" fontSize="7.5" fill="#354760">Derives 256-bit wrapping key (KEK_wrap)</text>
                      <rect x="240" y="102" width="192" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="336" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">2. Re-Wrap Existing 256-bit DEK</text>
                      <text x="336" y="132" textAnchor="middle" fontSize="7.5" fill="#354760">Header grows 0.3 KB -&gt; 1.6 KB; zero data copy</text>
                      <line x1="448" y1="87" x2="482" y2="87" stroke="#0E6942" strokeWidth="1.8" />
                      <polygon points="482,83 490,87 482,91" fill="#0E6942" />
                      <rect x="490" y="18" width="176" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="578" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Bulk Encrypted Payload</text>
                      <rect x="504" y="54" width="148" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="578" y="71" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">AES-256-GCM / XChaCha20</text>
                      <text x="578" y="84" textAnchor="middle" fontSize="7.5" fill="#4A5D78">96-bit CSPRNG / counter IV</text>
                      <rect x="504" y="102" width="148" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="578" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Petabyte Objects &amp; DB</text>
                      <text x="578" y="132" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AAD binds tenant &amp; key ID</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Wrapping Scheme</th>
                          <th className="p-3 font-semibold">Public Key</th>
                          <th className="p-3 font-semibold">Wrapped Header</th>
                          <th className="p-3 font-semibold">Operational Tradeoff</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ENVELOPE_ROWS.map(([scheme, pk, hdr, note]) => (
                          <tr key={scheme} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{scheme}</td>
                            <td className="p-3 font-mono text-[12.5px]">{pk}</td>
                            <td className="p-3 font-mono text-[12.5px]">{hdr}</td>
                            <td className="p-3">{note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 05 Database TDE */}
                <section id="database-tde" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; Relational, Document &amp; Vector Stores
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Database TDE, Column-Level Encryption &amp; Searchable Stores
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Transparent Data Encryption (TDE)
                      </h3>
                      <p className="text-[14px]">
                        Page-level AES-256-XTS or AES-256-GCM encrypts tablespaces and WAL files
                        under a KMS-wrapped DEK. Upgrading TDE requires rotating KMS wrapping keys to
                        ML-KEM-1024 and verifying cross-region replica TLS uses{" "}
                        <code className="font-mono text-[12.5px]">X25519MLKEM768</code>.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Client-Side Field Encryption
                      </h3>
                      <p className="text-[14px]">
                        Never embed a 1.6 KB ML-KEM header in every PII row. Cache a versioned
                        tenant DEK in memory, store an 8-16 byte{" "}
                        <code className="font-mono text-[12.5px]">key_id</code> per cell, and pair
                        with encrypted WAL archiving and blind HMAC-SHA384 lookup tokens.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 06 Object Storage & Air-Gapped Backups */}
                <section id="object-worm-backups" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 05 &middot; Cloud Buckets, Snapshots &amp; WORM Media
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Object Storage, Block Volumes &amp; Sovereign Air-Gapped Backups
                  </h2>
                  <p className="mb-4">
                    Multi-decade backups face both confidentiality loss via Shor-broken KEKs and
                    integrity forgery against RSA/ECDSA restore catalogs. For 10-to-30 year
                    sovereign cold and WORM vaults, pair{" "}
                    <code className="font-mono text-[13px]">AES-256-GCM + ML-KEM-1024</code>{" "}
                    envelope wrapping with NIST FIPS 205{" "}
                    <code className="font-mono text-[13px]">SLH-DSA</code> or FIPS 204{" "}
                    <code className="font-mono text-[13px]">ML-DSA-87</code> manifest signatures,
                    keeping unwrapping keys split inside offline HSMs.
                  </p>
                </section>

                {/* 07 DEK Buffer Agility */}
                <section id="dek-buffer-agility" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 06 &middot; QuantZen /cbom/agility Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Wrapped-DEK Buffer &amp; Schema Agility (
                    <code className="font-mono text-[22px]">/cbom/agility</code>)
                  </h2>
                  <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>Silent Envelope Truncation Risk:</strong> Classical RSA-2048 wrapped
                      DEKs fit in 256 bytes, whereas ML-KEM-768 and ML-KEM-1024 ciphertexts require
                      1,088 B and 1,568 B before base64 or JSON framing. Fixed arrays and SQL{" "}
                      <code className="font-mono text-[12.5px]">VARBINARY(256)</code> columns fail
                      silently on cutover.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Storage Layer</th>
                          <th className="p-3 font-semibold">Fixed-Buffer / Schema Anti-Pattern</th>
                          <th className="p-3 font-semibold">PQC Envelope Failure &amp; Required Fix</th>
                        </tr>
                      </thead>
                      <tbody>
                        {AGILITY_ROWS.map(([layer, anti, fix]) => (
                          <tr key={layer} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{layer}</td>
                            <td className="p-3 font-mono text-[12.5px]">{anti}</td>
                            <td className="p-3">{fix}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 08 Custody & AWS Discovery */}
                <section id="custody-provenance" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 07 &middot; QuantZen /cbom/provenance &amp; AWS Discovery
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Key Custody, Weak PRNGs &amp; KMS Provenance (
                    <code className="font-mono text-[22px]">/cbom/provenance</code>)
                  </h2>
                  <p className="mb-4">
                    QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                    classifies private key custody (<code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>,
                    PEM, config vs. Cloud KMS/HSM) without printing raw secrets and detects{" "}
                    <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs generating
                    predictable DEKs or colliding AES-GCM nonces. In parallel, read-only 11-service
                    AWS discovery (<code className="font-mono text-[13px]">KMS, S3, RDS, EBS/EC2, CloudHSM, Secrets Manager, IAM, ACM, ACM-PCA, ELB/ALB, Lambda</code>)
                    maps encryption posture without calling{" "}
                    <code className="font-mono text-[13px]">get_secret_value</code>.
                  </p>
                </section>

                {/* 09 Unified Storage CBOM */}
                <section id="unified-storage-cbom" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 08 &middot; Eliminating Shadow Encryption
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Unified Storage CBOM: AST, Binary, Cloud &amp; eBPF Correlation
                  </h2>
                  <DiagramFrame caption="Figure 1.4: Unified Storage CBOM fusing 6-language AST, offline binary inspection, 11-service AWS discovery, and eBPF libssl probes.">
                    <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified storage CBOM pipeline">
                      <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
                      <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">Ciphers, DEK buffers, CWE-338 IVs</text>
                      <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                      <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">KMS, S3, RDS, EBS, CloudHSM, Secrets</text>
                      <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                      <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                      <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">Live DB &amp; KMS TLS session ciphers</text>
                      <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                      <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                      <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35" />
                      <text x="357" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">QuantZen Storage Graph</text>
                      <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="357" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">KMS-to-Bucket &amp; DB Map</text>
                      <text x="357" y="82" textAnchor="middle" fontSize="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
                      <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5" />
                      <text x="357" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                      <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                      <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="577" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Prioritization</text>
                      <text x="577" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Weak AES-128 / 3DES Stores</text>
                      <text x="577" y="81" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed 256 B DEK Columns</text>
                      <text x="577" y="97" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. Hardcoded Keys &amp; Bad IVs</text>
                      <text x="577" y="113" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. Mosca 20-Yr Retention Rank</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 10 Bubblewrap & OpenSSL 3.5+ */}
                <section id="sandbox-simulation" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 09 &middot; Safe Automated Remediation
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Sandboxed Envelope Migration &amp; OpenSSL 3.5+ Verification
                  </h2>
                  <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox verifying ML-KEM-768 wrap/unwrap roundtrips and widened DEK buffers before canary rollout.">
                    <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for ML-KEM envelope verification">
                      <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="87" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. Envelope &amp; DDL Diff</text>
                      <text x="87" y="63" textAnchor="middle" fontSize="7.9" fill="#354760">Stage AES-256-GCM,</text>
                      <text x="87" y="76" textAnchor="middle" fontSize="7.9" fill="#354760">ML-KEM-768 wrapper &amp;</text>
                      <text x="87" y="89" textAnchor="middle" fontSize="7.9" fill="#354760">BYTEA / 4 KB DEK columns</text>
                      <text x="87" y="118" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                      <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                      <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                      <text x="266" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                      <text x="266" y="63" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                      <text x="266" y="76" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                      <text x="266" y="89" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">zero production secrets</text>
                      <text x="266" y="118" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                      <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                      <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="446" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Wrap/Unwrap Test</text>
                      <text x="446" y="63" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                      <text x="446" y="76" textAnchor="middle" fontSize="7.9" fill="#243247">encapsulate/decapsulate</text>
                      <text x="446" y="89" textAnchor="middle" fontSize="7.9" fill="#243247">&amp; AAD integrity checks</text>
                      <text x="446" y="118" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                      <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="542,74 550,78 542,82" fill="#0E6942" />
                      <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="608" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Safe Rollout</text>
                      <text x="608" y="63" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                      <text x="608" y="76" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                      <text x="608" y="89" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                      <text x="608" y="118" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Data Loss</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 11 Mosca & Qiskit */}
                <section id="mosca-qiskit-waves" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 10 &middot; Quantitative Quantum Risk Modeling
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Prioritizing Storage Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit
                  </h2>
                  <p>
                    Wave 1 targets 15-to-30 year sovereign, healthcare, and core banking archives
                    plus any <code className="font-mono text-[13px]">CWE-338</code> or hardcoded-key
                    findings. Wave 2 modernizes production RDS/Postgres TDE, S3/EBS fleets, and
                    cross-region replication TLS, backed by IBM Qiskit{" "}
                    <code className="font-mono text-[13px]">StatevectorSampler</code> and
                    Gidney-Ekera resource estimation while keeping CRQC forecasts separate from
                    binding regulatory dates.
                  </p>
                </section>

                {/* 12 Audit & Mandates */}
                <section id="audit-mandates" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 11 &middot; Verifiable Storage Governance
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Continuous Verification, Audit Chains &amp; Global Data Mandates
                  </h2>
                  <p>
                    QuantZen&apos;s 24/7 SSRF-safe Autonomous Red Agent pairs with an append-only
                    SHA-256 hash chain uniting CycloneDX 1.6 storage CBOMs, AWS KMS custody audits,{" "}
                    <code className="font-mono text-[13px]">/cbom/agility</code> schema checks, and
                    sandboxed OpenSSL 3.5+ simulations across India DPDP Rules (May 13, 2027), RBI
                    Q-SAFE, NSA CNSA 2.0, NIST IR 8547 (2030/2031), EU DORA, GDPR, PCI-DSS v4.0,
                    and HIPAA.
                  </p>
                </section>

                {/* 13 QuantZen Approach */}
                <section id="quantzen-approach" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Operationalizes Post-Quantum Data-at-Rest Security
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                        Available Today (Production Software Platform)
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>AST, Binary &amp; AWS Storage CBOM:</strong> CycloneDX 1.6 CBOMs,
                          11-service AWS KMS/S3/RDS/EBS/CloudHSM discovery (zero{" "}
                          <span className="font-mono">get_secret_value</span> calls), and eBPF{" "}
                          <span className="font-mono">libssl</span> probes.
                        </li>
                        <li>
                          <strong>Agility, Custody &amp; Bubblewrap:</strong>{" "}
                          <span className="font-mono">/cbom/agility</span> wrapped-DEK buffer
                          checks, <span className="font-mono">/cbom/provenance</span> custody +{" "}
                          <span className="font-mono">CWE-338</span> detection, and{" "}
                          <span className="font-mono">/code-simulate</span> OpenSSL 3.5+ roundtrips.
                        </li>
                        <li>
                          <strong>Red Agent, Qiskit &amp; Audit Chain:</strong> 24/7 SSRF-safe Red
                          Agent probing, IBM Qiskit risk modeling, and SHA-256 audit receipts.
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                        Planned 2027+ Data-at-Rest &amp; KMS Extensions
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Multi-Cloud ML-KEM BYOK Orchestrator (2027+):</strong> Automated
                          KMS wrapping coordination across AWS KMS, Azure Key Vault, and GCP Cloud
                          KMS.
                        </li>
                        <li>
                          <strong>Zero-Downtime DB Envelope Re-Wrapper (2027+):</strong>{" "}
                          IOPS-throttled workers re-wrapping dual-versioned DEK headers in databases
                          and object stores.
                        </li>
                        <li>
                          <strong>Sovereign WORM &amp; SI Evidence Workbench (2028+):</strong>{" "}
                          Federated archival verification and SLH-DSA backup manifest attestation.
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
                    10-Step Data-at-Rest PQC Security Checklist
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
                        to="/whitepapers/post-quantum-pki-automated-certificate-lifecycle"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 009: Post-Quantum PKI &amp; CLM <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/cloud-cryptographic-discovery"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Cloud Cryptographic Discovery <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/crypto-agility-key-provenance"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Crypto-Agility &amp; Key Provenance <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </section>

                <CtaBand
                  eyebrow="QuantZen™ Storage & KMS Briefing"
                  heading="Ready to protect multi-decade databases, KMS envelopes, and sovereign backups against HNDL?"
                  body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter AWS KMS/S3/RDS discovery, wrapped-DEK agility audits, and sandboxed ML-KEM verification."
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
