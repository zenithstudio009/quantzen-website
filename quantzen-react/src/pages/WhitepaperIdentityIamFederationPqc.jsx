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

const WP = WHITEPAPERS.find((w) => w.number === "012");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Identity Planes & Quantum Risk" },
  { id: "threat-model", num: "02", label: "Identity Adversary Model" },
  { id: "protocol-sizing", num: "03", label: "NIST PQC Protocol Sizing" },
  { id: "fido2-passkeys", num: "04", label: "FIDO2 Passkeys & RP Agility" },
  { id: "openssh-bastions", num: "05", label: "OpenSSH ML-KEM Bastions" },
  { id: "kerberos-pkinit", num: "06", label: "Kerberos PKINIT & LDAPS" },
  { id: "saml-oidc-buffers", num: "07", label: "SAML, OIDC & Buffer Agility" },
  { id: "pam-custody", num: "08", label: "PAM Custody, CWE-338 & AWS IAM" },
  { id: "unified-identity-cbom", num: "09", label: "Unified AST, Binary & eBPF CBOM" },
  { id: "sandbox-simulation", num: "10", label: "Bubblewrap & OpenSSL 3.5+ Tests" },
  { id: "mosca-qiskit-waves", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Red Agent, Audit & Global Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "OpenSSH & PAM Bastions",
    "Pure Curve25519 KEX exposes recorded admin terminal sessions and forwarded secrets to CRQC decryption.",
    "Mandate mlkem768x25519-sha256 KEX and inventory static SSH host/user keys via AST and binary CBOMs.",
  ],
  [
    "SAML 2.0 / OIDC IdPs",
    "Static RSA-2048/ECDSA IdP signing keys in JWKS or SAML metadata enable future Golden SAML token forgery.",
    "Audit fixed header/cookie buffers (/cbom/agility), deploy KMS-backed ML-DSA signing, and test in bubblewrap.",
  ],
  [
    "FIDO2 / WebAuthn",
    "Hardware-bound P-256 passkey roots and COSE attestation schemas lack storage or framing for 2.4 to 3.3 KB signatures.",
    "Verify RP database/JSON claim limits and design dual-stack P-256 + ML-DSA enrollment migrations cleanly.",
  ],
  [
    "Kerberos & Active Directory",
    "UDP/88 PKINIT and RC4/AES-128 tickets break under Shor (PKINIT DH/ECDH) or fail MTU fragmentation limits.",
    "Enforce TCP/88 KDC transport, AES-256-CTS-HMAC-SHA1-96/SHA-384, and hybrid ML-KEM PKINIT readiness.",
  ],
  [
    "OAuth Apps & PAM Scripts",
    "Hardcoded client secrets, static API tokens, and CWE-338 PKCE/state PRNGs allow immediate session hijack.",
    "Run /cbom/provenance and 11-service AWS IAM/Secrets discovery without GetSecretValue.",
  ],
];

const SIZING_ROWS = [
  [
    "ECDSA P-256 / Ed25519",
    "65 B / 32 B",
    "64 B",
    "Retire Alone: Baseline for FIDO2, JWT ES256, SSH; retain only inside hybrid paths.",
  ],
  [
    "ML-KEM-768 (FIPS 203)",
    "1,184 B",
    "1,088 B",
    "Default KEX: Powers OpenSSH mlkem768x25519-sha256 and IdP TLS 1.3 X25519MLKEM768.",
  ],
  [
    "ML-DSA-44 (FIPS 204)",
    "1,312 B",
    "2,420 B",
    "Constrained Auth: Candidate for FIDO2/COSE assertions and latency-sensitive OIDC tokens.",
  ],
  [
    "ML-DSA-65 (FIPS 204)",
    "1,952 B",
    "3,309 B",
    "Enterprise Standard: Primary IdP SAML/JWT signer and SSH CA leaf/intermediate certs.",
  ],
  [
    "SLH-DSA (FIPS 205)",
    "32 to 64 B",
    "7.8 to 49.8 KB",
    "Root Anchors: Ideal for offline SSH CAs and long-lived federation trust anchors.",
  ],
];

