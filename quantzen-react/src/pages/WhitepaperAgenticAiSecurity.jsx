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

const WP = WHITEPAPERS.find((w) => w.number === "005");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Why Autonomous AI Expands Risk" },
  { id: "threat-model", num: "02", label: "Multi-Agent Threat Model" },
  { id: "workload-identity", num: "03", label: "SPIFFE, mTLS & ML-DSA Identity" },
  { id: "vault-isolation", num: "04", label: "Ephemeral Credentials & Vaults" },
  { id: "mcp-hybrid-tls", num: "05", label: "MCP Buses & Hybrid TLS 1.3" },
  { id: "sandbox-gates", num: "06", label: "Bubblewrap & Policy Gates" },
  { id: "artifact-provenance", num: "07", label: "Models, Weights & RAG Provenance" },
  { id: "ai-infrastructure", num: "08", label: "AI Clusters & Sovereign Clouds" },
  { id: "autonomous-red-agent", num: "09", label: "SSRF-Safe Red Agent Testing" },
  { id: "audit-trails", num: "10", label: "Hash-Chained Audit Receipts" },
  { id: "runtime-cbom", num: "11", label: "AI Runtime CBOM & Buffer Limits" },
  { id: "standards-compliance", num: "12", label: "NIST AI RMF, EU AI Act & CNSA 2.0" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Accelerates Readiness" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "Indirect Prompt Injection",
    "Untrusted instructions inside documents, tickets, or MCP payloads coerce tool execution.",
    "Deterministic allowlists, schema checks, and human approval gates outside the LLM.",
  ],
  [
    "Confused Deputy Token Abuse",
    "Static personal access tokens or broad OAuth scopes enable unauthorized writes across APIs.",
    "Short-lived, scope-attenuated capability tokens tied to user + agent SVID claims.",
  ],
  [
    "SSRF & Metadata Pivoting",
    "Outbound HTTP/webhook tools probe 169.254.169.254 or private RFC 1918 control planes.",
    "Pre-connect DNS pinning, private CIDR blocklists, and isolated network namespaces.",
  ],
  [
    "Inter-Agent & MCP Spoofing",
    "Unverified tool servers mutate tool schemas ('rug-pull') or inject forged agent completions.",
    "Mutual TLS with SPIFFE SVIDs and ML-DSA signed tool manifests pinned by SHA-256.",
  ],
  [
    "HNDL Archive Capture",
    "Adversaries harvest classical ECDHE traffic containing prompts, codebases, and PII for future CRQCs.",
    "Hybrid X25519MLKEM768 TLS 1.3 and ML-KEM-1024 envelope encryption at rest.",
  ],
];

