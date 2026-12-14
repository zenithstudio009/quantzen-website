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

const WP = WHITEPAPERS.find((w) => w.number === "009");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "PKI & Short-Lived Cert Chokepoint" },
  { id: "threat-model", num: "02", label: "PKI & Machine Identity Threat Model" },
  { id: "x509-sizing", num: "03", label: "X.509 Chain, CRL & OCSP Sizing" },
  { id: "ca-hierarchies", num: "04", label: "Root, Issuing & Hybrid CAs" },
  { id: "clm-protocols", num: "05", label: "ACME, EST, SCEP & CMPv2" },
  { id: "hsm-custody", num: "06", label: "Cloud CA, HSM & Key Custody" },
  { id: "buffer-agility", num: "07", label: "ASN.1 & PEM Buffer Agility" },
  { id: "unified-discovery", num: "08", label: "AST, Binary, AWS & eBPF Discovery" },
  { id: "sandbox-rollover", num: "09", label: "Bubblewrap CA Rollover Simulation" },
  { id: "red-agent-assurance", num: "10", label: "SSRF-Safe Red Agent PKI Probes" },
  { id: "risk-modeling", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Audit Chains & Global Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "Offline & Issuing CAs",
    "15-25 year RSA/ECC roots exceed NIST IR 8547 horizons; uninventoried shadow CAs issue untracked certs.",
    "Inventory AWS ACM-PCA, internal CA configs, and binary trust anchors into a unified CycloneDX 1.6 CBOM.",
  ],
  [
    "X.509 Chains & Parsers",
    "11 KB+ ML-DSA chains overflow fixed char[] PEM arrays, LDAP cert fields, or legacy TLS client buffers.",
    "Detect truncation patterns pre-cutover with /cbom/agility across 6 languages and native binaries.",
  ],
  [
    "Private Key Custody",
    "Hardcoded .pem private keys in Git/containers or CWE-338 weak PRNGs allow immediate impersonation.",
    "Flag HARDCODED_IN_CODE keys and weak PRNGs via /cbom/provenance; route to CloudHSM / KMS.",
  ],
  [
    "Revocation (CRL / OCSP)",
    "Large ML-DSA signatures inflate CRLs to megabytes during mass revocation events, saturating edge caches.",
    "Adopt short-lived 7 to 47 day automated certificates and compact OCSP stapling validated in staging.",
  ],
  [
    "Automated Renewal Ops",
    "Unvalidated ACME/EST client updates or hardcoded cert pins break silent machine-to-machine authentication.",
    "Simulate rollovers in fail-closed bubblewrap (/code-simulate) and verify live via SSRF-safe Red Agent.",
  ],
];

const CHAIN_ROWS = [
  [
    "ECDSA P-256 (Baseline)",
    "64 B",
    "64 B",
    "~1.5 KB",
    "Classical baseline: fits single 1,500 B MTU packet; vulnerable to Shor's algorithm.",
  ],
  [
    "ML-DSA-44 (FIPS 204)",
    "1,312 B",
    "2,420 B",
    "~8.2 KB",
    "Category 2 compact PQC: fits inside TCP IW10 (~14.6 KB); good for leaf and mesh tiers.",
  ],
  [
    "ML-DSA-65 (FIPS 204)",
    "1,952 B",
    "3,309 B",
    "~11.3 KB",
    "Category 3 enterprise default: fits TCP IW10 alongside X25519MLKEM768 key shares.",
  ],
  [
    "ML-DSA-87 (FIPS 204)",
    "2,592 B",
    "4,627 B",
    "~15.4 KB",
    "CNSA 2.0 target: exceeds TCP IW10 with KEM; pair with RFC 8879 certificate compression.",
  ],
  [
    "SLH-DSA-128s (Root)",
    "32 B",
    "7,856 B",
    "~11.3 KB*",
    "*Conservative offline root stays in trust store while ML-DSA-65 intermediate + leaf travel on wire.",
  ],
];

