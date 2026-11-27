export const useCases = [
  {
    title: "Banking & Fintech Platforms",
    tag: "BFSI & PAYMENTS",
    availability: "Available Today",
    problem:
      "Core banking engines, UPI/card payment switches, mobile banking apps, and merchant APIs carry long-lived financial and identity data across complex legacy dependencies.",
    whyQuantum:
      "RBI Q-SAFE (May 2026), DPDP Rules enforcement (May 13, 2027), SEBI-CSCRF, and multi-decade record retention expose RSA/ECC keys and un-inventoried libraries to both current exploits and HNDL capture.",
    howWeHelp:
      "Runs locally inside private or air-gapped banking setups—combining 6-language AST & binary CBOM, AWS CloudHSM/KMS discovery, 24/7 Autonomous Red Agent testing, and sandboxed hybrid PQC diffs with SHA-256 audit packs.",
  },
  {
    title: "Embedded Systems & IoT OEMs",
    tag: "EMBEDDED & IOT",
    availability: "Software Today · 2027+ Extensions",
    problem:
      "Connected devices ship for 7–15+ year field lifecycles with C/C++ firmware, fixed-size byte buffers, legacy PRNGs, and tight memory or packet budgets.",
    whyQuantum:
      "NSA CNSA 2.0 (Jan 1, 2027 procurement gate) and the EU Cyber Resilience Act (Dec 11, 2027) require lifecycle vulnerability management, SBOM/CBOM transparency, and crypto-agility across firmware.",
    howWeHelp:
      "Built today: C/C++ AST, offline .so/.dll/.exe binary CBOM, fixed-buffer overflow scoring (/cbom/agility), CWE-338 PRNG detection, and eBPF wire probing. Planned partner-scoped extension: Device Route v1 RTOS/ELF RAM, flash, and MTU sizing.",
  },
  {
    title: "PQC & Engineering Partners",
    tag: "PARTNERS & SI",
    availability: "Available Engine · Co-Sell",
    problem:
      "Enterprise security integrators and PQC library providers need automated visibility into where legacy cryptography lives inside client codebases and clouds before libraries can be integrated.",
    whyQuantum:
      "Manual cryptographic discovery delays PQC library adoption and system-integrator migration engagements across large multi-application estates.",
    howWeHelp:
      "Neutral Verify → Route → Prove discovery, fixed-buffer agility diagnostics, and fail-closed sandboxed migration PRs that prepare client stacks for standardized NIST PQC libraries.",
  },
  {
    title: "Cloud Platforms & Microservices",
    tag: "CLOUD",
    availability: "Available Today",
    problem:
      "Distributed cloud workloads span KMS, certificates, load balancers, HSMs, serverless functions, and secret managers across multi-team repositories.",
    whyQuantum:
      "Multi-tenant, multi-hop cloud infrastructure widens secret custody risks and slows down certificate and key-rotation visibility ahead of 2030 federal and regulatory mandates.",
    howWeHelp:
      "Read-only 11-service AWS discovery (KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager—never calling get_secret_value) paired with key custody provenance (/cbom/provenance).",
  },
  {
    title: "Enterprise APIs & Digital Identity",
    tag: "ENTERPRISE & IDENTITY",
    availability: "Available Today",
    problem:
      "Authentication services, credential verification APIs, and internal service boundaries exchange sensitive identity tokens and business logic continuously.",
    whyQuantum:
      "Forged signatures or harvested session traffic compromise identity assertions and downstream enterprise services within their confidentiality lifespan.",
    howWeHelp:
      "24/7 SSRF-safe Autonomous Red Agent testing, OpenSSL 3.5+ ML-KEM-768 and ML-DSA-65 roundtrip self-tests, and sandboxed hybrid cryptography updates without core rewrites.",
  },
  {
    title: "Telecom & Programmable Networks",
    tag: "TELECOM",
    availability: "Expansion Roadmap",
    problem:
      "Subscriber provisioning, eSIM (SGP.32), and GSMA Open Gateway network APIs underpin national and cross-border mobile trust across constrained radio links.",
    whyQuantum:
      "Long-lived subscriber identity and cross-border network traffic are prime HNDL targets, while DTLS and 5G radio links face strict payload overhead constraints.",
    howWeHelp:
      "Extends QuantZen™'s existing API verification, CBOM discovery, and OpenSSL 3.5+ probes toward constrained DTLS/radio profiling on our post-embedded expansion roadmap.",
  },
  {
    title: "Semiconductor & Silicon Lifecycle",
    tag: "SEMICONDUCTOR",
    availability: "Advisory · 5-Stage Lifecycle",
    problem:
      "Hardware root-of-trust designs and chip blueprints require cryptographic agility years before tape-out and silicon volume deployment.",
    whyQuantum:
      "Silicon shipped today remains in the field for decades; retrofitting PQC accelerators or entropy sources post-tape-out is prohibitive.",
    howWeHelp:
      "5-Stage Chip Lifecycle Advisory covering Chip Concept & Blueprint, Security Architecture, RTL/IP Guidance, Verification & Validation, and Silicon Readiness.",
  },
  {
    title: "Government & Critical Infrastructure",
    tag: "CRITICAL INFRA",
    availability: "Sovereign On-Premises",
    problem:
      "Public digital infrastructure, energy/OT utilities, and inter-agency platforms demand strict data sovereignty and multi-decade security.",
    whyQuantum:
      "National records carry the longest secrecy requirements and align with sovereign mandates such as India's National Quantum Mission (NQM).",
    howWeHelp:
      "Fully offline, air-gapped on-premises deployment with CycloneDX CBOM inventory, IBM Qiskit CRQC risk modeling, and immutable SHA-256 audit chains.",
  },
];
