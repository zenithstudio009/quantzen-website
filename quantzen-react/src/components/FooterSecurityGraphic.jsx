import { ShieldCheck, Lock, Cpu, Activity } from "lucide-react";

const NODE_STYLES = [
  {
    code: "text-sky-700",
    dot: "bg-sky-500",
    iconWrap: "bg-sky-50 border border-sky-200/80 text-sky-600",
  },
  {
    code: "text-indigo-700",
    dot: "bg-indigo-600",
    iconWrap: "bg-indigo-50 border border-indigo-200/80 text-indigo-600",
  },
  {
    code: "text-emerald-700",
    dot: "bg-emerald-500",
    iconWrap: "bg-emerald-50 border border-emerald-200/80 text-emerald-600",
  },
];

export default function FooterSecurityGraphic({ labels = {} }) {
  const title = labels.title || "Autonomous PQC Assurance Telemetry";
  const status = labels.status || "PRIVATE PERIMETER ACTIVE";
  const nodes = labels.nodes || [
    { label: "6-Lang AST + Binary CBOM", code: "VERIFY" },
    { label: "ML-KEM-768 / ML-DSA Sandbox", code: "ROUTE" },
    { label: "24/7 Red Agent · SHA-256 & AES-GCM Audit Chain", code: "PROVE" },
  ];

  return (
    <div className="relative bg-transparent text-slate-900">
      <style>{`
        @keyframes qzNodePulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.35); opacity: 0.3; }
        }
        .qz-node-pulse {
          animation: qzNodePulse 2.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .qz-node-pulse {
            animation: none !important;
          }
        }
      `}</style>

      {/* Top Header Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck size={16} className="text-indigo-600 shrink-0" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.07em] uppercase text-slate-700">
            {title}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {status}
        </span>
      </div>

      {/* Main Content: Transparent Animated PNG Security Shield + Full-Width Telemetry Rows */}
      <div className="relative z-10 mt-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        {/* Left: Transparent Animated PNG (APNG) Security Graphic */}
        <div className="shrink-0 flex items-center justify-center">
          <img
            src="/hero-security-animation.png"
            alt="QuantZen Animated Post-Quantum Security Shield"
            width={176}
            height={176}
            decoding="async"
            className="pointer-events-none w-[164px] h-[164px] sm:w-[176px] sm:h-[176px] object-contain select-none"
          />
        </div>

        {/* Right: 3 Live Verification Telemetry Rows (Full Wording, Zero Truncation) */}
        <div className="flex-1 min-w-0 w-full flex flex-col gap-2.5">
          {nodes.map((node, i) => {
            const Icon = i === 0 ? Cpu : i === 1 ? Lock : Activity;
            const style = NODE_STYLES[i] || NODE_STYLES[2];

            return (
              <div
                key={node.code}
                className="flex items-center justify-between gap-3 rounded-xl bg-white/95 border border-slate-200/90 hover:border-indigo-300/80 px-3.5 py-2.5 shadow-[0_6px_18px_rgba(15,23,42,0.04)] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${style.iconWrap}`}
                  >
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase m-0 ${style.code}`}
                    >
                      {node.code}
                    </p>
                    <p className="text-[12.5px] font-semibold text-slate-800 m-0 whitespace-normal break-words leading-snug">
                      {node.label}
                    </p>
                  </div>
                </div>
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span
                    className={`qz-node-pulse absolute inline-flex h-full w-full rounded-full ${style.dot}`}
                  />
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${style.dot}`} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