const PROTOCOL_ROWS = [
  [
    "ACME (RFC 8555)",
    "HTTP/JSON REST; JWS-signed orders + DNS-01/HTTP-01 challenges.",
    "Handles 3-5 KB ML-DSA CSRs in HTTP POST bodies without header overflow.",
    "Preferred CLM standard for ingress, Kubernetes cert-manager, and automated server fleets.",
  ],
  [
    "EST (RFC 7030)",
    "HTTPS + mTLS or HTTP Basic bootstrap; PKCS#10 CSR + PKCS#7 response.",
    "TLS transport carries multi-KB ML-DSA bundles cleanly; supports server-side keygen.",
    "Recommended replacement for legacy SCEP across industrial gateways and OT appliances.",
  ],
  [
    "CMPv2 (RFC 4210)",
    "ASN.1/HTTP or TCP; rich CA management, key update & KEM proof.",
    "Supports ML-KEM encryption cert proof-of-possession and composite sigs via RFC 9480.",
    "Strong fit for telecom 5G/LTE base stations and complex multi-tier enterprise PKI.",
  ],
  [
    "SCEP (RFC 8894)",
    "HTTP GET/POST with legacy PKCS#7 envelopes.",
    "HTTP GET query-string encoding breaks on multi-KB ML-DSA CSRs.",
    "Deprecate and migrate SCEP endpoints to EST or ACME during PQC readiness waves.",
  ],
];

