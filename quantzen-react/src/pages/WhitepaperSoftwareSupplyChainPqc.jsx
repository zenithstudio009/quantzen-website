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

const WP = WHITEPAPERS.find((w) => w.number === "007");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Long-Horizon Code Signing" },
  { id: "threat-model", num: "02", label: "Delivery Threat Model" },
  { id: "fips-204-205", num: "03", label: "ML-DSA & SLH-DSA Signing" },
  { id: "oidc-keyless", num: "04", label: "Ephemeral OIDC & Transparency" },
  { id: "cbom-pr-gates", num: "05", label: "CycloneDX 1.6 PR Gates" },
  { id: "agility-custody", num: "06", label: "Buffer Agility & Custody" },
  { id: "oci-registry", num: "07", label: "OCI Referrers & Registry Sizing" },
  { id: "hermetic-sandbox", num: "08", label: "Hermetic Bubblewrap Builds" },
  { id: "airgap-mirrors", num: "09", label: "Air-Gapped Sovereign Mirrors" },
  { id: "ai-code-security", num: "10", label: "AI Code & Dependency Safety" },
  { id: "slsa-audit-chain", num: "11", label: "SLSA v1.0 & SHA-256 Receipts" },
  { id: "global-mandates", num: "12", label: "CNSA 2.0, EU CRA & DPDP" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "Source & PR Merges",
    "Unsigned commits, AI-suggested deprecated algorithms (MD5, RSA-1024), or hardcoded PEM secrets entering repositories.",
    "Mandatory signed commits plus automated 6-language AST CBOM and /cbom/provenance PR blockers.",
  ],
  [
    "CI/CD Build Runners",
    "Long-lived RSA/ECDSA signing keys leaked via poisoned build scripts, SSRF, or unisolated runner egress.",
    "Ephemeral OIDC workload identity inside fail-closed bubblewrap namespaces with zero outbound network.",
  ],
  [
    "Package & OCI Registries",
    "Forged classical signatures on long-lived base images, Helm charts, or firmware blobs once quantum cryptanalysis matures.",
    "Dual-layer signing using ML-DSA-65 for ephemeral releases anchored to offline SLH-DSA root certificates.",
  ],
  [
    "Client & Admission Verifiers",
    "Fixed 1 KB to 4 KB signature buffers truncating 3,309-byte ML-DSA-65 or 7,856-byte SLH-DSA payloads during updates.",
    "Pre-release /cbom/agility buffer sizing and OpenSSL 3.5+ roundtrip verification before rollout.",
  ],
  [
    "Third-Party Vendor Drops",
    "Opaque compiled .jar, .so, and .dll binaries hiding unpatched OpenSSL forks or weak PRNGs (CWE-338).",
    "Offline binary CBOM inspection paired with signed CycloneDX 1.6 VEX and SLSA provenance checks.",
  ],
];

const ALGORITHM_ROWS = [
  [
    "ML-DSA-65",
    "NIST FIPS 204 (Module-Lattice)",
    "1,952 B pk / 3,309 B sig",
    "Default workhorse for CI/CD ephemeral build certificates, OCI image digests, SLSA attestations, and CycloneDX CBOMs.",
  ],
  [
    "ML-DSA-87",
    "NIST FIPS 204 (Module-Lattice)",
    "2,592 B pk / 4,627 B sig",
    "High-assurance software releases and CNSA 2.0 Category 5 targets across government, defence, and sovereign control planes.",
  ],
  [
    "SLH-DSA-SHA2-128s",
    "NIST FIPS 205 (Stateless Hash)",
    "32 B pk / 7,856 B sig",
    "Conservative offline root CA certificates, package repository root metadata, and immutable release manifests.",
  ],
  [
    "SLH-DSA-SHA2-256f",
    "NIST FIPS 205 (Stateless Hash)",
    "64 B pk / 49,856 B sig",
    "Specialized high-security offline manifest signing where maximum hash-only assurance justifies larger detached signatures.",
  ],
  [
    "LMS / XMSS",
    "NIST SP 800-208 (Stateful Hash)",
    "~60 B pk / ~2.5 KB sig",
    "Bootloaders and HSM-locked firmware roots; avoid in elastic CI runners due to one-time state-sync risk.",
  ],
];

