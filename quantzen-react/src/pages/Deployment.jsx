import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { QuantZenMark } from "../components/QuantZenMark";

const deploymentModels = [
  {
    title: "Air-Gapped & Offline",
    body: "Designed for isolated banking cores and OEM build pipelines: no external telemetry or source code ever leaves your physical perimeter.",
    size: "col-span-4",
  },
  {
    title: "On-Premise",
    body: "Deploy inside your own data centers with full control over keys, CBOMs, and audit logs.",
    size: "col-span-2",
  },
  {
    title: "Private & AWS Cloud",
    body: "Run in dedicated VPCs with read-only discovery across 11 AWS services (never calling get_secret_value).",
    size: "col-span-3",
  },
  {
    title: "Sandboxed CI / DevSecOps",
    body: "Execute fail-closed bubblewrap migration simulations and human-approved PR workflows beside existing repos.",
    size: "col-span-3",
  },
];

const pipelineSteps = [
  {
    num: "01",
    title: "Perimeter Discovery & CBOM",
    body: "Scan 6-language ASTs, offline binaries (.jar/.so/.dll/.exe), AWS estates, and optional Linux eBPF libssl probes locally.",
  },
  {
    num: "02",
    title: "Agility & Custody Prioritization",
    body: "Flag fixed-buffer overflow blockers (/cbom/agility), secret provenance (/cbom/provenance), and Qiskit-modeled exposure.",
  },
  {
    num: "03",
    title: "Sandboxed PQC Simulation",
    body: "Test hybrid ML-KEM-768 / ML-DSA-65 / SLH-DSA code diffs and OpenSSL 3.5+ roundtrips inside a fail-closed bubblewrap sandbox.",
  },
  {
    num: "04",
    title: "Controlled Pilot & Rollout",
    body: "Deploy incremental protections across branches, APIs, or product lines without rewriting core applications.",
  },
  {
    num: "05",
    title: "Continuous Red-Team & Audit",
    body: "Maintain ongoing assurance with the 24/7 Red Agent and SHA-256 hash-chained evidence packs mapped to 19 frameworks.",
  },
];

const guarantees = [
  {
    title: "Zero Secret Value Extraction",
    body: "Key custody provenance classifies exposure without printing raw secrets, and AWS discovery never calls get_secret_value.",
  },
  {
    title: "Data Stays Inside Your Perimeter",
    body: "Source code, firmware binaries, configurations, and CBOM inventories remain inside your on-premises or air-gapped setup.",
  },
  {
    title: "Fail-Closed Human Approval",
    body: "Every automated migration diff runs in an isolated sandbox and requires engineering approval before merging.",
  },
];

const serverIcon = (
  <svg width="100" height="108" viewBox="0 0 100 108" fill="none">
    <rect x="4" y="4" width="92" height="22" rx="6" fill="rgba(99,102,241,0.08)" stroke="rgba(99,102,241,0.3)" strokeWidth="1.2" />
    <circle cx="16" cy="15" r="4" fill="#6366f1" fillOpacity=".6" />
    <circle cx="28" cy="15" r="4" fill="#818cf8" fillOpacity=".4" />
    <rect x="72" y="10" width="16" height="10" rx="3" fill="rgba(99,102,241,0.2)" />
    <circle cx="66" cy="15" r="2.5" fill="#22c55e" fillOpacity=".9" />
    <rect x="4" y="34" width="92" height="22" rx="6" fill="rgba(129,140,248,0.07)" stroke="rgba(129,140,248,0.25)" strokeWidth="1.2" />
    <circle cx="16" cy="45" r="4" fill="#818cf8" fillOpacity=".6" />
    <circle cx="28" cy="45" r="4" fill="#6366f1" fillOpacity=".4" />
    <rect x="72" y="40" width="16" height="10" rx="3" fill="rgba(129,140,248,0.2)" />
    <circle cx="66" cy="45" r="2.5" fill="#22c55e" fillOpacity=".9" />
    <rect x="4" y="64" width="92" height="22" rx="6" fill="rgba(125,211,252,0.07)" stroke="rgba(125,211,252,0.25)" strokeWidth="1.2" />
    <circle cx="16" cy="75" r="4" fill="#7dd3fc" fillOpacity=".6" />
    <circle cx="28" cy="75" r="4" fill="#818cf8" fillOpacity=".4" />
    <rect x="72" y="70" width="16" height="10" rx="3" fill="rgba(125,211,252,0.2)" />
    <circle cx="66" cy="75" r="2.5" fill="#22c55e" fillOpacity=".9" />
  </svg>
);

const globeIcon = (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="30" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
    <ellipse cx="40" cy="40" rx="30" ry="14" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
    <ellipse cx="40" cy="40" rx="30" ry="14" stroke="rgba(255,255,255,0.18)" strokeWidth="1" transform="rotate(60 40 40)" />
    <ellipse cx="40" cy="40" rx="30" ry="14" stroke="rgba(255,255,255,0.18)" strokeWidth="1" transform="rotate(120 40 40)" />
    <circle cx="40" cy="40" r="5" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
  </svg>
);