const AGILITY_ROWS = [
  [
    "C / C++ TLS Wrappers",
    "char pem_buf[4096]; or uint8_t der_cert[2048]; in custom OpenSSL BIO callbacks.",
    "Truncates single ML-DSA-65 leaf certs (~5.6 KB DER) or 11 KB+ chains; widen to >=32 KB or dynamic buffers.",
  ],
  [
    "Java / Kotlin Keystores",
    "Fixed ByteBuffer.allocate(4096) in custom X.509 trust managers, mTLS filters, or Netty pipelines.",
    "Throws BufferOverflowException during TLS handshakes; refactor to dynamically expanding codec buffers.",
  ],
  [
    "Node / Go / Python Agents",
    "4 KB bufio.Scanner line caps or Buffer.alloc(2048) reading PEM chains or OCSP staples.",
    "Fails verification silently on PQC intermediate bundles; raise scanner limits to >=64 KB with depth bounds.",
  ],
  [
    "Ingress & mTLS Headers",
    "Nginx/Envoy X-SSL-Client-Cert forwarded headers capped at 4 KB to 8 KB.",
    "Triggers HTTP 400/431 on URL-encoded PQC client certs; forward SHA-256 cert fingerprint + SAN instead.",
  ],
  [
    "CMDB & SQL Cert Stores",
    "VARCHAR(2048) or LDAP schema attributes storing full PEM certificates.",
    "Silent truncation corrupting CLM renewal records; migrate columns to TEXT or BYTEA.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Inventory Every CA & Cert",
    "Correlate 6-language AST, binary trust stores, AWS ACM-PCA, and eBPF libssl probes into one CBOM.",
  ],
  [
    "2. Eliminate Hardcoded PEM Keys",
    "Run /cbom/provenance to move repository private keys into HSMs, Cloud KMS, or ephemeral issuance.",
  ],
  [
    "3. Fix CWE-338 Key Generation",
    "Block weak PRNGs in CSR, nonce, and serial-number code using AST pre-merge gates.",
  ],
  [
    "4. Audit ASN.1 & PEM Buffers",
    "Run /cbom/agility to widen 2-4 KB C/Java/Go buffers and SQL cert columns to >=32 KB.",
  ],
  [
    "5. Stop Raw Header Cert Forwarding",
    "Replace multi-KB X-SSL-Client-Cert HTTP headers with SHA-256 fingerprints and verified SANs.",
  ],
  [
    "6. Stage SLH-DSA / ML-DSA-87 Roots",
    "Mint offline PQC Root CAs early and keep root certs in trust stores rather than on the TLS wire.",
  ],
  [
    "7. Deploy Parallel Issuing CAs",
    "Run ECDSA P-256 and ML-DSA-65 issuing CAs in parallel while legacy clients upgrade.",
  ],
  [
    "8. Automate ACME / EST for 47d",
    "Retire SCEP and manual CSRs; enforce 1/3-lifetime automated renewals across all endpoints.",
  ],
  [
    "9. Simulate Rollovers in Bubblewrap",
    "Validate CA profiles, OpenSSL 3.5+ roundtrips, and hot reloads inside /code-simulate first.",
  ],
  [
    "10. Verify 24/7 & Export SHA-256 Proof",
    "Run SSRF-safe Red Agent cert/OCSP checks and export immutable hash-chained audit receipts.",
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
    label: "OWASP Cryptographic Failures & Weak PRNG Guidance (CWE-338)",
    url: "https://cwe.mitre.org/data/definitions/338.html",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "IETF RFC 5280: Internet X.509 Public Key Infrastructure Certificate and CRL Profile",
    url: "https://datatracker.ietf.org/doc/html/rfc5280",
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
    label: "IETF RFC 8555 (ACME) & RFC 7030 (EST): Automated Certificate Enrollment Standards",
    url: "https://datatracker.ietf.org/doc/html/rfc8555",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "IETF RFC 8446 (TLS 1.3) & RFC 8879 (TLS Certificate Compression)",
    url: "https://datatracker.ietf.org/doc/html/rfc8879",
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
    label: "Regulation (EU) 2022/2554 (DORA) & Regulation (EU) 2024/2847 (EU Cyber Resilience Act)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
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

export default function WhitepaperPkiClmPqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp009_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum PKI and Automated Certificate Lifecycle Management: Hybrid X.509 Chains, HSM Custody & Zero-Outage Rotation (QuantZen Whitepaper 009)"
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
          { name: "Whitepaper 009 · Post-Quantum PKI & CLM", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 009: Post-Quantum PKI &amp; CLM</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 009
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum PKI and Automated Certificate Lifecycle Management: Hybrid X.509 Chains,
                HSM Custody, and Zero-Outage Rotation
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  ML-DSA and SLH-DSA Certificate Sizing, Composite and Dual-Root CA Hierarchies,
                  ACME and EST Protocol Agility, ASN.1 Fixed-Buffer Audits, and Continuous Rotation
                  Proof
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for PKI architects, IAM leads, and CISOs
                modernizing root CAs, HSM key custody, and automated certificate rotation for NIST
                post-quantum algorithms and 47-day renewal cycles without production outages.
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
                  src="/QuantZen_Whitepaper_009_Cover.png"
                  alt="QuantZen Whitepaper 009 cover illustrating Verify, Route, and Prove post-quantum PKI and automated certificate lifecycle management architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">PKI &middot; ML-DSA &middot; CLM</span>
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
                  Why Enterprise PKI &amp; Short-Lived Certs Collide with PQC
                </h2>
                <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                  Root and intermediate Certificate Authorities issued today carry 10 to 25 year
                  trust lifetimes that overlap directly with 2030 to 2031 classical signature
                  deprecation deadlines. Simultaneously, automated renewal cycles are compressing
                  toward 47 days, forcing organizations to solve cryptographic visibility, HSM
                  custody, and X.509 payload bloat together.
                </div>
                <p className="mb-4">
                  Every digital trust boundary in an enterprise, from TLS gateways and private CAs to
                  VPN concentrators and code-signing roots, relies on RSA or ECDSA X.509
                  certificates. Moving from 64-byte ECDSA signatures to NIST FIPS 204 (
                  <code className="font-mono text-[13px]">ML-DSA</code>) and FIPS 205 (
                  <code className="font-mono text-[13px]">SLH-DSA</code>) expands X.509 certificate
                  chains from ~1.5 KB to 11 KB to 20 KB+, breaking legacy ASN.1 parsers, LDAP
                  attributes, and SQL certificate columns.
                </p>
                <p>
                  Safe PKI modernization begins by unifying static 6-language AST discovery,
                  compiled binary trust-store scans, 11-service AWS ACM/ACM-PCA/CloudHSM telemetry,
                  and live Linux eBPF <code className="font-mono text-[13px]">libssl</code>{" "}
                  certificate observations into one CycloneDX 1.6 CBOM.
                </p>
              </section>

              {/* 02 Threat Model */}
              <section id="threat-model" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Adversary &amp; Operational Mechanics
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Post-Quantum PKI &amp; Machine Identity Threat Model
                </h2>
                <DiagramFrame caption="Figure 1.2: Compounding PKI threat chain from long-lived RSA trust anchors and ASN.1 truncation to orphaned keys and rapid-renewal outages.">
                  <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PKI and certificate lifecycle threat vectors">
                    <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="18" width="146" height="62" rx="8" fill="#071B35" />
                    <text x="87" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">1. 20-Yr RSA/ECC Roots</text>
                    <text x="87" y="55" textAnchor="middle" fontSize="8" fill="#E2EEF9">Offline roots issued today</text>
                    <text x="87" y="67" textAnchor="middle" fontSize="8" fill="#E2EEF9">outlive 2031 PQC gates</text>
                    <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                    <rect x="192" y="18" width="148" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                    <text x="266" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7A4600">2. ASN.1 &amp; Store Crash</text>
                    <text x="266" y="55" textAnchor="middle" fontSize="8" fill="#5A3908">11 KB+ ML-DSA chains hit</text>
                    <text x="266" y="67" textAnchor="middle" fontSize="8" fill="#5A3908">2-4 KB PEM/SQL caps</text>
                    <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                    <rect x="372" y="18" width="144" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                    <text x="444" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">3. Shadow Private Keys</text>
                    <text x="444" y="55" textAnchor="middle" fontSize="8" fill="#7F1D1D">Orphaned certs &amp; hardcoded</text>
                    <text x="444" y="67" textAnchor="middle" fontSize="8" fill="#7F1D1D">PEM keys miss rotation</text>
                    <line x1="516" y1="49" x2="540" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="540,45 548,49 540,53" fill="#1262C5" />
                    <rect x="548" y="18" width="118" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                    <text x="607" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">4. 47-Day Churn</text>
                    <text x="607" y="55" textAnchor="middle" fontSize="8" fill="#243247">Manual CSR ops break</text>
                    <text x="607" y="67" textAnchor="middle" fontSize="8" fill="#243247">under rapid renewals</text>
                    <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="340" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">QuantZen Verify -&gt; Route -&gt; Prove PKI &amp; CLM Controls</text>
                    <text x="108" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">AST + Cloud + eBPF</text>
                    <text x="108" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Full CA &amp; Cert Inventory</text>
                    <text x="266" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">/cbom/agility &amp; Custody</text>
                    <text x="266" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Parser &amp; HSM Checks</text>
                    <text x="432" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">Bubblewrap Simulate</text>
                    <text x="432" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Zero-Outage Rotation</text>
                    <text x="588" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">Red Agent + Audit</text>
                    <text x="588" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">SHA-256 Compliance Proof</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">PKI &amp; CLM Layer</th>
                        <th className="p-3 font-semibold">Classical &amp; Transition Failure Mode</th>
                        <th className="p-3 font-semibold">QuantZen Verify &rarr; Route &rarr; Prove Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      {THREAT_ROWS.map(([layer, fail, ctrl]) => (
                        <tr key={layer} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{layer}</td>
                          <td className="p-3">{fail}</td>
                          <td className="p-3">{ctrl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 03 X.509 Sizing */}
              <section id="x509-sizing" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Wire &amp; Storage Footprints
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  X.509 Chain, CRL &amp; OCSP Sizing Under ML-DSA &amp; SLH-DSA
                </h2>
                <p className="mb-5">
                  Omitting the Root CA from the TLS wire flight and keeping it inside local verifier
                  trust stores reduces 2-cert wire chains to ~8.2 KB for ML-DSA-44 and ~11.3 KB for
                  ML-DSA-65. Reserve <code className="font-mono text-[13px]">SLH-DSA</code> for
                  offline roots rather than online TLS intermediates.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Chain Signature Profile</th>
                        <th className="p-3 font-semibold">Public Key</th>
                        <th className="p-3 font-semibold">Signature</th>
                        <th className="p-3 font-semibold">2-Cert Wire Chain</th>
                        <th className="p-3 font-semibold">PKI &amp; Transport Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CHAIN_ROWS.map(([alg, pk, sig, chain, imp]) => (
                        <tr key={alg} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{alg}</td>
                          <td className="p-3 font-mono text-[12.5px]">{pk}</td>
                          <td className="p-3 font-mono text-[12.5px]">{sig}</td>
                          <td className="p-3 font-mono text-[12.5px]">{chain}</td>
                          <td className="p-3">{imp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-[#F3D9A4] border-l-4 border-l-[#C67A00] bg-[#FFF9EE] p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#9A5E00] shrink-0 mt-0.5" />
                  <p className="m-0 text-[14px] text-[#3A2A0D]">
                    <strong>Revocation Guidance:</strong> Large ML-DSA signatures amplify CRL sizes
                    and OCSP responses. Combine short-lived 7 to 47 day automated certificates with
                    gateway OCSP stapling and RFC 8879 certificate compression.
                  </p>
                </div>
              </section>

              {/* 04 CA Hierarchies */}
              <section id="ca-hierarchies" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Trust Anchors &amp; Migration Topologies
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Root, Intermediate &amp; Hybrid CA Hierarchies (Composite vs. Parallel)
                </h2>
                <DiagramFrame caption="Figure 1.3: Recommended three-tier post-quantum CA architecture pairing an offline SLH-DSA or ML-DSA-87 root with ML-DSA-65 issuing CAs and automated 47-day leaf rotation.">
                  <svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-tier post-quantum CA hierarchy">
                    <rect x="0" y="0" width="680" height="166" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="16" width="188" height="134" rx="8" fill="#071B35" />
                    <text x="110" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Tier 1: Offline Root CA</text>
                    <text x="110" y="54" textAnchor="middle" fontSize="8" fill="#C9DCF2">15 to 25 Yr Trust Anchor</text>
                    <rect x="30" y="66" width="160" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="110" y="80" textAnchor="middle" fontSize="7.4" fill="#FFFFFF">SLH-DSA-128s / ML-DSA-87</text>
                    <text x="110" y="92" textAnchor="middle" fontSize="7.2" fill="#9BD9F2">Stored in Trust Store Only</text>
                    <rect x="30" y="106" width="160" height="30" rx="5" fill="#1262C5" />
                    <text x="110" y="124" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#FFFFFF">Never Transmitted on Wire</text>
                    <line x1="204" y1="83" x2="238" y2="83" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="238,79 246,83 238,87" fill="#1262C5" />
                    <text x="225" y="74" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="#0E4D9C">Signs</text>
                    <rect x="246" y="16" width="196" height="134" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="344" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Tier 2: Online Issuing CA</text>
                    <text x="344" y="54" textAnchor="middle" fontSize="8" fill="#243247">HSM / CloudHSM / ACM-PCA</text>
                    <rect x="260" y="66" width="168" height="34" rx="5" fill="#FFFFFF" stroke="#9BD9F2" />
                    <text x="344" y="81" textAnchor="middle" fontSize="7.4" fill="#1262C5">ML-DSA-65 or Parallel</text>
                    <text x="344" y="93" textAnchor="middle" fontSize="7.2" fill="#354760">Classical + PQC Dual Chain</text>
                    <rect x="260" y="108" width="168" height="28" rx="5" fill="#071B35" />
                    <text x="344" y="125" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#8DE4FA">ACME / EST / SCEP Issuance</text>
                    <line x1="442" y1="83" x2="476" y2="83" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="476,79 484,83 476,87" fill="#0E6942" />
                    <text x="463" y="74" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="#0E6942">47d</text>
                    <rect x="484" y="16" width="180" height="134" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="574" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Tier 3: Leaf Endpoints</text>
                    <text x="574" y="54" textAnchor="middle" fontSize="8" fill="#1E2D44">Gateways, Meshes &amp; Devices</text>
                    <rect x="498" y="66" width="152" height="34" rx="5" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="574" y="81" textAnchor="middle" fontSize="7.4" fill="#0E6942">ML-DSA-44 / ML-DSA-65</text>
                    <text x="574" y="93" textAnchor="middle" fontSize="7.2" fill="#354760">~11.3 KB Wire Chain</text>
                    <rect x="498" y="108" width="152" height="28" rx="5" fill="#E8F8F0" stroke="#0E6942" />
                    <text x="574" y="125" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0E6942">Short-Lived Auto-Rotation</text>
                  </svg>
                </DiagramFrame>
                <p>
                  Parallel dual-stack CAs (running ECDSA P-256 and ML-DSA-65 hierarchies concurrently)
                  prevent legacy clients from breaking while modern OpenSSL 3.5+ endpoints
                  negotiate ML-DSA leaf chains. Reserve composite X.509 OIDs for closed B2B or
                  sovereign ecosystems where all verifiers upgrade in lockstep.
                </p>
              </section>

              {/* 05 CLM Protocols */}
              <section id="clm-protocols" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Enrollment &amp; Short-Lived Automation
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Automated CLM Protocols: ACME, EST, SCEP &amp; CMPv2 Under PQC
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Protocol</th>
                        <th className="p-3 font-semibold">Transport &amp; Auth</th>
                        <th className="p-3 font-semibold">PQC CSR Behavior</th>
                        <th className="p-3 font-semibold">Modernization Guidance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PROTOCOL_ROWS.map(([proto, auth, pqc, guide]) => (
                        <tr key={proto} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{proto}</td>
                          <td className="p-3">{auth}</td>
                          <td className="p-3">{pqc}</td>
                          <td className="p-3">{guide}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 06 HSM Custody */}
              <section id="hsm-custody" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Hardware Roots &amp; Secret Hygiene
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Cloud CA, HSM Custody &amp; PKCS#11 Key Wrapping (
                  <code className="font-mono text-[22px]">/cbom/provenance</code>)
                </h2>
                <p>
                  QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                  engine classifies private key custody (<code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>{" "}
                  vs. Cloud KMS/CloudHSM), blocks <code className="font-mono text-[13px]">CWE-338</code>{" "}
                  weak PRNGs used during CSR or serial generation, tracks PKCS#11 v3.2{" "}
                  <code className="font-mono text-[13px]">CKM_ML_DSA</code> readiness, and
                  inventories 11 read-only AWS services including ACM, ACM-PCA, KMS, and CloudHSM
                  without ever calling <code className="font-mono text-[13px]">get_secret_value</code>.
                </p>
              </section>

              {/* 07 Buffer Agility */}
              <section id="buffer-agility" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Preventing Parser &amp; Store Crashes
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  ASN.1, PEM &amp; Trust-Store Fixed-Buffer Agility (
                  <code className="font-mono text-[22px]">/cbom/agility</code>)
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">PKI / App Component</th>
                        <th className="p-3 font-semibold">Typical Fixed-Buffer Anti-Pattern</th>
                        <th className="p-3 font-semibold">PQC Chain Failure &amp; Required Refactoring</th>
                      </tr>
                    </thead>
                    <tbody>
                      {AGILITY_ROWS.map(([comp, anti, fix]) => (
                        <tr key={comp} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{comp}</td>
                          <td className="p-3 font-mono text-[12.5px]">{anti}</td>
                          <td className="p-3">{fix}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 08 Unified Discovery */}
              <section id="unified-discovery" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Eliminating Shadow CAs &amp; Rogue Certs
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Discovery Across Source, Binaries, AWS ACM-PCA &amp; Live eBPF Probes
                </h2>
                <DiagramFrame caption="Figure 1.4: Unified PKI inventory fusing 6-language AST, offline binary scans, 11-service AWS discovery, and read-only Linux eBPF libssl telemetry.">
                  <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified PKI discovery pipeline">
                    <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
                    <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">PEM pins, trust stores, .jar/.so/.exe</text>
                    <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                    <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">ACM, ACM-PCA, KMS, CloudHSM, ALB</text>
                    <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                    <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                    <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">Live X.509 chains, SANs &amp; expiry</text>
                    <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                    <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                    <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                    <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                    <rect x="262" y="22" width="190" height="118" rx="9" fill="#071B35" />
                    <text x="357" y="45" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#8DE4FA">QuantZen PKI Graph</text>
                    <rect x="276" y="57" width="162" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="357" y="71" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CA-to-Workload Map</text>
                    <text x="357" y="83" textAnchor="middle" fontSize="7.2" fill="#9BD9F2">Zero get_secret_value calls</text>
                    <rect x="276" y="97" width="162" height="30" rx="5" fill="#1262C5" />
                    <text x="357" y="115" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                    <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                    <rect x="488" y="22" width="178" height="118" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="577" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Migration Readiness</text>
                    <text x="577" y="67" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Shadow &amp; Expiring Certs</text>
                    <text x="577" y="83" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed PEM Buffer Risks</text>
                    <text x="577" y="99" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. Hardcoded Private Keys</text>
                    <text x="577" y="115" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. Wave 1-3 CA Cutover</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 09 Bubblewrap Rollover */}
              <section id="sandbox-rollover" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Safe Automated Remediation
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Sandboxed CA Rollover &amp; Rotation Simulation (
                  <code className="font-mono text-[22px]">bubblewrap</code>)
                </h2>
                <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox verifying OpenSSL 3.5+ ML-DSA-65 X.509 signing, chain validation, and buffer tolerances before canary cutover.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for PKI CA rollover">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="87" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. CA Policy Diff</text>
                    <text x="87" y="61" textAnchor="middle" fontSize="7.9" fill="#354760">Stage ML-DSA-65 profile,</text>
                    <text x="87" y="74" textAnchor="middle" fontSize="7.9" fill="#354760">ACME renewal timer &amp;</text>
                    <text x="87" y="87" textAnchor="middle" fontSize="7.9" fill="#354760">ASN.1 buffer widenings</text>
                    <text x="87" y="116" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                    <line x1="160" y1="77" x2="182" y2="77" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="182,73 190,77 182,81" fill="#1262C5" />
                    <rect x="190" y="20" width="152" height="114" rx="8" fill="#071B35" />
                    <text x="266" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                    <text x="266" y="61" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                    <text x="266" y="74" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                    <text x="266" y="87" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">dropped Linux caps</text>
                    <text x="266" y="116" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                    <line x1="342" y1="77" x2="364" y2="77" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="364,73 372,77 364,81" fill="#1262C5" />
                    <rect x="372" y="20" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="446" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Chain &amp; OCSP Test</text>
                    <text x="446" y="61" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-DSA-65</text>
                    <text x="446" y="74" textAnchor="middle" fontSize="7.9" fill="#243247">X.509 sign/verify &amp;</text>
                    <text x="446" y="87" textAnchor="middle" fontSize="7.9" fill="#243247">16 KB+ chain stress</text>
                    <text x="446" y="116" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                    <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,73 550,77 542,81" fill="#0E6942" />
                    <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Canary Cutover</text>
                    <text x="608" y="61" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                    <text x="608" y="74" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                    <text x="608" y="87" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                    <text x="608" y="116" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Cert Outage</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 10 Autonomous Red Agent */}
              <section id="red-agent-assurance" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; 24/7 Verification &amp; Drift Detection
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Continuous PKI Assurance via SSRF-Safe Autonomous Red Agent
                </h2>
                <DiagramFrame caption="Figure 1.6: SSRF-safe Autonomous Red Agent checking live X.509 signature algorithms, OCSP stapling, and weak RSA/SHA-1 fallbacks with deterministic fallback.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSRF-safe Autonomous Red Agent PKI verification loop">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="150" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="89" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. SSRF &amp; Scope Guard</text>
                    <text x="89" y="61" textAnchor="middle" fontSize="7.9" fill="#354760">Deny RFC 1918, loopback,</text>
                    <text x="89" y="74" textAnchor="middle" fontSize="7.9" fill="#354760">and 169.254.169.254;</text>
                    <text x="89" y="87" textAnchor="middle" fontSize="7.9" fill="#354760">enforce rate &amp; scope caps</text>
                    <text x="89" y="116" textAnchor="middle" fontSize="7.3" fill="#1262C5">Authorized Targets Only</text>
                    <line x1="164" y1="77" x2="186" y2="77" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="186,73 194,77 186,81" fill="#1262C5" />
                    <rect x="194" y="20" width="150" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="269" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">2. Live Chain Probes</text>
                    <text x="269" y="61" textAnchor="middle" fontSize="7.9" fill="#243247">Inspect X.509 sig alg,</text>
                    <text x="269" y="74" textAnchor="middle" fontSize="7.9" fill="#243247">OCSP stapling, expiry,</text>
                    <text x="269" y="87" textAnchor="middle" fontSize="7.9" fill="#243247">and weak RSA-1024/SHA-1</text>
                    <text x="269" y="116" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Non-Destructive TLS</text>
                    <line x1="344" y1="77" x2="366" y2="77" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,73 374,77 366,81" fill="#1262C5" />
                    <rect x="374" y="20" width="146" height="114" rx="8" fill="#071B35" />
                    <text x="447" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">3. CBOM Correlation</text>
                    <text x="447" y="61" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Map rogue cert back to</text>
                    <text x="447" y="74" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">ACM-PCA issuer, Git repo,</text>
                    <text x="447" y="87" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">and eBPF host PID</text>
                    <text x="447" y="116" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Deterministic Fallback</text>
                    <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,73 550,77 542,81" fill="#0E6942" />
                    <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Signed Receipt</text>
                    <text x="608" y="61" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Append SHA-256</text>
                    <text x="608" y="74" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit link &amp; trigger</text>
                    <text x="608" y="87" textAnchor="middle" fontSize="7.9" fill="#1E2D44">CLM rotation PR</text>
                    <text x="608" y="116" textAnchor="middle" fontSize="7.3" fill="#0E6942">Audit-Ready Proof</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 11 Risk Modeling */}
              <section id="risk-modeling" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Prioritizing PKI Migration Waves
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Prioritizing PKI Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit Modeling
                </h2>
                <p>
                  Wave 1 targets offline Root CAs (15-25 yr lifespans) and code-signing roots so PQC
                  trust anchors propagate across OS and hardware estates early. Wave 2 upgrades
                  external TLS gateways and partner mTLS issuing CAs with{" "}
                  <code className="font-mono text-[13px]">X25519MLKEM768</code> and parallel{" "}
                  <code className="font-mono text-[13px]">ML-DSA-65</code> hierarchies, backed by
                  IBM Qiskit <code className="font-mono text-[13px]">StatevectorSampler</code> and
                  Gidney-Ekera resource estimation.
                </p>
              </section>

              {/* 12 Audit Chains & Mandates */}
              <section id="audit-mandates" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Verifiable PKI Governance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Tamper-Evident Audit Chains &amp; Global PKI Mandates
                </h2>
                <p>
                  One append-only SHA-256 hash chain uniting CycloneDX 1.6 CBOMs, AWS ACM-PCA
                  inventories, <code className="font-mono text-[13px]">/cbom/agility</code> checks,
                  sandboxed OpenSSL 3.5+ simulations, and Red-Agent cert verifications supplies
                  auditable proof across NIST IR 8547 (2030/2031), NSA CNSA 2.0, CA/Browser Forum
                  47-day schedules, India DPDP Rules (May 13, 2027), RBI Q-SAFE, EU DORA, and EU CRA
                  (Dec 11, 2027).
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen Operationalizes Post-Quantum PKI &amp; CLM
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Available Today (Production Software Platform)
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>AST, Binary, AWS &amp; eBPF Discovery:</strong> CycloneDX 1.6
                        CBOMs, 11-service AWS ACM/ACM-PCA/CloudHSM/KMS discovery, and Linux eBPF{" "}
                        <span className="font-mono">libssl</span> live cert telemetry.
                      </li>
                      <li>
                        <strong>Agility, Custody &amp; Bubblewrap:</strong>{" "}
                        <span className="font-mono">/cbom/agility</span> ASN.1/PEM buffer checks,{" "}
                        <span className="font-mono">/cbom/provenance</span> custody +{" "}
                        <span className="font-mono">CWE-338</span> detection, and{" "}
                        <span className="font-mono">/code-simulate</span> OpenSSL 3.5+ roundtrips.
                      </li>
                      <li>
                        <strong>Red Agent, Qiskit &amp; Audit Chain:</strong> 24/7 SSRF-safe Red
                        Agent cert probing, IBM Qiskit risk modeling, and SHA-256 audit receipts.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ PKI &amp; CLM Extensions
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>Turnkey ACME / EST PQC Adapters (2027):</strong> Connectors for{" "}
                        <span className="font-mono">cert-manager</span>, Vault, and enterprise CAs
                        automating parallel ECDSA + ML-DSA-65 issuance.
                      </li>
                      <li>
                        <strong>HSM PKCS#11 v3.2 Verification Packs (2027):</strong> Readiness suites
                        benchmarking <span className="font-mono">CKM_ML_DSA</span> and{" "}
                        <span className="font-mono">CKM_SLH_DSA</span> throughput across partner HSMs.
                      </li>
                      <li>
                        <strong>Multi-Tenant SI PKI Workbench (2028+):</strong> Federated CA
                        inventory and compliance evidence plane for system integrators.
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
                  10-Step Post-Quantum PKI &amp; CLM Checklist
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
                      to="/whitepapers/post-quantum-api-security-service-mesh-telemetry"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 008: API &amp; Service Mesh PQC <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/modernize-pki"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Modernize PKI Solution <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/products/hardware-hsm-server-security"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Hardware &amp; HSM Security <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ PKI & CLM Briefing"
                heading="Ready to modernize your X.509 CAs and automate 47-day PQC rotation without outages?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter ACM-PCA discovery, ASN.1 buffer agility checks, and sandboxed rollover simulation."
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
