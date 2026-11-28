export const SOLUTIONS_DATA = {
  "cbom-cryptographic-discovery": {
    path: "/platform/cbom-cryptographic-discovery",
    eyebrow: "Verify · Cryptographic Discovery",
    h1: "CBOM Scanner & Cryptographic Discovery Across Code, Binaries, Cloud & Wire Traffic",
    lead: "Generate machine-readable CycloneDX 1.6 Cryptographic Bills of Materials (CBOM) inside your private or air-gapped perimeter, without sending source code or private keys to external servers.",
    primaryCta: { label: "Request a Technical Evaluation", to: "/contact" },
    secondaryCta: { label: "Inspect Sample CycloneDX CBOM", to: "/tools/cbom-explorer" },
    highlights: [
      { label: "Source AST", value: "6 Languages", detail: "Tree-sitter AST across C/C++, Java, Kotlin, Go, Python, and JS/TS plus lockfiles." },
      { label: "Binary Inspection", value: "Offline Artifacts", detail: "Inspects compiled .jar, .war, .class, .so, .dll, and .exe packages locally." },
      { label: "Cloud Discovery", value: "11 AWS Services", detail: "Read-only KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager." },
      { label: "Runtime Probe", value: "Linux eBPF", detail: "Opt-in read-only BCC uprobe on libssl correlating live TLS ciphers vs static CBOM." },
    ],
    sections: [
      {
        title: "Why Surface TLS Scanners Miss Most Cryptographic Debt",
        body: "External certificate monitors only observe public load balancers. Over 70% of enterprise cryptography sits inside transitive open-source dependencies, compiled third-party vendor binaries (.jar, .so, .dll), legacy keystores, and cloud KMS policies. QuantZen™ combines deterministic Tree-sitter syntax-tree inspection with compiled artifact parsing and read-only cloud metadata discovery to eliminate regex false positives.",
      },
      {
        title: "Zero-Secret-Extraction Architecture",
        body: "AWS discovery runs strictly with read-only metadata permissions and never invokes secretsmanager:GetSecretValue or decrypts payloads. Key custody provenance (/cbom/provenance) classifies hardcoded keys, PEM files, and KMS/HSM residency while redacting raw secret material prior to artifact storage.",
      },
    ],
    capabilitiesTable: [
      ["Tree-sitter 6-Lang AST", "C, C++, Java, Kotlin, Go, Python, JS/TS", "Traces exact call sites, key sizes, and parameters with call-graph lineage"],
      ["Compiled Binary Scanner", ".jar, .war, .class, .so, .dll, .exe", "Audits third-party payment plugins, SDKs, and OEM drivers without source"],
      ["AWS Read-Only Adapters", "11 AWS services (IAM metadata only)", "Maps key algorithms, rotation cadence, and TLS listener policies"],
      ["Linux eBPF libssl Sensor", "Opt-in kernel/user-space handshake telemetry", "Detects build-vs-runtime TLS drift without traffic decryption proxies"],
      ["CycloneDX 1.6 Export", "Standardized JSON CBOM + policy tags", "Maps Shor/Grover risk and links directly to /cbom/agility checks"],
    ],
    boundaryNote:
      "QuantZen™ runs locally inside client-controlled data centers, VPCs, or air-gapped networks. Generating a CBOM provides engineering inventory and audit evidence; formal statutory certification remains issued by accredited auditors.",
    relatedLinks: [
      { label: "What Is a Cryptographic Bill of Materials?", to: "/knowledge/what-is-cryptographic-bill-of-materials" },
      { label: "Crypto-Agility & Fixed-Buffer Friction", to: "/platform/crypto-agility" },
      { label: "Sample CycloneDX CBOM Explorer", to: "/tools/cbom-explorer" },
    ],
    faqs: [
      {
        q: "Does QuantZen require uploading proprietary source code to the cloud?",
        a: "No. QuantZen™ executes locally inside your own servers, private VPC, CI/CD runner, or fully air-gapped environment.",
      },
      {
        q: "What output standard does the CBOM scanner produce?",
        a: "QuantZen™ exports normalized CycloneDX 1.6 CBOM JSON covering algorithms, key parameters, locations, and Shor/Grover risk classifications.",
      },
    ],
  },
  "crypto-agility": {
    path: "/platform/crypto-agility",
    eyebrow: "Route · Operational Crypto-Agility",
    h1: "Crypto-Agility Platform: Catch Fixed-Buffer Overflows & Key Custody Risks Before Migration",
    lead: "Post-quantum keys and signatures are substantially larger than RSA and ECC. QuantZen™ pinpoints fixed byte buffers (/cbom/agility), hardcoded keys (/cbom/provenance), and weak PRNGs (CWE-338) before you deploy.",
    primaryCta: { label: "Schedule a Readiness Assessment", to: "/contact" },
    secondaryCta: { label: "Test PQC Sizes & Buffers", to: "/tools/pqc-algorithm-comparator" },
    highlights: [
      { label: "Buffer Friction", value: "/cbom/agility", detail: "Flags char[], uint8_t[], ByteBuffer, and Buffer.alloc sized for 64B keys." },
      { label: "Key Provenance", value: "/cbom/provenance", detail: "Separates HARDCODED_IN_CODE and PEM_DISK from KMS/HSM-backed custody." },
      { label: "Entropy Audit", value: "CWE-338 Checks", detail: "Detects non-CSPRNG randomness and non-constant-time comparisons." },
      { label: "Protocol MTUs", value: "Packet Impact", detail: "Evaluates 128B IEEE 802.15.4 and DTLS fragmentation exposure." },
    ],
    sections: [
      {
        title: "Why Algorithm Swaps Break Production Systems",
        body: "Classical ECDSA P-256 public keys and signatures require 64 bytes. Under NIST FIPS 203 and FIPS 204, an ML-KEM-768 public key expands to 1,184 bytes (ciphertext 1,088 bytes) and an ML-DSA-65 signature expands to 3,309 bytes. Legacy C/C++ structs, Java ByteBuffers, and Node Buffer allocations silently truncate or panic when larger post-quantum artifacts arrive.",
      },
      {
        title: "From Static Inventory to Safe Refactoring Priority",
        body: "QuantZen™ computes a Migration Friction Index across every cryptographic call site so engineering leaders know which modules can adopt hybrid PQC immediately and which require buffer refactoring or KMS custody remediation first.",
      },
    ],
    capabilitiesTable: [
      ["C / C++ Fixed Buffers", "char key[64], uint8_t sig[128]", "Flags stack-smashing & truncation risk under 1KB+ PQC artifacts"],
      ["Java / Kotlin Buffers", "ByteBuffer.allocate(256)", "Identifies runtime BufferOverflowException paths in payment APIs"],
      ["JS / TS Fixed Packets", "Buffer.alloc(128) & framing", "Surfaces truncated signature verification and framing bottlenecks"],
      ["Secret Provenance", "HARDCODED_IN_CODE vs PKCS11/KMS", "Audits key residency without ever printing raw credential values"],
      ["Weak PRNG Detection", "MITRE CWE-338 patterns", "Prevents predictable seeds from undermining PQC mathematical security"],
    ],
    boundaryNote:
      "Built and tested in software today across 6 AST languages and compiled binaries. Constrained MCU/RTOS Device Route v1 sizing is an active partner-scoped extension.",
    relatedLinks: [
      { label: "What Is Crypto-Agility?", to: "/knowledge/what-is-crypto-agility" },
      { label: "PQC Algorithm & Buffer Comparator", to: "/tools/pqc-algorithm-comparator" },
      { label: "Sandboxed PQC Migration Engine", to: "/platform/pqc-migration" },
    ],
    faqs: [
      {
        q: "How does /cbom/agility differ from standard static analysis (SAST)?",
        a: "Generic SAST flags known CVEs or weak hashes, whereas /cbom/agility specifically measures memory buffer capacity, key custody boundaries, and framing assumptions against NIST ML-KEM and ML-DSA byte sizes.",
      },
      {
        q: "Does /cbom/provenance expose private keys in logs?",
        a: "No. Secret material is classified strictly via structural custody markers and redacted before any artifact or audit chain storage.",
      },
    ],
  },
  "pqc-migration": {
    path: "/platform/pqc-migration",
    eyebrow: "Route · Sandboxed Hybrid Transition",
    h1: "PQC Migration Platform: Fail-Closed Sandboxed Hybrid Cryptography Without Core Rewrites",
    lead: "Validate hybrid X25519+ML-KEM-768, ML-DSA-65, and SLH-DSA upgrades inside isolated bubblewrap sandboxes with OpenSSL 3.5+ roundtrip tests and human-in-the-loop approval.",
    primaryCta: { label: "Request a Migration Pilot", to: "/contact" },
    secondaryCta: { label: "Run Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
    highlights: [
      { label: "NIST Standards", value: "FIPS 203/204/205", detail: "Supports ML-KEM, ML-DSA, and SLH-DSA plus hybrid classical+PQC modes." },
      { label: "Isolated Testing", value: "bubblewrap Sandbox", detail: "Fail-closed /code-simulate execution blocks unsafe diffs before review." },
      { label: "Live Interop", value: "OpenSSL 3.5+", detail: "Runs real keygen, encaps/decaps, and sign/verify roundtrip self-tests." },
      { label: "Risk Prioritization", value: "IBM Qiskit Model", detail: "Separates Gidney-Ekera CRQC estimates from 2026-2031 regulatory gates." },
    ],
    sections: [
      {
        title: "Hybrid Transitions Without Breaking Partner Compatibility",
        body: "Standards agencies including NIST, Germany's BSI, and NSA CNSA guidance recognize hybrid key establishment during the multi-year transition period. QuantZen™ helps teams stage hybrid configurations that protect against Harvest Now, Decrypt Later today while preserving backward interoperability.",
      },
      {
        title: "Fail-Closed Human-in-the-Loop Governance",
        body: "Every proposed migration diff runs inside an unprivileged bubblewrap namespace (--unshare-net) against unit and regression suites. If any buffer bound or functional assertion fails, the candidate patch is blocked automatically; approved diffs emit signed SHA-256 receipts for engineer merge.",
      },
    ],
    capabilitiesTable: [
      ["ML-KEM (FIPS 203)", "Hybrid X25519+ML-KEM-768 & Pure", "TLS, API gateways, and key transport transitions"],
      ["ML-DSA (FIPS 204)", "Composite & dual-sign transitions", "Code signing, X.509 certificates, and API payload integrity"],
      ["SLH-DSA (FIPS 205)", "Stateless hash-based signatures", "Conservative firmware root-of-trust and long-life signing"],
      ["/code-simulate Sandbox", "bubblewrap isolated build & tests", "Prevents unverified cryptographic edits from reaching production"],
      ["SHA-256 Audit Ledger", "19-framework regulatory pack mapping", "Produces tamper-evident transition receipts per release"],
    ],
    boundaryNote:
      "Implementing NIST-standardized PQC algorithms creates crypto-agility readiness; formal regulatory or FIPS 140-3 hardware validation applies to a customer's complete deployed environment.",
    relatedLinks: [
      { label: "NIST PQC Standards Explained", to: "/knowledge/nist-pqc-standards-explained" },
      { label: "How to Perform a Quantum Readiness Assessment", to: "/knowledge/how-to-perform-quantum-readiness-assessment" },
      { label: "NIST PQC Standards Reference Centre", to: "/tools/nist-pqc-reference" },
    ],
    faqs: [
      {
        q: "Can QuantZen modify production code automatically without engineer sign-off?",
        a: "No. All candidate patches run inside an isolated bubblewrap sandbox and require explicit human engineering approval.",
      },
      {
        q: "Does QuantZen predict a specific calendar year when quantum computers break RSA?",
        a: "No. QuantZen™ uses Gidney-Ekera resource estimation in Qiskit for relative prioritization and anchors concrete action to fixed regulatory deadlines (2026-2031).",
      },
    ],
  },
  "agentic-ai-security": {
    path: "/platform/agentic-ai-security",
    eyebrow: "Prove · Autonomous AI Assurance",
    h1: "Autonomous Agentic AI Cybersecurity Platform for Continuous API & Cryptographic Verification",
    lead: "Unite 24/7 SSRF-hardened autonomous security testing with deterministic cryptographic checks and SHA-256 chained audit proof.",
    primaryCta: { label: "Request a Live Platform Demo", to: "/contact" },
    secondaryCta: { label: "Explore Verify → Route → Prove", to: "/knowledge/quantzen-verify-route-prove-architecture" },
    highlights: [
      { label: "24/7 Red Agent", value: "SSRF-Hardened", detail: "Allowlist-enforced multi-turn HTTP agent with deterministic fallback." },
      { label: "Dual-Mode Hub", value: "Live + Sandbox", detail: "Encrypted Fernet AES-HMAC vault and 9-tool workflow orchestration." },
      { label: "Runtime Truth", value: "Drift Detection", detail: "Correlates static CBOM claims against live negotiated TLS ciphers." },
      { label: "Tamper-Evident", value: "SHA-256 Chain", detail: "Cryptographically linked receipts mapped to 19 compliance frameworks." },
    ],
    sections: [
      {
        title: "Closing the Gap Between Annual VAPT and Daily Releases",
        body: "Point-in-time penetration tests go stale the moment a new microservice or API gateway rule ships. QuantZen™'s Autonomous Red Agent continuously verifies authorized staging and production endpoints for TLS downgrade paths, weak cipher suites, exposed headers, and authentication drift.",
      },
      {
        title: "Deterministic Guardrails Around Agentic Execution",
        body: "Unlike unconstrained LLM wrappers, QuantZen™ pairs multi-turn reasoning with deterministic security checks, strict host allowlists against SSRF, bounded turn controls, and Fernet AES-HMAC encrypted credential storage.",
      },
    ],
    capabilitiesTable: [
      ["Autonomous Red Agent", "Allowlist-enforced multi-turn HTTP probes", "Detects live API & transport regressions continuously"],
      ["Deterministic Fallback", "Rule-based cipher & header verification", "Guarantees repeatable baseline checks without LLM non-determinism"],
      ["Fernet AES-HMAC Vault", "Authenticated encrypted credential store", "Protects integration tokens and assessment secrets at rest"],
      ["Dual-Mode Integration Hub", "Live + 1-click Sandbox modes", "Enables safe partner & enterprise demonstrations with zero customer data"],
      ["SHA-256 Evidence Ledger", "Sequential hash-chained audit logs", "Supplies auditors with verifiable proof across release cycles"],
    ],
    boundaryNote:
      "Authorized endpoint probing operates strictly under client-configured allowlists inside controlled perimeters. QuantZen™ produces verifiable engineering evidence supporting external VAPT and regulatory audits.",
    relatedLinks: [
      { label: "Autonomous Agentic AI in Cybersecurity", to: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
      { label: "QuantZen Security Model", to: "/security" },
      { label: "Air-Gapped & On-Premises Deployment", to: "/deployment" },
    ],
    faqs: [
      {
        q: "How does QuantZen prevent the Red Agent from hitting unintended internal hosts?",
        a: "The agent enforces strict target allowlists, SSRF-hardened network controls, and bounded execution turns inside your controlled environment.",
      },
      {
        q: "What happens if an external LLM provider is unavailable in an air-gapped setup?",
        a: "QuantZen™ includes deterministic verification fallback paths so core cryptographic discovery, agility checks, and compliance packs operate completely offline.",
      },
    ],
  },
  "banking-fintech": {
    path: "/solutions/banking-fintech",
    eyebrow: "Priority Industry · BFSI & Payments",
    h1: "Post-Quantum Cryptography for Banks, Cooperative Lenders & Fintech Platforms",
    lead: "Prepare core banking, UPI/card payment switches, mobile apps, and CloudHSM/KMS estates for RBI Q-SAFE, DPDP Rules (May 13, 2027), SEBI-CSCRF, and DORA inside air-gapped or private perimeters.",
    primaryCta: { label: "Book a Banking Architecture Briefing", to: "/contact" },
    secondaryCta: { label: "Read India RBI Q-SAFE & DPDP Guide", to: "/regulations/india-rbi-dpdp" },
    highlights: [
      { label: "Air-Gapped Ready", value: "Zero Egress", detail: "Deploys inside isolated core-banking data centers with no external cloud sync." },
      { label: "Payment Rails", value: "UPI · ATM · APIs", detail: "Inspects Java/Kotlin/C++ banking apps, .jar plugins, and gateway TLS." },
      { label: "Regulatory Packs", value: "RBI & DPDP", detail: "Maps technical findings to RBI IT Governance, DPDP Rules, and PCI-DSS." },
      { label: "Zero Disruption", value: "No Core Rewrite", detail: "Tests hybrid PQC patches inside fail-closed bubblewrap sandboxes first." },
    ],
    sections: [
      {
        title: "Why Banking Cryptography Transitions Are Urgent Today",
        body: "Financial records, KYC archives, and interbank settlements carry 10-to-20+ year confidentiality requirements, making them prime targets for Harvest Now, Decrypt Later capture. In parallel, India's RBI established the Q-SAFE Expert Committee (May 2026) and DPDP Rules 2025 reach full enforcement on May 13, 2027 with statutory penalties up to ₹250 Crore for inadequate security safeguards.",
      },
      {
        title: "Built for Both Cooperative/Mid-Market Banks and Enterprise Fintechs",
        body: "Banks rarely own source code for every third-party core-banking module or ATM switch plugin. QuantZen™ scans both internal multi-language source repositories and compiled .jar/.so/.dll binaries alongside read-only AWS CloudHSM/KMS postures, delivering audit-ready CycloneDX CBOMs and SHA-256 evidence chains.",
      },
    ],
    capabilitiesTable: [
      ["Core Banking & CBS Plugins", "Java/Kotlin AST + .jar/.war/.class scan", "Locates RSA/ECC dependencies inside third-party vendor archives"],
      ["Payment Gateways & APIs", "24/7 Red Agent + eBPF libssl probe", "Verifies live cipher policies across UPI, card, and merchant endpoints"],
      ["Key Custody & HSMs", "/cbom/provenance + AWS CloudHSM/KMS", "Flags hardcoded secrets, PEM files on disk, and CWE-338 PRNGs"],
      ["Safe Change Control", "bubblewrap sandbox + OpenSSL 3.5+", "Validates hybrid ML-KEM-768 / ML-DSA-65 patches prior to CAB approval"],
      ["Board & Examiner Proof", "SHA-256 chain + Qiskit risk scoring", "Generates defensible readiness packs for RBI, SEBI, and external auditors"],
    ],
    boundaryNote:
      "QuantZen™ supports bank and fintech readiness programs across cooperative, commercial, and cloud-native architectures without modifying core transaction engines autonomously.",
    relatedLinks: [
      { label: "Post-Quantum Cryptography for Banks (Deep Guide)", to: "/knowledge/post-quantum-cryptography-for-banks" },
      { label: "India RBI Q-SAFE & DPDP Compliance Hub", to: "/regulations/india-rbi-dpdp" },
      { label: "Free Quantum Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
    ],
    faqs: [
      {
        q: "Can QuantZen run in an offline or air-gapped cooperative/commercial bank setup?",
        a: "Yes. All discovery, binary scanning, agility checks, and SHA-256 evidence generation run locally without outbound internet access.",
      },
      {
        q: "Does QuantZen require replacing existing HSMs or core banking software?",
        a: "No. QuantZen™ layers on top of existing infrastructure to inventory cryptography, detect buffer/custody risks, and test non-disruptive hybrid transitions.",
      },
    ],
  },
  "embedded-iot-telecom": {
    path: "/solutions/embedded-iot-telecom",
    eyebrow: "Priority Industry · Embedded OEMs & Telecom",
    h1: "Post-Quantum Cryptography for Embedded Systems, IoT OEMs & Telecom Networks",
    lead: "Audit C/C++ firmware and native ELF/shared libraries today for EU Cyber Resilience Act (Dec 11, 2027) and NSA CNSA 2.0 (Jan 1, 2027), alongside partner-scoped MCU sizing and 5-stage silicon advisory.",
    primaryCta: { label: "Scope an Embedded OEM Pilot", to: "/contact" },
    secondaryCta: { label: "Check PQC Buffer & 128B MTU Impact", to: "/tools/pqc-algorithm-comparator" },
    highlights: [
      { label: "Firmware Built Today", value: "C/C++ & Binaries", detail: "Tree-sitter C/C++ AST, offline .so/.dll/.exe scanning, and CWE-338 checks." },
      { label: "Buffer Safety", value: "/cbom/agility", detail: "Catches fixed char[] and uint8_t[] buffers before ML-KEM/ML-DSA overflow." },
      { label: "Partner-Scoped Extension", value: "Device Route v1", detail: "ARM Cortex-M / RISC-V RAM, flash & 128B IEEE 802.15.4 MTU sizing (roadmap)." },
      { label: "Silicon Lifecycle", value: "5-Stage Advisory", detail: "Co-design guidance from chip concept & RTL spec to silicon readiness." },
    ],
    sections: [
      {
        title: "Long-Lifecycle Hardware Cannot Wait Until 2030",
        body: "Industrial controllers, medical monitors, automotive ECUs, smart meters, and edge SoCs shipped in 2027 remain deployed for 10 to 15 years. Under the EU Cyber Resilience Act (full applicability December 11, 2027) and NSA CNSA 2.0 procurement gates (January 1, 2027), manufacturers must maintain SBOM/CBOM transparency and crypto-agility across firmware lifecycles.",
      },
      {
        title: "Clear Boundary: Built Firmware Software vs. Partner-Triggered Extensions",
        body: "Today in software, QuantZen™ inspects C/C++ source code, offline native binaries, weak PRNGs (CWE-338), fixed stack/heap buffers, and Linux eBPF libssl telemetry. Scoped extensions, including Device Route v1 (RTOS/ELF RAM, flash, and 128-byte MTU sizing mapped to partner PQC libraries) and telecom DTLS/5G radio profiling, are executed alongside active OEM/PQC partner pilots.",
      },
    ],
    capabilitiesTable: [
      ["C/C++ Firmware AST (Built)", "Static source & header call-site tracing", "Builds CycloneDX CBOMs inside isolated OEM build servers"],
      ["Native Binary Scan (Built)", "Offline .so, .dll, .exe inspection", "Audits third-party SDKs and prebuilt vendor drivers"],
      ["Fixed-Buffer & PRNG (Built)", "/cbom/agility & CWE-338 detection", "Identifies truncation bugs and predictable RNGs pre-deployment"],
      ["Device Route v1 (Partner Pilot)", "Cortex-M / RISC-V RAM, flash, 128B MTU", "Maps constrained targets to partner PQC libraries & SP 800-90B entropy"],
      ["Telecom & Silicon (Roadmap/Adv)", "SGP.32 eSIM, GSMA Open Gateway, RTL", "Gated telecom profiling & 5-stage chip lifecycle advisory"],
    ],
    boundaryNote:
      "QuantZen™ explicitly separates implemented software modules built today from partner-triggered Device Route v1 sizing and post-embedded telecom expansion.",
    relatedLinks: [
      { label: "EU Cyber Resilience Act & UK NCSC Guide", to: "/regulations/eu-uk-cra-ncsc" },
      { label: "US NIST & NSA CNSA 2.0 Compliance Guide", to: "/regulations/us-nist-cnsa" },
      { label: "Interactive PQC Algorithm & MTU Comparator", to: "/tools/pqc-algorithm-comparator" },
    ],
    faqs: [
      {
        q: "What embedded capabilities are available immediately vs. on the roadmap?",
        a: "C/C++ AST, offline .so/.dll/.exe binary CBOM, fixed-buffer overflow scoring, CWE-338 PRNG detection, and Linux eBPF probing are built today; Device Route v1 MCU RAM/flash/MTU sizing and telecom radio profiling are partner-triggered extensions.",
      },
      {
        q: "Does QuantZen replace embedded PQC cryptographic libraries?",
        a: "No. QuantZen™ acts as a neutral Verify → Route → Prove discovery, sizing, and compliance layer that routes firmware teams to standardized partner PQC libraries.",
      },
    ],
  },
};

export const REGULATIONS_DATA = {
  "india-rbi-dpdp": {
    path: "/regulations/india-rbi-dpdp",
    countryLabel: "India · Financial, Privacy & National Quantum Governance",
    h1: "India Post-Quantum Cryptography & Cryptographic Compliance: RBI Q-SAFE, DPDP Rules & NQM",
    lead: "Authoritative overview distinguishing mandatory statutory obligations from committee guidance across India's banking, fintech, and critical digital infrastructure sectors.",
    authorities: [
      {
        name: "RBI Q-SAFE Expert Committee",
        status: "Advisory / Supervisory Guidance (May-Sept 2026)",
        statusKind: "guidance",
        date: "May 25, 2026 / Sept 11, 2026",
        summary:
          "The Reserve Bank of India approved the Quantum Secure and Adaptive Financial Ecosystem (Q-SAFE) expert committee to evaluate CBOM readiness and financial-sector quantum migration roadmaps. In Sept 2026 at Global Fintech Fest, RBI leadership underscored the urgency of quantum-proofing payment systems.",
        quantzenFit:
          "Generates CycloneDX CBOMs inside air-gapped core-banking networks and maps findings to RBI IT Governance packs.",
      },
      {
        name: "Digital Personal Data Protection (DPDP) Rules, 2025",
        status: "Mandatory Statutory Enforcement",
        statusKind: "mandatory",
        date: "May 13, 2027",
        summary:
          "Requires Data Fiduciaries to maintain reasonable security safeguards including encryption, access control, and cryptographic hygiene, carrying statutory failure penalties up to ₹250 Crore (and up to ₹200 Crore for breach-notification failures).",
        quantzenFit:
          "Identifies weak/hardcoded keys (/cbom/provenance), CWE-338 PRNG defects, and unencrypted/legacy transport paths via the 24/7 Red Agent.",
      },
      {
        name: "RBI Graded UCB Framework & CERT-In Directions",
        status: "Mandatory Regulatory Controls",
        statusKind: "mandatory",
        date: "Active",
        summary:
          "Level II-IV Urban Co-operative Banks operating UPI/IMPS/mobile/ATM channels face recurring VAPT, API/TLS security governance, and CERT-In 6-hour incident reporting with 180-day forensic log retention.",
        quantzenFit:
          "Provides recurring API verification, immutable SHA-256 audit hash chains, and on-premises compliance evidence.",
      },
      {
        name: "India National Quantum Mission (NQM)",
        status: "National Strategic Programme (₹6,003.65 Cr)",
        statusKind: "guidance",
        date: "2024-2031",
        summary:
          "Union Cabinet mission accelerating indigenous quantum technologies, quantum-safe communications, and domestic R&D across critical infrastructure.",
        quantzenFit:
          "QuantNexus is a DPIIT-recognized Indian deep-tech lab (DIPP285619) building indigenous Verify → Route → Prove infrastructure in Bengaluru.",
      },
    ],
    sources: [
      { label: "RBI Official Portal", url: "https://www.rbi.org.in/" },
      { label: "MeitY DPDP Act & Rules Portal", url: "https://www.meity.gov.in/" },
      { label: "DST National Quantum Mission", url: "https://dst.gov.in/" },
    ],
  },
  "us-nist-cnsa": {
    path: "/regulations/us-nist-cnsa",
    countryLabel: "United States · Federal Standards & Defense Procurement",
    h1: "US Post-Quantum Cryptography Mandates: NIST FIPS 203/204/205, NIST IR 8547 & NSA CNSA 2.0",
    lead: "Clear technical separation between federal procurement requirements, NIST cryptographic standards, and transition guidance for enterprises and software/hardware suppliers.",
    authorities: [
      {
        name: "NIST FIPS 203, FIPS 204 & FIPS 205",
        status: "Finalized Federal Standards",
        statusKind: "mandatory",
        date: "August 2024 (Active)",
        summary:
          "Standardizes ML-KEM (FIPS 203) for key encapsulation, ML-DSA (FIPS 204) for general digital signatures, and SLH-DSA (FIPS 205) for stateless hash-based signatures.",
        quantzenFit:
          "Supports ML-KEM-768, ML-DSA-65, and SLH-DSA hybrid migration simulation inside bubblewrap sandboxes with OpenSSL 3.5+ verification.",
      },
      {
        name: "NIST IR 8547: Transition to PQC Standards",
        status: "Finalized Transition Guidance",
        statusKind: "guidance",
        date: "October 27, 2026",
        summary:
          "Establishes transition policy deprecating RSA and ECC after 2030 across all key sizes and targeting PQC adoption for US federal high-value assets (key establishment by Dec 31, 2030; digital signatures by Dec 31, 2031).",
        quantzenFit:
          "Prioritizes RSA/ECC remediation across code, binaries, and AWS KMS/ACM estates using CycloneDX 1.6 CBOMs and Qiskit risk modeling.",
      },
      {
        name: "NSA Commercial National Security Algorithm Suite (CNSA 2.0)",
        status: "Mandatory NSS Procurement Policy",
        statusKind: "mandatory",
        date: "Jan 1, 2027 to Dec 31, 2030+",
        summary:
          "Mandates CNSA 2.0 readiness gates for National Security Systems (NSS) software, firmware, and networking procurement starting Jan 1, 2027, progressing to full exclusive transition by 2030-2033.",
        quantzenFit:
          "Audits C/C++ firmware, compiled binaries, fixed buffers (/cbom/agility), and CWE-338 entropy against CNSA 2.0 policy rules.",
      },
    ],
    sources: [
      { label: "NIST Post-Quantum Cryptography Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
      { label: "NIST PQC Overview", url: "https://www.nist.gov/pqc" },
      { label: "NIST NCCoE PQC Migration Project", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
    ],
  },
  "eu-uk-cra-ncsc": {
    path: "/regulations/eu-uk-cra-ncsc",
    countryLabel: "Europe & United Kingdom · Product Security & National Guidance",
    h1: "Europe & UK PQC Readiness: EU Cyber Resilience Act (CRA), EU Roadmap, BSI, ANSSI & UK NCSC",
    lead: "Navigate binding European product lifecycle obligations alongside national technical migration timelines across Germany, France, and the United Kingdom.",
    authorities: [
      {
        name: "EU Cyber Resilience Act (CRA)",
        status: "Mandatory EU Regulation",
        statusKind: "mandatory",
        date: "December 11, 2027 (Full Applicability)",
        summary:
          "Requires manufacturers placing products with digital elements on the EU market to maintain vulnerability handling, machine-readable SBOM/CBOM transparency, and updateable cryptographic agility across expected product lifecycles.",
        quantzenFit:
          "Delivers 6-language AST, offline binary CBOM (.so/.dll/.exe), fixed-buffer overflow detection, and exportable compliance evidence packs.",
      },
      {
        name: "European PQC Migration Roadmap & Germany BSI / France ANSSI",
        status: "National Recommendations & Certification Rules",
        statusKind: "guidance",
        date: "2026-2030",
        summary:
          "The EU coordinated roadmap targets high-risk system migration by end of 2030; Germany's BSI recommends hybrid cryptography during transition, while France's ANSSI restricts security certification for non-quantum-resistant products starting 2027.",
        quantzenFit:
          "Enables hybrid classical+PQC testing inside isolated bubblewrap sandboxes without disrupting existing partner integrations.",
      },
      {
        name: "UK NCSC Post-Quantum Cryptography Migration Guidance",
        status: "Official National Technical Guidance",
        statusKind: "guidance",
        date: "Phased through 2035 (Early Discovery Now)",
        summary:
          "The UK National Cyber Security Centre advises critical infrastructure, finance, and enterprise operators to complete cryptographic discovery now and prepare phased migration roadmaps.",
        quantzenFit:
          "Automates multi-layer cryptographic discovery (code, binaries, cloud, eBPF) into CycloneDX 1.6 CBOMs in days instead of manual spreadsheets.",
      },
    ],
    sources: [
      { label: "NIST NCCoE Migration Resources", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
      { label: "UK NCSC PQC Migration Guidance", url: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines" },
      { label: "OWASP CycloneDX CBOM Standard", url: "https://cyclonedx.org/capabilities/cbom/" },
    ],
  },
};
