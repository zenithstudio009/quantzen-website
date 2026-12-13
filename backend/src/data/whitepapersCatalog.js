export const WHITEPAPER_CATALOG = [
  {
    number: "008",
    slug: "post-quantum-api-security-service-mesh-telemetry",
    path: "/whitepapers/post-quantum-api-security-service-mesh-telemetry",
    title:
      "Post-Quantum API Security and Service Mesh Architecture: ML-DSA Tokens, Hybrid mTLS, and Runtime Telemetry",
    subtitle:
      "PQC JWT and OAuth2 Sizing, East-West X25519MLKEM768 Service Meshes, eBPF Shadow-API Discovery, Fixed-Buffer Header Agility, and Autonomous Red-Agent Verification",
    pdfUrl: "/QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf",
    pdfFilename: "QuantZen_Whitepaper_008_API_Service_Mesh_PQC.pdf",
    pdfSizeLabel: "1.2 MB",
    pageCount: 15,
  },
  {
    number: "007",
    slug: "post-quantum-software-supply-chain-ci-cd-provenance",
    path: "/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance",
    title:
      "Post-Quantum Software Supply Chain Security: Signed Provenance, CycloneDX CBOM Gates, and Hermetic CI/CD Pipelines",
    subtitle:
      "ML-DSA and SLH-DSA Artifact Signing, Ephemeral OIDC Build Identity, OCI Registry Sizing, Fixed-Buffer PR Gates, and Tamper-Evident Audit Chains",
    pdfUrl: "/QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf",
    pdfFilename: "QuantZen_Whitepaper_007_Software_Supply_Chain_PQC.pdf",
    pdfSizeLabel: "1.2 MB",
    pageCount: 15,
  },
  {
    number: "006",
    slug: "pqc-migration-banking-payment-sovereign-cloud",
    path: "/whitepapers/pqc-migration-banking-payment-sovereign-cloud",
    title:
      "Zero-Downtime Post-Quantum Migration for Banking, Payment Rails, and Sovereign Cloud Infrastructure",
    subtitle:
      "Hybrid TLS 1.3, HSM & KMS Envelope Modernization, eBPF Live-Wire Telemetry, Fixed-Buffer Agility, and Sandboxed Verification",
    pdfUrl: "/QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf",
    pdfFilename: "QuantZen_Whitepaper_006_Banking_Payment_Sovereign_PQC.pdf",
    pdfSizeLabel: "1.2 MB",
    pageCount: 15,
  },
  {
    number: "005",
    slug: "securing-agentic-ai-post-quantum-era",
    path: "/whitepapers/securing-agentic-ai-post-quantum-era",
    title: "Securing Agentic AI Systems in the Post-Quantum Era",
    subtitle:
      "Cryptographic Identity, Ephemeral Credentials, Zero-Trust Tool Execution, and Quantum-Safe Governance for Autonomous Workflows",
    pdfUrl: "/QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf",
    pdfFilename: "QuantZen_Whitepaper_005_Agentic_AI_PQC_Security.pdf",
    pdfSizeLabel: "1.1 MB",
    pageCount: 15,
  },
  {
    number: "004",
    slug: "adding-pqc-to-firmware-embedded-designs",
    path: "/whitepapers/adding-pqc-to-firmware-embedded-designs",
    title: "Adding Post-Quantum Cryptography to Firmware and Embedded Designs",
    subtitle:
      "A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture",
    pdfUrl: "/QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf",
    pdfFilename: "QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf",
    pdfSizeLabel: "1.4 MB",
    pageCount: 15,
  },
  {
    number: "003",
    slug: "connected-device-lifecycle-security",
    path: "/whitepapers/connected-device-lifecycle-security",
    title: "Securing the Connected Device Lifecycle",
    subtitle:
      "An End-to-End Approach to Supply Chain Security, Cryptographic Trust and Post-Quantum Readiness",
    pdfUrl: "/QuantZen_Whitepaper_003_Connected_Device_Lifecycle.pdf",
    pdfFilename: "QuantZen_Whitepaper_003_Connected_Device_Lifecycle.pdf",
    pdfSizeLabel: "1.0 MB",
    pageCount: 15,
  },
  {
    number: "002",
    slug: "why-iot-manufacturers-need-cryptographic-bill-of-materials",
    path: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials",
    title: "Why IoT Manufacturers Need a Cryptographic Bill of Materials",
    subtitle:
      "Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets",
    pdfUrl: "/QuantZen_Whitepaper_002_IoT_CBOM.pdf",
    pdfFilename: "QuantZen_Whitepaper_002_IoT_CBOM.pdf",
    pdfSizeLabel: "1.8 MB",
    pageCount: 15,
  },
  {
    number: "001",
    slug: "understanding-post-quantum-cryptography",
    path: "/resources/whitepapers/understanding-post-quantum-cryptography",
    title: "The Quantum Era: Understanding the Future of Digital Security",
    subtitle:
      "A Non-Technical Guide to Quantum Computing, Post-Quantum Cryptography, AI & Digital Trust",
    pdfUrl: "/QuantZen_Whitepaper_001_The_Quantum_Era.pdf",
    pdfFilename: "QuantZen_Whitepaper_001_The_Quantum_Era.pdf",
    pdfSizeLabel: "2.2 MB",
    pageCount: 15,
  },
];

export function resolveWhitepaper({ slug, number }) {
  if (slug) {
    const bySlug = WHITEPAPER_CATALOG.find((w) => w.slug === String(slug).trim());
    if (bySlug) return bySlug;
  }
  if (number) {
    const padded = String(number).trim().padStart(3, "0");
    return WHITEPAPER_CATALOG.find((w) => w.number === padded) || null;
  }
  return null;
}
