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

const WP = WHITEPAPERS.find((w) => w.number === "008");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "APIs & East-West Chokepoint" },
  { id: "threat-model", num: "02", label: "API & Mesh Threat Model" },
  { id: "pqc-token-sizing", num: "03", label: "ML-DSA JWT & COSE Sizing" },
  { id: "service-mesh-mtls", num: "04", label: "Hybrid X25519MLKEM768 mTLS" },
  { id: "ebpf-telemetry", num: "05", label: "AST + eBPF Wire Telemetry" },
  { id: "shadow-apis-custody", num: "06", label: "Shadow APIs & CWE-338 Hygiene" },
  { id: "buffer-agility", num: "07", label: "Fixed-Buffer Header Agility" },
  { id: "gateway-performance", num: "08", label: "gRPC & Gateway Tuning" },
  { id: "sandbox-migration", num: "09", label: "Bubblewrap & /code-simulate" },
  { id: "red-agent-verification", num: "10", label: "SSRF-Safe Red Agent Probes" },
  { id: "quantum-risk-scoring", num: "11", label: "Mosca & Qiskit Prioritization" },
  { id: "audit-mandates", num: "12", label: "Audit Chains & Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "North-South API Gateways",
    "ECDHE-only TLS 1.3 exposes regulated customer and partner API payloads to Harvest Now, Decrypt Later capture.",
    "Enforce hybrid X25519MLKEM768 termination and validate live cipher negotiation via OpenSSL 3.5+ probes.",
  ],
  [
    "OAuth2 / JWT Identity Plane",
    "RS256/ES256 tokens become forgeable post-CRQC, while naive ML-DSA-65 JWTs hit 4-8 KB proxy header caps (HTTP 431).",
    "Audit header parsers with /cbom/agility and adopt opaque edge tokens, COSE Sign1, or ML-DSA-44.",
  ],
  [
    "East-West Service Mesh",
    "Undocumented pod-to-pod endpoints or TLS 1.2 fallbacks bypass ingress rules and expose internal traffic.",
    "Correlate 6-language AST CBOMs against read-only Linux eBPF libssl wire probes to eliminate shadow hops.",
  ],
  [
    "Session & Nonce Generation",
    "Predictable CWE-338 PRNGs or hardcoded HMAC signing secrets inside repos enable immediate token forgery.",
    "Block weak PRNGs and hardcoded keys pre-merge using /cbom/provenance AST gates.",
  ],
  [
    "Middleware Upgrades",
    "Unvalidated Envoy, Nginx, or SDK crypto updates cause silent auth bypasses or production handshake timeouts.",
    "Test patches in fail-closed bubblewrap (/code-simulate) and monitor continuously via SSRF-safe Red Agents.",
  ],
];

const TOKEN_ROWS = [
  [
    "ES256 (Classical)",
    "64 B",
    "64 B",
    "~220 B",
    "Vulnerable to Shor; fits any HTTP header or 4 KB cookie.",
  ],
  [
    "ML-DSA-44 (Cat 2)",
    "1,312 B",
    "2,420 B",
    "~3,420 B",
    "Fits default 8 KB Nginx/Envoy headers with minimal claims; exceeds 4 KB cookies.",
  ],
  [
    "ML-DSA-65 (Cat 3)",
    "1,952 B",
    "3,309 B",
    "~4,610 B",
    "Breaks 4 KB proxy buffers; requires 16 KB+ header limits when paired with RBAC claims.",
  ],
  [
    "ML-DSA-87 (Cat 5)",
    "2,592 B",
    "4,627 B",
    "~6,370 B",
    "Near 8 KB limit alone; carry via binary COSE Sign1 or gateway reference-token exchange.",
  ],
  [
    "SLH-DSA-128s",
    "32 B",
    "7,856 B",
    "~10,680 B",
    "Exceeds 8 KB default HTTP headers; reserve for offline CA roots and policy bundles.",
  ],
];

