export const WHITEPAPERS = [
  {
    number: "004",
    slug: "adding-pqc-to-firmware-embedded-designs",
    path: "/whitepapers/adding-pqc-to-firmware-embedded-designs",
    sourceFile: "src/pages/WhitepaperFirmwareEmbeddedPqc.jsx",
    seriesLabel: "QuantZen Knowledge Series · Whitepaper 004",
    shortTitle: "Adding PQC to Firmware & Embedded Designs",
    title: "Adding Post-Quantum Cryptography to Firmware and Embedded Designs",
    subtitle:
      "A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture",
    headline:
      "Adding Post-Quantum Cryptography to Firmware and Embedded Designs: A Practical Engineering Guide to Bootloaders, Memory Budgets, Silicon Roots of Trust, and Crypto-Agile Firmware Architecture",
    seoTitle: "How to Add PQC to Firmware & Embedded Designs | QuantZen",
    seoDescription:
      "Practical 15-page engineering guide to adding post-quantum cryptography (ML-KEM, ML-DSA, LMS SP 800-208) to embedded firmware, bootloaders, RTOS memory budgets, and constrained links.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_004_Cover.png",
    summary:
      "An open-access 15-page architectural handbook for embedded engineers and OEM product teams integrating NIST-standardized PQC (FIPS 203/204/205 and SP 800-208 LMS) into constrained microcontrollers: covering CBOM audits, MCU memory tiers, quantum-safe Secure Boot, TLV buffers, low-MTU radios, side-channel defenses, PSA Crypto abstraction, and safe canary OTA rollouts.",
    audience:
      "Embedded Systems Architects, Firmware Engineers, Silicon & IoT OEMs, RTOS & Bootloader Developers, Security Leads",
    edition: "December 2026 Edition",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    readTime: "18 min read",
    pageCount: 15,
    pdfUrl: "/QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf",
    pdfFilename: "QuantZen_Whitepaper_004_Firmware_Embedded_PQC.pdf",
    pdfSizeLabel: "1.4 MB",
    topics: [
      "Embedded PQC",
      "Secure Boot",
      "Firmware Architecture",
      "Crypto-Agility",
      "IoT Security",
    ],
    highlights: [
      "Exact NIST FIPS 203/204/205 & SP 800-208 (LMS) byte footprints mapped across Tier 1, Tier 2 Cortex-M4/M33, and Tier 3 Linux silicon",
      "Quantum-safe Secure Boot architecture (LMS vs. ML-DSA), OTP key-hash storage, TLV image trailers, and dual-bank A/B flash sizing",
      "Low-MTU radio mitigations (127-byte IEEE 802.15.4 & DTLS 1.3), NTT/Keccak hardware offload, SP 800-90B TRNG health tests, and DPA masking",
      "Production embedded toolchains (wolfSSL/wolfBoot, mbedTLS + PSA Crypto, pqm4), five-gate HIL verification, and CNSA 2.0 / EU CRA alignment",
    ],
    status: "published",
  },
  {
    number: "003",
    slug: "connected-device-lifecycle-security",
    path: "/whitepapers/connected-device-lifecycle-security",
    sourceFile: "src/pages/WhitepaperConnectedDeviceLifecycle.jsx",
    seriesLabel: "QuantZen Knowledge Series · Whitepaper 003",
    shortTitle: "Securing the Connected Device Lifecycle",
    title: "Securing the Connected Device Lifecycle",
    subtitle:
      "An End-to-End Approach to Supply Chain Security, Cryptographic Trust and Post-Quantum Readiness",
    headline:
      "Securing the Connected Device Lifecycle: An End-to-End Approach to Supply Chain Security, Cryptographic Trust and Post-Quantum Readiness",
    seoTitle: "Connected Device Lifecycle Security | QuantZen",
    seoDescription:
      "Learn how manufacturers can secure connected devices across complex supply chains using secure design, SBOM, CBOM, crypto-agility and post-quantum readiness.",
    ogImage: "https://www.quantzenpqc.com/QuantZen_Whitepaper_003_Cover.png",
    summary:
      "An original 15-page educational whitepaper guiding product manufacturers, engineering leaders, and policymakers through connected device lifecycle security: covering multi-tier supply chains, hardware-backed identity, SBOM vs. CBOM visibility, OTA maintenance, EU CRA and NIST alignment, and post-quantum agility.",
    audience:
      "IoT & Embedded OEMs, Semiconductor & Telecom Leaders, Engineering Managers, CISOs & Policymakers",
    edition: "December 2026 Edition",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readTime: "16 min read",
    pageCount: 15,
    pdfUrl: "/QuantZen_Whitepaper_003_Connected_Device_Lifecycle.pdf",
    pdfFilename: "QuantZen_Whitepaper_003_Connected_Device_Lifecycle.pdf",
    pdfSizeLabel: "1.0 MB",
    topics: [
      "Device Lifecycle",
      "Supply Chain",
      "SBOM & CBOM",
      "Crypto-Agility",
      "PQC Readiness",
    ],
    highlights: [
      "Six-layer product anatomy and seven-tier supply-chain dependency flows from silicon makers to cloud operators",
      "Hardware root of trust, Secure Elements, X.509 certificates, and Secure Boot explained through a passport analogy",
      "SBOM vs. CBOM (CycloneDX v1.6/v1.7 / ECMA-424) with an illustrative smart gateway inventory containing zero secrets",
      "Authenticated A/B OTA updates, crypto-agility constraints, and EU CRA / NIST IR 8259 Rev. 1 / CSWP 39 clarity",
    ],
    status: "published",
  },
  {
    number: "002",
    slug: "why-iot-manufacturers-need-cryptographic-bill-of-materials",
    path: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials",
    sourceFile: "src/pages/WhitepaperIotCbom.jsx",
    seriesLabel: "QuantZen Knowledge Series · Whitepaper 002",
    shortTitle: "Why IoT Manufacturers Need a CBOM",
    title: "Why IoT Manufacturers Need a Cryptographic Bill of Materials",
    subtitle: "Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets",
    headline:
      "WHY IoT MANUFACTURERS NEED A CRYPTOGRAPHIC BILL OF MATERIALS: Visibility, Compliance, and Post-Quantum Readiness Across Connected Hardware Fleets",
    seoTitle: "Why IoT Manufacturers Need a Cryptographic Bill of Materials | QuantZen",
    seoDescription:
      "Whitepaper 002: Why IoT and embedded OEMs need a CycloneDX Cryptographic Bill of Materials (CBOM) for firmware visibility, EU CRA compliance, buffer agility, and PQC readiness.",
    summary:
      "A 15-page practical guide explaining why SBOMs alone leave hidden cryptographic risks inside firmware and OEM supply chains, how fixed C buffers and 10 to 20 year device lifecycles amplify post-quantum exposure, and how manufacturers adopt CycloneDX 1.6 CBOMs.",
    audience: "IoT OEMs, Embedded Engineers, Product Security Architects, CISOs & Compliance Leads",
    edition: "November 29, 2026 Edition",
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    readTime: "15 min read",
    pageCount: 15,
    pdfUrl: "/QuantZen_Whitepaper_002_IoT_CBOM.pdf",
    pdfFilename: "QuantZen_Whitepaper_002_IoT_CBOM.pdf",
    pdfSizeLabel: "1.8 MB",
    topics: ["IoT Security", "CycloneDX CBOM", "EU CRA", "Embedded Firmware", "PQC Readiness"],
    highlights: [
      "Where hidden algorithms, keys, and certificates live inside bootloaders, RTOS firmware, and ODM radio modules",
      "Why SBOMs miss cipher modes, key lengths, hardcoded keys, weak PRNGs (CWE-338), and fixed-size memory buffers",
      "Byte-footprint impact of NIST FIPS 203/204 (ML-KEM & ML-DSA) on RAM, flash, and 128-byte LoRaWAN/802.15.4 MTUs",
      "Compliance alignment with EU CRA (Dec 2027), NSA CNSA 2.0, NIST IR 8547, US Cyber Trust Mark, and India DPDP Rules",
    ],
    status: "published",
  },
  {
    number: "001",
    slug: "understanding-post-quantum-cryptography",
    path: "/resources/whitepapers/understanding-post-quantum-cryptography",
    sourceFile: "src/pages/WhitepaperQuantumEra.jsx",
    seriesLabel: "QuantZen Knowledge Series · Whitepaper 001",
    shortTitle: "The Quantum Era",
    title: "The Quantum Era: Understanding the Future of Digital Security",
    subtitle: "A Non-Technical Guide to Quantum Computing, Post-Quantum Cryptography, AI & Digital Trust",
    headline: "THE QUANTUM ERA: Understanding the Future of Digital Security",
    seoTitle: "Post-Quantum Cryptography Explained: The Quantum Era | QuantZen",
    seoDescription:
      "A free, non-technical guide to quantum computing, post-quantum cryptography, digital security and how organisations can prepare for the quantum era.",
    summary:
      "A free, non-technical 15-page guide explaining how everyday digital locks work, why Harvest Now, Decrypt Later matters today, how NIST post-quantum cryptography protects data, and how organisations prepare responsibly.",
    audience: "Executives, Banking Directors, Policymakers, Educators & Technology Leaders",
    edition: "November 28, 2026 Edition",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readTime: "14 min read",
    pageCount: 15,
    pdfUrl: "/QuantZen_Whitepaper_001_The_Quantum_Era.pdf",
    pdfFilename: "QuantZen_Whitepaper_001_The_Quantum_Era.pdf",
    pdfSizeLabel: "2.2 MB",
    topics: ["Post-Quantum Cryptography", "Quantum Computing", "Digital Trust", "Agentic AI"],
    highlights: [
      "Plain-English walkthrough of digital trust, public-key encryption, and how quantum computing changes threat models",
      "Steal Today, Decrypt Tomorrow (HNDL) risk analysis for banking, telecom, healthcare, and public infrastructure",
      "Overview of NIST FIPS 203/204/205 standards and global government transition timelines",
      "How cryptographic visibility, crypto-agility, and human-governed AI accelerate enterprise readiness",
    ],
    status: "published",
  },
];

export function getWhitepaperBySlug(slug) {
  return WHITEPAPERS.find((wp) => wp.slug === slug) || null;
}