const FIDO_ROWS = [
  [
    "CTAP2 Transport Framing",
    "64-byte USB HID packets and BLE GATT MTU carry 64 B signatures in 2 to 3 frames.",
    "2.4 to 3.3 KB ML-DSA assertions require multi-frame CTAP2 chaining and higher BLE/NFC timeout tolerances.",
  ],
  [
    "Authenticator Flash & RAM",
    "Resident passkeys store ~128 bytes of key metadata per credential slot.",
    "ML-DSA-44/65 keys expand per-credential NV storage; enterprise tokens need >=32 KB resident-key headroom.",
  ],
  [
    "RP Database Columns",
    "credential_public_key VARCHAR(256) or fixed VARBINARY(512) schemas.",
    "Truncates 1,312 to 1,952 B COSE public keys silently; expand columns to VARBINARY(4096) or BLOB.",
  ],
  [
    "MDS Attestation Chains",
    "X.509 ECDSA attestation roots verified against FIDO Metadata Service (MDS).",
    "Size RP attestation verifiers for multi-kilobyte ML-DSA attestation certs and hybrid composite roots.",
  ],
];

const AGILITY_ROWS = [
  [
    "SAML 2.0 HTTP-Redirect",
    "URL query caps (~2,048 to 8,192 B) in browsers, WAFs, and legacy SP endpoints.",
    "ML-DSA-65 XMLDSig assertions break URL limits; switch to HTTP-POST or SAML Artifact Binding.",
  ],
  [
    "Browser Session Cookies",
    "Storing signed OIDC ID/access JWTs directly inside RFC 6265 cookies (4,096 B max).",
    "Truncated ML-DSA JWTs loop login endlessly; store an opaque 32 B session ID in cookies + server Redis/DB.",
  ],
  [
    "NGINX / Envoy / ALB",
    "Default large_client_header_buffers 4 8k or 8 KB Authorization header limits.",
    "Returns HTTP 431 on multi-claim ML-DSA Bearer tokens; raise proxy header caps to >=16 KB or use opaque tokens.",
  ],
  [
    "C / Java / Go IAM SDKs",
    "ByteBuffer.allocate(2048) or char sig[512] inside PAM/OIDC plugins.",
    "Fails signature decoding on ML-DSA JWKS/SAML; widen buffers via /cbom/agility and dynamic allocation.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build an Identity-to-Wire CBOM",
    "Correlate 6-language auth AST, PAM/SSH binaries, 11-service AWS IAM posture, and eBPF libssl probes.",
  ],
  [
    "2. Enable OpenSSH Hybrid KEX",
    "Enforce mlkem768x25519-sha256 on bastions and SFTP servers to stop SSH HNDL session capture.",
  ],
  [
    "3. Upgrade IdP & LDAPS TLS 1.3",
    "Move SSO endpoints and directory listeners from TLS 1.2 to hybrid X25519MLKEM768 with eBPF verification.",
  ],
  [
    "4. Adopt Opaque Browser Cookies",
    "Keep RFC 6265 cookies as 32 B opaque session handles and bind SAML via Artifact or HTTP-POST.",
  ],
  [
    "5. Widen Claim & RP Buffers",
    "Run /cbom/agility to expand fixed 512-4,096 B JWT, SAML, proxy header, and WebAuthn RP columns to >=16 KB.",
  ],
  [
    "6. Force Kerberos TCP/88 + AES-256",
    "Retire RC4/AES-128 Kerberos types and set udp_preference_limit = 0 before PKINIT PQC rollouts.",
  ],
  [
    "7. Remove Hardcoded OAuth/SSH Keys",
    "Use /cbom/provenance to migrate repository client secrets and static SSH keys into KMS/HSM custody.",
  ],
  [
    "8. Block CWE-338 PKCE/Nonce PRNGs",
    "Enforce CSPRNGs for PKCE code_verifier, OAuth state, OIDC nonce, and reset tokens in CI.",
  ],
  [
    "9. Verify in Bubblewrap First",
    "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 roundtrips and dual-JWKS fallbacks via /code-simulate.",
  ],
  [
    "10. Anchor SHA-256 Audit Proof",
    "Continuously probe authorized IdP edges with Red Agent and export hash-chained DPDP / CNSA 2.0 receipts.",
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
    label: "OpenSSH Release Notes & Post-Quantum Hybrid Key Exchange (mlkem768x25519-sha256)",
    url: "https://www.openssh.com/pq.html",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "W3C Web Authentication (WebAuthn) & FIDO Alliance CTAP2 Specifications",
    url: "https://www.w3.org/TR/webauthn-3/",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "IETF RFC 4556: Public Key Cryptography for Initial Authentication in Kerberos (PKINIT)",
    url: "https://www.rfc-editor.org/rfc/rfc4556",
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
    label: "Regulation (EU) 2022/2554 (DORA) & Reserve Bank of India (RBI) IT Governance Master Direction",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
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

export default function WhitepaperIdentityIamFederationPqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp012_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation: FIDO2 Agility, OpenSSH ML-KEM, Kerberos PKINIT & SAML/OIDC Buffers (QuantZen Whitepaper 012)"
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
          { name: "Whitepaper 012 · Identity, IAM & Federation PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 012: Identity, IAM &amp; Federation PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 012
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  Hybrid FIDO2 WebAuthn Attestation, OpenSSH ML-KEM Bastions, Kerberos PKINIT,
                  SAML and OIDC Token Agility, and Privileged Credential Provenance
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for IAM architects, zero-trust security
                leads, PAM and directory engineers, and CISOs modernizing FIDO2 passkeys, OpenSSH
                bastions, Kerberos PKINIT, and SAML/OIDC federation to NIST PQC without workforce
                lockouts, HTTP 431 drops, or silent credential-custody failures.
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
                  src="/QuantZen_Whitepaper_012_Cover.png"
                  alt="QuantZen Whitepaper 012 cover illustrating Verify, Route, and Prove post-quantum identity, IAM, FIDO2 passkey, OpenSSH ML-KEM, Kerberos PKINIT, and SAML/OIDC federation architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">FIDO2 &middot; OpenSSH &middot; SAML/OIDC</span>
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
                    Why Identity Planes Are the First Quantum Breach Target
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    Modern zero-trust networks replaced perimeter firewalls with cryptographic
                    identity: FIDO2 WebAuthn passkeys, OpenSSH jump hosts, Kerberos PKINIT domain
                    controllers, and federated SAML 2.0 / OIDC trust anchors. Every authorization
                    decision now hinges on RSA, ECDSA, or Ed25519 signatures and classical key
                    exchange.
                  </div>
                  <p className="mb-4">
                    Quantum risk hits identity planes through two mechanisms. First, passive Harvest
                    Now, Decrypt Later (HNDL) collection targets interactive OpenSSH sessions,
                    Kerberos <code className="font-mono text-[13px]">PKINIT</code> key exchanges,
                    LDAPS binds, and OIDC authorization code exchanges whose encrypted traffic can be
                    archived today and decrypted later by a CRQC running Shor&apos;s algorithm.
                  </p>
                  <p>
                    Second, long-lived trust anchors, including SAML IdP signing certificates,
                    hardware passkey attestation roots, SSH Certificate Authorities, and PAM vault
                    master keys, carry multi-year rotation lifetimes. Migrating them to NIST FIPS
                    203 (<code className="font-mono text-[13px]">ML-KEM</code>), FIPS 204 (
                    <code className="font-mono text-[13px]">ML-DSA</code>), and FIPS 205 (
                    <code className="font-mono text-[13px]">SLH-DSA</code>) expands credential
                    payloads from 64 bytes to 2.4 to 4.6 KB, breaking 4 KB browser cookies, UDP
                    Kerberos packets, CTAP2 hardware buffers, and relying-party schemas.
                  </p>
                </section>

                {/* 02 Threat Model */}
                <section id="threat-model" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; Authentication, Federation &amp; Trust Anchor Threats
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Identity Adversary Model: Forged Root Assertions, Ticket Replay &amp; HNDL
                  </h2>
                  <DiagramFrame caption="Figure 1.2: HNDL and future signing-key forgery path against classical identity planes mapped to QuantZen Verify, Route, and Prove controls.">
                    <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Identity plane HNDL and forgery threat flow">
                      <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                      <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">1. Credential &amp; SSH Capture</text>
                      <text x="87" y="55" textAnchor="middle" fontSize="7.9" fill="#5A3908">Recorded SSH KEX, PKINIT</text>
                      <text x="87" y="67" textAnchor="middle" fontSize="7.9" fill="#5A3908">and OIDC JWKS public keys</text>
                      <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                      <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="266" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. Trust Anchor Exposure</text>
                      <text x="266" y="55" textAnchor="middle" fontSize="7.9" fill="#243247">Static SAML IdP certs, root</text>
                      <text x="266" y="67" textAnchor="middle" fontSize="7.9" fill="#243247">SSH CAs &amp; PAM vault keys</text>
                      <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                      <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                      <text x="445" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">3. CRQC Key Recovery</text>
                      <text x="445" y="55" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">Shor derives RSA/ECDSA</text>
                      <text x="445" y="67" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">IdP private signing keys</text>
                      <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                      <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35" />
                      <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">4. Forged Federation</text>
                      <text x="608" y="55" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Golden SAML tickets,</text>
                      <text x="608" y="67" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">admin IAM impersonation</text>
                      <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="340" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#0E6942">QuantZen Identity, IAM &amp; Federation Defense-in-Depth Controls</text>
                      <text x="108" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Identity CBOM</text>
                      <text x="108" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AST + AWS IAM + eBPF</text>
                      <text x="270" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Custody &amp; PRNG Gate</text>
                      <text x="270" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Block CWE-338 &amp; Hardcoded Keys</text>
                      <text x="440" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Claim Buffer Sizing</text>
                      <text x="440" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">SAML, OIDC, FIDO2 &amp; SSH</text>
                      <text x="592" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Verifiable Proof</text>
                      <text x="592" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Identity Plane</th>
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
                    NIST FIPS 203/204/205 Sizing Across Identity &amp; Federation Protocols
                  </h2>
                  <p className="mb-5">
                    Identity protocols transmit keys and signatures inside tightly bounded envelopes:
                    1,472-byte UDP Kerberos frames, 4,096-byte browser{" "}
                    <code className="font-mono text-[13px]">Set-Cookie</code> limits, 64-byte HID
                    CTAP2 USB reports, and 8 KB HTTP reverse-proxy header buffers. Quantifying exact
                    NIST footprints prevents authentication outages.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">NIST PQC Primitive</th>
                          <th className="p-3 font-semibold">Public Key</th>
                          <th className="p-3 font-semibold">Sig / Ciphertext</th>
                          <th className="p-3 font-semibold">Identity Protocol Fit &amp; Engineering Impact</th>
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

                {/* 04 FIDO2 & Passkeys */}
                <section id="fido2-passkeys" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; Hardware Authenticators &amp; Relying-Party Readiness
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    FIDO2, WebAuthn Passkeys &amp; Hardware Authenticator Attestation Agility
                  </h2>
                  <p className="mb-5">
                    Hardware security keys and platform passkeys issued today remain active in
                    regulated enterprises for 5 to 10 years. Preparing Relying Party (RP) schemas,
                    CTAP2 transport tolerances, and multi-credential enrollment policies avoids
                    brittle lock-in as PQC COSE algorithms standardize.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">FIDO2 Component</th>
                          <th className="p-3 font-semibold">Classical Assumption (P-256 / Ed25519)</th>
                          <th className="p-3 font-semibold">Post-Quantum Constraint &amp; Agile Design</th>
                        </tr>
                      </thead>
                      <tbody>
                        {FIDO_ROWS.map(([comp, cls, pq]) => (
                          <tr key={comp} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{comp}</td>
                            <td className="p-3">{cls}</td>
                            <td className="p-3">{pq}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 05 OpenSSH ML-KEM Bastions */}
                <section id="openssh-bastions" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; Privileged Shell &amp; Git Transport Protection
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    OpenSSH ML-KEM Hybrid Key Exchange &amp; Bastion Certificate Migration
                  </h2>
                  <DiagramFrame caption="Figure 1.3: Post-quantum authentication and federation architecture uniting FIDO2 agility, OpenSSH mlkem768x25519-sha256 bastions, and artifact-bound SAML/OIDC IdPs.">
                    <svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-quantum authentication and federation flow">
                      <rect x="0" y="0" width="680" height="174" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35" />
                      <text x="94" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Workforce &amp; Passkey</text>
                      <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="94" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">FIDO2 / WebAuthn</text>
                      <text x="94" y="83" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Hybrid ES256 + ML-DSA COSE</text>
                      <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                      <text x="94" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">OpenSSH Bastion Client</text>
                      <text x="94" y="132" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">mlkem768x25519-sha256</text>
                      <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="220,64 228,68 220,72" fill="#1262C5" />
                      <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="182,114 174,118 182,122" fill="#0E6942" />
                      <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="340" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">Transport &amp; Binding Guardrails</text>
                      <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="69" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">X25519MLKEM768 IdP TLS 1.3</text>
                      <text x="340" y="82" textAnchor="middle" fontSize="7.4" fill="#354760">Protects OIDC codes &amp; PKINIT TCP/88</text>
                      <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="119" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">SAML Artifact &amp; 16 KB Buffers</text>
                      <text x="340" y="132" textAnchor="middle" fontSize="7.4" fill="#354760">Avoids 4 KB cookie &amp; HTTP 431 drops</text>
                      <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="498,64 506,68 498,72" fill="#1262C5" />
                      <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="460,114 452,118 460,122" fill="#0E6942" />
                      <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="586" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Sovereign IdP &amp; Cloud IAM</text>
                      <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">KMS/HSM ML-DSA Sign</text>
                      <text x="586" y="83" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Offline SLH-DSA Trust Root</text>
                      <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Short-Lived IAM Role</text>
                      <text x="586" y="132" textAnchor="middle" fontSize="7.4" fill="#4A5D78">CSPRNG PKCE + Zero Static Keys</text>
                    </svg>
                  </DiagramFrame>
                  <p>
                    Enabling <code className="font-mono text-[13px]">mlkem768x25519-sha256</code> in{" "}
                    <code className="font-mono text-[13px]">sshd_config</code> and client configs
                    stops passive HNDL capture of privileged shell, Git-over-SSH, and SFTP batch
                    sessions immediately while replacing static{" "}
                    <code className="font-mono text-[13px]">authorized_keys</code> with short-lived
                    SSH certificates backed by KMS/HSM custody.
                  </p>
                </section>

                {/* 06 Kerberos PKINIT & LDAPS */}
                <section id="kerberos-pkinit" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 05 &middot; Enterprise Directory &amp; Domain Controller Security
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Kerberos PKINIT, Active Directory &amp; LDAPS Directory Modernization
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Forcing TCP/88 &amp; AES-256 Tickets
                      </h3>
                      <p className="text-[14px]">
                        Oversized PQC <code className="font-mono text-[12.5px]">PKINIT</code> (RFC
                        4556) AS-REQ messages drop silently over UDP/88 behind stateful firewalls.
                        Setting <code className="font-mono text-[12.5px]">udp_preference_limit = 0</code>{" "}
                        forces TCP/88 upfront alongside <code className="font-mono text-[12.5px]">AES256-CTS-HMAC-SHA1-96</code>.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        LDAPS Hybrid TLS 1.3 Protection
                      </h3>
                      <p className="text-[14px]">
                        Upgrading TCP/636 LDAPS directory controllers to TLS 1.3{" "}
                        <code className="font-mono text-[12.5px]">X25519MLKEM768</code> protects
                        workforce directory queries and service binds from passive wiretaps while
                        eBPF <code className="font-mono text-[12.5px]">libssl</code> probes confirm
                        live cipher negotiation.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 07 SAML, OIDC & Buffer Agility */}
                <section id="saml-oidc-buffers" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 06 &middot; QuantZen /cbom/agility Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    SAML 2.0, OIDC Assertions &amp; Parser Buffer Agility (
                    <code className="font-mono text-[22px]">/cbom/agility</code>)
                  </h2>
                  <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>4 KB Cookie &amp; HTTP 431 Login Loop Trap:</strong> Base64-encoded{" "}
                      <code className="font-mono text-[12.5px]">ML-DSA-65</code> signatures (~4,412
                      bytes) overflow RFC 6265 browser cookies (4,096 B) and default 8 KB proxy
                      headers. Pair opaque 32 B browser cookies with SAML Artifact or HTTP-POST
                      bindings and &gt;=16 KB parser buffers.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">SSO / IAM Component</th>
                          <th className="p-3 font-semibold">Fixed-Size Trap in Production</th>
                          <th className="p-3 font-semibold">PQC Auth Failure &amp; Required Fix</th>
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

                {/* 08 PAM Custody & AWS IAM */}
                <section id="pam-custody" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 07 &middot; QuantZen /cbom/provenance &amp; AWS IAM Discovery
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    PAM Vaults, <code className="font-mono text-[22px]">CWE-338</code> PKCE/Nonces
                    &amp; AWS IAM Custody (<code className="font-mono text-[22px]">/cbom/provenance</code>)
                  </h2>
                  <p className="mb-4">
                    QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                    classifies private signing keys and OAuth/SSH secrets (
                    <code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>, PEM, env
                    configs vs. Cloud KMS/HSM handles) without printing raw secret payloads and
                    eliminates <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs
                    generating predictable PKCE <code className="font-mono text-[13px]">code_verifier</code>,
                    OAuth <code className="font-mono text-[13px]">state</code>, and OIDC{" "}
                    <code className="font-mono text-[13px]">nonce</code> values. Simultaneously,
                    read-only 11-service AWS discovery (
                    <code className="font-mono text-[13px]">IAM, KMS, CloudHSM, Secrets Manager, ACM, ACM-PCA, ELB/ALB, EC2, S3, RDS, Lambda</code>)
                    maps external SAML/OIDC identity providers and secret rotation metadata without
                    ever calling <code className="font-mono text-[13px]">GetSecretValue</code>.
                  </p>
                </section>

                {/* 09 Unified Identity CBOM */}
                <section id="unified-identity-cbom" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 08 &middot; Eliminating Shadow Identity Dependencies
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Unified Identity CBOM: AST, Binary PAM/SSH, AWS IAM &amp; eBPF Telemetry
                  </h2>
                  <DiagramFrame caption="Figure 1.4: Unified Identity CBOM correlating 6-language AST, PAM/SSH binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.">
                    <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified identity CBOM pipeline">
                      <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
                      <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">SAML/OIDC parsers, PAM, SSH bins</text>
                      <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                      <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">IAM IdPs, KMS, Secrets, ACM, CloudHSM</text>
                      <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                      <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                      <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">Live IdP, LDAPS &amp; OAuth handshakes</text>
                      <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                      <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                      <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35" />
                      <text x="357" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">QuantZen Identity Graph</text>
                      <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="357" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">IdP-to-Workload Map</text>
                      <text x="357" y="82" textAnchor="middle" fontSize="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
                      <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5" />
                      <text x="357" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                      <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                      <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="577" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Prioritization</text>
                      <text x="577" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. Hardcoded IdP &amp; SSH Keys</text>
                      <text x="577" y="81" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed 1-4 KB Claim Buffers</text>
                      <text x="577" y="97" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. CWE-338 PKCE &amp; Session IDs</text>
                      <text x="577" y="113" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. Long-Lived Root IdP Waves</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 10 Bubblewrap & OpenSSL 3.5+ */}
                <section id="sandbox-simulation" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 09 &middot; Safe Automated Remediation
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Sandboxed IdP &amp; Bastion Migration with OpenSSL 3.5+ and Bubblewrap
                  </h2>
                  <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 identity roundtrips and widened claim buffers pre-cutover.">
                    <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for identity PQC verification">
                      <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="87" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. Auth &amp; Config Diff</text>
                      <text x="87" y="63" textAnchor="middle" fontSize="7.9" fill="#354760">Stage mlkem768x25519,</text>
                      <text x="87" y="76" textAnchor="middle" fontSize="7.9" fill="#354760">16 KB SAML/OIDC parsers</text>
                      <text x="87" y="89" textAnchor="middle" fontSize="7.9" fill="#354760">&amp; CSPRNG PKCE patches</text>
                      <text x="87" y="118" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                      <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                      <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                      <text x="266" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                      <text x="266" y="63" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                      <text x="266" y="76" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                      <text x="266" y="89" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">zero live IdP secrets</text>
                      <text x="266" y="118" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                      <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                      <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="446" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Crypto Parity Test</text>
                      <text x="446" y="63" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                      <text x="446" y="76" textAnchor="middle" fontSize="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
                      <text x="446" y="89" textAnchor="middle" fontSize="7.9" fill="#243247">plus legacy SSO fallback</text>
                      <text x="446" y="118" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                      <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="542,74 550,78 542,82" fill="#0E6942" />
                      <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="608" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Canary Cutover</text>
                      <text x="608" y="63" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                      <text x="608" y="76" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                      <text x="608" y="89" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                      <text x="608" y="118" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Auth Lockout</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 11 Mosca & Qiskit */}
                <section id="mosca-qiskit-waves" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 10 &middot; Quantitative Quantum Risk Modeling
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Prioritizing Identity Federation Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit
                  </h2>
                  <p>
                    Wave 1 targets OpenSSH bastions, SAML/OIDC root IdPs, hardware FIDO2 fleet
                    procurement, PAM vaults, and any <code className="font-mono text-[13px]">CWE-338</code>{" "}
                    PKCE/nonce flaws. Wave 2 upgrades Kerberos PKINIT, LDAPS domain controllers,
                    and AWS IAM federation trusts, backed by IBM Qiskit{" "}
                    <code className="font-mono text-[13px]">StatevectorSampler</code> and
                    Gidney-Ekera resource modeling while separating hardware projections from
                    binding regulatory deadlines.
                  </p>
                </section>

                {/* 12 Audit & Mandates */}
                <section id="audit-mandates" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 11 &middot; Continuous IAM Proof &amp; Regulatory Alignment
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Continuous IAM Red-Agent Verification, Audit Chains &amp; Global Mandates
                  </h2>
                  <p>
                    QuantZen&apos;s 24/7 SSRF-safe Autonomous Red Agent continuously verifies
                    authorized IdP, JWKS, and IAM edge endpoints under strict RFC 1918/metadata
                    SSRF guards, anchoring CycloneDX 1.6 identity CBOMs, AWS IAM custody maps,
                    eBPF wire snapshots, and OpenSSL 3.5+ sandbox proofs into a SHA-256 hash chain
                    aligned with NSA CNSA 2.0, NIST IR 8547 (2030/2031), India DPDP Rules (May 13,
                    2027), RBI Q-SAFE, EU DORA/NIS2/eIDAS 2.0, and the UAE Encryption Policy.
                  </p>
                </section>

                {/* 13 QuantZen Approach */}
                <section id="quantzen-approach" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Operationalizes Post-Quantum Identity &amp; Federation
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                        Available Today (Production Software Platform)
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>AST, Binary &amp; AWS IAM CBOM:</strong> CycloneDX 1.6 CBOMs,
                          11-service AWS IAM/KMS/Secrets discovery (zero{" "}
                          <span className="font-mono">get_secret_value</span> calls), and eBPF{" "}
                          <span className="font-mono">libssl</span> wire probes.
                        </li>
                        <li>
                          <strong>Claim Buffer, Custody &amp; Bubblewrap:</strong>{" "}
                          <span className="font-mono">/cbom/agility</span> fixed assertion/COSE
                          buffer checks, <span className="font-mono">/cbom/provenance</span>{" "}
                          hardcoded secret + <span className="font-mono">CWE-338</span> detection,
                          and <span className="font-mono">/code-simulate</span> OpenSSL 3.5+ tests.
                        </li>
                        <li>
                          <strong>Red Agent, Qiskit &amp; Audit Chain:</strong> 24/7 SSRF-safe Red
                          Agent IdP probing, IBM Qiskit risk modeling, and SHA-256 receipts.
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                        Planned 2027+ Identity &amp; Federation Extensions
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Multi-IdP Hybrid JWKS &amp; SAML Orchestrator (2027+):</strong>{" "}
                          Automated dual-signing key rollover across enterprise IdPs, cloud IAM
                          trusts, and reverse-proxy header tiers.
                        </li>
                        <li>
                          <strong>FIDO2 &amp; Kerberos PKINIT Readiness Profiler (2027+):</strong>{" "}
                          Automated RP credential-schema checks, CTAP2 firmware capability
                          tracking, and TCP/88 AD policy validation.
                        </li>
                        <li>
                          <strong>Federated Sovereign Trust Portal &amp; SI Workbench (2028+):</strong>{" "}
                          Multi-tenant cross-organization CBOM attestation for banking networks and
                          global system integrators.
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
                    10-Step Identity &amp; Federation PQC Security Checklist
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
                        to="/whitepapers/post-quantum-network-vpn-sovereign-wan-security"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 011: Network, VPN &amp; Sovereign WAN PQC <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/crypto-agility-key-provenance"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Crypto-Agility &amp; Key Provenance <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/autonomous-red-agent"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Autonomous Red Agent <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </section>

                <CtaBand
                  eyebrow="QuantZen™ Identity & Federation Briefing"
                  heading="Ready to modernize FIDO2 passkeys, OpenSSH bastions, Kerberos PKINIT, and SAML/OIDC federation?"
                  body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter AWS IAM discovery, claim-buffer agility audits, and sandboxed IdP migration verification."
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
