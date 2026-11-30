export const PRODUCTS_LIST = [
  {
    number: "01",
    slug: "cbom-pqc-scanner",
    path: "/products/cbom-pqc-scanner",
    menuGroup: "verify",
    name: "QuantZen CBOM & PQC Scanner",
    shortDesc: "6-language AST, compiled binaries & CycloneDX 1.6 CBOM",
    eyebrow: "Verify · Discovery Engine 01",
    visualType: "cbom-scanner",
    seoTitle: "QuantZen CBOM & PQC Scanner | CycloneDX 1.6 & 6-Lang AST",
    seoDescription:
      "Generate CycloneDX 1.6 Cryptographic Bills of Materials across 6 programming languages and offline binaries inside your private or air-gapped perimeter.",
    headline: "Deep Multi-Language AST & Binary CycloneDX 1.6 Discovery",
    lead: "Scan C/C++, Java, Kotlin, Go, Python, and JS/TS source code alongside offline compiled binaries (.jar, .war, .class, .so, .dll, .exe, ELF) to generate normalized CycloneDX 1.6 CBOMs inside your own perimeter.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Request a CBOM Demo", to: "/contact" },
    secondaryCta: { label: "Try Sample CBOM Explorer", to: "/tools/cbom-explorer" },
    highlights: [
      { label: "Source AST", value: "6 Languages", detail: "Tree-sitter parsing across C/C++, Java, Kotlin, Go, Python, and JS/TS plus lockfiles." },
      { label: "Offline Binaries", value: ".jar / .so / ELF", detail: "Inspects compiled third-party artifacts, OEM drivers, and SDKs without source access." },
      { label: "Output Standard", value: "CycloneDX 1.6", detail: "Normalized CBOM JSON covering algorithms, OIDs, key sizes, and PQC readiness." },
      { label: "Privacy Model", value: "Zero Egress", detail: "Runs inside private VPCs, CI/CD runners, or fully air-gapped networks." },
    ],
    pipelineSteps: [
      { code: "01 · PARSE", title: "Tree-sitter AST & Lockfiles", detail: "Inspects source trees, transitive dependencies & call graphs" },
      { code: "02 · INSPECT", title: "Static Binary Extraction", detail: "Extracts cipher constants, ASN.1 OIDs & certs from ELF/.so/.jar" },
      { code: "03 · CLASSIFY", title: "PQC & Shor/Grover Risk", detail: "Tags RSA/ECC/MD5/SHA-1 assets by NIST PQC replacement path" },
      { code: "04 · EXPORT", title: "CycloneDX 1.6 CBOM", detail: "Publishes machine-readable JSON for tools & compliance vaults" },
    ],
    sections: [
      {
        title: "Eliminate Regex Blind Spots Across Source and Binary Supply Chains",
        body: "Simple keyword greps drown security engineers in false positives while missing cryptography compiled inside closed-source payment plugins, SDKs, or IoT blobs. QuantZen pairs Tree-sitter syntactic parsing across six languages with binary symbol and OID inspection so every algorithm, curve, mode, and certificate enters one unified inventory.",
      },
      {
        title: "Built for Air-Gapped Perimeters and Continuous CI Gates",
        body: "Deploy QuantZen CBOM & PQC Scanner inside CI/CD pipelines or isolated banking environments without uploading proprietary repositories or firmware outside your perimeter. Attach normalized CycloneDX 1.6 CBOM artifacts automatically to every build release.",
      },
    ],
    capabilitiesTable: [
      ["Tree-sitter 6-Lang AST", "C, C++, Java, Kotlin, Go, Python, JS/TS", "Exact file/line call-site lineage and key-size tracking"],
      ["JS/TS & Lockfile Graph", "npm / Maven / Gradle / Go modules", "Surfaces transitive dependency cryptographic packages"],
      ["Compiled Binary Scanner", ".jar, .war, .class, .so, .dll, .exe, ELF", "Audits prebuilt vendor SDKs and static crypto symbols offline"],
      ["NIST Deprecation Tagging", "RSA, ECC, DH, DSA, MD5, SHA-1, 3DES", "Maps findings to NIST FIPS 203/204/205 and IR 8547 rules"],
      ["CycloneDX 1.6 Output", "Signed machine-readable JSON", "Feeds /cbom/agility, Control Plane & Audit Vault directly"],
    ],
    boundaryNote:
      "Runs strictly read-only inside customer-controlled infrastructure. Producing a CycloneDX 1.6 CBOM creates deterministic engineering evidence; formal third-party statutory certification remains issued by accredited assessors.",
    faqs: [
      {
        q: "Does the scanner work without outbound internet access?",
        a: "Yes. Source AST parsing, offline binary scanning, and CycloneDX 1.6 CBOM export execute completely offline in air-gapped environments.",
      },
      {
        q: "How is this different from a standard SBOM generator?",
        a: "An SBOM only names libraries and versions. QuantZen inspects which specific algorithms, key sizes, cipher modes, fixed buffers, and certificates are invoked inside both code and binaries.",
      },
    ],
    relatedSlugs: [
      "crypto-agility-key-provenance",
      "live-wire-ebpf-probe",
      "cloud-cryptographic-discovery",
    ],
  },
  {
    number: "02",
    slug: "crypto-agility-key-provenance",
    path: "/products/crypto-agility-key-provenance",
    menuGroup: "verify",
    name: "QuantZen Crypto-Agility & Key Provenance",
    shortDesc: "Fixed-buffer friction (/cbom/agility), CWE-338 & custody lineage",
    eyebrow: "Verify · Agility Engine 02",
    visualType: "agility-provenance",
    seoTitle: "QuantZen Crypto-Agility & Key Provenance | /cbom/agility",
    seoDescription:
      "Detect fixed-size byte buffers that overflow under NIST PQC keys (/cbom/agility), classify private-key custody (/cbom/provenance), and catch weak CWE-338 PRNGs.",
    headline: "Catch Fixed-Buffer Blockers, Hardcoded Keys & Weak PRNGs Before PQC Rollout",
    lead: "NIST ML-KEM and ML-DSA artifacts are 10x to 50x larger than ECC P-256. QuantZen locates every fixed memory buffer (/cbom/agility), secret storage boundary (/cbom/provenance), and weak random generator (CWE-338) without printing raw keys.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Schedule Agility Review", to: "/contact" },
    secondaryCta: { label: "Test PQC Buffer Sizing", to: "/tools/pqc-algorithm-comparator" },
    highlights: [
      { label: "Buffer Audit", value: "/cbom/agility", detail: "Flags char[], uint8_t[], ByteBuffer, and Buffer.alloc smaller than PQC byte bounds." },
      { label: "Key Custody", value: "/cbom/provenance", detail: "Distinguishes hardcoded secrets and disk PEM files from KMS/HSM storage." },
      { label: "Entropy Checks", value: "CWE-338 PRNG", detail: "Flags rand(), Math.random(), and non-constant-time equality comparisons." },
      { label: "Secret Safety", value: "Zero Key Prints", detail: "Redacts and hashes custody paths; never logs raw credentials or private keys." },
    ],
    pipelineSteps: [
      { code: "01 · ALLOC", title: "Scan Fixed Buffer Sizes", detail: "Locates 32B/64B/128B/256B arrays bound to keys & signatures" },
      { code: "02 · CUSTODY", title: "Trace Key Provenance", detail: "Classifies code, env, PEM disk vs. hardware HSM & Cloud KMS" },
      { code: "03 · ENTROPY", title: "Detect CWE-338 & Timing", detail: "Flags weak PRNGs and non-constant-time comparison paths" },
      { code: "04 · SCORE", title: "Friction Priority Queue", detail: "Ranks files ready for hybrid rollout vs. refactoring first" },
    ],
    sections: [
      {
        title: "Why Naive PQC Upgrades Crash Legacy Codebases",
        body: "Replacing a 64-byte ECDSA P-256 signature with a 3,309-byte ML-DSA-65 signature or 1,184-byte ML-KEM-768 public key immediately overflows hardcoded structs in C/C++, throws BufferOverflowException in Java ByteBuffers, and truncates packets across constrained network links.",
      },
      {
        title: "Provable Key Residency Without Secret Leakage",
        body: "QuantZen's provenance engine traces key origin across configuration files, source constants, PEM files, and KMS/HSM APIs. Finding reports identify exact structural custody risks while strictly withholding secret bytes.",
      },
    ],
    capabilitiesTable: [
      ["C/C++ Stack & Structs", "char key[64], uint8_t sig[128]", "Prevents silent truncation or stack corruption on ML-DSA/ML-KEM"],
      ["JVM & Node Framing", "ByteBuffer & Buffer.alloc bounds", "Detects fixed framing limits across payment and API codecs"],
      ["Secret Provenance", "HARDCODED vs. PKCS#11/KMS", "Pinpoints exposed private keys on disk or inside source headers"],
      ["CWE-338 Weak Randomness", "rand(), Random(), weak IVs", "Stops predictable key/nonce seeds before crypto upgrades"],
      ["Constant-Time Checks", "Timing side-channel anti-patterns", "Highlights non-constant-time secret comparisons in auth code"],
    ],
    boundaryNote:
      "Built and tested in software across all 6 AST languages today. Constrained RTOS/MCU Device Route buffer profiling for ARM Cortex-M and RISC-V ships as a partner-scoped OEM extension.",
    faqs: [
      {
        q: "Does /cbom/provenance store or display discovered private keys?",
        a: "No. QuantZen classifies structural custody markers (such as hardcoded constant vs. KMS ARN) and redacts raw secret values before generating reports.",
      },
      {
        q: "Can we integrate /cbom/agility checks into CI pull requests?",
        a: "Yes. Teams run agility scoring directly inside CI gates to prevent new fixed-size cryptographic buffers from entering main branches.",
      },
    ],
    relatedSlugs: [
      "cbom-pqc-scanner",
      "green-agent-auto-fix",
      "pqc-migration-verification",
    ],
  },
  {
    number: "03",
    slug: "pqc-migration-verification",
    path: "/products/pqc-migration-verification",
    menuGroup: "route",
    name: "QuantZen PQC Migration & Verification Engine",
    shortDesc: "bubblewrap /code-simulate & OpenSSL 3.5+ ML-KEM / ML-DSA roundtrips",
    eyebrow: "Route · Migration Engine 03",
    visualType: "pqc-migration",
    seoTitle: "QuantZen PQC Migration & Verification Engine | bubblewrap Sandbox",
    seoDescription:
      "Stage and verify hybrid X25519+ML-KEM-768, ML-DSA-65, and SLH-DSA migrations inside fail-closed bubblewrap sandboxes with OpenSSL 3.5+ self-tests.",
    headline: "Fail-Closed Sandboxed PQC Migration Verified With OpenSSL 3.5+",
    lead: "Test hybrid X25519+ML-KEM-768, ML-DSA-65, and SLH-DSA upgrades inside unprivileged bubblewrap sandboxes (/code-simulate) with live OpenSSL 3.5+ roundtrip verification before any engineer merges a diff.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Scope a Migration Pilot", to: "/contact" },
    secondaryCta: { label: "Check NIST FIPS Standards", to: "/tools/nist-pqc-reference" },
    highlights: [
      { label: "NIST Standards", value: "FIPS 203/204/205", detail: "Supports ML-KEM, ML-DSA, SLH-DSA, and classical+PQC hybrid modes." },
      { label: "Fail-Closed Sandbox", value: "bubblewrap", detail: "Executes /code-simulate builds with --unshare-net isolation." },
      { label: "Crypto Interop", value: "OpenSSL 3.5+", detail: "Runs real keygen, encaps/decaps, and sign/verify roundtrip self-tests." },
      { label: "Merge Safety", value: "Human-Approved", detail: "Zero autonomous production writes; requires engineer sign-off." },
    ],
    pipelineSteps: [
      { code: "01 · SELECT", title: "Target Hybrid or Pure PQC", detail: "Maps vulnerable call site to NIST FIPS 203/204/205 policy" },
      { code: "02 · ISOLATE", title: "Mount bubblewrap Sandbox", detail: "Spins unprivileged network-isolated --unshare-net workspace" },
      { code: "03 · VERIFY", title: "OpenSSL 3.5+ Roundtrips", detail: "Runs keygen, handshake, and signature regression suites" },
      { code: "04 · ATTEST", title: "Emit Signed Diff Receipt", detail: "Hashes verified test results to SHA-256 chain for PR review" },
    ],
    sections: [
      {
        title: "Hybrid Transitions Without Breaking External Partners",
        body: "By staging hybrid schemes like X25519+ML-KEM-768, organizations neutralize Harvest Now, Decrypt Later capture risk immediately while maintaining backward compatibility with classical clients during multi-year industry rollouts.",
      },
      {
        title: "Zero Production Risk Through Fail-Closed Execution",
        body: "Every candidate patch compiles and runs against isolated regression suites inside Linux bubblewrap namespaces. Any failed test or bounds assertion automatically blocks the diff before code review.",
      },
    ],
    capabilitiesTable: [
      ["ML-KEM (FIPS 203)", "ML-KEM-512/768/1024 & Hybrids", "TLS key establishment and API transport protection"],
      ["ML-DSA (FIPS 204)", "ML-DSA-44/65/87 & Composite", "Payload integrity, X.509 issuance & code signing"],
      ["SLH-DSA (FIPS 205)", "Stateless hash-based signatures", "Conservative long-lived trust anchors & bootloaders"],
      ["/code-simulate", "Fail-closed bubblewrap sandbox", "Blocks unsafe diffs before human code review"],
      ["OpenSSL 3.5+ Self-Test", "Live PQC provider roundtrips", "Confirms real library interop instead of mock checks"],
    ],
    boundaryNote:
      "QuantZen verifies software-level hybrid and NIST-standardized PQC upgrades inside sandboxes. Hardware FIPS 140-3 module validation remains scoped to certified customer hardware.",
    faqs: [
      {
        q: "Can /code-simulate break our production services during evaluation?",
        a: "No. Every simulation mounts source read-only or in isolated temporary namespaces (--unshare-net) and leaves production systems untouched.",
      },
      {
        q: "Does QuantZen support classical+PQC hybrid modes recommended by EU/BSI/UK regulators?",
        a: "Yes. Hybrid configurations pairing X25519 with ML-KEM-768 and dual-signature transitions are first-class migration targets.",
      },
    ],
    relatedSlugs: [
      "green-agent-auto-fix",
      "crypto-agility-key-provenance",
      "qiskit-simulation-attack-lab",
    ],
  },
  {
    number: "04",
    slug: "live-wire-ebpf-probe",
    path: "/products/live-wire-ebpf-probe",
    menuGroup: "verify",
    name: "QuantZen Live Wire eBPF Probe",
    shortDesc: "Opt-in read-only Linux BCC libssl runtime TLS correlation",
    eyebrow: "Verify · Runtime Telemetry 04",
    visualType: "ebpf-probe",
    seoTitle: "QuantZen Live Wire eBPF Probe | Runtime libssl Telemetry",
    seoDescription:
      "Correlate static CycloneDX CBOM inventories against real negotiated TLS ciphers in Linux runtime processes using QuantZen's opt-in read-only eBPF libssl probe.",
    headline: "Detect Build-vs-Runtime Cryptographic Drift With Read-Only eBPF Probing",
    lead: "Static config files often claim TLS 1.3 while production services still negotiate TLS 1.2 RSA fallback ciphers under partner load. Attach QuantZen's opt-in read-only Linux BCC uprobe on libssl to verify live wire truth.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Evaluate eBPF Wire Probe", to: "/contact" },
    secondaryCta: { label: "Inspect Deployment Options", to: "/deployment" },
    highlights: [
      { label: "Probe Type", value: "Linux BCC uprobe", detail: "Hooks user-space libssl handshakes strictly read-only without inline proxies." },
      { label: "Zero MiTM", value: "No Decryption", detail: "Observes negotiated cipher suite & protocol metadata without capturing payloads." },
      { label: "Drift Engine", value: "Static vs. Wire", detail: "Reconciles runtime cipher telemetry directly against source/binary CBOMs." },
      { label: "Deployment", value: "Opt-In & Daemon", detail: "Runs safely across Kubernetes worker nodes and Linux app servers." },
    ],
    pipelineSteps: [
      { code: "01 · ATTACH", title: "Opt-In libssl Uprobe", detail: "Safely attaches read-only BCC user-space probe in Linux hosts" },
      { code: "02 · CAPTURE", title: "Inspect Handshake Metadata", detail: "Logs TLS version, cipher suite, and key-exchange group names" },
      { code: "03 · CORRELATE", title: "Diff Static CBOM vs. Live", detail: "Exposes unconfigured services or downgraded partner ciphers" },
      { code: "04 · ALERT", title: "Verify Hybrid Rollout", detail: "Confirms X25519+ML-KEM-768 negotiation across real traffic" },
    ],
    sections: [
      {
        title: "Verify What Your Services Actually Negotiate in Production",
        body: "Container images frequently carry sidecars, legacy OpenSSL builds, or overridden environment flags that silently negotiate deprecated suites. The eBPF Wire Probe observes real handshakes straight from kernel/user-space hooks without terminating TLS or proxying traffic.",
      },
      {
        title: "Prove Hybrid Post-Quantum Rollout Success Live",
        body: "Once teams enable hybrid ML-KEM key exchange on gateways or microservices, the Live Wire Probe confirms percentage of live connections completing quantum-safe negotiation versus classical fallback clients.",
      },
    ],
    capabilitiesTable: [
      ["BCC libssl Uprobe", "Linux user-space SSL/TLS libraries", "Zero inline latency impact and zero proxy certificates needed"],
      ["Cipher Drift Alerting", "TLS 1.0/1.1/1.2 fallback detection", "Flags endpoints quietly falling back to RSA key exchange"],
      ["Hybrid PQC Telemetry", "X25519MLKEM768 & classical tracking", "Measures actual fleet transition progress on live links"],
      ["Shadow Binary Detection", "Unmapped local daemon calls", "Uncovers processes missing from CI repository scans"],
      ["Privacy-Preserving", "Metadata only (no HTTP/SQL payload)", "Preserves regulated customer traffic confidentiality"],
    ],
    boundaryNote:
      "The Live Wire eBPF Probe is strictly opt-in and targets Linux hosts running supported OpenSSL/libssl user-space processes inside authorized nodes.",
    faqs: [
      {
        q: "Does the eBPF probe intercept or store sensitive customer payload data?",
        a: "No. It extracts negotiated TLS handshake metadata (protocol version, cipher suite, group negotiation, process ID) and does not inspect or store application payloads.",
      },
      {
        q: "Can we deploy it without restarting our core applications?",
        a: "Yes. Read-only eBPF uprobes attach dynamically to running Linux user-space processes without application restarts or proxy re-routing.",
      },
    ],
    relatedSlugs: [
      "cbom-pqc-scanner",
      "autonomous-red-agent",
      "unified-ciso-control-plane",
    ],
  },
  {
    number: "05",
    slug: "qiskit-simulation-attack-lab",
    path: "/products/qiskit-simulation-attack-lab",
    menuGroup: "route",
    name: "QuantZen Qiskit simulation Attack Lab",
    shortDesc: "IBM Qiskit StatevectorSampler Shor/Grover circuits & Gidney-Ekera CRQC model",
    eyebrow: "Route · Quantum Risk Lab 05",
    visualType: "qiskit-lab",
    seoTitle: "QuantZen Qiskit Simulation Attack Lab | Shor, Grover & Gidney-Ekera",
    seoDescription:
      "Execute real IBM Qiskit StatevectorSampler Shor and Grover quantum circuits alongside Gidney-Ekera fault-tolerant CRQC resource modeling inside QuantZen.",
    headline: "Evidence-Based Quantum Circuit Execution & Gidney-Ekera Resource Modeling",
    lead: "Replace fear-based Q-Day speculation with deterministic quantum risk engineering. Run real IBM Qiskit StatevectorSampler Shor and Grover attack circuits paired with Gidney-Ekera (2021) logical qubit estimates for clear migration prioritization.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Explore Attack Lab Briefing", to: "/contact" },
    secondaryCta: { label: "Review PQC Urgency Timelines", to: "/whynow" },
    highlights: [
      { label: "Quantum SDK", value: "IBM Qiskit", detail: "Executes real StatevectorSampler Shor period-finding and Grover search circuits." },
      { label: "Resource Model", value: "Gidney-Ekera", detail: "Models logical & physical qubit counts and runtime footprints for RSA/ECC." },
      { label: "Grover Impact", value: "AES / SHA Margins", detail: "Models quadratic speedup impacts across AES-128 vs. AES-256 assets." },
      { label: "Zero Hype", value: "Fact-Anchored", detail: "Separates scientific CRQC estimates from fixed 2026-2031 compliance gates." },
    ],
    pipelineSteps: [
      { code: "01 · BUILD", title: "Construct Qiskit Circuits", detail: "Assembles Shor order-finding and Grover oracle circuits in Qiskit" },
      { code: "02 · SAMPLE", title: "StatevectorSampler Execution", detail: "Simulates quantum state collapse and interference probabilities locally" },
      { code: "03 · ESTIMATE", title: "Gidney-Ekera Scaling", detail: "Calculates fault-tolerant qubit & Toffoli budgets per RSA/ECC bit length" },
      { code: "04 · RANK", title: "Anchor HNDL Priorities", detail: "Combines Mosca shelf-life math with fixed regulatory mandates" },
    ],
    sections: [
      {
        title: "Real Quantum Circuit Education & Engineering Rigor",
        body: "Enterprise boards need clarity on why RSA-2048 and 256-bit ECC fail differently from AES-128. The Qiskit Simulation Attack Lab demonstrates Shor's exponential period-finding advantage alongside Grover's quadratic search impact right inside an inspectable lab environment.",
      },
      {
        title: "Prioritization Without Fabricated Countdown Clocks",
        body: "QuantZen refuses unscientific 'Q-Day countdown' widgets. Instead, the Attack Lab separates fault-tolerant CRQC hardware physics (Gidney & Ekera, 2021) from legally binding compliance deadlines such as CNSA 2.0 (2027), India DPDP (May 2027), and EU CRA (Dec 2027).",
      },
    ],
    capabilitiesTable: [
      ["Shor Circuit Simulator", "IBM Qiskit StatevectorSampler", "Demonstrates quantum period finding and public-key fragility"],
      ["Grover Oracle Model", "Amplitude amplification circuits", "Evaluates symmetric key & hash preimage margins (AES-128 vs 256)"],
      ["Gidney-Ekera Estimator", "Logical/physical qubit resource math", "Models RSA-1024/2048/4096 & ECC fault-tolerant attack scale"],
      ["Mosca HNDL Scorer", "Shelf-life + migration vs. horizon", "Ranks long-lived banking, health & defense traffic first"],
      ["CISO Risk Briefs", "Fact-checked board reporting", "Equips executives with scientific assumptions and citations"],
    ],
    boundaryNote:
      "Runs on classical quantum-circuit simulators (IBM Qiskit StatevectorSampler) for deterministic modeling and education; does not forecast a guaranteed calendar year for CRQC arrival.",
    faqs: [
      {
        q: "Does the Attack Lab predict an exact year when RSA-2048 will break?",
        a: "No. QuantZen pairs scientific resource estimates (Gidney-Ekera 2021) with Mosca risk windows and concrete regulatory compliance deadlines.",
      },
      {
        q: "Does this lab require cloud access to external quantum processors?",
        a: "No. Circuits execute locally inside Qiskit StatevectorSampler so air-gapped teams can model risk without outbound traffic.",
      },
    ],
    relatedSlugs: [
      "unified-ciso-control-plane",
      "pqc-migration-verification",
      "regulatory-compliance-audit-vault",
    ],
  },
  {
    number: "06",
    slug: "cloud-cryptographic-discovery",
    path: "/products/cloud-cryptographic-discovery",
    menuGroup: "verify",
    name: "QuantZen AWS/GCP/Azure Cryptographic Discovery",
    shortDesc: "Read-only 11 AWS service adapters + multi-cloud manifest intake",
    eyebrow: "Verify · Cloud Discovery 06",
    visualType: "cloud-discovery",
    seoTitle: "QuantZen AWS/GCP/Azure Cryptographic Discovery | Cloud CBOM",
    seoDescription:
      "Read-only cryptographic posture discovery across 11 AWS services (strictly never calling get_secret_value) plus structured offline manifest intake for GCP & Azure.",
    headline: "Read-Only Multi-Cloud Cryptographic Visibility With Zero Secret Extraction",
    lead: "Inventory keys, certificates, TLS listener policies, and storage encryption across 11 AWS services strictly read-only, alongside structured Infrastructure-as-Code and manifest intake for Google Cloud (GCP) and Microsoft Azure estates.",
    statusBadge: "AWS Built · Multi-Cloud Intake",
    primaryCta: { label: "Audit Your Cloud Estate", to: "/contact" },
    secondaryCta: { label: "Inspect Sample CBOM", to: "/tools/cbom-explorer" },
    highlights: [
      { label: "AWS Native Live", value: "11 Services", detail: "KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets metadata." },
      { label: "GCP & Azure Scope", value: "IaC / Manifest Intake", detail: "Evaluates Terraform, Cloud KMS, Azure Key Vault, and App Gateway configs locally." },
      { label: "Zero Secret Read", value: "Metadata Only", detail: "Strictly never calls secretsmanager:GetSecretValue or decrypts payloads." },
      { label: "EC2 / EBS PQC Sim", value: "Workload Check", detail: "Simulates EBS volume & EC2/ALB endpoint migration readiness safely." },
    ],
    pipelineSteps: [
      { code: "01 · AUTH", title: "Scoped Read-Only IAM", detail: "Validates least-privilege Describe/List policy with zero secret read perms" },
      { code: "02 · AUDIT AWS", title: "11-Service Metadata Scan", detail: "Maps KMS keys, ACM certs, CloudHSM clusters, ALB policies & S3/RDS enc" },
      { code: "03 · INGEST CLOUD", title: "GCP & Azure Config Intake", detail: "Parses Terraform/HCL, Azure Key Vault & GCP KMS JSON exports cleanly" },
      { code: "04 · MERGE CBOM", title: "Cloud-to-Code Correlation", detail: "Links ALB endpoints & KMS Key ARNs directly to source & binary findings" },
    ],
    sections: [
      {
        title: "Deep AWS 11-Service Discovery Built With Least-Privilege Guardrails",
        body: "Live AWS adapters inspect KMS key specs and rotation state, ACM certificate expiration and key sizes, ACM-PCA private hierarchies, CloudHSM clusters, ELB/ALB TLS security policies, EC2/EBS, S3, RDS, Lambda environment refs, IAM policies, and Secrets Manager metadata without ever pulling secret values.",
      },
      {
        title: "Honest Multi-Cloud Support for GCP and Azure Environments",
        body: "In mixed-cloud organizations, QuantZen maps AWS live read-only telemetry alongside offline Terraform/Infrastructure-as-Code, GCP Cloud KMS, and Azure Key Vault configuration exports into one unified CycloneDX 1.6 CBOM, with direct GCP/Azure API adapters scoped for partner expansion.",
      },
    ],
    capabilitiesTable: [
      ["AWS Live Read-Only (Built)", "11 AWS services (KMS, ACM, CloudHSM, ALB...)", "Immediate live metadata CBOM + EBS/EC2 PQC simulation"],
      ["Secret Protection Lock", "Deny GetSecretValue & Decrypt calls", "Guarantees credentials and payloads never leave cloud KMS"],
      ["GCP KMS & Cloud Armor", "Terraform / gcloud config export intake", "Maps asymmetric signing keys and load-balancer TLS profiles"],
      ["Azure Key Vault & AppGW", "ARM / Bicep / Terraform manifest intake", "Inventories RSA/EC key vaults and gateway cipher policies"],
      ["PQC Policy Prioritization", "ELB/ALB policy & ACM-PCA upgrades", "Highlights 2026-2030 cloud TLS & certificate rotation gaps"],
    ],
    boundaryNote:
      "Live API adapters are currently built and tested for 11 AWS services (strictly metadata read-only). Google Cloud (GCP) and Microsoft Azure environments are audited via local Terraform/IaC and exported config intake or partner-scoped connector engagements.",
    faqs: [
      {
        q: "Does QuantZen require AWS write permissions or GetSecretValue access?",
        a: "Never. QuantZen enforces strictly read-only Describe/List IAM permissions and explicitly excludes secret retrieval calls.",
      },
      {
        q: "Can hybrid AWS + GCP/Azure teams generate a single CBOM?",
        a: "Yes. Live AWS scan metadata merges seamlessly with local Terraform, GCP KMS, and Azure Key Vault configuration exports into one CycloneDX 1.6 CBOM.",
      },
    ],
    relatedSlugs: [
      "hardware-hsm-server-security",
      "cbom-pqc-scanner",
      "unified-ciso-control-plane",
    ],
  },
  {
    number: "07",
    slug: "hardware-hsm-server-security",
    path: "/products/hardware-hsm-server-security",
    menuGroup: "route",
    name: "QuantZen Hardware & HSM Server Security",
    shortDesc: "CloudHSM/KMS audit, PKCS#11 intake, ELF firmware & chip advisory",
    eyebrow: "Route · Hardware & HSM 07",
    visualType: "hardware-hsm",
    seoTitle: "QuantZen Hardware & HSM Server Security | HSM, Firmware & OEM",
    seoDescription:
      "Audit CloudHSM/KMS custody, C/C++ firmware and ELF binaries today, alongside offline PKCS#11 HSM intake, Device Route MCU sizing, and semiconductor co-design.",
    headline: "Bridge HSM Key Custody, Connected Firmware & Next-Gen Silicon Readiness",
    lead: "Audit AWS CloudHSM/KMS metadata and C/C++ + ELF device firmware today, pair offline on-premises PKCS#11 HSM manifests cleanly, and engage partner-scoped Device Route MCU/chip profiling.",
    statusBadge: "Built (CloudHSM/ELF) · Pilot (OEM Silicon)",
    primaryCta: { label: "Scope Hardware / HSM Review", to: "/contact" },
    secondaryCta: { label: "Read IoT CBOM Whitepaper", to: "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" },
    highlights: [
      { label: "CloudHSM & KMS", value: "Built Live Audit", detail: "Inspects AWS CloudHSM cluster state and KMS key algorithm metadata." },
      { label: "Firmware & Drivers", value: "C/C++ & ELF", detail: "Finds fixed signature buffers, weak PRNGs & hidden OIDs inside device binaries." },
      { label: "On-Prem HSM", value: "PKCS#11 Intake", detail: "Ingests exported Thales/Entrust/Utimaco PKCS#11 slot manifests offline." },
      { label: "OEM Chip Sizing", value: "Device Route Pilot", detail: "RAM/flash budgets, 128B IEEE 802.15.4 MTU & 5-stage silicon co-design." },
    ],
    pipelineSteps: [
      { code: "01 · HSM", title: "HSM & KMS Custody Audit", detail: "Maps AWS CloudHSM live & ingests on-prem PKCS#11 token manifests" },
      { code: "02 · FIRMWARE", title: "C/C++ AST & ELF Scan", detail: "Detects bootloader buffers & ODM binary blobs in local runners" },
      { code: "03 · SIZE", title: "Constrained Device Route", detail: "Partner pilot: evaluates Cortex-M/RISC-V RAM, flash & 128B MTU fit" },
      { code: "04 · SILICON", title: "5-Stage Silicon Advisory", detail: "Chip Concept, Security Arch, RTL/IP Guidance, V&V & Silicon Readiness" },
    ],
    sections: [
      {
        title: "HSM Firmware Capabilities & Key Residency Ground Truth",
        body: "Upgrading enterprise applications to ML-KEM or ML-DSA fails if hardware security modules backing root CAs or payment PIN verification lack supported PQC firmware. QuantZen maps HSM/KMS dependencies cleanly against code references without extracting keys.",
      },
      {
        title: "Transparent Separation of Built Software vs. Hardware Pilots",
        body: "Static C/C++ firmware AST, compiled ELF inspection, CWE-338 entropy detection, and AWS CloudHSM discovery are built today. Deep RTOS memory/128-byte MTU sizing (Device Route v1), NIST SP 800-90B entropy validation, and semiconductor co-design run strictly via scoped OEM pilots.",
      },
    ],
    capabilitiesTable: [
      ["AWS CloudHSM / KMS (Built)", "Live metadata & custody classification", "Inventories cluster key specs & migration waves safely"],
      ["On-Prem HSMs (Offline Intake)", "PKCS#11 slot/mechanism manifest parser", "Audits HSM firmware mechanism tables offline without PINs"],
      ["Firmware & ELF (Built)", "C/C++ AST + ELF / .so binary scanner", "Uncovers fixed 64B OTA buffers & ODM crypto blobs"],
      ["Device Route v1 (Pilot Scope)", "ARM Cortex-M, RISC-V & 128B MTU model", "Scoped with OEM hardware partners for constrained targets"],
      ["Silicon Co-Design (Advisory)", "5-Stage Semiconductor Advisory", "Guides chip blueprints, TRNGs, and PQC hardware acceleration"],
    ],
    boundaryNote:
      "C/C++ AST, offline ELF binary inspection, and AWS CloudHSM metadata adapters are implemented today. On-premises PKCS#11 HSM manifests run via offline intake, and RTOS/silicon Device Route profiling executes under partner-scoped pilots.",
    faqs: [
      {
        q: "Does QuantZen require physical PINs or access to private keys inside our HSM?",
        a: "No. QuantZen never requests HSM PINs or private key extraction. It analyzes algorithm metadata, mechanism support, and software PKCS#11 calls.",
      },
      {
        q: "How do IoT and semiconductor OEMs evaluate Device Route v1?",
        a: "Start with QuantZen's built-in C/C++ and ELF firmware CBOM scan, then scope an engineering pilot for MCU RAM/flash and 128B MTU profiling.",
      },
    ],
    relatedSlugs: [
      "cloud-cryptographic-discovery",
      "crypto-agility-key-provenance",
      "regulatory-compliance-audit-vault",
    ],
  },
  {
    number: "08",
    slug: "regulatory-compliance-audit-vault",
    path: "/products/regulatory-compliance-audit-vault",
    menuGroup: "prove",
    name: "QuantZen Regulatory Compliance & Audit Vault",
    shortDesc: "19-framework catalog, active packs & SHA-256 hash-chained ledger",
    eyebrow: "Prove · Audit Vault 08",
    visualType: "audit-vault",
    seoTitle: "QuantZen Regulatory Compliance & Audit Vault | SHA-256 Chain",
    seoDescription:
      "Map cryptographic findings across QuantZen's 19-framework catalog (NIST FIPS, RBI Q-SAFE, DPDP May 2027, EU CRA Dec 2027, CNSA 2.0) in a SHA-256 hash-chained vault.",
    headline: "19-Framework Compliance Mapping Backed by a Tamper-Evident SHA-256 Audit Vault",
    lead: "Turn raw CBOMs, sandbox tests, and Red Agent findings into cryptographically linked auditor evidence across 19 global frameworks with active packs for NIST PQC FIPS, RBI IT Governance, UAE Encryption Policy, and NSA CNSA 2.0.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "See Sample Audit Packs", to: "/contact" },
    secondaryCta: { label: "Explore Compliance Deadlines", to: "/whynow" },
    highlights: [
      { label: "Framework Catalog", value: "19 Frameworks", detail: "Covers NIST, RBI, DPDP Rules, SEBI, EU CRA, UK NCSC, DORA, PCI-DSS & CNSA 2.0." },
      { label: "Active Policy Packs", value: "Deterministic Rules", detail: "Automated packs for NIST PQC FIPS, RBI IT Gov, UAE Encryption & CNSA 2.0." },
      { label: "Audit Integrity", value: "SHA-256 Chained", detail: "Every scan, human approval, skip & sandbox test links to prior block hash." },
      { label: "Secret Protection", value: "Zero Key Leakage", detail: "Signed evidence proves compliance without exposing sensitive secrets." },
    ],
    pipelineSteps: [
      { code: "01 · MAP", title: "Cross-Walk 19 Frameworks", detail: "Matches CBOM & agility checks against regional compliance controls" },
      { code: "02 · HASH", title: "Chain SHA-256 Event Log", detail: "Binds H_i = SHA-256(H_{i-1} || event) across every workflow step" },
      { code: "03 · VERIFY", title: "Attach Sandbox Proof", detail: "Links OpenSSL 3.5+ pass receipts and Red Agent test logs" },
      { code: "04 · EXPORT", title: "Generate Examiner Dossier", detail: "Delivers human-readable + CycloneDX audit packages in minutes" },
    ],
    sections: [
      {
        title: "Replace Annual Screenshot Chasing With Continuous Cryptographic Proof",
        body: "Auditors and bank examiners ask for dated proof showing what cryptography existed, who approved remediations, and whether testing passed before production changes. QuantZen records every step automatically in a sequential SHA-256 hash chain.",
      },
      {
        title: "Aligned to India, US, EU/UK & Middle East Regulatory Calendars",
        body: "Map findings simultaneously to India DPDP Rules (May 13, 2027), RBI Q-SAFE & IT Governance, NSA CNSA 2.0 (Jan 2027), EU Cyber Resilience Act (Dec 11, 2027), UK NCSC milestones, and UAE National Encryption Policy.",
      },
    ],
    capabilitiesTable: [
      ["19-Framework Mapping", "India, US, EU, UK, UAE & PCI-DSS", "Consolidates overlapping PQC & crypto audits cleanly"],
      ["Active Evaluation Packs", "NIST PQC, RBI, UAE, CNSA 2.0", "Automates pass/fail control scoring per build"],
      ["SHA-256 Chained Ledger", "Sequential tamper-evident receipts", "Detects post-hoc modification of compliance logs"],
      ["Fernet Vault Governance", "Encrypted AES-HMAC config/creds", "Protects assessment secrets stored inside local hub"],
      ["Gap & Timeline Tracker", "2026-2035 statutory milestones", "Prioritizes urgent deadlines like DPDP & EU CRA"],
    ],
    boundaryNote:
      "QuantZen provides machine-verified engineering evidence and readiness packs mapped to regulatory controls; formal legal certification or statutory sign-off remains the responsibility of accredited auditors.",
    faqs: [
      {
        q: "How does the SHA-256 hash chain help external auditors?",
        a: "Each workflow decision, discovery summary, and sandbox verification digest embeds the previous record hash, creating mathematical proof that historical evidence has not been tampered with.",
      },
      {
        q: "Which compliance packs are active out of the box?",
        a: "QuantZen includes an active 19-framework catalog featuring executable policy packs for NIST PQC FIPS, RBI IT Governance, UAE Encryption Policy, and NSA CNSA 2.0.",
      },
    ],
    relatedSlugs: [
      "unified-ciso-control-plane",
      "autonomous-red-agent",
      "qiskit-simulation-attack-lab",
    ],
  },
  {
    number: "09",
    slug: "autonomous-red-agent",
    path: "/products/autonomous-red-agent",
    menuGroup: "prove",
    name: "QuantZen Autonomous Red Agent",
    shortDesc: "24/7 SSRF-hardened continuous API & TLS security validation",
    eyebrow: "Prove · Continuous Validation 09",
    visualType: "red-agent",
    seoTitle: "QuantZen Autonomous Red Agent | 24/7 SSRF-Safe API & Crypto Probe",
    seoDescription:
      "Continuous 24/7 SSRF-hardened Autonomous Red Agent pairing multi-turn HTTP security probing with deterministic TLS & cryptographic checks inside strict allowlists.",
    headline: "24/7 SSRF-Hardened Autonomous Red Agent for Continuous API & TLS Verification",
    lead: "Annual penetration tests miss daily API and TLS regressions. QuantZen's Autonomous Red Agent pairs multi-turn AI reasoning with deterministic security checks, strict host allowlists against SSRF, and bounded turn controls.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Watch Red Agent Demo", to: "/contact" },
    secondaryCta: { label: "Read Agentic AI Security Guide", to: "/knowledge/autonomous-agentic-ai-in-cybersecurity" },
    highlights: [
      { label: "24/7 Verification", value: "Continuous HTTP", detail: "Tests staging & authorized endpoints between scheduled manual pentests." },
      { label: "SSRF Defense", value: "Strict Allowlist", detail: "Blocks internal metadata IPs (169.254.169.254) and non-approved CIDRs." },
      { label: "Hybrid Reliability", value: "Deterministic Fallback", detail: "Guaranteed rule-based TLS & header assertions even if offline." },
      { label: "Audit Trail", value: "SHA-256 Logged", detail: "Every probe turn and finding hashes directly into the Audit Vault." },
    ],
    pipelineSteps: [
      { code: "01 · SCOPE", title: "Allowlist & SSRF Lock", detail: "Verifies target DNS/IP against explicit client authorization rules" },
      { code: "02 · PROBE", title: "Multi-Turn API & TLS Agent", detail: "Executes bounded security checks across headers, auth & TLS policy" },
      { code: "03 · FALLBACK", title: "Deterministic Rule Engine", detail: "Runs repeatable baseline cryptographic checks completely offline" },
      { code: "04 · PROVE", title: "Correlate & Hash Findings", detail: "Attaches tamper-evident proof and triggers Green Agent fix flow" },
    ],
    sections: [
      {
        title: "Why Static Scans Alone Cannot Catch Production API Regressions",
        body: "API gateways, cloud load balancers, and reverse proxies frequently drift from source repository defaults. The Autonomous Red Agent probes live HTTP/TLS endpoints inside authorized scopes to catch weak ciphers, missing HSTS/security headers, and downgrade exposure immediately.",
      },
      {
        title: "Engineered With Deterministic Guardrails Against Runaway AI",
        body: "Unlike unconstrained LLM tools, QuantZen bounds agent turn counts, enforces strict SSRF network isolation, stores integration tokens inside a Fernet AES-HMAC encrypted vault, and automatically switches to deterministic rule checks in air-gapped networks.",
      },
    ],
    capabilitiesTable: [
      ["Multi-Turn HTTP Agent", "Bounded agentic probing loops", "Uncovers subtle auth, header, and TLS regressions automatically"],
      ["SSRF Hardening", "Private IP & metadata blocklists", "Prevents probes from pivoting outside authorized targets"],
      ["Deterministic Baseline", "Offline rule-based TLS/HTTP suite", "Works 100% identically in air-gapped branches"],
      ["Fernet Credential Vault", "AES-HMAC authenticated storage", "Protects test API tokens safely at rest"],
      ["Dual-Mode Hub", "Live + Sandbox workflows", "Lets security teams test safely before production rollout"],
    ],
    boundaryNote:
      "Autonomous probing executes strictly against client-configured allowlists and authorized test or production scopes. Findings provide continuous security verification supporting formal VAPT.",
    faqs: [
      {
        q: "How does QuantZen prevent the Red Agent from scanning unauthorized networks?",
        a: "Every target resolves through an explicit SSRF allowlist guard that blocks cloud metadata addresses and non-approved IP ranges before any packet leaves the agent.",
      },
      {
        q: "Does the Red Agent require cloud LLM access to run?",
        a: "No. Deterministic baseline checks operate completely offline in air-gapped deployments without external LLM API calls.",
      },
    ],
    relatedSlugs: [
      "green-agent-auto-fix",
      "live-wire-ebpf-probe",
      "regulatory-compliance-audit-vault",
    ],
  },
  {
    number: "10",
    slug: "green-agent-auto-fix",
    path: "/products/green-agent-auto-fix",
    menuGroup: "route",
    name: "QuantZen Green Agent Auto-Fix",
    shortDesc: "AI remediation diffs verified in bubblewrap before human merge",
    eyebrow: "Route · Guided Remediation 10",
    visualType: "green-agent",
    seoTitle: "QuantZen Green Agent Auto-Fix | Sandboxed PQC Patch Remediation",
    seoDescription:
      "Generate ready-to-review PQC buffer resizing, CWE-338 PRNG fixes, and hybrid ML-KEM/ML-DSA code diffs verified inside fail-closed bubblewrap sandboxes.",
    headline: "Guided AI Patch Generation Verified in Fail-Closed Sandboxes Before Review",
    lead: "Finding 500 weak cryptography call sites is only half the job. QuantZen Green Agent Auto-Fix drafts targeted code fixes for fixed buffers, weak PRNGs, and hybrid PQC transitions, proving each patch inside bubblewrap (/code-simulate) for one-click human review.",
    statusBadge: "Built · Human-Gated",
    primaryCta: { label: "See Green Agent in Action", to: "/contact" },
    secondaryCta: { label: "Inspect PQC Migration Engine", to: "/products/pqc-migration-verification" },
    highlights: [
      { label: "Patch Scope", value: "Buffers & Algos", detail: "Resizes 64B arrays, replaces rand() CWE-338, and stages ML-KEM/ML-DSA." },
      { label: "Safety First", value: "Fail-Closed Check", detail: "Every generated diff must pass bubblewrap + OpenSSL 3.5+ tests first." },
      { label: "Zero Silent Writes", value: "Human Sign-Off", detail: "Produces inspectable PR diffs; never pushes straight to production." },
      { label: "Audit Linked", value: "Before/After Diff", detail: "Records problem, fix, sandbox pass log & SHA-256 hash together." },
    ],
    pipelineSteps: [
      { code: "01 · DIAGNOSE", title: "Consume CBOM & Red Findings", detail: "Reads exact AST line, /cbom/agility bound, or Red Agent alert" },
      { code: "02 · DRAFT", title: "Synthesize Minimal Code Fix", detail: "Updates cipher config, PRNG call (CWE-338), or dynamic PQC buffer" },
      { code: "03 · SIMULATE", title: "Test in bubblewrap Sandbox", detail: "Verifies compile + regression + OpenSSL 3.5+ roundtrip safely" },
      { code: "04 · PROPOSE", title: "Present PR for Human Merge", detail: "Shows clean diff + sandbox pass badge for engineer approval" },
    ],
    sections: [
      {
        title: "Accelerate Developer Remediation Without Sacrificing Code Safety",
        body: "Most security scanners dump thousands of alerts on application developers who are not cryptographers. Green Agent Auto-Fix translates AST and Red Agent discoveries into concrete, language-idiomatic patches across C/C++, Java, Go, Python, and JS/TS.",
      },
      {
        title: "Mandatory Verification Gate Between AI Generation and Your Repo",
        body: "Unchecked AI code edits do not belong in cryptographic paths. Green Agent Auto-Fix routes every candidate patch through QuantZen's bubblewrap /code-simulate runner and presents the verified diff alongside passing OpenSSL 3.5+ proof.",
      },
    ],
    capabilitiesTable: [
      ["Fixed Buffer Resizing", "Dynamic/constant-bounded allocations", "Fixes overflow blockers ahead of 3,309B ML-DSA signatures"],
      ["CWE-338 PRNG Remediation", "rand() -> getrandom / CSPRNG", "Replaces predictable randomness with cryptographic sources"],
      ["Hybrid PQC Staging", "OpenSSL 3.5+ / provider migration", "Generates clean hybrid TLS and signing call updates"],
      ["Sandbox Verification", "bubblewrap --unshare-net gate", "Rejects patches that break builds or regression assertions"],
      ["PR-Ready Governance", "Human-in-the-loop diff approval", "Maintains full engineering change control across repos"],
    ],
    boundaryNote:
      "Green Agent Auto-Fix runs patch compilation and verification inside isolated sandboxes and strictly requires human engineering approval before committing changes.",
    faqs: [
      {
        q: "Does Green Agent Auto-Fix push changes to production autonomously?",
        a: "No. QuantZen enforces human-in-the-loop change control: every fix is tested inside an isolated sandbox and surfaced as a reviewable diff for engineer approval.",
      },
      {
        q: "What kinds of cryptographic bugs can Green Agent help patch?",
        a: "Typical fixes include upgrading broken hashes (MD5/SHA-1), replacing weak PRNG calls (CWE-338), resizing fixed key/signature buffers, and configuring hybrid ML-KEM/ML-DSA policies.",
      },
    ],
    relatedSlugs: [
      "pqc-migration-verification",
      "crypto-agility-key-provenance",
      "autonomous-red-agent",
    ],
  },
  {
    number: "11",
    slug: "unified-ciso-control-plane",
    path: "/products/unified-ciso-control-plane",
    menuGroup: "prove",
    name: "QuantZen Unified CISO Control Plane",
    shortDesc: "Verify -> Route -> Prove executive posture, SLA risk & live/sandbox hub",
    eyebrow: "Prove · Executive Governance 11",
    visualType: "ciso-control-plane",
    seoTitle: "QuantZen Unified CISO Control Plane | Verify, Route & Prove",
    seoDescription:
      "Centralize code, binary, TLS, AWS, eBPF, Qiskit risk, and SHA-256 audit posture into QuantZen's Verify -> Route -> Prove Unified CISO Control Plane.",
    headline: "One Unified Control Plane Connecting Discovery, Migration Proof & Executive Risk",
    lead: "Unite every QuantZen engine inside one private-perimeter CISO workspace. Track CycloneDX CBOM coverage, Migration Friction Scores, Qiskit priority rankings, Red/Green agent status, and 19-framework audit readiness at a glance.",
    statusBadge: "Built & Tested",
    primaryCta: { label: "Request CISO Cockpit Demo", to: "/contact" },
    secondaryCta: { label: "Run Free Readiness Check", to: "/tools/quantum-readiness-assessment" },
    highlights: [
      { label: "Control Architecture", value: "Verify->Route->Prove", detail: "Connects all 9 backend workflow modules under one unified posture model." },
      { label: "Demo & Ops Modes", value: "Live + Sandbox", detail: "Switch cleanly between sandbox evaluation mode and private-perimeter production runs." },
      { label: "Secret Vault", value: "Fernet AES-HMAC", detail: "Manages scoped enterprise tokens safely inside encrypted local storage." },
      { label: "Board Reporting", value: "Executive Metrics", detail: "Summarizes PQC exposure by business unit, SKU, and regulatory deadline." },
    ],
    pipelineSteps: [
      { code: "01 · INGEST", title: "Consolidate Telemetry", detail: "Collects AST, Binary, Cloud, eBPF & Red Agent streams into one model" },
      { code: "02 · SCORE", title: "Rank Agility & Deadlines", detail: "Computes Migration Friction & overlays DPDP / CRA / CNSA 2.0 gates" },
      { code: "03 · GOVERN", title: "Approve Route Diffs", detail: "Queues Green Agent sandboxed diffs for team & CISO governance review" },
      { code: "04 · REPORT", title: "Export Signed Dossiers", detail: "Publishes SHA-256 verifiable executive & regulator evidence bundles" },
    ],
    sections: [
      {
        title: "End Fragmented Spreadsheets Between AppSec, Cloud & Infrastructure",
        body: "Application teams track Jira issues, cloud teams inspect AWS console alerts, and risk teams maintain static compliance spreadsheets. The Unified CISO Control Plane correlates all three layers onto a single cryptographic inventory.",
      },
      {
        title: "Dual-Mode Architecture for Rapid Evaluation and Air-Gapped Operations",
        body: "Security teams can evaluate workflows immediately in clean synthetic Sandbox Mode before connecting real repositories, AWS read-only IAM accounts, and enterprise CI pipelines inside isolated perimeters.",
      },
    ],
    capabilitiesTable: [
      ["Cross-Estate Posture", "Code + Binaries + TLS + Cloud + HSM", "Single source of truth across every cryptographic domain"],
      ["Migration Friction Rollup", "Weighted agility & buffer scoring", "Identifies hardest-to-migrate applications and SKUs early"],
      ["9-Tool Orchestration Hub", "Modular workflow integration hub", "Runs deterministic and agentic tasks under strict guardrails"],
      ["Dual Live/Sandbox Switch", "Zero-risk customer onboarding", "Demonstrates full pipeline cleanly without touching prod data"],
      ["Board & Auditor Exports", "PDF/JSON readiness + SHA-256 chain", "Simplifies quarterly security committee & regulatory updates"],
    ],
    boundaryNote:
      "Control Plane telemetry operates privately inside your cloud VPC or on-premises cluster; zero customer repository code or private credentials leave your perimeter.",
    faqs: [
      {
        q: "Can we deploy the Control Plane completely on-premises for a bank or government agency?",
        a: "Yes. The full Unified CISO Control Plane runs containerized inside private VPCs, Kubernetes clusters, or air-gapped data centers.",
      },
      {
        q: "How does it prioritize which systems to migrate first?",
        a: "It weights data confidentiality shelf-life, exposure on public APIs/TLS, fixed-buffer complexity, and nearest mandatory regulatory deadlines.",
      },
    ],
    relatedSlugs: [
      "regulatory-compliance-audit-vault",
      "quantzen-ai-copilot",
      "cbom-pqc-scanner",
    ],
  },
  {
    number: "12",
    slug: "quantzen-ai-copilot",
    path: "/products/quantzen-ai-copilot",
    menuGroup: "prove",
    name: "QuantZenAI Copilot 24/7 support",
    shortDesc: "Evidence-grounded 24/7 cryptographic & migration assistant",
    eyebrow: "Prove · Guided Intelligence 12",
    visualType: "ai-copilot",
    seoTitle: "QuantZenAI Copilot 24/7 Support | Grounded PQC & CBOM Assistant",
    seoDescription:
      "24/7 private-perimeter cryptographic assistant grounding answers in live CycloneDX CBOMs, NIST FIPS 203/204/205 standards, Qiskit models, and deterministic rules.",
    headline: "Evidence-Grounded 24/7 Cryptographic Support Backed by Real CBOM & Audit Data",
    lead: "Give developers, security analysts, and compliance managers 24/7 guided answers on PQC errors, buffer resizing, OpenSSL 3.5+ configuration, and regulatory mappings, anchored directly to your verified CBOM and SHA-256 evidence.",
    statusBadge: "Built · Offline Fallback",
    primaryCta: { label: "Test QuantZenAI Copilot", to: "/contact" },
    secondaryCta: { label: "Browse PQC Knowledge Hub", to: "/knowledge" },
    highlights: [
      { label: "Grounded Answers", value: "CBOM-Aware", detail: "Cites exact file locations, /cbom/agility findings & NIST FIPS standards." },
      { label: "Availability", value: "24/7 Guided Help", detail: "Assists engineering teams across time zones on PQC & crypto remediation." },
      { label: "Air-Gapped Safe", value: "Deterministic Fallback", detail: "Core rule guidance works locally even without external LLM connectivity." },
      { label: "Zero Data Leak", value: "Never Prints Keys", detail: "Respects strict secret redaction and private-perimeter boundaries." },
    ],
    pipelineSteps: [
      { code: "01 · QUERY", title: "Developer or CISO Question", detail: "Asks about CWE-338 error, ML-DSA buffer size, or RBI/DPDP rule" },
      { code: "02 · GROUND", title: "Retrieve CBOM & FIPS Context", detail: "Pulls verified AST line numbers, byte sizes & compliance packs" },
      { code: "03 · RESPOND", title: "Actionable Private Guidance", detail: "Delivers step-by-step fix steps (or deterministic rule output offline)" },
      { code: "04 · HANDOFF", title: "Trigger Sandbox Verification", detail: "Links straight into /code-simulate bubblewrap diff preview when approved" },
    ],
    sections: [
      {
        title: "Practical Engineering Support Without Hallucinated Crypto Advice",
        body: "Generic chatbots routinely invent nonexistent cryptographic flags or recommend deprecated parameters. QuantZenAI Copilot anchors responses to NIST FIPS 203/204/205 tables, verified CycloneDX 1.6 CBOM records, and real sandbox execution outputs.",
      },
      {
        title: "Safe for Sensitive Enterprise and Regulated Environments",
        body: "Secret values redacted by /cbom/provenance are never fed into prompts. In strictly isolated or air-gapped deployments, QuantZen automatically falls back to deterministic playbook guidance so 24/7 assistance never depends on public cloud APIs.",
      },
    ],
    capabilitiesTable: [
      ["Developer Remediation Help", "AST line & language-aware tips", "Explains fixed-buffer & CWE-338 fixes in seconds"],
      ["Standards & Mandate Q&A", "NIST FIPS 203/204/205 + 19 packs", "Maps algorithms to EU CRA, DPDP, CNSA 2.0 & RBI rules"],
      ["Deterministic Fallback", "Local rule & knowledge index", "Guarantees reliable operation inside air-gapped setups"],
      ["Prompt Redaction Guard", "Never exposes raw secret bytes", "Complies with strict zero-secret-exfiltration policies"],
      ["Sandbox Escalation", "Direct /code-simulate workflow link", "Lets teams verify suggested changes safely in bubblewrap"],
    ],
    boundaryNote:
      "QuantZenAI Copilot serves as an engineering and readiness assistant; final production code changes require bubblewrap verification and human sign-off, and output does not constitute formal legal counsel.",
    faqs: [
      {
        q: "Does QuantZenAI Copilot send our proprietary code to external AI APIs?",
        a: "No. QuantZen operates inside private perimeters with strict secret redaction and supports deterministic offline/local rule operation for air-gapped networks.",
      },
      {
        q: "How does QuantZen prevent AI hallucinations on cryptographic parameters?",
        a: "Copilot answers are grounded in deterministic NIST FIPS 203/204/205 tables, actual CBOM findings, and real OpenSSL 3.5+ test assertions.",
      },
    ],
    relatedSlugs: [
      "unified-ciso-control-plane",
      "green-agent-auto-fix",
      "autonomous-red-agent",
    ],
  },
];

export const PRODUCTS_BY_SLUG = Object.fromEntries(PRODUCTS_LIST.map((p) => [p.slug, p]));