const hybridIcon = (
  <svg width="110" height="80" viewBox="0 0 110 80" fill="none">
    <rect x="2" y="18" width="38" height="44" rx="10" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1.2" />
    <rect x="70" y="18" width="38" height="44" rx="10" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" strokeWidth="1.2" />
    <path d="M40 40 C52 40 58 40 70 40" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="5,3" fill="none" />
  </svg>
);

const containerIcon = (
  <svg width="100" height="80" viewBox="0 0 100 80" fill="none">
    <rect x="4" y="4" width="42" height="32" rx="8" fill="rgba(99,102,241,0.08)" stroke="#6366f1" strokeWidth="1.2" />
    <rect x="54" y="4" width="42" height="32" rx="8" fill="rgba(129,140,248,0.08)" stroke="#818cf8" strokeWidth="1.2" />
    <rect x="4" y="44" width="42" height="32" rx="8" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" strokeWidth="1.2" />
    <rect x="54" y="44" width="42" height="32" rx="8" fill="rgba(165,180,252,0.08)" stroke="#a5b4fc" strokeWidth="1.2" />
  </svg>
);

const k8sIcon = (
  <svg width="90" height="90" viewBox="0 0 110 110" fill="none">
    <circle cx="55" cy="55" r="46" stroke="#6366f1" strokeWidth="1" strokeDasharray="6,4" opacity=".3" />
    <circle cx="55" cy="55" r="33" stroke="#818cf8" strokeWidth="1" opacity=".2" />
    <circle cx="55" cy="55" r="12" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1.5" />
    <circle cx="55" cy="55" r="5" fill="#6366f1" fillOpacity=".45" />
  </svg>
);

const icons = [serverIcon, globeIcon, hybridIcon, containerIcon];
const cardBg = [
  { className: "bg-white border border-indigo-200/30 shadow-sm", isViolet: false },
  { className: "", isViolet: true },
  { className: "border border-indigo-100/40", isViolet: false, bg: "linear-gradient(135deg,rgba(224,231,255,.75),rgba(219,234,254,.85))" },
  { className: "border border-indigo-100/35", isViolet: false, bg: "linear-gradient(135deg,rgba(238,242,255,.9),rgba(240,249,255,.9))" },
];

