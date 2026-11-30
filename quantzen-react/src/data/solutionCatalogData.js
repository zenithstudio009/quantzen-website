export const USE_CASE_SOLUTIONS = [
  {
    group: "By Use Case",
    slug: "manage-cryptographic-posture",
    path: "/solutions/manage-cryptographic-posture",
    name: "Manage Cryptographic Posture",
    eyebrow: "Solution · By Use Case · Cryptographic Posture",
    visualType: "ciso-control-plane",
    h1: "Manage Enterprise Cryptographic Posture Across Code, Binaries, Cloud & Wire Traffic",
    seoTitle: "Manage Cryptographic Posture | Enterprise CBOM & Risk | QuantZen",
    seoDescription:
      "Unify multi-language AST, offline binaries, TLS/eBPF telemetry, and 11-service AWS discovery into a continuous CycloneDX 1.6 cryptographic posture view.",
    lead: "Eliminate blind spots across repositories, prebuilt binaries, live APIs, and cloud KMS estates. Generate continuous CycloneDX 1.6 CBOMs and prioritize quantum and classical cryptographic debt inside your own security perimeter.",
    primaryCta: { label: "Request Posture Walkthrough", to: "/contact" },
    secondaryCta: { label: "Explore Sample CBOM", to: "/tools/cbom-explorer" },
    highlights: [
      { label: "Estate Discovery", value: "Code + Binary + Cloud", detail: "Scans 6 AST languages, .jar/.so/.dll/.exe/ELF binaries, eBPF, and 11 AWS adapters." },
      { label: "Standard Output", value: "CycloneDX 1.6", detail: "Normalizes keys, algorithms, OIDs, and X.509 chains into portable CBOMs." },
      { label: "Secret Safety", value: "Zero Egress", detail: "Runs inside private VPCs or air-gapped networks without exposing raw secrets." },
      { label: "Risk Context", value: "Qiskit + 19 Packs", detail: "Ranks posture against Gidney-Ekera resource models and regulatory deadlines." },
    ],
    pipelineSteps: [
      { code: "01 · DISCOVER", title: "Inventory Source & Binaries", detail: "Parse 6 languages & inspect compiled packages into CycloneDX 1.6" },
      { code: "02 · CORRELATE", title: "Merge Cloud & Wire Telemetry", detail: "Combine AWS read-only metadata & live Linux eBPF libssl ciphers" },
      { code: "03 · SCORE", title: "Prioritize Friction & HNDL", detail: "Overlay /cbom/agility buffer scores with CWE-338 & expiry dates" },
      { code: "04 · PROVE", title: "Track Posture Continuously", detail: "Publish SHA-256 hash-chained evidence across 19 frameworks" },
    ],
    sections: [
      {
        title: "One Cryptographic Source of Truth Across Dev, Sec & Cloud",
        body: "Enterprise security teams cannot manage cryptographic posture using static spreadsheets that go stale every sprint. QuantZen correlates developer repositories, third-party binary artifacts, load-balancer TLS listeners, and KMS estates automatically.",
      },
      {
        title: "Actionable Prioritization Tied to Real Deadlines",
        body: "Rather than drowning engineers in low-signal regex alerts, QuantZen ranks cryptographic assets by exposure, data confidentiality shelf-life, fixed-buffer complexity, and binding statutory mandates such as RBI Q-SAFE, DPDP May 2027, EU CRA, and CNSA 2.0.",
      },
    ],
    capabilitiesTable: [
      ["6-Language Source AST", "C/C++, Java, Kotlin, Go, Python, JS/TS", "Exact call sites, key lengths & cipher modes"],
      ["Compiled Binary Scan", ".jar, .war, .class, .so, .dll, .exe, ELF", "Exposes vendor libraries hidden from normal SBOMs"],
      ["Read-Only AWS Cloud", "11 AWS adapters (metadata only)", "Tracks KMS, ACM, ACM-PCA, CloudHSM & ALB policies"],
      ["Runtime eBPF Probe", "Opt-in Linux libssl uprobe", "Detects live cipher fallback & runtime drift"],
      ["SHA-256 Posture Ledger", "19 compliance frameworks", "Auditable readiness history across releases"],
    ],
    boundaryNote:
      "Operates locally inside client-controlled perimeters using read-only discovery adapters and redacted custody tracking.",
    relatedLinks: [
      { label: "QuantZen Unified CISO Control Plane", to: "/products/unified-ciso-control-plane" },
      { label: "QuantZen CBOM & PQC Scanner", to: "/products/cbom-pqc-scanner" },
      { label: "Free Quantum Readiness Assessment", to: "/tools/quantum-readiness-assessment" },
    ],
    faqs: [
      {
        q: "Do we need to send source code or private keys outside our network?",
        a: "No. QuantZen executes discovery inside your private cloud, CI/CD runner, or air-gapped environment with zero secret extraction.",
      },
      {
        q: "How quickly can teams establish an initial posture baseline?",
        a: "Automated AST, binary, and read-only AWS adapters generate a baseline CycloneDX 1.6 CBOM within hours instead of months of manual interviews.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "prevent-outages",
    path: "/solutions/prevent-outages",
    name: "Prevent Outages",
    eyebrow: "Solution · By Use Case · Operational Resilience",
    visualType: "ebpf-probe",
    h1: "Prevent Silent Certificate Expirations, Broken Signature Rollovers & Buffer Crashes",
    seoTitle: "Prevent Cryptographic Outages | Expiry & Buffer Safety | QuantZen",
    seoDescription:
      "Prevent production outages from unmonitored X.509 certificate expirations, statically linked legacy OpenSSL drift, and PQC buffer overflows in bubblewrap sandboxes.",
    lead: "Uninventoried X.509 roots, hidden vendor certificates, and oversized ML-DSA signatures cause costly production and OTA outages. Detect expiring assets and verify PQC upgrades inside fail-closed bubblewrap sandboxes before deployment.",
    primaryCta: { label: "Audit Expiry & Buffer Risk", to: "/contact" },
    secondaryCta: { label: "Test PQC Buffer Limits", to: "/tools/pqc-algorithm-comparator" },
    highlights: [
      { label: "Cert Discovery", value: "ACM + Binary + Disk", detail: "Locates X.509 certificates embedded in ELF binaries, JARs, configs & AWS ACM." },
      { label: "Runtime Drift", value: "eBPF + Red Agent", detail: "Catches mismatch between staging assumptions and live TLS cipher negotiation." },
      { label: "Crash Prevention", value: "/cbom/agility", detail: "Stops fixed 64B/128B C & Java buffers from truncating 3,309B ML-DSA signatures." },
      { label: "Pre-Merge Gate", value: "bubblewrap", detail: "Tests diffs + OpenSSL 3.5+ roundtrips before any firmware or app release." },
    ],
    pipelineSteps: [
      { code: "01 · LOCATE", title: "Inventory Hidden Certs", detail: "Extracts pinned CAs & leaf certs from source, ELF/.jar & AWS ACM" },
      { code: "02 · MONITOR", title: "Compare Build vs. Wire", detail: "Detects live TLS 1.2 fallbacks & expiring gateway listeners" },
      { code: "03 · CHECK BOUNDS", title: "Flag Fixed-Buffer Truncation", detail: "Identifies code structs that would panic on larger PQC certs" },
      { code: "04 · VALIDATE", title: "Simulate Safe Rollout", detail: "Executes OpenSSL 3.5+ tests in isolated bubblewrap before rollout" },
    ],
    sections: [
      {
        title: "Uncover Pinned Certificates Hidden Inside Third-Party Binaries",
        body: "Many severe infrastructure outages trace back to an intermediate CA or pinned client certificate inside a compiled SDK or device image that nobody tracked in central PKI dashboards. QuantZen parses compiled binaries and cloud adapters into one searchable expiry feed.",
      },
      {
        title: "Catch Memory Overflow Before Shipping Hybrid PQC Updates",
        body: "Post-quantum signatures and chains expand packet sizes and heap/stack usage significantly. QuantZen flags fixed arrays (/cbom/agility) and runs regression checks inside /code-simulate sandboxes so upgrades never brick APIs or field fleets.",
      },
    ],
    capabilitiesTable: [
      ["Binary X.509 Extractor", "ELF, .jar, .so & firmware images", "Finds hardcoded expiring certificates missed by CMDBs"],
      ["Cloud Cert Governance", "AWS ACM & ACM-PCA adapters", "Tracks certificate validity windows & issuer hierarchies"],
      ["/cbom/agility Guard", "C/C++, Java ByteBuffer, Node Buffer", "Prevents truncation crashes under ML-KEM & ML-DSA"],
      ["eBPF Cipher Verification", "Opt-in Linux libssl probing", "Confirms real clients negotiate intended cipher groups"],
      ["Fail-Closed /code-simulate", "bubblewrap --unshare-net", "Blocks failing updates automatically prior to human approval"],
    ],
    boundaryNote:
      "Pre-release outage testing executes against client-provided repositories, binaries, and authorized staging targets inside sandboxed runners.",
    relatedLinks: [
      { label: "QuantZen Live Wire eBPF Probe", to: "/products/live-wire-ebpf-probe" },
      { label: "QuantZen PQC Migration & Verification Engine", to: "/products/pqc-migration-verification" },
      { label: "PQC Algorithm & Buffer Comparator", to: "/tools/pqc-algorithm-comparator" },
    ],
    faqs: [
      {
        q: "How does QuantZen prevent PQC firmware or gateway rollouts from breaking clients?",
        a: "It identifies fixed-size buffers ahead of time via /cbom/agility, models hybrid TLS compatibility, and validates OpenSSL 3.5+ roundtrips inside bubblewrap sandboxes.",
      },
      {
        q: "Does QuantZen find certificates stored outside AWS ACM?",
        a: "Yes. Source AST and offline binary inspection extract embedded X.509 certificates and PEM references from code repositories and compiled binaries.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "enable-zero-trust",
    path: "/solutions/enable-zero-trust",
    name: "Enable Zero Trust",
    eyebrow: "Solution · By Use Case · Zero Trust Architecture",
    visualType: "red-agent",
    h1: "Anchor Zero Trust Identity, Workload mTLS & API Security on Verifiable Cryptography",
    seoTitle: "Enable Quantum-Ready Zero Trust Cryptography | QuantZen",
    seoDescription:
      "Verify identity key custody (/cbom/provenance), enforce strong mTLS and API encryption, and continuously test Zero Trust boundaries with QuantZen Red Agent.",
    lead: "Zero Trust fails if service-to-service authentication, JWT tokens, and mTLS tunnels depend on hardcoded keys, weak CWE-338 PRNGs, or quantum-vulnerable RSA/ECC roots. Continuously audit and prove cryptographic trust across every workload.",
    primaryCta: { label: "Assess Zero Trust Crypto", to: "/contact" },
    secondaryCta: { label: "Explore Autonomous Red Agent", to: "/products/autonomous-red-agent" },
    highlights: [
      { label: "Identity Lineage", value: "/cbom/provenance", detail: "Eliminates hardcoded API signing keys & unencrypted PEM files on disk." },
      { label: "Workload mTLS", value: "eBPF Verification", detail: "Confirms internal East-West service traffic enforces TLS 1.3 and hybrid PQC." },
      { label: "Continuous Red", value: "24/7 HTTP Agent", detail: "Tests allowlisted API auth, JWT/OIDC signing & transport downgrades continuously." },
      { label: "Audit Receipts", value: "SHA-256 Chain", detail: "Provides cryptographic proof of policy enforcement across clusters." },
    ],
    pipelineSteps: [
      { code: "01 · AUDIT", title: "Trace Auth & Token Signing", detail: "Finds RSA/ECDSA JWT signers, hardcoded secrets & weak CWE-338 RNGs" },
      { code: "02 · PROBE WIRE", title: "Verify Workload mTLS", detail: "Observes live inter-service cipher negotiation via read-only eBPF" },
      { code: "03 · TEST APIS", title: "Run Autonomous Red Checks", detail: "Validates SSRF-locked Zero Trust endpoints 24/7 with deterministic fallback" },
      { code: "04 · MIGRATE", title: "Stage Hybrid PQC Auth", detail: "Simulates ML-DSA & X25519+ML-KEM updates in bubblewrap sandboxes" },
    ],
    sections: [
      {
        title: "Verify the Cryptographic Core of Zero Trust Policies",
        body: "Micro-segmentation and Zero Trust gateways rely heavily on mutually authenticated TLS, workload certificates, and signed tokens. QuantZen exposes weak PRNG key generation, leaked keys in config files, and legacy TLS 1.0/1.2 fallback suites underneath those controls.",
      },
      {
        title: "Continuous Runtime Proof With Deterministic Fallbacks",
        body: "Pair passive Linux eBPF cipher inspection with SSRF-hardened Red Agent endpoint testing so security teams continuously prove Zero Trust cryptographic policies remain enforced across every release.",
      },
    ],
    capabilitiesTable: [
      ["Key Custody Classification", "/cbom/provenance", "Migrates hardcoded & PEM keys toward KMS/HSM isolation"],
      ["CWE-338 & Constant-Time", "Static entropy & auth comparison scan", "Removes predictable session tokens & timing flaws"],
      ["Live eBPF Workload Probe", "Container & Linux host libssl", "Detects plaintext or downgraded East-West traffic"],
      ["SSRF-Safe Red Agent", "Multi-turn HTTP + cipher assertions", "Tests authorized gateway policies 24/7"],
      ["SHA-256 Evidence Chain", "Tamper-evident audit logs", "Documents Zero Trust compliance for assessors"],
    ],
    boundaryNote:
      "Red Agent and eBPF probes run strictly against authorized endpoints and Linux hosts within client-defined allowlists.",
    relatedLinks: [
      { label: "QuantZen Crypto-Agility & Key Provenance", to: "/products/crypto-agility-key-provenance" },
      { label: "QuantZen Autonomous Red Agent", to: "/products/autonomous-red-agent" },
      { label: "Security Architecture Overview", to: "/security" },
    ],
    faqs: [
      {
        q: "How does QuantZen strengthen an existing Zero Trust rollout?",
        a: "Zero Trust assumes verified cryptographic identity. QuantZen inventories every signing algorithm, flags weak PRNGs or leaked keys, and verifies live mTLS enforcement.",
      },
      {
        q: "Can we test internal Zero Trust microservices safely?",
        a: "Yes. Both eBPF probing (opt-in read-only) and the SSRF-allowlisted Red Agent execute privately inside your VPC or cluster.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "modernize-pki",
    path: "/solutions/modernize-pki",
    name: "Modernize PKI",
    eyebrow: "Solution · By Use Case · Trust Infrastructure",
    visualType: "pqc-migration",
    h1: "Modernize Internal PKI, Issuing CAs & Certificate Chains for Hybrid & PQC Standards",
    seoTitle: "Modernize PKI for ML-DSA & SLH-DSA | QuantZen",
    seoDescription:
      "Inventory AWS ACM-PCA, internal CA hierarchies, and code-signing roots to plan hybrid ML-DSA-65 and SLH-DSA PKI modernization safely in bubblewrap sandboxes.",
    lead: "Root and intermediate Certificate Authorities carry 10 to 25 year lifespans. QuantZen maps existing RSA/ECC CA hierarchies across code, binaries, and AWS ACM-PCA, and validates hybrid ML-DSA-65 and SLH-DSA certificate transitions with OpenSSL 3.5+.",
    primaryCta: { label: "Plan PKI Modernization", to: "/contact" },
    secondaryCta: { label: "Compare ML-DSA & SLH-DSA Sizes", to: "/tools/pqc-algorithm-comparator" },
    highlights: [
      { label: "CA Discovery", value: "ACM-PCA & Embedded", detail: "Inventories private CA chains across AWS, repos, and compiled binaries." },
      { label: "Signature Target", value: "FIPS 204 & 205", detail: "Evaluates ML-DSA-65 for general PKI and SLH-DSA for ultra-conservative roots." },
      { label: "Payload Impact", value: "Chain Sizing", detail: "Measures multi-kilobyte PQC X.509 chains against legacy client parsers." },
      { label: "Interop Verified", value: "OpenSSL 3.5+", detail: "Executes real PQC keygen, signing, and chain verification roundtrips." },
    ],
    pipelineSteps: [
      { code: "01 · INVENTORY", title: "Map All CAs & Roots", detail: "Finds RSA/ECC issuing CAs in AWS ACM-PCA, PEM bundles & binaries" },
      { code: "02 · CHECK PARSERS", title: "Audit Cert Buffer Limits", detail: "Identifies applications & devices that truncate 10KB+ PQC X.509 chains" },
      { code: "03 · STAGE", title: "Test ML-DSA & SLH-DSA", detail: "Validates OpenSSL 3.5+ dual/composite signing inside bubblewrap" },
      { code: "04 · GOVERN", title: "Map CNSA 2.0 & IR 8547", detail: "Aligns CA rollover timelines to 2027-2031 federal & industry gates" },
    ],
    sections: [
      {
        title: "Solve Certificate Chain Size Growth Before Rolling New CAs",
        body: "A classical 3-tier ECC certificate chain occupies roughly 2 to 3 kilobytes. Substituting ML-DSA-65 certificates increases public key and signature footprints dramatically, breaking legacy TLS parsers and tight flash partitions unless buffered beforehand.",
      },
      {
        title: "Conservative Root Protection Using SLH-DSA and Hybrid Verification",
        body: "For offline root CAs and firmware-signing trust anchors, NIST FIPS 205 (SLH-DSA) provides stateless hash-based security guarantees. QuantZen helps PKI teams test hybrid and composite workflows safely inside isolated sandboxes.",
      },
    ],
    capabilitiesTable: [
      ["ACM & ACM-PCA Scan", "Read-only AWS hierarchy audit", "Inventories issuing CAs, templates & validity dates"],
      ["Parser Agility Audit", "/cbom/agility cert-chain checks", "Catches hardcoded cert length limits across apps"],
      ["ML-DSA-65 Staging", "NIST FIPS 204 sandbox roundtrips", "Verifies high-throughput API and leaf cert issuance"],
      ["SLH-DSA Root Evaluation", "NIST FIPS 205 hash signatures", "Supports long-lived offline CA & firmware roots"],
      ["Deadline Mapping", "NIST IR 8547 & CNSA 2.0", "Tracks 2030/2031 signature deprecation gates"],
    ],
    boundaryNote:
      "QuantZen verifies software PKI compatibility, CBOM dependencies, and OpenSSL 3.5+ roundtrips; HSM firmware upgrades and WebTrust CA accreditation remain under customer infrastructure control.",
    relatedLinks: [
      { label: "QuantZen PQC Migration & Verification Engine", to: "/products/pqc-migration-verification" },
      { label: "QuantZen Hardware & HSM Server Security", to: "/products/hardware-hsm-server-security" },
      { label: "US NIST PQC & CNSA 2.0 Guide", to: "/regulations/us-nist-cnsa" },
    ],
    faqs: [
      {
        q: "Does QuantZen issue production X.509 certificates itself?",
        a: "No. QuantZen discovers existing PKI hierarchies, checks parser buffer readiness, and tests PQC certificate roundtrips in sandboxed OpenSSL 3.5+ pipelines ahead of your CA migration.",
      },
      {
        q: "Should PKI teams pick ML-DSA or SLH-DSA?",
        a: "Typically SLH-DSA or stateful hash signatures suit rare, long-lived root anchors while ML-DSA handles high-volume intermediate and end-entity certificates. QuantZen models both tradeoffs for your stack.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "secure-devops",
    path: "/solutions/secure-devops",
    name: "Secure DevOps",
    eyebrow: "Solution · By Use Case · DevSecOps & CI/CD",
    visualType: "green-agent",
    h1: "Embed Continuous CBOM Generation, Crypto-Agility Gates & Sandboxed PQC Fixes Into CI/CD",
    seoTitle: "Secure DevOps Cryptography | Automated CI/CD CBOM & Fix | QuantZen",
    seoDescription:
      "Automate CycloneDX 1.6 CBOM generation in CI pipelines, block hardcoded keys and CWE-338 PRNGs, and review Green Agent PQC fixes tested in bubblewrap.",
    lead: "Make cryptographic security native to every pull request. Automatically build signed CycloneDX 1.6 CBOMs in CI runners, fail builds on hardcoded secrets or weak PRNGs, and give developers sandbox-tested PQC patches ready for review.",
    primaryCta: { label: "Integrate Into DevOps Pipeline", to: "/contact" },
    secondaryCta: { label: "Explore Green Agent Auto-Fix", to: "/products/green-agent-auto-fix" },
    highlights: [
      { label: "CI Integration", value: "Local Runners", detail: "Executes AST, binary & /cbom/agility checks inside existing Git/CI workflows." },
      { label: "Zero Leaks", value: "Policy Gates", detail: "Catches hardcoded keys, MD5/SHA-1, and rand() CWE-338 before merge." },
      { label: "Developer Fixes", value: "Green Agent Diffs", detail: "Drafts minimal code patches verified via bubblewrap + OpenSSL 3.5+." },
      { label: "Copilot Help", value: "24/7 Grounded QA", detail: "QuantZenAI Copilot explains exact AST lines & remediation steps." },
    ],
    pipelineSteps: [
      { code: "01 · COMMIT", title: "Scan Pull Request AST", detail: "Parses changed C/C++, Java, Kotlin, Go, Python & JS/TS code locally" },
      { code: "02 · ARTIFACT", title: "Inspect Build Binaries", detail: "Audits .jar/.so/.dll/.exe outputs and generates release CycloneDX CBOM" },
      { code: "03 · SANDBOX", title: "Green Agent /code-simulate", detail: "Tests proposed PQC/agility fixes cleanly in isolated bubblewrap" },
      { code: "04 · MERGE", title: "Human Approval & Receipt", detail: "Hashes passed unit tests & PR decision into the SHA-256 Audit Vault" },
    ],
    sections: [
      {
        title: "Keep Cryptographic Regression Out of Main Branches Without Slowing Devs",
        body: "Asking developers to audit OpenSSL flags or transitive dependencies manually stalls sprint velocity. Deterministic Tree-sitter AST and binary checks run inside existing CI pipelines in seconds.",
      },
      {
        title: "Safe AI Remediation Verified Before Developer Review",
        body: "When a developer triggers a /cbom/agility or CWE-338 finding, Green Agent Auto-Fix drafts the exact patch and runs unit and OpenSSL 3.5+ verification inside bubblewrap before opening a reviewable diff.",
      },
    ],
    capabilitiesTable: [
      ["PR AST Gates", "6 languages + lockfile lineage", "Blocks new weak ciphers & hardcoded credentials"],
      ["Build Artifact CBOM", "CycloneDX 1.6 JSON per release", "Version-locks SBOM + CBOM evidence together"],
      ["Green Agent Diffs", "Human-approved PR remediation", "Resizes fixed buffers & fixes CWE-338 safely"],
      ["QuantZenAI Copilot", "AST line & FIPS-grounded guidance", "Speeds up developer debugging across time zones"],
      ["Immutable Build Receipts", "SHA-256 chained logs", "Satisfies DevSecOps & EU CRA traceability"],
    ],
    boundaryNote:
      "QuantZen integrates as a CI/CD inspection and sandboxed PR-assistant workflow; production repository merges always remain gated by developer code review.",
    relatedLinks: [
      { label: "QuantZen Green Agent Auto-Fix", to: "/products/green-agent-auto-fix" },
      { label: "QuantZenAI Copilot 24/7 support", to: "/products/quantzen-ai-copilot" },
      { label: "QuantZen CBOM & PQC Scanner", to: "/products/cbom-pqc-scanner" },
    ],
    faqs: [
      {
        q: "Does QuantZen require uploading Git repositories to a SaaS server?",
        a: "No. QuantZen containers run directly inside self-hosted CI/CD runners, private VPCs, or air-gapped build servers.",
      },
      {
        q: "Can CI checks distinguish real cryptographic invocations from comments?",
        a: "Yes. Tree-sitter AST parsing traces real syntax nodes and call sites rather than brittle plaintext regex.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "achieve-crypto-agility",
    path: "/solutions/achieve-crypto-agility",
    name: "Achieve Crypto-Agility",
    eyebrow: "Solution · By Use Case · Architectural Readiness",
    visualType: "agility-provenance",
    h1: "Achieve True Crypto-Agility Across Memory Buffers, Key Stores & Provider Layers",
    seoTitle: "Achieve Crypto-Agility | Fixed-Buffer & Custody Readiness | QuantZen",
    seoDescription:
      "Measure and engineer crypto-agility across fixed memory buffers (/cbom/agility), KMS custody (/cbom/provenance), and hybrid NIST PQC abstractions.",
    lead: "True crypto-agility means swapping algorithms, key lengths, and certificates cleanly without emergency code rewrites. Pinpoint hardcoded algorithms, fixed-size byte structs, and tight key custody coupling systematically.",
    primaryCta: { label: "Measure Your Friction Score", to: "/contact" },
    secondaryCta: { label: "Read What Is Crypto-Agility?", to: "/knowledge/what-is-crypto-agility" },
    highlights: [
      { label: "Buffer Friction", value: "/cbom/agility", detail: "Quantifies fixed array bottlenecks blocking larger NIST PQC payloads." },
      { label: "Decoupled Custody", value: "/cbom/provenance", detail: "Moves hardcoded & disk keys into KMS/HSM provider abstractions." },
      { label: "Hybrid Validation", value: "OpenSSL 3.5+", detail: "Verifies provider-swappable X25519+ML-KEM and ML-DSA behavior." },
      { label: "Zero Disruption", value: "Phased Refactor", detail: "Prioritizes high-exposure modules first using Migration Friction scoring." },
    ],
    pipelineSteps: [
      { code: "01 · MEASURE", title: "Score Fixed Buffer Coupling", detail: "Maps every hardcoded algorithm constant & 64B-256B array" },
      { code: "02 · ABSTRACT", title: "Isolate Key Custody", detail: "Flags inline keys & decouples crypto calls via KMS/HSM wrappers" },
      { code: "03 · TEST", title: "Prove Multi-Algo Swap", detail: "Validates classical <-> hybrid <-> PQC switching in bubblewrap" },
      { code: "04 · ENFORCE", title: "Monitor Drift in Prod", detail: "Confirms runtime agility via eBPF probe and Red Agent assertions" },
    ],
    sections: [
      {
        title: "Why Crypto-Agility Precedes Post-Quantum Standards",
        body: "Standards evolve, algorithms face unexpected cryptanalysis, and regional regulators mandate distinct transition schedules. Organizations engineered for crypto-agility adapt smoothly to NIST FIPS 203/204/205 today and any future standard tomorrow.",
      },
      {
        title: "Fix Structural Friction Where It Actually Hurts",
        body: "QuantZen's Migration Friction Index breaks crypto-agility down into concrete engineering fixes: dynamic/large buffer sizing, CSPRNG hardening, KMS custody decoupling, and hybrid OpenSSL 3.5+ verification.",
      },
    ],
    capabilitiesTable: [
      ["Static Coupling Audit", "Hardcoded OIDs, curves & modes", "Shows exactly where algorithms cannot swap dynamically"],
      ["Memory Allocation Scan", "C/C++, JVM & Node framing", "Eliminates hidden byte-size assumptions before cutover"],
      ["Key Provenance Audit", "Code/Disk vs. KMS/HSM", "Aligns key lifecycle management with centralized vaults"],
      ["Multi-Algo Simulation", "bubblewrap + OpenSSL 3.5+", "Proves runtime algorithm negotiation swaps pass tests"],
      ["Non-Regression Policy", "CI build enforcement", "Keeps engineering teams agile across future releases"],
    ],
    boundaryNote:
      "Software-level crypto-agility analysis runs today across 6 AST languages and compiled binaries; MCU-constrained firmware sizing runs under partner-scoped pilots.",
    relatedLinks: [
      { label: "QuantZen Crypto-Agility & Key Provenance", to: "/products/crypto-agility-key-provenance" },
      { label: "What Is Crypto-Agility? (Technical Guide)", to: "/knowledge/what-is-crypto-agility" },
      { label: "QuantZen PQC Migration & Verification Engine", to: "/products/pqc-migration-verification" },
    ],
    faqs: [
      {
        q: "Can an enterprise start achieving crypto-agility before choosing final PQC parameters?",
        a: "Yes. Resizing fixed byte buffers, moving hardcoded keys into KMS/HSM custody, and eliminating weak PRNGs create immediate security value and prepare systems for any PQC parameter set.",
      },
      {
        q: "How does QuantZen quantify crypto-agility?",
        a: "QuantZen combines AST coupling depth, fixed-buffer collision counts, key provenance tier, and weak PRNG findings into actionable Migration Friction metrics.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "build-secure-devices",
    path: "/solutions/build-secure-devices",
    name: "Build Secure Devices",
    eyebrow: "Solution · By Use Case · Connected Product Engineering",
    visualType: "hardware-hsm",
    h1: "Build Quantum-Ready & EU CRA Compliant Connected Devices From Firmware Up",
    seoTitle: "Build Secure Devices | Firmware CBOM & Agility | QuantZen",
    seoDescription:
      "Verify C/C++ firmware and ELF binaries, uncover ODM crypto blobs, fix CWE-338 PRNGs, and plan MCU RAM/flash & 128B MTU headroom with Device Route pilots.",
    lead: "Connected hardware shipped today stays in the field for 10 to 20 years. QuantZen inspects C/C++ firmware, RTOS images, and vendor ELF blobs for hidden crypto debt, alongside partner-scoped MCU memory sizing and silicon co-design advisory.",
    primaryCta: { label: "Scope Device Security Review", to: "/contact" },
    secondaryCta: { label: "Read IoT CBOM Whitepaper", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    highlights: [
      { label: "Firmware AST", value: "C / C++ / Rust Built", detail: "Catches hardcoded factory keys, fixed OTA sig buffers & CWE-338 RNGs." },
      { label: "Vendor Binary Scan", value: "ELF & Radio Blobs", detail: "Inspects compiled Wi-Fi/BLE/cellular blobs for embedded X.509 roots." },
      { label: "Constrained Sizing", value: "Device Route Pilot", detail: "Evaluates Cortex-M / RISC-V RAM, flash & 128B IEEE 802.15.4 MTU fit." },
      { label: "EU CRA & CNSA 2.0", value: "2027 Readiness", detail: "Produces CycloneDX 1.6 SBOM/CBOM files for conformity dossiers." },
    ],
    pipelineSteps: [
      { code: "01 · FIRMWARE", title: "Scan Source & Bootloader", detail: "Parses C/C++ OTA verification & key-gen modules in local CI" },
      { code: "02 · BLOBS", title: "Audit Compiled ODM Binaries", detail: "Extracts statically linked mbedTLS/OpenSSL OIDs & factory certs" },
      { code: "03 · SIZE TARGET", title: "Check Buffer & MTU Fit", detail: "Built buffer checks + partner Device Route RAM/flash/128B MTU check" },
      { code: "04 · ATTEST", title: "Sign Release CBOM", detail: "Archives CycloneDX 1.6 CBOM per hardware SKU for EU CRA audits" },
    ],
    sections: [
      {
        title: "Eliminate Supply-Chain Blind Spots Inside ODM & Radio Firmware",
        body: "Device OEMs rarely write every cryptographic line themselves. Silicon BSPs, Wi-Fi/BLE drivers, and cellular modems routinely ship legacy ciphers and unmonitored certificates inside binary blobs. QuantZen scans compiled ELF and shared libraries alongside source.",
      },
      {
        title: "Bridge Firmware Software Audits With Hardware Roadmap Realities",
        body: "Software C/C++ AST, offline ELF binary inspection, and CWE-338 entropy scanning are built and ready today. Deep MCU memory sizing and 5-stage semiconductor co-design run cleanly via scoped OEM partner pilots.",
      },
    ],
    capabilitiesTable: [
      ["C/C++ Firmware AST (Built)", "Source & bootloader call sites", "Detects fixed 64B OTA verification arrays before PQC"],
      ["ELF & SDK Scan (Built)", "Compiled binary OID/cert parser", "Inspects closed connectivity blobs without vendor delays"],
      ["Entropy Audit (Built)", "CWE-338 weak PRNG checks", "Prevents predictable factory keys on MCU boot"],
      ["Device Route v1 (Pilot)", "Cortex-M/RISC-V & 128B MTU", "Partner-scoped sizing mapped to embedded PQC libraries"],
      ["Silicon Advisory", "5-stage chip co-design guidance", "Advises next-gen hardware security & TRNG budgets"],
    ],
    boundaryNote:
      "C/C++ firmware AST and offline ELF binary CBOM generation are implemented today; MCU-targeted Device Route v1 RAM/flash/MTU profiling executes alongside OEM pilot agreements.",
    relatedLinks: [
      { label: "Whitepaper 002: Why IoT Manufacturers Need a CBOM", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
      { label: "QuantZen Hardware & HSM Server Security", to: "/products/hardware-hsm-server-security" },
      { label: "EU Cyber Resilience Act Guide", to: "/regulations/eu-uk-cra-ncsc" },
    ],
    faqs: [
      {
        q: "Can we scan device firmware without sharing proprietary code outside our build lab?",
        a: "Yes. Source and compiled binary scanners execute entirely inside your local build servers or air-gapped networks.",
      },
      {
        q: "What if our MCU has under 256 KB RAM?",
        a: "QuantZen identifies which subsystems can use symmetric hygiene or hash-based verification locally, which require gateway hybrid TLS offloading, and scopes Device Route sizing via OEM pilots.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "secure-ai-agents",
    path: "/solutions/secure-ai-agents",
    name: "Secure AI Agents",
    eyebrow: "Solution · By Use Case · Agentic AI Governance",
    visualType: "ai-copilot",
    h1: "Govern Autonomous AI Agents With SSRF Locks, Encrypted Vaults & Sandboxed Execution",
    seoTitle: "Secure AI Agents & Agentic Workflows | QuantZen",
    seoDescription:
      "Protect autonomous AI security workflows using strict SSRF target allowlists, Fernet AES-HMAC credential vaults, deterministic fallbacks, and bubblewrap sandboxes.",
    lead: "Enterprise AI agents inspecting APIs, repositories, and cloud infrastructure create unacceptable risk unless bounded by deterministic controls. QuantZen pioneers SSRF-hardened agent execution, Fernet vaults, and fail-closed bubblewrap sandboxing.",
    primaryCta: { label: "Review Agent Guardrails", to: "/contact" },
    secondaryCta: { label: "Read Agentic AI Security Article", to: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
    highlights: [
      { label: "Network Isolation", value: "SSRF Allowlists", detail: "Strictly blocks internal metadata IPs & unapproved CIDRs before HTTP turns." },
      { label: "Credential Safety", value: "Fernet AES-HMAC", detail: "Encrypts tokens at rest; never exposes raw secret bytes in LLM prompts." },
      { label: "Code Safety Gate", value: "bubblewrap", detail: "AI-suggested code changes run inside --unshare-net sandboxes pre-review." },
      { label: "Offline Resilience", value: "Deterministic Path", detail: "Falls back cleanly to rule-based verification in air-gapped networks." },
    ],
    pipelineSteps: [
      { code: "01 · BOUND", title: "Enforce Scope & Allowlists", detail: "Locks autonomous agent turns, host targets & read-only IAM roles" },
      { code: "02 · REDACT", title: "Strip Secrets From Context", detail: "Withholds private keys and uses Fernet vault handles at runtime" },
      { code: "03 · ISOLATE", title: "Execute Inside bubblewrap", detail: "Runs any AI-generated patch checks in network-isolated sandboxes" },
      { code: "04 · LOG", title: "Chain to SHA-256 Vault", detail: "Records every agent turn & human approval cryptographically" },
    ],
    sections: [
      {
        title: "Deterministic Guardrails Around Non-Deterministic AI Reasoning",
        body: "AI accelerates vulnerability triage and remediation drafting, yet cannot replace deterministic access control. QuantZen constrains autonomous turns with hard SSRF IP filters, read-only cloud adapters, and mandatory human sign-off gates.",
      },
      {
        title: "Safe Even Without Outbound Cloud AI Access",
        body: "Every workflow inside QuantZen supports deterministic baseline execution so banks, defense suppliers, and air-gapped operators retain continuous security verification even when external LLM endpoints are disabled.",
      },
    ],
    capabilitiesTable: [
      ["Strict Step Approval", "Mandatory operator checkpoints", "Prevents unapproved multi-domain agent actions"],
      ["SSRF Defense Layer", "DNS & private CIDR filtering", "Stops HTTP probes from reaching internal metadata"],
      ["Secret Redaction", "/cbom/provenance vault masking", "Guarantees credentials never leak into AI context"],
      ["Sandbox Isolation", "bubblewrap --unshare-net", "Tests Green Agent patches safely away from prod"],
      ["Auditable Attribution", "SHA-256 hash-chained turns", "Logs exact agent actions for security oversight"],
    ],
    boundaryNote:
      "AI-assisted security agents run strictly inside client-configured allowlists and sandboxes; human engineering approval remains required for repository writes.",
    relatedLinks: [
      { label: "QuantZen Autonomous Red Agent", to: "/products/autonomous-red-agent" },
      { label: "QuantZenAI Copilot 24/7 support", to: "/products/quantzen-ai-copilot" },
      { label: "Autonomous Agentic AI in Cybersecurity", to: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
    ],
    faqs: [
      {
        q: "What stops an autonomous security agent from mutating production systems?",
        a: "Discovery adapters run strictly read-only, while code remediation runs exclusively inside network-isolated bubblewrap sandboxes awaiting human PR approval.",
      },
      {
        q: "How are assessment API tokens stored safely?",
        a: "Credentials reside inside a Fernet AES-HMAC encrypted local vault and are never printed in plain text logs.",
      },
    ],
  },
  {
    group: "By Use Case",
    slug: "ot-security",
    path: "/solutions/ot-security",
    name: "OT Security",
    eyebrow: "Solution · By Use Case · Operational Technology",
    visualType: "hardware-hsm",
    h1: "Cryptographic Visibility for Air-Gapped OT Networks, Gateways & Industrial Controllers",
    seoTitle: "OT Security & Air-Gapped Cryptographic Discovery | QuantZen",
    seoDescription:
      "Audit firmware binaries, PLC/SCADA gateway TLS policies, pinned CA certificates, and fixed C buffers inside air-gapped operational technology networks.",
    lead: "Operational Technology controllers, substation RTUs, and industrial gateways cannot tolerate risky active probing or cloud egress. QuantZen runs completely air-gapped to inspect firmware binaries, C/C++ stacks, pinned certificates, and gateway TLS.",
    primaryCta: { label: "Schedule Air-Gapped OT Demo", to: "/contact" },
    secondaryCta: { label: "Explore Air-Gapped Deployment", to: "/deployment" },
    highlights: [
      { label: "OT Safe Mode", value: "Air-Gapped Local", detail: "Zero outbound telemetry and zero invasive active scanning of sensitive PLCs." },
      { label: "Firmware Inspection", value: "ELF & Vendor Binaries", detail: "Audits controller firmware packages offline on security engineering hosts." },
      { label: "Gateway Probing", value: "eBPF & Red Agent", detail: "Verifies IT/OT DMZ gateways cleanly within strict target allowlists." },
      { label: "Field Resilience", value: "15-20 Yr Horizons", detail: "Prioritizes firmware signing & gateway hybrid PQC offloading safely." },
    ],
    pipelineSteps: [
      { code: "01 · ISOLATE", title: "Offline Artifact Intake", detail: "Scans controller & RTU firmware images on air-gapped workstations" },
      { code: "02 · AUDIT", title: "Flag Weak OT Crypto", detail: "Finds expired factory certs, CWE-338 RNGs & hardcoded shared keys" },
      { code: "03 · BRIDGE", title: "Evaluate DMZ & Gateways", detail: "Audits Linux IT/OT gateway TLS links via opt-in read-only eBPF" },
      { code: "04 · PROTECT", title: "Design Gateway Hybrid PQC", detail: "Plans gateway PQC termination for constrained legacy OT endpoints" },
    ],
    sections: [
      {
        title: "Non-Intrusive Discovery Respecting OT Safety Realities",
        body: "Legacy SCADA and industrial controllers crash if subjected to aggressive port scans. QuantZen audits firmware build artifacts, vendor binary updates, and IT/OT DMZ TLS gateways safely offline without touching fragile real-time buses.",
      },
      {
        title: "Hybrid Gateway Offloading for Long-Lived Field Assets",
        body: "Because deployed OT controllers frequently remain commissioned for 15 to 20 years, QuantZen pairs offline firmware CBOMs with gateway hybrid TLS verification and Device Route sizing pilots.",
      },
    ],
    capabilitiesTable: [
      ["Air-Gapped Execution", "Zero internet dependency", "Approved for isolated substation & factory security teams"],
      ["Offline ELF/Binary CBOM", "Compiled controller packages", "Uncovers outdated TLS libraries & expiring CA roots safely"],
      ["IT/OT Gateway Audit", "Linux eBPF + Red Agent allowlist", "Verifies DMZ TLS tunneling & API exposure cleanly"],
      ["Buffer & Signing Review", "C/C++ OTA verification check", "Prepares resilient firmware signing ahead of CNSA 2.0"],
      ["Device Route (Pilot)", "Constrained RTOS/field sizing", "Optional OEM pilot engagement for OT hardware partners"],
    ],
    boundaryNote:
      "Firmware/binary discovery and Linux gateway telemetry operate natively offline; controller hardware/RTOS Device Route sizing is conducted under scoped OEM/OT pilots.",
    relatedLinks: [
      { label: "Industrial IoT Cryptography Solutions", to: "/solutions/industrial-iot" },
      { label: "Smart-meters Security Solutions", to: "/solutions/smart-meters" },
      { label: "Air-Gapped & On-Prem Deployment", to: "/deployment" },
    ],
    faqs: [
      {
        q: "Will QuantZen interfere with live PLC or SCADA traffic?",
        a: "No. OT firmware and vendor packages are scanned completely offline from build/release artifacts, while network probing stays scoped strictly to authorized IT/OT gateway nodes.",
      },
      {
        q: "Can QuantZen run in completely air-gapped industrial facilities?",
        a: "Yes. All core AST parsing, binary CBOM generation, deterministic checks, and SHA-256 ledger exports run without internet access.",
      },
    ],
  },
];

export const INDUSTRY_SOLUTIONS = [
  {
    group: "By Industry",
    slug: "financial-services",
    path: "/solutions/financial-services",
    name: "Financial Services",
    eyebrow: "Solution · By Industry · BFSI & Payments",
    visualType: "audit-vault",
    h1: "Post-Quantum & Cryptographic Readiness for Banks, Insurers & Payment Networks",
    seoTitle: "Financial Services PQC & CBOM Compliance | QuantZen",
    seoDescription:
      "Prepare core banking, UPI/card switches, CloudHSM estates, and mobile apps for RBI Q-SAFE, DPDP Rules (May 2027), SEBI-CSCRF, and DORA inside air-gapped setups.",
    lead: "Safeguard core banking ledgers, real-time payment rails, KYC archives, and CloudHSM estates against Harvest Now, Decrypt Later capture while meeting RBI Q-SAFE, India DPDP (May 13, 2027), SEBI-CSCRF, and EU DORA mandates.",
    primaryCta: { label: "Book Banking Briefing", to: "/contact" },
    secondaryCta: { label: "Read India RBI & DPDP Guide", to: "/regulations/india-rbi-dpdp" },
    highlights: [
      { label: "Air-Gapped Banks", value: "Zero Egress", detail: "Runs inside isolated core-banking data centers & cooperative bank hubs." },
      { label: "CBS & Plugins", value: "Java + .jar Scan", detail: "Audits payment switches & third-party vendor plugins into CycloneDX CBOMs." },
      { label: "API & CloudHSM", value: "Red Agent + AWS", detail: "Probes payment gateways 24/7 & audits AWS CloudHSM/KMS metadata." },
      { label: "Regulatory Proof", value: "RBI & DPDP Packs", detail: "Exports SHA-256 chained audit dossiers mapped across 19 frameworks." },
    ],
    pipelineSteps: [
      { code: "01 · INVENTORY", title: "Scan Core Apps & .jar Plugins", detail: "Generates CycloneDX CBOMs across banking repos & vendor switches" },
      { code: "02 · CUSTODY", title: "Audit CloudHSM & Key Paths", detail: "Flags disk PEM keys, CWE-338 PRNGs & KMS key rotation gaps" },
      { code: "03 · SIMULATE", title: "Test Hybrid Rails Safely", detail: "Verifies X25519+ML-KEM & ML-DSA diffs in bubblewrap sandboxes" },
      { code: "04 · PROVE", title: "Generate Examiner Dossiers", detail: "Outputs RBI Q-SAFE, DPDP & PCI-DSS readiness receipts" },
    ],
    sections: [
      {
        title: "Protect 10-to-20 Year KYC & Settlement Confidentiality Today",
        body: "Financial transaction histories and customer identity records require multi-decade privacy, making them high-priority Harvest Now, Decrypt Later targets. In parallel, RBI Q-SAFE (2026) and DPDP Rules 2025 enforce immediate cryptographic hygiene and auditability.",
      },
      {
        title: "Built for Closed Third-Party Core Banking & Switch Plugins",
        body: "Banks rarely possess source code for every ATM, UPI, or card module. QuantZen scans compiled .jar, .war, .so, and .dll binaries offline alongside Java/Kotlin/C++ source and CloudHSM metadata.",
      },
    ],
    capabilitiesTable: [
      ["Core Banking Plugins", "Java AST + offline .jar/.war scan", "Surfaces hidden RSA/ECC inside third-party switches"],
      ["Payment Gateways", "24/7 Red Agent + eBPF libssl", "Detects live cipher drift across APIs & gateways"],
      ["HSM & KMS Custody", "AWS CloudHSM live + PKCS#11 intake", "Maps hardware trust anchors with zero key export"],
      ["Safe Change Control", "bubblewrap + OpenSSL 3.5+ tests", "Validates diffs safely prior to bank CAB approval"],
      ["Board Audit Trail", "SHA-256 chain + 19 frameworks", "Delivers RBI, SEBI, DPDP & DORA readiness evidence"],
    ],
    boundaryNote:
      "Operates non-disruptively alongside existing core banking and HSM platforms; QuantZen produces audit evidence supporting external statutory VAPT and regulatory filings.",
    relatedLinks: [
      { label: "Post-Quantum Cryptography for Banks", to: "/knowledge/post-quantum-cryptography-for-banks" },
      { label: "India RBI Q-SAFE & DPDP Guide", to: "/regulations/india-rbi-dpdp" },
      { label: "QuantZen Regulatory Compliance & Audit Vault", to: "/products/regulatory-compliance-audit-vault" },
    ],
    faqs: [
      {
        q: "Can cooperative and commercial banks run QuantZen without cloud connectivity?",
        a: "Yes. Air-gapped container deployments inspect local code repositories and payment binaries without any outbound internet connections.",
      },
      {
        q: "Does QuantZen require modifying our HSM firmware or core ledger?",
        a: "No. Discovery runs read-only, while patch testing occurs solely inside isolated bubblewrap sandboxes awaiting CAB review.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "telecom",
    path: "/solutions/telecom",
    name: "Telecom",
    eyebrow: "Solution · By Industry · Carrier & Network Security",
    visualType: "ebpf-probe",
    h1: "Cryptographic Visibility & Post-Quantum Readiness for Telecom Backbones, CPE & Core APIs",
    seoTitle: "Telecom Post-Quantum Cryptography & CBOM | QuantZen",
    seoDescription:
      "Discover weak cryptography across carrier microservices, Linux CPE binaries, eBPF TLS links, and Cloud/API infrastructure ahead of CNSA 2.0 and EU CRA gates.",
    lead: "National carrier backbones, subscriber authentication planes, CPE routers, and Open Gateway APIs protect traffic harvested globally in transit. Audit carrier software, vendor binaries, and runtime TLS links with QuantZen today.",
    primaryCta: { label: "Book Telecom Briefing", to: "/contact" },
    secondaryCta: { label: "Inspect Live Wire eBPF Probe", to: "/products/live-wire-ebpf-probe" },
    highlights: [
      { label: "Core & API Code", value: "Go / C++ / Java", detail: "Scans 5G service code, OpenSSL builds, and compiled vendor VNFs." },
      { label: "Live Tunnel Drift", value: "Linux eBPF Probe", detail: "Inspects negotiated ciphers inside running carrier & edge containers." },
      { label: "Buffer Agility", value: "/cbom/agility", detail: "Catches fixed framing structs broken by ML-KEM/ML-DSA packet growth." },
      { label: "Carrier Governance", value: "CNSA 2.0 & CRA", detail: "Prepares hardware networking suppliers for 2027-2030 transition gates." },
    ],
    pipelineSteps: [
      { code: "01 · INVENTORY", title: "Scan Core & CPE Firmware", detail: "Generates CycloneDX 1.6 CBOMs across VNFs, C/C++ stacks & bins" },
      { code: "02 · MONITOR", title: "Trace Live eBPF Handshakes", detail: "Correlates runtime TLS suites across control-plane Linux hosts" },
      { code: "03 · SIMULATE", title: "Test Hybrid ML-KEM Links", detail: "Validates X25519+ML-KEM-768 inside bubblewrap + OpenSSL 3.5+" },
      { code: "04 · PROVE", title: "Verify Carrier Compliance", detail: "Tracks readiness across EU CRA, UK NCSC & NSA CNSA 2.0" },
    ],
    sections: [
      {
        title: "Protect Carrier Traffic From Harvest Now, Decrypt Later",
        body: "Backbone links, roaming interconnects, and enterprise CPE gateways sit directly in passive optical intercept paths. Deploying hybrid ML-KEM key exchange begins with complete CBOM visibility across network software and appliances.",
      },
      {
        title: "Honest Separation of Software Discovery vs. Radio Pilots",
        body: "Core C/C++/Go/Java source AST, ELF/.so binary CBOM scanning, /cbom/agility framing checks, Linux eBPF probing, and bubblewrap PQC testing run today; specialized SGP.32 eSIM & radio profiling advance via carrier partner pilots.",
      },
    ],
    capabilitiesTable: [
      ["Core & CPE Binaries (Built)", "C/C++ AST + ELF / .so scan", "Audits carrier gateways and third-party VNF binaries"],
      ["Runtime Wire Probe (Built)", "Linux eBPF libssl uprobe", "Verifies live TLS 1.3 and hybrid group negotiation"],
      ["Fixed Packet Agility (Built)", "/cbom/agility framing checks", "Flags hardcoded buffer limits on signaling & auth code"],
      ["Red Agent API Tests (Built)", "24/7 SSRF-safe API verification", "Continuously checks carrier management & partner APIs"],
      ["Radio / eSIM (Partner Pilot)", "SGP.32 & GSMA profiling", "Partner-triggered telecom radio expansion track"],
    ],
    boundaryNote:
      "Core software, VNF binary CBOMs, Linux eBPF TLS probing, and API verification are implemented today; specialized 3GPP/eSIM radio extensions execute alongside telecom partner pilots.",
    relatedLinks: [
      { label: "QuantZen Live Wire eBPF Probe", to: "/products/live-wire-ebpf-probe" },
      { label: "Embedded, IoT & Telecom Solutions", to: "/solutions/embedded-iot-telecom" },
      { label: "PQC Awareness Videos on Homepage", to: "/" },
    ],
    faqs: [
      {
        q: "Can telecom operators run QuantZen across multi-vendor VNF binaries?",
        a: "Yes. Offline binary inspection parses compiled .so, .jar, and ELF packages directly without needing third-party vendor source code.",
      },
      {
        q: "Does QuantZen support testing hybrid TLS on management & core APIs?",
        a: "Yes. OpenSSL 3.5+ roundtrip simulation inside bubblewrap verifies X25519+ML-KEM-768 and ML-DSA-65 configurations safely.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "automotive",
    path: "/solutions/automotive",
    name: "Automotive",
    eyebrow: "Solution · By Industry · Mobility & V2X",
    visualType: "hardware-hsm",
    h1: "Cryptographic Bill of Materials & OTA Agility for Connected Vehicles & Tier-1 ECUs",
    seoTitle: "Automotive PQC, OTA Signing & ECU CBOM | QuantZen",
    seoDescription:
      "Audit Tier-1 C/C++ ECU firmware, OTA verification buffers, telematics TLS links, and supplier binary blobs for UNECE R155 & 15-year vehicle lifecycles.",
    lead: "Modern vehicles remain on the road for 12 to 18 years with 100M+ lines of distributed ECU, telematics, and infotainment code. QuantZen inspects C/C++ firmware and supplier binary blobs today so OEMs secure OTA signing and telematics pipelines.",
    primaryCta: { label: "Scope Automotive Pilot", to: "/contact" },
    secondaryCta: { label: "Read IoT CBOM Whitepaper", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    highlights: [
      { label: "ECU & Telematics", value: "C/C++ & ELF CBOM", detail: "Inventories crypto calls inside infotainment, TCU & Tier-1 binaries." },
      { label: "OTA Sign Buffers", value: "/cbom/agility", detail: "Catches 64B ECDSA verification arrays blocking ML-DSA OTA upgrades." },
      { label: "Vehicle Lifespan", value: "12-18 Yr Horizon", detail: "Plans transition paths before 2030/2035 RSA & ECC deprecation." },
      { label: "Cloud Telematics", value: "AWS & Red Agent", detail: "Verifies vehicle cloud fleet brokers, KMS keys & mobile companion APIs." },
    ],
    pipelineSteps: [
      { code: "01 · TIER-1 CODE", title: "Scan C/C++ ECU Firmware", detail: "Extracts CycloneDX 1.6 CBOMs across telematics & bootloader code" },
      { code: "02 · SUPPLIERS", title: "Audit Closed ECU Binaries", detail: "Inspects Tier-1 ELF & .so blobs for embedded certs & CWE-338 RNGs" },
      { code: "03 · OTA GATES", title: "Fix Signature Buffers", detail: "Resizes fixed bootloader arrays via /cbom/agility & Green Agent diffs" },
      { code: "04 · TELEMATICS", title: "Verify Connected Fleet APIs", detail: "Tests backend AWS/TLS endpoints 24/7 via Red Agent & eBPF" },
    ],
    sections: [
      {
        title: "Eliminate Tier-1 Supplier Cryptographic Blind Spots Early",
        body: "Vehicle platforms integrate black-box binaries from dozens of Tier-1 and Tier-2 module vendors. Generating unified CycloneDX 1.6 CBOMs per ECU image gives automotive cybersecurity teams evidence across UNECE R155 and ISO/SAE 21434 audits.",
      },
      {
        title: "Future-Proof OTA Firmware Verification Across Multi-Decade Fleets",
        body: "If a bootloader reserves a fixed 64-byte signature slot, future over-the-air upgrades to post-quantum ML-DSA or SLH-DSA signatures fail silently. QuantZen catches those bottlenecks cleanly during ECU integration.",
      },
    ],
    capabilitiesTable: [
      ["ECU C/C++ AST (Built)", "Bootloader & TCU firmware code", "Maps ECC/RSA usage & hardcoded dev keys locally"],
      ["Supplier Blob Scan (Built)", "Offline ELF / .so binary CBOM", "Audits third-party Tier-1 crypto stacks without source"],
      ["OTA Buffer Agility (Built)", "/cbom/agility bounds analysis", "Flags fixed buffers prior to ML-DSA OTA rollout"],
      ["Telematics Cloud (Built)", "AWS 11-service + Red Agent", "Secures vehicle cloud brokers & mobile app backends"],
      ["MCU ECU Sizing (Pilot)", "Device Route v1 automotive pilot", "Partner-scoped CAN/LIN & constrained controller profiling"],
    ],
    boundaryNote:
      "C/C++ ECU AST, offline ELF binary CBOM, OTA buffer agility, and telematics cloud/API checks are built today; constrained RTOS/CAN MCU sizing executes alongside OEM pilots.",
    relatedLinks: [
      { label: "Whitepaper 002: Why IoT Manufacturers Need a CBOM", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
      { label: "QuantZen Hardware & HSM Server Security", to: "/products/hardware-hsm-server-security" },
      { label: "Build Secure Devices Solution", to: "/solutions/build-secure-devices" },
    ],
    faqs: [
      {
        q: "Can automotive OEMs audit Tier-1 compiled ECU binaries without supplier source access?",
        a: "Yes. QuantZen's offline static binary inspector parses compiled ELF and shared libraries to surface crypto OIDs, legacy OpenSSL/mbedTLS symbols, and embedded certs.",
      },
      {
        q: "How does QuantZen help connected mobility teams prepare for PQC?",
        a: "By identifying fixed OTA signature buffers today (/cbom/agility), verifying backend telematics TLS, and supporting scoped ECU pilots.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "government",
    path: "/solutions/government",
    name: "Government",
    eyebrow: "Solution · By Industry · Public Sector & Defense Supply",
    visualType: "qiskit-lab",
    h1: "Air-Gapped Cryptographic Discovery & Mandate Compliance for Public Sector & Defense",
    seoTitle: "Government PQC Readiness | CNSA 2.0, NIST & India NQM | QuantZen",
    seoDescription:
      "Run fully air-gapped CycloneDX CBOM discovery, Qiskit CRQC prioritization, and SHA-256 audit chains aligned to NSA CNSA 2.0, NIST IR 8547, India DPDP & UK NCSC.",
    lead: "Citizen identity registries, public portals, defense supply chains, and sovereign clouds protect long-lived data under strict air-gapped mandates. QuantZen executes 100% offline to align agencies with NSA CNSA 2.0, NIST IR 8547, India DPDP Rules, and UK NCSC.",
    primaryCta: { label: "Request Public Sector Demo", to: "/contact" },
    secondaryCta: { label: "Explore US NIST & CNSA 2.0 Guide", to: "/regulations/us-nist-cnsa" },
    highlights: [
      { label: "Zero Egress", value: "Air-Gapped Built", detail: "Runs completely disconnected from public internet & external SaaS APIs." },
      { label: "National Mandates", value: "CNSA 2.0 & DPDP", detail: "Active packs for NIST PQC FIPS, CNSA 2.0, RBI Gov & 19 frameworks." },
      { label: "Qiskit Prioritization", value: "Gidney-Ekera", detail: "Uses scientific quantum resource models with zero fabricated Q-Day clocks." },
      { label: " Tamper Proof", value: "SHA-256 Chain", detail: "Produces auditor-verifiable receipts across every migration checkpoint." },
    ],
    pipelineSteps: [
      { code: "01 · DEPLOY", title: "Mount Air-Gapped Container", detail: "Runs inside isolated agency data centers with deterministic rules" },
      { code: "02 · DISCOVER", title: "Scan Apps, Binaries & Clouds", detail: "Builds signed CycloneDX 1.6 CBOMs across legacy & modern stacks" },
      { code: "03 · PRIORITIZE", title: "Rank Long-Life Registries", detail: "Combines Qiskit CRQC context with CNSA 2.0 / DPDP May 2027 dates" },
      { code: "04 · VALIDATE", title: "Approve Hybrid PQC Diffs", detail: "Tests ML-KEM/ML-DSA/SLH-DSA in bubblewrap before agency sign-off" },
    ],
    sections: [
      {
        title: "Sovereign Deep-Tech Engineering Ready for Classified & Isolated Networks",
        body: "Government programs cannot ship source repositories or citizen system architectures to external SaaS scanners. QuantZen operates containerized inside classified or isolated perimeters with deterministic verification fallbacks.",
      },
      {
        title: "Audit-Ready Evidence Across Procurement & Inspector Mandates",
        body: "Whether satisfying US NSA CNSA 2.0 2027 procurement gates, UK NCSC discovery milestones, or India DPDP 2027 security safeguard audits, QuantZen outputs immutable SHA-256 receipts alongside CycloneDX CBOMs.",
      },
    ],
    capabilitiesTable: [
      ["Air-Gapped Discovery", "Zero outbound traffic", "Operates in SCIF-like & sovereign government networks"],
      ["Legacy + Modern Stack", "6-language AST + ELF/.jar/.exe", "Inventories long-running citizen registries & portals"],
      ["CNSA 2.0 & NIST IR 8547", "19-framework catalog & packs", "Maps ML-KEM, ML-DSA & SLH-DSA transition gates"],
      ["IBM Qiskit Attack Lab", "StatevectorSampler + Gidney-Ekera", "Educates boards cleanly with scientific rigor"],
      ["SHA-256 Audit Vault", "Sequential hash-chained receipts", "Verifies non-tampered readiness for inspectors"],
    ],
    boundaryNote:
      "QuantZen provides sovereign cryptographic discovery, sandbox testing, and SHA-256 audit receipts inside customer networks; formal security accreditation remains agency-governed.",
    relatedLinks: [
      { label: "US NIST & NSA CNSA 2.0 Guide", to: "/regulations/us-nist-cnsa" },
      { label: "India RBI Q-SAFE & DPDP Guide", to: "/regulations/india-rbi-dpdp" },
      { label: "QuantZen Qiskit simulation Attack Lab", to: "/products/qiskit-simulation-attack-lab" },
    ],
    faqs: [
      {
        q: "Does QuantZen operate without external LLM or SaaS dependencies?",
        a: "Yes. Every discovery, deterministic check, Qiskit simulation, bubblewrap test, and SHA-256 receipt works completely offline inside air-gapped networks.",
      },
      {
        q: "Which government standards are included in QuantZen?",
        a: "NIST FIPS 203/204/205, NIST IR 8547, NSA CNSA 2.0, EU CRA, UK NCSC, India DPDP Rules, RBI governance, and UAE Encryption Policy.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "medical",
    path: "/solutions/medical",
    name: "Medical",
    eyebrow: "Solution · By Industry · Healthcare & MedTech",
    visualType: "cbom-scanner",
    h1: "Long-Term Patient Privacy & EU CRA / FDA Cyber Readiness for Connected Medical Systems",
    seoTitle: "Medical & Healthcare PQC Cryptography | QuantZen",
    seoDescription:
      "Protect multi-decade medical records, diagnostic imaging networks, and connected medical device firmware with CycloneDX 1.6 CBOMs and HNDL prioritization.",
    lead: "Electronic health records, genomic pipelines, and diagnostic telemetry require confidentiality across a patient's entire lifetime, making MedTech acutely vulnerable to Harvest Now, Decrypt Later capture. Discover firmware and API crypto risks safely today.",
    primaryCta: { label: "Scope MedTech CBOM Review", to: "/contact" },
    secondaryCta: { label: "Read HNDL Enterprise Guide", to: "/knowledge/harvest-now-decrypt-later" },
    highlights: [
      { label: "Lifetime Secrecy", value: "HNDL Priority", detail: "Protects imaging, EHR & patient telemetry requiring multi-decade privacy." },
      { label: "MedTech Firmware", value: "C/C++ & ELF CBOM", detail: "Generates SBOM+CBOM artifacts needed for FDA & EU CRA dossiers." },
      { label: "Privacy Preserved", value: "Zero PHI Access", detail: "Inspects code, binaries & AWS KMS metadata without reading patient data." },
      { label: "Zero Disruption", value: "Sandbox Tested", detail: "Verifies PQC updates in bubblewrap before clinical device validation." },
    ],
    pipelineSteps: [
      { code: "01 · INVENTORY", title: "Scan Device & EHR Code", detail: "Builds CycloneDX 1.6 CBOMs for medical apps, imaging & C/C++ devices" },
      { code: "02 · DETECT", title: "Expose Hardcoded & Weak PRNG", detail: "Catches CWE-338, legacy TLS 1.0/1.2 & pinned expiring CA roots" },
      { code: "03 · SANDBOX", title: "Test Hybrid EHR Gateways", detail: "Simulates X25519+ML-KEM updates cleanly inside bubblewrap" },
      { code: "04 · DOCUMENT", title: "Export MedTech Compliance", detail: "Generates DPDP / HIPAA / EU CRA cryptographic audit bundles" },
    ],
    sections: [
      {
        title: "Healthcare Data Holds Lifetime Sensitivity Under Mosca's Theorem",
        body: "Unlike disposable session tokens, clinical diagnoses, biometrics, and genomic archives stay sensitive for 50+ years. Protecting hospital APIs and connected monitor links with hybrid PQC prevents retroactive decryption.",
      },
      {
        title: "Strengthen FDA Pre-Market & EU CRA Technical File Readiness",
        body: "Medical device manufacturers already deliver SBOMs for regulatory submissions. Adding machine-readable CycloneDX 1.6 CBOMs proves exact cryptographic strength, key hygiene, and post-quantum readiness across embedded firmware.",
      },
    ],
    capabilitiesTable: [
      ["Device Firmware AST", "C/C++ & embedded Linux binaries", "Maps TLS, OTA signing & CWE-338 RNGs locally"],
      ["Hospital & Cloud EHR", "Java/Python/JS AST + AWS metadata", "Inventories API & storage encryption without reading PHI"],
      ["Pinned Cert Audit", "Binary & ACM certificate discovery", "Prevents clinical monitor cloud disconnect outages"],
      ["Hybrid Gateway Test", "bubblewrap + OpenSSL 3.5+", "Tests hospital gateway upgrades prior to QA"],
      ["Regulatory Traceability", "DPDP Rules 2027 & EU CRA dossiers", "Supplies SHA-256 verifiable crypto evidence"],
    ],
    boundaryNote:
      "QuantZen scans source repositories, firmware binaries, and infrastructure metadata without ever inspecting protected patient health records (PHI). Medical regulatory clearances remain manufacturer-led.",
    relatedLinks: [
      { label: "Harvest Now, Decrypt Later (HNDL) Guide", to: "/knowledge/harvest-now-decrypt-later" },
      { label: "QuantZen CBOM & PQC Scanner", to: "/products/cbom-pqc-scanner" },
      { label: "Whitepaper 002: Why IoT Manufacturers Need a CBOM", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    ],
    faqs: [
      {
        q: "Does QuantZen require access to patient medical records or PHI?",
        a: "No. QuantZen analyzes software source code, firmware binaries, TLS configurations, and cloud KMS metadata locally without touching patient data.",
      },
      {
        q: "How does CBOM complement FDA and EU CRA medical cybersecurity documentation?",
        a: "CycloneDX 1.6 extends standard SBOMs with exact cryptographic algorithms, key sizes, and certificates, giving reviewers verifiable proof of encryption robustness.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "industrial-iot",
    path: "/solutions/industrial-iot",
    name: "Industrial IoT",
    eyebrow: "Solution · By Industry · IIoT & Manufacturing",
    visualType: "hardware-hsm",
    h1: "Cryptographic Visibility & EU CRA Readiness for Industrial IoT Controllers & Sensors",
    seoTitle: "Industrial IoT (IIoT) CBOM & PQC Readiness | QuantZen",
    seoDescription:
      "Uncover weak firmware ciphers, ODM radio blobs, fixed OTA signature buffers, and CWE-338 PRNGs across Industrial IoT fleets ahead of EU CRA Dec 2027.",
    lead: "Industrial gateways, factory sensors, and ruggedized field equipment deploy for 15+ years across factories and logistics hubs. QuantZen audits C/C++ firmware and compiled ODM binary blobs locally today while offering Device Route sizing pilots.",
    primaryCta: { label: "Scope IIoT OEM Pilot", to: "/contact" },
    secondaryCta: { label: "Read IoT CBOM Whitepaper", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    highlights: [
      { label: "IIoT Firmware", value: "C/C++ & ELF Built", detail: "Inspects bootloader verification, MQTT TLS & factory key custody." },
      { label: "ODM Blobs", value: "Closed Binary Scan", detail: "Surfaces legacy OpenSSL/mbedTLS & expiring CAs inside radio SDKs." },
      { label: "Buffer Agility", value: "/cbom/agility", detail: "Prevents OTA update bricking from fixed 64B verification buffers." },
      { label: "EU CRA Dec 2027", value: "CycloneDX 1.6 CBOM", detail: "Generates product-versioned CBOMs for conformity assessments." },
    ],
    pipelineSteps: [
      { code: "01 · FIRMWARE", title: "Parse IIoT Source Trees", detail: "Scans C/C++, Rust, Go & Python gateway code in private CI" },
      { code: "02 · RADIO SDK", title: "Audit Compiled Blobs", detail: "Finds hidden OIDs & legacy certs in Wi-Fi/LTE/LoRa modules" },
      { code: "03 · SIZE CHECK", title: "Flag Buffer & MTU Limits", detail: "Identifies fixed structs + optional Device Route 128B MTU pilot" },
      { code: "04 · ARCHIVE", title: "Store SKU CBOM Proof", detail: "Attaches signed CycloneDX 1.6 CBOM to every IIoT release" },
    ],
    sections: [
      {
        title: "Avoid Expensive Field Truck-Rolls Across Remote Industrial Sites",
        body: "Replacing bricked or out-of-support sensors across remote manufacturing plants costs orders of magnitude more than consumer gadgets. Pre-release CBOM audits catch expiring root certs, hardcoded keys, and OTA signature bottlenecks before shipment.",
      },
      {
        title: "Built Today for Linux Gateways + Partner Pilots for Deep MCUs",
        body: "Gateway codebases and ELF/driver binaries run through QuantZen's built AST, binary, agility, and eBPF engines today, while constrained ARM Cortex-M and LoRaWAN/802.15.4 sizing runs via partner-scoped Device Route pilots.",
      },
    ],
    capabilitiesTable: [
      ["Gateway & PLC Software", "6-language AST + ELF/.so scan", "Builds SKU-level CycloneDX 1.6 CBOMs in CI"],
      ["OTA Signing Check", "/cbom/agility buffer bounds", "Verifies safe upgrade headroom before ML-DSA rollout"],
      ["Entropy Hygiene", "CWE-338 PRNG detection", "Eliminates predictable boot seeds in embedded code"],
      ["Cloud MQTT Brokers", "AWS 11-service + Red Agent", "Audits fleet onboarding PKI & broker TLS policies"],
      ["Device Route v1 (Pilot)", "128B LPWAN MTU & RAM/flash", "Partner-scoped sizing for constrained IIoT sensors"],
    ],
    boundaryNote:
      "Firmware source AST, compiled ELF binary scanning, /cbom/agility, and cloud/broker checks run today; constrained MCU Device Route sizing executes via OEM partner pilots.",
    relatedLinks: [
      { label: "Whitepaper 002: Why IoT Manufacturers Need a CBOM", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
      { label: "OT Security Solutions", to: "/solutions/ot-security" },
      { label: "PQC Algorithm & MTU Comparator", to: "/tools/pqc-algorithm-comparator" },
    ],
    faqs: [
      {
        q: "How does QuantZen help Industrial IoT OEMs comply with the EU Cyber Resilience Act?",
        a: "QuantZen automates machine-readable CycloneDX CBOMs across both OEM source code and vendor binary blobs, flags hardcoded secrets or weak ciphers pre-release, and archives evidence per SKU.",
      },
      {
        q: "What if our remote sensors use low-bandwidth 128-byte wireless links?",
        a: "QuantZen models packet fragmentation impact via our PQC Comparator and scopes gateway hybrid TLS offloading alongside Device Route partner pilots.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "consumer-iot",
    path: "/solutions/consumer-iot",
    name: "Consumer IoT",
    eyebrow: "Solution · By Industry · Smart Home & Wearables",
    visualType: "cbom-scanner",
    h1: "Automate SBOM/CBOM Compliance & Eliminate Hardcoded Keys in Consumer IoT Lines",
    seoTitle: "Consumer IoT Security | EU CRA, UK PSTI & CBOM | QuantZen",
    seoDescription:
      "Catch hardcoded factory secrets, weak CWE-338 PRNGs, legacy BLE/Wi-Fi vendor blobs, and mobile companion API flaws for EU CRA Dec 2027 & UK PSTI compliance.",
    lead: "High-volume smart home appliances, cameras, and wearables ship across tight margins and multi-ODM contract factories, making EU CRA (Dec 2027) and UK PSTI compliance a make-or-break market gate. Audit firmware, apps, and cloud APIs automatically.",
    primaryCta: { label: "Verify Consumer IoT Line", to: "/contact" },
    secondaryCta: { label: "Review EU CRA & UK NCSC Rules", to: "/regulations/eu-uk-cra-ncsc" },
    highlights: [
      { label: "Factory Hygiene", value: "No Hardcoded Keys", detail: "Catches static AES keys & default secrets before mass production." },
      { label: "Mobile + Cloud", value: "Kotlin/JS + AWS", detail: "Scans companion Android/iOS SDKs, firmware binaries & cloud APIs together." },
      { label: "EU CRA Ready", value: "Dec 2027 Dossiers", detail: "Produces CycloneDX 1.6 CBOMs and SHA-256 verification receipts per model." },
      { label: "Continuous Red", value: "API Protection", detail: "Tests companion cloud & OTA update endpoints 24/7 cleanly." },
    ],
    pipelineSteps: [
      { code: "01 · FIRMWARE", title: "Scan Firmware & Companion Apps", detail: "Inspects C/C++, Kotlin, Swift-adjacent JS/TS & compiled SDK blobs" },
      { code: "02 · FACTORY QA", title: "Catch Shared Keys & CWE-338", detail: "Blocks hardcoded production keys & weak PRNG seeds before tooling" },
      { code: "03 · CLOUD API", title: "Test Companion Backends", detail: "Audits AWS IoT/ALB endpoints & runs allowlisted Red Agent checks" },
      { code: "04 · ARCHIVE", title: "Export EU CRA Evidence", detail: "Version-locks CycloneDX 1.6 CBOMs per SKU for CE marking" },
    ],
    sections: [
      {
        title: "One Security Failure Across 100,000 Retail Devices Triggers Instant Recalls",
        body: "Consumer IoT firmware frequently hides default shared AES keys or weak rand() token seeding inside ODM Wi-Fi/BLE SDKs. QuantZen checks golden production images automatically inside build pipelines.",
      },
      {
        title: "Cover Firmware, Mobile Apps & Cloud Backends Together",
        body: "Smart products break at their weakest link whether that sits in device bootloaders, Kotlin/JS mobile apps, or AWS API gateways. QuantZen correlates all three layers into one CBOM.",
      },
    ],
    capabilitiesTable: [
      ["Shared Key Prevention", "/cbom/provenance secret checks", "Detects hardcoded keys across headers & factory builds"],
      ["ODM Radio Blob Audit", "Offline ELF/.so binary scan", "Checks third-party BLE/Wi-Fi stacks before certification"],
      ["Companion App AST", "Java/Kotlin/JS/TS source check", "Secures pairing, onboarding & cloud API auth code"],
      ["Cloud Broker Hygiene", "AWS 11-service + Red Agent", "Verifies OTA servers & device-cloud TLS continuously"],
      ["EU CRA & PSTI Proof", "CycloneDX CBOM + SHA-256 ledger", "Provides clean technical documentation per SKU"],
    ],
    boundaryNote:
      "Software/firmware AST, offline binary CBOM, mobile/cloud API probing, and AWS metadata discovery run natively; specialized RTOS hardware profiling runs via partner pilots.",
    relatedLinks: [
      { label: "EU CRA & UK NCSC Compliance Guide", to: "/regulations/eu-uk-cra-ncsc" },
      { label: "Build Secure Devices Solution", to: "/solutions/build-secure-devices" },
      { label: "QuantZen Autonomous Red Agent", to: "/products/autonomous-red-agent" },
    ],
    faqs: [
      {
        q: "Can we audit both device firmware and our Android/web companion app together?",
        a: "Yes. QuantZen parses C/C++ device firmware alongside Java/Kotlin/JS/TS mobile and cloud code into a unified CBOM.",
      },
      {
        q: "Does QuantZen expose contract manufacturer proprietary SDKs externally?",
        a: "Never. Compiled SDK binaries run through static inspection inside your own private CI/build perimeter.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "smart-meters",
    path: "/solutions/smart-meters",
    name: "Smart-meters",
    eyebrow: "Solution · By Industry · Utilities & Energy Grids",
    visualType: "agility-provenance",
    h1: "Cryptographic Longevity & Field Assurance for 20-Year Smart Metering Infrastructure",
    seoTitle: "Smart-Meters PQC, CBOM & DLMS/Grid Security | QuantZen",
    seoDescription:
      "Audit utility smart-meter firmware, cellular/RF modem blobs, expiring field CA certs, and fixed signature buffers for 15 to 20 year AMI deployments.",
    lead: "Advanced Metering Infrastructure (AMI) and smart grid meters operate unattended for 15 to 20 years across utilities. QuantZen exposes weak cryptography, modem binary risks, and expiring CA certificates before tender delivery.",
    primaryCta: { label: "Review Utility AMI Readiness", to: "/contact" },
    secondaryCta: { label: "Read IoT CBOM Whitepaper", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    highlights: [
      { label: "AMI Lifespan", value: "15-20 Yr Horizons", detail: "Prepares meter builds deployed today past 2035 RSA/ECC cutoffs." },
      { label: "Modem Blobs", value: "Binary Inspection", detail: "Audits opaque cellular/NB-IoT/RF driver ELF binaries pre-tender." },
      { label: "Head-End Cloud", value: "AWS & Red Agent", detail: "Secures utility head-end APIs, cert rotation & TLS listeners." },
      { label: "LPWAN Fit", value: "Device Route Pilot", detail: "Evaluates gateway hybrid TLS & constrained RF MTU tradeoffs." },
    ],
    pipelineSteps: [
      { code: "01 · METER CODE", title: "Scan C/C++ Meter Firmware", detail: "Maps bootloader signing, key storage & symmetric modes locally" },
      { code: "02 · MODEM SDK", title: "Audit Cellular & RF Blobs", detail: "Finds legacy TLS stacks & 2028-expiring certs inside ODM drivers" },
      { code: "03 · BUFFER FIX", title: "Identify Fixed Sig Arrays", detail: "Flags truncation blockers & CWE-338 PRNGs pre-production" },
      { code: "04 · HEAD-END", title: "Verify Collector & Cloud", detail: "Secures data concentrators & AWS head-end brokers cleanly" },
    ],
    sections: [
      {
        title: "Avoid Massive RMA & On-Site Utility Dispatches",
        body: "Smart meters rarely receive physical hardware swaps mid-decade. Finding an expiring intermediate CA inside an ODM cellular driver before shipping 100,000 meters prevents crippling utility SLAs and field dispatches.",
      },
      {
        title: "Pair Gateway / Head-End PQC With Practical Constrained Meter Hygiene",
        body: "QuantZen helps AMI OEMs combine strong symmetric key hygiene and buffer-agile bootloaders in meters with hybrid PQC TLS termination on concentrators and cloud head-end servers.",
      },
    ],
    capabilitiesTable: [
      ["Meter Firmware AST (Built)", "C/C++ bootloader & protocol code", "Inventories factory keys, PRNGs & verification bounds"],
      ["Modem Blob Scan (Built)", "Offline ELF/driver binary inspection", "Catches opaque ODM crypto & expiring certs early"],
      ["Head-End APIs (Built)", "AWS + eBPF + 24/7 Red Agent", "Monitors utility collector & cloud broker TLS posture"],
      ["AMI Dossier (Built)", "CycloneDX 1.6 CBOM + SHA-256", "Supplies verifiable tender proof for utility buyers"],
      ["LPWAN / RF (Pilot Scope)", "Device Route v1 128B MTU sizing", "Scoped alongside utility & metering hardware pilots"],
    ],
    boundaryNote:
      "Firmware C/C++ AST, offline binary CBOM, head-end cloud/API monitoring, and tender CBOM packs run natively today; RF/MCU constrained sizing executes under partner pilots.",
    relatedLinks: [
      { label: "Whitepaper 002: Why IoT Manufacturers Need a CBOM", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
      { label: "Industrial IoT Cryptography Solutions", to: "/solutions/industrial-iot" },
      { label: "OT Security Solutions", to: "/solutions/ot-security" },
    ],
    faqs: [
      {
        q: "How can metering OEMs win utility tenders requiring EU CRA or PQC roadmaps?",
        a: "Attach signed CycloneDX 1.6 CBOMs and buffer-agility readiness reports generated per meter hardware revision and firmware release.",
      },
      {
        q: "Does QuantZen require modifying deployed smart meters over narrowband links immediately?",
        a: "No. QuantZen separates upcoming SKU hardware/bootloader readiness from head-end collector/concentrator hybrid PQC migration.",
      },
    ],
  },
  {
    group: "By Industry",
    slug: "software-it",
    path: "/solutions/software-it",
    name: "Software & IT",
    eyebrow: "Solution · By Industry · Enterprise SaaS & Platforms",
    visualType: "pqc-migration",
    h1: "End-to-End CBOM, Buffer Agility & Sandboxed PQC Migration for Software & Cloud Vendors",
    seoTitle: "Software & IT Cryptographic Agility | Enterprise SaaS | QuantZen",
    seoDescription:
      "Equip SaaS, platform, and IT teams to audit 6-language codebases, .jar/npm dependencies, live APIs, and AWS infrastructure, and test PQC diffs in bubblewrap.",
    lead: "Enterprise software vendors face growing buyer security questionnaires asking for cryptographic inventories and post-quantum transition dates. Deliver signed CycloneDX 1.6 CBOMs and test hybrid PQC updates cleanly without slowing releases.",
    primaryCta: { label: "Schedule Engineering Demo", to: "/contact" },
    secondaryCta: { label: "Try Free PQC Toolkit", to: "/tools" },
    highlights: [
      { label: "Polyglot Stacks", value: "6 Languages + Deps", detail: "Parses Java, Go, Python, JS/TS, Kotlin & C/C++ + lockfile call graphs." },
      { label: "Live + Static", value: "Full Stack Truth", detail: "Reconciles repository code against live eBPF libssl & AWS ALBs." },
      { label: "Developer Fixes", value: "Green Agent Diffs", detail: "Stages buffer fixes & OpenSSL 3.5+ PQC tests inside bubblewrap." },
      { label: "Buyer Proof", value: "SOC2 / CRA / 19 Packs", detail: "Exports clean CBOMs and SHA-256 receipts for enterprise prospects." },
    ],
    pipelineSteps: [
      { code: "01 · SCAN", title: "Parse Polyglot Repos & Lockfiles", detail: "Generates normalized CycloneDX 1.6 CBOMs in local CI pipelines" },
      { code: "02 · CLOUD", title: "Map AWS KMS, ALB & S3 Policy", detail: "Audits cloud infrastructure read-only alongside runtime eBPF" },
      { code: "03 · UPGRADE", title: "Stage Hybrid PQC Diffs", detail: "Green Agent tests buffer & TLS updates cleanly inside bubblewrap" },
      { code: "04 · PROVE", title: "Respond to Buyers Faster", detail: "Shares verifiable CBOM & compliance packs with zero IP leakage" },
    ],
    sections: [
      {
        title: "Unblock Enterprise Procurement Questionnaires With Verified CBOMs",
        body: "Banks, telecoms, and government buyers now demand software vendors disclose deprecated ciphers and PQC readiness. Providing signed CycloneDX 1.6 CBOMs accelerates security reviews immediately.",
      },
      {
        title: "Keep Product Velocity High With Automated Sandboxed Fixes",
        body: "From Node Buffer framing and Java ByteBuffers to Go crypto/tls and Python OpenSSL bindings, QuantZen catches migration blockers automatically and validates candidate patches before developer review.",
      },
    ],
    capabilitiesTable: [
      ["Polyglot AST & Lockfiles", "C/C++, Java, Kotlin, Go, Python, JS/TS", "Uncovers transitive dependency cryptography in minutes"],
      ["Cloud & API Discovery", "11 AWS services + 24/7 Red Agent", "Secures SaaS endpoints, buckets, RDS & gateways"],
      ["Live eBPF Correlation", "Kubernetes & Linux node libssl", "Confirms real microservice TLS cipher compliance"],
      ["Green Agent Auto-Fix", "bubblewrap + OpenSSL 3.5+ verification", "Delivers review-ready PRs with zero unverified edits"],
      ["24/7 Copilot Support", "Grounded PQC & coding guidance", "Empowers dev teams across distributed engineering pods"],
    ],
    boundaryNote:
      "All repository parsing, binary inspection, and patch simulations run privately inside your own CI/CD or cloud VPC without leaking proprietary code.",
    relatedLinks: [
      { label: "QuantZen CBOM & PQC Scanner", to: "/products/cbom-pqc-scanner" },
      { label: "QuantZen Green Agent Auto-Fix", to: "/products/green-agent-auto-fix" },
      { label: "QuantZenAI Copilot 24/7 support", to: "/products/quantzen-ai-copilot" },
    ],
    faqs: [
      {
        q: "Can SaaS vendors generate a separate CBOM per product or microservice?",
        a: "Yes. CycloneDX 1.6 CBOM exports scope per repository, container image, or release artifact automatically.",
      },
      {
        q: "Does QuantZen support hybrid cloud-native stacks running Kubernetes + AWS?",
        a: "Yes. Containers and opt-in eBPF probes integrate cleanly with Kubernetes alongside read-only AWS 11-service discovery.",
      },
    ],
  },
];

export const ALL_CATALOG_SOLUTIONS = [...USE_CASE_SOLUTIONS, ...INDUSTRY_SOLUTIONS];

export const SOLUTION_CATALOG_BY_SLUG = Object.fromEntries(
  ALL_CATALOG_SOLUTIONS.map((s) => [s.slug, s])
);
