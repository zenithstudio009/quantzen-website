export const KNOWLEDGE_CLUSTERS = [
  {
    id: "pqc-fundamentals",
    number: "01",
    name: "Post-Quantum Cryptography Fundamentals",
    summary: "Core mechanics of Shor's and Grover's algorithms, Harvest Now Decrypt Later (HNDL), and enterprise migration urgency.",
    primaryPath: "/knowledge/what-is-post-quantum-cryptography",
    productLink: { label: "Explore QuantZen™ Platform", to: "/product" },
  },
  {
    id: "nist-standards",
    number: "02",
    name: "NIST PQC Standards",
    summary: "Deep dives into FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), and NIST IR 8547 transition schedules.",
    primaryPath: "/knowledge/nist-pqc-standards-explained",
    productLink: { label: "Compare NIST PQC Sizes", to: "/tools/pqc-algorithm-comparator" },
  },
  {
    id: "cbom-discovery",
    number: "03",
    name: "Cryptographic Discovery & CBOM",
    summary: "CycloneDX 1.6 Cryptographic Bills of Materials across 6-language ASTs, compiled binaries, AWS cloud, and eBPF telemetry.",
    primaryPath: "/knowledge/what-is-cryptographic-bill-of-materials",
    productLink: { label: "QuantZen™ CBOM Scanner", to: "/platform/cbom-cryptographic-discovery" },
  },
  {
    id: "crypto-agility",
    number: "04",
    name: "Crypto-Agility",
    summary: "Eliminating hardcoded keys, weak PRNGs (CWE-338), and fixed byte-buffer friction before algorithm transitions.",
    primaryPath: "/knowledge/what-is-crypto-agility",
    productLink: { label: "QuantZen™ Crypto-Agility", to: "/platform/crypto-agility" },
  },
  {
    id: "pqc-migration",
    number: "05",
    name: "PQC Migration & Implementation",
    summary: "Risk-based quantum readiness assessments, sandboxed hybrid migration, and phased rollout governance.",
    primaryPath: "/knowledge/how-to-perform-quantum-readiness-assessment",
    productLink: { label: "Free Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
  },
  {
    id: "agentic-ai",
    number: "06",
    name: "Autonomous Agentic AI Cybersecurity",
    summary: "SSRF-hardened autonomous Red Agent verification paired with deterministic cryptographic and policy controls.",
    primaryPath: "/knowledge/autonomous-agentic-ai-in-cybersecurity",
    productLink: { label: "Agentic AI Security Platform", to: "/platform/agentic-ai-security" },
  },
  {
    id: "industry-readiness",
    number: "07",
    name: "Industry-Specific Quantum Readiness",
    summary: "Sector playbooks for banking, fintech, payments, embedded OEMs, telecom, and critical infrastructure.",
    primaryPath: "/knowledge/post-quantum-cryptography-for-banks",
    productLink: { label: "Banking & Fintech Solutions", to: "/solutions/banking-fintech" },
  },
  {
    id: "original-research",
    number: "08",
    name: "Original Research & Engineering",
    summary: "Architectural internals, Verify → Route → Prove pipelines, and reproducible cryptographic discovery benchmarks.",
    primaryPath: "/knowledge/quantzen-verify-route-prove-architecture",
    productLink: { label: "Inspect Sample CBOM", to: "/tools/cbom-explorer" },
  },
];

export const KNOWLEDGE_ARTICLES = [
  {
    slug: "what-is-post-quantum-cryptography",
    path: "/knowledge/what-is-post-quantum-cryptography",
    clusterId: "pqc-fundamentals",
    clusterName: "Cluster 01 · PQC Fundamentals",
    title: "What Is Post-Quantum Cryptography? A Complete Enterprise Guide",
    summary:
      "Post-Quantum Cryptography (PQC) replaces classical public-key algorithms (RSA, ECC, Diffie-Hellman) with quantum-resistant mathematical problems running on existing classical hardware.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Classical Public-Key Vulnerability vs. Post-Quantum Transition",
    diagramSteps: ["RSA / ECC / ECDH", "Shor's Algorithm Risk", "NIST FIPS 203 / 204 / 205", "Crypto-Agile Hybrid"],
    sections: [
      {
        heading: "Direct Definition",
        paragraphs: [
          "Post-Quantum Cryptography (PQC) refers to cryptographic algorithms designed to run on conventional classical computers (servers, browsers, mobile apps, and microcontrollers) while resisting attacks from both classical supercomputers and future cryptographically relevant quantum computers (CRQCs).",
          "Unlike Quantum Key Distribution (QKD), which relies on specialized optical hardware and physical quantum channels, PQC is software- and silicon-implementable across existing TCP/IP networks, APIs, certificates, and HSMs.",
        ],
      },
      {
        heading: "Why Quantum Computing Threatens RSA and ECC",
        paragraphs: [
          "Classical public-key security rests on integer factorization (RSA) and the discrete logarithm problem over finite fields or elliptic curves (DH, ECDH, ECDSA). In 1994, Peter Shor demonstrated a quantum algorithm capable of solving both problems in polynomial time on a sufficiently large, fault-tolerant quantum computer.",
          "Symmetric ciphers (such as AES) and cryptographic hashes (such as SHA-256/SHA-3) are impacted differently: Grover's search algorithm provides a quadratic speedup, effectively halving brute-force bit security (making AES-256 and SHA-256/384 standard recommended targets).",
        ],
        code: `# Practical enterprise risk classification
RSA-2048 / ECDSA P-256   -> Vulnerable to Shor's algorithm (Asymmetric replacement required)
AES-128                  -> Reduced margin under Grover (Prefer AES-256 for long-lived confidentiality)
AES-256 / SHA-256        -> Generally retained with adequate post-quantum security margin`,
      },
      {
        heading: "Limitations & Practical Considerations",
        paragraphs: [
          "No credible authority specifies an exact calendar year when a fault-tolerant CRQC capable of breaking RSA-2048 will arrive. However, enterprise risk does not wait for that date: 'Harvest Now, Decrypt Later' adversaries can capture encrypted traffic today, and regulatory bodies (NIST IR 8547, NSA CNSA 2.0, EU CRA, RBI Q-SAFE) mandate discovery and migration milestones between 2026 and 2031.",
          "Additionally, implementing NIST-standardized PQC algorithms creates cryptographic readiness, not automatic FIPS 140-3 hardware validation or regulatory certification of an entire production environment.",
        ],
      },
    ],
    references: [
      { label: "NIST Post-Quantum Cryptography Portal", url: "https://www.nist.gov/pqc" },
      { label: "NIST CSRC PQC Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
      { label: "NIST NCCoE Migration to PQC", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
    ],
    related: [
      { label: "Harvest Now, Decrypt Later Guide", to: "/knowledge/harvest-now-decrypt-later" },
      { label: "NIST PQC Standards Explained", to: "/knowledge/nist-pqc-standards-explained" },
      { label: "Compare ML-KEM & ML-DSA Byte Sizes", to: "/tools/pqc-algorithm-comparator" },
    ],
    cta: { label: "Request a Technical Evaluation", to: "/contact" },
  },
  {
    slug: "harvest-now-decrypt-later",
    path: "/knowledge/harvest-now-decrypt-later",
    clusterId: "pqc-fundamentals",
    clusterName: "Cluster 01 · PQC Fundamentals",
    title: "Harvest Now, Decrypt Later: What Enterprises Need to Know",
    summary:
      "Harvest Now, Decrypt Later (HNDL) describes passive interception of today's encrypted communications for decryption once fault-tolerant quantum computers mature.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Mosca's Inequality for Enterprise Data Lifespan",
    diagramSteps: ["Data Secrecy (X yrs)", "+ Migration Time (Y yrs)", "Compare vs CRQC Horizon (Z)", "Prioritize High-Shelf-Life"],
    sections: [
      {
        heading: "How HNDL Works in Production Environments",
        paragraphs: [
          "Encrypted TLS sessions, interbank settlement links, VPN tunnels, and API backups can be recorded passively today at low storage cost. While symmetric session traffic uses AES, the session key is typically established via ECDHE or RSA, meaning future compromise of the asymmetric key exchange exposes recorded ciphertexts.",
          "Under Mosca's risk equation (X + Y > Z), whenever a dataset's confidentiality shelf-life (X) plus an organization's migration lead time (Y) exceeds the time until quantum decryption capability (Z), that data is already exposed to strategic risk today.",
        ],
      },
      {
        heading: "Practical Enterprise Prioritization Example",
        paragraphs: [
          "Not all endpoints face identical HNDL urgency. Ephemeral public web assets with 24-hour relevance carry far lower HNDL risk than core banking KYC records, defense telemetry, medical archives, or 15-year embedded IoT root credentials.",
        ],
        code: `Priority 1 (Immediate HNDL): Long-term KYC, healthcare, government, & payment settlement traffic
Priority 2 (High):           API gateways & identity tokens with multi-year replay/signing impact
Priority 3 (Scheduled):      Short-lived internal static assets & non-sensitive telemetry`,
      },
      {
        heading: "Limitations & Scope Distinction",
        paragraphs: [
          "HNDL primarily affects confidentiality (key establishment via RSA/ECDH/X25519), whereas digital signatures (ECDSA/RSA signing) cannot be retroactively forged on past verified messages, though long-lived code-signing roots in embedded firmware still require early crypto-agility because firmware stays in the field for 10-15 years.",
        ],
      },
    ],
    references: [
      { label: "NIST NCCoE Migration to Post-Quantum Cryptography", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
      { label: "NIST CSRC PQC Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
    ],
    related: [
      { label: "Why Now: Global Compliance Deadlines", to: "/whynow" },
      { label: "PQC for Banking & Fintech", to: "/solutions/banking-fintech" },
      { label: "Run Quantum Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
    ],
    cta: { label: "Schedule a Quantum Readiness Assessment", to: "/contact" },
  },
  {
    slug: "nist-pqc-standards-explained",
    path: "/knowledge/nist-pqc-standards-explained",
    clusterId: "nist-standards",
    clusterName: "Cluster 02 · NIST PQC Standards",
    title: "NIST Post-Quantum Cryptography Standards Explained",
    summary:
      "Technical overview of NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), and NIST IR 8547 RSA/ECC transition guidance.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "NIST Standardized PQC Algorithm Suite",
    diagramSteps: ["FIPS 203: ML-KEM", "FIPS 204: ML-DSA", "FIPS 205: SLH-DSA", "IR 8547: 2030/2031 Gates"],
    sections: [
      {
        heading: "The Three Finalized NIST FIPS Standards",
        paragraphs: [
          "Following an eight-year public evaluation process led by NIST CSRC, NIST finalized three foundational Federal Information Processing Standards in August 2024: FIPS 203 (ML-KEM, derived from CRYSTALS-Kyber) for key encapsulation, FIPS 204 (ML-DSA, derived from CRYSTALS-Dilithium) for general digital signatures, and FIPS 205 (SLH-DSA, derived from SPHINCS+) as a stateless hash-based signature fallback.",
        ],
        code: `FIPS 203 | ML-KEM-768   | PubKey: 1,184 B | Ciphertext: 1,088 B | Use: TLS / Key Transport
FIPS 204 | ML-DSA-65    | PubKey: 1,952 B | Signature:  3,309 B | Use: Certs / Code / APIs
FIPS 205 | SLH-DSA-128s | PubKey:    32 B | Signature:  7,856 B | Use: Conservative Root Signing`,
      },
      {
        heading: "NIST IR 8547 Transition Policy & IETF Protocol Integration",
        paragraphs: [
          "NIST IR 8547 outlines transition timelines deprecating classical RSA and ECC after 2030 across all key sizes and targeting US federal high-value asset adoption of PQC for key establishment by Dec 31, 2030 and digital signatures by Dec 31, 2031. Meanwhile, IETF working groups publish RFC specifications defining hybrid key exchange and certificate encodings in TLS 1.3, SSH, and X.509 PKI.",
        ],
      },
      {
        heading: "Implementation Considerations & Limitations",
        paragraphs: [
          "Adopting ML-KEM or ML-DSA increases handshake and signature byte payloads dramatically compared to 32-64 byte ECC keys. Engineering teams must inspect fixed memory buffers (/cbom/agility), certificate chain sizes, and constrained link MTUs before rollout, and verify library interoperability via OpenSSL 3.5+ self-tests inside isolated sandboxes.",
        ],
      },
    ],
    references: [
      { label: "NIST CSRC PQC Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
      { label: "NIST PQC Portal", url: "https://www.nist.gov/pqc" },
      { label: "RFC Editor (IETF Protocol RFCs)", url: "https://www.rfc-editor.org/" },
    ],
    related: [
      { label: "Interactive PQC Algorithm Comparator", to: "/tools/pqc-algorithm-comparator" },
      { label: "NIST PQC Standards Reference Centre", to: "/tools/nist-pqc-reference" },
      { label: "QuantZen™ PQC Migration Engine", to: "/platform/pqc-migration" },
    ],
    cta: { label: "Plan Your NIST PQC Migration", to: "/contact" },
  },
  {
    slug: "what-is-cryptographic-bill-of-materials",
    path: "/knowledge/what-is-cryptographic-bill-of-materials",
    clusterId: "cbom-discovery",
    clusterName: "Cluster 03 · Cryptographic Discovery & CBOM",
    title: "What Is a Cryptographic Bill of Materials?",
    summary:
      "A Cryptographic Bill of Materials (CBOM) is a standardized, machine-readable inventory (OWASP CycloneDX 1.6) mapping every algorithm, key, certificate, protocol, and library dependency.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Multi-Source CBOM Normalization Pipeline",
    diagramSteps: ["6-Lang AST + Lockfiles", "Compiled Binaries (.jar/.so)", "11 AWS + eBPF Wire", "CycloneDX 1.6 CBOM"],
    sections: [
      {
        heading: "Beyond Traditional SBOMs",
        paragraphs: [
          "While a Software Bill of Materials (SBOM) lists third-party package names and versions, it rarely reveals which cryptographic algorithms are invoked, what key lengths are configured, where private keys reside, or whether fixed memory buffers cap key sizes. A Cryptographic Bill of Materials (CBOM), standardized in OWASP CycloneDX 1.6 (ECMA-424), bridges that gap.",
        ],
        code: `{
  "component": { "name": "payments-gateway-signer.jar", "type": "library", "line": 142 },
  "cryptoProperties": {
    "assetType": "algorithm",
    "algorithmProperties": { "primitive": "pke", "parameterSet": "RSA-2048", "secBits": 112 },
    "quantumExposure": { "status": "VULNERABLE_SHOR", "recommendedRoute": "HYBRID_X25519_MLKEM768" }
  }
}`,
      },
      {
        heading: "Why Multi-Layer Discovery Matters",
        paragraphs: [
          "Regex scans over source code generate high false-positive rates from comments and miss compiled third-party binaries (.jar, .so, .dll, .exe). QuantZen™ pairs Tree-sitter AST parsing across 6 languages with offline binary scanning, 11-service read-only AWS discovery, and optional Linux eBPF libssl wire probing to expose build-vs-runtime drift.",
        ],
      },
      {
        heading: "Security & Privacy Boundaries",
        paragraphs: [
          "A CBOM must inventory cryptographic metadata, not raw secrets. QuantZen™ classifies secret custody markers (/cbom/provenance) without ever printing raw key bytes or invoking secretsmanager:GetSecretValue.",
        ],
      },
    ],
    references: [
      { label: "OWASP CycloneDX CBOM", url: "https://cyclonedx.org/capabilities/cbom/" },
      { label: "NIST NCCoE Cryptographic Discovery", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
    ],
    related: [
      { label: "Interactive CycloneDX CBOM Explorer", to: "/tools/cbom-explorer" },
      { label: "QuantZen™ CBOM Discovery Engine", to: "/platform/cbom-cryptographic-discovery" },
      { label: "What Is Crypto-Agility?", to: "/knowledge/what-is-crypto-agility" },
    ],
    cta: { label: "Request a Private CBOM Pilot", to: "/contact" },
  },
  {
    slug: "what-is-crypto-agility",
    path: "/knowledge/what-is-crypto-agility",
    clusterId: "crypto-agility",
    clusterName: "Cluster 04 · Crypto-Agility",
    title: "What Is Crypto-Agility?",
    summary:
      "Crypto-agility is the architectural ability to update cryptographic algorithms, key sizes, and protocols rapidly without breaking applications, memory buffers, or live operations.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Operational Crypto-Agility Pre-Flight Gates",
    diagramSteps: ["Buffer Size Check", "Key Custody Check", "CSPRNG Entropy Check", "Hybrid Provider Swap"],
    sections: [
      {
        heading: "Why Crypto-Agility Is an Engineering Problem, Not Just Policy",
        paragraphs: [
          "Many enterprises treat crypto-agility as abstract policy language. In reality, swapping ECDSA P-256 (64-byte keys and signatures) for ML-DSA-65 (1,952-byte public keys and 3,309-byte signatures) causes real software failures when code assumes fixed byte sizes, hardcodes algorithm OIDs, or stores keys in plaintext config files.",
        ],
        code: `// QuantZen /cbom/agility & /cbom/provenance structural telemetry example
[AGILITY_HIGH]   auth_session.c:88   Buffer uint8_t sig[64] overflows on ML-DSA-65 (3,309 B)
[CUSTODY_CRIT]   token_signer.py:19  Secret: HARDCODED_IN_CODE (raw literal redacted)
[ENTROPY_CWE338] nonce_gen.js:44     Non-CSPRNG Math.random() feeding session token creation`,
      },
      {
        heading: "Three Pillars of Practical Crypto-Agility",
        paragraphs: [
          "1. Buffer & Protocol Sizing: Replace fixed stack/heap allocations (char[], uint8_t[], ByteBuffer, Buffer.alloc) with dynamic sizing and verify 128B/512B/1500B MTU fragmentation tolerances.",
          "2. Externalized Key Custody: Move hardcoded keys and PEM files on disk into KMS or PKCS#11 HSM custody.",
          "3. CSPRNG & Constant-Time Hygiene: Eliminate weak PRNGs (MITRE CWE-338) and timing-unsafe comparisons that undermine mathematical guarantees.",
        ],
      },
    ],
    references: [
      { label: "NIST NCCoE Migration to PQC", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
      { label: "NIST CSRC PQC Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
    ],
    related: [
      { label: "QuantZen™ Crypto-Agility Platform", to: "/platform/crypto-agility" },
      { label: "Simulate Fixed-Buffer Overflows", to: "/tools/pqc-algorithm-comparator" },
      { label: "PQC Migration Engine", to: "/platform/pqc-migration" },
    ],
    cta: { label: "Assess Your Codebase Agility", to: "/contact" },
  },
  {
    slug: "how-to-perform-quantum-readiness-assessment",
    path: "/knowledge/how-to-perform-quantum-readiness-assessment",
    clusterId: "pqc-migration",
    clusterName: "Cluster 05 · PQC Migration & Implementation",
    title: "How to Perform a Quantum Readiness Assessment",
    summary:
      "A structured 5-step methodology moving from automated CBOM discovery and HNDL/regulatory scoping to fixed-buffer agility analysis, sandboxed pilot testing, and continuous audit proof.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "5-Step Enterprise Quantum Readiness Lifecycle",
    diagramSteps: ["1. Scope Mandates & HNDL", "2. Automated CBOM", "3. Agility & Custody", "4. Sandboxed Hybrid Pilot"],
    sections: [
      {
        heading: "Step 1-2: Scope Exposure & Generate a Multi-Layer CBOM",
        paragraphs: [
          "Begin by mapping business-critical data flows with 7-20+ year confidentiality requirements and binding regulatory dates (RBI Q-SAFE, DPDP Rules May 2027, NSA CNSA 2.0 Jan 2027, EU CRA Dec 2027). Execute automated discovery across source ASTs, third-party binaries, cloud KMS/HSM estates, and live TLS traffic to produce a CycloneDX 1.6 CBOM.",
        ],
      },
      {
        heading: "Step 3-5: Agility Scoring, Sandboxed Simulation & Continuous Proof",
        paragraphs: [
          "Rank assets using both operational readiness (/cbom/agility buffer blockers, CWE-338 PRNGs, key custody) and quantum resource risk modeling (Gidney-Ekera estimates). Rehearse hybrid ML-KEM/ML-DSA patches inside isolated regression sandboxes before engineer review, and archive SHA-256 verification chains for auditors.",
        ],
      },
    ],
    references: [
      { label: "NIST NCCoE Migration to PQC", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
      { label: "NIST PQC Portal", url: "https://www.nist.gov/pqc" },
    ],
    related: [
      { label: "Interactive Quantum Readiness Questionnaire", to: "/tools/quantum-readiness-assessment" },
      { label: "Download PQC Migration Checklist", to: "/tools" },
      { label: "QuantZen™ Deployment Models", to: "/deployment" },
    ],
    cta: { label: "Schedule a Quantum Readiness Assessment", to: "/contact" },
  },
  {
    slug: "post-quantum-cryptography-for-banks",
    path: "/knowledge/post-quantum-cryptography-for-banks",
    clusterId: "industry-readiness",
    clusterName: "Cluster 07 · Industry Quantum Readiness",
    title: "Post-Quantum Cryptography for Banks",
    summary:
      "Architecture guide for banking CISOs covering core banking, UPI/payment switches, third-party JAR/native plugins, HSM custody, air-gapped discovery, RBI Q-SAFE, and DPDP Rules.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Nitish Naik",
    reviewerRole: "Chief Marketing Officer (BFSI Strategy)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Air-Gapped Banking PQC Transition Blueprint",
    diagramSteps: ["Core Banking & UPI", "Offline JAR/AST CBOM", "Sandbox Hybrid PQC", "RBI / DPDP Evidence"],
    sections: [
      {
        heading: "Why Banks Face Dual Immediate & Post-Quantum Pressures",
        paragraphs: [
          "Banking environments combine strict data residency with deep reliance on vendor-supplied core banking plugins, ATM switches, mobile banking SDKs, and payment gateways. Regulators are accelerating expectations: India's RBI launched the Q-SAFE expert committee in May 2026, DPDP Rules 2025 reach full enforcement on May 13, 2027 (up to ₹250 Cr statutory penalties), and global peers enforce DORA and MAS TRM.",
        ],
      },
      {
        heading: "Air-Gapped Discovery Without Replacing Core Banking Systems",
        paragraphs: [
          "Banks cannot upload proprietary source code or customer configurations to external SaaS scanners. QuantZen™ deploys inside air-gapped or private bank data centers, scanning Java/Kotlin/C++ repositories, compiled .jar/.so/.dll binaries, and read-only cloud/HSM postures locally, while testing hybrid TLS/API patches in fail-closed bubblewrap sandboxes before CAB approval.",
        ],
      },
    ],
    references: [
      { label: "NIST NCCoE Migration to PQC", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
      { label: "NIST PQC Portal", url: "https://www.nist.gov/pqc" },
    ],
    related: [
      { label: "Banking & Fintech Solutions", to: "/solutions/banking-fintech" },
      { label: "India RBI Q-SAFE & DPDP Guide", to: "/regulations/india-rbi-dpdp" },
      { label: "Air-Gapped Deployment Architecture", to: "/deployment" },
    ],
    cta: { label: "Book a Banking Architecture Demo", to: "/contact" },
  },
  {
    slug: "autonomous-agentic-ai-in-cybersecurity",
    path: "/knowledge/autonomous-agentic-ai-in-cybersecurity",
    clusterId: "agentic-ai",
    clusterName: "Cluster 06 · Autonomous Agentic AI Cybersecurity",
    title: "Autonomous Agentic AI in Cybersecurity",
    summary:
      "How bounded, SSRF-hardened autonomous agents pair deterministic security verification with continuous API and cryptographic posture validation.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "Bounded Agentic AI Verification Architecture",
    diagramSteps: ["Allowlisted Target", "Multi-Turn + Deterministic", "Fernet AES-HMAC Vault", "SHA-256 Evidence Chain"],
    sections: [
      {
        heading: "From Point-in-Time Scans to Continuous Verification",
        paragraphs: [
          "Modern APIs and cloud gateways change daily. Autonomous agentic AI security systems inspect live HTTP endpoints, TLS negotiation behavior, and authentication boundaries continuously rather than waiting for an annual penetration test.",
        ],
      },
      {
        heading: "Engineering Guardrails: Determinism, SSRF Hardening & Fail-Closed Sandboxes",
        paragraphs: [
          "In enterprise and banking environments, unconstrained AI autonomy is unacceptable. QuantZen™ enforces strict target allowlists against SSRF, bounded execution turns, Fernet AES-HMAC encrypted credential storage, deterministic rule fallbacks for offline operation, and fail-closed human approval before any code change merges.",
        ],
      },
    ],
    references: [
      { label: "OWASP Top 10 & API Security", url: "https://owasp.org/" },
      { label: "NIST CSRC PQC Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
    ],
    related: [
      { label: "QuantZen™ Agentic AI Security Platform", to: "/platform/agentic-ai-security" },
      { label: "QuantZen Security Architecture", to: "/security" },
      { label: "Verify → Route → Prove Architecture", to: "/knowledge/quantzen-verify-route-prove-architecture" },
    ],
    cta: { label: "See the Autonomous Red Agent in Action", to: "/contact" },
  },
  {
    slug: "quantzen-verify-route-prove-architecture",
    path: "/knowledge/quantzen-verify-route-prove-architecture",
    clusterId: "original-research",
    clusterName: "Cluster 08 · Original Research & Engineering",
    title: "How QuantZen's Verify → Route → Prove Architecture Works",
    summary:
      "Architectural deep dive into QuantZen's 5-stage pipeline unifying 6-language Tree-sitter AST, binary CBOM, /cbom/agility, bubblewrap migration sandboxes, IBM Qiskit modeling, and SHA-256 audit chains.",
    author: "Ashish Janghel",
    authorRole: "Founder & PQC Security Engineer",
    reviewer: "Adrian Hernandez",
    reviewerRole: "CTO (Hardware / Semiconductor)",
    publishedAt: "November 27, 2026",
    updatedAt: "November 27, 2026",
    diagramTitle: "QuantZen™ Verify → Route → Prove 5-Stage Pipeline",
    diagramSteps: ["Verify: AST/Binary/AWS/eBPF", "Verify: Agility & Custody", "Route: bubblewrap Sandbox", "Prove: Red Agent & SHA-256"],
    sections: [
      {
        heading: "One Control Plane Across Code, Cloud & Firmware",
        paragraphs: [
          "QuantZen™ (Indian Patent Application No. 202641078837, Patent Pending) eliminates the fragmentation between source scanners, PKI trackers, migration scripts, and compliance spreadsheets through three tightly coupled phases:",
          "VERIFY discovers cryptography across 6-language Tree-sitter ASTs, offline binaries (.jar/.so/.dll/.exe), 11 read-only AWS services, and opt-in Linux eBPF libssl wire probes, computing /cbom/agility buffer scores and /cbom/provenance custody flags.",
          "ROUTE simulates hybrid NIST PQC transitions (ML-KEM-768, ML-DSA-65, SLH-DSA) inside unprivileged bubblewrap namespaces with OpenSSL 3.5+ capability roundtrips and human-approved PR diffs.",
          "PROVE links every verification and migration step into a SHA-256 hash-chained ledger mapped across 19 regulatory catalogs, reinforced by IBM Qiskit CRQC resource modeling and the 24/7 Autonomous Red Agent.",
        ],
      },
      {
        heading: "Clear Separation of Shipped Software vs. Partner Extensions",
        paragraphs: [
          "All eight core discovery, agility, provenance, AWS, eBPF/OpenSSL, bubblewrap sandbox, Qiskit, and Red Agent modules are built and tested in software today. Constrained MCU/RTOS Device Route v1 sizing and white-label multi-tenant SI workbenches are scoped as partner-triggered 2027+ extensions.",
        ],
      },
    ],
    references: [
      { label: "NIST FIPS 203/204/205 Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
      { label: "OWASP CycloneDX CBOM", url: "https://cyclonedx.org/capabilities/cbom/" },
      { label: "RFC Editor", url: "https://www.rfc-editor.org/" },
    ],
    related: [
      { label: "Explore All 8 Platform Subsystems", to: "/product" },
      { label: "Inspect Sample CycloneDX CBOM", to: "/tools/cbom-explorer" },
      { label: "Press & Corporate Credentials", to: "/press" },
    ],
    cta: { label: "Request a Technical Architecture Briefing", to: "/contact" },
  },
];

// Full 24-article registry (9 live reviewed pillar articles + 15 reviewed editorial drafts staged in seo/editorial-drafts/)
export const PRIORITY_24_ROADMAP = [
  { num: 1, clusterId: "pqc-fundamentals", title: "What Is Post-Quantum Cryptography? A Complete Enterprise Guide", status: "Published", to: "/knowledge/what-is-post-quantum-cryptography" },
  { num: 2, clusterId: "pqc-fundamentals", title: "Post-Quantum Cryptography vs Traditional Cryptography", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/02-pqc-vs-traditional-cryptography.md" },
  { num: 3, clusterId: "pqc-fundamentals", title: "Harvest Now, Decrypt Later: What Enterprises Need to Know", status: "Published", to: "/knowledge/harvest-now-decrypt-later" },
  { num: 4, clusterId: "pqc-fundamentals", title: "Post-Quantum Cryptography Implementation Roadmap", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/04-pqc-implementation-roadmap.md" },
  { num: 5, clusterId: "nist-standards", title: "NIST Post-Quantum Cryptography Standards Explained", status: "Published", to: "/knowledge/nist-pqc-standards-explained" },
  { num: 6, clusterId: "nist-standards", title: "ML-KEM and FIPS 203 Explained", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/06-ml-kem-fips-203-explained.md" },
  { num: 7, clusterId: "nist-standards", title: "ML-DSA and FIPS 204 Explained", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/07-ml-dsa-fips-204-explained.md" },
  { num: 8, clusterId: "nist-standards", title: "SLH-DSA and FIPS 205 Explained", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/08-slh-dsa-fips-205-explained.md" },
  { num: 9, clusterId: "cbom-discovery", title: "What Is a Cryptographic Bill of Materials?", status: "Published", to: "/knowledge/what-is-cryptographic-bill-of-materials" },
  { num: 10, clusterId: "cbom-discovery", title: "CBOM vs SBOM: Understanding the Difference", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/10-cbom-vs-sbom.md" },
  { num: 11, clusterId: "cbom-discovery", title: "How to Discover Cryptographic Assets in Enterprise Software", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/11-discover-cryptographic-assets-enterprise.md" },
  { num: 12, clusterId: "cbom-discovery", title: "How to Build an Enterprise Cryptographic Inventory", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/12-build-enterprise-cryptographic-inventory.md" },
  { num: 13, clusterId: "crypto-agility", title: "What Is Crypto-Agility?", status: "Published", to: "/knowledge/what-is-crypto-agility" },
  { num: 14, clusterId: "crypto-agility", title: "RSA and ECC to Post-Quantum Cryptography: Migration Considerations", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/14-rsa-ecc-to-pqc-migration-considerations.md" },
  { num: 15, clusterId: "pqc-migration", title: "How to Perform a Quantum Readiness Assessment", status: "Published", to: "/knowledge/how-to-perform-quantum-readiness-assessment" },
  { num: 16, clusterId: "pqc-migration", title: "How to Build a Risk-Based PQC Migration Roadmap", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/16-risk-based-pqc-migration-roadmap.md" },
  { num: 17, clusterId: "industry-readiness", title: "Post-Quantum Cryptography for Banks", status: "Published", to: "/knowledge/post-quantum-cryptography-for-banks" },
  { num: 18, clusterId: "industry-readiness", title: "Post-Quantum Cryptography for Fintech and Payment Systems", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/18-pqc-for-fintech-and-payments.md" },
  { num: 19, clusterId: "industry-readiness", title: "Post-Quantum Cryptography for Telecom Networks", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/19-pqc-for-telecom-networks.md" },
  { num: 20, clusterId: "industry-readiness", title: "Post-Quantum Cryptography for IoT and Embedded Devices", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/20-pqc-for-iot-and-embedded-devices.md" },
  { num: 21, clusterId: "agentic-ai", title: "Autonomous Agentic AI in Cybersecurity", status: "Published", to: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
  { num: 22, clusterId: "agentic-ai", title: "AI-Assisted Cryptographic Discovery and Remediation", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/22-ai-assisted-cryptographic-discovery-remediation.md" },
  { num: 23, clusterId: "original-research", title: "How QuantZen's Verify → Route → Prove Architecture Works", status: "Published", to: "/knowledge/quantzen-verify-route-prove-architecture" },
  { num: 24, clusterId: "original-research", title: "A Reproducible Cryptographic Discovery Experiment Using QuantZen", status: "Editorial Draft Ready", draftFile: "seo/editorial-drafts/24-reproducible-cryptographic-discovery-experiment.md" },
];
