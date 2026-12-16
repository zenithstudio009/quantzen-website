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

const WP = WHITEPAPERS.find((w) => w.number === "011");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "executive-summary", num: "01", label: "Backbone & VPN HNDL Risk" },
  { id: "threat-model", num: "02", label: "Sovereign WAN Threat Model" },
  { id: "tunnel-crypto", num: "03", label: "Classical DH vs. ML-KEM" },
  { id: "rfc9370-ikev2", num: "04", label: "RFC 9370 IKEv2 & MTU Control" },
  { id: "hybrid-wireguard", num: "05", label: "Hybrid WireGuard & PQ-PSK" },
  { id: "quic-anti-amplification", num: "06", label: "QUIC 3x Amplification Limits" },
  { id: "socket-buffer-agility", num: "07", label: "Socket & Parser Buffer Agility" },
  { id: "psk-custody", num: "08", label: "PSK Custody, PRNGs & AWS Edge" },
  { id: "unified-network-cbom", num: "09", label: "Unified AST, Binary & eBPF CBOM" },
  { id: "sandbox-simulation", num: "10", label: "Bubblewrap & OpenSSL 3.5+ Tests" },
  { id: "mosca-qiskit-waves", num: "11", label: "Mosca X+Y>Z & Qiskit Waves" },
  { id: "audit-mandates", num: "12", label: "Red Agent, Audit & Global Mandates" },
  { id: "quantzen-approach", num: "13", label: "How QuantZen Operationalizes" },
  { id: "checklist-references", num: "14", label: "10-Step Checklist & Sources" },
];

const THREAT_ROWS = [
  [
    "Site-to-Site IPsec VPN",
    "IKEv2 relies solely on DH Group 14/19/20 (MODP/ECP), letting a CRQC derive historical SKEYSEED session keys.",
    "Enable RFC 9370 IKE_INTERMEDIATE with ML-KEM-768/1024 plus RFC 7383 fragmentation or TCP/4500 fallback.",
  ],
  [
    "WireGuard & Mesh SD-WAN",
    "Pure Curve25519 Noise_IKpsk2 without a post-quantum PSK breaks under Shor's discrete-log attack.",
    "Inject 256-bit ML-KEM derived rotating PSKs via an authenticated sideband daemon while keeping kernel speed.",
  ],
  [
    "Cloud Edge & ALB/ELB",
    "Legacy TLS 1.2 RSA/ECDHE termination policies on load balancers expose ingress APIs and cross-region links.",
    "Inventory AWS ELB/ALB/ACM via 11-service discovery; upgrade policies to hybrid X25519MLKEM768 TLS 1.3.",
  ],
  [
    "QUIC / HTTP3 Gateways",
    "Oversized hybrid KEM + ML-DSA chains hit QUIC's 3x amplification ceiling, forcing silent fallback to TCP/TLS 1.2.",
    "Tune QUIC RETRY validation and TLS PSK session tickets; verify cipher negotiation via eBPF libssl probes.",
  ],
  [
    "VPN Client Binaries",
    "Compiled .so/.dll/.exe agents contain fixed 512 B hello buffers, static PSKs, or CWE-338 nonce PRNGs.",
    "Run AST + binary CBOM, /cbom/agility, and /cbom/provenance before deploying gateway updates.",
  ],
];

const TUNNEL_ROWS = [
  [
    "X25519 / ECDH P-256",
    "32 B / 65 B",
    "32 B / 65 B",
    "Retire Alone: Vulnerable to Shor; keep only inside hybrid pairings.",
  ],
  [
    "ML-KEM-768 (FIPS 203)",
    "1,184 B",
    "1,088 B",
    "Cat 3 Standard: Default for TLS 1.3 X25519MLKEM768 and enterprise IPsec.",
  ],
  [
    "ML-KEM-1024 (FIPS 203)",
    "1,568 B",
    "1,568 B",
    "CNSA 2.0 Target: Required for sovereign backbones & NSS network gear.",
  ],
  [
    "ML-DSA-65 (FIPS 204)",
    "1,952 B",
    "3,309 B",
    "Peer Auth: Replaces ECDSA/RSA gateway identity certs in IKE_AUTH/TLS.",
  ],
  [
    "AES-256-GCM / ChaCha20",
    "256-bit Key",
    "16 B Tag",
    "Retain Data Plane: Post-quantum safe; preserves NIC inline ESP hardware speed.",
  ],
];

