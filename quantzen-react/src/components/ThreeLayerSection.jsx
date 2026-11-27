import ArchDiagram from "./ArchDiagram";
import { ShieldCheck, Cpu, Cloud, Code2, Lock } from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const platformFlowNodes = [
  {
    id: "assets",
    title: "Code, Binaries, Cloud & Firmware",
    detail: "6-lang source · .jar/.so/.dll/.exe · AWS",
    label: "Stays inside your perimeter",
    icon: "ti-device-laptop",
    highlight: false,
  },
  {
    id: "verify",
    title: "Verify · Cryptographic Intelligence",
    detail: "AST · CycloneDX CBOM · /cbom/agility · /cbom/provenance",
    label: "Inventory & risk scoring",
    icon: "ti-search",
    highlight: true,
  },
  {
    id: "route",
    title: "Route · Sandboxed PQC Migration",
    detail: "bubblewrap · ML-KEM / ML-DSA / SLH-DSA · /code-simulate",
    label: "Human-in-the-loop PRs",
    icon: "ti-shield-lock",
    highlight: true,
  },
  {
    id: "prove",
    title: "Prove · Autonomous AI & Audit",
    detail: "24/7 Red Agent · IBM Qiskit · SHA-256 chain",
    label: "19-framework evidence",
    icon: "ti-certificate",
    highlight: true,
  },
  {
    id: "infra",
    title: "Core Banking, APIs & Edge Systems",
    detail: "on-prem · air-gapped · hybrid cloud",
    label: "No rip-and-replace",
    icon: "ti-server",
    highlight: false,
  },
];

const architectureLayers = [
  {
    badge: "Built Today",
    icon: <Code2 size={16} />,
    title: "Application & API Security Layer",
    body: "6-language Tree-sitter AST (C/C++, Java, Kotlin, Go, Python, JS/TS), OpenSSL 3.5+ ML-KEM-768/ML-DSA-65 roundtrips, bubblewrap migration sandbox, and 24/7 Red Agent testing.",
  },
  {
    badge: "Built Today",
    icon: <Cloud size={16} />,
    title: "Infrastructure Security Layer",
    body: "CycloneDX CBOM generation, 11-service read-only AWS discovery (KMS, ACM, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, Secrets Manager), and key custody provenance.",
  },
  {
    badge: "Built Software + 2027+ Extensions",
    icon: <Cpu size={16} />,
    title: "Hardware & Embedded Firmware Layer",
    body: "Built today: C/C++ AST, offline .so/.dll/.exe inspection, fixed-buffer overflow scoring, weak PRNG (CWE-338), and Linux eBPF probing. Planned 2027+: Device Route v1 MCU sizing & silicon co-design advisory.",
  },
];

const keyCapabilities = [
  { icon: <ShieldCheck size={16} />, label: "CycloneDX CBOM & Dependency Mapping" },
  { icon: <Lock size={16} />, label: "Fixed-Buffer Agility Friction (/cbom/agility)" },
  { icon: <Code2 size={16} />, label: "Fail-Closed Sandboxed PQC Migration" },
  { icon: <Cloud size={16} />, label: "11-Service Read-Only AWS Discovery" },
  { icon: <Cpu size={16} />, label: "Full-Stack Firmware to Cloud Architecture" },
];

export default function ThreeLayerSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-[1040px] px-6 py-20">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
            Three-Layer Security Architecture
          </span>
          <h2 className="mt-3.5 max-w-[780px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
            Full-stack cryptographic{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            >
              intelligence
            </span>{" "}
            across every layer.
          </h2>
          <p className="mt-4.5 max-w-[660px] text-lg leading-relaxed text-gray-600">
            <QuantZenMark /> spans application code, cloud infrastructure, and embedded firmware
            from one unified workflow-executing locally inside client-controlled perimeters
            with zero disruption to core systems.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-14 max-[860px]:grid-cols-1">
          {architectureLayers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-[0_4px_20px_rgba(99,102,241,0.06)] flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {layer.icon}
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-indigo-700">
                  {layer.badge}
                </span>
              </div>
              <h3 className="text-[16px] font-bold text-slate-900 mb-2">{layer.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-slate-600">{layer.body}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-[820px]">
          <div className="mb-2 text-center">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-indigo-500">
              5-Stage Technical Workflow
            </span>
          </div>
          <ArchDiagram nodes={platformFlowNodes} />
        </div>

        <div className="mt-14 mb-6 flex items-center gap-3 max-[860px]:justify-center">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-indigo-500">
            Core Platform Capabilities
          </span>
          <span className="h-px flex-1 bg-slate-200 max-[860px]:hidden" />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {keyCapabilities.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-full border border-[#eaeaf2] bg-white px-4 py-2 text-[13px] font-medium text-slate-700 transition-all hover:border-indigo-200 hover:shadow-[0_2px_20px_rgba(99,102,241,.07)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
                {item.icon}
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
