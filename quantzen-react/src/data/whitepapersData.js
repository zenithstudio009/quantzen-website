export const WHITEPAPERS = [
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
