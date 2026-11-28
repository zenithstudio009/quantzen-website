import { ShieldCheck, Lock, Cpu, Activity } from "lucide-react";

const HERO_NODE_STYLES = [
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

export default function FooterSecurityGraphic({ labels = {}, variant = "footer" }) {
  const isHero = variant === "hero";
  const title = labels.title || "Autonomous PQC Assurance Telemetry";
  const status = labels.status || "PRIVATE PERIMETER ACTIVE";
  const nodes = labels.nodes || [
    { label: "6-Lang AST + Binary CBOM", code: "VERIFY", color: "text-sky-400", dot: "bg-sky-400" },
    { label: "ML-KEM-768 / ML-DSA Sandbox", code: "ROUTE", color: "text-indigo-300", dot: "bg-indigo-400" },
    {
      label: "24/7 Red Agent · SHA-256 & AES-GCM Audit Chain",
      code: "PROVE",
      color: "text-emerald-400",
      dot: "bg-emerald-400",
    },
  ];

  return (
    <div
      className={`relative ${
        isHero
          ? "bg-transparent text-slate-900"
          : "overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#070c1b] via-[#0d1530] to-[#0a1328] text-white p-5 sm:p-6 shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
      }`}
    >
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

      {!isHero && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-sky-500/15 blur-3xl"
          />
        </>
      )}

      {/* Top Header Strip */}
      <div
        className={`relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b ${
          isHero ? "border-slate-200/80" : "border-white/10"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck
            size={16}
            className={`${isHero ? "text-indigo-600" : "text-sky-400"} shrink-0`}
          />
          <span
            className={`font-mono text-[11px] font-semibold tracking-[0.07em] uppercase ${
              isHero ? "text-slate-700" : "text-slate-200"
            }`}
          >
            {title}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap ${
            isHero
              ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
              : "bg-emerald-500/15 border border-emerald-400/30 text-emerald-300"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full animate-pulse ${
              isHero ? "bg-emerald-500" : "bg-emerald-400"
            }`}
          />
          {status}
        </span>
      </div>

      {/* Main Content: Transparent Animated APNG Security Shield + Full-Width Telemetry Rows */}
      <div
        className={`relative z-10 flex flex-col sm:flex-row items-center ${
          isHero ? "mt-5 gap-4 sm:gap-5" : "mt-4 gap-5"
        }`}
      >
        {/* Left: Transparent Animated PNG (APNG) Security Graphic */}
        <div className="shrink-0 flex items-center justify-center">
          <img
            src="/hero-security-animation.png"
            alt="QuantZen Animated Post-Quantum Security Shield"
            width={isHero ? 176 : 156}
            height={isHero ? 176 : 156}
            decoding="async"
            className={`pointer-events-none object-contain select-none ${
              isHero
                ? "w-[164px] h-[164px] sm:w-[176px] sm:h-[176px]"
                : "w-[148px] h-[148px] sm:w-[156px] sm:h-[156px]"
            }`}
          />
        </div>

        {/* Right: 3 Live Verification Telemetry Rows (Full Wording, Zero Truncation) */}
        <div className="flex-1 min-w-0 w-full flex flex-col gap-2.5">
          {nodes.map((node, i) => {
            const Icon = i === 0 ? Cpu : i === 1 ? Lock : Activity;
            const heroStyle = HERO_NODE_STYLES[i] || HERO_NODE_STYLES[2];
            const codeClass = isHero ? heroStyle.code : node.color;
            const dotClass = isHero ? heroStyle.dot : node.dot;
            const iconWrapClass = isHero
              ? heroStyle.iconWrap
              : "bg-indigo-500/20 text-sky-300";

            return (
              <div
                key={node.code}
                className={`flex items-center justify-between gap-3 rounded-xl transition-colors ${
                  isHero
                    ? "bg-white/95 border border-slate-200/90 hover:border-indigo-300/80 px-3.5 py-2.5 shadow-[0_6px_18px_rgba(15,23,42,0.04)]"
                    : "bg-white/[0.04] border border-white/10 backdrop-blur-xs px-3.5 py-2.5"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${iconWrapClass}`}
                  >
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase m-0 ${codeClass}`}
                    >
                      {node.code}
                    </p>
                    <p
                      className={`text-[12.5px] font-semibold m-0 whitespace-normal break-words leading-snug ${
                        isHero ? "text-slate-800" : "text-slate-200"
                      }`}
                    >
                      {node.label}
                    </p>
                  </div>
                </div>
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span
                    className={`qz-node-pulse absolute inline-flex h-full w-full rounded-full ${dotClass}`}
                  />
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${dotClass}`} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
