import { SITE_CONFIG } from "./siteConfig.js";
import { PRODUCTS_LIST } from "../data/productsData.js";
import { ALL_CATALOG_SOLUTIONS } from "../data/solutionCatalogData.js";

const PRODUCT_ROUTES = PRODUCTS_LIST.map((p) => ({
  path: p.path,
  title: p.seoTitle,
  exactTitle: true,
  description: p.seoDescription,
  schemaType: "SoftwareApplication",
  softwareName: p.name,
  breadcrumbs: [
    { name: "QuantZen Products", path: "/product" },
    { name: p.name, path: p.path },
  ],
  priority: "0.9",
  changefreq: "weekly",
}));

const CATALOG_SOLUTION_ROUTES = ALL_CATALOG_SOLUTIONS.map((s) => ({
  path: s.path,
  title: s.seoTitle,
  exactTitle: true,
  description: s.seoDescription,
  breadcrumbs: [
    { name: "Solutions", path: "/use-cases" },
    { name: s.name, path: s.path },
  ],
  priority: "0.9",
  changefreq: "weekly",
}));

export const ROUTE_META = [
  ...PRODUCT_ROUTES,
  ...CATALOG_SOLUTION_ROUTES,
  {
    path: "/",
    title: "Post Quantum Cryptography & Agentic AI Platform | QuantZen",
    exactTitle: true,
    description:
      "Discover cryptographic risks, assess quantum readiness and plan PQC migration with QuantZen's agentic AI cybersecurity and cryptographic intelligence platform.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™",
    breadcrumbs: [],
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/whynow",
    title: "Why Now: PQC Compliance Deadlines & HNDL Risk | QuantZen",
    exactTitle: true,
    description:
      "Evidence-based quantum readiness timelines: RBI Q-SAFE, DPDP Rules May 2027, NSA CNSA 2.0, EU Cyber Resilience Act Dec 2027, and NIST IR 8547.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Why Now", path: "/whynow" }],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/product",
    title: "QuantZen Platform: Verify, Route & Prove Architecture",
    exactTitle: true,
    description:
      "Explore QuantZen subsystems: 6-language CycloneDX CBOM discovery, fixed-buffer agility scoring, bubblewrap PQC migration, IBM Qiskit modeling, and 24/7 Autonomous Red Agent.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™ Verify → Route → Prove Platform",
    breadcrumbs: [{ name: "Platform", path: "/product" }],
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/security",
    title: "Security Architecture: CBOM, Sandbox & Red Agent | QuantZen",
    exactTitle: true,
    description:
      "QuantZen security model: CycloneDX CBOM, key custody & CWE-338 detection, fail-closed bubblewrap PQC migration, Autonomous Red Agent, and SHA-256 audit chains.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Security", path: "/security" }],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/use-cases",
    title: "Post-Quantum Cybersecurity Use Cases by Sector | QuantZen",
    exactTitle: true,
    description:
      "Industry applications of QuantZen across banking & fintech, embedded IoT OEMs, cloud platforms, telecom, semiconductor advisory, and critical infrastructure.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Use Cases", path: "/use-cases" }],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/deployment",
    title: "Air-Gapped & On-Premises PQC Deployment | QuantZen",
    exactTitle: true,
    description:
      "Deploy QuantZen in air-gapped banking setups, on-premises data centers, private cloud, Kubernetes, or sandboxed CI pipelines with zero secret extraction.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Deployment", path: "/deployment" }],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/press",
    title: "Press Brief & Corporate Credentials | QuantNexus",
    exactTitle: true,
    description:
      "Official QuantNexus Technology Private Limited press brief, corporate credentials, ISO 9001:2015 certification (E20260852167), DPIIT DIPP285619, and QuantZen patent notice.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Press & Credentials", path: "/press" }],
    priority: "0.75",
    changefreq: "monthly",
  },
  {
    path: "/about",
    title: "Post-Quantum Cryptography Company | QuantNexus Technology",
    exactTitle: true,
    description:
      "About QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762), Bengaluru-based deep-tech cybersecurity company developing QuantZen.",
    schemaType: "Person",
    breadcrumbs: [{ name: "About QuantNexus", path: "/about" }],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Request a Demo or Quantum Readiness Assessment | QuantZen",
    exactTitle: true,
    description:
      "Contact QuantNexus Technology Private Limited in Bengaluru for QuantZen demos, private perimeter pilots, CBOM assessments, and enterprise PQC evaluations.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Contact", path: "/contact" }],
    priority: "0.9",
    changefreq: "monthly",
  },
  // Commercial Platform Solutions
  {
    path: "/platform/cbom-cryptographic-discovery",
    title: "CBOM Scanner & Cryptographic Discovery Tool | QuantZen",
    exactTitle: true,
    description:
      "Generate CycloneDX 1.6 Cryptographic Bills of Materials across 6-language ASTs, compiled binaries, 11 AWS services, and Linux eBPF libssl telemetry.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™ CBOM & Cryptographic Discovery",
    breadcrumbs: [
      { name: "Platform", path: "/product" },
      { name: "CBOM Scanner", path: "/platform/cbom-cryptographic-discovery" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/platform/crypto-agility",
    title: "Crypto-Agility Platform & Buffer Friction Analysis | QuantZen",
    exactTitle: true,
    description:
      "Detect fixed-size memory buffer overflows (/cbom/agility), hardcoded keys (/cbom/provenance), and weak PRNGs (CWE-338) before PQC deployment.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™ Crypto-Agility Engine",
    breadcrumbs: [
      { name: "Platform", path: "/product" },
      { name: "Crypto-Agility", path: "/platform/crypto-agility" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/platform/pqc-migration",
    title: "PQC Migration Platform & Sandboxed Hybrid Transition | QuantZen",
    exactTitle: true,
    description:
      "Simulate hybrid ML-KEM-768, ML-DSA-65, and SLH-DSA upgrades inside fail-closed bubblewrap sandboxes with OpenSSL 3.5+ roundtrip verification.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™ PQC Migration Engine",
    breadcrumbs: [
      { name: "Platform", path: "/product" },
      { name: "PQC Migration", path: "/platform/pqc-migration" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/platform/agentic-ai-security",
    title: "Autonomous Agentic AI Cybersecurity Platform | QuantZen",
    exactTitle: true,
    description:
      "24/7 SSRF-safe Autonomous Red Agent pairing continuous API security testing with cryptographic verification and SHA-256 chained audit trails.",
    schemaType: "SoftwareApplication",
    softwareName: "QuantZen™ Autonomous Red Agent",
    breadcrumbs: [
      { name: "Platform", path: "/product" },
      { name: "Agentic AI Security", path: "/platform/agentic-ai-security" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  // Commercial Industry Landing Pages
  {
    path: "/solutions/banking-fintech",
    title: "Post-Quantum Cryptography for Banks & Fintech | QuantZen",
    exactTitle: true,
    description:
      "Quantum-safe banking and payment security for core banking, UPI/card switches, and mobile apps aligned with RBI Q-SAFE, DPDP Rules, and SEBI-CSCRF.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Use Cases", path: "/use-cases" },
      { name: "Banking & Fintech", path: "/solutions/banking-fintech" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/solutions/embedded-iot-telecom",
    title: "Post-Quantum Cryptography for Embedded, IoT & Telecom | QuantZen",
    exactTitle: true,
    description:
      "C/C++ firmware AST, native binary CBOM, fixed-buffer overflow scoring, and partner-scoped Device Route sizing for EU CRA, CNSA 2.0, and telecom networks.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Use Cases", path: "/use-cases" },
      { name: "Embedded, IoT & Telecom", path: "/solutions/embedded-iot-telecom" },
    ],
    priority: "0.9",
    changefreq: "weekly",
  },
  // International / Regional Regulatory Pages
  {
    path: "/regulations/india-rbi-dpdp",
    title: "India PQC & Crypto Compliance: RBI Q-SAFE & DPDP | QuantZen",
    exactTitle: true,
    description:
      "Navigate India's RBI Q-SAFE committee, DPDP Rules 2025 (May 13, 2027), National Quantum Mission, and CERT-In cryptographic readiness requirements.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Why Now", path: "/whynow" },
      { name: "India RBI Q-SAFE & DPDP", path: "/regulations/india-rbi-dpdp" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/regulations/us-nist-cnsa",
    title: "US PQC Mandates: NIST FIPS, IR 8547 & NSA CNSA 2.0 | QuantZen",
    exactTitle: true,
    description:
      "Technical compliance guide to US NIST FIPS 203/204/205, NIST IR 8547 RSA/ECC deprecation, and NSA CNSA 2.0 2027-2031 procurement timelines.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Why Now", path: "/whynow" },
      { name: "US NIST & CNSA 2.0", path: "/regulations/us-nist-cnsa" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/regulations/eu-uk-cra-ncsc",
    title: "Europe & UK PQC Guidance: EU CRA, BSI & UK NCSC | QuantZen",
    exactTitle: true,
    description:
      "Understand EU Cyber Resilience Act (Dec 11, 2027) SBOM/CBOM obligations, European PQC roadmap, Germany BSI guidelines, ANSSI, and UK NCSC timelines.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Why Now", path: "/whynow" },
      { name: "EU CRA & UK NCSC", path: "/regulations/eu-uk-cra-ncsc" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  // Interactive Tools Hub & Tools
  {
    path: "/tools",
    title: "Free Post-Quantum Cryptography & CBOM Tools | QuantZen",
    exactTitle: true,
    description:
      "Client-side PQC engineering tools: Quantum Readiness Assessment, ML-KEM/ML-DSA/SLH-DSA Algorithm & Buffer Comparator, Sample CBOM Explorer, and NIST Reference Centre.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Tools", path: "/tools" }],
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/tools/quantum-readiness-assessment",
    title: "Free Quantum Readiness Assessment Questionnaire | QuantZen",
    exactTitle: true,
    description:
      "Assess enterprise cryptographic discovery, HNDL exposure, buffer agility, key custody, and regulatory readiness across India, US, EU, and UK in 3 minutes.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Tools", path: "/tools" },
      { name: "Quantum Readiness Assessment", path: "/tools/quantum-readiness-assessment" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/tools/pqc-algorithm-comparator",
    title: "ML-KEM, ML-DSA, SLH-DSA & RSA/ECC Comparator | QuantZen",
    exactTitle: true,
    description:
      "Interactive comparison of NIST FIPS 203, 204, and 205 key, ciphertext, and signature byte sizes against RSA/ECC, fixed buffers, and 128B/1500B network MTUs.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Tools", path: "/tools" },
      { name: "PQC Algorithm Comparator", path: "/tools/pqc-algorithm-comparator" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/tools/cbom-explorer",
    title: "CycloneDX CBOM Explorer & Migration Calculator | QuantZen",
    exactTitle: true,
    description:
      "Inspect a synthetic CycloneDX 1.6 CBOM with /cbom/agility and CWE-338 findings, download CBOM JSON and PQC Migration Checklists, and estimate migration effort.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Tools", path: "/tools" },
      { name: "CBOM Explorer", path: "/tools/cbom-explorer" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/tools/nist-pqc-reference",
    title: "NIST PQC Standards & Global Mandate Reference | QuantZen",
    exactTitle: true,
    description:
      "Searchable technical reference for NIST FIPS 203, FIPS 204, FIPS 205, NIST IR 8547, IETF hybrid drafts, RBI Q-SAFE, DPDP Rules, CNSA 2.0, and EU CRA.",
    schemaType: "WebPage",
    breadcrumbs: [
      { name: "Tools", path: "/tools" },
      { name: "NIST PQC Reference", path: "/tools/nist-pqc-reference" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  // Whitepapers Hub & Published Whitepapers
  {
    path: "/resources/whitepapers",
    title: "Published Whitepapers on PQC, CBOM & IoT Security | QuantZen",
    exactTitle: true,
    description:
      "Browse QuantZen's published whitepapers on Post-Quantum Cryptography, CycloneDX CBOM for IoT manufacturers, EU CRA compliance, and enterprise quantum readiness.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Published Whitepapers", path: "/resources/whitepapers" }],
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026",
    title: "Cyber Incident & Post-Quantum Threat Briefing Dec 2026 | QuantZen",
    exactTitle: true,
    description:
      "5-page plain-language awareness report covering December 2026 ransomware tracking on ransomware.live, major global breaches, urgent NSA/NIST/CERT-In/RBI PQC advisories, and how QuantZen protects organizations.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_015_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    headline:
      "Global Cyber Incident and Post-Quantum Threat Briefing: December 2026: A Plain-Language Guide to Active Ransomware Attacks, Major Data Breaches, Urgent Quantum Security Reports, and Practical Protection",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 015 · Cyber Incident & PQC Briefing (Dec 2026)",
        path: "/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security",
    title: "Post-Quantum Telecom, 5G Core, Open RAN & eSIM | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on securing 5G Core SBA, SUPI/SUCI subscriber privacy, Open RAN interfaces, GSMA SGP.32 eSIMs, and SEPP roaming with NIST ML-KEM and ML-DSA, fixed-buffer agility, and eBPF telemetry.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_014_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-20",
    dateModified: "2026-12-20",
    headline:
      "Post-Quantum Telecom, 5G Core, Open RAN, and eSIM Infrastructure Security: 5G Service-Based Architecture mTLS, SUCI Quantum-Safe Subscriber Privacy, GSMA SGP.32 eSIM Sizing, Fixed ASN.1 Buffer Agility, and Sovereign Carrier Resilience",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 014 · Telecom, 5G Core, Open RAN & eSIM PQC",
        path: "/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-ot-ics-critical-infrastructure-security",
    title: "Post-Quantum OT, ICS & Critical Infrastructure Security | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on securing SCADA, substations, OPC UA, IEC 62351, DNP3, and air-gapped industrial control systems with NIST ML-KEM and ML-DSA, fixed PLC buffer agility, and eBPF telemetry.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_013_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    headline:
      "Post-Quantum OT, ICS, and Critical Infrastructure Security: IEC 62443 Purdue-Zone Defense, OPC UA and IEC 62351 Modernization, Fixed PLC Buffer Agility, Air-Gapped Telemetry, and Long-Lifecycle Grid Resilience",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 013 · OT, ICS & Critical Infrastructure PQC",
        path: "/whitepapers/post-quantum-ot-ics-critical-infrastructure-security",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation",
    title: "Post-Quantum Identity, IAM, Passkeys & Federation | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on migrating FIDO2 passkeys, OpenSSH mlkem768x25519 bastions, Kerberos PKINIT, SAML/OIDC IdPs, and AWS IAM trusts to NIST ML-KEM and ML-DSA with buffer agility and provenance gates.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_012_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    headline:
      "Post-Quantum Identity, IAM, Passkeys, and Zero-Trust Federation: Hybrid FIDO2 WebAuthn Attestation, OpenSSH ML-KEM Bastions, Kerberos PKINIT, SAML and OIDC Token Agility, and Privileged Credential Provenance",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 012 · Identity, IAM & Federation PQC",
        path: "/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-network-vpn-sovereign-wan-security",
    title: "Post-Quantum Network, VPN & Sovereign WAN Security | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on migrating IPsec IKEv2 (RFC 9370), hybrid WireGuard, QUIC/HTTP3, and AWS edge gateways to NIST ML-KEM and ML-DSA with eBPF telemetry and socket-buffer agility.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_011_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    headline:
      "Post-Quantum Network, VPN, and Sovereign WAN Security: RFC 9370 IKEv2 ML-KEM Key Exchange, Hybrid WireGuard Tunnels, QUIC Packet Agility, eBPF Live-Wire Telemetry, and Zero-Trust Backbone Provenance",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 011 · Network, VPN & Sovereign WAN PQC",
        path: "/whitepapers/post-quantum-network-vpn-sovereign-wan-security",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security",
    title: "Post-Quantum Data-at-Rest & KMS Envelope Security | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on protecting stored databases, S3/EBS volumes, and sovereign backups against HNDL with ML-KEM-1024 envelope re-wrapping, AES-256-GCM, DEK buffer agility, and KMS custody.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_010_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
    headline:
      "Post-Quantum Data-at-Rest, Database Encryption, and Sovereign Storage Security: ML-KEM Envelope Re-Wrapping, Fixed-Size DEK Column Agility, Cloud KMS Custody, Air-Gapped Backup Provenance, and Long-Term HNDL Defense",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 010 · Data-at-Rest & KMS PQC",
        path: "/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-pki-automated-certificate-lifecycle",
    title: "Post-Quantum PKI & Automated Certificate Lifecycle | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on modernizing enterprise PKI with ML-DSA and SLH-DSA CAs, ACME/EST 47-day rotation, HSM custody, ASN.1 buffer agility, and eBPF certificate telemetry.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_009_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    headline:
      "Post-Quantum PKI and Automated Certificate Lifecycle Management: Hybrid X.509 Chains, HSM Custody, and Zero-Outage Rotation: ML-DSA and SLH-DSA Certificate Sizing, Composite and Dual-Root CA Hierarchies, ACME and EST Protocol Agility, ASN.1 Fixed-Buffer Audits, and Continuous Rotation Proof",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 009 · Post-Quantum PKI & CLM",
        path: "/whitepapers/post-quantum-pki-automated-certificate-lifecycle",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-api-security-service-mesh-telemetry",
    title: "Post-Quantum API Security & Service Mesh mTLS | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on securing REST, gRPC, and microservice APIs with ML-DSA JWT/COSE tokens, X25519MLKEM768 service mesh mTLS, eBPF libssl shadow-API telemetry, and fixed-buffer agility.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_008_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    headline:
      "Post-Quantum API Security and Service Mesh Architecture: ML-DSA Tokens, Hybrid mTLS, and Runtime Telemetry: PQC JWT and OAuth2 Sizing, East-West X25519MLKEM768 Service Meshes, eBPF Shadow-API Discovery, Fixed-Buffer Header Agility, and Autonomous Red-Agent Verification",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 008 · API & Service Mesh PQC",
        path: "/whitepapers/post-quantum-api-security-service-mesh-telemetry",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance",
    title: "Post-Quantum Software Supply Chain & CI/CD Security | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on securing software supply chains and CI/CD pipelines with ML-DSA and SLH-DSA signing, ephemeral OIDC identity, CycloneDX 1.6 CBOM gates, and hermetic bubblewrap sandboxes.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_007_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    headline:
      "Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates, and Hermetic CI/CD Pipelines: ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 007 · Software Supply Chain PQC",
        path: "/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/pqc-migration-banking-payment-sovereign-cloud",
    title: "Zero-Downtime PQC Migration for Banking & Sovereign Cloud | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on zero-downtime post-quantum migration for core banking, payment switches, hybrid X25519MLKEM768 TLS 1.3, eBPF live-wire telemetry, KMS/HSM envelopes, and air-gapped perimeters.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_006_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    headline:
      "Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure: Hybrid TLS 1.3, HSM & KMS Envelope Modernization, eBPF Live-Wire Telemetry, Fixed-Buffer Agility, and Sandboxed Verification",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 006 · Banking & Sovereign Cloud PQC",
        path: "/whitepapers/pqc-migration-banking-payment-sovereign-cloud",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/securing-agentic-ai-post-quantum-era",
    title: "Securing Agentic AI Systems in the Post-Quantum Era | QuantZen",
    exactTitle: true,
    description:
      "15-page technical whitepaper on securing autonomous AI agents, MCP tool buses, SPIFFE/ML-DSA identity, AEAD secret isolation, bubblewrap sandboxes, and hybrid X25519MLKEM768 transport.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_005_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    headline:
      "Securing Agentic AI Systems in the Post-Quantum Era: Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution, and Quantum-Safe Governance for Autonomous Workflows",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 005 · Agentic AI & PQC Security",
        path: "/whitepapers/securing-agentic-ai-post-quantum-era",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/adding-pqc-to-firmware-embedded-designs",
    title: "How to Add PQC to Firmware & Embedded Designs | QuantZen",
    exactTitle: true,
    description:
      "Practical 15-page engineering guide to adding post-quantum cryptography (ML-KEM, ML-DSA, LMS SP 800-208) to embedded firmware, bootloaders, RTOS memory budgets, and constrained links.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_004_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    headline:
      "Adding Post-Quantum Cryptography to Firmware and Embedded Designs: A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 004 · Firmware & Embedded PQC",
        path: "/whitepapers/adding-pqc-to-firmware-embedded-designs",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/whitepapers/connected-device-lifecycle-security",
    title: "Connected Device Lifecycle Security | QuantZen",
    exactTitle: true,
    description:
      "Learn how manufacturers can secure connected devices across complex supply chains using secure design, SBOM, CBOM, crypto-agility and post-quantum readiness.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_003_Cover.png",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    headline:
      "Securing the Connected Device Lifecycle: An End-to-End Approach to Supply Chain Security, Cryptographic Trust and Post-Quantum Readiness",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 003 · Connected Device Lifecycle",
        path: "/whitepapers/connected-device-lifecycle-security",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials",
    title: "Why IoT Manufacturers Need a Cryptographic Bill of Materials | QuantZen",
    exactTitle: true,
    description:
      "Whitepaper 002: Why IoT and embedded OEMs need a CycloneDX Cryptographic Bill of Materials (CBOM) for firmware visibility, EU CRA compliance, buffer agility, and PQC readiness.",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    headline:
      "WHY IoT MANUFACTURERS NEED A CRYPTOGRAPHIC BILL OF MATERIALS: Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      {
        name: "Whitepaper 002 · IoT CBOM",
        path: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials",
      },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  {
    path: "/resources/whitepapers/understanding-post-quantum-cryptography",
    title: "Post-Quantum Cryptography Explained: The Quantum Era | QuantZen",
    exactTitle: true,
    description:
      "A free, non-technical guide to quantum computing, post-quantum cryptography, digital security and how organisations can prepare for the quantum era.",
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    headline: "THE QUANTUM ERA: Understanding the Future of Digital Security",
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      { name: "Whitepaper 001 · The Quantum Era", path: "/resources/whitepapers/understanding-post-quantum-cryptography" },
    ],
    priority: "0.95",
    changefreq: "monthly",
  },
  // Knowledge Hub & Cluster Pillar Guides
  {
    path: "/knowledge",
    title: "Post-Quantum Cryptography Knowledge Hub | QuantZen",
    exactTitle: true,
    description:
      "Eight interconnected technical clusters covering Post-Quantum Cryptography, NIST FIPS 203/204/205, CycloneDX CBOM, Crypto-Agility, Agentic AI, and Engineering Research.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Knowledge Hub", path: "/knowledge" }],
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/knowledge/what-is-post-quantum-cryptography",
    title: "What Is Post-Quantum Cryptography? Enterprise Guide | QuantZen",
    exactTitle: true,
    description:
      "Complete enterprise guide to Post-Quantum Cryptography (PQC): Shor and Grover algorithms, lattice and hash-based math, Harvest Now Decrypt Later, and migration planning.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "What Is Post-Quantum Cryptography? A Complete Enterprise Guide",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "What Is Post-Quantum Cryptography?", path: "/knowledge/what-is-post-quantum-cryptography" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/harvest-now-decrypt-later",
    title: "Harvest Now, Decrypt Later (HNDL): Enterprise Guide | QuantZen",
    exactTitle: true,
    description:
      "Understand Harvest Now, Decrypt Later (HNDL) threats, Mosca's theorem, data confidentiality lifespans, and how enterprises prioritize PQC migration today.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "Harvest Now, Decrypt Later: What Enterprises Need to Know",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "Harvest Now, Decrypt Later", path: "/knowledge/harvest-now-decrypt-later" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/nist-pqc-standards-explained",
    title: "NIST PQC Standards Explained: FIPS 203, 204 & 205 | QuantZen",
    exactTitle: true,
    description:
      "Technical breakdown of NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), and NIST IR 8547 deprecation schedules for RSA and ECC.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "NIST Post-Quantum Cryptography Standards Explained",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "NIST PQC Standards Explained", path: "/knowledge/nist-pqc-standards-explained" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/what-is-cryptographic-bill-of-materials",
    title: "What Is a Cryptographic Bill of Materials (CBOM)? | QuantZen",
    exactTitle: true,
    description:
      "Learn how a CycloneDX 1.6 Cryptographic Bill of Materials (CBOM) inventories algorithms, keys, certificates, and binaries beyond traditional SBOMs.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "What Is a Cryptographic Bill of Materials?",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "What Is a CBOM?", path: "/knowledge/what-is-cryptographic-bill-of-materials" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/what-is-crypto-agility",
    title: "What Is Crypto-Agility? Architecture & Buffer Guide | QuantZen",
    exactTitle: true,
    description:
      "Engineering guide to crypto-agility: abstracting cryptographic providers, eliminating hardcoded keys and weak PRNGs (CWE-338), and resolving fixed-buffer friction.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "What Is Crypto-Agility?",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "What Is Crypto-Agility?", path: "/knowledge/what-is-crypto-agility" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/how-to-perform-quantum-readiness-assessment",
    title: "How to Perform a Quantum Readiness Assessment | QuantZen",
    exactTitle: true,
    description:
      "Step-by-step enterprise methodology for cryptographic inventory, risk scoring, fixed-buffer agility checks, sandboxed pilot testing, and PQC roadmapping.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "How to Perform a Quantum Readiness Assessment",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "Quantum Readiness Assessment Guide", path: "/knowledge/how-to-perform-quantum-readiness-assessment" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/post-quantum-cryptography-for-banks",
    title: "Post-Quantum Cryptography for Banks: Architecture Guide | QuantZen",
    exactTitle: true,
    description:
      "Technical playbook for banking CISOs and architects covering core banking, UPI/payment gateways, HSMs, air-gapped discovery, RBI Q-SAFE, and DPDP Rules.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "Post-Quantum Cryptography for Banks",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "PQC for Banks", path: "/knowledge/post-quantum-cryptography-for-banks" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/autonomous-agentic-ai-in-cybersecurity",
    title: "Autonomous Agentic AI in Cybersecurity | QuantZen",
    exactTitle: true,
    description:
      "How SSRF-hardened autonomous security agents pair deterministic cryptographic checks with multi-turn API verification and human-in-the-loop governance.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "Autonomous Agentic AI in Cybersecurity",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "Autonomous Agentic AI in Cybersecurity", path: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
    ],
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/knowledge/quantzen-verify-route-prove-architecture",
    title: "How QuantZen's Verify → Route → Prove Architecture Works",
    exactTitle: true,
    description:
      "Architectural deep dive into QuantZen's 5-stage Verify → Route → Prove pipeline: Tree-sitter AST, CycloneDX CBOM, bubblewrap sandboxes, Qiskit modeling, and SHA-256 audit chains.",
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    headline: "How QuantZen's Verify → Route → Prove Architecture Works",
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: "Verify → Route → Prove Architecture", path: "/knowledge/quantzen-verify-route-prove-architecture" },
    ],
    priority: "0.9",
    changefreq: "monthly",
  },
  // Legal pages
  {
    path: "/privacypolicy",
    title: "Privacy Policy | QuantZen™ by QuantNexus",
    exactTitle: true,
    description:
      "Privacy Policy of QuantNexus Technology Private Limited (CIN: U63999KA2026PTC222762) for www.quantzenpqc.com.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Privacy Policy", path: "/privacypolicy" }],
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/termsofuse",
    title: "Terms of Use | QuantZen™ by QuantNexus",
    exactTitle: true,
    description:
      "Website Terms of Use governing www.quantzenpqc.com, operated by QuantNexus Technology Private Limited.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Terms of Use", path: "/termsofuse" }],
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/cookie",
    title: "Cookie Policy | QuantZen™ by QuantNexus",
    exactTitle: true,
    description:
      "Cookie Policy detailing essential cookies and optional analytics preferences on www.quantzenpqc.com.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Cookie Policy", path: "/cookie" }],
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/responsibledisclosurepolicy",
    title: "Responsible Disclosure Policy | QuantZen™ by QuantNexus",
    exactTitle: true,
    description:
      "Security vulnerability reporting and responsible disclosure policy for QuantNexus Technology Private Limited and QuantZen.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Responsible Disclosure", path: "/responsibledisclosurepolicy" }],
    priority: "0.4",
    changefreq: "yearly",
  },
  {
    path: "/exportcontrol",
    title: "Export Control Notice | QuantZen™ by QuantNexus",
    exactTitle: true,
    description:
      "Export control and cryptographic software compliance notice for QuantZen by QuantNexus Technology Private Limited.",
    schemaType: "WebPage",
    breadcrumbs: [{ name: "Export Control", path: "/exportcontrol" }],
    priority: "0.3",
    changefreq: "yearly",
  },
];

export function getRouteMeta(pathname) {
  const normalized = !pathname || pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return ROUTE_META.find((r) => r.path === normalized) || null;
}

export { SITE_CONFIG };