const AGILITY_ROWS = [
  [
    "C / C++ API Proxies",
    "char sig_buf[512]; or uint8_t pk[256]; stack allocations in auth filters.",
    "Truncates 1,952 B ML-DSA-65 public keys and 3,309 B signatures; widen to dynamic or >=16 KB buffers.",
  ],
  [
    "Java / Kotlin Gateways",
    "ByteBuffer.allocate(1024) in Netty/gRPC custom token or mTLS metadata codecs.",
    "Throws BufferOverflowException on PQC cert chains; move to dynamically sized codec frames.",
  ],
  [
    "Node / Go Middleware",
    "Buffer.alloc(1024) or fixed bufio.Scanner 4 KB line limits on PEM/JWT parsing.",
    "Fails verification on ML-DSA-65/87 payloads; lift scanner caps to >=64 KB with strict depth bounds.",
  ],
  [
    "Token & Cert Stores (SQL)",
    "VARCHAR(512) or VARCHAR(2048) columns storing issued JWTs or client X.509 certs.",
    "Silent truncation or write failures; migrate to TEXT/BYTEA or store SHA-256 token digests.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Correlate AST + eBPF CBOM",
    "Combine 6-language AST and binary scans with read-only eBPF libssl probes to uncover shadow APIs.",
  ],
  [
    "2. Eliminate CWE-338 & Static Keys",
    "Block weak PRNGs and hardcoded JWT/TLS secrets via /cbom/provenance pre-merge checks.",
  ],
  [
    "3. Audit Fixed Header Buffers",
    "Run /cbom/agility to widen 4-8 KB proxy headers, Netty/C buffers, and SQL token columns.",
  ],
  [
    "4. Decouple Edge Cookies from ML-DSA",
    "Keep external browser/mobile tokens opaque; exchange for internal PQC assertions inside the mesh.",
  ],
  [
    "5. Adopt COSE for Internal RPCs",
    "Use compact binary COSE Sign1 instead of Base64url JSON inside high-throughput gRPC buses.",
  ],
  [
    "6. Enable X25519MLKEM768 First",
    "Deploy hybrid TLS 1.3 key exchange across ingress gateways and cross-AZ meshes to stop HNDL.",
  ],
  [
    "7. Amortize with HTTP/2 & PSK",
    "Maintain persistent sidecar pools and TLS 1.3 PSK resumption to keep p99 RPC latency flat.",
  ],
  [
    "8. Simulate Patches in Bubblewrap",
    "Validate gateway and middleware PQC diffs with /code-simulate and OpenSSL 3.5+ roundtrips.",
  ],
  [
    "9. Run SSRF-Safe Red Agent",
    "Continuously probe live APIs for TLS downgrades, alg:none JWT flaws, and debug leaks.",
  ],
  [
    "10. Export SHA-256 Audit Receipts",
    "Chain CBOM, wire telemetry, and test proofs into immutable records for DPDP, RBI, and CNSA 2.0.",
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
    label: "NIST SP 800-204D: Strategies for Integration of Software Supply Chain Security in DevSecOps CI/CD & Service Mesh",
    url: "https://csrc.nist.gov/pubs/sp/800/204/d/final",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "OWASP API Security Top 10 (2023) & Cryptographic Weaknesses (CWE-338)",
    url: "https://owasp.org/API-Security/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "CNCF SPIFFE & SPIRE: Workload Identity & Mutual TLS Federation Specification",
    url: "https://spiffe.io/docs/latest/spiffe-about/overview/",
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
    label: "IETF RFC 9052 (COSE) & RFC 7519 (JSON Web Token) Standards",
    url: "https://datatracker.ietf.org/doc/html/rfc9052",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "IETF RFC 8446 (TLS 1.3) & Hybrid Key Exchange in TLS 1.3 (X25519MLKEM768)",
    url: "https://datatracker.ietf.org/doc/html/rfc8446",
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

export default function WhitepaperApiServiceMeshPqc() {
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
    openDownloadModal(WP, `wp008_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum API Security and Service Mesh Architecture: ML-DSA Tokens, Hybrid mTLS & Runtime Telemetry (QuantZen Whitepaper 008)"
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
          { name: "Whitepaper 008 · API & Service Mesh PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 008: API &amp; Service Mesh PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 008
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
                Post-Quantum API Security and Service Mesh Architecture: ML-DSA Tokens, Hybrid
                mTLS, and Runtime Telemetry
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  PQC JWT and OAuth2 Sizing, East-West X25519MLKEM768 Service Meshes, eBPF
                  Shadow-API Discovery, Fixed-Buffer Header Agility, and Autonomous Red-Agent
                  Verification
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for API architects, platform engineers, and
                CISOs transitioning cloud-native API gateways and east-west service meshes to NIST
                post-quantum cryptography without HTTP 431 header drops or production outages.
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
                  src="/QuantZen_Whitepaper_008_Cover.png"
                  alt="QuantZen Whitepaper 008 cover illustrating Verify, Route, and Prove post-quantum API security and service mesh architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">ML-DSA &middot; mTLS &middot; eBPF</span>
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
                  Why APIs and East-West Meshes Are the Next PQC Chokepoint
                </h2>
                <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                  Enterprise encryption does not fail only at perimeter TLS terminators. Every
                  microservice hop, OAuth2 authorization server, gRPC payload, and undocumented
                  shadow API relies on RSA or ECDSA keys that must survive both Harvest Now,
                  Decrypt Later (HNDL) capture and the operational shock of 20x to 50x larger
                  post-quantum signatures.
                </div>
                <p className="mb-4">
                  Modern cloud-native applications authenticate users with JSON Web Tokens (JWTs),
                  bind microservices with mutual TLS (mTLS), and exchange sensitive payloads across
                  HTTP/2 and gRPC. Nearly all deployed JWT signers (RS256, ES256) and service-mesh
                  certificate authorities depend on classical asymmetric algorithms vulnerable to
                  Shor&apos;s algorithm.
                </p>
                <p>
                  Swapping classical primitives for NIST FIPS 203 (<code className="font-mono text-[13px]">ML-KEM</code>)
                  and FIPS 204 (<code className="font-mono text-[13px]">ML-DSA</code>) without
                  buffer preparation breaks 4 KB to 8 KB proxy header caps, triggers HTTP 431 errors,
                  and misses shadow TLS 1.2 hops. Safe migration starts by correlating static
                  CycloneDX 1.6 CBOMs with live eBPF <code className="font-mono text-[13px]">libssl</code>{" "}
                  wire telemetry.
                </p>
              </section>

              {/* 02 Threat Model */}
              <section id="threat-model" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Adversary &amp; Operational Mechanics
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  API &amp; Service Mesh Post-Quantum Threat Model
                </h2>
                <DiagramFrame caption="Figure 1.2: Compounding API threat chain from HNDL wire interception and proxy buffer overflow to shadow east-west hops, mapped to QuantZen controls.">
                  <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="API and service mesh cryptographic threat vectors">
                    <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="18" width="144" height="62" rx="8" fill="#071B35" />
                    <text x="86" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">1. Ingress HNDL Tap</text>
                    <text x="86" y="55" textAnchor="middle" fontSize="8" fill="#E2EEF9">Classical ECDHE API traffic</text>
                    <text x="86" y="67" textAnchor="middle" fontSize="8" fill="#E2EEF9">recorded at WAN / IXP</text>
                    <line x1="158" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                    <rect x="192" y="18" width="148" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                    <text x="266" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7A4600">2. Header &amp; Buffer Drop</text>
                    <text x="266" y="55" textAnchor="middle" fontSize="8" fill="#5A3908">3,309 B ML-DSA JWTs hit</text>
                    <text x="266" y="67" textAnchor="middle" fontSize="8" fill="#5A3908">4-8 KB proxy header caps</text>
                    <line x1="340" y1="49" x2="366" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,45 374,49 366,53" fill="#1262C5" />
                    <rect x="374" y="18" width="142" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                    <text x="445" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">3. Shadow East-West</text>
                    <text x="445" y="55" textAnchor="middle" fontSize="8" fill="#7F1D1D">Uninventoried TLS / gRPC</text>
                    <text x="445" y="67" textAnchor="middle" fontSize="8" fill="#7F1D1D">hops bypass mesh policy</text>
                    <line x1="516" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                    <rect x="550" y="18" width="116" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                    <text x="608" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">4. Weak Token Seed</text>
                    <text x="608" y="55" textAnchor="middle" fontSize="8" fill="#243247">CWE-338 PRNG or</text>
                    <text x="608" y="67" textAnchor="middle" fontSize="8" fill="#243247">static HMAC secrets</text>
                    <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="340" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">QuantZen Verify -&gt; Route -&gt; Prove API &amp; Mesh Controls</text>
                    <text x="108" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">Static + eBPF CBOM</text>
                    <text x="108" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Shadow API Visibility</text>
                    <text x="266" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">/cbom/agility Gates</text>
                    <text x="266" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Header &amp; Buffer Sizing</text>
                    <text x="432" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">Bubblewrap Simulate</text>
                    <text x="432" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Zero-Outage Cutover</text>
                    <text x="588" y="140" textAnchor="middle" fontSize="8" fill="#1E2D44">Red Agent + Audit</text>
                    <text x="588" y="152" textAnchor="middle" fontSize="7.6" fill="#4A5D78">Continuous PQC Proof</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">API Fabric Layer</th>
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

              {/* 03 PQC Token Sizing */}
              <section id="pqc-token-sizing" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Identity &amp; Authorization Payloads
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Post-Quantum JWT, JWS, COSE &amp; OAuth2 Token Sizing
                </h2>
                <p className="mb-5">
                  Moving from 64-byte ES256 signatures to NIST FIPS 204 ML-DSA signatures expands HTTP
                  <code className="font-mono text-[13px] ml-1">Authorization</code> header payloads by
                  37x to 72x. Teams must avoid stuffing raw ML-DSA tokens into 4 KB browser cookies
                  and should use opaque edge tokens paired with internal ML-DSA or binary COSE Sign1
                  (RFC 9052) assertions.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Signing Algorithm</th>
                        <th className="p-3 font-semibold">Public Key</th>
                        <th className="p-3 font-semibold">Signature</th>
                        <th className="p-3 font-semibold">Est. JWT Header+Sig</th>
                        <th className="p-3 font-semibold">API &amp; Proxy Compatibility Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TOKEN_ROWS.map(([alg, pk, sig, jwt, imp]) => (
                        <tr key={alg} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{alg}</td>
                          <td className="p-3 font-mono text-[12.5px]">{pk}</td>
                          <td className="p-3 font-mono text-[12.5px]">{sig}</td>
                          <td className="p-3 font-mono text-[12.5px]">{jwt}</td>
                          <td className="p-3">{imp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-[#F3D9A4] border-l-4 border-l-[#C67A00] bg-[#FFF9EE] p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#9A5E00] shrink-0 mt-0.5" />
                  <p className="m-0 text-[14px] text-[#3A2A0D]">
                    <strong>Cookie Limit Warning:</strong> Major browsers enforce a ~4,096-byte cap
                    per cookie. Always issue compact opaque session handles at the edge and exchange
                    them at the API gateway for internal ML-DSA assertions.
                  </p>
                </div>
              </section>

              {/* 04 Service Mesh mTLS */}
              <section id="service-mesh-mtls" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; East-West Transport Security
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Hybrid X25519MLKEM768 East-West Service Mesh mTLS
                </h2>
                <DiagramFrame caption="Figure 1.3: East-west TLS 1.3 hybrid mTLS handshake (X25519MLKEM768 + ML-DSA chain) fitting within TCP IW10 and amortized via PSK session resumption.">
                  <svg viewBox="0 0 680 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="East-west service mesh hybrid TLS 1.3 handshake">
                    <rect x="0" y="0" width="680" height="164" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="18" width="142" height="128" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="87" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Caller Sidecar</text>
                    <text x="87" y="56" textAnchor="middle" fontSize="8" fill="#354760">Envoy / OpenSSL 3.5+</text>
                    <rect x="28" y="70" width="118" height="30" rx="5" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="87" y="84" textAnchor="middle" fontSize="7.4" fill="#1262C5">X25519 (32 B) +</text>
                    <text x="87" y="95" textAnchor="middle" fontSize="7.4" fill="#1262C5">ML-KEM-768 (1,184 B)</text>
                    <rect x="28" y="108" width="118" height="26" rx="5" fill="#EDF7FD" stroke="#9BD9F2" />
                    <text x="87" y="124" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#071B35">ClientHello ~1.5 KB</text>
                    <line x1="158" y1="54" x2="270" y2="54" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="270,50 278,54 270,58" fill="#1262C5" />
                    <text x="218" y="46" textAnchor="middle" fontSize="7.6" fontWeight="600" fill="#0E4D9C">1. Hybrid KeyShare (1-RTT)</text>
                    <line x1="278" y1="108" x2="166" y2="108" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="166,104 158,108 166,112" fill="#0E6942" />
                    <text x="218" y="99" textAnchor="middle" fontSize="7.6" fontWeight="600" fill="#0E6942">2. KEM CT (1,088 B) +</text>
                    <text x="218" y="122" textAnchor="middle" fontSize="7.5" fill="#0E6942">ML-DSA Chain (~5.5 KB)</text>
                    <rect x="278" y="18" width="166" height="128" rx="8" fill="#071B35" />
                    <text x="361" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Responder Mesh Node</text>
                    <text x="361" y="56" textAnchor="middle" fontSize="8" fill="#C9DCF2">Terminates &amp; Verifies</text>
                    <rect x="292" y="70" width="138" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="361" y="84" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Fits Inside TCP IW10</text>
                    <text x="361" y="96" textAnchor="middle" fontSize="7.2" fill="#9BD9F2">~7 KB &lt; 14.6 KB Window</text>
                    <rect x="292" y="109" width="138" height="25" rx="5" fill="#1262C5" />
                    <text x="361" y="125" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#FFFFFF">Issues PSK Ticket (0/1-RTT)</text>
                    <line x1="444" y1="82" x2="478" y2="82" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="478,78 486,82 478,86" fill="#1262C5" />
                    <rect x="486" y="18" width="178" height="128" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="575" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Amortized Steady State</text>
                    <text x="575" y="59" textAnchor="middle" fontSize="8" fill="#1E2D44">HTTP/2 &amp; gRPC pooled streams</text>
                    <text x="575" y="73" textAnchor="middle" fontSize="8" fill="#1E2D44">reuse hybrid session keys</text>
                    <rect x="502" y="88" width="146" height="44" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="575" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">AES-256-GCM Record Layer</text>
                    <text x="575" y="121" textAnchor="middle" fontSize="7.4" fill="#0E6942">Zero Per-Call PQC Overhead</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 05 eBPF Telemetry */}
              <section id="ebpf-telemetry" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Bridging Code &amp; Wire Truth
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Correlating Static 6-Language AST CBOM with Live Wire Telemetry
                </h2>
                <DiagramFrame caption="Figure 1.4: Correlating static 6-language AST and offline binary CycloneDX 1.6 CBOMs with read-only Linux eBPF libssl uprobes without decrypting payloads.">
                  <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Static AST CBOM and eBPF libssl wire telemetry correlation">
                    <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="16" width="196" height="60" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="112" y="36" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">Static 6-Lang AST + Binary</text>
                    <text x="112" y="51" textAnchor="middle" fontSize="7.9" fill="#354760">Python, JS/TS, Go, Java, Kotlin, C/C++</text>
                    <text x="112" y="64" textAnchor="middle" fontSize="7.3" fill="#1262C5">.jar / .so / .dll -&gt; CycloneDX 1.6</text>
                    <rect x="14" y="88" width="196" height="60" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="112" y="108" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">Read-Only Linux eBPF Probe</text>
                    <text x="112" y="123" textAnchor="middle" fontSize="7.9" fill="#243247">BCC uprobe on libssl / BoringSSL</text>
                    <text x="112" y="136" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Observes live TLS groups &amp; SNI</text>
                    <line x1="210" y1="46" x2="254" y2="72" stroke="#1262C5" strokeWidth="1.6" />
                    <line x1="210" y1="118" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="254,68 262,74 252,76" fill="#1262C5" />
                    <polygon points="252,88 262,90 254,96" fill="#1262C5" />
                    <rect x="262" y="24" width="186" height="116" rx="9" fill="#071B35" />
                    <text x="355" y="46" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#8DE4FA">QuantZen Correlation</text>
                    <rect x="276" y="58" width="158" height="32" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="355" y="72" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#FFFFFF">Static vs. Wire Diff</text>
                    <text x="355" y="84" textAnchor="middle" fontSize="7.3" fill="#9BD9F2">Detects shadow &amp; fallback hops</text>
                    <rect x="276" y="98" width="158" height="30" rx="5" fill="#1262C5" />
                    <text x="355" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Zero Payload Decryption</text>
                    <line x1="448" y1="82" x2="478" y2="82" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="478,78 486,82 478,86" fill="#0E6942" />
                    <rect x="486" y="24" width="180" height="116" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="576" y="46" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Output</text>
                    <text x="576" y="68" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Unlisted Shadow APIs</text>
                    <text x="576" y="84" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. TLS 1.2 / RSA Downgrades</text>
                    <text x="576" y="100" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. Plaintext East-West Hops</text>
                    <text x="576" y="116" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. Runtime-Verified CBOM</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 06 Shadow APIs & Custody */}
              <section id="shadow-apis-custody" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Cryptographic Hygiene in API Codebases
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Shadow API Discovery, Weak PRNGs (CWE-338) &amp; Secret Provenance
                </h2>
                <p>
                  QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                  engine classifies private key custody (<code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>{" "}
                  vs. Cloud KMS/HSM), blocks <code className="font-mono text-[13px]">CWE-338</code>{" "}
                  weak PRNGs used for OAuth states and session tokens, flags non-constant-time HMAC
                  comparisons, and inventories 11 read-only AWS API/KMS services without ever calling{" "}
                  <code className="font-mono text-[13px]">get_secret_value</code>.
                </p>
              </section>

              {/* 07 Buffer Agility */}
              <section id="buffer-agility" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Preventing Runtime Truncation
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Fixed-Buffer Header &amp; Socket Agility (<code className="font-mono text-[22px]">/cbom/agility</code>)
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">System Component</th>
                        <th className="p-3 font-semibold">Typical Fixed-Buffer Anti-Pattern</th>
                        <th className="p-3 font-semibold">PQC Impact &amp; Required Refactoring</th>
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

              {/* 08 Gateway Performance */}
              <section id="gateway-performance" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Latency &amp; Protocol Engineering
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  gRPC, GraphQL &amp; High-Throughput Gateway Performance Tuning
                </h2>
                <p>
                  ML-KEM-768 and ML-DSA-65 execute in sub-millisecond time in software on modern
                  CPUs. Production slowdowns come from unpooled TLS reconnect storms, HTTP/2 HPACK
                  table thrashing, and gRPC metadata saturation. Caching JWKS keys in gateway memory,
                  enabling TLS 1.3 PSK session tickets, and passing OpenSSL 3.5+ capability
                  self-tests keep p99 API latency predictable.
                </p>
              </section>

              {/* 09 Bubblewrap Sandbox */}
              <section id="sandbox-migration" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Safe Automated Remediation
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Sandboxed Middleware Migration (<code className="font-mono text-[22px]">bubblewrap</code>) &amp; <code className="font-mono text-[22px]">/code-simulate</code>
                </h2>
                <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox and /code-simulate pipeline validating OpenSSL 3.5+ PQC roundtrips and proxy buffer tolerances before merge.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for API middleware migration">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="87" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. Middleware Diff</text>
                    <text x="87" y="61" textAnchor="middle" fontSize="7.9" fill="#354760">Propose ML-DSA JWT or</text>
                    <text x="87" y="74" textAnchor="middle" fontSize="7.9" fill="#354760">X25519MLKEM768 Envoy</text>
                    <text x="87" y="87" textAnchor="middle" fontSize="7.9" fill="#354760">/ Nginx buffer updates</text>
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
                    <text x="446" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Roundtrip Test</text>
                    <text x="446" y="61" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                    <text x="446" y="74" textAnchor="middle" fontSize="7.9" fill="#243247">&amp; ML-DSA-65 verify plus</text>
                    <text x="446" y="87" textAnchor="middle" fontSize="7.9" fill="#243247">8 KB+ header stress</text>
                    <text x="446" y="116" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Regression Suite Pass</text>
                    <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,73 550,77 542,81" fill="#0E6942" />
                    <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Human Merge</text>
                    <text x="608" y="61" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Canary rollout PR</text>
                    <text x="608" y="74" textAnchor="middle" fontSize="7.9" fill="#1E2D44">with SHA-256</text>
                    <text x="608" y="87" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                    <text x="608" y="116" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Prod Blindness</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 10 Autonomous Red Agent */}
              <section id="red-agent-verification" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Continuous Runtime Assurance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Continuous API Verification via SSRF-Safe Autonomous Red Agent
                </h2>
                <DiagramFrame caption="Figure 1.6: SSRF-safe Autonomous Red Agent verifying live API gateways, TLS hybrid KEM negotiation, and JWT hygiene with deterministic fallback.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSRF-safe Autonomous Red Agent API verification loop">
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
                    <text x="269" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">2. API &amp; TLS Probing</text>
                    <text x="269" y="61" textAnchor="middle" fontSize="7.9" fill="#243247">Verify ML-KEM negotiation,</text>
                    <text x="269" y="74" textAnchor="middle" fontSize="7.9" fill="#243247">JWT alg:none / confusion,</text>
                    <text x="269" y="87" textAnchor="middle" fontSize="7.9" fill="#243247">and debug route leaks</text>
                    <text x="269" y="116" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Non-Destructive HTTP</text>
                    <line x1="344" y1="77" x2="366" y2="77" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,73 374,77 366,81" fill="#1262C5" />
                    <rect x="374" y="20" width="146" height="114" rx="8" fill="#071B35" />
                    <text x="447" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">3. CBOM Correlation</text>
                    <text x="447" y="61" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Map live finding back to</text>
                    <text x="447" y="74" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">exact Git file, AST node,</text>
                    <text x="447" y="87" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">and eBPF wire flow</text>
                    <text x="447" y="116" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Deterministic Fallback</text>
                    <line x1="520" y1="77" x2="542" y2="77" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,73 550,77 542,81" fill="#0E6942" />
                    <rect x="550" y="20" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Signed Receipt</text>
                    <text x="608" y="61" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Append SHA-256</text>
                    <text x="608" y="74" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit link &amp; open</text>
                    <text x="608" y="87" textAnchor="middle" fontSize="7.9" fill="#1E2D44">reviewed fix PR</text>
                    <text x="608" y="116" textAnchor="middle" fontSize="7.3" fill="#0E6942">Audit-Ready Proof</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 11 Quantum Risk Scoring */}
              <section id="quantum-risk-scoring" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Prioritizing Migration Waves
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Quantum Risk Scoring &amp; Prioritization (Mosca &amp; Qiskit)
                </h2>
                <p>
                  Wave 1 prioritizes external WAN gateways, payment APIs, and cross-region trunks
                  using <code className="font-mono text-[13px]">X25519MLKEM768</code> to stop
                  immediate HNDL capture. Wave 2 targets OAuth2/OIDC IdPs and internal meshes after
                  buffer widening, backed by IBM Qiskit Shor/Grover simulation and Gidney-Ekera
                  resource modeling separated from statutory compliance dates.
                </p>
              </section>

              {/* 12 Audit Chains & Mandates */}
              <section id="audit-mandates" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Verifiable Governance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Tamper-Evident Audit Chains &amp; Global API Mandates
                </h2>
                <p>
                  One append-only SHA-256 audit chain linking CycloneDX 1.6 CBOMs, eBPF telemetry,
                  sandbox verification, and Red-Agent checks supports India DPDP Rules (May 13, 2027),
                  RBI Q-SAFE and CERT-In logging, NSA CNSA 2.0 (Jan 1, 2027), NIST IR 8547, EU DORA,
                  EU CRA (Dec 11, 2027), and PCI-DSS v4.0.
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen Operationalizes Post-Quantum API &amp; Mesh Security
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Available Today (Production Software Platform)
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>6-Language AST, Binary, Cloud &amp; eBPF:</strong> CycloneDX 1.6
                        CBOMs, 11-service AWS API/KMS discovery, and Linux eBPF{" "}
                        <span className="font-mono">libssl</span> wire telemetry.
                      </li>
                      <li>
                        <strong>Agility, Custody &amp; Bubblewrap:</strong>{" "}
                        <span className="font-mono">/cbom/agility</span> fixed-buffer checks,{" "}
                        <span className="font-mono">CWE-338</span> detection,{" "}
                        <span className="font-mono">/code-simulate</span>, and OpenSSL 3.5+ roundtrips.
                      </li>
                      <li>
                        <strong>Red Agent, Qiskit &amp; Audit Chain:</strong> 24/7 SSRF-safe Red
                        Agent, IBM Qiskit risk modeling, and SHA-256 audit receipts.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ API &amp; Mesh Extensions
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>Kubernetes &amp; Envoy PQC Adapters (2027):</strong> Turnkey Helm and
                        Istio/Envoy policies enforcing <span className="font-mono">X25519MLKEM768</span>{" "}
                        and header buffer baselines.
                      </li>
                      <li>
                        <strong>OAuth2 / OIDC ML-DSA Verifier Packs (2027):</strong> Reference gateway
                        plugins for compact ML-DSA-44/65 token introspection.
                      </li>
                      <li>
                        <strong>Multi-Tenant SI Governance Workbench (2028+):</strong> Federated
                        policy and compliance evidence plane for multi-cluster enterprises.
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
                  10-Step Post-Quantum API &amp; Service Mesh Checklist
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
                      to="/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 007: Software Supply Chain PQC <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/products/live-wire-ebpf-probe"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Live-Wire eBPF Probe <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/platform/crypto-agility"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Crypto-Agility Engine <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ API & Service Mesh Briefing"
                heading="Ready to eliminate shadow APIs and deploy hybrid PQC mTLS without HTTP 431 drops?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter eBPF telemetry, buffer agility gating, and sandboxed migration verification."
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