export default function Deployment() {
  return (
    <>
      <PageMeta
        path="/deployment"
        title="Air-Gapped & On-Premises PQC Deployment | QuantZen"
        exactTitle={true}
        description="Deploy QuantZen in air-gapped banking setups, on-premises data centers, private cloud, Kubernetes, or sandboxed CI pipelines with zero secret extraction."
        breadcrumbs={[{ name: "Deployment", path: "/deployment" }]}
      />
      <Section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-50" style={{ background: "radial-gradient(circle,rgba(196,181,253,.55),transparent 70%)", filter: "blur(72px)", animation: "blobPulse 7s ease-in-out infinite" }} />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full opacity-40" style={{ background: "radial-gradient(circle,rgba(186,230,253,.55),transparent 70%)", filter: "blur(64px)", animation: "blobPulse 7s ease-in-out 3.5s infinite" }} />

        <Wrap className="relative z-10">
          <div className="mb-14 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Private-Perimeter Deployment
            </span>
            <h1 className="mt-3.5 max-w-[760px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
              Operates inside{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite" }}>
                your trust perimeter
              </span>
              .
            </h1>
            <p className="mt-4.5 max-w-[660px] text-lg leading-relaxed text-gray-600">
              <QuantZenMark /> deploys locally across air-gapped banking environments, on-premises
              clusters, isolated OEM pipelines, and private cloud VPCs-ensuring source code,
              firmware binaries, and key inventories stay under your control.
            </p>
          </div>

          <div className="grid grid-cols-6 gap-4 max-[860px]:grid-cols-1">
            {deploymentModels.map((m, i) => {
              const { className, isViolet, bg } = cardBg[i];
              return (
                <div
                  key={m.title}
                  className={`group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${m.size} max-[860px]:col-span-1 ${className}`}
                  style={isViolet ? { background: "linear-gradient(145deg,#6366f1,#818cf8)" } : bg ? { background: bg } : undefined}
                >
                  <div className="relative flex h-full flex-col">
                    <span
                      className="mb-3.5 inline-block self-start rounded-[6px] border px-[8px] py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                      style={isViolet ? { color: "rgba(255,255,255,.95)", background: "rgba(255,255,255,.15)", borderColor: "rgba(255,255,255,.22)" } : { color: "#4f46e5", background: "rgba(99,102,241,.07)", borderColor: "rgba(99,102,241,.2)" }}
                    >
                      {m.title}
                    </span>
                    <h2 className={`mb-2 text-[18px] font-bold ${isViolet ? "text-white" : i >= 2 ? "text-indigo-950" : "text-slate-900"}`}>{m.title}</h2>
                    <p className={`text-[13.5px] leading-relaxed ${isViolet ? "text-indigo-100" : "text-gray-600"} max-w-[290px]`}>{m.body}</p>
                  </div>
                  <div className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 transition-opacity duration-300 max-[640px]:opacity-15" style={{ opacity: isViolet ? 0.45 : 0.35, animation: "floatY 4s ease-in-out infinite", animationDelay: `${i * 0.4}s` }}>
                    {icons[i]}
                  </div>
                </div>
              );
            })}

            <div
              className="group relative col-span-4 overflow-hidden rounded-3xl border border-purple-200/30 px-7 py-5 transition-all duration-300 hover:-translate-y-1.5 max-[860px]:col-span-1"
              style={{ background: "linear-gradient(135deg,rgba(233,213,255,.45),rgba(224,231,255,.65))" }}
            >
              <div className="relative flex items-center gap-5">
                <div className="flex-1">
                  <span className="mb-3 inline-block rounded-[6px] border border-purple-200/40 bg-purple-50 px-[8px] py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-violet-700">Containerized &amp; Kubernetes</span>
                  <h2 className="mb-1.5 text-[18px] font-bold text-indigo-950">Kubernetes &amp; Dual-Mode Hub</h2>
                  <p className="text-[13.5px] leading-relaxed text-gray-600">Deploy QuantZen™ containers and optional read-only eBPF sensors inside existing Kubernetes clusters with Live + Sandbox demonstration modes.</p>
                </div>
                <div className="shrink-0 opacity-35" style={{ animation: "floatYSimple 4s ease-in-out 1.6s infinite" }}>
                  {k8sIcon}
                </div>
              </div>
            </div>

            <div
              className="group relative col-span-2 overflow-hidden rounded-3xl px-7 py-5 transition-all duration-300 hover:-translate-y-1.5 max-[860px]:col-span-1"
              style={{ background: "linear-gradient(135deg,#6366f1 0%,#818cf8 50%,#7dd3fc 100%)", boxShadow: "0 4px 24px rgba(99,102,241,.22)" }}
            >
              <div className="relative">
                <span className="mb-3 inline-block rounded-[6px] border border-white/22 bg-white/14 px-[8px] py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-white">19 Frameworks</span>
                <h2 className="mb-1.5 text-[18px] font-bold text-white">Unified Governance</h2>
                <p className="text-[13.5px] leading-relaxed text-indigo-50">Consistent SHA-256 audit chains across RBI IT Governance, DPDP, CNSA 2.0, NIST PQC, and EU CRA.</p>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      <Section className="relative overflow-hidden bg-white">
        <Wrap className="relative z-10">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Rollout Methodology
            </span>
            <h2 className="mt-3.5 max-w-[760px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
              A measured path from{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite" }}>
                discovery to proof.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {pipelineSteps.map((s) => (
              <div
                key={s.num}
                className="group flex items-center gap-6 rounded-2xl border border-indigo-100/50 bg-white px-7 py-6 shadow-[0_2px_10px_rgba(99,102,241,0.05)] transition-all duration-300 hover:translate-x-1.5 hover:shadow-[0_8px_28px_rgba(99,102,241,0.16)]"
              >
                <div
                  className="min-w-[52px] font-mono text-[26px] font-bold leading-none"
                  style={{ background: "linear-gradient(135deg,#6366f1,#7dd3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                >
                  {s.num}
                </div>
                <div className="flex-1">
                  <div className="mb-1 text-[15px] font-semibold text-slate-900">{s.title}</div>
                  <div className="text-[13.5px] leading-relaxed text-gray-600">{s.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 max-[860px]:grid-cols-1">
            {guarantees.map((g, i) => {
              const isMiddle = i === 1;
              return (
                <div
                  key={g.title}
                  className="group relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    background: isMiddle ? "linear-gradient(135deg,#6366f1,#818cf8)" : i === 0 ? "linear-gradient(135deg,rgba(196,181,253,.22),rgba(186,230,253,.32))" : "linear-gradient(135deg,rgba(186,230,253,.35),rgba(196,181,253,.22))",
                    border: isMiddle ? "none" : "1px solid rgba(99,102,241,.13)",
                    boxShadow: isMiddle ? "0 8px 32px rgba(99,102,241,.3)" : "0 2px 16px rgba(99,102,241,.06)",
                  }}
                >
                  <div
                    className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold"
                    style={{ background: isMiddle ? "rgba(255,255,255,.18)" : "rgba(99,102,241,.1)", color: isMiddle ? "white" : "#6366f1", border: isMiddle ? "1px solid rgba(255,255,255,.22)" : "1px solid rgba(99,102,241,.18)" }}
                  >
                    ✓
                  </div>
                  <div className={`mb-2 text-[15px] font-bold ${isMiddle ? "text-white" : "text-slate-900"}`}>{g.title}</div>
                  <div className={`text-[13.5px] leading-relaxed ${isMiddle ? "text-indigo-100" : "text-gray-600"}`}>{g.body}</div>
                </div>
              );
            })}
          </div>
        </Wrap>
      </Section>

      <style>{`
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes blobPulse { 0%,100%{transform:scale(1);opacity:.5} 50%{transform:scale(1.07) rotate(6deg);opacity:.7} }
        @keyframes floatY { 0%,100%{transform:translateY(-50%)} 50%{transform:translateY(calc(-50% - 10px))} }
        @keyframes floatYSimple { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>
    </>
  );
}
