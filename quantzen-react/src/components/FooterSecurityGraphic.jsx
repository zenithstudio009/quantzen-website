import { ShieldCheck, Lock, Cpu, Activity } from "lucide-react";

export default function FooterSecurityGraphic({ labels = {}, variant = "footer" }) {
  const isHero = variant === "hero";
  const title = labels.title || "Autonomous PQC Assurance Telemetry";
  const status = labels.status || "PRIVATE PERIMETER ACTIVE";
  const nodes = labels.nodes || [
    { label: "6-Lang AST + Binary CBOM", code: "VERIFY", color: "text-sky-400", dot: "bg-sky-400" },
    { label: "ML-KEM-768 / ML-DSA Sandbox", code: "ROUTE", color: "text-indigo-300", dot: "bg-indigo-400" },
    { label: "24/7 Red Agent & SHA-256", code: "PROVE", color: "text-emerald-400", dot: "bg-emerald-400" },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#070c1b] via-[#0d1530] to-[#0a1328] text-white ${
        isHero
          ? "p-6 sm:p-7 shadow-[0_24px_60px_rgba(15,23,42,0.22)]"
          : "p-5 sm:p-6 shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
      }`}
    >
      <style>{`
        @keyframes qzRadarSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes qzScanBeam {
          0%, 100% { transform: translateY(0px); opacity: 0.25; }
          50% { transform: translateY(88px); opacity: 0.75; }
        }
        @keyframes qzNodePulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.35); opacity: 0.3; }
        }
        .qz-radar-spin {
          transform-origin: center;
          animation: qzRadarSpin 14s linear infinite;
        }
        .qz-radar-spin-rev {
          transform-origin: center;
          animation: qzRadarSpin 20s linear infinite reverse;
        }
        .qz-scan-beam {
          animation: qzScanBeam 3.6s ease-in-out infinite;
        }
        .qz-node-pulse {
          animation: qzNodePulse 2.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .qz-radar-spin, .qz-radar-spin-rev, .qz-scan-beam, .qz-node-pulse {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-sky-500/15 blur-3xl"
      />

      {/* Top Header Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-sky-400 shrink-0" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-200">
            {title}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {status}
        </span>
      </div>

      {/* Main Content: Animated Orbital Radar + PNG Security Shield + Live Telemetry Nodes */}
      <div className={`relative z-10 ${isHero ? "mt-6 gap-6" : "mt-4 gap-5"} grid grid-cols-1 sm:grid-cols-12 items-center`}>
        {/* Left: Animated Orbital Rings + Crisp PNG Shield Core */}
        <div className="sm:col-span-5 flex items-center justify-center">
          <div className={`relative flex items-center justify-center ${isHero ? "w-[180px] h-[180px]" : "w-[156px] h-[156px]"}`}>
            <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id={`qzShieldCore-${variant}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0.28)" />
                  <stop offset="100%" stopColor="rgba(79,70,229,0.02)" />
                </radialGradient>
                <linearGradient id={`qzRingGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
              </defs>

              <circle cx="90" cy="90" r="76" fill={`url(#qzShieldCore-${variant})`} stroke="rgba(148,163,184,0.16)" strokeWidth="1" />

              {/* Outer Dashed Rotating Ring */}
              <g className="qz-radar-spin">
                <circle
                  cx="90"
                  cy="90"
                  r="66"
                  fill="none"
                  stroke={`url(#qzRingGrad-${variant})`}
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                  opacity="0.7"
                />
                <circle cx="90" cy="24" r="3.5" fill="#38bdf8" />
                <circle cx="156" cy="90" r="3" fill="#34d399" />
              </g>

              {/* Inner Counter-Rotating Lattice Ring */}
              <g className="qz-radar-spin-rev">
                <circle
                  cx="90"
                  cy="90"
                  r="48"
                  fill="none"
                  stroke="rgba(129,140,248,0.55)"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <circle cx="42" cy="90" r="2.8" fill="#a5b4fc" />
              </g>
            </svg>

            {/* Centered Transparent PNG Security Shield */}
            <img
              src="/hero-security-shield.png"
              alt="QuantZen Post-Quantum Security Shield"
              width="76"
              height="76"
              className={`pointer-events-none absolute object-contain select-none ${isHero ? "w-[76px] h-[76px]" : "w-[66px] h-[66px]"}`}
            />

            {/* Vertical Scanning Laser Line */}
            <div
              aria-hidden="true"
              className="qz-scan-beam pointer-events-none absolute left-5 right-5 top-7 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent"
            />
          </div>
        </div>

        {/* Right: 3 Live Verification Telemetry Rows */}
        <div className="sm:col-span-7 flex flex-col gap-2.5">
          {nodes.map((node, i) => {
            const Icon = i === 0 ? Cpu : i === 1 ? Lock : Activity;
            return (
              <div
                key={node.code}
                className={`flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-xs ${
                  isHero ? "px-4 py-3" : "px-3.5 py-2.5"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-sky-300">
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className={`font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase m-0 ${node.color}`}>
                      {node.code}
                    </p>
                    <p className="text-[12px] font-medium text-slate-200 m-0 truncate">
                      {node.label}
                    </p>
                  </div>
                </div>
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className={`qz-node-pulse absolute inline-flex h-full w-full rounded-full ${node.dot}`} />
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${node.dot}`} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
