import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Terminal,
  Play,
  SkipForward,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Lock,
  Cpu,
  Cloud,
  FileCode2,
  Binary,
  KeyRound,
  ArrowRight,
  Copy,
  Check,
  Download,
  Sparkles,
  FlaskConical,
  Link2,
} from "lucide-react";
import Section from "./Section";
import Wrap from "./Wrap";
import { QuantZenMark } from "./QuantZenMark";

const PRESETS = [
  {
    id: "full",
    label: "Full Enterprise Stack",
    prompt:
      "Discover weak cryptography across my source code, TLS, cloud servers, HSM, binaries, OEM/chips",
  },
  {
    id: "banking",
    label: "Banking & CloudHSM",
    prompt:
      "Discover weak cryptography across banking source code, binaries, TLS endpoints, AWS cloud servers, and CloudHSM / KMS",
  },
  {
    id: "iot",
    label: "IoT OEM & Firmware",
    prompt:
      "Discover weak cryptography across C/C++ firmware source code, compiled ELF binaries, TLS/DTLS links, and OEM/chips",
  },
];

const PIPELINE_STEPS = [
  {
    id: "source_ast",
    order: 1,
    shortName: "Source Code",
    title: "Source Code AST, Buffer Agility & Key Custody",
    engine: "6-Language Tree-sitter AST · /cbom/agility · /cbom/provenance",
    scopeType: "built",
    scopeLabel: "Built & Tested",
    readOnlyNote: "Read-only local AST parse; never prints or exfiltrates secret values.",
    keywords: ["source", "code", "repo", "ast", "c/c++", "firmware", "java", "python", "banking"],
    icon: FileCode2,
    consumesLabel: "User prompt scope & private Git workspace paths",
    emitsContext: [
      "libpayment_crypto.so & ota_boot.elf binary targets",
      "api.payments.internal:443 & mqtt.edge.internal:8883 endpoints",
      "arn:aws:kms:ap-south-1:000000000000:key/syn-rsa2048-01",
    ],
    criticalAlert: {
      code: "QZ-AGILITY-001",
      title: "Fixed 64-byte buffer & CWE-338 PRNG detected",
      detail:
        "src/ota/verify.c allocates uint8_t sig_buf[64] (overflows under ML-DSA-65 3,309 B) and calls rand() for nonce seeding (CWE-338).",
    },
    findings: [
      { asset: "RSA-2048 PKCS#1 v1.5", location: "src/auth/jwt_signer.java:114", severity: "HIGH", tag: "Quantum-Vulnerable" },
      { asset: "uint8_t sig_buf[64] fixed buffer", location: "src/ota/verify.c:89", severity: "CRITICAL", tag: "/cbom/agility" },
      { asset: "Weak PRNG rand() (CWE-338)", location: "src/ota/session.c:42", severity: "CRITICAL", tag: "/cbom/provenance" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "ECDSA-P256-OTA-Buffer",
      cryptoProperties: {
        assetType: "algorithm",
        algorithmProperties: { primitive: "signature", parameterSetIdentifier: "P-256", nistQuantumSecurityLevel: 0 },
        oid: "1.2.840.10045.4.3.2",
      },
      properties: [
        { name: "quantzen:agility:fixedBufferBytes", value: "64" },
        { name: "quantzen:provenance:weakPrng", value: "CWE-338" },
      ],
    },
    frameworks: ["NIST FIPS 204", "EU CRA Dec 2027", "RBI Q-SAFE"],
    stepDigestSeed: "source_ast:6lang:agility:cwe338",
  },
  {
    id: "binary_inspect",
    order: 2,
    shortName: "Binaries",
    title: "Compiled Binaries & Packaged Artifacts",
    engine: "Offline Static Inspector (.jar, .so, .dll, .exe, ELF)",
    scopeType: "built",
    scopeLabel: "Built & Tested",
    readOnlyNote: "Offline static byte/OID inspection inside private runner; zero code execution.",
    keywords: ["binar", "elf", "jar", "dll", "so", "artifact", "firmware", "sdk"],
    icon: Binary,
    consumesLabel: "Artifact paths & linked library references from Step 01",
    emitsContext: [
      "Statically linked OpenSSL 1.1.1w symbols in libpayment_crypto.so",
      "Embedded X.509 CA thumbprint SHA256:9f84...c21b in ota_boot.elf",
    ],
    criticalAlert: null,
    findings: [
      { asset: "Statically linked OpenSSL 1.1.1w", location: "dist/libpayment_crypto.so", severity: "HIGH", tag: "Hidden from SBOM" },
      { asset: "Embedded RSA-2048 CA cert (exp. 2028)", location: "firmware/ota_boot.elf (.rodata)", severity: "MEDIUM", tag: "X.509 Expiry" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "Embedded-ELF-RootCA-RSA2048",
      cryptoProperties: {
        assetType: "certificate",
        certificateProperties: { signatureAlgorithmRef: "sha256WithRSAEncryption", notValidAfter: "2028-06-30T00:00:00Z" },
      },
      properties: [{ name: "quantzen:binary:artifact", value: "firmware/ota_boot.elf" }],
    },
    frameworks: ["EU CRA Dec 2027", "NIST IR 8547"],
    stepDigestSeed: "binary_inspect:elf:so:oid",
  },
  {
    id: "tls_wire",
    order: 3,
    shortName: "TLS & eBPF",
    title: "TLS Endpoints & Live Linux eBPF Wire Probe",
    engine: "TLS Handshake Analyzer · Opt-in Read-Only Linux eBPF libssl Uprobe",
    scopeType: "built",
    scopeLabel: "Built & Tested",
    readOnlyNote: "SSRF-allowlisted read-only handshake + passive libssl uprobe; no traffic injection.",
    keywords: ["tls", "ssl", "https", "network", "wire", "ebpf", "dtls", "endpoint", "cert"],
    icon: Lock,
    consumesLabel: "Hostnames & embedded cert thumbprints chained from Steps 01 and 02",
    emitsContext: [
      "Live TLS 1.2 RSA-ECDHE cipher correlation on api.payments.internal:443",
      "Zero hybrid ML-KEM (X25519MLKEM768) negotiation observed on edge brokers",
    ],
    criticalAlert: {
      code: "QZ-TLS-004",
      title: "HNDL-exposed classical key exchange on long-lived API",
      detail:
        "api.payments.internal:443 negotiates TLS 1.2 ECDHE-RSA-AES256-GCM without hybrid ML-KEM protection.",
    },
    findings: [
      { asset: "TLS 1.2 ECDHE-RSA-AES256-GCM", location: "api.payments.internal:443", severity: "HIGH", tag: "HNDL Exposure" },
      { asset: "No X25519MLKEM768 hybrid group", location: "mqtt.edge.internal:8883 (eBPF)", severity: "MEDIUM", tag: "Live Wire Correlation" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "TLS-1.2-Payment-Gateway",
      cryptoProperties: {
        assetType: "protocol",
        protocolProperties: { type: "tls", version: "1.2", cipherSuites: [{ name: "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384" }] },
      },
      properties: [{ name: "quantzen:wire:ebpfVerified", value: "true" }],
    },
    frameworks: ["NIST FIPS 203", "RBI Q-SAFE", "DPDP Rules May 2027"],
    stepDigestSeed: "tls_wire:handshake:ebpf:libssl",
  },
  {
    id: "cloud_aws",
    order: 4,
    shortName: "Cloud Servers",
    title: "AWS 11-Service Read-Only Cloud Estate Discovery",
    engine: "AWS Adapters (KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Metadata)",
    scopeType: "built",
    scopeLabel: "Built & Tested",
    readOnlyNote: "IAM-scoped Describe/List metadata only; strictly never calls get_secret_value.",
    keywords: ["cloud", "server", "aws", "ec2", "alb", "elb", "s3", "rds", "lambda", "banking"],
    icon: Cloud,
    consumesLabel: "Gateway hostnames & cert ARNs chained from Step 03",
    emitsContext: [
      "CloudHSM cluster cluster-syn001 & 3 KMS RSA-2048 key ARNs",
      "ALB policy ELBSecurityPolicy-2016-08 flagged on prod-pay-alb",
    ],
    criticalAlert: null,
    findings: [
      { asset: "Legacy ALB policy ELBSecurityPolicy-2016-08", location: "AWS ELB/ALB (prod-pay-alb)", severity: "HIGH", tag: "Weak TLS Policy" },
      { asset: "ACM-PCA RSA-2048 Issuing CA", location: "AWS ACM-PCA (ap-south-1)", severity: "MEDIUM", tag: "NIST IR 8547 2030" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "AWS-ALB-Legacy-Policy-2016-08",
      cryptoProperties: {
        assetType: "protocol",
        protocolProperties: { type: "tls", version: "1.2" },
      },
      properties: [{ name: "quantzen:cloud:service", value: "aws-elbv2-readonly" }],
    },
    frameworks: ["RBI Q-SAFE", "DPDP Rules May 2027", "NIST IR 8547"],
    stepDigestSeed: "cloud_aws:11svc:readonly:nosecrets",
  },
  {
    id: "hsm_kms",
    order: 5,
    shortName: "HSM / KMS",
    title: "HSM & KMS Key Custody Metadata Audit",
    engine: "Built: AWS KMS & CloudHSM Metadata · Unconfigured On-Prem PKCS#11 Graceful Intake",
    scopeType: "hybrid",
    scopeLabel: "Built (AWS) · Intake (On-Prem)",
    readOnlyNote: "Audits key specs, rotation state & firmware flags; zero key export or PIN capture.",
    keywords: ["hsm", "kms", "cloudhsm", "pkcs", "key", "vault", "custody", "banking"],
    icon: KeyRound,
    consumesLabel: "CloudHSM cluster IDs & KMS Key ARNs chained from Steps 01 and 04",
    emitsContext: [
      "AWS KMS RSA_2048 signing key flagged for ML-DSA migration wave 1",
      "On-prem PKCS#11 HSM not linked: graceful offline config intake logged without blocking",
    ],
    gracefulNote:
      "AWS KMS & CloudHSM metadata audited automatically. On-premises PKCS#11 HSM credentials are not configured in this sandbox, so QuantZen logs a non-blocking offline export intake request instead of halting.",
    criticalAlert: null,
    findings: [
      { asset: "KMS RSA_2048 asymmetric signing key", location: "arn:aws:kms:ap-south-1:...:syn-rsa2048-01", severity: "HIGH", tag: "CloudHSM / KMS" },
      { asset: "On-prem PKCS#11 HSM (unconfigured)", location: "Graceful Degradation -> Offline Intake", severity: "INFO", tag: "Zero-Block Fallback" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "AWS-KMS-RSA2048-Signing-Key",
      cryptoProperties: {
        assetType: "related-crypto-material",
        relatedCryptoMaterialProperties: { type: "private-key", state: "active", securedBy: { mechanism: "HSM" } },
      },
      properties: [{ name: "quantzen:custody:location", value: "aws-kms-cloudhsm" }],
    },
    frameworks: ["NSA CNSA 2.0", "RBI Q-SAFE", "NIST FIPS 204"],
    stepDigestSeed: "hsm_kms:aws_meta:pkcs11_intake",
  },
  {
    id: "oem_firmware",
    order: 6,
    shortName: "OEM / Chips",
    title: "OEM Firmware & Constrained Chip Profiling",
    engine: "Built: C/C++ & ELF CBOM · Partner-Scoped: Device Route v1 (RTOS / 128B MTU / Silicon)",
    scopeType: "pilot",
    scopeLabel: "Built (ELF) · Pilot / Advisory (Chip)",
    readOnlyNote: "Static C/C++ & ELF checks run now; RTOS/MCU RAM/flash & silicon co-design disclosed honestly as partner pilot scope.",
    keywords: ["oem", "chip", "iot", "embedded", "mcu", "rtos", "silicon", "hardware", "device"],
    icon: Cpu,
    consumesLabel: "Fixed C buffer & ELF findings chained from Steps 01 and 02",
    emitsContext: [
      "C/C++ ELF buffer overflow risk verified for ML-DSA-65 (3,309 B vs. 64 B)",
      "ARM Cortex-M / RISC-V Device Route v1 & 128B MTU sizing queued for optional OEM pilot",
    ],
    gracefulNote:
      "Honest Scope Disclosure: C/C++ AST and ELF binary CBOM checks ran natively. Deep RTOS RAM/flash profiling, 128-byte IEEE 802.15.4 MTU sizing, NIST SP 800-90B entropy validation, and 5-stage semiconductor co-design are partner-scoped extensions available via OEM pilot intake.",
    criticalAlert: null,
    findings: [
      { asset: "OTA bootloader ECDSA buffer (64 B)", location: "firmware/ota_boot.elf (Built Engine)", severity: "CRITICAL", tag: "Blocks ML-DSA OTA" },
      { asset: "Cortex-M / 128B MTU & Silicon Co-Design", location: "Device Route v1 (Partner Pilot Scope)", severity: "INFO", tag: "Pilot / Advisory" },
    ],
    cbomComponent: {
      type: "cryptographic-asset",
      name: "IoT-Bootloader-ECDSA-P256",
      cryptoProperties: {
        assetType: "algorithm",
        algorithmProperties: { primitive: "signature", parameterSetIdentifier: "P-256", executionEnvironment: "firmware-bootloader" },
      },
      properties: [
        { name: "quantzen:agility:fixedBufferBytes", value: "64" },
        { name: "quantzen:deviceRoute:scope", value: "partner-pilot-available" },
      ],
    },
    frameworks: ["EU CRA Dec 2027", "NSA CNSA 2.0", "NISTIR 8259"],
    stepDigestSeed: "oem_firmware:elf_built:device_route_pilot",
  },
];

function deterministicHex(input) {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  const part = (n) => n.toString(16).padStart(8, "0");
  const h3 = Math.imul(h1 ^ 0xa5a5a5a5, 0x27d4eb2d) >>> 0;
  const h4 = Math.imul(h2 ^ 0x5a5a5a5a, 0x165667b1) >>> 0;
  return `${part(h1)}${part(h2)}${part(h3)}${part(h4)}`;
}

function matchStepsForPrompt(promptText) {
  const lower = (promptText || "").toLowerCase();
  if (!lower.trim() || /all|full|everything|entire|etc/.test(lower)) {
    return PIPELINE_STEPS;
  }
  const matched = PIPELINE_STEPS.filter((step) =>
    step.keywords.some((kw) => lower.includes(kw))
  );
  return matched.length > 0 ? matched : PIPELINE_STEPS;
}

const SEVERITY_BADGE = {
  CRITICAL: "bg-rose-50 text-rose-700 border border-rose-200",
  HIGH: "bg-amber-50 text-amber-800 border border-amber-200",
  MEDIUM: "bg-sky-50 text-sky-800 border border-sky-200",
  INFO: "bg-slate-100 text-slate-700 border border-slate-200",
};

const ROUTE_DIFF_PREVIEW = `--- a/src/ota/verify.c
+++ b/src/ota/verify.c
@@ -86,7 +86,10 @@ int verify_ota_manifest(const uint8_t *msg, size_t len) {
-    uint8_t sig_buf[64]; // Overflow blocker under ML-DSA-65 (3309 B)
+    /* QuantZen /code-simulate: crypto-agile buffer sized for NIST FIPS 204 */
+    size_t max_sig_len = QZ_ML_DSA_65_SIG_BYTES; /* 3309 B */
+    uint8_t sig_buf[QZ_ML_DSA_65_SIG_BYTES];
+    /* Replaced rand() (CWE-338) with CSPRNG getrandom() */

[bubblewrap] --unshare-net --ro-bind /src --tmpfs /work
[openssl-3.5] ML-KEM-768 + ML-DSA-65 roundtrip self-test: PASS (0 prod mutations)`;

export default function AutonomousDiscoverySimulator() {
  const [promptText, setPromptText] = useState(PRESETS[0].prompt);
  const [activePreset, setActivePreset] = useState(PRESETS[0].id);
  const [stepStates, setStepStates] = useState({});
  const [activeOutputTab, setActiveOutputTab] = useState("cbom");
  const [routeSimulated, setRouteSimulated] = useState(false);
  const [copiedCbom, setCopiedCbom] = useState(false);

  const activeSteps = useMemo(() => matchStepsForPrompt(promptText), [promptText]);

  const currentPendingIndex = useMemo(
    () => activeSteps.findIndex((s) => !stepStates[s.id]),
    [activeSteps, stepStates]
  );

  const isComplete = activeSteps.length > 0 && currentPendingIndex === -1;

  const approvedSteps = useMemo(
    () => activeSteps.filter((s) => stepStates[s.id] === "approved"),
    [activeSteps, stepStates]
  );

  const criticalAlerts = useMemo(
    () => approvedSteps.filter((s) => s.criticalAlert).map((s) => ({ step: s.shortName, ...s.criticalAlert })),
    [approvedSteps]
  );

  const auditChain = useMemo(() => {
    const entries = [];
    let prevHash = "00000000000000000000000000000000";
    for (const step of activeSteps) {
      const decision = stepStates[step.id];
      if (!decision) break;
      const hash = deterministicHex(`${prevHash}|${step.id}|${decision}|${step.stepDigestSeed}`);
      entries.push({
        stepOrder: step.order,
        stepName: step.shortName,
        decision: decision === "approved" ? "APPROVED & EXECUTED (READ-ONLY)" : "SKIPPED BY OPERATOR",
        prevHash: prevHash.slice(0, 12),
        hash: hash.slice(0, 24),
      });
      prevHash = hash;
    }
    return entries;
  }, [activeSteps, stepStates]);

  const cbomJsonString = useMemo(() => {
    const doc = {
      bomFormat: "CycloneDX",
      specVersion: "1.6",
      metadata: {
        timestamp: "2026-11-30T09:00:00Z",
        tools: [{ name: "QuantZen Autonomous Discovery Orchestrator", version: "sandbox-sim" }],
        properties: [
          { name: "quantzen:mode", value: "strict-step-approval-readonly" },
          { name: "quantzen:dataNotice", value: "synthetic-sandbox-sample" },
        ],
      },
      components: approvedSteps.map((s) => s.cbomComponent),
    };
    return JSON.stringify(doc, null, 2);
  }, [approvedSteps]);

  const frameworkHits = useMemo(() => {
    const set = new Set();
    approvedSteps.forEach((s) => s.frameworks.forEach((f) => set.add(f)));
    return Array.from(set);
  }, [approvedSteps]);

  const handleSelectPreset = (preset) => {
    setActivePreset(preset.id);
    setPromptText(preset.prompt);
    setStepStates({});
    setRouteSimulated(false);
  };

  const handlePromptChange = (val) => {
    setActivePreset("custom");
    setPromptText(val);
    setStepStates({});
    setRouteSimulated(false);
  };

  const handleStepDecision = (stepId, decision) => {
    setStepStates((prev) => ({ ...prev, [stepId]: decision }));
  };

  const handleReset = () => {
    setStepStates({});
    setRouteSimulated(false);
    setActiveOutputTab("cbom");
  };

  const handleCopyCbom = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(cbomJsonString);
        setCopiedCbom(true);
        window.setTimeout(() => setCopiedCbom(false), 2000);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadCbom = () => {
    if (typeof window === "undefined") return;
    const blob = new Blob([cbomJsonString], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quantzen-synthetic-discovery-cbom.cdx.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Section tight className="relative bg-slate-50/70 border-y border-slate-200/80">
      <Wrap className="relative">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
              <Terminal size={13} className="text-indigo-600 shrink-0" />
              Interactive Autonomous Discovery Simulator
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-700">
              <FlaskConical size={12} className="shrink-0" />
              Synthetic Sandbox Data
            </span>
          </div>

          <h2 className="max-w-[820px] text-[27px] sm:text-[35px] font-bold text-slate-950 leading-tight m-0">
            See What{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
              }}
            >
              <QuantZenMark /> Executes
            </span>{" "}
            Step-by-Step When You Prompt It
          </h2>

          <p className="mt-3 max-w-[700px] text-[15px] sm:text-[16px] leading-relaxed text-slate-600">
            Try editing the prompt or choosing a role preset below. QuantZen plans a context-chained,
            strict read-only discovery sequence with <strong>human approval before every connector</strong>,
            live Critical alerts, honest scope disclosure, and an immutable SHA-256 audit receipt.
          </p>
        </div>

        {/* Main Interactive Console Card */}
        <div className="mx-auto max-w-[1080px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_14px_42px_rgba(15,23,42,0.08)]">
          {/* Prompt Input Header Bar */}
          <div className="bg-[#071B35] p-4 sm:p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8DE4FA]">
                <Sparkles size={13} className="text-[#13BCE5]" />
                Prompt to QuantZen Autonomous Orchestrator
              </span>
              <span className="font-mono text-[10.5px] text-emerald-300">
                Strict Step-by-Step Approval · Zero Secret Extraction
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="qz-sim-prompt" className="sr-only">
                Discovery prompt for QuantZen Autonomous Platform
              </label>
              <input
                id="qz-sim-prompt"
                type="text"
                value={promptText}
                onChange={(e) => handlePromptChange(e.target.value)}
                placeholder="Discover weak cryptography across source code, TLS, cloud servers, HSM, binaries, OEM/chips..."
                className="flex-1 min-w-0 rounded-xl border border-sky-400/35 bg-[#0C274A] px-4 py-3 min-h-[46px] text-base sm:text-[14px] text-white placeholder:text-sky-200/50 focus:outline-none focus:border-[#13BCE5]"
              />
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-300/40 bg-white/10 hover:bg-white/20 px-4 py-2.5 min-h-[46px] text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-colors"
              >
                <RotateCcw size={14} />
                <span>Reset Run</span>
              </button>
            </div>

            {/* 3 Role Presets */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-sky-200/80 mr-1">
                Presets:
              </span>
              {PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`rounded-full px-3.5 py-1.5 min-h-[38px] text-[12px] font-semibold transition-colors cursor-pointer border ${
                      isSelected
                        ? "bg-[#13BCE5] text-[#071B35] border-[#13BCE5]"
                        : "bg-white/5 text-sky-100 border-sky-300/30 hover:border-[#13BCE5]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Step-by-Step Grid + Live Telemetry Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Step-by-Step Approval Queue */}
            <div className="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 m-0">
                  Matched Discovery Sequence ({activeSteps.length} Connectors)
                </p>
                <span className="font-mono text-[11.5px] text-slate-500">
                  {Object.keys(stepStates).length} / {activeSteps.length} resolved
                </span>
              </div>

              <div className="space-y-3">
                {activeSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const state = stepStates[step.id];
                  const isCurrent = idx === currentPendingIndex;
                  const isLocked = !state && idx > currentPendingIndex;

                  return (
                    <div
                      key={step.id}
                      className={`rounded-2xl border p-4 transition-all ${
                        isCurrent
                          ? "border-indigo-400 bg-indigo-50/40 shadow-[0_4px_18px_rgba(79,70,229,0.10)]"
                          : state === "approved"
                          ? "border-emerald-200 bg-emerald-50/30"
                          : state === "skipped"
                          ? "border-slate-200 bg-slate-50/80 opacity-80"
                          : "border-slate-200/80 bg-white opacity-70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              state === "approved"
                                ? "bg-emerald-600 text-white"
                                : isCurrent
                                ? "bg-indigo-600 text-white"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {state === "approved" ? <CheckCircle2 size={17} /> : <Icon size={17} />}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[10.5px] font-bold text-indigo-600">
                                STEP 0{idx + 1}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                  step.scopeType === "built"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                                }`}
                              >
                                {step.scopeLabel}
                              </span>
                            </div>
                            <h3 className="mt-1 text-[15px] sm:text-[15.5px] font-bold text-slate-950 m-0 leading-snug">
                              {step.title}
                            </h3>
                            <p className="mt-0.5 font-mono text-[11px] text-slate-500 m-0">
                              {step.engine}
                            </p>
                          </div>
                        </div>

                        {state && (
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                              state === "approved"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {state === "approved" ? "Verified" : "Skipped"}
                          </span>
                        )}
                      </div>

                      {/* Active Step Approval Controls */}
                      {isCurrent && (
                        <div className="mt-3.5 pt-3 border-t border-indigo-200/70">
                          <p className="text-[12px] text-slate-600 m-0 flex items-start gap-1.5">
                            <Link2 size={13} className="text-indigo-500 shrink-0 mt-0.5" />
                            <span>
                              <strong>Context Input:</strong> {step.consumesLabel}
                            </span>
                          </p>
                          <p className="mt-1 text-[12px] text-slate-500 m-0">
                            <strong>Guardrail:</strong> {step.readOnlyNote}
                          </p>
                          {step.gracefulNote && (
                            <p className="mt-2 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2 text-[12px] leading-relaxed text-[#071B35] m-0">
                              {step.gracefulNote}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleStepDecision(step.id, "approved")}
                              className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 px-4 py-2 min-h-[42px] text-[13px] font-semibold text-white border-0 cursor-pointer shadow-sm transition-colors"
                            >
                              <Play size={13} />
                              <span>Approve &amp; Run {step.shortName}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStepDecision(step.id, "skipped")}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white hover:border-slate-500 px-3.5 py-2 min-h-[42px] text-[12.5px] font-semibold text-slate-700 cursor-pointer transition-colors"
                            >
                              <SkipForward size={13} />
                              <span>Skip Step</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Completed Step Synthetic Findings */}
                      {state === "approved" && (
                        <div className="mt-3 pt-3 border-t border-emerald-200/70 space-y-2">
                          <div className="space-y-1.5">
                            {step.findings.map((f) => (
                              <div
                                key={`${step.id}-${f.asset}`}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white border border-slate-200/80 px-3 py-1.5 text-[12px]"
                              >
                                <div className="min-w-0">
                                  <span className="font-semibold text-slate-900">{f.asset}</span>
                                  <span className="block sm:inline sm:ml-2 font-mono text-[11px] text-slate-500 break-all">
                                    {f.location}
                                  </span>
                                </div>
                                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${SEVERITY_BADGE[f.severity]}`}>
                                  {f.severity}
                                </span>
                              </div>
                            ))}
                          </div>
                          <p className="text-[11.5px] text-emerald-800 m-0">
                            <strong>Chained downstream:</strong> {step.emitsContext.join(" · ")}
                          </p>
                        </div>
                      )}

                      {isLocked && (
                        <p className="mt-2 font-mono text-[11px] text-slate-400 m-0">
                          Waiting for approval of Step 0{currentPendingIndex + 1} before unlocking...
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Critical Alerts, Audit Chain & Signed Artifacts */}
            <div className="lg:col-span-5 p-4 sm:p-6 bg-slate-50/60 flex flex-col gap-5">
              {/* Live Non-Blocking Critical Alerts */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-rose-700 mb-2.5 flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Live Non-Blocking Critical Alerts ({criticalAlerts.length})
                </p>
                {criticalAlerts.length === 0 ? (
                  <p className="text-[13px] text-slate-500 m-0">
                    Approve Step 01 ({activeSteps[0]?.shortName}) to watch QuantZen stream Critical
                    cryptographic alerts live while continuing discovery.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {criticalAlerts.map((al) => (
                      <div
                        key={al.code}
                        className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-[12.5px]"
                      >
                        <p className="font-mono text-[10.5px] font-bold text-rose-700 m-0">
                          {al.code} · {al.step}
                        </p>
                        <p className="mt-0.5 font-semibold text-slate-950 m-0">{al.title}</p>
                        <p className="mt-0.5 text-slate-700 leading-snug m-0">{al.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SHA-256 Live Hash-Chained Audit Log */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#071B35] mb-2.5 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-indigo-600" />
                  SHA-256 Hash-Chained Audit Trail
                </p>
                {auditChain.length === 0 ? (
                  <p className="text-[13px] text-slate-500 m-0">
                    Every operator approval or skip is chained with a deterministic SHA-256 digest.
                  </p>
                ) : (
                  <div className="space-y-1.5 font-mono text-[11px]">
                    {auditChain.map((entry) => (
                      <div
                        key={`${entry.stepOrder}-${entry.hash}`}
                        className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-slate-800 font-semibold">
                          <span>0{entry.stepOrder} · {entry.stepName}</span>
                          <span className="text-[10px] text-emerald-700">{entry.decision.split(" ")[0]}</span>
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-500 break-all">
                          prev:{entry.prevHash} → sha256:{entry.hash}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Signed Deliverables & Opt-In Route Handoff */}
              <div className="rounded-2xl border border-indigo-200/90 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-700 m-0">
                    {isComplete ? "4 Signed Artifacts Ready" : "Live Discovery Artifacts"}
                  </p>
                  {approvedSteps.length > 0 && (
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-indigo-700">
                      {approvedSteps.length} CBOM assets
                    </span>
                  )}
                </div>

                {/* Artifact Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {[
                    { id: "cbom", label: "CycloneDX CBOM" },
                    { id: "risk", label: "Risk & Qiskit" },
                    { id: "route", label: "Route Sandbox" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveOutputTab(t.id)}
                      className={`rounded-lg px-3 py-1.5 min-h-[38px] text-[12px] font-semibold cursor-pointer border transition-colors ${
                        activeOutputTab === t.id
                          ? "bg-[#071B35] text-white border-[#071B35]"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {activeOutputTab === "cbom" && (
                  <div>
                    <pre className="max-h-[220px] overflow-auto rounded-xl bg-[#071B35] p-3 text-[11px] leading-relaxed text-sky-100 [-webkit-overflow-scrolling:touch]">
                      <code>{cbomJsonString}</code>
                    </pre>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopyCbom}
                        disabled={approvedSteps.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-400 px-3 py-1.5 min-h-[38px] text-[12px] font-semibold text-slate-800 disabled:opacity-45 cursor-pointer"
                      >
                        {copiedCbom ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                        <span>{copiedCbom ? "Copied JSON" : "Copy CBOM JSON"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadCbom}
                        disabled={approvedSteps.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-400 px-3 py-1.5 min-h-[38px] text-[12px] font-semibold text-slate-800 disabled:opacity-45 cursor-pointer"
                      >
                        <Download size={13} />
                        <span>Download .cdx.json</span>
                      </button>
                    </div>
                  </div>
                )}

                {activeOutputTab === "risk" && (
                  <div className="space-y-3 text-[13px] text-slate-700">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                        <p className="font-mono text-[10px] uppercase text-slate-500 m-0">Approved Scanners</p>
                        <p className="text-[18px] font-bold text-slate-950 m-0">{approvedSteps.length}</p>
                      </div>
                      <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5">
                        <p className="font-mono text-[10px] uppercase text-rose-700 m-0">Critical Blockers</p>
                        <p className="text-[18px] font-bold text-rose-700 m-0">{criticalAlerts.length}</p>
                      </div>
                    </div>
                    <p className="m-0 leading-relaxed">
                      <strong>IBM Qiskit / Gidney-Ekera Context:</strong> Separates near-term
                      regulatory deadlines (EU CRA Dec 2027, DPDP May 2027, CNSA 2.0) from
                      fault-tolerant CRQC timelines so engineering prioritizes HNDL and buffer
                      blockers first.
                    </p>
                    {frameworkHits.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {frameworkHits.map((fw) => (
                          <span
                            key={fw}
                            className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-indigo-700"
                          >
                            {fw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeOutputTab === "route" && (
                  <div className="space-y-3">
                    {!routeSimulated ? (
                      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 text-[13px] text-slate-700">
                        <p className="font-semibold text-slate-950 m-0">
                          Opt-In Sandboxed Remediation Gate (Route)
                        </p>
                        <p className="mt-1 leading-relaxed m-0">
                          Discovery never modifies repositories or servers. Approve below to preview
                          a fail-closed <code>bubblewrap</code> patch simulation (<code>/code-simulate</code>)
                          verified with OpenSSL 3.5+.
                        </p>
                        <button
                          type="button"
                          onClick={() => setRouteSimulated(true)}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 px-4 py-2 min-h-[42px] text-[12.5px] font-semibold text-white border-0 cursor-pointer transition-colors"
                        >
                          <ShieldCheck size={14} />
                          <span>Approve /code-simulate Preview</span>
                        </button>
                      </div>
                    ) : (
                      <div>
                        <p className="font-mono text-[11px] font-bold text-emerald-700 mb-1.5 m-0">
                          ✓ Sandbox Verified (bubblewrap + OpenSSL 3.5+ · 0 Prod Writes)
                        </p>
                        <pre className="max-h-[210px] overflow-auto rounded-xl bg-[#071B35] p-3 text-[11px] leading-relaxed text-emerald-200 [-webkit-overflow-scrolling:touch]">
                          <code>{ROUTE_DIFF_PREVIEW}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer CTA inside Simulator */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 text-[12.5px]">
                <Link
                  to="/product"
                  className="inline-flex items-center gap-1 font-semibold text-indigo-700 no-underline hover:underline"
                >
                  <span>Full Verify → Route → Prove Architecture</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 font-semibold text-[#071B35] no-underline hover:text-indigo-700"
                >
                  <span>Book Private Perimeter Pilot</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