const OCI_ROWS = [
  [
    "COSE Sign1 (Binary)",
    "~140 B",
    "~3,420 B",
    "Minimal binary overhead; ideal for firmware manifests, edge OTA packages, and constrained mirrors.",
  ],
  [
    "JWS / OCI Signature JSON",
    "~1.1 KB",
    "~6.8 KB",
    "Fits inside standard OCI Referrer descriptors and HTTP/2 headers without altering registry MTU settings.",
  ],
  [
    "SLH-DSA-128s Root Bundle",
    "~1.4 KB",
    "~9.8 KB",
    "Cached once per cluster or mirror epoch; never downloaded per pull when chained to short-lived ML-DSA certs.",
  ],
  [
    "CycloneDX 1.6 CBOM + SLSA",
    "15-60 KB (gz)",
    "18-65 KB (gz)",
    "Gzipped OCI attachment fetched asynchronously by policy engines without blocking container pulls.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Generate Unified SBOM + CBOM",
    "Scan 6-language source ASTs and compiled binaries into CycloneDX 1.6 on every pull request.",
  ],
  [
    "2. Gate Fixed-Buffer Overflows",
    "Run /cbom/agility checks to widen C/Java/SQL buffers before ML-DSA or SLH-DSA rollout.",
  ],
  [
    "3. Block CWE-338 & Static Secrets",
    "Enforce /cbom/provenance PR rules rejecting weak PRNGs and hardcoded PEM keys.",
  ],
  [
    "4. Replace Static CI Signing Keys",
    "Adopt ephemeral OIDC workload certificates bound to immutable Git commit SHAs and SPIFFE IDs.",
  ],
  [
    "5. Adopt Dual-Tier PQC Signing",
    "Use ML-DSA-65 for high-velocity OCI/CI builds and offline SLH-DSA for long-lived root anchors.",
  ],
  [
    "6. Isolate Builds in Bubblewrap",
    "Execute compilation and /code-simulate migration diffs inside network-disabled sandboxes.",
  ],
  [
    "7. Decouple OCI Referrers",
    "Attach compact 6.8 KB ML-DSA-65 signatures and gzipped CBOMs as OCI Referrer artifacts.",
  ],
  [
    "8. Verify OpenSSL 3.5+ Roundtrips",
    "Run automated ML-KEM-768 and ML-DSA-65 self-tests as mandatory release gate checks.",
  ],
  [
    "9. Secure Air-Gapped Mirrors",
    "Quarantine vendor binaries with offline CBOM scans and internal SLH-DSA counter-signatures.",
  ],
  [
    "10. Export SHA-256 Audit Chains",
    "Bind SLSA v1.0 provenance and CBOM digests into hash-chained receipts for CNSA 2.0 / EU CRA.",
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
    label: "NIST IR 8547 & SP 800-218 (SSDF): Transition to PQC & Secure Software Development Framework",
    url: "https://csrc.nist.gov/pubs/ir/8547/ipd",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "OpenSSF SLSA v1.0: Supply-chain Levels for Software Artifacts Specification",
    url: "https://slsa.dev/spec/v1.0/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "CNCF SPIFFE & Sigstore: Ephemeral Workload Identity and Keyless Transparency Architecture",
    url: "https://spiffe.io/docs/latest/spiffe-about/overview/",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "OWASP CycloneDX v1.6 Specification: Cryptographic Bill of Materials (CBOM & VEX)",
    url: "https://cyclonedx.org/capabilities/cbom/",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "OCI Distribution Specification v1.1 (Referrers API) & IETF COSE / JWS Standards",
    url: "https://github.com/opencontainers/distribution-spec",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "IETF RFC 8446 & Hybrid Post-Quantum Key Exchange in TLS 1.3 (X25519MLKEM768)",
    url: "https://datatracker.ietf.org/doc/html/rfc8446",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) Software & Firmware Guidance",
    url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  },
  {
    id: "ref-11",
    num: "[11]",
    label: "Regulation (EU) 2024/2847: European Union Cyber Resilience Act (EU CRA, EUR-Lex)",
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  },
  {
    id: "ref-12",
    num: "[12]",
    label: "OWASP Top 10 for Large Language Model & Generative AI Applications (Supply Chain Risks)",
    url: "https://genai.owasp.org/llm-top-10/",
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

export default function WhitepaperSoftwareSupplyChainPqc() {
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
    openDownloadModal(WP, `wp007_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates & Hermetic CI/CD Pipelines (QuantZen Whitepaper 007)"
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
          { name: "Whitepaper 007 · Software Supply Chain PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 007: Software Supply Chain PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 007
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
                Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates,
                and Hermetic CI/CD Pipelines
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry
                  Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for Platform, DevSecOps, and AppSec
                architects securing software delivery for the post-quantum era with NIST FIPS
                204/205 signatures, pre-merge CycloneDX 1.6 CBOM gates, and hermetic Linux{" "}
                <code className="font-mono text-[14px] text-[#8DE4FA]">bubblewrap</code> sandboxes.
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
                  src="/QuantZen_Whitepaper_007_Cover.png"
                  alt="QuantZen Whitepaper 007 cover illustrating Verify, Route, and Prove post-quantum software supply chain architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">ML-DSA &middot; SLH-DSA &middot; SLSA</span>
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
                  Why Classical Code Signing Fails Long-Horizon Software Supply Chains
                </h2>
                <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                  Unlike ephemeral TLS sessions that expire in seconds, software releases,
                  container base images, root CA anchors, and signed firmware binaries carry
                  cryptographic trust commitments lasting a decade or more, making software supply
                  chains an immediate priority for post-quantum modernization.
                </div>
                <p className="mb-4">
                  Every enterprise build pipeline depends on asymmetric signatures: developers sign
                  Git commits, CI runners sign Open Container Initiative (OCI) images and SLSA
                  provenance statements, and package managers verify trust roots before installing
                  dependencies. Under NSA CNSA 2.0 (January 1, 2027 software and firmware gate), the
                  EU Cyber Resilience Act (December 11, 2027), and NIST IR 8547, classical RSA-2048
                  and ECDSA code-signing chains require structured post-quantum transition.
                </p>
                <p>
                  Modernizing delivery pipelines requires uniting four controls: CycloneDX 1.6
                  SBOM + CBOM + VEX pull-request gates, pre-merge fixed-buffer agility validation (
                  <code className="font-mono text-[13px]">/cbom/agility</code>), ephemeral OIDC
                  ML-DSA signing inside network-isolated{" "}
                  <code className="font-mono text-[13px]">bubblewrap</code> sandboxes, and
                  conservative offline SLH-DSA root anchors.
                </p>
              </section>

              {/* 02 Threat Model */}
              <section id="threat-model" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 01 &middot; Delivery Threat Surface
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Threat Model of Modern Software Delivery &amp; Artifact Signing
                </h2>
                <DiagramFrame caption="Figure 1.2: Exposure points across developer commits, shared CI/CD runners, artifact registries, and downstream production verification buffers.">
                  <svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Software supply chain classical and post-quantum compromise vectors">
                    <rect x="0" y="0" width="680" height="170" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="16" width="148" height="70" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                    <text x="88" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7A4600">Developer &amp; Dependencies</text>
                    <text x="88" y="53" textAnchor="middle" fontSize="7.8" fill="#5A3908">Forged RSA/ECDSA commits,</text>
                    <text x="88" y="65" textAnchor="middle" fontSize="7.8" fill="#5A3908">typosquatted packages, AI</text>
                    <text x="88" y="77" textAnchor="middle" fontSize="7.2" fill="#9A5E00">weak-cipher PR drift</text>
                    <line x1="162" y1="51" x2="184" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="184,47 192,51 184,55" fill="#1262C5" />
                    <rect x="192" y="16" width="148" height="70" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                    <text x="266" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">Shared CI/CD Runners</text>
                    <text x="266" y="53" textAnchor="middle" fontSize="7.8" fill="#7F1D1D">Long-lived static signing</text>
                    <text x="266" y="65" textAnchor="middle" fontSize="7.8" fill="#7F1D1D">keys in env vars + network</text>
                    <text x="266" y="77" textAnchor="middle" fontSize="7.2" fill="#991B1B">egress during build</text>
                    <line x1="340" y1="51" x2="362" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="362,47 370,51 362,55" fill="#1262C5" />
                    <rect x="370" y="16" width="148" height="70" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                    <text x="444" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">Artifact &amp; OCI Registries</text>
                    <text x="444" y="53" textAnchor="middle" fontSize="7.8" fill="#243247">Classical signatures valid</text>
                    <text x="444" y="65" textAnchor="middle" fontSize="7.8" fill="#243247">for 10+ yr firmware/OS</text>
                    <text x="444" y="77" textAnchor="middle" fontSize="7.2" fill="#0E4D9C">Quantum Forgery Window</text>
                    <line x1="518" y1="51" x2="540" y2="51" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="540,47 548,51 540,55" fill="#1262C5" />
                    <rect x="548" y="16" width="118" height="70" rx="8" fill="#071B35" />
                    <text x="607" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">Production Fleet</text>
                    <text x="607" y="53" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">Fixed 4 KB verify</text>
                    <text x="607" y="65" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">buffers + unverified</text>
                    <text x="607" y="77" textAnchor="middle" fontSize="7.2" fill="#6BE2F7">runtime binaries</text>
                    <rect x="14" y="98" width="652" height="56" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                    <text x="340" y="117" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">Quantum-Resilient Supply Chain Controls (Verify -&gt; Route -&gt; Prove)</text>
                    <text x="106" y="138" textAnchor="middle" fontSize="7.9" fill="#1E2D44">PR CBOM + /cbom/agility</text>
                    <text x="272" y="138" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Bubblewrap + OIDC SVID</text>
                    <text x="444" y="138" textAnchor="middle" fontSize="7.9" fill="#1E2D44">ML-DSA-65 + SLH-DSA Root</text>
                    <text x="594" y="138" textAnchor="middle" fontSize="7.9" fill="#1E2D44">SLSA + SHA-256 Chain</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Delivery Stage</th>
                        <th className="p-3 font-semibold">Classical &amp; Quantum Compromise Vector</th>
                        <th className="p-3 font-semibold">Post-Quantum Architectural Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {THREAT_ROWS.map(([stage, vec, mit]) => (
                        <tr key={stage} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{stage}</td>
                          <td className="p-3">{vec}</td>
                          <td className="p-3">{mit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 rounded-xl border border-[#F3D9A4] border-l-4 border-l-[#C67A00] bg-[#FFF9EE] p-4 flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#9A5E00] shrink-0 mt-0.5" />
                  <p className="m-0 text-[14px] text-[#3A2A0D]">
                    <strong>Architectural Caution:</strong> Any deployed node or air-gapped system
                    shipped with an immutable RSA-2048 code-signing trust store remains exposed to
                    forged updates once Shor-capable quantum hardware matures unless root rotation
                    is engineered now.
                  </p>
                </div>
              </section>

              {/* 03 FIPS 204 & 205 */}
              <section id="fips-204-205" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 02 &middot; Algorithm Selection
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  NIST FIPS 204 (ML-DSA) &amp; FIPS 205 (SLH-DSA) for Software Artifacts
                </h2>
                <p className="mb-5">
                  Software supply chains benefit from a dual-tier signature hierarchy: compact
                  lattice-based <strong>ML-DSA-65/87</strong> (FIPS 204) for high-frequency CI/CD
                  signing and OCI attestations, paired with stateless hash-based{" "}
                  <strong>SLH-DSA</strong> (FIPS 205) for offline root certificate authorities and
                  long-lived release manifests. Stateless SLH-DSA avoids stateful LMS/XMSS index-reuse
                  failures across elastic CI clusters.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Algorithm</th>
                        <th className="p-3 font-semibold">Standard / Family</th>
                        <th className="p-3 font-semibold">Public Key / Sig Size</th>
                        <th className="p-3 font-semibold">Recommended Supply Chain Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ALGORITHM_ROWS.map(([alg, std, sz, role]) => (
                        <tr key={alg} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{alg}</td>
                          <td className="p-3">{std}</td>
                          <td className="p-3 font-mono text-[12.5px]">{sz}</td>
                          <td className="p-3">{role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 04 OIDC & Transparency */}
              <section id="oidc-keyless" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 03 &middot; Keyless Build Identity
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Ephemeral OIDC Workload Identity &amp; Keyless PQC Transparency Logs
                </h2>
                <DiagramFrame caption="Figure 1.3: Keyless PQC signing flow binding OIDC runner claims to a 10-minute ML-DSA-65 certificate and an immutable Merkle transparency log.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ephemeral OIDC ML-DSA-65 signing and transparency log">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="87" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. CI/CD Build Runner</text>
                    <text x="87" y="61" textAnchor="middle" fontSize="7.8" fill="#354760">Hermetic job requests</text>
                    <text x="87" y="74" textAnchor="middle" fontSize="7.8" fill="#354760">signed OIDC identity</text>
                    <text x="87" y="87" textAnchor="middle" fontSize="7.8" fill="#354760">token (repo + SHA + ref)</text>
                    <rect x="26" y="102" width="122" height="22" rx="4" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="87" y="116" textAnchor="middle" fontSize="7.2" fill="#1262C5">0 Static Signing Keys</text>
                    <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                    <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                    <text x="266" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8DE4FA">2. Ephemeral PQC CA</text>
                    <text x="266" y="61" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">Verifies OIDC claims,</text>
                    <text x="266" y="74" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">mints 10-min X.509 cert</text>
                    <text x="266" y="87" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">with ML-DSA-65 pubkey</text>
                    <rect x="202" y="102" width="128" height="22" rx="4" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="266" y="116" textAnchor="middle" fontSize="7.2" fill="#6BE2F7">SLH-DSA Root Chained</text>
                    <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                    <rect x="372" y="20" width="144" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="444" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Artifact Signing</text>
                    <text x="444" y="61" textAnchor="middle" fontSize="7.8" fill="#243247">Signs OCI digest, binary</text>
                    <text x="444" y="74" textAnchor="middle" fontSize="7.8" fill="#243247">bundle &amp; CycloneDX 1.6</text>
                    <text x="444" y="87" textAnchor="middle" fontSize="7.8" fill="#243247">CBOM; wipes RAM key</text>
                    <rect x="384" y="102" width="120" height="22" rx="4" fill="#FFFFFF" stroke="#9BD9F2" />
                    <text x="444" y="116" textAnchor="middle" fontSize="7.2" fill="#0E4D9C">3,309B ML-DSA-65 Sig</text>
                    <line x1="516" y1="78" x2="538" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="538,74 546,78 538,82" fill="#0E6942" />
                    <rect x="546" y="20" width="120" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="606" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0E6942">4. Transparency Log</text>
                    <text x="606" y="61" textAnchor="middle" fontSize="7.8" fill="#1E2D44">Append-only SHA-256</text>
                    <text x="606" y="74" textAnchor="middle" fontSize="7.8" fill="#1E2D44">Merkle tree + signed</text>
                    <text x="606" y="87" textAnchor="middle" fontSize="7.8" fill="#1E2D44">timestamp proof</text>
                    <rect x="556" y="102" width="100" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="606" y="116" textAnchor="middle" fontSize="7.2" fill="#0E6942">Offline Verifiable</text>
                  </svg>
                </DiagramFrame>
                <p>
                  Protecting OIDC token exchanges with hybrid{" "}
                  <code className="font-mono text-[13px]">X25519MLKEM768</code> TLS 1.3 and pinning
                  short-lived ML-DSA-65 certificates to exact repository URIs, commit SHAs, and
                  SPIFFE workload IDs eliminates static private key sprawl across CI runners.
                </p>
              </section>

              {/* 05 CBOM PR Gates */}
              <section id="cbom-pr-gates" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 04 &middot; Continuous PR Inventory
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Unified CycloneDX 1.6 SBOM + CBOM + VEX in Pull-Request Gates
                </h2>
                <DiagramFrame caption="Figure 1.4: Fail-closed pull-request pipeline uniting 6-language AST scanning, compiled binary analysis, and signed CycloneDX 1.6 export.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pull request CycloneDX 1.6 CBOM gate">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="144" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="86" y="41" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">Pull Request Commit</text>
                    <text x="86" y="59" textAnchor="middle" fontSize="7.8" fill="#354760">6-Lang Source + Lockfiles</text>
                    <text x="86" y="72" textAnchor="middle" fontSize="7.8" fill="#354760">+ Compiled .jar/.so/.exe</text>
                    <text x="86" y="85" textAnchor="middle" fontSize="7.8" fill="#354760">+ Container Layers</text>
                    <rect x="26" y="102" width="120" height="22" rx="4" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="86" y="116" textAnchor="middle" fontSize="7.1" fill="#1262C5">Deterministic Trigger</text>
                    <line x1="158" y1="78" x2="180" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="180,74 188,78 180,82" fill="#1262C5" />
                    <rect x="188" y="20" width="160" height="116" rx="8" fill="#071B35" />
                    <text x="268" y="41" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8DE4FA">QuantZen Verify Gate</text>
                    <text x="268" y="59" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">Tree-sitter AST (6 langs)</text>
                    <text x="268" y="72" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">/cbom/agility Buffer Scan</text>
                    <text x="268" y="85" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">/cbom/provenance CWE-338</text>
                    <rect x="200" y="102" width="136" height="22" rx="4" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="268" y="116" textAnchor="middle" fontSize="7.1" fill="#6BE2F7">Zero Secret Printing</text>
                    <line x1="348" y1="78" x2="370" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="370,74 378,78 370,82" fill="#1262C5" />
                    <rect x="378" y="20" width="144" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="450" y="41" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">Policy Decision</text>
                    <text x="450" y="59" textAnchor="middle" fontSize="7.8" fill="#243247">Block new MD5 / SHA-1 /</text>
                    <text x="450" y="72" textAnchor="middle" fontSize="7.8" fill="#243247">hardcoded keys / undersized</text>
                    <text x="450" y="85" textAnchor="middle" fontSize="7.8" fill="#243247">char[] signature buffers</text>
                    <rect x="390" y="102" width="120" height="22" rx="4" fill="#FFF4DF" stroke="#E5B96D" />
                    <text x="450" y="116" textAnchor="middle" fontSize="7.1" fill="#8A5300">Fail-Closed PR Check</text>
                    <line x1="522" y1="78" x2="544" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="544,74 552,78 544,82" fill="#0E6942" />
                    <rect x="552" y="20" width="114" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="609" y="41" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0E6942">Signed Artifacts</text>
                    <text x="609" y="59" textAnchor="middle" fontSize="7.8" fill="#1E2D44">CycloneDX 1.6 JSON</text>
                    <text x="609" y="72" textAnchor="middle" fontSize="7.8" fill="#1E2D44">SBOM + CBOM + VEX</text>
                    <text x="609" y="85" textAnchor="middle" fontSize="7.8" fill="#1E2D44">attached to OCI tag</text>
                    <rect x="562" y="102" width="94" height="22" rx="4" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="609" y="116" textAnchor="middle" fontSize="7.1" fill="#0E6942">ML-DSA Attested</text>
                  </svg>
                </DiagramFrame>
                <p>
                  Fusing 6-language Tree-sitter AST parsing (C/C++, Java, Kotlin, Go, Python,
                  JS/TS), lockfile dependency graphs, and offline binary inspection (
                  <code className="font-mono text-[13px]">.jar</code>,{" "}
                  <code className="font-mono text-[13px]">.war</code>,{" "}
                  <code className="font-mono text-[13px]">.so</code>,{" "}
                  <code className="font-mono text-[13px]">.dll</code>,{" "}
                  <code className="font-mono text-[13px]">.exe</code>) ensures cryptographic
                  regressions are caught in pull requests alongside VEX exploitability context.
                </p>
              </section>

              {/* 06 Buffer Agility & Custody */}
              <section id="agility-custody" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 05 &middot; Pre-Merge Safety
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Pre-Merge Buffer Agility (<code className="font-mono text-[22px]">/cbom/agility</code>) &amp; Key Custody Provenance
                </h2>
                <p>
                  Fixed C/C++ <code className="font-mono text-[13px]">uint8_t signature[256]</code>{" "}
                  buffers, Java <code className="font-mono text-[13px]">ByteBuffer</code> caps, and
                  SQL <code className="font-mono text-[13px]">VARCHAR</code> columns overflow under
                  3,309-byte ML-DSA-65 and 7,856-byte SLH-DSA-128s payloads. Pre-merge{" "}
                  <code className="font-mono text-[13px]">/cbom/agility</code> and{" "}
                  <code className="font-mono text-[13px]">/cbom/provenance</code> gates flag
                  undersized buffers, hardcoded PEM secrets,{" "}
                  <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs, and
                  non-constant-time comparisons before code ever reaches release branches.
                </p>
              </section>

              {/* 07 OCI Registry Sizing */}
              <section id="oci-registry" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 06 &middot; Registry &amp; Artifact Architecture
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  OCI Container Manifests, COSE/JWS Payloads &amp; Registry Sizing
                </h2>
                <DiagramFrame caption="Figure 1.5: OCI Referrers model decoupling immutable multi-arch container layers from compact ML-DSA-65 signatures and CycloneDX 1.6 CBOM metadata.">
                  <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OCI container registry referrers for ML-DSA and CBOM">
                    <rect x="0" y="0" width="680" height="156" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="16" width="212" height="124" rx="9" fill="#071B35" />
                    <text x="120" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">OCI Image Index &amp; Layers</text>
                    <rect x="28" y="51" width="184" height="34" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="120" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">Immutable SHA-256 Digest</text>
                    <text x="120" y="78" textAnchor="middle" fontSize="7.2" fill="#9BD9F2">sha256:9f84...c21a (multi-arch)</text>
                    <rect x="28" y="93" width="184" height="34" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                    <text x="120" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">Application &amp; Runtime Layers</text>
                    <text x="120" y="120" textAnchor="middle" fontSize="7.2" fill="#C9DCF2">Unchanged binary footprint</text>
                    <line x1="226" y1="68" x2="262" y2="48" stroke="#1262C5" strokeWidth="1.6" />
                    <line x1="226" y1="78" x2="262" y2="108" stroke="#0E6942" strokeWidth="1.6" />
                    <rect x="262" y="16" width="204" height="58" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="364" y="35" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#071B35">OCI Referrer: ML-DSA-65 Sig</text>
                    <text x="364" y="50" textAnchor="middle" fontSize="7.7" fill="#243247">COSE/JWS payload: 1,952B pk +</text>
                    <text x="364" y="62" textAnchor="middle" fontSize="7.7" fill="#243247">3,309B sig (~6.8 KB total JSON)</text>
                    <rect x="262" y="82" width="204" height="58" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="364" y="101" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#071B35">OCI Referrer: CBOM + SLSA</text>
                    <text x="364" y="116" textAnchor="middle" fontSize="7.7" fill="#354760">CycloneDX 1.6 CBOM + SBOM +</text>
                    <text x="364" y="128" textAnchor="middle" fontSize="7.7" fill="#354760">SLSA v1.0 provenance (gzipped)</text>
                    <line x1="466" y1="45" x2="496" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                    <line x1="466" y1="111" x2="496" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                    <rect x="496" y="16" width="170" height="124" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="581" y="39" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">Cluster Admission</text>
                    <text x="581" y="59" textAnchor="middle" fontSize="7.8" fill="#1E2D44">1. Fetch tiny 7 KB sig</text>
                    <text x="581" y="73" textAnchor="middle" fontSize="7.8" fill="#1E2D44">2. Verify ML-DSA-65 chain</text>
                    <text x="581" y="87" textAnchor="middle" fontSize="7.8" fill="#1E2D44">3. Check CBOM policy</text>
                    <rect x="510" y="103" width="142" height="24" rx="4" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="581" y="118" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0E6942">&lt;15 ms Cache Verify</text>
                  </svg>
                </DiagramFrame>

                <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead className="bg-[#071B35] text-white">
                      <tr>
                        <th className="p-3 font-semibold">Artifact Envelope</th>
                        <th className="p-3 font-semibold">Classical ECDSA P-256</th>
                        <th className="p-3 font-semibold">Hybrid / ML-DSA-65</th>
                        <th className="p-3 font-semibold">Registry &amp; Admission Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {OCI_ROWS.map(([env, cls, pqc, imp]) => (
                        <tr key={env} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                          <td className="p-3 font-semibold text-[#071B35]">{env}</td>
                          <td className="p-3 font-mono text-[12.5px]">{cls}</td>
                          <td className="p-3 font-mono text-[12.5px]">{pqc}</td>
                          <td className="p-3">{imp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 08 Hermetic Sandbox */}
              <section id="hermetic-sandbox" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 07 &middot; Isolated Build Execution
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Hermetic Build Sandboxes (<code className="font-mono text-[22px]">bubblewrap</code>) &amp; Reproducible Verification
                </h2>
                <DiagramFrame caption="Figure 1.6: Fail-closed Linux bubblewrap build and PQC migration sandbox isolating inputs, disabling network egress, and verifying reproducible digests.">
                  <svg viewBox="0 0 680 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hermetic Linux bubblewrap sandbox pipeline">
                    <rect x="0" y="0" width="680" height="152" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="18" width="146" height="114" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="87" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. Input Pinning</text>
                    <text x="87" y="59" textAnchor="middle" fontSize="7.8" fill="#354760">Read-only source tree,</text>
                    <text x="87" y="72" textAnchor="middle" fontSize="7.8" fill="#354760">locked dependency cache,</text>
                    <text x="87" y="85" textAnchor="middle" fontSize="7.8" fill="#354760">fixed SOURCE_DATE_EPOCH</text>
                    <text x="87" y="114" textAnchor="middle" fontSize="7.2" fill="#1262C5">Zero Dynamic Fetches</text>
                    <line x1="160" y1="75" x2="182" y2="75" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="182,71 190,75 182,79" fill="#1262C5" />
                    <rect x="190" y="18" width="152" height="114" rx="8" fill="#071B35" />
                    <text x="266" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Build</text>
                    <text x="266" y="59" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">Linux --unshare-all,</text>
                    <text x="266" y="72" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">dropped net namespace,</text>
                    <text x="266" y="85" textAnchor="middle" fontSize="7.8" fill="#E2EEF9">clean ephemeral tmpfs</text>
                    <text x="266" y="114" textAnchor="middle" fontSize="7.2" fill="#6BE2F7">Fail-Closed Isolation</text>
                    <line x1="342" y1="75" x2="364" y2="75" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="364,71 372,75 364,79" fill="#1262C5" />
                    <rect x="372" y="18" width="148" height="114" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="446" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Crypto Self-Tests</text>
                    <text x="446" y="59" textAnchor="middle" fontSize="7.8" fill="#243247">/code-simulate diff test,</text>
                    <text x="446" y="72" textAnchor="middle" fontSize="7.8" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                    <text x="446" y="85" textAnchor="middle" fontSize="7.8" fill="#243247">&amp; ML-DSA-65 roundtrip</text>
                    <text x="446" y="114" textAnchor="middle" fontSize="7.2" fill="#0E4D9C">Reproducible Digest</text>
                    <line x1="520" y1="75" x2="542" y2="75" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="542,71 550,75 542,79" fill="#0E6942" />
                    <rect x="550" y="18" width="116" height="114" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="608" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0E6942">4. Signed Release</text>
                    <text x="608" y="59" textAnchor="middle" fontSize="7.8" fill="#1E2D44">Emit SLSA provenance,</text>
                    <text x="608" y="72" textAnchor="middle" fontSize="7.8" fill="#1E2D44">CBOM + ML-DSA sig,</text>
                    <text x="608" y="85" textAnchor="middle" fontSize="7.8" fill="#1E2D44">human release sign-off</text>
                    <text x="608" y="114" textAnchor="middle" fontSize="7.2" fill="#0E6942">Zero Unpinned Code</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 09 Air-Gapped Mirrors */}
              <section id="airgap-mirrors" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 08 &middot; Sovereign &amp; Regulated Enclaves
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Air-Gapped Sovereign Mirrors &amp; Offline SLH-DSA Root Ceremonies
                </h2>
                <p>
                  Regulated sovereign enclaves quarantine upstream packages in an offline DMZ,
                  inspect vendor <code className="font-mono text-[13px]">.jar/.so</code> archives
                  with local binary CBOM scanners, countersign validated intake drops with internal
                  ML-DSA-87 keys, and anchor private OCI transparency mirrors to hardware-held
                  SLH-DSA root ceremonies with zero outbound network telemetry.
                </p>
              </section>

              {/* 10 AI Code & Dependency Security */}
              <section id="ai-code-security" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 09 &middot; Securing AI-Driven Delivery
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Securing AI-Assisted Code Generation &amp; Dependency Supply Chains
                </h2>
                <p>
                  AI coding assistants accelerate delivery but can reintroduce{" "}
                  <code className="font-mono text-[13px]">AES/ECB</code>,{" "}
                  <code className="font-mono text-[13px]">SHA-1</code>,{" "}
                  <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs, or
                  hallucinated packages. Deterministic AST CBOM gates, pinned private mirrors,
                  sandboxed <code className="font-mono text-[13px]">/code-simulate</code> diffs, and
                  SSRF-safe Red Agents ensure human reviewers only approve verified, policy-compliant
                  changes.
                </p>
              </section>

              {/* 11 SLSA & SHA-256 Audit Chain */}
              <section id="slsa-audit-chain" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 10 &middot; Non-Repudiation Evidence
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Tamper-Evident SLSA v1.0 Provenance &amp; SHA-256 Audit Receipts
                </h2>
                <DiagramFrame caption="Figure 1.7: Append-only SHA-256 hash-chained pipeline ledger linking PR CBOM verification, hermetic sandbox builds, and ML-DSA/SLH-DSA signatures.">
                  <svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hash-chained SLSA v1.0 provenance and SHA-256 audit ledger">
                    <rect x="0" y="0" width="680" height="148" rx="8" fill="#FFFFFF" />
                    <rect x="14" y="20" width="150" height="106" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                    <text x="89" y="41" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#071B35">Event N-1: PR Verify</text>
                    <text x="89" y="58" textAnchor="middle" fontSize="7.7" fill="#354760">AST + CBOM + /cbom/agility</text>
                    <text x="89" y="71" textAnchor="middle" fontSize="7.7" fill="#354760">pass with 0 weak PRNGs</text>
                    <rect x="24" y="88" width="130" height="24" rx="4" fill="#FFFFFF" stroke="#D7E3F1" />
                    <text x="89" y="103" textAnchor="middle" fontSize="7.1" fill="#1262C5">H_prev: sha256(a4f1...)</text>
                    <line x1="164" y1="73" x2="188" y2="73" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="188,69 196,73 188,77" fill="#1262C5" />
                    <rect x="196" y="20" width="156" height="106" rx="8" fill="#071B35" />
                    <text x="274" y="41" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#8DE4FA">Event N: Hermetic Build</text>
                    <text x="274" y="58" textAnchor="middle" fontSize="7.7" fill="#E2EEF9">Bubblewrap digest + SLSA</text>
                    <text x="274" y="71" textAnchor="middle" fontSize="7.7" fill="#E2EEF9">v1.0 + OpenSSL 3.5+ pass</text>
                    <rect x="206" y="88" width="136" height="24" rx="4" fill="#0E2E57" stroke="#13BCE5" />
                    <text x="274" y="103" textAnchor="middle" fontSize="7.1" fill="#6BE2F7">H_n = sha256(H_prev || data)</text>
                    <line x1="352" y1="73" x2="376" y2="73" stroke="#1262C5" strokeWidth="1.6" />
                    <polygon points="376,69 384,73 376,77" fill="#1262C5" />
                    <rect x="384" y="20" width="148" height="106" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                    <text x="458" y="41" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#071B35">Event N+1: Release Gate</text>
                    <text x="458" y="58" textAnchor="middle" fontSize="7.7" fill="#243247">ML-DSA-65 OCI sign +</text>
                    <text x="458" y="71" textAnchor="middle" fontSize="7.7" fill="#243247">human approval receipt</text>
                    <rect x="394" y="88" width="128" height="24" rx="4" fill="#FFFFFF" stroke="#9BD9F2" />
                    <text x="458" y="103" textAnchor="middle" fontSize="7.1" fill="#0E4D9C">H_n+1 = sha256(H_n || sig)</text>
                    <line x1="532" y1="73" x2="554" y2="73" stroke="#0E6942" strokeWidth="1.6" />
                    <polygon points="554,69 562,73 554,77" fill="#0E6942" />
                    <rect x="562" y="20" width="104" height="106" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                    <text x="614" y="41" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0E6942">PQC Checkpoint</text>
                    <text x="614" y="58" textAnchor="middle" fontSize="7.6" fill="#1E2D44">Offline SLH-DSA</text>
                    <text x="614" y="71" textAnchor="middle" fontSize="7.6" fill="#1E2D44">epoch anchor for</text>
                    <text x="614" y="84" textAnchor="middle" fontSize="7.6" fill="#1E2D44">auditor replay</text>
                    <rect x="570" y="96" width="88" height="20" rx="4" fill="#FFFFFF" stroke="#B5E6CE" />
                    <text x="614" y="109" textAnchor="middle" fontSize="6.9" fill="#0E6942">Non-Repudiation</text>
                  </svg>
                </DiagramFrame>
              </section>

              {/* 12 Global Mandates */}
              <section id="global-mandates" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 11 &middot; Regulatory &amp; Standards Alignment
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  Global Mandate Convergence: CNSA 2.0, EU CRA, NIST SSDF &amp; India DPDP
                </h2>
                <p>
                  One CycloneDX 1.6 CBOM, SLSA v1.0 provenance, and PQC signing workflow supports NSA
                  CNSA 2.0 (January 1, 2027 software and firmware gate), EU Cyber Resilience Act
                  (December 11, 2027), NIST IR 8547 and SP 800-218 (SSDF), and India DPDP Rules
                  (May 13, 2027) alongside RBI Q-SAFE and CERT-In logging mandates.
                </p>
              </section>

              {/* 13 QuantZen Approach */}
              <section id="quantzen-approach" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                </p>
                <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                  How QuantZen Operationalizes PQC Software Supply Chain Security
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
                        <strong>Hermetic Bubblewrap &amp; OpenSSL 3.5+:</strong> Fail-closed{" "}
                        <span className="font-mono">/code-simulate</span> diffs and live{" "}
                        <span className="font-mono">ML-KEM-768</span> /{" "}
                        <span className="font-mono">ML-DSA-65</span> roundtrips.
                      </li>
                      <li>
                        <strong>Cloud, eBPF, Qiskit &amp; Red Agent:</strong> Read-only 11-service
                        AWS discovery, Linux eBPF <span className="font-mono">libssl</span> probes,
                        SSRF-safe Red Agent, and SHA-256 audit chains.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                      Planned 2027+ Supply Chain Extensions
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                      <li>
                        <strong>OCI &amp; CI Signing Connectors (2027):</strong> Native GitHub Actions,
                        GitLab CI, and OCI Referrer adapters emitting ML-DSA-65 signatures and SLSA
                        v1.0 provenance.
                      </li>
                      <li>
                        <strong>Multi-Tenant SI Workbench (2028):</strong> White-label governance
                        plane for system integrators managing multi-enterprise PQC delivery.
                      </li>
                      <li>
                        <strong>Supplier Attestation Portal (2029):</strong> Two-sided cryptographic
                        readiness exchange verifying upstream vendor CBOM and VEX attestations.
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
                  10-Step Post-Quantum Software Supply Chain Checklist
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
                      to="/whitepapers/pqc-migration-banking-payment-sovereign-cloud"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Whitepaper 006: Banking &amp; Sovereign Cloud PQC <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/platform/cbom-cryptographic-discovery"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      CBOM &amp; Cryptographic Discovery <ArrowRight size={13} />
                    </Link>
                    <Link
                      to="/solutions/secure-devops"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      Secure DevOps Solutions <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ Supply Chain & DevSecOps Briefing"
                heading="Ready to embed CycloneDX CBOM gates and hermetic PQC verification into CI/CD?"
                body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter AST discovery, buffer agility gating, and sandboxed migration verification."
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
