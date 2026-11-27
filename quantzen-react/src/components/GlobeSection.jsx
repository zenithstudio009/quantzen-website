import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QuantZenMark } from "./QuantZenMark";

const GlobeAnimation = lazy(() => import("./GlobeAnimation"));

function GlobeKeyframes() {
  return (
    <style>{`
      @keyframes qz-float-globe {
        0%, 100% { transform: perspective(900px) rotateY(-22deg) rotateX(8deg) translateY(0px); }
        50%      { transform: perspective(900px) rotateY(-22deg) rotateX(8deg) translateY(-14px); }
      }
      @keyframes qz-pulse-glow {
        0%, 100% { opacity: 0.55; transform: scale(1); }
        50%      { opacity: 0.9;  transform: scale(1.08); }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-qz-anim] { animation: none !important; }
      }
    `}</style>
  );
}

const ctaButtonClass =
  "inline-flex items-center px-[18px] py-[10px] rounded-[9px] bg-gradient-to-br from-sky-500 to-indigo-500 !text-white text-[13.5px] font-semibold no-underline whitespace-nowrap border-none cursor-pointer shadow-[0_4px_18px_rgba(99,102,241,0.30),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,box-shadow] duration-[180ms] ease-out hover:shadow-[0_6px_22px_rgba(99,102,241,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]";

export default function GlobeSection() {
  const containerRef = useRef(null);
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadGlobe(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadGlobe(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-900 via-[#0b1230] to-indigo-950 px-7 py-10 sm:px-12 sm:py-16"
    >
      <GlobeKeyframes />

      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-indigo-500/25 blur-[110px]"
        data-qz-anim
        style={{ animation: "qz-pulse-glow 6s ease-in-out infinite" }}
      />
      <div className="pointer-events-none absolute -bottom-28 -left-10 h-[300px] w-[300px] rounded-full bg-sky-500/15 blur-[100px]" />

      <div className="relative z-10 flex flex-wrap items-center gap-10">
        <div className="max-w-[490px]">
          <span className="inline-block mb-4 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-sky-300 uppercase">
            Private-Perimeter Post-Quantum Readiness
          </span>
          <h3 className="font-disp text-[26px] sm:text-[32px] font-semibold leading-tight text-white">
            Inventory, migrate, and prove quantum resilience across your stack
          </h3>
          <p className="mt-3.5 max-w-[440px] text-[14px] leading-relaxed text-slate-300">
            <QuantZenMark /> operates inside your private or air-gapped perimeter-combining
            CycloneDX CBOM, sandboxed PQC migration, and 24/7 autonomous AI security
            verification for banking, embedded OEM, telecom, and critical infrastructure.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className={ctaButtonClass}>
              Schedule Assessment
            </Link>
            <Link
              to="/product"
              className="inline-flex items-center px-[18px] py-[10px] rounded-[9px] border border-slate-600 text-slate-200 text-[13.5px] font-semibold no-underline hover:border-sky-400 hover:text-white transition-colors"
            >
              Inspect Platform
            </Link>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -right-12 -bottom-16 h-[220px] w-[220px] sm:-right-16 sm:-bottom-20 sm:h-[320px] sm:w-[320px] lg:-right-20 lg:-bottom-24 lg:h-[380px] lg:w-[380px]"
        data-qz-anim
        style={{
          transform: "perspective(900px) rotateY(-22deg) rotateX(8deg)",
          animation: "qz-float-globe 7s ease-in-out infinite",
        }}
      >
        {shouldLoadGlobe && (
          <Suspense fallback={null}>
            <GlobeAnimation className="h-full w-full drop-shadow-[0_0_70px_rgba(56,189,248,0.35)]" />
          </Suspense>
        )}
      </div>
    </div>
  );
}