const IKE_ROWS = [
  [
    "Carrier UDP Fragment Drops",
    "ML-KEM-1024 (1,568 B) + IP/UDP/IKE headers exceeds 1,500 B Ethernet MTU; middleboxes drop IP fragments.",
    "Mandate RFC 7383 IKE fragmentation (fragment threshold 1,200 B) so IP fragments never appear on wire.",
  ],
  [
    "Stateful Firewall Blocking",
    "Strict enterprise DMZ firewalls drop fragmented UDP/500 or non-standard IKE_INTERMEDIATE packets.",
    "Enable RFC 9329 TCP/4500 encapsulation fallback for NAT-T and restrictive carrier links.",
  ],
  [
    "Cookie DoS Amplifiers",
    "Unauthenticated peers forcing ML-KEM keygen on spoofed IPs exhaust gateway CPU cores.",
    "Enforce IKEv2 stateless COOKIE exchange inside IKE_SA_INIT before running ML-KEM decapsulation.",
  ],
  [
    "ML-DSA Cert Bloat in IKE_AUTH",
    "Sending full ML-DSA-65/87 certificate chains pushes IKE_AUTH past 8 KB, compounding latency.",
    "Use RFC 7383 fragmentation on IKE_AUTH plus hash-and-URL or pre-distributed local trust anchors.",
  ],
];