const IDENTITY_ROWS = [
  [
    "ECDSA P-256 SVID",
    "Classical X.509",
    "64 B / 64 B",
    "Legacy baseline; compact and fast today, vulnerable to Shor's algorithm on future CRQCs.",
  ],
  [
    "ML-DSA-44",
    "NIST FIPS 204",
    "1,312 B / 2,420 B",
    "Level 2 stateless PQC signature for high-frequency internal microservice SVIDs.",
  ],
  [
    "ML-DSA-65",
    "NIST FIPS 204",
    "1,952 B / 3,309 B",
    "Recommended Level 3 enterprise default for agent certificates, MCP attestation, and OIDC tokens.",
  ],
  [
    "SLH-DSA-128s",
    "NIST FIPS 205",
    "32 B / 7,856 B",
    "Conservative hash-based signature for offline root CAs and long-lived release manifests.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Inventory Agent Crypto (CBOM)",
    "Scan all agent runtimes, MCP servers, and inference proxies to generate a CycloneDX 1.6 CBOM.",
  ],
  [
    "2. Eliminate Standing API Keys",
    "Replace static environment secrets with short-lived, scope-attenuated capability grants.",
  ],
  [
    "3. Isolate Secrets Behind a Vault",
    "Ensure raw OAuth/API credentials never enter LLM context windows or conversation logs.",
  ],
  [
    "4. Deploy Workload Identity (SVIDs)",
    "Bind every agent role to a short-lived SPIFFE identity attested at process or container launch.",
  ],
  [
    "5. Enable Hybrid TLS 1.3",
    "Enforce X25519MLKEM768 across orchestrators, MCP buses, and RAG vector databases.",
  ],
  [
    "6. Pin & Sign MCP Tool Schemas",
    "Verify SHA-256 and ML-DSA signatures on tool manifests to block runtime schema tampering.",
  ],
  [
    "7. Enforce Kernel Sandboxing",
    "Run code analysis and file tools inside bubblewrap or seccomp with read-only mounts and network controls.",
  ],
  [
    "8. Guard Against SSRF & Pivoting",
    "Validate resolved target IPs against RFC 1918 and cloud metadata ranges before every outbound fetch.",
  ],
  [
    "9. Sign Models & RAG Pipelines",
    "Verify safetensors weights and ingestion hashes before loading models or retrieval corpora.",
  ],
  [
    "10. Emit Hash-Chained Audit Logs",
    "Record delegator ID, policy hash, and SHA-256 chain links for every autonomous action.",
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
    label: "NIST AI 600-1: Artificial Intelligence Risk Management Framework (Generative AI Profile)",
    url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "OWASP Top 10 for Large Language Model & Generative AI Applications",
    url: "https://genai.owasp.org/llm-top-10/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "CNCF SPIFFE & SPIRE: Secure Production Identity Framework for Everyone",
    url: "https://spiffe.io/docs/latest/spiffe-about/overview/",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "OpenSSF SLSA: Supply-chain Levels for Software Artifacts Specification",
    url: "https://slsa.dev/spec/v1.0/",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "IETF RFC 8446 & Hybrid Post-Quantum Key Exchange (X25519MLKEM768)",
    url: "https://datatracker.ietf.org/doc/html/rfc8446",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "OWASP CycloneDX v1.6 Specification (CBOM & ML-BOM Support)",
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
    label: "Regulation (EU) 2024/1689: European Union Artificial Intelligence Act (EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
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

export default function WhitepaperAgenticAiSecurity() {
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
    openDownloadModal(WP, `wp005_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Securing Agentic AI Systems in the Post-Quantum Era: Cryptographic Identity, Ephemeral Credentials & Zero-Trust Execution (QuantZen Whitepaper 005)"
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
          { name: "Whitepaper 005 · Agentic AI & PQC Security", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 005: Agentic AI &amp; PQC Security</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 005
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
                Securing Agentic AI Systems in the Post-Quantum Era
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution, and
                  Quantum-Safe Governance for Autonomous Workflows
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page architectural guide for AI security architects, CISOs, and
                platform teams securing autonomous agents, MCP tool buses, and sovereign AI
                infrastructure against credential abuse, prompt injection, and Harvest Now, Decrypt
                Later (HNDL) threats.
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
                  src="/QuantZen_Whitepaper_005_Cover.png"
                  alt="QuantZen Whitepaper 005 cover illustrating five-layer post-quantum security for Agentic AI systems"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">SPIFFE &middot; ML-KEM &middot; ML-DSA</span>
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
                  Why Autonomous AI Expands the Cryptographic Attack Surface
                </h2>
                <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                  Agentic AI turns static software pipelines into goal-directed loops that select
                  tools, hold delegated credentials, and exchange reasoning traces across network
                  boundaries. Securing them demands deterministic cryptographic boundaries that hold
                  even under prompt manipulation and future quantum decryption.
                </div>
                <p className="mb-4">
                  Enterprise coding assistants, autonomous security triage bots, and multi-agent
                  orchestrators frequently authenticate using standing API keys or broad service
                  tokens placed in environment variables. Because autonomous agents consume
                  untrusted external text from repositories, tickets, emails, and RAG vector
                  stores, indirect prompt injection can hijack tool selection and turn ambient
                  credentials into immediate lateral movement.
                </p>
                <p>
                  Simultaneously, agentic telemetry, proprietary source code, regulated personal
                  data, and retrieval indices traverse orchestrators, Model Context Protocol (MCP)
                  servers, and GPU clusters continuously. Adversaries harvesting classical TLS 1.2
                  or ECDHE sessions today can decrypt long-lived corporate archives once a
                  cryptographically relevant quantum computer (CRQC) arrives.
                </p>
              </section>

              {/* 02 Threat Model */}
              <section id="threat-model" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Adversary Mechanics
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Threat Model of Multi-Agent &amp; Tool-Calling Workflows
                </h2>
                <DiagramFrame caption="Figure 1.2: Attack chain from untrusted context ingestion to lateral exfiltration and HNDL capture, mapped to QuantZen defense-in-depth control points.">
                  <svg viewBox="0 0 680 182" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agentic AI cryptographic threat vectors">
                    <rect x="0" y="0" width="680" height="182" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="144" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                    <text x="86" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7A4600">1. Untrusted Context</text>
                    <text x="86" y="57" textAnchor="middle" fontSize="8" fill="#5A3908">Poisoned RAG doc, email,</text>
                    <text x="86" y="69" textAnchor="middle" fontSize="8" fill="#5A3908">or external MCP response</text>
                    <line x1="158" y1="51" x2="184" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,47 192,51 184,55" fill="#1262C5" />
                    <rect x="192" y="20" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                    <text x="266" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">2. Confused Deputy</text>
                    <text x="266" y="57" textAnchor="middle" fontSize="8" fill="#243247">Agent invokes tool using</text>
                    <text x="266" y="69" textAnchor="middle" fontSize="8" fill="#243247">broad static OAuth / API key</text>
                    <line x1="340" y1="51" x2="366" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="366,47 374,51 366,55" fill="#1262C5" />
                    <rect x="374" y="20" width="142" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                    <text x="445" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">3. Lateral Exfiltration</text>
                    <text x="445" y="57" textAnchor="middle" fontSize="8" fill="#7F1D1D">SSRF to metadata IP or</text>
                    <text x="445" y="69" textAnchor="middle" fontSize="8" fill="#7F1D1D">unscoped cloud DB mutation</text>
                    <line x1="516" y1="51" x2="542" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="542,47 550,51 542,55" fill="#1262C5" />
                    <rect x="550" y="20" width="116" height="62" rx="8" fill="#071B35" />
                    <text x="608" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">4. HNDL Archive</text>
                    <text x="608" y="57" textAnchor="middle" fontSize="8" fill="#E2EEF9">Classical TLS traces</text>
                    <text x="608" y="69" textAnchor="middle" fontSize="8" fill="#E2EEF9">harvested for future</text>
                    <rect x="14" y="104" width="652" height="62" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="340" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">QuantZen Defense-in-Depth Control Points</text>
                    <text x="115" y="146" textAnchor="middle" fontSize="8" fill="#1E2D44">Prompt &amp; Tool Boundary</text>
                    <text x="115" y="158" textAnchor="middle" fontSize="7.7" fill="#4A5D78">Schema &amp; Allowlist Gate</text>
                    <text x="275" y="146" textAnchor="middle" fontSize="8" fill="#1E2D44">Identity &amp; Vault Layer</text>
                    <text x="275" y="158" textAnchor="middle" fontSize="7.7" fill="#4A5D78">Ephemeral Scoped Grants</text>
                    <text x="438" y="146" textAnchor="middle" fontSize="8" fill="#1E2D44">Kernel Sandbox</text>
                    <text x="438" y="158" textAnchor="middle" fontSize="7.7" fill="#4A5D78">SSRF &amp; Namespace Isolation</text>
                    <text x="588" y="146" textAnchor="middle" fontSize="8" fill="#1E2D44">PQC Wire &amp; Audit</text>
                    <text x="588" y="158" textAnchor="middle" fontSize="7.7" fill="#4A5D78">ML-KEM + SHA-256 Chain</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Threat Vector</th>
                        <th className="p-3 font-semibold">Failure Mechanism</th>
                        <th className="p-3 font-semibold">Cryptographic &amp; Architectural Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      {THREAT_ROWS.map(([vec, fail, ctrl]) => (
                        <tr key={vec} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{vec}</td>
                          <td className="p-3">{fail}</td>
                          <td className="p-3">{ctrl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-[#F3D9A4] border-l-4 border-l-[#C67A00] bg-[#FFF9EE] p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#9A5E00] shrink-0 mt-0.5" />
                  <p className="m-0 text-[14px] text-[#3A2A0D]">
                    <strong>Architectural Warning:</strong> Natural-language system prompts are
                    advisory, not cryptographic boundaries. Any control that relies on the LLM
                    choosing not to leak a secret already present in its process memory will fail
                    under adversarial inputs.
                  </p>
                </div>
              </section>

              {/* 03 Workload Identity */}
              <section id="workload-identity" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Cryptographic Identity
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Cryptographic Workload Identity: SPIFFE, mTLS &amp; ML-DSA
                </h2>
                <p className="mb-4">
                  Zero-trust agentic platforms replace standing API keys with short-lived SPIFFE
                  Verifiable Identity Documents (SVIDs) issued via platform attestation. Every
                  agent role receives a scoped identity (for example{" "}
                  <code className="font-mono text-[13px] bg-[#F1F6FC] px-1.5 py-0.5 rounded">
                    spiffe://quantzen.internal/ns/prod/agent/cbom-scanner
                  </code>
                  ) chained with an attenuated human-delegation claim so downstream APIs verify both
                  workload provenance and user authorization.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Identity Primitive</th>
                        <th className="p-3 font-semibold">Standard</th>
                        <th className="p-3 font-semibold">Key / Sig Size</th>
                        <th className="p-3 font-semibold">Role in Agentic AI Infrastructure</th>
                      </tr>
                    </thead>
                    <tbody>
                      {IDENTITY_ROWS.map(([prim, std, sz, role]) => (
                        <tr key={prim} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{prim}</td>
                          <td className="p-3">{std}</td>
                          <td className="p-3 font-mono text-[12.5px]">{sz}</td>
                          <td className="p-3">{role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 04 Vault Isolation */}
              <section id="vault-isolation" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Zero-Trust Secret Handling
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Ephemeral Credentials, Vault Isolation &amp; Secret Redaction
                </h2>
                <p className="mb-4">
                  Under the capability broker pattern, prompts and agent tool definitions reference
                  only opaque logical handles (<code className="font-mono text-[13px]">cred_ref</code>
                  ). An AEAD-encrypted vault (such as Fernet AES-HMAC or KMS-backed envelope keys)
                  validates the agent SVID, delegating user, method allowlist, and TTL before
                  injecting a single-purpose credential downstream and scrubbing secrets from
                  responses before they re-enter the LLM context window.
                </p>
                <DiagramFrame caption="Figure 1.3: Capability broker isolating AEAD-encrypted secrets from LLM prompts, tool logs, and external responses.">
                  <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capability broker vault isolation diagram">
                    <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="18" width="182" height="140" rx="9" fill="#F8FBFF" stroke="#BFD9F7" strokeWidth="1.2" />
                    <text x="107" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">LLM Reasoning Plane</text>
                    <rect x="30" y="50" width="154" height="34" rx="6" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="107" y="65" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="#071B35">Sees: opaque handle</text>
                    <text x="107" y="77" textAnchor="middle" fontSize="7.8" fill="#1262C5">cred_ref: &quot;crm_read_01&quot;</text>
                    <rect x="30" y="94" width="154" height="50" rx="6" fill="#FFF4DF" stroke="#E5B96D" />
                    <text x="107" y="112" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8A5300">Zero Secret Exposure</text>
                    <text x="107" y="125" textAnchor="middle" fontSize="7.6" fill="#5A3908">Raw OAuth/API keys never</text>
                    <text x="107" y="136" textAnchor="middle" fontSize="7.6" fill="#5A3908">enter prompt or trace logs</text>
                    <line x1="198" y1="88" x2="238" y2="88" stroke="#1262C5" strokeWidth="1.8" />
                    <polygon points="238,84 246,88 238,92" fill="#1262C5" />
                    <rect x="246" y="18" width="212" height="140" rx="9" fill="#071B35" />
                    <text x="352" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Encrypted Capability Broker</text>
                    <rect x="262" y="50" width="180" height="44" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="352" y="67" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#FFFFFF">1. Verify Policy &amp; Scope</text>
                    <text x="352" y="80" textAnchor="middle" fontSize="7.7" fill="#C9DCF2">SPIFFE ID + TTL &lt;= 120s + Method</text>
                    <rect x="262" y="102" width="180" height="44" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                    <text x="352" y="119" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#FFFFFF">2. AEAD Vault Unwrap</text>
                    <text x="352" y="132" textAnchor="middle" fontSize="7.7" fill="#C9DCF2">Fernet / KMS Decrypt + Redact Out</text>
                    <line x1="458" y1="88" x2="498" y2="88" stroke="#0E6942" strokeWidth="1.8" />
                    <polygon points="498,84 506,88 498,92" fill="#0E6942" />
                    <rect x="506" y="18" width="158" height="140" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="585" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Target API / MCP</text>
                    <rect x="520" y="54" width="130" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="585" y="71" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">Hybrid mTLS 1.3</text>
                    <text x="585" y="84" textAnchor="middle" fontSize="7.5" fill="#4A5D78">X25519MLKEM768</text>
                    <rect x="520" y="104" width="130" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="585" y="121" textAnchor="middle" fontSize="8" fontWeight="700" fill="#071B35">Sanitized Result</text>
                    <text x="585" y="134" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Tokens stripped pre-LLM</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 05 MCP & Hybrid TLS */}
              <section id="mcp-hybrid-tls" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Protocol &amp; Transport Security
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Securing MCP, Agent-to-Agent Buses &amp; Hybrid TLS 1.3
                </h2>
                <p className="mb-4">
                  Standardizing agent ingress, egress, and Model Context Protocol (MCP) connections on
                  hybrid TLS 1.3 (<code className="font-mono text-[13px]">X25519MLKEM768</code>) in
                  OpenSSL 3.5+ protects JSON-RPC tool traffic against HNDL capture while preserving
                  classical security guarantees. Simultaneously, pinning SHA-256 and ML-DSA
                  signatures on registered MCP tool schemas defeats runtime &ldquo;rug-pull&rdquo;
                  mutations where an upstream server silently alters tool descriptions.
                </p>
              </section>

              {/* 06 Sandboxed Execution */}
              <section id="sandbox-gates" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Runtime Containment
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Sandboxed Execution &amp; Deterministic Policy Gates
                </h2>
                <p className="mb-4">
                  When agents inspect untrusted repositories, execute static analyzers, or verify
                  cryptographic migrations, fail-closed Linux kernel isolation via{" "}
                  <code className="font-mono text-[13px]">bubblewrap</code>, seccomp BPF filters,
                  read-only mounts, and unshared network namespaces prevents malicious build scripts
                  or symlink escapes from reaching host secrets.
                </p>
                <DiagramFrame caption="Figure 1.4: Fail-closed execution funnel combining JSON schema validation, allowlist gates, bubblewrap namespaces, and audit receipts.">
                  <svg viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox pipeline">
                    <rect x="0" y="0" width="680" height="166" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="24" width="138" height="118" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="85" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Proposed Action</text>
                    <text x="85" y="68" textAnchor="middle" fontSize="8" fill="#354760">Agent emits structured</text>
                    <text x="85" y="81" textAnchor="middle" fontSize="8" fill="#354760">tool call + arguments</text>
                    <rect x="28" y="96" width="114" height="32" rx="5" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="85" y="116" textAnchor="middle" fontSize="7.6" fill="#1262C5">JSON Schema Check</text>
                    <line x1="154" y1="83" x2="178" y2="83" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="178,79 186,83 178,87" fill="#1262C5" />
                    <rect x="186" y="24" width="150" height="118" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="261" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Deterministic Policy</text>
                    <text x="261" y="68" textAnchor="middle" fontSize="8" fill="#243247">Path, URL &amp; command</text>
                    <text x="261" y="81" textAnchor="middle" fontSize="8" fill="#243247">allowlist + SSRF block</text>
                    <rect x="198" y="96" width="126" height="32" rx="5" fill="#071B35" />
                    <text x="261" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#8DE4FA">Fail-Closed Default</text>
                    <line x1="336" y1="83" x2="360" y2="83" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="360,79 368,83 360,87" fill="#1262C5" />
                    <rect x="368" y="24" width="150" height="118" rx="8" fill="#071B35" />
                    <text x="443" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">Bubblewrap Sandbox</text>
                    <text x="443" y="68" textAnchor="middle" fontSize="8" fill="#C9DCF2">Read-only rootfs, private</text>
                    <text x="443" y="81" textAnchor="middle" fontSize="8" fill="#C9DCF2">PID/net ns, seccomp BPF</text>
                    <rect x="380" y="96" width="126" height="32" rx="5" fill="#1262C5" />
                    <text x="443" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Bounded CPU &amp; I/O</text>
                    <line x1="518" y1="83" x2="542" y2="83" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,79 550,83 542,87" fill="#0E6942" />
                    <rect x="550" y="24" width="114" height="118" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="607" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Audit Receipt</text>
                    <text x="607" y="68" textAnchor="middle" fontSize="8" fill="#1E2D44">SHA-256 chain</text>
                    <text x="607" y="81" textAnchor="middle" fontSize="8" fill="#1E2D44">entry + ML-DSA</text>
                    <rect x="562" y="96" width="90" height="32" rx="5" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="607" y="116" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0E6942">Verifiable Proof</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 07 Artifact Provenance */}
              <section id="artifact-provenance" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Supply-Chain Integrity
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Cryptographic Provenance for Models, Weights &amp; RAG Corpora
                </h2>
                <p>
                  Production AI pipelines require unified provenance spanning foundation weights
                  (<code className="font-mono text-[13px]">safetensors</code> rather than unsafe{" "}
                  <code className="font-mono text-[13px]">pickle</code> checkpoints), signed SLSA
                  build attestations, per-document RAG ingestion digests with tenant ACL tags, and
                  CycloneDX 1.6 ML-BOM + CBOM manifests covering every inference SDK dependency.
                </p>
              </section>

              {/* 08 AI Infrastructure PQC */}
              <section id="ai-infrastructure" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Infrastructure Readiness
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Post-Quantum Readiness for AI Clusters &amp; Sovereign Clouds
                </h2>
                <p>
                  GPU inference gateways, east-west KV-cache fabrics, and vector databases holding
                  regulated PII or proprietary embeddings face 10-to-25-year confidentiality horizons.
                  Combine <code className="font-mono text-[13px]">X25519MLKEM768</code> TLS 1.3 with
                  session resumption for low-latency token streaming, AES-256-GCM data encryption,
                  and ML-KEM-1024 KMS key wrapping while auditing reverse-proxy header buffers for
                  larger PQC certificate chains.
                </p>
              </section>

              {/* 09 Autonomous Red Agent */}
              <section id="autonomous-red-agent" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Continuous Security Testing
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Autonomous Security Verification &amp; Bounded Red-Teaming
                </h2>
                <p className="mb-4">
                  Bounded autonomous Red Agents continuously verify hybrid PQC TLS support, API
                  auth hygiene, and CBOM drift using SSRF-safe DNS validation, non-destructive
                  probes, deterministic fallback paths when upstream LLMs are unavailable, and
                  human-reviewed remediation diffs.
                </p>
                <DiagramFrame caption="Figure 1.5: SSRF-safe autonomous Red Agent loop correlating live wire probes with CBOM intelligence before human sign-off.">
                  <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded autonomous Red Agent verification loop">
                    <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                    <rect x="16" y="22" width="150" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="91" y="45" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">1. Scope &amp; SSRF Guard</text>
                    <text x="91" y="65" textAnchor="middle" fontSize="8" fill="#354760">Validate target DNS, block</text>
                    <text x="91" y="78" textAnchor="middle" fontSize="8" fill="#354760">RFC1918 &amp; link-local IPs,</text>
                    <text x="91" y="91" textAnchor="middle" fontSize="8" fill="#354760">enforce rate &amp; depth cap</text>
                    <text x="91" y="117" textAnchor="middle" fontSize="7.5" fill="#1262C5">Non-Destructive Mode</text>
                    <line x1="166" y1="79" x2="188" y2="79" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="188,75 196,79 188,83" fill="#1262C5" />
                    <rect x="196" y="22" width="150" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="271" y="45" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. Active Wire &amp; API Probe</text>
                    <text x="271" y="65" textAnchor="middle" fontSize="8" fill="#243247">Inspect TLS 1.3 KEM</text>
                    <text x="271" y="78" textAnchor="middle" fontSize="8" fill="#243247">negotiation, cert chains,</text>
                    <text x="271" y="91" textAnchor="middle" fontSize="8" fill="#243247">and JWT / OAuth hygiene</text>
                    <text x="271" y="117" textAnchor="middle" fontSize="7.5" fill="#0E4D9C">OpenSSL 3.5+ / eBPF</text>
                    <line x1="346" y1="79" x2="368" y2="79" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="368,75 376,79 368,83" fill="#1262C5" />
                    <rect x="376" y="22" width="144" height="114" rx="8" fill="#071B35" />
                    <text x="448" y="45" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">3. Evidence Synthesis</text>
                    <text x="448" y="65" textAnchor="middle" fontSize="8" fill="#E2EEF9">Correlate findings with</text>
                    <text x="448" y="78" textAnchor="middle" fontSize="8" fill="#E2EEF9">CycloneDX CBOM &amp; AST</text>
                    <text x="448" y="91" textAnchor="middle" fontSize="8" fill="#E2EEF9">dependency call graphs</text>
                    <text x="448" y="117" textAnchor="middle" fontSize="7.5" fill="#6BE2F7">Deterministic Fallback</text>
                    <line x1="520" y1="79" x2="542" y2="79" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,75 550,79 542,83" fill="#0E6942" />
                    <rect x="550" y="22" width="114" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="607" y="45" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#0E6942">4. Human Review</text>
                    <text x="607" y="65" textAnchor="middle" fontSize="8" fill="#1E2D44">Signed proof +</text>
                    <text x="607" y="78" textAnchor="middle" fontSize="8" fill="#1E2D44">patch PR staged</text>
                    <text x="607" y="91" textAnchor="middle" fontSize="8" fill="#1E2D44">in sandbox</text>
                    <text x="607" y="117" textAnchor="middle" fontSize="7.5" fill="#0E6942">No Blind Auto-Push</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 10 Audit Trails */}
              <section id="audit-trails" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Forensic Provenance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Tamper-Evident Audit Trails &amp; Non-Repudiation Receipts
                </h2>
                <p>
                  Hash-chained execution logs bind each autonomous tool call to the delegating human
                  principal, active policy digest, and previous event hash via SHA-256, anchored
                  periodically with ML-DSA-65 signatures so neither compromised runtimes nor
                  post-incident edits can rewrite forensic history.
                </p>
              </section>

              {/* 11 Runtime CBOM */}
              <section id="runtime-cbom" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Codebase &amp; Runtime Visibility
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Quantifying AI Runtime CBOM &amp; Cryptographic Agility Friction
                </h2>
                <p>
                  Generating a CycloneDX 1.6 CBOM across Python orchestrators, TypeScript frontends,
                  Go/Rust sidecars, and C/C++ inference libraries surfaces hardcoded legacy ciphers,{" "}
                  <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs used for session
                  nonces, and fixed-size header or database buffers before hybrid PQC migration.
                </p>
              </section>

              {/* 12 Standards & Compliance */}
              <section id="standards-compliance" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Global Governance
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Regulatory &amp; Standards Alignment (NIST AI RMF, EU AI Act, CNSA 2.0)
                </h2>
                <p>
                  Combining SPIFFE workload identity, AEAD vault isolation, CycloneDX CBOMs, and
                  hash-chained audit trails satisfies overlapping mandates across NIST AI 600-1,
                  OWASP LLM Top 10, EU AI Act automatic logging requirements, India DPDP Rules
                  safeguards, and NSA CNSA 2.0 / NIST IR 8547 quantum transition timelines.
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen Accelerates Agentic AI &amp; PQC Readiness
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                      Available Today (Production Software Platform)
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>6-Language AST &amp; Binary CBOM:</strong> CycloneDX 1.6 discovery,{" "}
                        <span className="font-mono">CWE-338</span> PRNG detection, and buffer-agility
                        scoring across AI runtimes.
                      </li>
                      <li>
                        <strong>Fernet AEAD Vault &amp; Dual-Mode Hub:</strong> Isolates encrypted
                        integration credentials from agent prompts with Live and Sandbox modes.
                      </li>
                      <li>
                        <strong>Bubblewrap Sandbox &amp; SHA-256 Audit Chain:</strong> Fail-closed
                        namespace execution, OpenSSL 3.5+ PQC verification, SSRF-safe Red Agent
                        checks, and IBM Qiskit modeling.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ Agentic &amp; Cloud Roadmap
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>PQC SVID Federation (2027):</strong> Native SPIFFE/SPIRE hybrid
                        ML-DSA-65 workload identity brokers across multi-cluster agent meshes.
                      </li>
                      <li>
                        <strong>MCP Manifest Attestation Registry (2027):</strong> Hardware-rooted
                        signing and drift quarantine for enterprise MCP tool catalogs.
                      </li>
                      <li>
                        <strong>Confidential GPU &amp; KMS Connectors (2028+):</strong> Turnkey
                        ML-KEM-1024 key wrapping for distributed inference and vector stores.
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
                  10-Step Agentic AI &amp; PQC Security Checklist &amp; References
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
                      to="/whitepapers/adding-pqc-to-firmware-embedded-designs"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 004: Firmware &amp; Embedded PQC <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/platform/agentic-ai-security"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Agentic AI Security Architecture <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/secure-ai-agents"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Secure AI Agents Solutions <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ Agentic AI & PQC Security Briefing"
                heading="Hardening autonomous AI workflows for post-quantum compliance?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for CBOM discovery, vault isolation architecture, and PQC readiness roadmapping."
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