const AGILITY_ROWS = [
  [
    "C / C++ Tunnel Daemons",
    "uint8_t hello_buf[1024]; or char ke_pem[512]; in custom TLS/IKE parsers.",
    "Silently truncates 1.6 to 2.0 KB hybrid ClientHellos; migrate to >=4,096 B or length-checked heap slices.",
  ],
  [
    "Java / Netty Edge Proxies",
    "ByteBuffer.allocate(1500) inside custom SSLEngine handshake decoders.",
    "Triggers BUFFER_OVERFLOW loops on ML-KEM + ML-DSA ServerHellos; size from SSLSession.getPacketBufferSize().",
  ],
  [
    "Go / Node / Python Proxies",
    "Buffer.alloc(1024) or fixed 1,500-byte UDP recvfrom slices in custom tunnels.",
    "Drops multi-fragment IKE_INTERMEDIATE or QUIC Initial frames; raise socket read slices to >=8,192 B.",
  ],
  [
    "Firewall DPI & WAFs",
    "Hardcoded ClientHello inspection window capped at the first TCP packet (1,460 B).",
    "Splits X25519MLKEM768 SNI across segment 2, breaking SNI routing unless multi-segment reassembly is enabled.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Build a Wire-to-Code CBOM",
    "Correlate 6-language AST, VPN binaries, 11-service AWS ELB/ACM posture, and eBPF libssl probes.",
  ],
  [
    "2. Retire TLS 1.2 Edge Listeners",
    "Upgrade cloud ALB/ELB and proxy ingress policies to TLS 1.3 with hybrid X25519MLKEM768.",
  ],
  [
    "3. Enable RFC 9370 + RFC 7383",
    "Configure IKE_INTERMEDIATE ML-KEM alongside 1,200 B IKE fragmentation and TCP/4500 fallback.",
  ],
  [
    "4. Add WireGuard PQ-PSK Rotation",
    "Inject rotating 256-bit ML-KEM derived PSKs into Noise_IKpsk2 without static config secrets.",
  ],
  [
    "5. Tune QUIC 3x Amplification",
    "Pair QUIC RETRY validation and TLS PSK tickets so ML-KEM handshakes clear 3,600 B budgets.",
  ],
  [
    "6. Widen Fixed Socket Buffers",
    "Run /cbom/agility to expand 512-1,500 B C/Go/Java buffers and DPI windows to >=4,096 B.",
  ],
  [
    "7. Eliminate Hardcoded PSKs",
    "Use /cbom/provenance to remove repository PSKs and static tunnel keys into KMS/HSM custody.",
  ],
  [
    "8. Block CWE-338 Session PRNGs",
    "Enforce CSPRNGs for IKE SPIs, cookies, and AEAD nonces in pre-merge AST CI gates.",
  ],
  [
    "9. Verify in Bubblewrap First",
    "Test OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 roundtrips and legacy peer fallbacks via /code-simulate.",
  ],
  [
    "10. Anchor SHA-256 Audit Proof",
    "Continuously probe edges with Red Agent and export hash-chained CNSA 2.0 / DPDP receipts.",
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
    label: "IETF RFC 9370: Multiple Key Exchanges in the Internet Key Exchange Protocol Version 2 (IKEv2)",
    url: "https://www.rfc-editor.org/rfc/rfc9370",
  },
  {
    id: "ref-3",
    num: "[3]",
    label: "IETF RFC 7383 & RFC 9329: IKEv2 Message Fragmentation and TCP Encapsulation",
    url: "https://www.rfc-editor.org/rfc/rfc7383",
  },
  {
    id: "ref-4",
    num: "[4]",
    label: "IETF RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport",
    url: "https://www.rfc-editor.org/rfc/rfc9000",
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
    label: "NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA, Aug 2024)",
    url: "https://csrc.nist.gov/pubs/fips/204/final",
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

export default function WhitepaperNetworkVpnSovereignPqc() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp011_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Post-Quantum Network, VPN, and Sovereign WAN Security: RFC 9370 IKEv2 ML-KEM, Hybrid WireGuard, QUIC Packet Agility & eBPF Telemetry (QuantZen Whitepaper 011)"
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
          { name: "Whitepaper 011 · Network, VPN & Sovereign WAN PQC", path: WP.path },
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
            <span className="text-[#13BCE5]">Whitepaper 011: Network, VPN &amp; Sovereign WAN PQC</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 011
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Post-Quantum Network, VPN, and Sovereign WAN Security
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  RFC 9370 IKEv2 ML-KEM Key Exchange, Hybrid WireGuard Tunnels, QUIC Packet Agility,
                  eBPF Live-Wire Telemetry, and Zero-Trust Backbone Provenance
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                An open-access 15-page engineering guide for network security architects, WAN and
                cloud infrastructure leads, VPN engineers, and CISOs migrating site-to-site IPsec,
                WireGuard meshes, QUIC/HTTP3 edge gateways, and AWS transit tiers to NIST PQC
                without MTU fragmentation drops or silent cipher downgrades.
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
                  src="/QuantZen_Whitepaper_011_Cover.png"
                  alt="QuantZen Whitepaper 011 cover illustrating Verify, Route, and Prove post-quantum network, VPN, RFC 9370 IKEv2, hybrid WireGuard, and QUIC edge security architecture"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 15 Pages</span>
                  <span className="font-mono text-[#1262C5]">RFC 9370 &middot; WireGuard &middot; QUIC</span>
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
                    Why Backbone &amp; VPN Traffic Faces Urgent HNDL Risk
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    While many security teams focus post-quantum upgrades on public web browsers,
                    high-value enterprise traffic flows continuously across site-to-site IPsec VPNs,
                    SD-WAN backbones, and cloud transit gateways protected by classical ECDH or
                    Diffie-Hellman key exchange. Passive wiretaps at internet exchange points require
                    zero intrusion into endpoints.
                  </div>
                  <p className="mb-4">
                    Under Harvest Now, Decrypt Later (HNDL) economics, an adversary recording
                    encrypted tunnel handshakes and Encapsulating Security Payload (ESP) streams
                    across carrier links today needs only to wait for a cryptographically relevant
                    quantum computer running Shor&apos;s algorithm to recover the Diffie-Hellman
                    shared secret, recompute <code className="font-mono text-[13px]">SKEYSEED</code>,
                    and decrypt years of archived financial, government, and intellectual-property
                    traffic.
                  </p>
                  <p>
                    Unlike application-layer migrations, upgrading Layer 3 and Layer 4 network tunnels
                    introduces sharp physical-wire constraints. NIST FIPS 203{" "}
                    <code className="font-mono text-[13px]">ML-KEM-768</code> and{" "}
                    <code className="font-mono text-[13px]">ML-KEM-1024</code> public keys and
                    ciphertexts span 1,088 to 1,568 bytes, exceeding standard 1,280-byte IPv6 minimum
                    path MTUs and 1,500-byte Ethernet frames once headers are added. Naive
                    deployments trigger silent UDP fragment drops, QUIC anti-amplification stalls,
                    and truncated socket buffers.
                  </p>
                </section>

                {/* 02 Threat Model */}
                <section id="threat-model" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; Carrier &amp; Perimeter Adversary Mechanics
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Sovereign WAN Threat Model: Fiber Taps, Concentrators &amp; HNDL
                  </h2>
                  <DiagramFrame caption="Figure 1.2: HNDL passive interception path against classical IPsec and WAN tunnels mapped to QuantZen controls.">
                    <svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HNDL passive tap against classical IPsec and WAN links">
                      <rect x="0" y="0" width="680" height="176" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="146" height="62" rx="8" fill="#FFF4DF" stroke="#E5B96D" strokeWidth="1.2" />
                      <text x="87" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7A4600">1. Passive Fiber Tap</text>
                      <text x="87" y="55" textAnchor="middle" fontSize="7.9" fill="#5A3908">IXP peering, subsea cable,</text>
                      <text x="87" y="67" textAnchor="middle" fontSize="7.9" fill="#5A3908">or SD-WAN uplink capture</text>
                      <line x1="160" y1="49" x2="184" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="184,45 192,49 184,53" fill="#1262C5" />
                      <rect x="192" y="18" width="148" height="62" rx="8" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="266" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#071B35">2. Handshake Recording</text>
                      <text x="266" y="55" textAnchor="middle" fontSize="7.9" fill="#243247">Logs IKEv2 ECDH/DH shares</text>
                      <text x="266" y="67" textAnchor="middle" fontSize="7.9" fill="#243247">plus ESP encrypted packets</text>
                      <line x1="340" y1="49" x2="364" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,45 372,49 364,53" fill="#1262C5" />
                      <rect x="372" y="18" width="146" height="62" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                      <text x="445" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">3. Future CRQC Break</text>
                      <text x="445" y="55" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">Shor recovers DH secret,</text>
                      <text x="445" y="67" textAnchor="middle" fontSize="7.9" fill="#7F1D1D">derives SKEYSEED &amp; SK_e</text>
                      <line x1="518" y1="49" x2="542" y2="49" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="542,45 550,49 542,53" fill="#1262C5" />
                      <rect x="550" y="18" width="116" height="62" rx="8" fill="#071B35" />
                      <text x="608" y="40" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#8DE4FA">4. Full Tunnel Replay</text>
                      <text x="608" y="55" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">DB replication, VoIP &amp;</text>
                      <text x="608" y="67" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">sovereign files exposed</text>
                      <rect x="14" y="100" width="652" height="60" rx="8" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="340" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#0E6942">QuantZen Network &amp; Sovereign WAN Defense-in-Depth Controls</text>
                      <text x="108" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Network CBOM</text>
                      <text x="108" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">AST + AWS ELB + eBPF</text>
                      <text x="270" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">PSK &amp; PRNG Gate</text>
                      <text x="270" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Block CWE-338 &amp; Static PSKs</text>
                      <text x="440" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Tunnel Buffer Sizing</text>
                      <text x="440" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">RFC 9370 + PQ-PSK + QUIC</text>
                      <text x="592" y="140" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Verifiable Proof</text>
                      <text x="592" y="152" textAnchor="middle" fontSize="7.5" fill="#4A5D78">Sandbox + SHA-256 Chain</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Network Asset</th>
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

                {/* 03 Tunnel Cryptography */}
                <section id="tunnel-crypto" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 02 &middot; Key Exchange vs. Bulk Data-Plane Encryption
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Tunnel Cryptography Mechanics: Classical DH vs. ML-KEM
                  </h2>
                  <p className="mb-5">
                    Every encrypted network tunnel pairs an asymmetric handshake with a 256-bit
                    symmetric data plane (<code className="font-mono text-[13px]">AES-256-GCM</code>{" "}
                    or <code className="font-mono text-[13px]">ChaCha20-Poly1305</code>). Because
                    Grover&apos;s algorithm leaves 256-bit symmetric ciphers with &gt;=128-bit
                    post-quantum security, hardware NIC inline ESP offloads remain valid once key
                    exchange upgrades to NIST FIPS 203{" "}
                    <code className="font-mono text-[13px]">ML-KEM</code>.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Tunnel Mechanism</th>
                          <th className="p-3 font-semibold">Public Key / Share</th>
                          <th className="p-3 font-semibold">Ciphertext / Sig</th>
                          <th className="p-3 font-semibold">Wire Impact &amp; Migration Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {TUNNEL_ROWS.map(([mech, pk, ct, note]) => (
                          <tr key={mech} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{mech}</td>
                            <td className="p-3 font-mono text-[12.5px]">{pk}</td>
                            <td className="p-3 font-mono text-[12.5px]">{ct}</td>
                            <td className="p-3">{note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 04 RFC 9370 IKEv2 */}
                <section id="rfc9370-ikev2" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; Site-to-Site &amp; Gateway IPsec Modernization
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    RFC 9370 IKEv2 IPsec Architecture &amp; MTU Fragmentation Controls
                  </h2>
                  <DiagramFrame caption="Figure 1.3: RFC 9370 IKEv2 hybrid handshake combining ECDH in IKE_SA_INIT with ML-KEM in IKE_INTERMEDIATE plus RFC 7383 / RFC 9329 MTU safeguards.">
                    <svg viewBox="0 0 680 174" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RFC 9370 IKEv2 multiple key exchange handshake">
                      <rect x="0" y="0" width="680" height="174" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="18" width="160" height="138" rx="9" fill="#071B35" />
                      <text x="94" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">Initiator VPN Peer</text>
                      <rect x="28" y="54" width="132" height="38" rx="6" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="94" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">IKE_SA_INIT (ECDH)</text>
                      <text x="94" y="83" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Proposes ADDKE1 = ML-KEM</text>
                      <rect x="28" y="102" width="132" height="40" rx="6" fill="#0E2E57" stroke="#3B82F6" />
                      <text x="94" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#FFFFFF">IKE_INTERMEDIATE</text>
                      <text x="94" y="132" textAnchor="middle" fontSize="7.4" fill="#C9DCF2">Sends 1,184-1,568 B PK</text>
                      <line x1="174" y1="68" x2="220" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="220,64 228,68 220,72" fill="#1262C5" />
                      <line x1="228" y1="118" x2="182" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="182,114 174,118 182,122" fill="#0E6942" />
                      <rect x="228" y="18" width="224" height="138" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="340" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#071B35">MTU &amp; Transport Guardrails</text>
                      <rect x="242" y="52" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="69" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">RFC 7383 IKE Fragmentation</text>
                      <text x="340" y="82" textAnchor="middle" fontSize="7.4" fill="#354760">Splits &gt;1,280 B payloads at app layer</text>
                      <rect x="242" y="102" width="196" height="42" rx="6" fill="#FFFFFF" stroke="#BFD9F7" />
                      <text x="340" y="119" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="#071B35">RFC 9329 TCP/4500 Fallback</text>
                      <text x="340" y="132" textAnchor="middle" fontSize="7.4" fill="#354760">Bypasses firewalls dropping UDP frags</text>
                      <line x1="452" y1="68" x2="498" y2="68" stroke="#1262C5" strokeWidth="1.7" />
                      <polygon points="498,64 506,68 498,72" fill="#1262C5" />
                      <line x1="506" y1="118" x2="460" y2="118" stroke="#0E6942" strokeWidth="1.7" />
                      <polygon points="460,114 452,118 460,122" fill="#0E6942" />
                      <rect x="506" y="18" width="160" height="138" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="586" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Responder Gateway</text>
                      <rect x="520" y="54" width="132" height="38" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Encapsulate ML-KEM</text>
                      <text x="586" y="83" textAnchor="middle" fontSize="7.4" fill="#4A5D78">Returns 1,088-1,568 B CT</text>
                      <rect x="520" y="102" width="132" height="40" rx="6" fill="#FFFFFF" stroke="#B5E6CE" />
                      <text x="586" y="119" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#071B35">Mix SKEYSEED + ESP</text>
                      <text x="586" y="132" textAnchor="middle" fontSize="7.4" fill="#4A5D78">AES-256-GCM traffic keys</text>
                    </svg>
                  </DiagramFrame>

                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Failure Mode</th>
                          <th className="p-3 font-semibold">Root Cause on Production WANs</th>
                          <th className="p-3 font-semibold">Required Engineering Mitigation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {IKE_ROWS.map(([mode, cause, fix]) => (
                          <tr key={mode} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{mode}</td>
                            <td className="p-3">{cause}</td>
                            <td className="p-3">{fix}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 05 Hybrid WireGuard */}
                <section id="hybrid-wireguard" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; High-Speed Mesh &amp; Kernel Tunnel Agility
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Hybrid WireGuard Tunnels, PQ-PSK Rotation &amp; Noise Protocol Limits
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        The 32-Byte PresharedKey (PSK) Slot
                      </h3>
                      <p className="text-[14px]">
                        WireGuard&apos;s <code className="font-mono text-[12.5px]">Noise_IKpsk2</code>{" "}
                        handshake hardcodes 32-byte Curve25519 keys inside a 148-byte packet, but
                        mixes an optional 256-bit <code className="font-mono text-[12.5px]">PresharedKey</code>{" "}
                        into its symmetric chaining state. Without that 256-bit PSK, a future CRQC
                        breaking Curve25519 still cannot derive session keys.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        Dynamic ML-KEM PQ-PSK Rotation
                      </h3>
                      <p className="text-[14px]">
                        Rather than committing static PSKs to{" "}
                        <code className="font-mono text-[12.5px]">wg0.conf</code>, sideband user-space
                        daemons (such as Rosenpass) negotiate fresh 256-bit ML-KEM secrets over an
                        authenticated control channel and rotate the kernel interface PSK every ~120
                        seconds, preserving zero-fragmentation kernel ChaCha20-Poly1305 line speed.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 06 QUIC & Anti-Amplification */}
                <section id="quic-anti-amplification" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 05 &middot; Edge Ingress &amp; Amplification Budgets
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    QUIC, HTTP/3 Edge Gateways &amp; 3x Anti-Amplification Constraints
                  </h2>
                  <p className="mb-4">
                    Under RFC 9000, a QUIC server cannot send more than <strong>3x the bytes</strong>{" "}
                    received from an unvalidated client IP (typically <strong>3,600 bytes</strong>{" "}
                    against a 1,200-byte padded <code className="font-mono text-[13px]">Initial</code>{" "}
                    packet). Delivering an <code className="font-mono text-[13px]">X25519MLKEM768</code>{" "}
                    share (1,120 B) alongside a multi-hop <code className="font-mono text-[13px]">ML-DSA-65</code>{" "}
                    certificate chain (&gt;8.5 KB) exceeds that ceiling and adds 1 to 2 RTT stalls.
                    Deploying <code className="font-mono text-[13px]">X25519MLKEM768</code> with TLS
                    PSK resumption, compact certificate hierarchies, and QUIC{" "}
                    <code className="font-mono text-[13px]">RETRY</code> validation stops HNDL wire
                    capture immediately without bloating initial UDP flights.
                  </p>
                </section>

                {/* 07 Socket Buffer Agility */}
                <section id="socket-buffer-agility" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 06 &middot; QuantZen /cbom/agility Analysis
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Socket &amp; Packet-Parser Buffer Agility (
                    <code className="font-mono text-[22px]">/cbom/agility</code>)
                  </h2>
                  <div className="my-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>DPI &amp; ClientHello Segmentation Trap:</strong> Hybrid TLS 1.3{" "}
                      <code className="font-mono text-[12.5px]">X25519MLKEM768</code> ClientHellos
                      (~1,700 to 2,000 bytes) routinely push the SNI extension past the first
                      1,460-byte TCP MSS segment. Fixed 512-to-1,500-byte buffers and single-packet
                      DPI inspectors truncate or misroute traffic silently.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Network Component</th>
                          <th className="p-3 font-semibold">Fixed-Buffer Anti-Pattern</th>
                          <th className="p-3 font-semibold">PQC Wire Failure &amp; Required Fix</th>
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

                {/* 08 PSK Custody & AWS Discovery */}
                <section id="psk-custody" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 07 &middot; QuantZen /cbom/provenance &amp; AWS Discovery
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    VPN PSK Custody, Weak PRNGs &amp; AWS Gateway Provenance (
                    <code className="font-mono text-[22px]">/cbom/provenance</code>)
                  </h2>
                  <p className="mb-4">
                    QuantZen&apos;s <code className="font-mono text-[13px]">/cbom/provenance</code>{" "}
                    classifies private keys and VPN pre-shared keys (<code className="font-mono text-[13px]">HARDCODED_IN_CODE</code>,
                    PEM, IaC configs vs. KMS/HSM handles) without printing raw secrets and flags{" "}
                    <code className="font-mono text-[13px]">CWE-338</code> weak PRNGs generating
                    predictable session cookies or IKE SPIs. Simultaneously, read-only 11-service
                    AWS discovery (<code className="font-mono text-[13px]">ELB/ALB, EC2, ACM, ACM-PCA, KMS, CloudHSM, IAM, S3, RDS, Lambda, Secrets Manager</code>)
                    maps legacy TLS 1.2 load-balancer listeners and key rotation gaps without ever
                    calling <code className="font-mono text-[13px]">get_secret_value</code>.
                  </p>
                </section>

                {/* 09 Unified Network CBOM */}
                <section id="unified-network-cbom" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 08 &middot; Eliminating Shadow Tunnels
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Unified Network CBOM: AST, Binary, Cloud &amp; eBPF Live-Wire Telemetry
                  </h2>
                  <DiagramFrame caption="Figure 1.4: Unified Network CBOM correlating 6-language AST, offline binaries, 11-service AWS discovery, and eBPF libssl live-wire probes.">
                    <svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unified network CBOM pipeline">
                      <rect x="0" y="0" width="680" height="162" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="14" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="113" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">1. 6-Lang AST + Binary CBOM</text>
                      <text x="113" y="44" textAnchor="middle" fontSize="7.5" fill="#354760">VPN agents, buffers, CWE-338 PRNGs</text>
                      <rect x="14" y="61" width="198" height="40" rx="7" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="113" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">2. AWS 11-Service Discovery</text>
                      <text x="113" y="91" textAnchor="middle" fontSize="7.5" fill="#243247">ELB/ALB, EC2, ACM, KMS, Secrets</text>
                      <rect x="14" y="108" width="198" height="40" rx="7" fill="#F8FBFF" stroke="#13BCE5" />
                      <text x="113" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#071B35">3. Linux eBPF libssl Probe</text>
                      <text x="113" y="138" textAnchor="middle" fontSize="7.5" fill="#243247">Live TLS 1.2/1.3 &amp; ML-KEM shares</text>
                      <line x1="212" y1="34" x2="254" y2="70" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="81" x2="254" y2="81" stroke="#1262C5" strokeWidth="1.5" />
                      <line x1="212" y1="128" x2="254" y2="92" stroke="#1262C5" strokeWidth="1.5" />
                      <polygon points="252,77 262,81 252,85" fill="#1262C5" />
                      <rect x="262" y="20" width="190" height="122" rx="9" fill="#071B35" />
                      <text x="357" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8DE4FA">QuantZen Network Graph</text>
                      <rect x="276" y="55" width="162" height="34" rx="5" fill="#0E2E57" stroke="#13BCE5" />
                      <text x="357" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Gateway-to-Wire Map</text>
                      <text x="357" y="82" textAnchor="middle" fontSize="7.1" fill="#9BD9F2">Zero get_secret_value calls</text>
                      <rect x="276" y="97" width="162" height="32" rx="5" fill="#1262C5" />
                      <text x="357" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">CycloneDX 1.6 CBOM Export</text>
                      <line x1="452" y1="81" x2="480" y2="81" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="480,77 488,81 480,85" fill="#0E6942" />
                      <rect x="488" y="20" width="178" height="122" rx="9" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="577" y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0E6942">Actionable Prioritization</text>
                      <text x="577" y="65" textAnchor="middle" fontSize="7.9" fill="#1E2D44">1. TLS 1.2 &amp; RSA Edge Policies</text>
                      <text x="577" y="81" textAnchor="middle" fontSize="7.9" fill="#1E2D44">2. Fixed 1.5 KB Socket Buffers</text>
                      <text x="577" y="97" textAnchor="middle" fontSize="7.9" fill="#1E2D44">3. Static PSKs &amp; Bad PRNGs</text>
                      <text x="577" y="113" textAnchor="middle" fontSize="7.9" fill="#1E2D44">4. Sovereign Backbone Waves</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 10 Bubblewrap & OpenSSL 3.5+ */}
                <section id="sandbox-simulation" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 09 &middot; Safe Automated Remediation
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Sandboxed Tunnel Migration &amp; OpenSSL 3.5+ Verification
                  </h2>
                  <DiagramFrame caption="Figure 1.5: Fail-closed bubblewrap sandbox validating OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 roundtrips and widened tunnel buffers pre-cutover.">
                    <svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fail-closed bubblewrap sandbox for tunnel PQC verification">
                      <rect x="0" y="0" width="680" height="158" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="20" width="146" height="116" rx="8" fill="#F8FBFF" stroke="#BFD9F7" />
                      <text x="87" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">1. Daemon &amp; Config Diff</text>
                      <text x="87" y="63" textAnchor="middle" fontSize="7.9" fill="#354760">Stage X25519MLKEM768,</text>
                      <text x="87" y="76" textAnchor="middle" fontSize="7.9" fill="#354760">RFC 7383 fragment caps &amp;</text>
                      <text x="87" y="89" textAnchor="middle" fontSize="7.9" fill="#354760">4 KB socket recv buffers</text>
                      <text x="87" y="118" textAnchor="middle" fontSize="7.3" fill="#1262C5">/code-simulate Input</text>
                      <line x1="160" y1="78" x2="182" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="182,74 190,78 182,82" fill="#1262C5" />
                      <rect x="190" y="20" width="152" height="116" rx="8" fill="#071B35" />
                      <text x="266" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#8DE4FA">2. Bubblewrap Run</text>
                      <text x="266" y="63" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">Read-only rootfs, private</text>
                      <text x="266" y="76" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">tmpfs, --unshare-all,</text>
                      <text x="266" y="89" textAnchor="middle" fontSize="7.9" fill="#E2EEF9">zero production PSKs</text>
                      <text x="266" y="118" textAnchor="middle" fontSize="7.3" fill="#6BE2F7">Fail-Closed Sandbox</text>
                      <line x1="342" y1="78" x2="364" y2="78" stroke="#1262C5" strokeWidth="1.6" />
                      <polygon points="364,74 372,78 364,82" fill="#1262C5" />
                      <rect x="372" y="20" width="148" height="116" rx="8" fill="#EDF7FD" stroke="#1262C5" />
                      <text x="446" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#071B35">3. Handshake Self-Test</text>
                      <text x="446" y="63" textAnchor="middle" fontSize="7.9" fill="#243247">OpenSSL 3.5+ ML-KEM-768</text>
                      <text x="446" y="76" textAnchor="middle" fontSize="7.9" fill="#243247">and ML-DSA-65 roundtrip</text>
                      <text x="446" y="89" textAnchor="middle" fontSize="7.9" fill="#243247">plus legacy fallback checks</text>
                      <text x="446" y="118" textAnchor="middle" fontSize="7.3" fill="#0E4D9C">Roundtrip Verified</text>
                      <line x1="520" y1="78" x2="542" y2="78" stroke="#0E6942" strokeWidth="1.6" />
                      <polygon points="542,74 550,78 542,82" fill="#0E6942" />
                      <rect x="550" y="20" width="116" height="116" rx="8" fill="#F2FBF7" stroke="#0E6942" />
                      <text x="608" y="43" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0E6942">4. Canary Cutover</text>
                      <text x="608" y="63" textAnchor="middle" fontSize="7.9" fill="#1E2D44">Human-approved PR</text>
                      <text x="608" y="76" textAnchor="middle" fontSize="7.9" fill="#1E2D44">plus SHA-256</text>
                      <text x="608" y="89" textAnchor="middle" fontSize="7.9" fill="#1E2D44">audit receipt</text>
                      <text x="608" y="118" textAnchor="middle" fontSize="7.3" fill="#0E6942">Zero Tunnel Drops</text>
                    </svg>
                  </DiagramFrame>
                </section>

                {/* 11 Mosca & Qiskit */}
                <section id="mosca-qiskit-waves" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 10 &middot; Quantitative Quantum Risk Modeling
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Prioritizing Backbone Waves with Mosca X+Y&gt;Z &amp; IBM Qiskit
                  </h2>
                  <p>
                    Wave 1 targets cross-DC database replication VPNs, subsea/carrier backhaul
                    IPsec, and any hardcoded PSK or <code className="font-mono text-[13px]">CWE-338</code>{" "}
                    findings. Wave 2 modernizes AWS ALB/ELB ingress, QUIC/HTTP3 gateways, and
                    branch WireGuard meshes, backed by IBM Qiskit{" "}
                    <code className="font-mono text-[13px]">StatevectorSampler</code> and
                    Gidney-Ekera resource modeling while separating hardware timelines from binding
                    regulatory cutoffs.
                  </p>
                </section>

                {/* 12 Audit & Mandates */}
                <section id="audit-mandates" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 11 &middot; Continuous Edge Proof &amp; Regulatory Alignment
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Continuous Edge Red-Agent Probing, Audit Chains &amp; Global Mandates
                  </h2>
                  <p>
                    QuantZen&apos;s 24/7 SSRF-safe Autonomous Red Agent continuously verifies
                    authorized network gateways under strict RFC 1918/metadata SSRF guards,
                    anchoring CycloneDX 1.6 network CBOMs, AWS ELB/ALB posture, eBPF live-wire
                    snapshots, and OpenSSL 3.5+ sandbox receipts into a SHA-256 hash chain aligned
                    with NSA CNSA 2.0, NIST IR 8547 (2030/2031), RBI Q-SAFE, India DPDP Rules (May
                    13, 2027), EU DORA/NIS2, and the UAE Encryption Policy.
                  </p>
                </section>

                {/* 13 QuantZen Approach */}
                <section id="quantzen-approach" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 12 &middot; QuantZen Verify &rarr; Route &rarr; Prove
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Operationalizes Post-Quantum Network &amp; WAN Security
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#13BCE5]/50 bg-[#F1FAFD] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5E8A] mb-2">
                        Available Today (Production Software Platform)
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>AST, Binary &amp; AWS Network CBOM:</strong> CycloneDX 1.6 CBOMs,
                          11-service AWS ELB/ALB/EC2/ACM discovery (zero{" "}
                          <span className="font-mono">get_secret_value</span> calls), and eBPF{" "}
                          <span className="font-mono">libssl</span> wire probes.
                        </li>
                        <li>
                          <strong>Buffer Agility, Custody &amp; Bubblewrap:</strong>{" "}
                          <span className="font-mono">/cbom/agility</span> fixed socket-buffer
                          checks, <span className="font-mono">/cbom/provenance</span> PSK custody +{" "}
                          <span className="font-mono">CWE-338</span> detection, and{" "}
                          <span className="font-mono">/code-simulate</span> OpenSSL 3.5+ roundtrips.
                        </li>
                        <li>
                          <strong>Red Agent, Qiskit &amp; Audit Chain:</strong> 24/7 SSRF-safe Red
                          Agent gateway probing, IBM Qiskit risk modeling, and SHA-256 receipts.
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#FFFCF5] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#8A5300] mb-2">
                        Planned 2027+ Network &amp; WAN Extensions
                      </p>
                      <ul className="space-y-2 text-[14px] text-[#1E2D44] list-disc pl-5 m-0">
                        <li>
                          <strong>Multi-Vendor RFC 9370 &amp; PQ-PSK Orchestrator (2027+):</strong>{" "}
                          Automated policy rollout across transit gateways, IPsec concentrators, and
                          WireGuard SD-WAN meshes.
                        </li>
                        <li>
                          <strong>Active eBPF/XDP MTU &amp; QUIC Profiler (2027+):</strong> Real-time
                          kernel packet-drop and 3x amplification budget telemetry across carrier
                          links.
                        </li>
                        <li>
                          <strong>Federated Sovereign WAN &amp; SI Workbench (2028+):</strong>{" "}
                          Multi-tenant cross-border tunnel attestation portals for system
                          integrators.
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
                    10-Step Network &amp; WAN PQC Security Checklist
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
                        to="/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 010: Data-at-Rest &amp; KMS PQC <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/live-wire-ebpf-probe"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Live-Wire eBPF Probe <ArrowRight size={13} />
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
                  eyebrow="QuantZen™ Network & WAN Briefing"
                  heading="Ready to modernize IPsec IKEv2, WireGuard meshes, and QUIC edge gateways against HNDL?"
                  body="Download the complete 15-page print-ready PDF or connect with our Bengaluru cryptography engineering team for private-perimeter AWS ELB/ALB discovery, socket-buffer agility audits, and eBPF live-wire verification."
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
